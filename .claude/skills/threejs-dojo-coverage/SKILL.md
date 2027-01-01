---
name: threejs-dojo-coverage
description: "Use when asked to run threejs-dojo across the programming curriculum or verify full voxelDojo game coverage in AiDevSchool. Do not use for a single game, Level 0 literacy, code coverage percentages or learner promotion."
---

# Verify teaching games across the programming catalog

## Quick start

Read `docs/loops/threejs-dojo-coverage/memory.md` first. Each worker uses `.claude/skills/threejs-dojo/SKILL.md` for one concept. The coordinator owns routing, isolation, collection and a separate coverage review.

- Loop Training Mode: ON
- Retry cap: 3 per slug inside `/threejs-dojo`
- Verification threshold: 8/10 at both levels
- Concurrency cap: 18, limited by available sessions and safe isolation
- Engine: voxelDojo for new work
- Output dir: `.loops/threejs-dojo-coverage/output/<run-id>/`
- Per-slug output: `.loops/threejs-dojo/output/<slug>/`

ON waits for approval before preflight, dispatch and batch verification. OFF runs autonomously under the same limits. Honor the inner loop's controls. Never lower a threshold or change mode to pass.

## Instructions

1. **Preflight.** Use an ISO timestamp and short suffix for the run ID. Select the 18 programming slugs `01_rate_limiter` through `18_search_engine` from `curriculum/catalog.md`. Check each project spec, `learner/learning_state.yaml`, `docs/loops/threejs-dojo/ROUTING_MANIFEST.md` and `engines/voxelDojo/catalog.json`. Confirm actual package, port, unit and teaching goal. A historical DONE label alone proves nothing. Write one `manifest.md` row per slug even if the mapping is missing. Retry parsing once on mismatch and report unresolved rows.
2. **Route.** Use `voxelDojo` for fresh work with `engines/voxelDojo/PLAN.md`, `docs/ARCHITECTURE.md` under that engine and `game-10-hash-ring` as reference. Preserve existing app names. Only reuse a prior result as `accept` when the independent `verifier-report.json` passes the criteria below, proof is present and all inputs are unchanged since verification. Retain the original worker ID and score, then recheck in batch review. Never count a pixel-only result toward voxel-only coverage. Do not duplicate a game without the 3D rationale required by the engine.
3. **Dispatch.** Allow one outer attempt per slug, with the single crash or timeout exception under Troubleshooting. Start one independent worker per fresh slug using `mavis session new general --title "threejs-dojo-coverage <slug>"` and `mavis communication send` where available. Send run ID, slug, engine, unit, app, port, completion criterion, plan path, output directory, inner skill and return session. Each worker runs the six inner steps and reports via `mavis communication send --to <root-session-id> --command prompt --content "<slug>: <PASS|FAIL>, score=<n>/10, retry_target=<step-or-none>"`. Attach the separate verifier's session ID for the independence check.
4. **Collect.** Do not retry collection. Report a bookkeeping failure immediately. Finalize `manifest.md` and `coverage.csv` with the same 18 rows. Include `slug, engine, score, evidence_path, plan_path, screenshot_path, verifier_path, worker_session_id` in the CSV. Track status, rationale, verifier identity, failed criteria and retry target per row. Map score and verifier_path to `verifier_score` and `verifier_report_path` in the manifest. Use explicit FAIL markers for missing proof. No pending rows or invented scores.
5. **Verify.** Use a separate fresh reviewer session titled `threejs-dojo-coverage verifier <run-id>`. Give it only the goal, done rules, manifest, CSV, verdict paths, proof logs and read-only gate contract. The reviewer must inspect actual artifacts and return the report below. Finish the audit trail even on partial runs.

## Isolation

Prepare dependencies once at the pnpm workspace root. Workers own only their assigned `engines/voxelDojo/game-<NN>-<slug>/`, `engines/voxelDojo/docs/plans/<slug>.md` and per-slug output. Use app-local checks and distinct ports. Serialize shared edits, including the Git index, lockfile, catalog and log appends, through the coordinator. No coordinator, worker or reviewer writes `learner/`, `units_log` or `.mavis/`. Game coverage never grants mastery. Keep generated artifacts out of source.

## Done rules

- Each counted row needs an independent verifier distinct from its producer, `result: PASS`, `done_rule: PASS` and score ≥ 8/10. Check the committed engine plan, `plan.md` or its pointer, `verifier-report.json`, `screenshot.png`, `evidence.json` and a matching `EVIDENCE <json>` console line for that unit.
- Require 18 distinct eligible slugs, `closed == total == 18`, batch `result: PASS`, `done_rule: PASS`, score ≥ 8/10 and `confidence: high`. Otherwise report PARTIAL with every gap.

Keep screenshots and evidence in the game’s `.logs/` as required by `docs/design/teaching-game-contract.md`. Preserve Pixel’s native `shots/` originals as the source for copies.

## Output & Memory

Beside the manifest and CSV save `batch-verifier-report.json` with `score, result, done_rule, closed, total, evidence_checked, failed_criteria, retry_target, confidence`. In `report.md` list each status, open retry targets, concurrency issues and a link to the run log. Append a timestamped `Batch` entry using the memory file schema. Include mode, scope, distribution, concurrency, skips, reruns, scores, verdict, output and lessons per failure. Retry a log write once.

## Troubleshooting

- A crashed or timed-out worker without a verdict gets one redispatch after confirming it stopped. On another crash mark FAIL with `retry_target: step-1-preflight`. Preserve regular verifier failures and continue other slugs. Never restart an exhausted inner loop.
- Isolate port or workspace collisions before retrying. Report missing dependencies, unsafe changes or unavailable independent sessions as blockers. A broken CSV blocks completion.
- Retry batch verification once against the failed criteria. On exhaustion give the last findings, open slugs and one concrete next action.

## Examples

- A passing report predating a changed simulation → rerun that slug.
- Seventeen verified games and one missing screenshot → PARTIAL 17/18, target step 4 for that slug.
