# Heróis do Brasil

Site do projeto Heróis do Brasil (heroisdobrasil.com.br): os brasileiros que fizeram (e fazem) este país e quase ninguém conhece.

Next.js 14 + Tailwind na Vercel, no mesmo modelo do sannino.com.br.

    npm install
    npm run dev

## Conteúdo

Os heróis ficam em `lib/herois.ts`. Cada um tem `slug`, gancho, história em parágrafos e **no mínimo duas fontes**, que aparecem na página `/herois/<slug>`. Só entram fatos checados em duas fontes.

Para publicar um herói novo: acrescente um item ao array, com `publicadoEm` no formato AAAA-MM-DD. A página, a imagem de compartilhamento e o sitemap são gerados sozinhos.

## O que tem no site

- **Home**: herói da semana em forma de placa (muda sozinho toda semana), pilares, mapa por estado, busca e filtros por pilar, tipo de feito e século, próxima série do calendário, quiz e formulário de indicação.
- **/herois/<slug>**: placa com retrato, ficha de 30 segundos, aviso de conteúdo quando preciso, história com frase em destaque, linha do tempo, fontes, botões de compartilhar (WhatsApp, story, post, link), “Eu não conhecia”, ficha para a aula e navegação anterior/próximo.
- **/herois/<slug>/aula**: ficha de uma página para professores, pronta para imprimir ou salvar em PDF.
- **/herois/<slug>/story** e **/post**: a placa em PNG (1080×1920 e 1080×1080).
- **/series**: calendário de séries temáticas (`lib/series.ts`).
- **/quiz**: quiz da semana gerado a partir das pistas dos heróis.
- **/sobre**: critérios editoriais e política de imagens.
- **/indicacao/<código>**: acompanhamento de uma indicação.

Imagens: veja `acervo/README.md`.

## Formulário de indicação e newsletter

Usam a API do Resend. Copie `.env.example` e cadastre as variáveis em Vercel → Settings → Environment Variables:

- `RESEND_API_KEY` e `RESEND_FROM` (remetente num domínio verificado no Resend)
- `INDICACOES_PARA`: e-mail que recebe as indicações
- `RESEND_SEGMENT_ID`: segmento do Resend que guarda os inscritos da newsletter (aceita também o nome antigo `RESEND_AUDIENCE_ID`)

Sem essas variáveis, os formulários respondem que ainda não estão ativos e mandam a pessoa para o Direct do Instagram.

## Domínio

No Registro.br: registro A do domínio raiz para o IP que a Vercel indicar (hoje 216.150.1.1) e CNAME `www` para o valor mostrado em Vercel → Settings → Domains. O endereço canônico é o `www`.

## Contador e acompanhamento de indicações

Usam Upstash Redis. Na Vercel, instale a integração Upstash (Marketplace) no projeto: ela cria `KV_REST_API_URL` e `KV_REST_API_TOKEN`. Sem elas, o botão “Eu não conhecia” funciona sem mostrar o total e a indicação vai só por e-mail.

Para mudar a etapa de uma indicação, defina `ADMIN_TOKEN` e chame:

    curl -X POST https://www.heroisdobrasil.com.br/api/indicacao/status \
      -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
      -d '{"codigo":"HB-XXXXXX","etapa":"checando"}'

Etapas: `recebida`, `checando`, `aprovada`, `publicada`, `arquivada` (com `"nota"` opcional).
