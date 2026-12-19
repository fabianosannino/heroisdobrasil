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

// Segmento da newsletter no Resend (antigo "audience"; o nome antigo da variável continua aceito).
export const segmentoNewsletter = () => process.env.RESEND_SEGMENT_ID ?? process.env.RESEND_AUDIENCE_ID;

export async function adicionarContato(email: string) {
  const segmento = segmentoNewsletter()!;
  try {
    await chamar("/contacts", { email, unsubscribed: false, segments: [{ id: segmento }] });
  } catch {
    // Contato já existe (por exemplo, de outro projeto): só o coloca no segmento.
    await chamar(`/contacts/${encodeURIComponent(email)}/segments/${segmento}`, {});
  }
}

export const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
