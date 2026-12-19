import { herois } from "./herois";

/** Séries temáticas ligadas a datas do calendário (dia e mês). */
export type Serie = { slug: string; titulo: string; dia: number; mes: number; texto: string; herois: string[] };

export const series: Serie[] = [
  { slug: "mulheres", titulo: "Dia Internacional da Mulher", dia: 8, mes: 3, texto: "Professoras, médicas, cientistas, religiosas e atletas que mudaram o país.", herois: ["heley-de-abreu", "ana-neri", "aracy-de-carvalho", "mayana-zatz", "duilia-de-mello", "jaqueline-goes-de-jesus", "ester-sabino", "rebeca-andrade", "irma-dulce", "zilda-arns", "dorina-nowill", "nise-da-silveira", "maria-da-penha", "vera-cordeiro"] },
  { slug: "enfermagem", titulo: "Dia Internacional da Enfermagem", dia: 12, mes: 5, texto: "A pioneira que cuidou de feridos na Guerra do Paraguai.", herois: ["ana-neri"] },
  { slug: "meio-ambiente", titulo: "Dia Mundial do Meio Ambiente", dia: 5, mes: 6, texto: "O seringueiro que defendeu a floresta com o próprio corpo.", herois: ["chico-mendes"] },
  { slug: "olimpico", titulo: "Dia Olímpico", dia: 23, mes: 6, texto: "Os maiores medalhistas olímpicos do Brasil.", herois: ["rebeca-andrade", "isaquias-queiroz"] },
  { slug: "ciencia", titulo: "Dia Nacional da Ciência", dia: 8, mes: 7, texto: "Do barbeiro de Lassance ao genoma do coronavírus.", herois: ["carlos-chagas", "vital-brazil", "artur-avila", "mayana-zatz", "duilia-de-mello", "jaqueline-goes-de-jesus", "ester-sabino", "marcelo-gleiser", "miguel-nicolelis"] },
  { slug: "saude", titulo: "Dia Nacional da Saúde", dia: 5, mes: 8, texto: "A data é o aniversário de Oswaldo Cruz. Quem venceu epidemias no Brasil.", herois: ["oswaldo-cruz", "carlos-chagas", "vital-brazil", "saturnino-de-brito", "teodoro-sampaio", "ana-neri", "zilda-arns", "nise-da-silveira", "irma-dulce", "vera-cordeiro"] },
  { slug: "lei-maria-da-penha", titulo: "Aniversário da Lei Maria da Penha", dia: 7, mes: 8, texto: "A mulher que levou seu caso à OEA e mudou a lei brasileira.", herois: ["maria-da-penha"] },
  { slug: "humanitario", titulo: "Dia Mundial Humanitário", dia: 19, mes: 8, texto: "Brasileiros que dedicaram a vida a proteger outras pessoas.", herois: ["sergio-vieira-de-mello", "aracy-de-carvalho", "zilda-arns", "julio-lancellotti"] },
  { slug: "professores", titulo: "Dia do Professor", dia: 15, mes: 10, texto: "A professora que enfrentou o fogo por seus alunos.", herois: ["heley-de-abreu"] },
  { slug: "consciencia-negra", titulo: "Dia da Consciência Negra", dia: 20, mes: 11, texto: "Engenheiros negros que construíram o Brasil do século XIX.", herois: ["andre-reboucas", "teodoro-sampaio"] },
  { slug: "cegos", titulo: "Dia Nacional do Cego", dia: 13, mes: 12, texto: "A educadora que criou a maior imprensa braille do país.", herois: ["dorina-nowill"] },
  { slug: "engenharia", titulo: "Dia do Engenheiro", dia: 11, mes: 12, texto: "Ferrovias, portos, canais e cidades inteiras.", herois: ["barao-de-maua", "andre-reboucas", "teodoro-sampaio", "saturnino-de-brito", "aarao-reis", "pereira-passos", "candido-rondon"] },
];

export const heroisDaSerie = (s: Serie) => s.herois.map((slug) => herois.find((h) => h.slug === slug)!).filter(Boolean);

export const dataSerie = (s: Serie) => `${String(s.dia).padStart(2, "0")}/${String(s.mes).padStart(2, "0")}`;

/** Próxima série a partir de hoje (fuso de Brasília). */
export function proximaSerie(hoje = new Date()) {
  const br = new Date(hoje.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  const hojeN = (br.getMonth() + 1) * 100 + br.getDate();
  const ordenadas = [...series].sort((a, b) => a.mes * 100 + a.dia - (b.mes * 100 + b.dia));
  return ordenadas.find((s) => s.mes * 100 + s.dia >= hojeN) ?? ordenadas[0];
}
