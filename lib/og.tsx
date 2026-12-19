import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Heroi } from "./tipos";
import { PILARES } from "./tipos";

export const ogSize = { width: 1200, height: 630 };

const fonte = (pacote: string, arquivo: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pacote, "files", arquivo));

// Mesmas fontes do site (Playfair Display + Lato), em .woff porque o next/og não lê woff2.
export const fontes = async () => [
  { name: "Playfair", data: await fonte("playfair-display", "playfair-display-latin-800-normal.woff"), weight: 800 as const },
  { name: "Playfair", data: await fonte("playfair-display", "playfair-display-latin-700-normal.woff"), weight: 700 as const },
  { name: "Lato", data: await fonte("lato", "lato-latin-400-normal.woff"), weight: 400 as const },
];

async function retrato(h?: Heroi) {
  if (!h?.retrato) return null;
  const b = await readFile(join(process.cwd(), "public/herois", `${h.slug}.jpg`));
  return `data:image/jpeg;base64,${b.toString("base64")}`;
}

export const encurtar = (t: string, max: number) =>
  t.length <= max ? t : t.slice(0, t.lastIndexOf(" ", max)).replace(/[,.;:]$/, "") + "…";

const OURO = "#e0a526";
const MATA = "#103a2c";
const ESCURA = "#0b2b20";
const PAPEL = "#f4ecd6";

// O logo (fundo transparente, para o verde do site) entra em todos os cartões e placas.
const logo = async () => `data:image/png;base64,${(await readFile(join(process.cwd(), "public/marca/logo.png"))).toString("base64")}`;

function Marca({ src, altura }: { src: string; altura: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} height={altura} width={Math.round((altura * 416) / 176)} alt="" />;
}

/** Cartão de link (1200×630): retrato à esquerda, texto à direita. */
export async function cartao({ selo, titulo, texto, heroi }: { selo: string; titulo: string; texto: string; heroi?: Heroi }) {
  const img = await retrato(heroi);
  const marca = await logo();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: MATA, color: "white", fontFamily: "Lato" }}>
        {img && (
          <div style={{ display: "flex", width: 420, height: "100%", borderRight: `10px solid ${OURO}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} width={420} height={630} style={{ objectFit: "cover" }} alt="" />
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, flex: 1 }}>
          <Marca src={marca} altura={72} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, color: OURO, letterSpacing: 3, textTransform: "uppercase" }}>{selo}</div>
            <div style={{ fontFamily: "Playfair", fontSize: titulo.length > 18 ? 66 : 84, fontWeight: 800, lineHeight: 1.05, marginTop: 14 }}>
              {titulo}
            </div>
            <div style={{ fontSize: 28, marginTop: 20, opacity: 0.88, lineHeight: 1.35 }}>{texto}</div>
          </div>
          <div style={{ display: "flex", height: 10, width: 160, background: OURO }} />
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fontes() }
  );
}

/** A placa em formato de story (1080×1920) ou post (1080×1080), para baixar e publicar. */
export async function placaImagem(h: Heroi, formato: "story" | "post") {
  const img = await retrato(h);
  const marca = await logo();
  const story = formato === "story";
  const W = 1080;
  const H = story ? 1920 : 1080;
  const fotoW = story ? 640 : 380;
  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: MATA, fontFamily: "Lato", padding: story ? 70 : 50 }}>
        <div style={{ display: "flex", color: "white", marginBottom: story ? 50 : 26 }}>
          <Marca src={marca} altura={story ? 150 : 92} />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: story ? "column" : "row",
            alignItems: "center",
            background: PAPEL,
            color: ESCURA,
            border: `16px solid ${OURO}`,
            borderRadius: 10,
            padding: story ? 50 : 36,
            width: "100%",
          }}
        >
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img} width={fotoW} height={Math.round(fotoW * 4 / 3)} style={{ border: `4px solid ${ESCURA}`, borderRadius: 6, flexShrink: 0 }} alt="" />
          ) : (
            <div style={{ display: "flex", flexShrink: 0, width: fotoW, height: Math.round(fotoW * 4 / 3), background: OURO, alignItems: "center", justifyContent: "center", fontFamily: "Playfair", fontSize: 140, fontWeight: 800 }}>
              {h.nome.split(" ").map((p) => p[0]).slice(0, 2).join("")}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", marginTop: story ? 40 : 0, marginLeft: story ? 0 : 36, flex: story ? "none" : 1, alignItems: story ? "center" : "flex-start", textAlign: story ? "center" : "left" }}>
            <div style={{ fontSize: story ? 28 : 22, color: "#7a5a0e", letterSpacing: 3, textTransform: "uppercase" }}>{PILARES[h.pilar].titulo}</div>
            <div style={{ fontFamily: "Playfair", fontSize: story ? 84 : 62, fontWeight: 800, lineHeight: 1.05, marginTop: 12 }}>{h.nome}</div>
            <div style={{ fontFamily: "Playfair", fontWeight: 700, fontSize: story ? 40 : 30, lineHeight: 1.3, marginTop: 22 }}>{`${encurtar(h.ficha.feito, 110)}.`}</div>
            <div style={{ display: "flex", fontSize: story ? 28 : 22, marginTop: 26, color: "#7a5a0e" }}>
              {`${h.epoca} · Herói nº ${h.numero}`}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", color: "white", fontSize: story ? 34 : 26, marginTop: story ? 50 : 26 }}>{`heroisdobrasil.com.br/herois/${h.slug}`}</div>
      </div>
    ),
    { width: W, height: H, fonts: await fontes() }
  );
}
