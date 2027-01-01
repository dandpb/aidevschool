---
name: verificar-workflow
description: "Use quando pedirem verificação independente de um workflow criado ou corrigido na biblioteca ou do exemplo-pratico. Não use para corrigir, auditar em lote ou aprovar a própria produção."
---

# Verificar um workflow

## Instruções

1. Leia em contexto independente o comando em `.claude/commands/` e o `RESULTADO.md` do fluxo (`README.md` em `exemplo-pratico/`).
2. A partir de `dev-workflow-claude/`, reexecute o bloco bash de `## Como reproduzir` e registre o exit code. Em clone novo, restaure antes os históricos conforme `CLAUDE.md`, regra 7.
3. Confronte o antes (commit, log ou cópia) e os resultados observados com o alegado, incluindo testes, tempos, falhas, versões e tags. Verifique se o comando funcionaria em outro projeto.
4. Entregue uma tabela fluxo × checagem × resultado com todas as ressalvas. APROVADO exige exit 0, evidência confirmada e comando genérico.

## Erros

Reprove divergência relevante ou histórico sem prova. Se faltar ambiente, informe o impedimento sem aprovar. Devolva as correções ao produtor.

## Exemplos

Exit 0 com 7 testes dos 9 declarados → REPROVADO. Com 9, antes comprovado e comando reutilizável → APROVADO.
