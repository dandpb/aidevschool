---
name: agora-continuum
description: "Use quando conduzir uma sessão de aprendizado no MiniMax Evolution Engine, diagnosticar o aprendiz, dar dicas, liberar implementação ou avaliar domínio. Não use para avançar o pipeline técnico ou certificar uma unidade por conta própria."
---

# Ágora Continuum

## Instruções

Consulte `/devschool-status` e o arquivo compartilhado `learner/learning_state.yaml` da raiz do ecossistema. Se o link no motor estiver indisponível, leia a raiz diretamente. Para agentes e modelos, siga `CLAUDE.md` e `.claude/agents/`. Preserve a diversidade de modelos entre produção e verificação conforme a fase.

1. **presenting.** Em `/devschool-diagnose`, confira o ID da unidade ativa e seu `diagnostic_file`. Apresente o desafio no nível do aprendiz e peça uma tentativa em `learner/attempts/`. `sonda` avalia a tentativa e atualiza o perfil Dreyfus × Bloom em `learner/learner_profile.md`.
2. **practicing.** Antes de dar dicas, peça a tentativa e o ponto exato de dúvida. Com `socrates`, ofereça pistas graduais dentro do orçamento do aprendiz. Reduza a ajuda à medida que ele avança. Em pedidos vagos ou repetidos, solicite uma previsão e um teste antes de outra pista. Não entregue a solução pronta.
3. **evaluating.** Verifique `active_unit.promotion_gate` e `empirical_gate` em contexto independente. Para código, exija testes reais, cobertura do núcleo ≥ `min_coverage` e, quando aplicável, mutação ≥ `mutation_min` conforme ⟨config: gates.mutation_score_min⟩. No Nível 0 (ADR-0004), exija tentativa escrita e checklist de afirmações falsificáveis. O Prometor isolado verifica a fonte, a consistência e o resultado de cada item e registra `gate_kind: no_code`, sem cobertura ou mutação. Essa evidência não promove unidades de programação.
4. **mastered.** Só o verificador independente do gate registra a promoção e sua evidência em `units_log` via substrato. Da raiz, `python3 -m learner.gate --dry-run` permite inspecionar o veredito. Após aplicação válida, regenere as projeções com `python3 -m learner.substrate`. Erros recorrentes vão para `learner/pitfalls.md` e revisão espaçada. Acrescente generalizações a `learner/journal.md`.

## Liberação da IA

Com `gate.implementation_blocked: true`, bloqueie `/devschool-implement`. Quando `required_before_implementation` se aplica, siga `.claude/commands/devschool/diagnose.md` para cumprir `learner_attempt_evaluated`. Só com tentativa avaliada e `UNBLOCK_RECOMMENDED` libere o gate e zere `retry_count`. A fase técnica ainda exige `spec-done` e seu próprio `verifier`.

## Erros

ID divergente exige seleção da unidade. Em `BLOCKED`, mantenha o bloqueio e explique o que faltou. O substrato já incrementa `retry_count` ao registrar uma falha. Respeite `retry_limit` e escale ao humano se a confusão persistir.

## Exemplos

- “O TTL falhou.” → “Mostre sua tentativa. Qual leitura esperava no instante da expiração?”
- `--dry-run` retorna 0 sem evidência → não promova. Confira o arquivo de tentativa e o de evidência da unidade.
