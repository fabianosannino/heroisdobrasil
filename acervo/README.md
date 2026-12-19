# Acervo de imagens

Ilustrações dos heróis **geradas por inteligência artificial**. Não são fotografias e não devem ser apresentadas como tal.

## Estrutura

    acervo/imagens/<pilar>/<slug>/historico.jpg   estilo gravura editorial (o usado no site)
    acervo/imagens/<pilar>/<slug>/realista.jpg    estilo fotográfico
    acervo/imagens/<pilar>/<slug>/cartoon.jpg     estilo cartum
    acervo/imagens/posteres/                      pôsteres por pilar e banners de grupo

Pilares: `cotidiano`, `construtores`, `mundo`. O `<slug>` é o mesmo de `lib/herois.ts`.

A versão publicada no site fica em `public/herois/<slug>.jpg` (gravura editorial, 720×960, JPEG qualidade 82).

## Regras de uso

- No site e nas redes, use o estilo **gravura editorial**: fica claro que é ilustração e mantém a identidade visual.
- O estilo **realista** imita fotografia de pessoas reais, muitas delas vivas. Não publique sem a legenda “ilustração criada com IA” bem visível.
- Toda publicação leva a legenda: “Retrato: ilustração criada com IA, não é fotografia.”
- Pessoas vivas ou familiares podem pedir a troca ou retirada da imagem; atenda pelo mesmo canal de correções.

## Correções de nome feitas na organização (lote de 19/12/2026)

Nos arquivos recebidos, alguns estilos vieram trocados entre personagens. A correspondência foi conferida visualmente:

- Construtores 01 a 03 (Mauá, Rebouças, Oswaldo Cruz): os três estilos estavam trocados entre si.
- Brasileiros no Mundo 07 a 09 (Gleiser, Sérgio Vieira de Mello, Isaquias): idem.
- Heley de Abreu: os arquivos “Histórico” e “Cartoon” estavam trocados.
- Heróis do Cotidiano 02 a 10: vieram corretos.

Não foram incluídos os testes iniciais nem a foto de referência de Heley (fotografia real, sem licença).

## Marca

    acervo/marca/logo-fundo-verde.png      logo horizontal sobre verde
    acervo/marca/logo-transparente.png     logo horizontal para fundo escuro
    acervo/marca/simbolo-fundo-verde.png   símbolo (perfil das redes, ícone do site)

No site, a matriz aprovada é `public/marca/logo.svg` (cabeçalho e rodapé). As imagens de compartilhamento usam `public/marca/logo.png`. O símbolo está em `public/marca/simbolo.png`, `app/favicon.ico`, `app/icon.png` e `app/apple-icon.png`. A paleta é verde #0B3E2C, dourado #F9A81C e marfim #FBEED3.
