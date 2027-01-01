# Intent: recuperar a revisão independente de PRs no GitHub

Author: responsável pelo projeto · Change-id: 2027-01-01-github-review · Status: accepted

[PR #778](https://github.com/dandpb/aidevschool/pull/778) — “producer unattributed”.

## Problem

A instância de registro foi encerrada. O controle obrigatório bloqueia o PR mesmo depois de uma revisão local.

## Proposed outcome

Exigir um parecer independente verificável no GitHub sobre a revisão exata, inclusive na hora da integração.

## Affected users and systems

Contribuidores, revisores, GitHub Actions e a entrada única de merge.

## Constraints

Preservar a proteção de main, os testes e o histórico. Não aceitar aprovação do próprio autor por texto livre.

## Open questions

Como validar um segundo agente quando há apenas um colaborador?
