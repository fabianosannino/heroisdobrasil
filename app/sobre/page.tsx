import type { Metadata } from "next";
import { INSTAGRAM } from "@/lib/herois";

export const metadata: Metadata = {
  title: "Sobre e critérios",
  description: "Quem faz o Heróis do Brasil, como os heróis são escolhidos, o que conta como fonte e a política de imagens e correções.",
  alternates: { canonical: "/sobre" },
};

const itens: [string, string][] = [
  ["O que é", "Um projeto independente e apartidário que conta, toda semana, a história de um brasileiro ou brasileira que fez algo extraordinário e é pouco lembrado."],
  ["Quem entra", "Pessoas reais, vivas ou não, de qualquer origem, região ou posição política, que se destacaram por coragem, por construir algo duradouro ou por levar o nome do país ao mundo. Ninguém entra pela opinião política que tem ou teve."],
  ["O que conta como fonte", "Cada fato precisa aparecer em pelo menos duas fontes independentes: órgãos públicos, universidades, revistas científicas, museus e imprensa profissional. As fontes ficam listadas em cada página."],
  ["Histórias com dois lados", "Quando um feito tem também críticas conhecidas, como a reforma urbana de Pereira Passos ou a política indigenista do tempo de Rondon, o texto conta os dois lados."],
  ["Imagens", "Os retratos são ilustrações em estilo de gravura criadas com inteligência artificial e não são fotografias. Não usamos fotos de pessoas sem licença ou autorização."],
  ["Correções e retirada", "Achou um erro, ou é parente de alguém citado e quer pedir uma mudança? Escreva pelo Instagram. Corrigimos e registramos a data da correção."],
];

export default function Sobre() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-serif text-5xl font-extrabold">Sobre e critérios</h1>
      <dl className="mt-10 space-y-8">
        {itens.map(([t, d]) => (
          <div key={t}>
            <dt className="font-serif text-2xl font-bold text-ouro">{t}</dt>
            <dd className="mt-2 text-lg text-white/85">{d}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-12 text-white/80">
        Contato:{" "}
        <a href={INSTAGRAM} className="font-bold text-ouro underline">
          @heroisdobrasil.com.br
        </a>
      </p>
    </main>
  );
}
