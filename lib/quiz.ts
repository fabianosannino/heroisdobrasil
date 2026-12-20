import { noAr, heroiDaSemana } from "./herois";

export type Pergunta = { pista: string; certa: string; opcoes: { slug: string; nome: string }[] };

// Embaralhamento determinístico, para a mesma semana gerar o mesmo quiz.
function aleatorio(semente: number) {
  let s = semente;
  return () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
}

/** Quiz da semana: o herói da semana e mais dois, cada um com três opções. */
export function quizDaSemana(hoje = new Date()): Pergunta[] {
  const principal = heroiDaSemana(hoje);
  const herois = noAr(hoje);
  const semana = Math.floor(hoje.getTime() / (7 * 864e5));
  const r = aleatorio(semana);
  const outros = herois.filter((h) => h.slug !== principal.slug).sort(() => r() - 0.5).slice(0, 2);
  return [principal, ...outros].map((h) => {
    const mesmos = herois.filter((x) => x.slug !== h.slug && x.pilar === h.pilar);
    const base = mesmos.length >= 2 ? mesmos : herois.filter((x) => x.slug !== h.slug);
    const errados = [...base].sort(() => r() - 0.5).slice(0, 2);
    const opcoes = [h, ...errados].sort(() => r() - 0.5).map((x) => ({ slug: x.slug, nome: x.nome }));
    return { pista: h.pista, certa: h.slug, opcoes };
  });
}
