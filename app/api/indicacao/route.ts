import { NextResponse } from "next/server";
import { emailValido, enviarEmail, resendAtivo, texto } from "@/lib/resend";

export async function POST(req: Request) {
  if (!resendAtivo() || !process.env.INDICACOES_PARA)
    return NextResponse.json({ erro: "indisponível" }, { status: 503 });

  const d = await req.json().catch(() => ({}));
  if (texto(d.site, 200)) return NextResponse.json({ ok: true }); // robô

  const nome = texto(d.nome, 120);
  const cidade = texto(d.cidade, 120);
  const historia = texto(d.historia, 3000);
  const fonte = texto(d.fonte, 500);
  const email = texto(d.email, 200);
  if (!nome || !cidade || !historia || (email && !emailValido(email)))
    return NextResponse.json({ erro: "campos inválidos" }, { status: 400 });

  try {
    await enviarEmail({
      to: process.env.INDICACOES_PARA,
      subject: `Indicação: ${nome} (${cidade})`,
      text: `Nome: ${nome}\nCidade: ${cidade}\nFonte: ${fonte || "não informada"}\nE-mail de quem indicou: ${email || "não informado"}\n\n${historia}`,
      ...(email ? { reply_to: email } : {}),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ erro: "falha no envio" }, { status: 502 });
  }
}
