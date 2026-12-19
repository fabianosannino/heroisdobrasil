import type { Metadata } from "next";
import { kvAtivo } from "@/lib/kv";
import { codigoValido, ETAPAS, lerIndicacao, NOME_ETAPA } from "@/lib/indicacoes";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Acompanhar indicação", robots: { index: false } };

export default async function Acompanhar({ params }: { params: { codigo: string } }) {
  const codigo = decodeURIComponent(params.codigo).toUpperCase();
  const i = codigoValido(codigo) && kvAtivo() ? await lerIndicacao(codigo).catch(() => null) : null;
  const passo = i ? ETAPAS.indexOf(i.etapa as (typeof ETAPAS)[number]) : -1;
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <p className="text-sm font-bold text-ouro">Indicação {codigo}</p>
      {!i ? (
        <>
          <h1 className="mt-2 font-serif text-4xl font-extrabold">Não encontramos esta indicação</h1>
          <p className="mt-4 text-white/80">Confira o código. Se o problema continuar, escreva pelo Instagram com o código.</p>
        </>
      ) : (
        <>
          <h1 className="mt-2 font-serif text-4xl font-extrabold">{i.nome}</h1>
          <p className="mt-1 text-white/75">{i.cidade}</p>
          {i.etapa === "arquivada" ? (
            <p className="mt-8 rounded-lg bg-mataEscura p-4">
              Esta indicação foi arquivada{i.nota ? `: ${i.nota}` : "."} Obrigado por enviar.
            </p>
          ) : (
            <ol className="mt-8 grid grid-cols-4 gap-2" aria-label="Etapas">
              {ETAPAS.map((e, k) => (
                <li key={e} aria-current={k === passo ? "step" : undefined}>
                  <span className={`block h-2 rounded ${k <= passo ? "bg-ouro" : "bg-white/15"}`} />
                  <span className={`mt-2 block text-sm ${k === passo ? "font-bold text-ouro" : "text-white/70"}`}>{NOME_ETAPA[e]}</span>
                </li>
              ))}
            </ol>
          )}
          {i.nota && i.etapa !== "arquivada" && <p className="mt-6 text-white/85">Nota da equipe: {i.nota}</p>}
          <p className="mt-8 text-sm text-white/60">
            Atualizada em {new Date(i.atualizadaEm).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}.
          </p>
        </>
      )}
    </main>
  );
}
