import { herois, INSTAGRAM, INSTAGRAM_DM } from "@/lib/herois";

const pilares = [
  { nome: "Cotidiano", texto: "Gente comum que fez o extraordinário: a professora, o bombeiro, a enfermeira." },
  { nome: "Construtores", texto: "Quem ergueu o país: ferrovias, portos, vacinas e institutos." },
  { nome: "Pelo mundo", texto: "Brasileiros que levaram coragem para longe daqui." },
];

export default function Home() {
  return (
    <main>
      <header className="mx-auto max-w-5xl px-6 pt-10 flex items-center justify-between">
        <span className="font-serif text-xl font-bold tracking-wide">
          Heróis <span className="text-ouro">do Brasil</span>
        </span>
        <a href={INSTAGRAM} className="text-sm font-bold text-ouro hover:underline">
          @heroisdobrasil.com.br
        </a>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="text-ouro text-xs font-bold tracking-[0.25em] uppercase">Manifesto</p>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl font-extrabold leading-[1.05]">
          Todo país tem heróis.
        </h1>
        <p className="mt-6 max-w-2xl text-xl md:text-2xl text-white/85">
          O Brasil tem muitos — só não sabe o nome deles. A professora que enfrentou o fogo. O engenheiro
          que construiu portos. O bombeiro que subiu quando todos desciam.
        </p>
        <p className="mt-6 max-w-2xl text-lg text-white/70">
          Aqui, toda semana, um nome que deveria estar na boca de todo brasileiro. Cada história é checada
          em pelo menos duas fontes.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={INSTAGRAM}
            className="rounded-full bg-ouro px-6 py-3 font-bold text-mataEscura hover:brightness-110"
          >
            Siga no Instagram
          </a>
          <a
            href={INSTAGRAM_DM}
            className="rounded-full border border-ouro px-6 py-3 font-bold text-ouro hover:bg-ouro/10"
          >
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

      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-serif text-3xl md:text-4xl font-bold">Os heróis até aqui</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {herois.map((h) => (
            <li key={h.nome} className="rounded-xl border border-white/15 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ouro">
                {h.pilar} · {h.epoca}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-bold">{h.nome}</h3>
              <p className="mt-3 text-white/80">{h.gancho}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-white/70">
          A história completa de cada um está no{" "}
          <a href={INSTAGRAM} className="text-ouro hover:underline">
            Instagram
          </a>
          . O acervo com as fontes chega em breve aqui.
        </p>
      </section>

      <section className="bg-ouro text-mataEscura">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold">Conhece um herói esquecido?</h2>
          <p className="mt-4 max-w-2xl text-lg">
            Conte a história pelo Direct do Instagram, com o nome, a cidade e onde lemos sobre ela.
          </p>
          <a
            href={INSTAGRAM_DM}
            className="mt-8 inline-block rounded-full bg-mataEscura px-6 py-3 font-bold text-white hover:brightness-125"
          >
            Indicar pelo Instagram
          </a>
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-6 py-10 text-sm text-white/50">
        <p>Heróis do Brasil · heroisdobrasil.com.br</p>
        <p className="mt-2">
          Os textos contam histórias públicas e checadas. Para pedir correção ou retirada, escreva pelo
          Instagram.
        </p>
      </footer>
    </main>
  );
}
