// Integração mínima com a API do Resend (https://resend.com/docs), sem dependências.
// Variáveis em .env.example. Sem RESEND_API_KEY as rotas respondem 503 e o site
// oferece o Direct do Instagram no lugar.

const API = "https://api.resend.com";

export const resendAtivo = () => Boolean(process.env.RESEND_API_KEY);

async function chamar(caminho: string, corpo: unknown) {
  const r = await fetch(API + caminho, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(corpo),
  });
  if (!r.ok) throw new Error(`Resend ${caminho}: ${r.status} ${await r.text()}`);
  return r.json();
}

export const enviarEmail = (e: { to: string; subject: string; text: string; reply_to?: string }) =>
  chamar("/emails", { from: process.env.RESEND_FROM ?? "Heróis do Brasil <contato@heroisdobrasil.com.br>", ...e });

export const adicionarContato = (email: string) =>
  chamar(`/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`, { email, unsubscribed: false });

export const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
