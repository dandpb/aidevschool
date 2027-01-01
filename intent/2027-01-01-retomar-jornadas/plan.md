# Plan: reavaliar nove jornadas sem alterar os critérios de aceite

Change-id: 2027-01-01-retomar-jornadas · From: intent/2027-01-01-retomar-jornadas/spec.md · Status: approved

## Files that change

Em docs/product-readiness, novo conjunto 2027-01-01-9d711b00-regrant-v116 em evidence/{observations,producers,candidates} e assessments, acréscimos em evidence/results.ndjson e regeneração das visões pelo CLI. Substituir a referência a v113 em tests/test_elevation_supersession.py pela avaliação com a data mais recente entre as decisões do caso, conforme aceite em [GH-777](https://github.com/dandpb/aidevschool/issues/777).

## Order of work

1. Registrar a falha na base e verificar que os seis produtores partem dela.
2. Executar os testes, conferir os 24 relatórios e revisar as asserções independentes.
3. Gerar o candidato, validar a proposta, renovar apenas as avaliações comprovadas e repetir a verificação do CI.
4. Conferir a jornada pública em perfis distintos e registrar diferenças de versão.

## Risks

O build do OS reinstala dependências do LiteracyDojo e do dojoToday. Separar essas duas execuções em outro checkout do mesmo commit. Não usar uma avaliação de outubro nem um relatório de outro SHA.

## Proof

Na pasta de cada engine, executar `npm run test:e2e` em literacyDojo, `npm run test:readiness` em dojoToday e codexdojo-os-prototype, `pnpm run smoke` em miniTown, pixelDojo e voxelDojo. Exigir saída zero.

Na raiz, executar `python3 docs/product-readiness/tools/cli.py check --require-current` antes e depois (nove pendências → zero), repetir aggregate, check e enforce com os relatórios como em .github/workflows/ci.yml e executar `python3 -m pytest docs/product-readiness/tests -q`.

## Verification split

O observador independente inspeciona as asserções e os artefatos. Um revisor em contexto separado compara a mudança com o plano e REVIEW.md antes da entrega. Os verificadores dos sites registram os percursos sem promover resultados para o estado canônico.
