# Revisão independente no GitHub

Esta regra substitui o registro de execuções do Paperclip para revisão, integração e incidentes de merge. Os contratos antigos em `--context` e nos testes reproduzem o histórico. A decisão ao vivo é `python3 scripts/countersign_gate_check.py --pr N`.

## Autoridade e evidência

O revisor trabalha em contexto separado do produtor. Ele confere o diff completo contra a main, os testes e os riscos de acordo com REVIEW.md. Registra no GitHub o que verificou e as limitações. Há duas formas de comprovar a decisão.

1. Outra pessoa envia uma revisão nativa APPROVED para o commit atual. O GitHub precisa confirmar um ID de usuário diferente do autor e acesso de escrita vigente.
2. Um agente independente gera uma chave Ed25519 exclusiva sob sua custódia e informa a impressão digital ao responsável. Depois da autorização expressa, o mantenedor cadastra a parte pública na variável de repositório `AIDEVSCHOOL_REVIEW_KEYS`. Exemplo de formato com um PR fictício

```json
{"peer":{"prs":[123],"key":"ssh-ed25519 <base64>"}}
```

A confiança depende da aprovação do responsável fora da branch e da integridade da administração do repositório. Quem administra as variáveis pode substituir chaves. Confira a impressão digital e o escopo antes da integração. A conta compartilhada pode transportar a mensagem. O produtor nunca recebe a chave privada. Remover a delegação invalida o uso da chave. Ao concluir, o agente descarta o material privado.

## Parecer assinado

Após a revisão, o agente cria um comentário simples no PR para obter ID e data da API do GitHub. Em até cinco minutos, edita o comentário com o texto abaixo em UTF-8 e LF, uma quebra final após o parecer, seguido diretamente da assinatura SSH em formato ASCII. Substitua os campos entre sinais de menor e maior. Use os dois SHAs completos, o ID numérico do autor e a data UTC exata do comentário.

```text
Countersign: GH-<PR> verdict <ID> head=<HEAD>
Review: aidevschool/v1
Repository: dandpb/aidevschool
Base: <MAIN>
Author: <AUTHOR>
Reviewer: <peer>
Created: <created_at>
Decision: APPROVE

<Parecer com escopo e evidências>
```

O namespace do OpenSSH é `aidevschool-review-v1`. O verificador confere o conteúdo inteiro com `ssh-keygen -Y verify`. Um novo commit exige nova revisão. Uma base diferente invalida a assinatura. A última manifestação prevalece. Reabertura, retorno a rascunho, troca de base, force push, dispensa de revisão ou marcadores VOID e HELD exigem nova decisão. Pedidos de alteração precisam ser resolvidos pelo revisor. A remoção de uma referência registrada nos logs de sucesso do mesmo commit bloqueia o merge.

## Integração

O evento de comentário publica um diagnóstico na main. Após a aprovação, reexecute os jobs recusados no próprio PR, incluindo o controle SDLC quando aplicável. Confira o SHA e todos os checks. Use `bash scripts/merge_pr.sh N` em uma cópia atual da main com Git, gh autenticado, Python 3, OpenSSH, jq e Bash. O script compara os três arquivos com a main remota, valida o parecer ao vivo duas vezes e fixa o SHA no merge. Se uma consulta ou a integração falhar, pare e repita o processo após a recuperação.

Confirme a citação no corpo do commit e os workflows de push em main. O controle de mensagem abre incidente no GitHub quando detecta uma omissão. Nenhum job de revisão precisa de token de serviço externo.
