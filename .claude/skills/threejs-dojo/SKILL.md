---
name: threejs-dojo
description: "Use when building or verifying one didactic Three.js game for a programming concept in AiDevSchool, including a pixel-quest encounter or a voxelDojo assignment. Do not use for catalog-wide dispatch, Level 0 literacy or granting learner mastery."
---

# One concept, one playable attempt

## Quick start

Invoke `/threejs-dojo <concept-slug>` from the ecosystem. Read `docs/loops/threejs-dojo/memory.md` first. Use the engine's `AGENTS.md` and `DESIGN.md`. The cross-engine contract in `docs/design/teaching-game-contract.md` wins on conflicts.

- Loop Training Mode: ON
- Retry cap: 3
- Verification threshold: 8/10
- Output dir: `.loops/threejs-dojo/output/<concept-slug>/`

ON waits for approval before each step. OFF runs autonomously with the same checks and limits. Skip only proven, unchanged work in steps 2–4. Always decide the route, verify independently and record the run.

## Instructions

1. **Route.** Confirm the slug and learning goal in `curriculum/catalog.md`, the project spec and the unit in `learner/learning_state.yaml`. Ask for a missing slug and stop on an unconfirmed mapping. Write `decision.md` with `shape: A` or `shape: B`, engine, target and rationale in at most six lines. Honor the batch assignment when present.
   - **A** extends `engines/pixelDojo/pixel-quest/` for a rule or budget that fits its HUD.
   - **B** uses an isolated Vite app for a mechanic requiring a new world. Keep a specified pixelDojo sibling in `engines/pixelDojo/games/<slug>/`. For voxelDojo use the existing `catalog.json` mapping or an assigned `engines/voxelDojo/game-<NN>-<slug>/`. Justify any overlap with a pixel game.
2. **Plan.** Commit `engines/<engine>/docs/plans/<slug>.md` using the engine's `PLAN.md`. Cover concept, player goal, mechanic mapping, loop, controls, win/fail and evidence (`unit_id`, metrics, `pass`). Use pixelDojo sections 1–6 and 11 or the voxelDojo template including why 3D and the headless simulation. Reuse an unchanged successful plan. Retry once.
3. **Build.** Keep state in testable TypeScript, rendering in plain Three.js and packs declarative. For A, use `docs/content-packs.md` to wire the typed encounter, driver, registry, metrics, evidence reader, pack types, validator and curriculum entry. For B, mirror the target workspace's strict TS, Vite, Biome, Vitest and Playwright setup with app-local `dev`, `lint`, `typecheck`, `test`, `build` and `smoke` scripts, a README and screenshot directory. Use `game-10-hash-ring` as the voxel reference. Keep `src/index.ts` headless there and start WebGL in `src/main.ts`. Confirm lint and typecheck. Reuse an existing implementation only with passing checks and no smoke regression.
4. **Prove.** From the app, require green `pnpm run lint`, `pnpm run typecheck` (or `pnpm exec tsc --noEmit`), `pnpm run test`, `pnpm run build` and `pnpm run smoke`. Playwright must exercise the mechanic to completion, save the screenshot under `shots/` for pixel-quest or `.logs/` for voxelDojo following the app’s smoke test and capture a matching valid `EVIDENCE <json>` console line and browser record. Use `@aidevschool/evidence` and `window.__pixelQuestEvidence` or `window.__voxelDojoEvidence`. Retain the raw log. Reuse proof only if all inputs are unchanged and every artifact still exists.
5. **Verify.** Give a separate fresh-context verifier only the slug, one-sentence completion criterion from the curriculum, plan, diff or source paths, evidence, screenshot and gate contract. Require `result: PASS`, `done_rule: PASS` and `score >= 8` out of 10. Record `evidence_checked`, `failed_criteria`, `retry_target` and `confidence` in the verdict. No producer self-grading.
6. **Record.** Save the artifacts below. Retry a failed log write once.

## Output & Memory

Keep `decision.md`, `plan.md` (or pointer), `evidence.json`, `screenshot.png` and `verifier-report.json` in the output directory. Record missing items on partial runs. Append the timestamped `Run` entry using the memory file's schema, including skips, retries, score, result, paths and a lesson. For parallel batches, hand the entry to the coordinator for serialized append.

Games and loop agents never write `learner/`, `units_log` or `.mavis/`. Only `learner/gate/` can determine mastery through the substrate. Generated outputs and screenshots are evidence only.

## Troubleshooting

Retry only the named failing step within its cap. If independent verification is unavailable, the situation is unsafe or a dependency is missing, report the block. At exhaustion give the best path, last failed criteria, step and next action. Keep mode and thresholds unchanged. If subagents are unavailable, request an independent fresh-context review of the artifacts. Never certify your own work.

## Examples

- `01_rate_limiter` → inspect the existing token-bucket encounter before adding a rule to shape A.
- `10_distributed_cache` → inspect `game-10-hash-ring` for shape B. A screenshot without a matching event fails step 4.
