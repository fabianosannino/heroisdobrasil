// Publicação automática nas redes. Chamada todo dia pela Vercel Cron (vercel.json).
//
// Autorização: "Authorization: Bearer <CRON_SECRET>" (a Vercel envia sozinha) ou "Bearer <ADMIN_TOKEN>".
// Parâmetros opcionais:
//   ?simular=1          → mostra o que sairia hoje, sem publicar
//   ?slug=<slug>        → publica (ou simula) um herói específico, fora da pauta
//
// Cada publicação fica registrada no Upstash (social:<canal>:<chave>) para nunca sair duas vezes.

import { NextResponse } from "next/server";
import { kv, kvAtivo } from "@/lib/kv";
import { CANAIS } from "@/lib/redes";
import { montarPost, pautaDoDia } from "@/lib/social";
import { getHeroi } from "@/lib/herois";
import { enviarEmail, resendAtivo } from "@/lib/resend";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function autorizado(req: Request) {
  const enviado = req.headers.get("authorization");
  const aceitos = [process.env.CRON_SECRET, process.env.ADMIN_TOKEN].filter(Boolean);
  return aceitos.some((s) => enviado === `Bearer ${s}`);
}

export async function GET(req: Request) {
  if (!autorizado(req)) return NextResponse.json({ erro: "não autorizado" }, { status: 401 });

  const url = new URL(req.url);
  const simular = url.searchParams.has("simular");
  const slug = url.searchParams.get("slug");

  const ativos = CANAIS.filter((c) => c.ativo());
  if (!simular && !kvAtivo())
    return NextResponse.json({ erro: "Upstash desligado: sem ele não há como evitar posts repetidos" }, { status: 503 });

  let pauta = pautaDoDia();
  if (slug) {
    const h = getHeroi(slug);
    if (!h) return NextResponse.json({ erro: "herói não encontrado" }, { status: 404 });
    pauta = [{ chave: `heroi:${h.slug}`, heroi: h }];
  }

  const resultado: { heroi: string; canal: string; status: string; id?: string; erro?: string }[] = [];

  for (const { chave, heroi } of pauta) {
    const post = montarPost(heroi);
    for (const canal of ativos) {
      const registro = `social:${canal.id}:${chave}`;
      if (kvAtivo() && (await kv<string | null>("GET", registro))) {
        resultado.push({ heroi: heroi.slug, canal: canal.id, status: "já publicado" });
        continue;
      }
      if (simular) {
        resultado.push({ heroi: heroi.slug, canal: canal.id, status: "sairia hoje" });
        continue;
      }
      try {
        const id = await canal.publicar(post);
        await kv("SET", registro, JSON.stringify({ id, em: new Date().toISOString() }));
        resultado.push({ heroi: heroi.slug, canal: canal.id, status: "publicado", id });
      } catch (e) {
        console.error(e);
        resultado.push({ heroi: heroi.slug, canal: canal.id, status: "falhou", erro: String(e).slice(0, 500) });
      }
    }
  }

  const novidades = resultado.filter((r) => r.status === "publicado" || r.status === "falhou");
  if (!simular && novidades.length && resendAtivo() && (process.env.SOCIAL_AVISO_PARA || process.env.INDICACOES_PARA)) {
    await enviarEmail({
      to: (process.env.SOCIAL_AVISO_PARA || process.env.INDICACOES_PARA)!,
      subject: `Heróis do Brasil nas redes: ${novidades.filter((r) => r.status === "publicado").length} publicado(s), ${novidades.filter((r) => r.status === "falhou").length} falha(s)`,
      text: novidades.map((r) => `${r.canal} · ${r.heroi} · ${r.status}${r.erro ? `\n  ${r.erro}` : ""}`).join("\n"),
    }).catch(console.error);
  }

  return NextResponse.json({
    simular,
    canaisAtivos: ativos.map((c) => c.id),
    pauta: pauta.map((p) => ({ chave: p.chave, heroi: p.heroi.slug })),
    resultado,
  });
}
