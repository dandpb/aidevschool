# Netlify functions (learner/gate staging)

Deploy-time functions staged from the shared trust boundary. Both app surfaces point
Netlify at this directory (`functions = ../../learner/gate/netlify-functions` in
`engines/literacyDojo/netlify.toml` and `engines/codexdojo-os-prototype/netlify.toml`),
so every file here ships on the next deploy of those sites — keep it deliberate.

| Function | Surface | Role |
| --- | --- | --- |
| `literacy-verify.mjs` | literacyDojo standalone | Independent verifier with the **public IA Prática per-attempt contract** (see below). |
| `dojo-verification-bridge.mjs` | codexdojo-os pilot | Parity projection of the Python gate (teaching-game + literacy bridge, AID-415/449). |
| `dojo-analytics-collector.mjs` | both surfaces | Same-origin analytics ingestion (AID-470/473, AID-913 O1). Never evidence, never gates. |
| `_shared/literacy-corpus.mjs` | (bridge input) | **Generated** projection of `curriculum/ai-literacy/` — do not hand-edit; regenerate with `python3 curriculum/ai-literacy/tools/validate.py --compile-verifier <outdir>`. |

## `literacy-verify.mjs` — IA Prática

The standalone app posts one passing structured attempt to
`/.netlify/functions/literacy-verify` after a completed lesson or review.
Version `2-netlify-ia-pratica` limits eligibility to the 23 IA Prática lessons.
The OS track remains separate. Review the public allowlist when changing the catalog.

The server validates the envelope, lesson version, activity, skills and answer
IDs against the compiled curriculum. It uses the independent bridge evaluator
for choice, sort, missing context, output comparison, safety classification
and rubric review. The standalone client requires all missing-context checks
and compares check values with strict types. Empty choices, multiple answers
on single-select activities and incomplete classifications or rubrics fail.
Sort activities require a permutation, except for the existing l02-a3 v4
contract which accepts four correct positions out of five. Its SHA-256 digest covers the
stable evidence fields except timestamp, matching the browser.

A receipt covers the identified attempt only. Free text requires independent
semantic judgment and is ineligible here. For example, l07 ends in free text
and the receipt identifies l07-a2. The app keeps completion local and cannot
grant mastery. Malformed, stale and forged evidence fails closed.

Run `node --test learner/gate/tests/literacy_verify*.test.mjs` from the repo root.
Use a preview that includes the function, its bridge import and the generated
corpus. Check a fresh receipt, its digest and a forged claim before promotion.

Provenance note (AID-941): this function was live in production from 2026-08-31 but
existed only as an untracked stash (`51e503f3`) until it was tracked here,
byte-identical, with live parity re-verified (PASS + fail-closed probes) against
`aidevschool-literacydojo.netlify.app`. Deploys that predate this file being on
`main` must stage it explicitly (see `_work-products/AID-935/WAVE-PROMOTION-65d64bca.md`).
