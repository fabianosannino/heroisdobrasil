// Publicação no Instagram (API com login do Instagram) e na página do LinkedIn (Posts API).
// Cada rede só fica ativa quando suas variáveis de ambiente existem. Ver README, "Publicação nas redes".

import { kv, kvAtivo } from "./kv";
import type { PostSocial } from "./social";

// ---------- Instagram ----------
// INSTAGRAM_USER_ID: ID da conta profissional; INSTAGRAM_TOKEN: token de longa duração (60 dias).
// O token renovado fica guardado no Upstash e é renovado sozinho a cada ~20 dias.

const IG = `https://graph.instagram.com/${process.env.INSTAGRAM_API_VERSION ?? "v23.0"}`;
const CHAVE_TOKEN_IG = "social:instagram:token";

export const instagramAtivo = () => Boolean(process.env.INSTAGRAM_USER_ID && process.env.INSTAGRAM_TOKEN);

async function tokenInstagram() {
  let atual = process.env.INSTAGRAM_TOKEN!;
  let renovadoEm = 0;
  if (kvAtivo()) {
    const salvo = await kv<string | null>("GET", CHAVE_TOKEN_IG);
    if (salvo) ({ token: atual, renovadoEm } = JSON.parse(salvo) as { token: string; renovadoEm: number });
  }
  if (kvAtivo() && Date.now() - renovadoEm > 20 * 864e5) {
    const r = await fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(atual)}`,
      { cache: "no-store" },
    );
    if (r.ok) {
      const { access_token } = (await r.json()) as { access_token: string };
      atual = access_token;
      await kv("SET", CHAVE_TOKEN_IG, JSON.stringify({ token: atual, renovadoEm: Date.now() }));
    }
  }
  return atual;
}

async function ig(caminho: string, params: Record<string, string>, token: string, metodo = "POST") {
  const q = new URLSearchParams({ ...params, access_token: token });
  const r = await fetch(`${IG}${caminho}${metodo === "GET" ? `?${q}` : ""}`, {
    method: metodo,
    ...(metodo === "POST" ? { body: q } : {}),
    cache: "no-store",
  });
  const corpo = (await r.json()) as Record<string, unknown>;
  if (!r.ok) throw new Error(`Instagram ${caminho}: ${r.status} ${JSON.stringify(corpo)}`);
  return corpo;
}

async function publicarContainer(params: Record<string, string>) {
  const token = await tokenInstagram();
  const conta = process.env.INSTAGRAM_USER_ID!;
  const { id } = (await ig(`/${conta}/media`, params, token)) as { id: string };
  // Espera o Instagram processar a imagem (normalmente é imediato).
  for (let i = 0; i < 10; i++) {
    const { status_code } = (await ig(`/${id}`, { fields: "status_code" }, token, "GET")) as { status_code?: string };
    if (status_code === "FINISHED") break;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`Instagram: container ${status_code}`);
    await new Promise((ok) => setTimeout(ok, 2000));
  }
  const publicado = (await ig(`/${conta}/media_publish`, { creation_id: id }, token)) as { id: string };
  return publicado.id;
}

export const publicarInstagramPost = (p: PostSocial) =>
  publicarContainer({
    image_url: p.imagemPost,
    caption: p.legendaInstagram,
    alt_text: p.textoAlternativo,
    is_ai_generated: "true",
  });

export const publicarInstagramStory = (p: PostSocial) =>
  publicarContainer({ image_url: p.imagemStory, media_type: "STORIES", is_ai_generated: "true" });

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

/** O texto dos posts do LinkedIn usa um formato em que estes caracteres precisam de barra invertida. */
const escaparLinkedin = (t: string) => t.replace(/[\\|{}@\[\]()<>#*_~]/g, (c) => `\\${c}`);

export async function publicarLinkedin(p: PostSocial) {
  const org = process.env.LINKEDIN_ORG!;

  const ini = await fetch("https://api.linkedin.com/rest/images?action=initializeUpload", {
    method: "POST",
    headers: cabecalhosLinkedin(),
    body: JSON.stringify({ initializeUploadRequest: { owner: org } }),
  });
  if (!ini.ok) throw new Error(`LinkedIn imagem: ${ini.status} ${await ini.text()}`);
  const { value } = (await ini.json()) as { value: { uploadUrl: string; image: string } };

  const imagem = await fetch(p.imagemPost, { cache: "no-store" });
  if (!imagem.ok) throw new Error(`Imagem do post: ${imagem.status}`);
  const envio = await fetch(value.uploadUrl, {
    method: "PUT",
    headers: { Authorization: `Bearer ${process.env.LINKEDIN_TOKEN}` },
    body: await imagem.arrayBuffer(),
  });
  if (!envio.ok) throw new Error(`LinkedIn envio da imagem: ${envio.status}`);

  const post = await fetch("https://api.linkedin.com/rest/posts", {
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
  });
  if (!post.ok) throw new Error(`LinkedIn post: ${post.status} ${await post.text()}`);
  return post.headers.get("x-restli-id") ?? "publicado";
}

// ---------- Canais ----------

export const CANAIS = [
  { id: "instagram", nome: "Instagram (post)", ativo: instagramAtivo, publicar: publicarInstagramPost },
  { id: "instagram-story", nome: "Instagram (story)", ativo: instagramAtivo, publicar: publicarInstagramStory },
  { id: "linkedin", nome: "LinkedIn (página)", ativo: linkedinAtivo, publicar: publicarLinkedin },
] as const;
