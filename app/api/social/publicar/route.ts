// Rotina diária das redes, chamada pela Vercel Cron (vercel.json) às 12h05 de Brasília.
//
//   terça            publica o herói da semana: post e story no Instagram, post na página do LinkedIn
//   quarta a domingo tenta de novo, uma vez por dia, a rede que falhou nesta semana (repescagem)
//   segunda          manda por e-mail a prévia do post de terça e o aviso de vencimento do token do LinkedIn
//
// Autorização: "Authorization: Bearer <CRON_SECRET>" (a Vercel envia sozinha) ou "Bearer <ADMIN_TOKEN>".
// Sem SOCIAL_PUBLISH_ENABLED=true, nada é postado: a rotina só simula (a prévia continua saindo).
//
// Uso manual: ?simular=1 (mostra o que faria), ?previa=1 (manda a prévia agora),
// ?slug=<slug> (publica um herói específico, fora do calendário; respeita o interruptor).
//
// Registro no Upstash, uma chave por rede e semana (social:<canal>:<chave>):
//   publicado → nunca repete; falhou → repete no dia seguinte, até o fim da semana;
//   incerto (a rede pode ter publicado) → nunca repete sozinho, só avisa.

import { NextResponse } from "next/server";
import { kv, kvAtivo } from "@/lib/kv";
import {
  CANAIS,
  ErroIncerto,
  diasParaVencerInstagram,
  diasParaVencerLinkedin,
  instagramAtivo,
  linkedinAtivo,
  publicacaoLigada,
} from "@/lib/redes";
import { montarPost, pautaDoDia, type PostSocial } from "@/lib/social";
import { getHeroi, heroiDaSemana, semanaDe, type Heroi } from "@/lib/herois";
import { enviarEmail, resendAtivo } from "@/lib/resend";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

type Registro = { status: "publicado" | "falhou" | "incerto"; id?: string; erro?: string; em: string };
type Linha = { canal: string; status: string; id?: string; erro?: string };

function autorizado(req: Request) {
  const enviado = req.headers.get("authorization");
  const aceitos = [process.env.CRON_SECRET, process.env.ADMIN_TOKEN].filter(Boolean);
  return aceitos.some((s) => enviado === `Bearer ${s}`);
}

const destinatario = () => process.env.SOCIAL_AVISO_PARA || process.env.INDICACOES_PARA;

async function lerRegistro(chave: string) {
  const bruto = await kv<string | null>("GET", chave);
  return bruto ? (JSON.parse(bruto) as Registro) : null;
}

async function publicarHeroi(heroi: Heroi, chave: string, simular: boolean, soFalhas: boolean) {
  const post = montarPost(heroi);
  const linhas: Linha[] = [];
  for (const canal of CANAIS.filter((c) => c.ativo())) {
    const chaveKv = `social:${canal.id}:${chave}`;
    const antes = kvAtivo() ? await lerRegistro(chaveKv) : null;
    if (antes?.status === "publicado" || antes?.status === "incerto") {
      linhas.push({ canal: canal.id, status: antes.status === "publicado" ? "já publicado" : "incerto: conferir na rede" });
      continue;
    }
    if (soFalhas && antes?.status !== "falhou") continue;
    if (simular) {
      linhas.push({ canal: canal.id, status: antes ? "repetiria (falhou antes)" : "publicaria" });
      continue;
    }
    try {
      const id = await canal.publicar(post);
      await kv("SET", chaveKv, JSON.stringify({ status: "publicado", id, em: new Date().toISOString() } satisfies Registro));
      linhas.push({ canal: canal.id, status: "publicado", id });
    } catch (e) {
      const status = e instanceof ErroIncerto ? "incerto" : "falhou";
      const erro = String(e).slice(0, 500);
      console.error(canal.id, erro);
      await kv("SET", chaveKv, JSON.stringify({ status, erro, em: new Date().toISOString() } satisfies Registro));
      linhas.push({ canal: canal.id, status, erro });
    }
  }
  return { post, linhas };
}

