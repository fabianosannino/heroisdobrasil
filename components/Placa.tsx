import type { Heroi } from "@/lib/herois";
import { PILARES } from "@/lib/herois";
import { Retrato } from "./Retrato";

/**
 * A "placa": assinatura visual do projeto, inspirada nas placas de cerâmica do memorial de Postman's Park.
 * Moldura dourada, retrato, nome, o feito numa frase, lugar e número da série.
 */
export function Placa({ heroi, selo, prioridade = false }: { heroi: Heroi; selo?: string; prioridade?: boolean }) {
  return (
    <article className="placa">
      <div className="placa-retrato">
        <Retrato heroi={heroi} prioridade={prioridade} />
      </div>
      <div className="placa-corpo">
        <p className="placa-selo">{selo ?? PILARES[heroi.pilar].titulo}</p>
        <h3 className="font-serif text-3xl md:text-4xl font-extrabold leading-tight">{heroi.nome}</h3>
        <p className="placa-feito">{heroi.ficha.feito}.</p>
        <p className="placa-rodape">
          <span>{heroi.epoca}</span>
          <span>Herói nº {heroi.numero}</span>
        </p>
      </div>
    </article>
  );
}
