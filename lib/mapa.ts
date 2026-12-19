import type { UF } from "./tipos";

/** Posição aproximada de cada estado numa grade (coluna, linha) para o mapa em mosaico. */
export const GRADE: Record<UF, [number, number]> = {
  RR: [1, 0], AP: [3, 0],
  AM: [1, 1], PA: [2, 1], MA: [3, 1], CE: [4, 1], RN: [5, 1],
  AC: [0, 2], RO: [1, 2], TO: [2, 2], PI: [3, 2], PE: [4, 2], PB: [5, 2],
  MT: [1, 3], GO: [2, 3], BA: [3, 3], SE: [4, 3], AL: [5, 3],
  MS: [1, 4], DF: [2, 4], MG: [3, 4], ES: [4, 4],
  SP: [2, 5], RJ: [3, 5],
  PR: [2, 6],
  SC: [2, 7],
  RS: [1, 8],
};

export const NOME_UF: Record<UF, string> = {
  AC: "Acre", AL: "Alagoas", AM: "Amazonas", AP: "Amapá", BA: "Bahia", CE: "Ceará", DF: "Distrito Federal",
  ES: "Espírito Santo", GO: "Goiás", MA: "Maranhão", MG: "Minas Gerais", MS: "Mato Grosso do Sul", MT: "Mato Grosso",
  PA: "Pará", PB: "Paraíba", PE: "Pernambuco", PI: "Piauí", PR: "Paraná", RJ: "Rio de Janeiro", RN: "Rio Grande do Norte",
  RO: "Rondônia", RR: "Roraima", RS: "Rio Grande do Sul", SC: "Santa Catarina", SE: "Sergipe", SP: "São Paulo", TO: "Tocantins",
};

/** "Heróis da Bahia", "de Minas Gerais", "do Pará": o nome do estado com a preposição certa. */
export const DE_UF: Record<UF, string> = {
  AC: "do Acre", AL: "de Alagoas", AM: "do Amazonas", AP: "do Amapá", BA: "da Bahia", CE: "do Ceará", DF: "do Distrito Federal",
  ES: "do Espírito Santo", GO: "de Goiás", MA: "do Maranhão", MG: "de Minas Gerais", MS: "de Mato Grosso do Sul", MT: "de Mato Grosso",
  PA: "do Pará", PB: "da Paraíba", PE: "de Pernambuco", PI: "do Piauí", PR: "do Paraná", RJ: "do Rio de Janeiro", RN: "do Rio Grande do Norte",
  RO: "de Rondônia", RR: "de Roraima", RS: "do Rio Grande do Sul", SC: "de Santa Catarina", SE: "de Sergipe", SP: "de São Paulo", TO: "do Tocantins",
};

export const rotaUF = (uf: UF) => `/estados/${uf.toLowerCase()}`;
