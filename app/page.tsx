import { herois, INSTAGRAM, SITE_URL } from "@/lib/herois";
import { Indicacao } from "@/components/Indicacao";

const pilares = [
  { nome: "Cotidiano", texto: "Gente comum que fez o extraordinário: a professora, o bombeiro, a enfermeira." },
  { nome: "Construtores", texto: "Quem ergueu o país: ferrovias, portos, vacinas e institutos." },
  { nome: "Pelo mundo", texto: "Brasileiros que levaram coragem para longe daqui." },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Heróis do Brasil",
  url: SITE_URL,
  inLanguage: "pt-BR",
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="text-ouro text-xs font-bold tracking-[0.25em] uppercase">Manifesto</p>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl font-extrabold leading-[1.05]">Todo país tem heróis.</h1>
        <p className="mt-6 max-w-2xl text-xl md:text-2xl text-white/85">
          O Brasil tem muitos — só não sabe o nome deles. A professora que enfrentou o fogo. O engenheiro
          que construiu portos. O bombeiro que subiu quando todos desciam.
        </p>
        <p className="mt-6 max-w-2xl text-lg text-white/75">
          Aqui, toda semana, um nome que deveria estar na boca de todo brasileiro. Cada história é checada
          em pelo menos duas fontes, e as fontes ficam à vista.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#herois" className="rounded-full bg-ouro px-6 py-3 font-bold text-mataEscura hover:brightness-110">
            Conheça os heróis
          </a>
          <a href="#indique" className="rounded-full border border-ouro px-6 py-3 font-bold text-ouro hover:bg-ouro/10">
            Indique um herói
          </a>
        </div>
      </section>

      <section className="bg-mataEscura">
        <div className="mx-auto max-w-5xl px-6 py-16 grid gap-8 md:grid-cols-3">
          {pilares.map((p) => (
            <div key={p.nome}>
              <h2 className="font-serif text-2xl font-bold text-ouro">{p.nome}</h2>
              <p className="mt-2 text-white/75">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="herois" className="mx-auto max-w-5xl px-6 py-20 scroll-mt-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold">Os heróis até aqui</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {herois.map((h) => (
            <li key={h.slug}>
              <a
                href={`/herois/${h.slug}`}
                className="group block h-full rounded-xl border border-white/15 p-6 transition hover:border-ouro hover:bg-white/5"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ouro">
                  {h.pilar} · {h.epoca}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-bold group-hover:text-ouro">{h.nome}</h3>
                <p className="mt-3 text-white/80">{h.gancho}</p>
                <p className="mt-4 text-sm font-bold text-ouro">Ler a história e as fontes →</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-white/75">
          Também contamos essas histórias no{" "}
          <a href={INSTAGRAM} className="text-ouro hover:underline">
            Instagram
          </a>
          .
        </p>
      </section>

      <section id="indique" className="bg-ouro text-mataEscura scroll-mt-6">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold">Conhece um herói esquecido?</h2>
          <p className="mt-4 max-w-2xl text-lg">
            Conte quem é, onde aconteceu e onde lemos sobre a história. Toda indicação é checada em duas
            fontes antes de virar post.
          </p>
          <Indicacao />
        </div>
      </section>
    </main>
  );
}
