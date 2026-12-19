// Calendário das redes: o herói de cada terça nas próximas semanas.
// GET /api/social/agenda?semanas=12
import { NextResponse } from "next/server";
import { proximasSemanas } from "@/lib/social";

export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const n = Math.min(52, Math.max(1, Number(new URL(req.url).searchParams.get("semanas")) || 12));
  return NextResponse.json({ horario: "terça, 12h (Brasília)", semanas: proximasSemanas(n) });
}
