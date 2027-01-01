"""Live, read-only GitHub review gate. No PR code is evaluated by this module."""
import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from countersign_gate_check import decode_concat_json, gh_output, repo_slug, strip_code_fences


class Refused(Exception):
    pass


def require(condition, message):
    if not condition:
        raise Refused(message)


def instant(stamp):
    parsed = dt.datetime.fromisoformat(stamp.replace("Z", "+00:00"))
    require(parsed.tzinfo is not None, "timestamp has no timezone")
    return parsed


def citation(pr, record):
    return f"Countersign: GH-{pr['number']} verdict {record['id']} head={pr['head']['sha']}"


def signed_review(slug, pr, comment, keys):
    # The comment ID and server timestamp are obtained before the reviewer signs.
    # Copying a receipt to another comment, PR or base must never count.
    text, marker, armor = comment["body"].replace("\r\n", "\n").partition("-----BEGIN SSH SIGNATURE-----")
    require(marker and armor.rstrip().endswith("-----END SSH SIGNATURE-----"), "missing signature")
    name = re.search(r"^Reviewer: ([a-zA-Z0-9_-]+)$", text, re.M)
    require(name is not None, "missing reviewer identity")
    reviewer = name[1]
    entry = keys.get(reviewer, {})
    require(pr["number"] in entry.get("prs", []), "reviewer not authorized for this PR")
    key = entry["key"]
    require(re.fullmatch(r"ssh-ed25519 [A-Za-z0-9+/]+={0,2}", key), "invalid reviewer public key")
    header = (
        f"{citation(pr, comment)}\nReview: aidevschool/v1\nRepository: {slug}\n"
        f"Base: {pr['base']['sha']}\nAuthor: {pr['user']['id']}\nReviewer: {reviewer}\n"
        f"Created: {comment['created_at']}\nDecision: APPROVE\n\n"
    )
    require(text.startswith(header) and text[len(header):].strip() and text.endswith("\n"),
            "invalid or stale signed review")
    require(text.count("Countersign:") == 1 and text.count("Decision:") == 1, "ambiguous review")
    age = instant(comment["updated_at"]) - instant(comment["created_at"])
    require(0 <= age.total_seconds() <= 300, "review edited outside its signing window")
    with tempfile.TemporaryDirectory() as tmp:
        allowed, signature = Path(tmp, "allowed"), Path(tmp, "signature")
        allowed.write_text(f"{reviewer} {key}\n", encoding="ascii")
        signature.write_text(marker + armor.rstrip() + "\n", encoding="ascii")
        result = subprocess.run(
            ["ssh-keygen", "-Y", "verify", "-n", "aidevschool-review-v1", "-I", reviewer,
             "-f", str(allowed), "-s", str(signature)],
            input=text.encode(), capture_output=True, timeout=15,
        )
    require(result.returncode == 0, "invalid SSH signature")
    return reviewer


def decide(slug, pr, reviews, comments, events, keys, can_write, prior):
    require(pr["state"] == "open" and not pr["draft"] and pr["base"]["ref"] == "main",
            "expected an open, non-draft PR targeting main")
    head = pr["head"]["sha"]
    require(all(re.fullmatch("[0-9a-f]{40}", x) for x in (head, pr["base"]["sha"])), "invalid commit")
    barriers = [instant(e["created_at"]) for e in events if e["event"] in {
        "reopened", "review_dismissed", "head_ref_force_pushed", "base_ref_changed", "converted_to_draft"
    }]
    proposals = []
    present = set()
    changes = {}
    for review in sorted(reviews, key=lambda r: r.get("submitted_at") or ""):
        state = review["state"]
        if state != "PENDING" and re.search(r"\b(VOID|HELD)\b", strip_code_fences(review.get("body") or "")):
            barriers.append(instant(review["submitted_at"]))
        if state not in ("APPROVED", "CHANGES_REQUESTED", "DISMISSED"):
            continue
        who, when = review["user"], instant(review["submitted_at"])
        present.add(citation(pr, review))
        if state == "DISMISSED":
            barriers.append(when)
            continue
        if who["id"] == pr["user"]["id"] or who.get("type") != "User" or not can_write(who):
            continue
        if state == "CHANGES_REQUESTED":
            barriers.append(when)
            changes[who["id"]] = when
        elif review["commit_id"] == head:
            if when > changes.get(who["id"], dt.datetime.min.replace(tzinfo=dt.timezone.utc)):
                changes.pop(who["id"], None)
            proposals.append((when, "native", review))
    require(not changes, "changes requested by a collaborator remain unresolved")
    for comment in comments:
        body = strip_code_fences(comment["body"])
        if re.search(r"\b(VOID|HELD)\b", body):
            barriers.append(instant(comment["updated_at"]))
        if re.search(r"^Countersign:", body, re.M):
            proposals.append((instant(comment["created_at"]), "agent", comment))
            if body.splitlines()[0] == citation(pr, comment):
                present.add(citation(pr, comment))
    require(not set(prior).difference(present), "previously accepted review disappeared")
    require(proposals, "no independent GitHub approval or authorized signed review")
    proposals.sort(key=lambda p: p[0])
    when, kind, record = proposals[-1]
    require(len(proposals) < 2 or proposals[-2][0] < when, "ambiguous review order")
    require(not barriers or when > max(barriers), "approval revoked or superseded")
    reviewer = (signed_review(slug, pr, record, keys) if kind == "agent"
                else "github:" + record["user"]["login"])
    return citation(pr, record), reviewer, when.isoformat()


