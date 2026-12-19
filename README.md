# Heróis do Brasil

Site do projeto Heróis do Brasil (heroisdobrasil.com.br): os brasileiros que fizeram (e fazem) este país e quase ninguém conhece.

Next.js 14 + Tailwind na Vercel, no mesmo modelo do sannino.com.br.

    npm install
    npm run dev

## Conteúdo

Os heróis ficam em `lib/herois.ts`. Cada um tem `slug`, gancho, história em parágrafos e **no mínimo duas fontes**, que aparecem na página `/herois/<slug>`. Só entram fatos checados em duas fontes.

Para publicar um herói novo: acrescente um item ao array, com `publicadoEm` no formato AAAA-MM-DD. A página, a imagem de compartilhamento e o sitemap são gerados sozinhos.

## Formulário de indicação e newsletter

Usam a API do Resend. Copie `.env.example` e cadastre as variáveis em Vercel → Settings → Environment Variables:

- `RESEND_API_KEY` e `RESEND_FROM` (remetente num domínio verificado no Resend)
- `INDICACOES_PARA`: e-mail que recebe as indicações
- `RESEND_AUDIENCE_ID`: audience que guarda os inscritos

Sem essas variáveis, os formulários respondem que ainda não estão ativos e mandam a pessoa para o Direct do Instagram.

## Domínio

No Registro.br: registro A do domínio raiz para o IP que a Vercel indicar (hoje 216.150.1.1) e CNAME `www` para o valor mostrado em Vercel → Settings → Domains. O endereço canônico é o `www`.
