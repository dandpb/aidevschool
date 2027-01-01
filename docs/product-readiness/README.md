<!-- DO NOT EDIT BY HAND: generated from canonical product-readiness sources -->

# Product Readiness

Regenerate with `python3 docs/product-readiness/tools/cli.py render`.
Readiness is a customer-journey claim; it is not learner completion, evidence, verification, or mastery.

| Use case | Surface | Intended tier | Current outcome | Granted tier | Verified at | Revalidate by | Evidence scope | Reasons/gaps | Promise |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dojotoday-daily-guidance` | dojoToday (secondary companion surface, not a launch entry) | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T16:15:47+00:00` | `2027-01-31` | `2027-01-01T16:15:37Z-dojotoday-active-unit-guidance-mixed-9d711b00`, `2027-01-01T16:15:37Z-dojotoday-read-only-boundary-observed-9d711b00`, `2027-01-01T16:15:37Z-dojotoday-returning-next-day-mixed-9d711b00` | - | Read the current schedule, understand due reviews and the active unit, and follow the documented next action. |
| `literacy-standalone-corridor-mod01-03` | literacyDojo | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T18:43:09+00:00` | `2027-01-31` | `2027-01-01T18:43:08Z-literacy-corridor-gate-retry-mixed-ee71a851`, `2027-01-01T18:43:08Z-literacy-corridor-grandfathered-return-mixed-ee71a851`, `2027-01-01T18:43:08Z-literacy-corridor-happy-path-mixed-ee71a851`, `2027-01-01T18:43:08Z-literacy-corridor-resume-mid-module-mixed-ee71a851`, `2027-01-01T18:43:08Z-literacy-corridor-review-window-mixed-ee71a851` | - | Progress continuously through modules 1-3 (11 lessons), pass each module challenge, return for spaced reviews on the [1,7,21] schedule, and understand the local result and next action. |
| `literacy-standalone-first-lesson` | literacyDojo | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T18:43:09+00:00` | `2027-01-31` | `2027-01-01T18:43:08Z-literacy-happy-path-mixed-ee71a851`, `2027-01-01T18:43:08Z-literacy-resume-mixed-ee71a851`, `2027-01-01T18:43:08Z-literacy-retry-mixed-ee71a851` | - | Complete an assigned lesson, recover from an incorrect attempt, and understand the local result. |
| `minitown-explore-only` | miniTown | `experimental` | `pass` | `experimental` | `2027-01-01T16:15:47+00:00` | `2027-01-31` | `2027-01-01T16:15:37Z-minitown-explore-only-mixed-9d711b00` | - | Explore the local town simulation without a lesson, persistence, progression, evidence, or mastery promise. |
| `os-literacy-guided-mission` | codexDojo OS | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T18:43:09+00:00` | `2027-01-31` | `2027-01-01T18:43:08Z-os-literacy-hosted-mission-mixed-ee71a851`, `2027-01-01T18:43:08Z-os-literacy-returning-device-mixed-ee71a851`, `2027-01-01T18:43:08Z-os-verification-recovery-mixed-ee71a851` | - | Choose an AI track, complete its hosted LiteracyDojo mission, and understand the host result and next action. |
| `os-returning-learner` | codexDojo OS | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T16:15:47+00:00` | `2027-01-31` | `2027-01-01T16:15:37Z-os-onboarding-track-choice-mixed-9d711b00`, `2027-01-01T16:15:37Z-os-returning-device-mixed-9d711b00`, `2027-01-01T16:15:37Z-os-returning-recovery-mixed-9d711b00` | - | Resume the supported local OS state on the same device without repeating completed setup. |
| `os-voxel-guided-missions` | codexDojo OS | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T16:15:47+00:00` | `2027-01-31` | `2027-01-01T16:15:37Z-os-renderer-accessibility-recovery-mixed-9d711b00`, `2027-01-01T16:15:37Z-os-voxel-hosted-missions-mixed-9d711b00`, `2027-01-01T16:15:37Z-os-voxel-returning-device-mixed-9d711b00` | - | Launch each supported hosted voxelDojo mission and receive an accurate host status without a false mastery claim. |
| `pixelquest-evidence-encounter` | PixelQuest | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T16:15:47+00:00` | `2027-01-31` | `2027-01-01T16:15:37Z-pixelquest-encounter-evidence-mixed-9d711b00`, `2027-01-01T16:15:37Z-pixelquest-evidence-recovery-observed-9d711b00`, `2027-01-01T16:15:37Z-pixelquest-returning-evidence-handoff-mixed-9d711b00` | - | Complete a documented encounter, locate its raw evidence, and hand it to the independent verifier. |
| `voxel-standalone-learning-loop` | voxelDojo | `customer-ready` | `pass` | `customer-ready` | `2027-01-01T16:15:47+00:00` | `2027-01-31` | `2027-01-01T16:15:37Z-voxel-accessible-renderer-observed-9d711b00`, `2027-01-01T16:15:37Z-voxel-standalone-loop-mixed-9d711b00`, `2027-01-01T16:15:37Z-voxel-standalone-return-reentry-mixed-9d711b00` | - | Complete the deterministic loop in each declared standalone game and locate raw evidence for independent verification. |

## Status note

`unassessed` means the intended promise has canonical scenarios and guides but no promoted independent assessment.
Published decisions can also be `pass`, `conditional-follow-up`, `downgraded`, `blocked`, or `stale`.
A runnable engine or passing producer test does not grant a readiness tier.

## Canonical sources

- `policy.yaml` owns tiers, severity treatment, outcomes, freshness rules, and the publication gate.
- `inventory.yaml` owns intended promises and use-case scope.
- `scenarios/*.yaml` own executable and observed journey contracts.
- `evidence/results.ndjson` owns append-only promoted scenario facts.
- `assessments/*.yaml` own immutable independent decisions.
- `student-guide.md` and `facilitator-guide.md` own audience guidance.

## Tier elevation and supersession

The current-tier gate in `tools/validate.py` binds only the latest decision per use case (newest `verifiedAt`).
After an intended-tier elevation, strictly older decisions are superseded history: they still obey every
integrity rule (outcome/tier coherence, known runs, duplicate protection) and are exempt only from equality
with the current `intendedTier`, so the gate closes with the new assessment alone — no manual rewrite of past
assessments. Decisions sharing the newest `verifiedAt` all face the gate (fail-closed). A bump without a newer
re-grant stays red with exactly one wrong-tier error on the latest decision, and the claim stales until
re-granted via `enforce`.
