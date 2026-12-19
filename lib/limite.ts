import { kv, kvAtivo } from "./kv";

/**
 * Limite simples de envios por IP, guardado no mesmo Redis do contador.
 * Sem Redis configurado, ou se ele falhar, não bloqueia ninguém (o campo-isca continua valendo).
 */
export async function dentroDoLimite(req: Request, rota: string, max: number, janelaSeg = 600) {
  if (!kvAtivo()) return true;
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sem-ip";
  const chave = `limite:${rota}:${ip}`;
  try {
    const n = await kv<number>("INCR", chave);
    if (n === 1) await kv("EXPIRE", chave, janelaSeg);
    return n <= max;
  } catch {
    return true;
  }
}
