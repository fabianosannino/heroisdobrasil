// O que sai nas redes e quando. Os mesmos textos servem para a rotina automática, para a prévia por
// e-mail e para quem publica à mão (GET /api/social).
//
// QUANDO
//   Toda terça, 12h de Brasília: post no feed do Instagram, story no Instagram e post na página do
//   LinkedIn, sempre com o herói da semana (fila em lib/herois.ts: heróis novos primeiro, depois o acervo).
//   Toda segunda: prévia por e-mail com o post de terça.
//
// O QUE
//   Instagram (legenda): número e pilar, aviso de conteúdo quando houver, nome e gancho, lugar e data,
//   reconhecimento, convite a comentar, link na bio, aviso de IA no retrato e hashtags.
//   Instagram (story): só a imagem, que já traz o endereço do herói.
//   LinkedIn (post): o mesmo começo, sem link no texto (link no corpo reduz o alcance no LinkedIn).
//   LinkedIn (primeiro comentário, da própria página): o link da história completa e do formulário de indicação.

import { heroiDaSemana, hojeBrasil, inicioDaSemana, semanaDe, escala, SITE_URL, PILARES, type Heroi } from "./herois";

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
  const tags = ["#HeróisDoBrasil", "#HistóriaDoBrasil", ...h.tipos.map((t) => HASHTAG_TIPO[t]), `#${h.uf}`];
  return [...new Set(tags.filter(Boolean))].join(" ");
}

export type PostSocial = {
  slug: string;
  nome: string;
  numero: number;
  link: string;
  imagemPost: string;
  imagemStory: string;
  /** Vídeo (MP4) do herói, quando houver: o Instagram passa a publicar Reels e story em vídeo. */
  video?: string;
  legendaInstagram: string;
  textoLinkedin: string;
  comentarioLinkedin: string;
  textoAlternativo: string;
};

const semPontoFinal = (t: string) => t.replace(/[.!]$/, "");

export function montarPost(h: Heroi): PostSocial {
  const link = `${SITE_URL}/herois/${h.slug}`;
  const pilar = PILARES[h.pilar].titulo;
  const aviso = h.aviso ? [`⚠️ ${h.aviso}`, ""] : [];
  const destaque =
    h.gancho.includes(semPontoFinal(h.destaque.texto)) ? [] :
    [h.destaque.autor ? `“${semPontoFinal(h.destaque.texto)}” (${h.destaque.autor})` : h.destaque.texto, ""];
  const reconhecimento = h.ficha.reconhecimento ? [`🏅 ${h.ficha.reconhecimento}`] : [];

  const legendaInstagram = [
    `HERÓI Nº ${h.numero} · ${pilar.toUpperCase()}`,
    "",
    ...aviso,
    `${h.nome}: ${h.gancho}`,
    "",
    `📍 ${h.ficha.onde} · ${h.ficha.quando}`,
    ...reconhecimento,
    "",
    ...destaque,
    "Você conhecia essa história? Conta pra gente nos comentários.",
    "👉 História completa, linha do tempo e fontes: link na bio (heroisdobrasil.com.br).",
    "Conhece alguém que merece estar aqui? Indique pelo site.",
    "",
    "Retrato: ilustração criada com IA, não é fotografia.",
    hashtags(h),
  ].join("\n");

  const textoLinkedin = [
    `Herói nº ${h.numero} · ${pilar}`,
    "",
    ...aviso,
    `${h.nome}: ${h.gancho}`,
    "",
    `${semPontoFinal(h.ficha.feito)}.${h.ficha.reconhecimento ? ` Reconhecimento: ${semPontoFinal(h.ficha.reconhecimento)}.` : ""}`,
    "",
    ...destaque,
    "Você conhecia? A história completa, com linha do tempo e fontes, está no primeiro comentário.",
    "",
    "Retrato: ilustração criada com IA.",
    "#HeróisDoBrasil #HistóriaDoBrasil",
  ].join("\n");

  const comentarioLinkedin = [
    `📖 A história de ${h.nome}, com linha do tempo e fontes: ${link}`,
    `💡 Conhece um herói que merece estar aqui? Indique: ${SITE_URL}/indicar`,
  ].join("\n");

  return {
    slug: h.slug,
    nome: h.nome,
    numero: h.numero,
    link,
    imagemPost: `${SITE_URL}/social/${h.slug}/post.jpg`,
    imagemStory: `${SITE_URL}/social/${h.slug}/story.jpg`,
    ...(h.video ? { video: h.video } : {}),
    legendaInstagram: legendaInstagram.slice(0, 2200),
    textoLinkedin: textoLinkedin.slice(0, 3000),
    comentarioLinkedin,
    textoAlternativo: `Placa do Heróis do Brasil com retrato ilustrado de ${h.nome}. ${h.ficha.feito}.`,
  };
}

// ---------- Quando ----------

/** Dia da publicação nas redes: 2 = terça (sobre a data de Brasília). */
export const DIA_PUBLICACAO = 2;
/** Dia da prévia por e-mail: 1 = segunda. */
export const DIA_PREVIA = 1;

const diaDaSemana = (agora: Date) => new Date(`${hojeBrasil(agora)}T12:00:00Z`).getUTCDay();

export type Pauta =
  | { tipo: "publicar" | "previa"; chave: string; heroi: Heroi }
  | { tipo: "nada" };

/** O que a rotina faz hoje: publicar o herói da semana (terça) ou mandar a prévia (segunda). */
export function pautaDoDia(agora = new Date()): Pauta {
  const dia = diaDaSemana(agora);
  if (dia === DIA_PUBLICACAO) {
    return { tipo: "publicar", chave: `semana:${semanaDe(agora)}`, heroi: heroiDaSemana(agora) };
  }
  if (dia === DIA_PREVIA) {
    // A semana nova começa amanhã ao meio-dia: a prévia mostra o herói dela.
    const amanha = new Date(agora.getTime() + 864e5);
    return { tipo: "previa", chave: `previa:${semanaDe(amanha)}`, heroi: heroiDaSemana(amanha) };
  }
  return { tipo: "nada" };
}

/** Próximas semanas do calendário, a partir da semana atual. */
export function proximasSemanas(quantas = 8, agora = new Date()) {
  const atual = semanaDe(agora);
  return escala(atual + quantas - 1)
    .slice(atual)
    .map((h, i) => ({ semana: atual + i, data: hojeBrasil(inicioDaSemana(atual + i)), slug: h.slug, nome: h.nome }));
}
