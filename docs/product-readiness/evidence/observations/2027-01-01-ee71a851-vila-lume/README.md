# Revisão independente da Vila Lume em 1 de janeiro de 2027

Avaliei o commit `ee71a851481c349d6595a70dbaa66ef31a91ae1a` em perfil sintético local. Reproduzi a desatualização das três jornadas com `check --require-current`. O conjunto avaliado inclui oito cenários do aplicativo avulso e três de IA Prática hospedada. Os demais grupos conservam as decisões anteriores.

## Observações

- Gerei o conteúdo e compilei o aplicativo avulso em cópia separada. No Chromium 151, encaminhei o POST do navegador ao handler local de `literacy-verify.mjs` por uma rota Playwright e devolvi a resposta real à interface. Duas sessões de l02 v4 cobriram acerto de primeira, erro com dica, correção, identificação do recibo, avanço e retomada. Os 50 testes de `node --test learner/gate/tests/literacy_verify*.test.mjs` passaram. A lista inclui os contratos de atividades estruturadas, identidade, versão, nota e rejeição de texto livre.
- Recalculei os 23 recibos da execução local de 18h38 UTC, com 80 tentativas, três desafios e quatro aberturas do navegador. Comparei as atividades com o catálogo compilado e validei os digests no cliente. Todos os recibos corresponderam à última atividade estruturada da respectiva lição, inclusive l07-a2. Os 23 testes de nota alterada falharam como esperado e nenhum recibo passou com a identificação de outra tentativa. Conferi as 23 conclusões após reabertura.
- Reexecutei os seis testes de `playwright/corridor.spec.ts` em servidor isolado, a 360 × 740, com rastreamento. Conferi nas capturas do DOM as opções após o desafio 3, os controles de recuperação e a distinção entre revisão e nova missão. O progresso simulado em `corridor.spec.ts:241–290` preservou as conclusões anteriores e permitiu continuar a l06. Esses dois cenários usam apenas asserções automáticas.
- No Chromium 149, percorri l02 no pacote estático do OS, repeti a verificação indisponível e reabri o hub. A indisponibilidade foi explícita e o cliente manteve a evidência sem promover a competência. A avaliação se limita às missões hospedadas de IA Prática.
- Conferi o SHA, as impressões das fontes e dos guias, os hashes de artefatos e o conjunto de asserções dos 11 relatórios de produtor. Os testes do corredor feitos na cópia de revisão complementam as execuções do produtor.

## Limites

A observação reproduz decisões de uso com dados sintéticos. Não mede aprendizagem humana nem valida a publicação na Netlify. As duas ocorrências já conhecidas de contraste na entrada e atributo ARIA no resultado continuam na linha de base do axe. A verificação avulsa se restringe a uma tentativa estruturada de IA Prática. Um recibo não comprova domínio nem avalia as respostas em texto livre.
