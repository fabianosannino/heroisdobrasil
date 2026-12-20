export type Pilar = "Cotidiano" | "Construtores" | "Pelo mundo";

export const PILARES: Record<Pilar, { titulo: string; texto: string }> = {
  Cotidiano: {
    titulo: "Heróis do cotidiano",
    texto: "Gente comum que fez o extraordinário: a professora, o bombeiro, a enfermeira.",
  },
  Construtores: {
    titulo: "Construtores esquecidos",
    texto: "Quem ergueu o país: ferrovias, portos, cidades, vacinas e institutos.",
  },
  "Pelo mundo": {
    titulo: "Brasileiros no mundo",
    texto: "Brasileiros que levaram o nome do país para longe, na ciência, na diplomacia e no esporte.",
  },
};

export const SLUG_PILAR: Record<Pilar, string> = { Cotidiano: "cotidiano", Construtores: "construtores", "Pelo mundo": "pelo-mundo" };
export const rotaPilar = (p: Pilar) => `/pilares/${SLUG_PILAR[p]}`;

export type Tipo =
  | "Salvamento"
  | "Educação"
  | "Saúde"
  | "Ciência"
  | "Engenharia"
  | "Cidades"
  | "Direitos"
  | "Esporte"
  | "Meio ambiente";

export type UF =
  | "AC" | "AL" | "AM" | "AP" | "BA" | "CE" | "DF" | "ES" | "GO" | "MA" | "MG" | "MS" | "MT"
  | "PA" | "PB" | "PE" | "PI" | "PR" | "RJ" | "RN" | "RO" | "RR" | "RS" | "SC" | "SE" | "SP" | "TO";

export type Fonte = { titulo: string; url: string };

export type Heroi = {
  /** Número na série (ordem de publicação). */
  numero: number;
  slug: string;
  nome: string;
  pilar: Pilar;
  tipos: Tipo[];
  /** Estado de origem ou onde a história aconteceu no Brasil (usado no mapa). */
  uf: UF;
  /** Rótulo curto de lugar e tempo, ex.: "Janaúba (MG), 2017". */
  epoca: string;
  /** Século ou período, para o filtro: "XIX", "XX", "XXI". */
  seculo: "XIX" | "XX" | "XXI";
  gancho: string;
  /** Ficha de 30 segundos. */
  ficha: { quem: string; onde: string; quando: string; feito: string; reconhecimento: string };
  /** Frase em destaque. Citação só com autor e fonte checados; sem autor, é um fato do texto. */
  destaque: { texto: string; autor?: string };
  historia: string[];
  linhaDoTempo: { ano: string; fato: string }[];
  /** Aviso de conteúdo sensível, mostrado antes da história. */
  aviso?: string;
  /** Indicação para uso em sala de aula. */
  salaDeAula: string;
  /** Vídeo vertical (MP4, endereço público) para Reels e stories. Sem ele, as redes recebem a placa estática. */
  video?: string;
  /** Pista sem o nome, usada no quiz. */
  pista: string;
  fontes: Fonte[];
  publicadoEm: string;
  /** Tem retrato em /public/herois/<slug>.jpg (ilustração gerada por IA). */
  retrato: boolean;
};
