# Intent: Simplify ten AiDevSchool skills

Requested by the repository owner · Change-id: 2026-12-12-simplificar-skills · Status: accepted

The owner approved local simplification of the ten skills in the current task on 2026-12-12. The approval covers the scope and safeguards below.

## Problem

Repeated procedures and overlapping descriptions make it harder to select a skill or find the decision that requires independent review. The batch game instructions also assume isolated lockfiles, while voxelDojo uses a shared pnpm workspace.

## Proposed outcome

An agent can identify when to use each skill, the expected evidence, the conditions for stopping and who can approve the result. All ten retain their existing identifiers and pass the static validator without blocking findings.

## Affected users and systems

Maintainers and tutors using the engineering, game, learning and workflow skills listed in [the plan](plan.md). The ecosystem manifest maps those instructions to their owners.

## Constraints

Keep owner approvals, independent verification, learner safeguards, hook protections and evidence requirements intact. Limit edits to the two working copies listed in the plan. No commit, publication, deployment or learner-state change.

## Open questions

How should the skills distinguish the two workflow libraries, a single game from a batch, and a verified artifact from human mastery? The [spec](spec.md) defines these boundaries.
