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

## Publicação nas redes

**Quando.** Toda terça, 12h de Brasília, começa uma semana: o site troca o herói da semana e a rotina
(`/api/social/publicar`, Vercel Cron diária às 12h05) publica esse herói no Instagram (post e story) e na
página do LinkedIn. Na segunda, chega por e-mail a prévia do post de terça. Se uma rede falhar, a rotina
tenta de novo nos dias seguintes, até o fim da semana.

**Qual herói.** A fila fica em `lib/herois.ts` (`escala`): primeiro os heróis novos (com `publicadoEm`
depois de 19/12/2026), na ordem em que entram no site; sem herói novo na semana, o próximo do acervo de
lançamento, pela numeração. Os 32 heróis do lançamento garantem 32 semanas de reserva. Quando todos já
saíram, a fila recomeça. Herói com `publicadoEm` no futuro fica fora do site até o dia (as páginas se
refazem de hora em hora), então um lote pode entrar no código de uma vez e aparecer um por semana.

**O que.** Textos em `lib/social.ts`: legenda do Instagram (com link na bio), post da página do LinkedIn
(sem link no texto) e primeiro comentário da página com o link do herói e do formulário de indicação.
Imagens: `/social/<slug>/post.jpg` e `/social/<slug>/story.jpg`. Com o campo `video` preenchido no herói
(MP4 vertical em endereço público), o Instagram publica Reels e story em vídeo; o LinkedIn segue com a imagem.

**Consultas.** `GET /api/social` (post do herói da semana), `GET /api/social?slug=…`,
`GET /api/social/agenda?semanas=12` (calendário). Com `Authorization: Bearer $ADMIN_TOKEN`:
`/api/social/publicar?simular=1`, `?previa=1` (manda a prévia agora) e `?slug=…` (publica um herói fora do
calendário). Testes: `npx tsx scripts/test-calendario.ts`.

**Interruptor.** Sem `SOCIAL_PUBLISH_ENABLED=true`, nada é postado: a rotina só simula, e a prévia de
segunda avisa que a publicação está desligada.

**Registro.** No Upstash, por rede e semana: publicado (nunca repete), falhou (repete no dia seguinte) e
incerto (a rede pode ter publicado: só avisa por e-mail, para conferir no perfil).

### Instagram (@heroisdobrasil_hb)
1. developers.facebook.com → Criar app → caso de uso "Gerenciar mensagens e conteúdo no Instagram".
2. Em "Configuração da API com login do Instagram", adicione a conta e gere o token (permissões
   `instagram_business_basic` e `instagram_business_content_publish`).
3. Na Vercel: `INSTAGRAM_USER_ID` e `INSTAGRAM_TOKEN` (Secret). O código reconhece o tipo do token:
   - `IG…` (login do Instagram): usa `graph.instagram.com` e é renovado sozinho a cada ~20 dias;
   - `EAA…` (login unificado, como o do app "Conexão Sannino.com.br"): usa `graph.facebook.com` e não se
     renova por aqui. Cadastre `INSTAGRAM_TOKEN_EXPIRES_AT` (AAAA-MM-DD) para a prévia de segunda avisar
     quando faltarem 14 dias ou menos. O vencimento aparece no Depurador de tokens da Meta
     (developers.facebook.com/tools/debug/accesstoken).

### LinkedIn (linkedin.com/company/heroisdobrasil)
1. linkedin.com/developers → Criar app associado à página Heróis do Brasil e verificar o app pela página.
2. Pedir o produto **Community Management API** (permissão `w_organization_social`).
3. Com a aprovação, gerar o token de um administrador da página e cadastrar `LINKEDIN_TOKEN`,
   `LINKEDIN_ORG` (`urn:li:organization:<ID>`) e `LINKEDIN_TOKEN_EXPIRES_AT` (AAAA-MM-DD). O token vence em
   60 dias; a prévia de segunda avisa quando faltarem 14 dias ou menos.
   Atalho: o app do LinkedIn que publica pelo sannino.com.br, se tiver o Community Management API, também
   serve aqui: um token dele, gerado por quem administra a página, publica em qualquer página que essa pessoa administre.
