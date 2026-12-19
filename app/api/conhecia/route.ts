import { NextResponse } from "next/server";
import { dentroDoLimite } from "@/lib/limite";
import { kv, kvAtivo } from "@/lib/kv";
import { getHeroi } from "@/lib/herois";

// Contador "Eu não conhecia / Já conhecia" por herói. Sem login; o navegador guarda o voto para não repetir.
const chave = (slug: string, r: string) => `conhecia:${slug}:${r}`;

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!getHeroi(slug)) return NextResponse.json({ erro: "herói inválido" }, { status: 400 });
  if (!kvAtivo()) return NextResponse.json({ ativo: false });
  const [nao, sim] = await Promise.all([kv<string | null>("GET", chave(slug, "nao")), kv<string | null>("GET", chave(slug, "sim"))]);
  return NextResponse.json({ ativo: true, nao: Number(nao ?? 0), sim: Number(sim ?? 0) });
}

export async function POST(req: Request) {
  const d = await req.json().catch(() => ({}));
  const slug = typeof d.slug === "string" ? d.slug : "";
  const resposta = d.resposta === "sim" ? "sim" : d.resposta === "nao" ? "nao" : "";
  if (!getHeroi(slug) || !resposta) return NextResponse.json({ erro: "dados inválidos" }, { status: 400 });
  if (!(await dentroDoLimite(req, "conhecia", 40)))
    return NextResponse.json({ erro: "muitos envios, tente mais tarde" }, { status: 429 });
  if (!kvAtivo()) return NextResponse.json({ ativo: false });
  const total = await kv<number>("INCR", chave(slug, resposta));
  return NextResponse.json({ ativo: true, [resposta]: total });
}
