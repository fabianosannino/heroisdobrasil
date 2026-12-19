import { NextResponse } from "next/server";
import { dentroDoLimite } from "@/lib/limite";
import { emailValido, enviarEmail, resendAtivo, texto } from "@/lib/resend";
import { kvAtivo } from "@/lib/kv";
import { novoCodigo, salvarIndicacao } from "@/lib/indicacoes";
import { SITE_URL } from "@/lib/herois";

export async function POST(req: Request) {
  const email_ok = resendAtivo() && Boolean(process.env.INDICACOES_PARA);
  const guarda = kvAtivo();
  if (!email_ok && !guarda) return NextResponse.json({ erro: "indisponível" }, { status: 503 });

  if (!(await dentroDoLimite(req, "indicacao", 5)))
    return NextResponse.json({ erro: "muitos envios, tente mais tarde" }, { status: 429 });
  const d = await req.json().catch(() => ({}));
  if (texto(d.site, 200)) return NextResponse.json({ ok: true }); // robô

  const nome = texto(d.nome, 120);
  const cidade = texto(d.cidade, 120);
  const historia = texto(d.historia, 3000);
  const fonte = texto(d.fonte, 500);
  const email = texto(d.email, 200);
  if (!nome || !cidade || !historia || (email && !emailValido(email)))
    return NextResponse.json({ erro: "campos inválidos" }, { status: 400 });

  const codigo = novoCodigo();
  const agora = new Date().toISOString();
  try {
    if (guarda) await salvarIndicacao(codigo, { nome, cidade, etapa: "recebida", criadaEm: agora, atualizadaEm: agora });
    if (email_ok)
      await enviarEmail({
        to: process.env.INDICACOES_PARA!,
        subject: `Indicação ${codigo}: ${nome} (${cidade})`,
        text: `Código: ${codigo}\nNome: ${nome}\nCidade: ${cidade}\nFonte: ${fonte || "não informada"}\nE-mail de quem indicou: ${email || "não informado"}\n\n${historia}\n\nAcompanhamento: ${SITE_URL}/indicacao/${codigo}`,
        ...(email ? { reply_to: email } : {}),
      });
    return NextResponse.json({ ok: true, codigo, acompanhamento: guarda });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ erro: "falha no envio" }, { status: 502 });
  }
}
