// Textos que variam: nada quebrado, nada de "de o" ou "em um", e o formato da conversa nunca se repete
import assert from 'node:assert/strict'; import { TODAS } from '../js/miragem/imaginario.js'; import { LUGARES, TRACOS, tipoDe } from '../js/miragem/caso.js'; import { casa, testemunha } from '../js/miragem/arte.js'; import { formatoDe } from '../js/miragem/conversa.js';
import { DITO, FATO, FRASE, ONDE, cartao, dizTraco, faz, todas } from '../js/miragem/falas.js';
const ruim = /undefined|null|\[object|\bde (o|a|os|as) [a-zà-ú]|\bpor (o|a) |  | \.|\.\.$|,\.$/; let n = 0; const ve = (t, onde) => { n++; assert(typeof t === 'string' && t && !ruim.test(t), `${onde}: ${t}`); };
for (const c of TODAS) {
  for (const [nome, F] of [['FRASE', FRASE], ['ONDE', ONDE], ['FATO', FATO]]) for (const k in F) if (c[k]) { const l = todas(F[k], c); assert.equal(new Set(l).size, l.length, 'frase repetida em ' + k); l.forEach((t) => ve(t, `${nome}.${k} ${c.id}`)); }
  for (const dentro of c.uf ? [true, false] : [false]) { const vistos = new Set(); let antes = ''; for (let v = 0; v < 24; v++) for (const hora of [3, 9, 15, 21]) { const x = cartao(c, v, { hora, tempo: ['sol', 'chuva', 'neve', 'poeira'][v % 4], dentro, roubado: v % 2 ? c.tesouro : '' }); ve(x.txt, `cartão ${c.id}`); if (hora === 9) { if (v < 6) assert(!vistos.has(x.txt), `cartão repetido cedo demais: ${c.id} ${v} ${x.txt}`); assert.notEqual(x.txt, antes); vistos.add(x.txt); antes = x.txt; } } }
}
for (const a in TRACOS) for (const v in TRACOS[a].v) { const l = [0, 1, 2].map((q) => dizTraco(a, v, q)); assert.equal(new Set(l).size, 3); l.forEach((t) => ve(t, a)); }
for (const k in DITO) DITO[k].forEach((t) => ve(t, k));
const F = {}; LUGARES.forEach((l, k) => { for (let q = 0; q < 3; q++) ve(faz(k, q), l[1]); assert(casa(k).length > 200 && testemunha('paris', k).cabelo); assert(l[3] && (tipoDe(k, true) || [20, 21, 29].includes(k)), l[1]); });
for (let c = 0; c < 4000; c++) { const v = { n: 100 + (c % 900), aula: null, notas: [0, 1, 2, 3, 4].map((i) => ({ cid: TODAS[(c + i) % TODAS.length].id, k: (c * 7 + i * 5) % LUGARES.length })) }; let antes = ''; v.notas.forEach((_, i) => { const f = formatoDe(v, i); F[f] = (F[f] || 0) + 1; if (f === antes) throw new Error('formato repetido'); antes = f; }); }
assert.equal(Object.keys(F).length, 8); console.log(n, 'textos conferidos;', LUGARES.length, 'lugares; formatos', JSON.stringify(F));
