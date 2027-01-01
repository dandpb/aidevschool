# Spec: Preserve decision boundaries while shortening skill instructions

Change-id: 2026-12-12-simplificar-skills · From: intent/2026-12-12-simplificar-skills/intent.md · Status: accepted

## Requirements

1. Keep all ten `SKILL.md` paths, frontmatter names, languages, callable interfaces and evidence formats. Give each description a positive trigger and a concrete exclusion. Replace repeated background with local references, brief examples and actionable failure handling.
2. Retain owner acceptance before implementation, protected tests and generated paths, independent review and the current-head countersign for merges. Preserve existing hook restrictions and the pre-commit `/simplify` rule.
3. Keep a single playable concept distinct from a batch across the 18 programming projects. Preserve training approvals, retry limits, per-game proof, separate batch review and partial reporting. Use engine-specific package mappings and serialize shared workspace writes.
4. Keep the learner attempt, evaluation and independent mastery decision separate. Use executable evidence for programming and the Level 0 checklist for the no-code track. Teaching games emit raw evidence only. Tutor thresholds come from the canonical configuration.
5. Keep the Node demo library's reproducible commands, historical evidence and independent verdict. In the Python Workflow Lab preserve deterministic fixtures, declared dependencies, independent replay and maintenance only after a matching PASS. Promotion of evidence still needs authorization.
6. Require zero blocking findings from `score_skill.py` for every listed skill, a clean whitespace check and independent evidence that these safeguards survived the edit.

## Design

The plan identifies seven Claude skills and three Workflow Lab skills for agents. Scope each description to its host project. Separate game production from coverage, tutoring from implementation, and creation from verification and maintenance. Map the ten files in `engines/codexDojo/ecosystem/MANIFEST.md`. No runtime, YAML, evidence or derived-view updates are required.

## Policy applied

Compare the Windows checkout at `5cb3c68b` and the Hostinger checkout at `ed8c3da0` against their own originals. Follow `AGENTS.md`, `CLAUDE.md`, `docs/sdlc/README.md`, `REVIEW.md`, engine guides, `docs/design/teaching-game-contract.md`, `dev-workflow-claude/CLAUDE.md` and `docs/curso/workflow_lab/SPEC.md`.

## Flagged concerns

- **Repository owner.** The two checkouts are at different revisions. The Hostinger revision lacks the merge wrapper, so a merge there would require reconciling that policy first. Reconcile with the destination revision before any future integration. Approval here covers edits to the two working copies only.
- **Independent reviewer.** A validator score measures document checks. Check behavior-sensitive guidance against the contracts, especially partial coverage, the training gate and verifier independence.

## Out of scope

Changing hooks, product code, tests, curriculum, learner records, generated outputs or published evidence. No commit, merge, push, release or claim of improved model performance.
