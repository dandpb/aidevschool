# Plano aprovado em 01/01/2027

1. Reproduzir a recusa de tentativas corretas com um novo contrato em learner/gate/tests. Manter os testes anteriores.
2. Reutilizar a avaliação de learner/gate/netlify-functions/dojo-verification-bridge.mjs em literacy-verify.mjs. Atualizar learner/gate/AGENTS.md, a documentação da função e engines/codexDojo/ecosystem/MANIFEST.md.
3. Em engines/literacyDojo/src/screens, selecionar e identificar a tentativa estruturada em LessonScreen e ResultScreen. Cobrir a seleção quando a lição termina em texto livre.
4. Executar node --test learner/gate/tests/*.test.mjs, python3 -m pytest learner/gate/tests, npm run lint, npm test, npm run build e npm run test:e2e na aplicação. Conferir respostas corretas e adulteradas, digest, isolamento e ausência de promoção.
5. Revisão independente e CI verde antes da integração. Validar o preview da Netlify e repetir no endereço público o percurso de 23 lições, três desafios, erro e retomadas com conferência dos 23 recibos. Preservar o deploy anterior e promover o mesmo preview aprovado conforme autorização do responsável. Registrar diferenças ou bloqueios.
