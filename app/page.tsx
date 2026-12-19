import Link from "next/link";
import { noAr, heroiDaSemana, PILARES, rotaPilar, SITE_URL, type Pilar } from "@/lib/herois";
import { proximaSerie, dataSerie, heroisDaSerie } from "@/lib/series";
import { Placa } from "@/components/Placa";
import { Explorar } from "@/components/Explorar";
import { Newsletter } from "@/components/Newsletter";

// Recalcula uma vez por dia para trocar o herói da semana e a próxima série.
export const revalidate = 3600;

const ld = { "@context": "https://schema.org", "@type": "WebSite", name: "Heróis do Brasil", url: SITE_URL, inLanguage: "pt-BR", publisher: { "@type": "Organization", name: "Heróis do Brasil", url: SITE_URL, logo: `${SITE_URL}/marca/simbolo.png` } };

export default function Home() {
  const semana = heroiDaSemana();
  const herois = noAr();
  const serie = proximaSerie();
  const itens = herois.map(({ slug, nome, pilar, tipos, uf, seculo, gancho, epoca, numero, retrato, ficha }) => ({ slug, nome, pilar, tipos, uf, seculo, gancho, epoca, numero, retrato, ficha }));
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold leading-[1.05]">Todo país tem heróis.</h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">
            O Brasil tem muitos — só não sabe o nome deles. A professora que enfrentou o fogo. O engenheiro que construiu
            portos. A cientista que decifrou um vírus em 48 horas.
          </p>
          <p className="mt-5 max-w-xl text-lg text-white/75">
            Toda semana, um nome que deveria estar na boca de todo brasileiro. Cada história é checada em pelo menos duas
            fontes, e as fontes ficam à vista.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`/herois/${semana.slug}`} className="rounded-full bg-ouro px-6 py-3 font-bold text-mataEscura hover:brightness-110">
              Ler o herói da semana
            </Link>
            <a href="#herois" className="rounded-full border border-ouro px-6 py-3 font-bold text-ouro hover:bg-ouro/10">
              Ver os {herois.length} heróis
            </a>
          </div>
        </div>
        <a href={`/herois/${semana.slug}`} className="block focus-visible:outline-offset-8" aria-label={`Herói da semana: ${semana.nome}`}>
          <Placa heroi={semana} selo="Herói da semana" prioridade />
        </a>
      </section>

      <section aria-labelledby="receba" className="border-y border-white/10 bg-mataEscura">
        <div className="mx-auto max-w-6xl px-6 py-10 grid gap-x-10 gap-y-2 md:grid-cols-2 md:items-center">
          <div>
            <h2 id="receba" className="font-serif text-2xl font-bold">
              Receba um herói por semana
            </h2>
            <p className="mt-2 text-white/75">Uma história curta, com as fontes. Dá para sair quando quiser.</p>
          </div>
          <Newsletter id="news-topo" />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-14 grid gap-8 md:grid-cols-3">
          {(Object.keys(PILARES) as Pilar[]).map((p) => (
            <Link key={p} href={rotaPilar(p)} className="group block">
              <h2 className="font-serif text-2xl font-bold text-ouro group-hover:underline">{PILARES[p].titulo}</h2>
              <p className="mt-2 text-white/80">{PILARES[p].texto}</p>
              <p className="mt-2 text-sm font-bold text-white/70">{herois.filter((h) => h.pilar === p).length} heróis</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="herois" className="mx-auto max-w-6xl px-6 py-16 scroll-mt-20">
        <h2 className="font-serif text-3xl md:text-4xl font-bold">Os heróis até aqui</h2>
        <p className="mt-2 text-white/75">Retratos em estilo de gravura, criados com inteligência artificial. Não são fotografias.</p>
        <div className="mt-8">
          <Explorar herois={itens} />
        </div>
      </section>

      <section className="bg-mataEscura">
        <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-ouro">Próxima série · {dataSerie(serie)}</p>
            <h2 className="mt-2 font-serif text-3xl font-bold">{serie.titulo}</h2>
            <p className="mt-2 text-white/80">{serie.texto}</p>
            <p className="mt-3 text-white/80">{heroisDaSerie(serie).map((h) => h.nome).join(" · ")}</p>
            <a href="/series" className="mt-5 inline-block font-bold text-ouro underline">
              Ver o calendário de séries
            </a>
          </div>
          <div>
            <p className="text-sm font-bold text-ouro">Quiz da semana</p>
            <h2 className="mt-2 font-serif text-3xl font-bold">Você conhece esses heróis?</h2>
            <p className="mt-2 text-white/80">Três perguntas rápidas, com o herói da semana. Dá para jogar em um minuto.</p>
            <a href="/quiz" className="mt-5 inline-block rounded-full bg-ouro px-6 py-3 font-bold text-mataEscura hover:brightness-110">
              Jogar o quiz
            </a>
          </div>
        </div>
      </section>

      <section id="indique" className="bg-ouro text-mataEscura scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6 py-14 md:flex md:items-center md:justify-between md:gap-10">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Conhece um herói esquecido?</h2>
            <p className="mt-3 max-w-2xl text-lg">
              Conte quem é, onde aconteceu e onde lemos sobre a história. Você recebe um código para acompanhar a checagem até
              a publicação.
            </p>
          </div>
          <Link href="/indicar" className="mt-6 inline-block shrink-0 rounded-full bg-mataEscura px-7 py-4 font-bold text-white hover:brightness-125 md:mt-0">
            Indicar um herói
          </Link>
        </div>
      </section>
    </main>
  );
}
