---
name: workflow-lab-build
description: Use quando for criar ou corrigir um ciclo do Workflow Lab, incluindo contrato, fixture, handler e teste. Não use para emitir o veredito independente ou publicar evidências.
---

# Construir ciclos do Workflow Lab

Siga o [contrato](../../../docs/curso/workflow_lab/SPEC.md) e o [README](../../../docs/curso/workflow_lab/README.md) em `docs/curso/workflow_lab/`. Use dados sintéticos, sem rede, relógio implícito, arquivos reais, segredos ou estado de `learner/`.

1. Escolha o `cycle-NN` e confira se um novo ID está livre. Escreva o teste focado e observe a falha antes da implementação. Verifique o artefato determinístico e a rejeição de entrada inválida antes da persistência.
2. Ajuste o contrato e a fixture JSON em `fixtures/`. Preserve `cycle_id`, `handler`, `requires`, `lesson_id`, `lesson_text` e `artifact_path`. `cycle-00` referencia o exemplo existente. Os demais geram artefatos.
3. Implemente em `handlers/` e registre em `registry.py`. Consuma só as lições de `requires`, na ordem declarada. Rejeite dependências ausentes, adiantadas, duplicadas ou cíclicas. Cada lição de 00 a 09 deve ter consumidor posterior.
4. Na raiz, rode o arquivo de teste do ciclo e a suíte. Com os testes verdes, refatore preservando imports de pacote e serialização. Repita os testes após a mudança.

```sh
python3 -B -m pytest docs/curso/workflow_lab/test_lab.py -q
python3 -B -m pytest docs/curso/workflow_lab -q
```

No exercício do README, `cycle-01` com `requires=[]` deve retornar 1 e `cycle-01 requires at least one lesson` em stderr, sem gravar o artefato. Falhas entre escritas podem deixar saída parcial.

Entregue comandos e resultados a [workflow-lab-verify](../workflow-lab-verify/SKILL.md) em outro contexto. Preserve HTML, `evidence/` e o relatório final. `report.md` é uma projeção do ledger.
