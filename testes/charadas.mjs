// Resolve cada charada como uma pessoa faria: só com o que aparece na tela. Confere que há uma resposta só,
// que a resposta não vai junto e que a tela se desenha em qualquer momento. Uso: node testes/charadas.mjs [quantas]
import assert from 'node:assert/strict'; import * as C from '../js/miragem/charadas.js'; import { dados } from '../js/miragem/caso.js'; import { seq } from '../js/util.js';
const perm = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => perm([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
// devolve todas as respostas possíveis
export const TODAS = {
  br: (v) => { let i = v.cor.indexOf(v.alvo); return [v.tr.at(-1).indexOf(i)]; },
  mx: (v) => { const a = new Set(v.corte.flatMap(([c, r, f]) => [c, 5 - c].flatMap((x) => [r, 5 - r].map((y) => `${x}${y}${f}`)))); return seq(4).filter((i) => { const b = v.op[i].split(' '); return b.length === a.size && b.every((x) => a.has(x)); }); },
  us: (v) => [v.op.flatMap(([, w], i) => (w ? [i] : []))].filter((l) => l.length === v.q),
  pt: (v) => { const lin = v.ini.length / v.col, gira = (b, k) => { for (; k; k--) b = ((b << 1) & 15) | (b >> 3); return b; }, r = [], g = []; const vai = (i) => { if (r.length) return; if (i === v.ini.length) { r.push([...g]); return; } const c = i % v.col, l = (i / v.col) | 0; for (let k = 0; k < 4; k++) { const b = gira(v.ini[i], k); if (!!(b & 1) !== (l ? !!(gira(v.ini[i - v.col], g[i - v.col]) & 4) : false) || !!(b & 8) !== (c ? !!(gira(v.ini[i - 1], g[i - 1]) & 2) : false) || (c === v.col - 1 && b & 2) || (l === lin - 1 && b & 4)) continue; g[i] = k; vai(i + 1); } }; vai(0); return r; },
  gb: (v) => perm(seq(v.q)).filter((p) => v.dicas.every(([k, x]) => C.vale(k, p, x, v.q))).map((p) => seq(v.q).map((k) => p.indexOf(k))),
  gr: (v) => seq(v.fala.length).filter((o) => v.fala.filter(([k, a]) => (k === 'tem') === (a === o)).length === v.q),
  eg: (v) => { const m = {}; for (const [p, l] of v.chave) l.forEach((k, i) => { assert(m[k] === undefined || m[k] === p[i]); m[k] = p[i]; }); const sabe = new Set(Object.values(m)); return v.op.flatMap((x, i) => { const n = { ...m }; return x.length === v.alvo.length && [...x].every((y, j) => { const k = v.alvo[j]; if (n[k] === undefined) { if (sabe.has(y)) return false; n[k] = y; } return n[k] === y; }) ? [i] : []; }); },
  za: (v) => perm(v.op).filter((o) => Object.entries(v.cima).every(([k, c]) => { const [a, b] = k.split('.').map(Number); return (o.indexOf(a) > o.indexOf(b) ? a : b) === c; })),
  au: (v) => seq(v.n).filter((c) => C.voaB(v, c).bate),
  in: (v) => [...new Set(perm(v.dados).map((x) => x.join()))].map((x) => x.split(',').map(Number)).filter((x) => C.andaC(v, x).p === v.n),
  jp: (v) => C.resolveN(v.q, v.lin, v.col, 3).map((g) => g.join('')),
  cn: (v) => { const f = seq(9).map((i) => i + 1).filter((x) => !v.ini.includes(x)), R = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; return perm(f).map((p) => { let k = 0; return v.ini.map((x) => x || p[k++]); }).filter((g) => R.every((l) => l.reduce((a, i) => a + g[i], 0) === 15)); },
  ru: (v) => { const p = C.caminhoC(v); return p && p.length - 1 <= v.max ? [p] : []; },
};
export const resolve = (v) => TODAS[v.k](v)[0];
const LIVRE = new Set(['pt', 'ru']); // pode haver mais de um jeito: vale qualquer um que feche a conta
if (process.argv[1]?.endsWith('charadas.mjs')) {
  const Q = +process.argv[2] || 120; let telas = 0;
  for (const k in C.CHARADAS) for (const n of [1, 2, 3]) { const ini = Date.now(); for (let q = 0; q < Q; q++) {
    const d = C.nova(k, dados(`t${q}${k}${n}`), n), v = JSON.parse(JSON.stringify(C.mostra(d))); assert(!('certa' in v), `${k} entrega a resposta`); const l = TODAS[k](v); assert(l.length >= 1, `${k} ${n}: sem resposta`); if (!LIVRE.has(k)) assert.equal(l.length, 1, `${k} ${n}: ${l.length} respostas`); assert(C.certo(d, l[0]), `${k} ${n}: a resposta certa foi recusada`); assert(C.certo(d, C.resposta(d)));
    for (const r of [null, undefined, -1, 99, [], 'x', {}, [0], [0, 0, 0]]) if (JSON.stringify(r) !== JSON.stringify(l[0])) assert(!C.certo(d, r) || LIVRE.has(k), `${k} aceitou ${JSON.stringify(r)}`);
    // toca em tudo, ao acaso, e desenha; o que se consegue mandar tem de ter a forma certa
    const L = {}, R = dados(`x${q}${k}${n}`); for (let t = 0; t < 14; t++) { const h = C.pagina(v, L, { env: (r) => `data-m="${JSON.stringify({ char: r }).replace(/"/g, '&quot;')}"` }); assert(!/undefined|NaN|\[object|null/.test(h.replace(/data-m="[^"]*"/, '')), `${k}: texto quebrado`); telas++; const xs = [...h.matchAll(/data-a="chT" data-x="([^"]*)"/g)].map((m) => m[1]); assert(xs.length); C.acoes.chT({ local: L, redesenhar() {} }, R.um(xs)); }
  } if (process.env.TEMPO) console.log(k, n, Date.now() - ini, 'ms'); }
  for (const k in C.CHARADAS) { assert(C.verdade(k).length > 20); assert(!/ouça|escute|som\b/i.test(JSON.stringify([C.verdade(k), C.nomeCh(k)]))); }
  console.log(`ok: ${Object.keys(C.CHARADAS).length} charadas em três níveis, ${Q} de cada, resolvidas só com a tela; ${telas} telas`);
}
