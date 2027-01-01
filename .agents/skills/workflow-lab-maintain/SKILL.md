---
name: workflow-lab-maintain
description: Use quando for conferir divergências ou sincronizar documentação e evidências do Workflow Lab após PASS independente. Não use para corrigir o executor ou emitir o próprio PASS.
---

# Manter o Workflow Lab

Exija [workflow-lab-verify](../workflow-lab-verify/SKILL.md) independente com `PASS`, SHA e estado correspondentes, comando, código de saída, resultado e artefato. Se faltar prova ou a versão mudou, solicite nova verificação. Sem pedido atual de manutenção, atualização ou sincronização, apenas relate divergências. A promoção para `evidence/` exige autorização explícita.

## Conferir o que foi publicado

1. Compare [SPEC.md](../../../docs/curso/workflow_lab/SPEC.md), [registry.py](../../../docs/curso/workflow_lab/registry.py) e [fixtures](../../../docs/curso/workflow_lab/fixtures/). Confira `cycle_id`, `handler`, `lesson_id`, `requires` e `artifact_path`. Cada lição de 00 a 09 precisa de consumidor posterior.
2. Confronte [evidence/full-run-final/](../../../docs/curso/workflow_lab/evidence/full-run-final/) com o contrato e o PASS. Confira ordem, hashes, caminhos e status no `learning.ndjson` e nos artefatos. `report.md` deve identificar-se como projeção. Uma execução parcial que aproveita requisitos do ledger pode funcionar, mas só as 11 fixtures em saída nova sustentam a prova canônica.
3. Confira números, exemplos, links e resultados em [VALIDACAO.md](../../../docs/curso/workflow_lab/VALIDACAO.md), [README do laboratório](../../../docs/curso/workflow_lab/README.md), [index.html](../../../docs/curso/index.html), [README do curso](../../../docs/curso/README.md) e [WORKFLOW-PERMANENTE.md](../../../WORKFLOW-PERMANENTE.md). Limite as afirmações aos resultados observados. Dados sintéticos não demonstram produção, adoção, satisfação ou aprendizado humano.
4. Confira as três skills no [índice humano](../../../docs/curso/workflow_lab/skills/executar-workflows-cumulativos.md), os caminhos no [MANIFEST.md](../../../engines/codexDojo/ecosystem/MANIFEST.md) e cada pasta de skill com o `quick_validate.py` do Skill Creator.

## Sincronizar dentro do pedido

Corrija apenas divergências autorizadas. Na raiz, para confirmar uma mudança ou preparar nova verificação, use uma saída local inédita, sem rede, segredos reais ou alterações em `learner/`. Se a evidência estiver antiga, compare os bytes antes de promovê-la.

```sh
VERIFY_TMP="$(mktemp -d)" || exit 1
[ -n "$VERIFY_TMP" ] && [ -d "$VERIFY_TMP" ] || exit 1
python3 -B -m pytest docs/curso/workflow_lab -q -p no:cacheprovider --basetemp="$VERIFY_TMP/pytest" || exit 1
python3 -B docs/curso/workflow_lab/lab.py --fixtures docs/curso/workflow_lab/fixtures --output "$VERIFY_TMP/workflow-lab"
```

Se o teste, CLI ou verificação revelar defeito de execução, pare e encaminhe a mensagem exata a [workflow-lab-build](../workflow-lab-build/SKILL.md). Preserve código, testes e fixtures. Falhas de contrato ou handler precedem as escritas. A substituição é atômica por arquivo e uma falha entre escritas pode deixar saída parcial.

Informe comparações, mudanças e limites. Após edições, peça outro `workflow-lab-verify` independente.