def prior_passes(slug, head, number):
    # A previous green check may not silently disappear with its last approval.
    raw = gh_output(["gh", "api", f"repos/{slug}/actions/workflows/countersign-gate.yml/runs"
                     f"?head_sha={head}&status=success&per_page=100", "--paginate"])
    pages = decode_concat_json(raw)
    for page in pages:
        for run in page["workflow_runs"]:
            if run["event"] not in ("pull_request", "pull_request_review", "workflow_dispatch"):
                continue
            log = gh_output(["gh", "run", "view", str(run["id"]), "--repo", slug, "--log"])
            for match in re.finditer(r"countersign-gate: PASS — operative citation: "
                                     rf"(Countersign: GH-{number} verdict \d+ head={head}) \(posted ", log):
                yield match[1]


def live(args):
    try:
        slug = repo_slug()
        number = int(args.pr)
        require(slug and number > 0, "missing repository or PR")
        prefix = f"repos/{slug}"

        def api(route):
            return json.loads(gh_output(["gh", "api", f"{prefix}/{route}"]))

        def pages(route):
            raw = gh_output(["gh", "api", f"{prefix}/{route}?per_page=100", "--paginate"])
            return decode_concat_json(raw)

        def writable(user):
            data = api(f"collaborators/{user['login']}/permission")
            return data["user"]["id"] == user["id"] and data["permission"] in {"admin", "write", "maintain"}

        pr = api(f"pulls/{number}")
        head = pr["head"]["sha"]
        require(pr["number"] == number and pr["base"]["repo"]["full_name"] == slug, "wrong repository")
        require(not args.expected_head or head == args.expected_head, "PR head changed")
        require(pr["base"]["sha"] == api("commits/main")["sha"], "main moved")
        comments = pages(f"issues/{number}/comments")
        keys = {}
        if any("Review: aidevschool/v1" in c["body"] for c in comments):
            if os.environ.get("GITHUB_ACTIONS") == "true" and not args.print_citation:
                raw = os.environ.get("AIDEVSCHOOL_REVIEW_KEYS", "")
            else:
                raw = gh_output(["gh", "variable", "get", "AIDEVSCHOOL_REVIEW_KEYS", "--repo", slug])
            keys = json.loads(raw or "{}")
        line, reviewer, stamp = decide(slug, pr, pages(f"pulls/{number}/reviews"), comments,
                                       pages(f"issues/{number}/timeline"), keys, writable,
                                       prior_passes(slug, head, number))
        latest = api(f"pulls/{number}")
        require(latest["head"]["sha"] == head and latest["base"]["sha"] == pr["base"]["sha"]
                and latest["state"] == "open" and not latest["draft"], "PR changed during review")
        if args.print_citation:
            print(line)
        else:
            print(f"countersign-gate: PASS — operative citation: {line} (posted {stamp}) reviewer={reviewer}")
        return 0
    except (Refused, RuntimeError, OSError, subprocess.SubprocessError, KeyError, ValueError,
            TypeError, AttributeError, IndexError) as error:
        print(f"countersign-gate: FAIL — {str(error).splitlines()[0][:240]}", file=sys.stderr)
        return 1
