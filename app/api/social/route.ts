// Dados prontos para publicar um herói nas redes (imagens, legenda do Instagram, texto do LinkedIn).
// GET /api/social            → herói da semana
// GET /api/social?slug=...   → um herói específico
// Serve para publicar à mão e para ferramentas como n8n, Make ou Buffer.

import { NextResponse } from "next/server";
import { getHeroi, heroiDaSemana } from "@/lib/herois";
import { montarPost } from "@/lib/social";

export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  const h = slug ? getHeroi(slug) : heroiDaSemana();
  if (!h) return NextResponse.json({ erro: "herói não encontrado" }, { status: 404 });
  return NextResponse.json(montarPost(h));
}
