import { kv } from "./kv";

export const ETAPAS = ["recebida", "checando", "aprovada", "publicada"] as const;
export type Etapa = (typeof ETAPAS)[number] | "arquivada";

export const NOME_ETAPA: Record<Etapa, string> = {
  recebida: "Recebida",
  checando: "Checando fontes",
  aprovada: "Aprovada",
  publicada: "Publicada",
  arquivada: "Arquivada",
};

export type Indicacao = { nome: string; cidade: string; etapa: Etapa; criadaEm: string; atualizadaEm: string; nota?: string };

// Sem 0/O e 1/I/L para o código ser fácil de ditar.
const ALFABETO = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export function novoCodigo() {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return "HB-" + Array.from(b, (x) => ALFABETO[x % ALFABETO.length]).join("");
}

export const codigoValido = (c: string) => /^HB-[2-9A-HJKMNP-Z]{6}$/.test(c);
const chave = (c: string) => `indicacao:${c}`;

export async function salvarIndicacao(codigo: string, i: Indicacao) {
  await kv("SET", chave(codigo), JSON.stringify(i));
}

export async function lerIndicacao(codigo: string): Promise<Indicacao | null> {
  const v = await kv<string | null>("GET", chave(codigo));
  return v ? (JSON.parse(v) as Indicacao) : null;
}
