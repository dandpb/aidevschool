---
name: novo-workflow
description: "Use quando pedirem um novo fluxo em dev-workflow-claude/workflows com comando, demo e prova executável. Não use para manter a biblioteca ou dar o veredito independente."
---

# Criar um workflow

## Instruções

Em `workflows/NN-slug/`, siga os exemplos 02–11.

1. Escreva `.claude/commands/<nome>.md` com `description` no frontmatter, passos numerados em pt-BR e `$ARGUMENTS` se útil. O comando deve funcionar fora do demo.
2. Monte `demo/` com Node puro e `node:test`. Use Git só no demo e se necessário. Se copiar `exemplo-pratico/`, exclua da cópia `.claude/` e `README.md`, ajuste `package.json` e retire do `CLAUDE.md` as referências a `/nova-feature` e ao agente `verificador`.
3. Preserve o antes em commit, log ou cópia. Execute o fluxo e cole a saída real em `RESULTADO.md`, com estas seções de nível 2 em ordem — `Problema que resolve`, `O comando`, `Execução real`, `Como reproduzir` e `Valor para o dev`.
4. Em `## Como reproduzir`, use um bloco bash único que prove o resultado e termine com exit 0 a partir de `dev-workflow-claude/`, com caminhos relativos. Rode `node tools/auditar-workflows.mjs` nessa raiz e peça `verificar-workflow` a outro agente.
5. Só após APROVADO, sincronize tabela e card das Partes 11/12 do `index.html` com dados reais e ressalvas. Audite novamente.

## Erros

Para falhas ou históricos ausentes em clone novo, siga `auditar-workflows`. Sem prova do antes, reproduza a partir do estado inicial antes de solicitar o veredito.

## Exemplos

Para `/comparar-testes`, registre os dois relatórios no demo. O comando recebe o alvo via `$ARGUMENTS`, sem fixar o caminho desse demo.
