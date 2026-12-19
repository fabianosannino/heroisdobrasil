export type Pilar = "Cotidiano" | "Construtores" | "Pelo mundo";

export type Fonte = { titulo: string; url: string };

export type Heroi = {
  slug: string;
  nome: string;
  pilar: Pilar;
  epoca: string;
  gancho: string;
  /** Parágrafos da história completa, na ordem. */
  historia: string[];
  /** No mínimo duas fontes independentes, mostradas na página do herói. */
  fontes: Fonte[];
  /** Data de publicação no site (AAAA-MM-DD). */
  publicadoEm: string;
  imagem?: { src: string; credito: string; licenca: string };
};

// Só entram heróis com os fatos checados em duas fontes (ver aba Regras da planilha).
export const herois: Heroi[] = [
  {
    slug: "heley-de-abreu",
    nome: "Heley de Abreu",
    pilar: "Cotidiano",
    epoca: "Janaúba (MG), 2017",
    gancho:
      "Professora que enfrentou o homem que incendiou sua creche. Salvou pelo menos 25 crianças e não resistiu às queimaduras.",
    historia: [
      "Heley de Abreu Silva Batista nasceu em Montes Claros (MG), em 1974, e mudou-se ainda criança para Janaúba, no norte de Minas. Era professora havia quase vinte anos e, desde 2016, trabalhava por concurso na creche municipal Gente Inocente.",
      "Na manhã de 5 de outubro de 2017, um ex-vigia da creche jogou combustível em uma sala cheia de crianças e ateou fogo. Heley partiu para cima dele, lutou para contê-lo e voltou às chamas para tirar os pequenos pela janela. Segundo a imprensa local, ela salvou pelo menos 25 crianças.",
      "Heley teve cerca de 90% do corpo queimado e morreu no mesmo dia, aos 43 anos. Recebeu a Ordem Nacional do Mérito, e a creche hoje leva o nome dela: Cemei Heley de Abreu.",
    ],
    fontes: [
      {
        titulo: "Dol: Professora Heley, quatro anos da tragédia",
        url: "https://dol.com.br/noticias/brasil/676206/professora-heley-quatro-anos-da-tragedia-que-matou-pedagoga",
      },
      {
        titulo: "Agência Minas: governador visita a Cemei Heley de Abreu",
        url: "https://www.agenciaminas.mg.gov.br/noticia/romeu-zema-continua-giro-pelo-estado-em-janauba-e-escuta-demandas-da-populacao-do-norte-de-minas-105351",
      },
      {
        titulo: "Wikipédia: Heley de Abreu Silva Batista",
        url: "https://en.wikipedia.org/wiki/Heley_de_Abreu_Silva_Batista",
      },
    ],
    publicadoEm: "2026-12-19",
  },
  {
    slug: "barao-de-maua",
    nome: "Barão de Mauá",
    pilar: "Construtores",
    epoca: "Rio de Janeiro, 1846–1889",
    gancho:
      "Começou menino atrás de um balcão, com pouco estudo formal. Ergueu o primeiro grande estaleiro do país e inaugurou a primeira ferrovia do Brasil, em 1854.",
    historia: [
      "Irineu Evangelista de Sousa nasceu em 1813, em Arroio Grande (RS). Ainda menino foi trabalhar como caixeiro no comércio do Rio de Janeiro, e foi ali, sem diploma, que aprendeu negócios.",
      "Em 1846 comprou uma pequena fundição na Ponta da Areia, em Niterói, e a transformou num estaleiro de construção naval: foi o começo da indústria naval brasileira. Depois vieram a iluminação a gás do Rio, companhias de navegação, bancos e ferrovias.",
      "Em 30 de abril de 1854, diante de Dom Pedro II, inaugurou a primeira estrada de ferro do Brasil, com cerca de 14,5 km entre o porto de Mauá e a serra da Estrela, a caminho de Petrópolis. No mesmo ano recebeu o título de barão, e em 1874 o de visconde.",
      "Um incêndio no estaleiro em 1857 e as crises bancárias das décadas seguintes derrubaram o seu grupo. Ele pagou os credores e morreu em Petrópolis, em 1889. O Dia da Marinha Mercante é comemorado no aniversário dele, 28 de dezembro.",
    ],
    fontes: [
      {
        titulo: "Senado Federal: Autobiografia do Visconde de Mauá",
        url: "https://www2.senado.leg.br/bdsf/bitstream/handle/id/562751/000970224_Autobiografia_Visconde_Maua.pdf",
      },
      {
        titulo: "Toda Matéria: Barão de Mauá",
        url: "https://www.todamateria.com.br/barao-de-maua/",
      },
      {
        titulo: "Wikipédia: Irineu Evangelista de Sousa",
        url: "https://en.wikipedia.org/wiki/Irineu_Evangelista_de_Sousa,_Viscount_of_Mau%C3%A1",
      },
    ],
    publicadoEm: "2026-12-19",
  },
  {
    slug: "andre-reboucas",
    nome: "André Rebouças",
    pilar: "Construtores",
    epoca: "Cachoeira (BA), 1838–1898",
    gancho:
      "Um dos primeiros engenheiros negros do país, ao lado do irmão Antônio. Construiu docas e ferrovias, lutou para que os libertos tivessem terra e educação e, em 2024, entrou no Livro dos Heróis da Pátria.",
    historia: [
      "André Pinto Rebouças nasceu em 1838 em Cachoeira, na Bahia, filho do advogado e deputado Antônio Pereira Rebouças. Formou-se engenheiro na Escola Militar e, com o irmão Antônio, também engenheiro, virou referência em obras de infraestrutura no Império.",
      "Trabalhou em portos, docas e estradas de ferro; o armazém das Docas Dom Pedro II, no Rio, é obra dele. Lutou na Guerra do Paraguai até ser internado com varíola.",
      "Foi um dos grandes articuladores do movimento abolicionista. Defendia que a abolição viesse acompanhada de terra e educação para os libertos, com a distribuição de terras devolutas.",
      "Morreu em 1898, no Funchal, na Ilha da Madeira. Em outubro de 2024, a Lei 15.003 inscreveu seu nome no Livro dos Heróis e Heroínas da Pátria.",
    ],
    fontes: [
      {
        titulo: "Alma Preta: André Rebouças entra para o Livro dos Heróis e Heroínas da Pátria",
        url: "https://almapreta.com.br/sessao/cotidiano/andre-reboucas-primeiro-engenheiro-negro-entra-para-o-livro-dos-herois-e-heroinas-da-patria/",
      },
      {
        titulo: "O Povo / Agência Brasil: Novo herói da pátria, André Rebouças deixou legado antirracista",
        url: "https://www.opovo.com.br/noticias/brasil/2024/10/19/novo-heroi-da-patria-andre-reboucas-deixou-legado-antirracista.html",
      },
      {
        titulo: "Confea: André Rebouças, negritude e visão de mundo na história da Engenharia",
        url: "https://www.confea.org.br/node/231279",
      },
    ],
    publicadoEm: "2026-12-19",
  },
  {
    slug: "oswaldo-cruz",
    nome: "Oswaldo Cruz",
    pilar: "Construtores",
    epoca: "Rio de Janeiro, 1903–1917",
    gancho:
      "Liderou o combate à febre amarela, à peste e à varíola no Rio de Janeiro, e virou alvo da Revolta da Vacina em 1904.",
    historia: [
      "Oswaldo Gonçalves Cruz nasceu em 1872, em São Luiz do Paraitinga (SP). Foi o primeiro brasileiro a estudar no Instituto Pasteur, em Paris.",
      "Em 1903, nomeado diretor-geral de Saúde Pública pelo presidente Rodrigues Alves, enfrentou ao mesmo tempo três epidemias na capital: febre amarela, peste bubônica e varíola. Atacou os focos do mosquito transmissor da febre amarela e organizou a caça aos ratos que espalhavam a peste.",
      "A vacinação obrigatória contra a varíola provocou a Revolta da Vacina, em novembro de 1904, e a obrigatoriedade foi suspensa. Mesmo assim, a febre amarela foi considerada controlada no Rio em 1907.",
      "O instituto que ele dirigiu deu origem à Fundação Oswaldo Cruz, a Fiocruz. Ele morreu em 1917.",
    ],
    fontes: [
      {
        titulo: "Agência Brasil: Jovem sanitarista Oswaldo Cruz enfrentou três epidemias simultâneas",
        url: "https://agenciabrasil.ebc.com.br/saude/noticia/2022-08/jovem-sanitarista-oswaldo-cruz-enfrentou-tres-epidemias-simultaneas",
      },
      {
        titulo: "Revista Pesquisa Fapesp: Fiocruz 120 anos, desafios contínuos",
        url: "https://revistapesquisa.fapesp.br/desafios-continuos/",
      },
    ],
    publicadoEm: "2026-12-19",
  },
  {
    slug: "ana-neri",
    nome: "Ana Néri",
    pilar: "Cotidiano",
    epoca: "Guerra do Paraguai, 1865–1870",
    gancho:
      "Viúva, ofereceu-se como enfermeira voluntária quando os filhos partiram para a guerra. Primeira mulher no Livro dos Heróis e Heroínas da Pátria.",
    historia: [
      "Ana Justina Ferreira Néri nasceu em 1814, em Cachoeira, na Bahia. Quando os filhos foram convocados para a Guerra do Paraguai, em 1865, ela se ofereceu como voluntária para acompanhá-los.",
      "Cuidou de feridos nos hospitais de campanha e acabou contratada pelo presidente da província como enfermeira das tropas. É considerada a pioneira da enfermagem no Brasil, e a primeira escola oficial de enfermagem do país leva o nome dela.",
      "Morreu em 1880. Em 2009, a Lei 12.105 inscreveu seu nome no Livro dos Heróis da Pátria: foi a primeira mulher a receber essa honra.",
    ],
    fontes: [
      {
        titulo: "Agência Senado: Conheça os heróis e as heroínas da pátria",
        url: "https://www12.senado.leg.br/noticias/infomaterias/2023/03/conheca-os-herois-e-as-heroinas-da-patria",
      },
      {
        titulo: "Planalto: Lei nº 12.105, de 2 de dezembro de 2009",
        url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12105.htm",
      },
      {
        titulo: "Câmara dos Deputados: Mulheres pioneiras",
        url: "https://www2.camara.leg.br/a-camara/visiteacamara/cultura-na-camara/arquivos/mulheres-pioneiras-elas-fizeram-historia",
      },
    ],
    publicadoEm: "2026-12-19",
  },
  {
    slug: "aracy-de-carvalho",
    nome: "Aracy de Carvalho",
    pilar: "Pelo mundo",
    epoca: "Hamburgo, 1938–1942",
    gancho:
      "Na seção de vistos do consulado brasileiro na Alemanha nazista, ajudou judeus perseguidos a fugir para o Brasil. Justa entre as Nações.",
    historia: [
      "Aracy Moebius de Carvalho nasceu em 1908, em Rio Negro, no Paraná. Em 1938 cuidava da seção de vistos do consulado do Brasil em Hamburgo, na Alemanha.",
      "Enquanto o governo brasileiro restringia a entrada de judeus, ela ajudou perseguidos pelo nazismo a conseguir vistos para o Brasil. No consulado conheceu o escritor João Guimarães Rosa, com quem se casou; os dois trabalharam lá até o rompimento de relações entre Brasil e Alemanha, em 1942.",
      "Em 1982, o Yad Vashem, memorial do Holocausto em Israel, reconheceu Aracy como Justa entre as Nações. Ela morreu em São Paulo, em 2011, aos 102 anos.",
    ],
    fontes: [
      {
        titulo: "Yad Vashem: Aracy Carvalho de Guimarães Rosa",
        url: "https://www.yadvashem.org/righteous/stories/carvalho.html",
      },
      {
        titulo: "Revista Pesquisa Fapesp: A guerra dos Rosas",
        url: "https://revistapesquisa.fapesp.br/a-guerra-dos-rosas/",
      },
    ],
    publicadoEm: "2026-12-19",
  },
  {
    slug: "vital-brazil",
    nome: "Vital Brazil",
    pilar: "Construtores",
    epoca: "São Paulo, 1901–1919",
    gancho:
      "Desenvolveu os soros brasileiros contra picada de cobra, descobriu que cada um age contra um tipo de serpente e foi o primeiro diretor do Instituto Butantan.",
    historia: [
      "Vital Brazil Mineiro da Campanha nasceu em 1865, em Campanha (MG). Como médico em Botucatu (SP), começou em 1896 a estudar os acidentes com cobras, que matavam milhares de pessoas no interior.",
      "Em 1901 tornou-se o primeiro diretor do instituto soroterápico criado na Fazenda Butantan, hoje Instituto Butantan. Lá mostrou que a ação dos soros antiofídicos é específica: cada soro neutraliza o veneno de um tipo de serpente, como cascavel ou jararaca.",
      "Para ter veneno, precisava de cobras. Montou uma troca com agricultores de todo o estado: quem mandava serpentes ao Butantan recebia soro e seringas.",
      "Em 1919 mudou-se para Niterói, onde fundou o instituto que hoje leva seu nome. Morreu em 1950.",
    ],
    fontes: [
      {
        titulo: "Revista Pesquisa Fapesp: Veneno contra veneno",
        url: "https://revistapesquisa.fapesp.br/veneno-contra-veneno/",
      },
      {
        titulo: "PLOS NTD: The Butantan Institute, history and future perspectives",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4080994/",
      },
      {
        titulo: "Fiocruz / Casa de Oswaldo Cruz: Vital Brazil",
        url: "https://oswaldocruz.fiocruz.br/index.php/en/holdings/correspondence/scientific-correspondence/vital-brazil",
      },
    ],
    publicadoEm: "2026-12-19",
  },
];

export const getHeroi = (slug: string) => herois.find((h) => h.slug === slug);

export const SITE_URL = "https://www.heroisdobrasil.com.br";
export const INSTAGRAM = "https://www.instagram.com/heroisdobrasil.com.br/";
export const INSTAGRAM_DM = "https://ig.me/m/heroisdobrasil.com.br";
