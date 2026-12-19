export type Pilar = "Cotidiano" | "Construtores" | "Pelo mundo";

export type Heroi = {
  nome: string;
  pilar: Pilar;
  epoca: string;
  gancho: string;
};

// Só entram heróis com os fatos checados em duas fontes (ver aba Regras da planilha).
export const herois: Heroi[] = [
  {
    nome: "Heley de Abreu",
    pilar: "Cotidiano",
    epoca: "Janaúba (MG), 2017",
    gancho:
      "Professora que enfrentou o homem que incendiou sua creche. Salvou pelo menos 25 crianças e não resistiu às queimaduras.",
  },
  {
    nome: "Barão de Mauá",
    pilar: "Construtores",
    epoca: "Século XIX",
    gancho:
      "Começou como caixeiro, sem estudo formal. Ergueu o primeiro grande estaleiro do país e inaugurou a primeira ferrovia do Brasil, em 1854.",
  },
  {
    nome: "André Rebouças",
    pilar: "Construtores",
    epoca: "1838–1898",
    gancho:
      "Primeiro engenheiro negro formado na Escola Militar. Construiu docas e ferrovias e lutou para que os libertos tivessem terra e educação.",
  },
  {
    nome: "Oswaldo Cruz",
    pilar: "Construtores",
    epoca: "Início do século XX",
    gancho:
      "Liderou o combate à febre amarela, à peste e à varíola no Rio de Janeiro, e virou alvo da Revolta da Vacina em 1904.",
  },
  {
    nome: "Ana Néri",
    pilar: "Cotidiano",
    epoca: "Guerra do Paraguai",
    gancho:
      "Viúva, ofereceu-se como enfermeira voluntária quando os filhos partiram para a guerra. Primeira mulher no Livro dos Heróis e Heroínas da Pátria.",
  },
  {
    nome: "Aracy de Carvalho",
    pilar: "Pelo mundo",
    epoca: "Hamburgo, 1938–1942",
    gancho:
      "Na seção de vistos do consulado brasileiro na Alemanha nazista, ajudou judeus perseguidos a fugir para o Brasil. Justa entre as Nações.",
  },
  {
    nome: "Vital Brazil",
    pilar: "Construtores",
    epoca: "1901",
    gancho:
      "Criou os soros contra picada de cobra e o Instituto Butantan, e descobriu que cada soro age contra um tipo de serpente.",
  },
];

export const INSTAGRAM = "https://www.instagram.com/heroisdobrasil.com.br/";
export const INSTAGRAM_DM = "https://ig.me/m/heroisdobrasil.com.br";
