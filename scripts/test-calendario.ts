// Testes do calendário das redes e dos textos. Rodar: npx tsx scripts/test-calendario.ts
import assert from "node:assert/strict";
import { acervo, escala, heroiDaSemana, noAr, semanaDe, publicado } from "../lib/herois";
import { montarPost, pautaDoDia, proximasSemanas } from "../lib/social";
import { escaparLinkedin, tokenDoFacebook } from "../lib/redes";

const d = (iso: string) => new Date(iso);

// Semana 0 começa na terça 22/12/2026, 12h de Brasília.
assert.equal(semanaDe(d("2026-12-20T12:00:00-03:00")), 0);
assert.equal(semanaDe(d("2026-12-29T11:59:00-03:00")), 0);
assert.equal(semanaDe(d("2026-12-29T12:05:00-03:00")), 1);
assert.equal(heroiDaSemana(d("2026-12-22T12:05:00-03:00")).numero, 1);
assert.equal(heroiDaSemana(d("2026-12-29T12:05:00-03:00")).numero, 2);

// Terça publica, segunda manda a prévia da semana seguinte, outros dias nada novo.
const terca = pautaDoDia(d("2026-12-29T12:05:00-03:00"));
assert.equal(terca.tipo, "publicar");
assert.ok("chave" in terca && terca.chave === "semana:1" && terca.heroi.numero === 2);
const segunda = pautaDoDia(d("2026-12-28T12:05:00-03:00"));
assert.ok(segunda.tipo === "previa" && segunda.heroi.numero === 2);
assert.equal(pautaDoDia(d("2026-12-30T12:05:00-03:00")).tipo, "nada");

// Herói novo: fica fora do ar até a data e passa à frente do acervo na terça seguinte.
const base = acervo[0];
acervo.push({ ...base, slug: "teste-novo", nome: "Teste Novo", numero: 999, publicadoEm: "2027-01-03" });
assert.equal(publicado(acervo.at(-1)!, d("2027-01-02T12:00:00-03:00")), false);
assert.ok(!noAr(d("2027-01-02T12:00:00-03:00")).some((h) => h.slug === "teste-novo"));
assert.ok(noAr(d("2027-01-03T08:00:00-03:00")).some((h) => h.slug === "teste-novo"));
const fila = escala(4).map((h) => h.numero);
assert.deepEqual(fila, [1, 2, 999, 3, 4], `fila: ${fila}`);
acervo.pop();

// Quando todos saíram, a fila recomeça.
const total = acervo.length;
assert.equal(escala(total).at(-1)!.numero, 1);

// Textos.
const p = montarPost(acervo.find((h) => h.slug === "zilda-arns")!);
assert.ok(p.legendaInstagram.length <= 2200);
assert.ok(p.legendaInstagram.includes("link na bio"));
assert.ok(!p.textoLinkedin.includes("http"), "link fica no comentário, não no post");
assert.ok(p.comentarioLinkedin.includes("https://www.heroisdobrasil.com.br/herois/zilda-arns"));
assert.ok(p.imagemPost.endsWith("/social/zilda-arns/post.jpg"));
const heley = montarPost(acervo[0]);
assert.ok(heley.legendaInstagram.includes("⚠️"), "aviso de conteúdo na legenda");

assert.equal(escaparLinkedin("Oi (a) #HeróisDoBrasil"), "Oi \\(a\\) {hashtag|\\#|HeróisDoBrasil}");
assert.equal(proximasSemanas(3, d("2026-12-20T12:00:00-03:00"))[0].data, "2026-12-22");

console.log("ok: calendário e textos");

// Tipo do token do Instagram decide o endereço da API.
{
  assert.equal(tokenDoFacebook("EAAabc123"), true);
  assert.equal(tokenDoFacebook("  EAAabc123\n"), true);
  assert.equal(tokenDoFacebook("IGAAabc123"), false);
  console.log("ok: tipo do token do Instagram");
}
