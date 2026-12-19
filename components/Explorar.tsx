"use client";

import { useEffect, useMemo, useState } from "react";
import type { Heroi, Pilar, Tipo, UF } from "@/lib/tipos";
import { PILARES } from "@/lib/tipos";
import { GRADE, NOME_UF } from "@/lib/mapa";
import { Retrato } from "./Retrato";

type Item = Pick<Heroi, "slug" | "nome" | "pilar" | "tipos" | "uf" | "seculo" | "gancho" | "epoca" | "numero" | "retrato" | "ficha">;

const normal = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const TIPOS: Tipo[] = ["Salvamento", "Saúde", "Ciência", "Engenharia", "Cidades", "Direitos", "Educação", "Esporte", "Meio ambiente"];
const SECULOS = ["XIX", "XX", "XXI"] as const;

function Chip({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`min-h-[40px] rounded-full border px-4 text-sm font-bold ${
        ativo ? "bg-ouro text-mataEscura border-ouro" : "border-ouro/50 hover:border-ouro"
      }`}
    >
      {children}
    </button>
  );
}

/** Mapa em mosaico, busca e filtros por pilar, tipo de feito, século e estado. */
export function Explorar({ herois }: { herois: Item[] }) {
  const [busca, setBusca] = useState("");
  const [pilar, setPilar] = useState<Pilar | null>(null);
  const [tipo, setTipo] = useState<Tipo | null>(null);
  const [seculo, setSeculo] = useState<(typeof SECULOS)[number] | null>(null);
  const [uf, setUf] = useState<UF | null>(null);

  // Permite links como /?uf=BA#herois a partir de outras páginas.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const u = p.get("uf")?.toUpperCase();
    if (u && u in GRADE) setUf(u as UF);
    const pi = p.get("pilar");
    if (pi && pi in PILARES) setPilar(pi as Pilar);
  }, []);

  const contagem = useMemo(() => {
    const c: Partial<Record<UF, number>> = {};
    herois.forEach((h) => (c[h.uf] = (c[h.uf] ?? 0) + 1));
    return c;
  }, [herois]);
  const maximo = Math.max(1, ...Object.values(contagem).map(Number));

  const lista = useMemo(() => {
    const q = normal(busca.trim());
    return herois.filter(
      (h) =>
        (!pilar || h.pilar === pilar) &&
        (!tipo || h.tipos.includes(tipo)) &&
        (!seculo || h.seculo === seculo) &&
        (!uf || h.uf === uf) &&
        (!q || normal(`${h.nome} ${h.gancho} ${h.epoca} ${NOME_UF[h.uf]}`).includes(q))
    );
  }, [herois, busca, pilar, tipo, seculo, uf]);

  const filtrando = busca || pilar || tipo || seculo || uf;
  const limpar = () => {
    setBusca("");
    setPilar(null);
    setTipo(null);
    setSeculo(null);
    setUf(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <aside>
        <h3 className="font-serif text-2xl font-bold">O herói da sua terra</h3>
        <p className="mt-1 text-sm text-white/75">Toque num estado para ver quem nasceu ou fez história ali.</p>
        <div className="mt-4 grid grid-cols-6 gap-1.5" role="group" aria-label="Mapa do Brasil por estado">
          {(Object.keys(GRADE) as UF[]).map((u) => {
            const [c, l] = GRADE[u];
            const n = contagem[u] ?? 0;
            const tom = n === 0 ? "bg-white/10 text-white/60" : n / maximo > 0.6 ? "bg-ouro text-mataEscura" : n / maximo > 0.3 ? "bg-[#b8861b] text-mataEscura" : "bg-[#7a5a0e] text-white";
            return (
              <button
                key={u}
                type="button"
                onClick={() => setUf(uf === u ? null : u)}
                disabled={n === 0}
                style={{ gridColumn: c + 1, gridRow: l + 1 }}
                aria-pressed={uf === u}
                aria-label={`${NOME_UF[u]}: ${n} ${n === 1 ? "herói" : "heróis"}`}
                title={`${NOME_UF[u]}: ${n}`}
                className={`aspect-square rounded-md text-[11px] font-bold ${tom} ${uf === u ? "ring-2 ring-white" : ""} disabled:cursor-default`}
              >
                {u}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-white/60">Estados em cinza ainda não têm herói. Indique um!</p>
      </aside>

      <div>
        <label htmlFor="busca" className="sr-only">
          Buscar herói
        </label>
        <input
          id="busca"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar herói, cidade ou feito…"
          className="w-full min-h-[48px] rounded-lg border border-white/25 bg-mataEscura px-4 text-base placeholder:text-white/50 focus:border-ouro"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(PILARES) as Pilar[]).map((p) => (
            <Chip key={p} ativo={pilar === p} onClick={() => setPilar(pilar === p ? null : p)}>
              {PILARES[p].titulo}
            </Chip>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {TIPOS.map((t) => (
            <Chip key={t} ativo={tipo === t} onClick={() => setTipo(tipo === t ? null : t)}>
              {t}
            </Chip>
          ))}
          {SECULOS.map((s) => (
            <Chip key={s} ativo={seculo === s} onClick={() => setSeculo(seculo === s ? null : s)}>
              Século {s}
            </Chip>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/75" aria-live="polite">
          {lista.length} {lista.length === 1 ? "herói" : "heróis"}
          {uf && ` de ${NOME_UF[uf]}`}
          {filtrando && (
            <>
              {" · "}
              <button type="button" onClick={limpar} className="font-bold text-ouro underline">
                limpar filtros
              </button>
            </>
          )}
        </p>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {lista.map((h) => (
            <li key={h.slug}>
              <a href={`/herois/${h.slug}`} className="group block h-full overflow-hidden rounded-xl border border-white/15 bg-mataEscura/40 hover:border-ouro">
                <div className="overflow-hidden">
                  <Retrato heroi={h as Heroi} className="transition duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-ouro">
                    Nº {h.numero} · {h.epoca}
                  </p>
                  <h4 className="mt-2 font-serif text-2xl font-bold group-hover:text-ouro">{h.nome}</h4>
                  <p className="mt-2 text-white/80">{h.ficha.feito}.</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        {lista.length === 0 && (
          <p className="mt-6 text-white/80">
            Nenhum herói com esses filtros ainda.{" "}
            <a href="#indique" className="font-bold text-ouro underline">
              Indique um
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
}
