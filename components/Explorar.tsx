"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Heroi, Pilar, Tipo, UF } from "@/lib/tipos";
import { PILARES } from "@/lib/tipos";
import { GRADE, NOME_UF } from "@/lib/mapa";
import { Retrato } from "./Retrato";

type Item = Pick<Heroi, "slug" | "nome" | "pilar" | "tipos" | "uf" | "seculo" | "gancho" | "epoca" | "numero" | "retrato" | "ficha">;

const normal = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const TIPOS: Tipo[] = ["Salvamento", "Saúde", "Ciência", "Engenharia", "Cidades", "Direitos", "Educação", "Esporte", "Meio ambiente"];
const SECULOS = ["XIX", "XX", "XXI"] as const;

const INICIAL = 9;

function Grupo({ rotulo, rolar = false, children }: { rotulo: string; rolar?: boolean; children: React.ReactNode }) {
  return (
    <div className="mt-3 min-w-0 sm:flex sm:items-start sm:gap-4" role="group" aria-label={rotulo}>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-ouro sm:mb-0 sm:w-14 sm:shrink-0 sm:pt-3.5">{rotulo}</p>
      <div className={rolar ? "-mr-6 flex gap-2 overflow-x-auto pr-6 [scrollbar-width:none] sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0" : "flex flex-wrap gap-2"}>
        {children}
      </div>
    </div>
  );
}

function Chip({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border border-ouro px-4 text-sm font-bold ${
        ativo ? "bg-ouro text-mataEscura" : "hover:bg-ouro/10"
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

  const [todos, setTodos] = useState(false);
  const [mapaAberto, setMapaAberto] = useState(false);
  const [pronto, setPronto] = useState(false);

  // Os filtros vivem no endereço (/?uf=BA&tipo=Saúde#herois): dá para compartilhar e o "voltar" os preserva.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const u = p.get("uf")?.toUpperCase();
    if (u && u in GRADE) {
      setUf(u as UF);
      setMapaAberto(true);
    }
    const pi = p.get("pilar");
    if (pi && pi in PILARES) setPilar(pi as Pilar);
    const t = p.get("tipo");
    if (t && (TIPOS as string[]).includes(t)) setTipo(t as Tipo);
    const sc = p.get("seculo")?.toUpperCase();
    if (sc && (SECULOS as readonly string[]).includes(sc)) setSeculo(sc as (typeof SECULOS)[number]);
    const q = p.get("q");
    if (q) setBusca(q.slice(0, 80));
    setPronto(true);
  }, []);

  useEffect(() => {
    if (!pronto) return;
    const p = new URLSearchParams();
    if (busca.trim()) p.set("q", busca.trim());
    if (pilar) p.set("pilar", pilar);
    if (tipo) p.set("tipo", tipo);
    if (seculo) p.set("seculo", seculo);
    if (uf) p.set("uf", uf);
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${qs ? "#herois" : window.location.hash}`);
  }, [pronto, busca, pilar, tipo, seculo, uf]);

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

  const filtrando = Boolean(busca || pilar || tipo || seculo || uf);
  const visiveis = filtrando || todos ? lista : lista.slice(0, INICIAL);
  const comHeroi = Object.keys(contagem).length;
  const limpar = () => {
    setBusca("");
    setPilar(null);
    setTipo(null);
    setSeculo(null);
    setUf(null);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start lg:rounded-xl lg:border lg:border-white/15 lg:bg-mataEscura/40 lg:p-5">
        <button
          type="button"
          onClick={() => setMapaAberto(!mapaAberto)}
          aria-expanded={mapaAberto}
          aria-controls="mapa-estados"
          className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border border-ouro px-4 text-left font-bold lg:hidden"
        >
          <span>{uf ? `Estado: ${NOME_UF[uf]}` : "Filtrar por estado"}</span>
          <span className="text-sm font-normal text-white/80">
            {comHeroi} estados com herói {mapaAberto ? "▲" : "▼"}
          </span>
        </button>
        <div id="mapa-estados" className={`${mapaAberto ? "mt-4 block" : "hidden"} lg:mt-0 lg:block`}>
          <h3 className="font-serif text-2xl font-bold">O herói da sua terra</h3>
          <p className="mt-1 text-sm text-white/75">Toque num estado para ver quem nasceu ou fez história ali.</p>
          <div className="mt-4 grid max-w-sm grid-cols-6 gap-1.5" role="group" aria-label="Mapa do Brasil por estado">
            {(Object.keys(GRADE) as UF[]).map((u) => {
              const [c, l] = GRADE[u];
              const n = contagem[u] ?? 0;
              const tom = n === 0 ? "bg-white/10 text-white/70" : n / maximo > 0.6 ? "bg-ouro text-mataEscura" : n / maximo > 0.3 ? "bg-[#b8861b] text-mataEscura" : "bg-[#7a5a0e] text-white";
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
          <p className="mt-3 text-xs text-white/75">
            Quanto mais dourado, mais heróis. Estados em cinza ainda não têm nenhum.{" "}
            <a href="#indique" className="font-bold text-ouro underline">
              Indique um
            </a>
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <label htmlFor="busca" className="mb-2 block text-sm font-bold">
          Buscar herói, cidade ou feito
        </label>
        <input
          id="busca"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex.: Santos, vacina, Rondon"
          className="w-full min-h-[48px] rounded-lg border border-white/60 bg-mataEscura px-4 text-base placeholder:text-white/70 focus:border-ouro"
        />
        <Grupo rotulo="Pilar">
          {(Object.keys(PILARES) as Pilar[]).map((p) => (
            <Chip key={p} ativo={pilar === p} onClick={() => setPilar(pilar === p ? null : p)}>
              {PILARES[p].titulo}
            </Chip>
          ))}
        </Grupo>
        <Grupo rotulo="Área" rolar>
          {TIPOS.map((t) => (
            <Chip key={t} ativo={tipo === t} onClick={() => setTipo(tipo === t ? null : t)}>
              {t}
            </Chip>
          ))}
        </Grupo>
        <Grupo rotulo="Época">
          {SECULOS.map((s) => (
            <Chip key={s} ativo={seculo === s} onClick={() => setSeculo(seculo === s ? null : s)}>
              Século {s}
            </Chip>
          ))}
        </Grupo>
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

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {visiveis.map((h) => (
            <li key={h.slug}>
              <Link
                href={`/herois/${h.slug}`}
                className="group flex h-full items-center gap-4 overflow-hidden rounded-xl border border-white/15 bg-mataEscura/40 p-3 hover:border-ouro sm:block sm:p-0"
              >
                <div className="w-20 shrink-0 overflow-hidden rounded sm:w-auto sm:rounded-none">
                  <Retrato heroi={h as Heroi} className="transition duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="min-w-0 sm:p-5">
                  <p className="text-xs font-bold text-ouro">
                    Nº {h.numero} · {h.epoca}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold group-hover:text-ouro sm:mt-2 sm:text-2xl">{h.nome}</h3>
                  <p className="mt-1 text-sm text-white/80 sm:mt-2 sm:text-base">{h.ficha.feito}.</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {visiveis.length < lista.length && (
          <button
            type="button"
            onClick={() => setTodos(true)}
            className="mt-6 min-h-[48px] w-full rounded-full border border-ouro px-6 font-bold text-ouro hover:bg-ouro/10 sm:w-auto"
          >
            Ver todos os {lista.length} heróis
          </button>
        )}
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
