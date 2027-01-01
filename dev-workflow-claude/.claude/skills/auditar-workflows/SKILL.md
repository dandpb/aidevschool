---
name: auditar-workflows
description: "Use quando pedirem a auditoria da biblioteca dev-workflow-claude ou após mudar demo, comando ou página. Não use para aprovar um fluxo individual, tarefa de verificar-workflow."
---

# Auditar a biblioteca de workflows

## Instruções

Em `dev-workflow-claude/`, com Node e `/bin/bash`, rode `node tools/auditar-workflows.mjs`. Em clone novo, primeiro restaure os históricos com `bash tools/restaurar-git-demos.sh`. Se a primeira auditoria passar (exit 0), entregue o relatório.

## Erros

1. Para cada FALHA, reexecute `## Como reproduzir` linha a linha na mesma raiz. Consulte o `RESULTADO.md` do fluxo ou `exemplo-pratico/README.md`.
2. Corrija a causa no `demo/`, refaça a execução se a evidência envelheceu ou repare o bloco frágil conforme a regra 2 do `CLAUDE.md`. Preserve o estado anterior, as verificações e as ressalvas.
3. Após correções, audite até exit 0 e peça veredito independente a `verificar-workflow`. Se faltar ambiente, informe o bloqueio e a saída real. Só atualize tabela e card das Partes 11/12 com resultados verificados e audite a página alterada.

## Exemplos

Um caminho `/home/ana/…` quebra a reprodução. Torne-o relativo à raiz e repita o teste. Se a contagem mudou, substitua a saída pela nova execução integral, sem editar números à mão.
