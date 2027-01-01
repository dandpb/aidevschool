# Plan: Simplify ten skills in both working copies

Change-id: 2026-12-12-simplificar-skills · From: intent/2026-12-12-simplificar-skills/spec.md · Status: approved

## Files that change

Seven Claude skills

- `.claude/skills/ai-native-sdlc/SKILL.md`
- `.claude/skills/threejs-dojo/SKILL.md`
- `.claude/skills/threejs-dojo-coverage/SKILL.md`
- `engines/miniMaxEvolutionEngine/.claude/skills/agora-continuum/SKILL.md`
- `dev-workflow-claude/.claude/skills/auditar-workflows/SKILL.md`
- `dev-workflow-claude/.claude/skills/novo-workflow/SKILL.md`
- `dev-workflow-claude/.claude/skills/verificar-workflow/SKILL.md`

Three Workflow Lab skills

- `.agents/skills/workflow-lab-build/SKILL.md`
- `.agents/skills/workflow-lab-verify/SKILL.md`
- `.agents/skills/workflow-lab-maintain/SKILL.md`

Documentation

- `engines/codexDojo/ecosystem/MANIFEST.md`
- `intent/2026-12-12-simplificar-skills/` — `intent.md`, `spec.md` and `plan.md` (new)

## Order of work

1. Compare checkout status and original skill hashes with the reviewed inputs. Preserve concurrent edits. Record owner approval and these scope boundaries.
2. Apply the reviewed skill text, preserving names and interfaces. Map the files in the ecosystem manifest.
3. Check names, references, evidence rules and validator results. Record actual output in the task report. Correct discrepancies and rerun the affected checks.
4. Obtain a fresh independent review against this plan and [the spec](spec.md). Leave the changes in the checkout without committing or publishing.

## Risks

The main risk is losing an approval or evidence condition while shortening a prompt. Keep such conditions explicit, including failure paths. Avoid global text replacement across distinct workflow libraries. Recheck any changed source before applying a proposal.

## Proof

From the Windows checkout root in PowerShell, use the installed validator on the ten paths listed above. On the Hostinger checkout run the equivalent checks with Python 3 and Git. Check that both copies match after normalizing line endings. Stop before merge if the merge wrapper is unavailable in that revision.

```powershell
$plan = 'intent/2026-12-12-simplificar-skills/plan.md'
$validator = Join-Path $HOME '.agents/skills/skill-validator/scripts/score_skill.py'
$files = @(Select-String -LiteralPath $plan -Pattern '^- `([^`]+/SKILL\.md)`$' |
    ForEach-Object { $_.Matches[0].Groups[1].Value })
if (($files | Sort-Object -Unique).Count -ne 10) { throw 'Expected ten distinct skills' }
foreach ($file in $files) {
    $folder = Split-Path -Parent $file
    $name = Split-Path -Leaf $folder
    if (-not (Select-String -LiteralPath $file -Pattern "^name: $name$")) { throw $file }
    $report = python -B -X utf8 $validator $folder --json | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0 -or $report.blocked -ne $false) { throw "Validation failed for $name" }
    Write-Output "$name blocked=$($report.blocked)"
}
git diff --check
if ($LASTEXITCODE -ne 0) { throw 'Whitespace check failed' }
git status --short --untracked-files=all
```

Expect ten distinct names with `blocked=False`, no whitespace errors and only the listed edits attributable to this task. Inspect the three new files directly because Git diff omits untracked files.

## Verification split

The producer records the checks above. A separate reviewer inspects the local diff and new files in the order in `REVIEW.md`. Compare correctness with the plan, test evidence, conventions, and security and hygiene. Confirm that approval, proof, retry and learning protections remain effective. Report PASS or FAIL with file references and unresolved findings. No producer self-approval.
