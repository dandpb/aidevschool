# Plan: migrar a revisão e testar a integração do #778

Change-id: 2027-01-01-github-review · From: spec.md · Status: approved

## Files that change

Scripts de revisão e integração em scripts/, workflows de CI, revisão e auditoria em .github/workflows/, AGENTS.md, MANIFEST e documentação em docs/sdlc/.

## Order of work

1. Reproduzir a recusa do controle anterior. Testar os dois caminhos de aprovação e todas as condições de rejeição.
2. Executar os testes de regressão locais, submeter a migração à revisão independente e aos controles do GitHub.
3. Integrar a migração aprovada pela entrada revisada e sincronizar o #778. Exigir uma segunda revisão no novo commit.

## Risks

Uma chave no próprio diff permitiria autoaprovação. A autorização reside fora da branch. A atualização da base invalida recibos assinados.

## Proof

Executar `python3 scripts/test_github_review.py`, `python3 scripts/countersign_gate_check.py --self-test`, `bash scripts/merge_pr.sh --self-test`, `bash scripts/sdlc_guard_check.sh --self-test` e testes da auditoria de remoção e da mensagem de merge. Requerer saída zero, CI completo e parecer atual.

## Verification split

Um agente separado lê os diffs e verifica a evidência antes de assinar cada decisão. A chave privada nunca é entregue ao produtor.
