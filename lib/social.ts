// Conteúdo de cada herói para as redes sociais (Instagram e LinkedIn).
// O mesmo texto serve para a publicação automática e para quem publica à mão.

import { herois, heroiDaSemana, SITE_URL, PILARES, type Heroi } from "./herois";

/** Data em que o site foi lançado: heróis com essa data entram só pela rotação semanal. */
export const LANCAMENTO = "2026-12-19";

const HASHTAG_TIPO: Record<string, string> = {
  Salvamento: "#coragem",
  Educação: "#educação",
  Saúde: "#saúdepública",
  Ciência: "#ciência",
  Engenharia: "#engenharia",
  Cidades: "#cidades",
  Direitos: "#direitoshumanos",
  Esporte: "#esporte",
  "Meio ambiente": "#meioambiente",
};

export function hashtags(h: Heroi) {
  const tags = ["#HeróisDoBrasil", ...h.tipos.map((t) => HASHTAG_TIPO[t]), `#${h.uf}`, "#históriadobrasil"];
  return [...new Set(tags.filter(Boolean))].join(" ");
}

export type PostSocial = {
  slug: string;
  nome: string;
  numero: number;
  link: string;
  imagemPost: string;
  imagemStory: string;
  legendaInstagram: string;
  textoLinkedin: string;
  textoAlternativo: string;
};

export function montarPost(h: Heroi): PostSocial {
  const link = `${SITE_URL}/herois/${h.slug}`;
  const pilar = PILARES[h.pilar].titulo;
  const aviso = h.aviso ? `⚠️ ${h.aviso}\n\n` : "";
  const ficha = `${h.ficha.quem} · ${h.ficha.onde} · ${h.ficha.quando}`;
  const destaque = h.destaque.autor ? `“${h.destaque.texto}” (${h.destaque.autor})` : h.destaque.texto;

  const legendaInstagram = [
    `HERÓI Nº ${h.numero} · ${pilar}`,
    "",
    `${aviso}${h.nome}: ${h.gancho}`,
    "",
    ficha,
    "",
    ...(h.gancho.includes(h.destaque.texto) ? [] : [destaque, ""]),
    "Você conhecia? Conta pra gente nos comentários.",
    "História completa, linha do tempo e fontes no link da bio (heroisdobrasil.com.br).",
    "",
    "Retrato: ilustração criada com IA, não é fotografia.",
    hashtags(h),
  ].join("\n");

  const textoLinkedin = [
    `Herói nº ${h.numero} · ${pilar}`,
    "",
    `${aviso}${h.nome}: ${h.gancho}`,
    "",
    `${h.ficha.feito}. ${h.ficha.reconhecimento ? `Reconhecimento: ${h.ficha.reconhecimento}.` : ""}`.trim(),
    "",
    `História completa e fontes: ${link}`,
    "",
    "Retrato: ilustração criada com IA.",
    "#HeróisDoBrasil #históriadobrasil",
  ].join("\n");

  return {
    slug: h.slug,
    nome: h.nome,
    numero: h.numero,
    link,
    imagemPost: `${SITE_URL}/social/${h.slug}/post.jpg`,
    imagemStory: `${SITE_URL}/social/${h.slug}/story.jpg`,
    legendaInstagram: legendaInstagram.slice(0, 2200),
    textoLinkedin: textoLinkedin.slice(0, 3000),
    textoAlternativo: `Placa do Heróis do Brasil com retrato ilustrado de ${h.nome}. ${h.ficha.feito}.`,
  };
}

/** Dia de hoje no horário de Brasília, no formato AAAA-MM-DD. */
export function hojeBrasil(agora = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(agora);
}

/** Número da semana da rotação do "herói da semana" (o mesmo cálculo da home). */
export function semanaAtual(agora = new Date()) {
  return Math.max(0, Math.floor((agora.getTime() - Date.UTC(2026, 11, 19)) / (7 * 864e5)));
}

/**
 * O que deve sair hoje nas redes:
 * - o herói da semana, uma vez por semana;
 * - todo herói novo (publicadoEm posterior ao lançamento) no dia da sua publicação no site.
 */
export function pautaDoDia(agora = new Date()) {
  const hoje = hojeBrasil(agora);
  const semana = heroiDaSemana(agora);
  const novos = herois.filter((h) => h.publicadoEm > LANCAMENTO && h.publicadoEm === hoje);
  return [
    { chave: `semana:${semanaAtual(agora)}`, heroi: semana },
    ...novos.filter((h) => h.slug !== semana.slug).map((h) => ({ chave: `heroi:${h.slug}`, heroi: h })),
  ];
}