function textoPrevia(post: PostSocial) {
  const aviso = (rede: string, dias: number | null, ativo: boolean, vencimento: string, variavel: string) =>
    ativo && dias !== null && dias <= 14
      ? `\n\n⚠️ O token do ${rede} vence em ${dias} dia(s) (${vencimento}). Gere outro e atualize ${variavel} na Vercel.`
      : "";
  const token =
    aviso("LinkedIn", diasParaVencerLinkedin(), linkedinAtivo(), "LINKEDIN_TOKEN_EXPIRES_AT", "LINKEDIN_TOKEN") +
    aviso("Instagram", diasParaVencerInstagram(), instagramAtivo(), "INSTAGRAM_TOKEN_EXPIRES_AT", "INSTAGRAM_TOKEN");
  const ligado = publicacaoLigada()
    ? ""
    : "\n\n⚠️ A publicação está desligada (SOCIAL_PUBLISH_ENABLED). Nada sairá amanhã.";
  return [
    `Amanhã (terça, 12h) sai nas redes: ${post.nome} (herói nº ${post.numero}).`,
    `Página: ${post.link}`,
    `Imagem do post: ${post.imagemPost}`,
    `Imagem do story: ${post.imagemStory}`,
    ...(post.video ? [`Vídeo (Reels): ${post.video}`] : []),
    "",
    "— Legenda do Instagram —",
    post.legendaInstagram,
    "",
    "— Post da página no LinkedIn —",
    post.textoLinkedin,
    "",
    "— Primeiro comentário no LinkedIn —",
    post.comentarioLinkedin,
    "",
    "Para trocar o herói, mude a ordem ou a data de publicação no site antes de terça ao meio-dia.",
  ].join("\n") + ligado + token;
}

export async function GET(req: Request) {
  if (!autorizado(req)) return NextResponse.json({ erro: "não autorizado" }, { status: 401 });

  const url = new URL(req.url);
  const pedidoSimular = url.searchParams.has("simular");
  const simular = pedidoSimular || !publicacaoLigada();
  const slug = url.searchParams.get("slug");
  const forcarPrevia = url.searchParams.has("previa");

  if (!kvAtivo()) return NextResponse.json({ erro: "Upstash desligado: sem ele não há como evitar posts repetidos" }, { status: 503 });

  const canaisAtivos = CANAIS.filter((c) => c.ativo()).map((c) => c.id);
  const base = { publicacaoLigada: publicacaoLigada(), simular, canaisAtivos };

  // Publicação de um herói fora do calendário.
  if (slug) {
    const h = getHeroi(slug);
    if (!h) return NextResponse.json({ erro: "herói não encontrado" }, { status: 404 });
    const { linhas } = await publicarHeroi(h, `heroi:${h.slug}`, simular, false);
    await avisar(h.nome, linhas, simular);
    return NextResponse.json({ ...base, acao: "avulsa", heroi: h.slug, resultado: linhas });
  }

  const pauta = forcarPrevia
    ? { tipo: "previa" as const, chave: "previa:manual", heroi: heroiDaSemana(new Date(Date.now() + 7 * 864e5)) }
    : pautaDoDia();

  if (pauta.tipo === "previa") {
    const ja = !forcarPrevia && (await kv<string | null>("GET", `social:${pauta.chave}`));
    const post = montarPost(pauta.heroi);
    if (!ja && !pedidoSimular && resendAtivo() && destinatario()) {
      await enviarEmail({ to: destinatario()!, subject: `Prévia: amanhã sai ${post.nome} nas redes`, text: textoPrevia(post) });
      await kv("SET", `social:${pauta.chave}`, new Date().toISOString());
    }
    return NextResponse.json({ ...base, acao: "previa", heroi: post.slug, enviada: !ja && !pedidoSimular });
  }

  // Terça: publica. Outros dias: só repete o que falhou nesta semana.
  const ehTerca = pauta.tipo === "publicar";
  const heroi = ehTerca ? pauta.heroi : heroiDaSemana();
  const chave = ehTerca ? pauta.chave : `semana:${semanaDe()}`;
  const { linhas } = await publicarHeroi(heroi, chave, simular, !ehTerca);
  await avisar(heroi.nome, linhas, simular);
  return NextResponse.json({ ...base, acao: ehTerca ? "publicar" : "repescagem", heroi: heroi.slug, chave, resultado: linhas });
}

async function avisar(nome: string, linhas: Linha[], simular: boolean) {
  const novidades = linhas.filter((l) => ["publicado", "falhou", "incerto"].includes(l.status));
  if (simular || !novidades.length || !resendAtivo() || !destinatario()) return;
  const n = (s: string) => novidades.filter((l) => l.status === s).length;
  await enviarEmail({
    to: destinatario()!,
    subject: `Heróis do Brasil nas redes · ${nome}: ${n("publicado")} publicado(s), ${n("falhou")} falha(s), ${n("incerto")} a conferir`,
    text: [
      ...novidades.map((l) => `${l.canal} · ${l.status}${l.id ? ` · ${l.id}` : ""}${l.erro ? `\n  ${l.erro}` : ""}`),
      "",
      "Falhou: a rotina tenta de novo amanhã. A conferir: a rede pode ter publicado; veja no perfil antes de publicar à mão.",
    ].join("\n"),
  }).catch(console.error);
}
