import { NextResponse } from "next/server";
import { adicionarContato, emailValido, resendAtivo, segmentoNewsletter, texto } from "@/lib/resend";

export async function POST(req: Request) {
  if (!resendAtivo() || !segmentoNewsletter())
    return NextResponse.json({ erro: "indisponível" }, { status: 503 });

  const d = await req.json().catch(() => ({}));
  if (texto(d.site, 200)) return NextResponse.json({ ok: true }); // robô

  const email = texto(d.email, 200).toLowerCase();
  if (!emailValido(email)) return NextResponse.json({ erro: "e-mail inválido" }, { status: 400 });

  try {
    await adicionarContato(email);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ erro: "falha no cadastro" }, { status: 502 });
  }
}
