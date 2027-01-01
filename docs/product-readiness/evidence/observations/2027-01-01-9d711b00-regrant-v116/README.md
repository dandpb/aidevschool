# Observação independente das jornadas em 1 de janeiro de 2027

Avaliei a árvore `9d711b00df6cbdbc146b83d65c8e8227596bd90b` com perfis sintéticos locais no Chromium, separadamente do produtor. As notas em `observations.json` registram as decisões que consegui tomar a partir da interface e dos manuais. Não houve pesquisa com participantes humanos. As referências abreviadas apontam para as telas e testes da respectiva engine e para os guias em `docs/product-readiness/`.

## Verificações diretas

- No build avulso de LiteracyDojo, Chromium 151, selecionei a resposta A na primeira comparação da l02. A dica pediu a origem dos números. Refiz a atividade e concluí as três usando os critérios do currículo. Após abrir a próxima missão e recarregar, vi novamente “Sua primeira conversa com uma IA”. Nos testes de corredor, os marcos de progresso e os vencimentos são simulados.
- No piloto estático do OS, Chromium 149, escolhi Dev. Com WebGL desativado e movimento reduzido, usei Enter para selecionar as prateleiras conforme a função do jogo. Ao reabrir a raiz, encontrei 25 XP, WORMHOLE e competência canônica inalterada. Em outro perfil, concluí l02 por IA Prática, tentei verificar novamente uma vez e retornei ao hub. A evidência foi preservada, a verificação ficou indisponível e a indicação seguinte foi l03. O piloto estava sem serviço de verificação.
- No WAREHOUSE avulso do mesmo pacote, a projeção acessível emitiu um registro `kv-warehouse-L1` aprovado após a sequência via Enter. Consultei o controlador para obter os alvos nesse ensaio de equivalência. O caminho hospedado usou os dados apresentados e a função de distribuição de chaves.
- Em PixelQuest, entrei no laboratório de Rate Limiter pelo auxiliar de depuração da própria simulação e executei a sequência de doze decisões do teste de retorno. Repeti após recarregar. Ambas as sessões começaram sem evidências, emitiram um registro `encounter-agent-quest-01` e exibiram “O verificador decide mastery”. Inspecionei também o NDJSON de retorno gerado pelo produtor.
- O painel independente de dojoToday no pacote estático mostrou uma data de agosto. Interrompi o uso como agenda atual. A verificação da retomada usa projeções controladas de dois dias. A geração padrão tem o relógio fixado em `learner/substrate/projection_clock.yaml`. Calculei a projeção de 1 de janeiro em memória com `derive_today_snapshot` e `render_today_ts`, sem alterar o estado canônico. O SHA-256 permaneceu idêntico e a unidade ativa foi preservada.
- Em miniTown, confrontei os dois manuais com o ensaio de avanço do relógio da simulação e a presença do canvas. O escopo continua experimental.

## Conciliação da execução

Comparei a revisão Git, os conjuntos de asserções Playwright e os hashes dos artefatos de cada relatório contra a árvore de origem. LiteracyDojo e dojoToday foram executados em uma segunda cópia do mesmo commit para isolar o empacotamento do OS. No OS houve uma colisão de porta, depois uma interrupção por tempo após 180 segundos no teste de continuidade, posterior ao trecho de retorno dos dois trilhos. O piloto passou nas oito provas. A repetição dos cinco testes desktop com a captura de trace desabilitada foi aprovada. Como confronto adicional, os nove relatórios do CI de 8 de novembro de 2026 do mesmo commit tinham as mesmas identidades de cenário e os artefatos conferiam com a árvore local. Os totais abaixo usam testes recentes. O catálogo voxel incluiu os 17 pacotes declarados.

| Aplicação | Testes aprovados | Relatórios Playwright |
|---|---:|---:|
| miniTown | 1 | 1 |
| pixelDojo | 5 | 2 |
| voxelDojo | 58 | 2 |
| dojoToday | 35 | 2 |
| literacyDojo | 47 | 8 |
| codexdojo-os-prototype | 13 | 9 |

Os cenários de recuperação de dojoToday e PixelQuest e o de projeção acessível voxel são avaliados separadamente, sem relatório automatizado dedicado. Os dois cenários exclusivos de Playwright no corredor usam listas de observações vazias. Os resultados não concedem domínio a um estudante.

## Limites para publicação

- O teste externo do piloto avulso encontrou o verificador publicado l02 v3 recusando o registro l02 v4. A implementação local v4 aceitou o mesmo registro de l02. A conclusão local da aula não comprova aceitação no servidor. A paridade da publicação exige verificação própria.
- O scanner axe reproduziu as duas ocorrências sérias já registradas em `engines/literacyDojo/playwright/a11y-axe-baseline.json`, contraste na entrada e atributo ARIA no resultado. A validação destas jornadas não certifica acessibilidade integral.
