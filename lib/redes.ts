// Publicação no Instagram (API com login do Instagram) e na página do LinkedIn (Posts API).
// Cada rede só fica ativa quando suas variáveis de ambiente existem. Ver README, "Publicação nas redes".

import { kv, kvAtivo } from "./kv";
import type { PostSocial } from "./social";

/**
 * Erro na chamada que cria o post: a rede pode ter publicado mesmo assim. A rotina não repete
 * sozinha uma publicação incerta; ela avisa por e-mail para alguém conferir na rede.
 */
export class ErroIncerto extends Error {}

/** Interruptor geral: sem SOCIAL_PUBLISH_ENABLED=true (ou 1), a rotina só simula. */
export const publicacaoLigada = () => /^\s*["']?(true|1)["']?\s*$/i.test(process.env.SOCIAL_PUBLISH_ENABLED ?? "");

const comTempo = (ms: number) => ({ signal: AbortSignal.timeout(ms) });

// ---------- Instagram ----------
// INSTAGRAM_USER_ID: ID da conta profissional; INSTAGRAM_TOKEN: token de longa duração.
// Há dois tipos de token, conforme o login usado no app da Meta:
//   "IG…"  (login do Instagram): usa graph.instagram.com e se renova sozinho a cada ~20 dias
//          (o renovado fica guardado no Upstash);
//   "EAA…" (login unificado / Login do Facebook para Empresas): usa graph.facebook.com e não se
//          renova por aqui; o aviso de vencimento vem de INSTAGRAM_TOKEN_EXPIRES_AT.

const versaoIG = () => process.env.INSTAGRAM_API_VERSION ?? "v23.0";
/** Token do tipo Facebook (login unificado), que só funciona em graph.facebook.com. */
export const tokenDoFacebook = (token: string) => token.trim().startsWith("EAA");
const hostIG = (token: string) =>
  `https://graph.${tokenDoFacebook(token) ? "facebook" : "instagram"}.com/${versaoIG()}`;
const CHAVE_TOKEN_IG = "social:instagram:token";

export const instagramAtivo = () => Boolean(process.env.INSTAGRAM_USER_ID && process.env.INSTAGRAM_TOKEN);

async function tokenInstagram() {
  let atual = process.env.INSTAGRAM_TOKEN!.trim();
  if (tokenDoFacebook(atual)) return atual;
  let renovadoEm = 0;
  if (kvAtivo()) {
    const salvo = await kv<string | null>("GET", CHAVE_TOKEN_IG);
    if (salvo) {
      const guardado = JSON.parse(salvo) as { token: string; renovadoEm: number; origem?: string };
      // Só usa o renovado se ele veio do token que está na Vercel agora (o token pode ter sido trocado).
      if (guardado.origem === atual.slice(-12)) ({ token: atual, renovadoEm } = guardado);
    }
  }
  const origem = process.env.INSTAGRAM_TOKEN!.trim().slice(-12);
  if (kvAtivo() && Date.now() - renovadoEm > 20 * 864e5) {
    const r = await fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(atual)}`,
      { cache: "no-store" },
    );
    if (r.ok) {
      const { access_token } = (await r.json()) as { access_token: string };
      atual = access_token;
      await kv("SET", CHAVE_TOKEN_IG, JSON.stringify({ token: atual, renovadoEm: Date.now(), origem }));
    }
  }
  return atual;
}

async function ig(caminho: string, params: Record<string, string>, token: string, metodo = "POST") {
  const q = new URLSearchParams({ ...params, access_token: token });
  const r = await fetch(`${hostIG(token)}${caminho}${metodo === "GET" ? `?${q}` : ""}`, {
    method: metodo,
    ...(metodo === "POST" ? { body: q } : {}),
    cache: "no-store",
    ...comTempo(15000),
  });
  const corpo = (await r.json()) as Record<string, unknown>;
  if (!r.ok) throw new Error(`Instagram ${caminho}: ${r.status} ${JSON.stringify(corpo)}`);
  return corpo;
}

async function publicarContainer(params: Record<string, string>, video = false) {
  const token = await tokenInstagram();
  const conta = process.env.INSTAGRAM_USER_ID!;
  const { id } = (await ig(`/${conta}/media`, params, token)) as { id: string };
  // Espera o Instagram processar a mídia: imagem costuma ser imediata; vídeo leva mais.
  const tentativas = video ? 20 : 10;
  let pronto = false;
  for (let i = 0; i < tentativas && !pronto; i++) {
    const { status_code } = (await ig(`/${id}`, { fields: "status_code" }, token, "GET")) as { status_code?: string };
    if (status_code === "FINISHED") pronto = true;
    else if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`Instagram: mídia ${status_code}`);
    else await new Promise((ok) => setTimeout(ok, 2000));
  }
  if (!pronto) throw new Error("Instagram: a mídia ainda estava sendo processada; nova tentativa amanhã");
  try {
    const publicado = (await ig(`/${conta}/media_publish`, { creation_id: id }, token)) as { id: string };
    return publicado.id;
  } catch (e) {
    throw new ErroIncerto(String(e));
  }
}

export const publicarInstagramPost = (p: PostSocial) =>
  p.video
    ? publicarContainer(
        { media_type: "REELS", video_url: p.video, caption: p.legendaInstagram, share_to_feed: "true", is_ai_generated: "true" },
        true,
      )
    : publicarContainer({ image_url: p.imagemPost, caption: p.legendaInstagram, alt_text: p.textoAlternativo, is_ai_generated: "true" });

export const publicarInstagramStory = (p: PostSocial) =>
  p.video
    ? publicarContainer({ media_type: "STORIES", video_url: p.video, is_ai_generated: "true" }, true)
    : publicarContainer({ image_url: p.imagemStory, media_type: "STORIES", is_ai_generated: "true" });

// ---------- LinkedIn ----------
// LINKEDIN_TOKEN: token OAuth de um administrador da página, com w_organization_social.
// LINKEDIN_ORG: URN da página, ex.: urn:li:organization:123456.

export const linkedinAtivo = () => Boolean(process.env.LINKEDIN_TOKEN && process.env.LINKEDIN_ORG);

/** Versão da API do LinkedIn (AAAAMM). Sem variável, usa a de dois meses atrás, que costuma estar ativa. */
function versaoLinkedin() {
  if (process.env.LINKEDIN_VERSION) return process.env.LINKEDIN_VERSION;
  const d = new Date();
  d.setUTCMonth(d.getUTCMonth() - 2);
  return `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

const cabecalhosLinkedin = () => ({
  Authorization: `Bearer ${process.env.LINKEDIN_TOKEN}`,
  "LinkedIn-Version": versaoLinkedin(),
  "X-Restli-Protocol-Version": "2.0.0",
  "Content-Type": "application/json",
});

/**
 * O texto dos posts do LinkedIn usa um formato em que estes caracteres precisam de barra invertida.
 * As hashtags viram o modelo próprio do LinkedIn, para continuarem clicáveis.
 */
export const escaparLinkedin = (t: string) =>
  t
    .replace(/[\\|{}@\[\]()<>#*_~]/g, (c) => `\\${c}`)
    .replace(/\\#([\p{L}\p{N}_]+)/gu, (_, tag) => `{hashtag|\\#|${tag}}`);

export async function publicarLinkedin(p: PostSocial) {
  const org = process.env.LINKEDIN_ORG!;

  const ini = await fetch("https://api.linkedin.com/rest/images?action=initializeUpload", {
    method: "POST",
    headers: cabecalhosLinkedin(),
    body: JSON.stringify({ initializeUploadRequest: { owner: org } }),
    ...comTempo(15000),
  });
  if (!ini.ok) throw new Error(`LinkedIn imagem: ${ini.status} ${await ini.text()}`);
  const { value } = (await ini.json()) as { value: { uploadUrl: string; image: string } };

  const imagem = await fetch(p.imagemPost, { cache: "no-store", ...comTempo(20000) });
  if (!imagem.ok) throw new Error(`Imagem do post: ${imagem.status}`);
  const envio = await fetch(value.uploadUrl, {
    method: "PUT",
    headers: { Authorization: `Bearer ${process.env.LINKEDIN_TOKEN}` },
    body: await imagem.arrayBuffer(),
    ...comTempo(20000),
  });
  if (!envio.ok) throw new Error(`LinkedIn envio da imagem: ${envio.status}`);

  let post: Response;
  try {
    post = await fetch("https://api.linkedin.com/rest/posts", {
      method: "POST",
      headers: cabecalhosLinkedin(),
      body: JSON.stringify({
        author: org,
        commentary: escaparLinkedin(p.textoLinkedin),
        visibility: "PUBLIC",
        distribution: { feedDistribution: "MAIN_FEED", targetEntities: [], thirdPartyDistributionChannels: [] },
        content: { media: { title: p.nome, id: value.image, altText: p.textoAlternativo } },
        lifecycleState: "PUBLISHED",
        isReshareDisabledByAuthor: false,
      }),
      ...comTempo(20000),
    });
  } catch (e) {
    throw new ErroIncerto(`LinkedIn post: ${String(e)}`);
  }
  if (!post.ok) throw new Error(`LinkedIn post: ${post.status} ${await post.text()}`);
  const urn = post.headers.get("x-restli-id") ?? "";

  // Primeiro comentário, da própria página, com o link. Se falhar, o post continua valendo.
  if (urn) {
    const comentario = await fetch(`https://api.linkedin.com/rest/socialActions/${encodeURIComponent(urn)}/comments`, {
      method: "POST",
      headers: cabecalhosLinkedin(),
      body: JSON.stringify({ actor: org, object: urn, message: { text: p.comentarioLinkedin } }),
      ...comTempo(15000),
    }).catch((e) => e as Error);
    if (comentario instanceof Error || !comentario.ok) {
      const motivo = comentario instanceof Error ? String(comentario) : `${comentario.status} ${await comentario.text()}`;
      return `${urn} (post publicado; o comentário com o link falhou: ${motivo.slice(0, 200)})`;
    }
  }
  return urn || "publicado";
}

/** Dias que faltam até a data AAAA-MM-DD da variável, ou null se ela não existir. */
function diasAte(v: string | undefined, agora: Date) {
  if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  return Math.floor((Date.parse(`${v}T12:00:00-03:00`) - agora.getTime()) / 864e5);
}

/** Vencimento do token do LinkedIn (LINKEDIN_TOKEN_EXPIRES_AT, AAAA-MM-DD). */
export const diasParaVencerLinkedin = (agora = new Date()) => diasAte(process.env.LINKEDIN_TOKEN_EXPIRES_AT, agora);

/** Vencimento do token "EAA…" do Instagram (INSTAGRAM_TOKEN_EXPIRES_AT, AAAA-MM-DD); o "IG…" se renova sozinho. */
export const diasParaVencerInstagram = (agora = new Date()) => diasAte(process.env.INSTAGRAM_TOKEN_EXPIRES_AT, agora);

// ---------- Canais ----------

export const CANAIS = [
  { id: "instagram", nome: "Instagram (post)", ativo: instagramAtivo, publicar: publicarInstagramPost },
  { id: "instagram-story", nome: "Instagram (story)", ativo: instagramAtivo, publicar: publicarInstagramStory },
  { id: "linkedin", nome: "LinkedIn (página)", ativo: linkedinAtivo, publicar: publicarLinkedin },
] as const;
