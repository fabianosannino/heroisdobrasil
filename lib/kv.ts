// Armazenamento simples via API REST do Upstash Redis (o mesmo que a Vercel oferece no Marketplace).
// Aceita as variáveis da integração da Vercel (KV_REST_API_*) ou as do Upstash (UPSTASH_REDIS_REST_*).
// Sem elas, kvAtivo() é falso e os recursos que dependem de contagem ou de acompanhamento ficam desligados.

const URL_KV = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN_KV = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const kvAtivo = () => Boolean(URL_KV && TOKEN_KV);

export async function kv<T = unknown>(...comando: (string | number)[]): Promise<T> {
  const r = await fetch(URL_KV!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN_KV}`, "Content-Type": "application/json" },
    body: JSON.stringify(comando),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`KV ${comando[0]}: ${r.status}`);
  const { result } = (await r.json()) as { result: T };
  return result;
}
