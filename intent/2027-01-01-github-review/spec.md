# Spec: vincular o parecer a uma identidade independente

Change-id: 2027-01-01-github-review · From: intent.md · Status: accepted

## Requirements

1. Aceitar aprovação nativa de outro colaborador com escrita ou parecer assinado por agente com chave pública autorizada pelo responsável para o PR.
2. Invalidar cabeça antiga, revogação, reabertura, parecer adulterado ou apagado e falha de transporte.
3. Combinar a revisão com todas as verificações obrigatórias e repetir a decisão imediatamente antes do merge.

## Design

Usar registros da API do GitHub, identidade numérica de autor e revisor, e OpenSSH para validar o agente sem expor chave privada. O parecer assinado vincula base, cabeça, repositório, PR, comentário e conteúdo. A variável pública do repositório delimita a delegação.

## Policy applied

AGENTS.md, REVIEW.md e autorização do responsável em 01/01/2027 para migrar a entrada única uma vez usando sua versão revisada, sem mudar a proteção.

## Flagged concerns

A conta GitHub é compartilhada. O responsável autoriza a impressão digital fora do PR. Quem produz a mudança não detém a chave do revisor.

## Out of scope

Deploy das aplicações, modificação de testes protegidos das aplicações ou remoção de dados históricos.
