# Jornadas públicas em 1º de janeiro de 2027

Testes sintéticos no Chrome em perfis temporários isolados. Os percursos usaram a interface pública, com encerramento e reabertura do navegador. Não houve inserção artificial de progresso. As versões publicadas não têm vínculo demonstrado com o commit local.

## Vila Lume

No [LiteracyDojo](https://aidevschool-literacydojo.netlify.app/), um erro intencional no Mapa Inicial ofereceu dica e nova tentativa. O perfil concluiu 23 lições de IA prática com pontuação local de 100% e os três desafios. Após três retomadas, o painel mostrou 23 de 23 e 1.375 XP. Em um segundo perfil, o acerto direto em l02 encaminhou para l03. O link Dev remete ao OS.

**A verificação independente falhou nas 23 lições.** Os 23 envios retornaram HTTP 200, com veredito FAIL. A mesma tentativa correta de l02-a3, versão 4, falhou no serviço publicado `1-netlify-l02-v3` e passou na função `1-netlify-l02-v4` da revisão 9d711b00. Uma tentativa de l03-a3 falhou nos dois serviços. O contrato da função avulsa em learner/gate/netlify-functions/README.md limita a cobertura a l02. A publicação da função atual por si só não resolveria o conjunto.

## OS

No [CodexDojo OS](https://aidevschool-codexdojo-os.netlify.app/?track=dev), dois percursos completos por trilha confirmaram WAREHOUSE, WORMHOLE e RELAY STATION em Dev e l02, l01 e l03 em IA Prática. WAREHOUSE passou de 8/12 para 12/12 após correção. IA Prática mostrou FAIL e depois PASS em l02. A reabertura de cada perfil preservou 75 XP e três verificações. Houve cancelamentos de telemetria ao sair de missões Dev, sem perda de progresso observada.

## Alcance

O teste do OS usou a visualização acessível sem WebGL. Não se esperaram os intervalos reais de revisão de 1, 7 e 21 dias. As avaliações locais da matriz se limitam às asserções de cada cenário. Não certificam os recibos do site, a compreensão de pessoas reais, a migração entre versões nem o domínio de competências.
