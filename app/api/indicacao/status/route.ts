import { NextResponse } from "next/server";
import { kvAtivo } from "@/lib/kv";
import { codigoValido, ETAPAS, lerIndicacao, salvarIndicacao, type Etapa } from "@/lib/indicacoes";
import { texto } from "@/lib/resend";

// Uso pela equipe: POST com cabeçalho "Authorization: Bearer <ADMIN_TOKEN>"
// e corpo {"codigo":"HB-XXXXXX","etapa":"checando","nota":"opcional"}.
export async function POST(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token || req.headers.get("authorization") !== `Bearer ${token}`)
    return NextResponse.json({ erro: "não autorizado" }, { status: 401 });
  if (!kvAtivo()) return NextResponse.json({ erro: "armazenamento não configurado" }, { status: 503 });

  const d = await req.json().catch(() => ({}));
  const codigo = texto(d.codigo, 20).toUpperCase();
  const etapa = texto(d.etapa, 20) as Etapa;
  if (!codigoValido(codigo) || ![...ETAPAS, "arquivada"].includes(etapa))
    return NextResponse.json({ erro: "código ou etapa inválidos" }, { status: 400 });

  const atual = await lerIndicacao(codigo);
  if (!atual) return NextResponse.json({ erro: "não encontrada" }, { status: 404 });
  const nota = texto(d.nota, 300) || atual.nota;
  await salvarIndicacao(codigo, { ...atual, etapa, nota, atualizadaEm: new Date().toISOString() });
  return NextResponse.json({ ok: true });
}
