---
name: workflow-lab-verify
description: Use quando pedirem validação independente, regressão ou prova de determinismo do Workflow Lab. Não use para corrigir código ou atualizar documentação e evidências publicadas.
---

# Verificar o Workflow Lab

Verifique o [contrato](../../../docs/curso/workflow_lab/SPEC.md) e o [procedimento](../../../docs/curso/workflow_lab/README.md) em contexto independente. [VALIDACAO.md](../../../docs/curso/workflow_lab/VALIDACAO.md) é histórico. Trabalhe sem rede. Escreva somente em `VERIFY_TMP`, preservando código, fixtures, HTML, `learner/`, `evidence/` e arquivos rastreados.

## Reproduzir em duas saídas novas

Na raiz, use Python 3.11+ com pytest. Registre separadamente cada comando, código, stdout, stderr, critério de sucesso e caminho da prova. Evite `set -e` para conseguir relatar a primeira falha. Se a preparação falhar, pare antes de escrever em caminhos não confirmados.

```sh
REPO_ROOT="$(git rev-parse --show-toplevel)" || exit 1
VERIFY_TMP="$(mktemp -d)" || exit 1
[ -n "$VERIFY_TMP" ] && [ -d "$VERIFY_TMP" ] || exit 1
LAB="$REPO_ROOT/docs/curso/workflow_lab/lab.py"
FIXTURES="$REPO_ROOT/docs/curso/workflow_lab/fixtures"
export PYTHONDONTWRITEBYTECODE=1
git -C "$REPO_ROOT" status --short -- learner > "$VERIFY_TMP/learner-before.txt"
python3 -m pytest "$REPO_ROOT/docs/curso/workflow-exemplo/test_export_tasks.py" "$REPO_ROOT/docs/curso/workflow_lab" -q -p no:cacheprovider --basetemp="$VERIFY_TMP/pytest"
python3 "$LAB" --fixtures "$FIXTURES" --output "$VERIFY_TMP/run-a" > "$VERIFY_TMP/a.json"
(cd "$VERIFY_TMP" && python3 "$LAB" --fixtures "$FIXTURES" --output "$VERIFY_TMP/run-b") > "$VERIFY_TMP/b.json"
```

Registre a contagem de testes observada. A suíte e as duas execuções em diretórios distintos devem retornar zero. A comparação abaixo exige os 11 ciclos em ordem, os mesmos 12 arquivos byte a byte e a resolução exclusiva das lições declaradas.

```sh
python3 - "$VERIFY_TMP" <<'PY'
import json, sys
from pathlib import Path

root = Path(sys.argv[1])
ids = [f"cycle-{i:02}" for i in range(11)]
files = {"learning.ndjson", "report.md", *(f"artifacts/{c}.json" for c in ids[1:])}
for label in ("a", "b"):
    run = root / f"run-{label}"
    if json.loads((root / f"{label}.json").read_bytes())["cycles_completed"] != ids:
        sys.exit(f"ciclos incorretos em {label}")
    paths = {p.relative_to(run).as_posix() for p in run.rglob("*") if p.is_file()}
    if paths != files:
        sys.exit(f"arquivos divergentes em {label} {paths ^ files}")
for name in sorted(files):
    if (root/"run-a"/name).read_bytes() != (root/"run-b"/name).read_bytes():
        sys.exit(f"bytes divergentes em {name}")
    print(name)
if "Derived projection; not independent evidence." not in (root/"run-a"/"report.md").read_text("utf-8"):
    sys.exit("rótulo ausente")
rows = [json.loads(line) for line in (root/"run-a"/"learning.ndjson").read_bytes().splitlines()]
if [r["cycle_id"] for r in rows] != ids:
    sys.exit("ordem do ledger inválida")
prior, consumed = set(), set()
for r in rows:
    req = r["requires"]
    if r["status"] != "completed" or len(req) != len(set(req)) or r["lesson_id"] in prior:
        sys.exit(f"registro inválido em {r['cycle_id']}")
    if [v["lesson_id"] for v in r["resolved_requires"]] != req or not set(req) <= prior:
        sys.exit(f"resolução incorreta em {r['cycle_id']}")
    consumed.update(req)
    prior.add(r["lesson_id"])
if not {r["lesson_id"] for r in rows[:10]} <= consumed or len(rows[-1]["requires"]) != 3:
    sys.exit("consumo de lições inválido")
PY
```

## Conferir o curso e emitir o veredito

```sh
python3 "$REPO_ROOT/docs/curso/validate_course.py"
git -C "$REPO_ROOT" status --short -- learner > "$VERIFY_TMP/learner-after.txt"
cmp "$VERIFY_TMP/learner-before.txt" "$VERIFY_TMP/learner-after.txt"
```

Exija âncoras e links locais válidos, zero recursos externos, JavaScript dispensável e estado Git visível de `learner/` inalterado.

Em `$VERIFY_TMP/verification-report.md`, reúna data e hora, raiz, temporário, commit e estado revisado, provas de cada comando, os 12 caminhos comparados, resolução das lições, curso e `learner/`. Dê um único `PASS` se tudo passou nesta execução. Caso contrário, registre `FAIL` com a primeira falha e preserve os diagnósticos. A falta de `run-b/artifacts/cycle-04.json` invalida a prova mesmo com ambos os CLIs retornando zero.
