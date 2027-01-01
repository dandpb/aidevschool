---
name: ai-native-sdlc
description: "Use when implementing or reviewing an AiDevSchool feature, fix, refactor, engine, curriculum or learner change, following the SDLC playbook or checking readiness to ship. Do not use for pure Q&A or read-only exploration."
---

# AiDevSchool SDLC

## Quick start

Resume from the last accepted artifact. Use `docs/sdlc/README.md` and `docs/sdlc/templates/`. Commit each stage's files under `intent/<change-id>/` where applicable and record evidence in the task or PR. Use `YYYY-MM-DD-<slug>` or `AID-<n>-<slug>` for Paperclip.

## Instructions

1. **Intent.** In `intent.md` record the problem, outcome, affected users and systems, constraints and open questions. Link existing issue text instead of copying it. Obtain owner acceptance.
2. **Design.** Check root and target `AGENTS.md` and `CLAUDE.md` plus relevant `docs/design/` contracts. Record requirements, design, answers and unresolved conflicts in `spec.md`. Resolve flagged concerns with the owner and get the spec accepted.
3. **Plan and build.** In `plan.md` give paths, sequence, risks, exclusions and exact proof commands with expected results. Obtain plan acceptance before implementing. Update the plan with deviations. For fixes, record a failing test first and make it pass unchanged. Keep shared curriculum and learner data at the root. Follow the manifest rule in `AGENTS.md` for prompt, roadmap, gate, memory and coverage changes.
4. **Verify.** Run the target engine's checks from `AGENTS.md` and the planned proof. Attach real output. A separate fresh-context verifier must compare the diff with the plan and report a verdict with evidence. Mastery requires a learner attempt and independent verification under the declared gate, executable for programming and ADR-0004 for Level 0.
5. **Review and ship.** Apply `REVIEW.md` to every diff and run `/simplify` and apply its recommendations before committing. Record the verdict, commit and ship decision. Use the receipt template, including first-hand clean-tree proof in `_default` before marking Paperclip done. Require owner approval for merge and production. Follow `docs/sdlc/github-review.md`. Require independent GitHub approval and successful `countersign-gate` and `SDLC guardrails (diff)` checks on the current head. Run `./scripts/merge_pr.sh` from the repository root on an up-to-date main branch. If this checkout lacks the wrapper or its policy, stop before merging and report the missing prerequisite.
6. **Maintain.** Monitoring findings, repeated mistakes and incidents start a new `intent.md`. Add regression coverage or a checklist for incident fixes. Document recurring corrections in the project's canonical instructions.

## Troubleshooting

If proof fails, return to the failing change and verify again. Report missing acceptance, evidence or independent review as pending. Respect `.claude/settings.json` hooks. Overrides for test or generated-file edits require explicit owner approval recorded in the task. Never force-push.

## Examples

- A bounded one-engine fix under roughly 20 lines with no learner or curriculum contract change can combine intent, spec and plan into one accepted task block. Keep verification and review.
- A two-line change to a mastery condition affects the contract. Use the full path, including the manifest and gate-specific proof.
