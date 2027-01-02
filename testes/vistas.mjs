// As paisagens: toda cidade, vista de todo lugar, sai inteira, sem texto quebrado nem medida negativa; a cada volta aparece
// outra, até acabarem todas; e o filme “Um dia em…” se monta para os 325 lugares só com fatos da própria cidade.
// Uso: node testes/vistas.mjs [filmes por cidade]
import assert from 'node:assert/strict'; globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const C = await import('../js/cenario.js'), { LUGAR, TODAS } = await import('../js/miragem/imaginario.js'), { chegaResto } = await import('../js/jogos/rastro.js'); await C.chegamMonumentos(); await chegaResto();
const V = await import('../js/vistas.js'), S = await import('../js/segundos.js'), U = await import('../js/miragem/umdia.js'), F = await import('../js/miragem/filmes.js'), Q = +process.argv[2] || 4, conta = { vistas: 0, segundos: 0, filmes: 0, quadros: 0 };
const bom = (s, onde) => { const r = s.match(/NaN|undefined|\[object|\[\d, | (?:width|height|r|rx|ry)="-| d="[^"]*--/); assert(!r, `${onde}: ${r && s.slice(Math.max(0, r.index - 90), r.index + 60)}`); };
for (const id in S.SEGUNDO) { assert(LUGAR[id], `cidade que não existe: ${id}`); const s = S.segundo(id); assert(/^(o|a|os|as) /.test(s.nome), s.nome); bom(s.M('#123456'), id); conta.segundos++; }
for (const c of TODAS) {
  const l = V.todas(c.id); assert(l.length >= (c.id === 'ferraz' ? 2 : 4) && new Set(l).size === l.length);
  for (const q of ['', ...l]) { for (const h of [11, 21]) bom(C.cidade(c, h, 't', q), `${c.id} ${q}`); if (!q) continue; const W = V.monta(c.id, c.fundo, q); assert(W.M || V.VISTAS[q]); const leg = V.legenda(c.id, c.fundo, q); assert(leg.length > 7 && leg.length < 70 && !/undefined/.test(leg), leg); conta.vistas++; }
  // a ordem: nada se repete antes de acabar, e a mesma visita mostra sempre a mesma coisa
  for (const eu of ['a', 'b7', 'xyz']) { const n = l.length + 1, v = Array.from({ length: n * 2 }, (_, i) => V.daVez(c.id, i, eu)); assert.equal(new Set(v.slice(0, n)).size, n, c.id); assert.deepEqual(v.slice(0, n), v.slice(n)); assert(v.slice(0, 3).includes(''), 'o cartão-postal de sempre aparece logo'); for (let i = 0; i < 9; i++) { const o = V.daVez(c.id, i, eu, { livre: true }); assert(['', 'outro', ...V.LIVRES].includes(o)); } }
  for (let s = 0; s < Q; s++) { const f = U.filme(`${c.id}.${s}`); assert(f.l.length >= 4 && f.l.length <= 6, c.id); assert(f.l.every((k, i) => !i || k.h > f.l[i - 1].h), 'o dia anda para a frente'); for (const k of f.l) { assert(k.txt.length < 260 && /[.!?”]$/.test(k.txt) && !/\.\.|undefined/.test(k.txt), k.txt); conta.quadros++; } conta.filmes++; for (let q = 0; q < f.l.length; q += 2) bom(F.tela({ filme: { tipo: 'dia', x: `${c.id}.${s}`, q } }, {}), `filme ${c.id} ${q}`); }
}
{ const a = new Set(), b = new Set(); for (const c of TODAS) { a.add(V.daVez(c.id, 1, 'ana')); if (V.daVez(c.id, 1, 'ana') !== V.daVez(c.id, 1, 'leo')) b.add(c.id); } assert(b.size > TODAS.length * 0.4, 'duas pessoas veem a mesma ordem'); conta.diferentes = `${b.size} de ${TODAS.length}`; }
console.log('vistas ok', JSON.stringify(conta));
