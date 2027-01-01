# Spec: renovar as avaliações sobre a árvore 9d711b00

Change-id: 2027-01-01-retomar-jornadas · From: intent/2027-01-01-retomar-jornadas/intent.md · Status: accepted

## Requirements

1. Verificar a preservação das diferenças locais ao sincronizar a base.
2. Exigir relatórios do mesmo commit, asserções independentes dos 27 cenários e ausência de avaliações vencidas.
3. Verificar o mapa publicado, erro recuperável, conclusão e reabertura com perfis sintéticos, sem gravar progresso artificial.

## Design

Aplicar o fluxo de docs/product-readiness/REGRANT-RUNBOOK.md. Arquivar relatórios de seis aplicações, observações, candidato e decisão pelo CLI. Registrar os resultados dos sites à parte, sem atribuir a eles o SHA local.

## Policy applied

AGENTS.md, REVIEW.md e docs/product-readiness/policy.yaml em 9d711b00. Manter o período padrão de 30 dias e o escopo experimental do miniTown.

## Flagged concerns

O responsável autorizou a atualização automática da referência do teste de histórico em GH-777. A aprovação da publicação e a confirmação de merge são decisões separadas da validação local.

## Out of scope

Deploy, mudança nas regras de qualidade e certificação de domínio por alunos reais.
