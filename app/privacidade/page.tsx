import type { Metadata } from "next";
import { EMAIL_CONTATO, INSTAGRAM, RESPONSAVEL } from "@/lib/herois";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Que dados o Heróis do Brasil coleta, para que servem, com quem são compartilhados e como pedir acesso, correção ou exclusão.",
  alternates: { canonical: "/privacidade" },
};

// RASCUNHO: revisar antes de publicar. Descreve o que o código do site faz hoje; se o código mudar, este texto muda junto.
const itens: [string, string][] = [
  [
    "Quem responde pelos dados",
    `O Heróis do Brasil é um projeto independente${RESPONSAVEL ? `, mantido por ${RESPONSAVEL}` : ""}. Para qualquer pedido sobre seus dados, use o contato no fim desta página.`,
  ],
  [
    "Newsletter",
    "Guardamos apenas o seu e-mail, para enviar a história da semana. A base legal é o seu consentimento, dado ao se inscrever. Você pode sair da lista quando quiser, pelo link de descadastro dos e-mails ou pedindo pelo contato abaixo.",
  ],
  [
    "Indicação de heróis",
    "Recebemos o nome da pessoa indicada, a cidade, o relato, a fonte e, se você quiser informar, o seu e-mail. Usamos esses dados para checar a história e dar retorno a você. O código de acompanhamento guarda só o nome indicado, a cidade e a etapa da checagem.",
  ],
  [
    "Botão “Eu não conhecia”",
    "Somamos as respostas de forma anônima, por herói. A sua resposta fica guardada apenas no seu navegador, para não ser contada duas vezes.",
  ],
  [
    "Medição de audiência",
    "Usamos o Vercel Analytics e o Speed Insights para saber quantas visitas cada página recebe e se o site carrega bem. Segundo a Vercel, essas ferramentas não usam cookies e não identificam quem visita.",
  ],
  [
    "Com quem os dados são compartilhados",
    "Com os serviços que fazem o site funcionar: Vercel (hospedagem e medição), Resend (envio de e-mails) e Upstash (contadores e acompanhamento de indicações). Esses serviços podem processar dados fora do Brasil. Não vendemos nem cedemos dados para publicidade.",
  ],
  [
    "Proteção contra abuso",
    "Para limitar envios repetidos aos formulários, o endereço IP de quem envia é guardado por dez minutos e depois apagado.",
  ],
  [
    "Pessoas retratadas",
    "As histórias usam informações públicas, com as fontes listadas em cada página. Se você é a pessoa citada, ou parente dela, pode pedir correção ou retirada do texto e do retrato.",
  ],
  [
    "Seus direitos",
    "Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus dados e retirar o consentimento a qualquer momento.",
  ],
];

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-serif text-5xl font-extrabold">Privacidade</h1>
      <p className="mt-4 text-lg text-white/80">O site coleta o mínimo necessário. Esta página diz o quê, para quê e como pedir a exclusão.</p>
      <dl className="mt-10 space-y-8">
        {itens.map(([t, d]) => (
          <div key={t}>
            <dt className="font-serif text-2xl font-bold text-ouro">{t}</dt>
            <dd className="mt-2 text-lg text-white/85">{d}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-12 text-white/85">
        Contato:{" "}
        {EMAIL_CONTATO && (
          <>
            <a href={`mailto:${EMAIL_CONTATO}`} className="font-bold text-ouro underline">
              {EMAIL_CONTATO}
            </a>{" "}
            ou{" "}
          </>
        )}
        <a href={INSTAGRAM} className="font-bold text-ouro underline">
          @heroisdobrasil.com.br
        </a>
      </p>
    </main>
  );
}
