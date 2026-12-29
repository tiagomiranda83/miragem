// Perguntas, foto e frente a frente: quem fala a verdade acerta, quem mente erra, e nada escapa pela tela
import assert from 'node:assert/strict'; import R, { GANGUE } from '../js/jogos/rastro.js'; import { CAPITULOS } from '../js/miragem/campanha.js'; import { ESCALA, INICIO, conversa, dorme, parecido } from '../js/miragem/caso.js'; import { LUGAR } from '../js/miragem/imaginario.js';
const op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' }, Q = +process.argv[2] || 60, conta = { onde: 0, como: 0, foto: 0, frente: 0, confessou: 0, velho: 0 };
const nega = (f, re) => assert.throws(f, (x) => re.test(x.message), String(re)), novo = (cap) => { const e = R.criar(['A'], op); R.jogar(e, 'A', { cap }); return e; };
for (let q = 0; q < Q; q++) for (let cap = 0; cap < CAPITULOS.length; cap++) {
  const e = novo(cap), c = e.caso, T = e.times.todos, v0 = R.visao(e, 'A'); if (c.obj === 'reunir' || c.reg.comando) { assert(!v0.perg && !v0.foto && !v0.frente); continue; }
  assert(v0.perg); assert.equal(v0.foto, CAPITULOS[cap].temp > 0 && c.obj !== 'autenticar'); assert.equal(v0.frente, CAPITULOS[cap].temp > 1 && !!(c.reg.mentira || c.reg.blefe || c.reg.avesso));
  const G = c.gente[T.cid], fichas = c.obj === 'prender' ? GANGUE : c.cat, s = fichas[c.culpado], certo = (n) => (s[n.a] === n.v) !== !!n.nega || (c.reg.peruca && n.a === 'cabelo'), at = c.obj === 'prender' ? c.at : Object.keys(ESCALA);
  [0, 1, 2].forEach((i) => {
    const primeira = (q + i) % 2 ? 'como' : 'onde', outra = primeira === 'como' ? 'onde' : 'como'; let t = T.t; R.jogar(e, 'A', { inv: i, q: primeira }); if (T.fim) return; const n = T.notas.findLast((x) => x.k === c.lug[T.cid][i]); if (!c.reg.caca || i < 2) assert.equal(T.t, dorme(t + conversa(T.cid)));
    if (G[i].omite) { assert(n.cala && !n.a && !n.dest && !n.cif && !n.dois && n.q === primeira && !G[i].mente); t = T.t; R.jogar(e, 'A', { inv: i, q: primeira }); assert(!n.cala && T.t === dorme(t + 1)); conta.insistiu = (conta.insistiu || 0) + 1; }
    assert.equal(!!n.a, primeira === 'como'); assert.equal(!!(n.dest || n.cif || n.dois), primeira === 'onde'); assert.equal(n.q, outra); conta[primeira]++;
    nega(() => R.jogar(e, 'A', { inv: i, q: primeira }), /já contou tudo/); t = T.t; R.jogar(e, 'A', { inv: i, q: outra }); if (T.fim) return; assert.equal(T.t, dorme(t + 1)); assert(n.a && (n.dest || n.cif || n.dois) && !n.q); assert.equal(!!certo(n), !G[i].mente, 'traço de quem fala a verdade');
    if (c.foto) { const lista = c.obj === 'prender' ? c.elenco : fichas.map((_, k) => k), alvo = lista[(q + i) % lista.length]; R.jogar(e, 'A', { inv: i, foto: alvo }); assert.equal(n.foto[1], parecido(at, fichas[alvo], s) !== !!G[i].mente); conta.foto++; if (!T.fim) nega(() => R.jogar(e, 'A', { inv: i, foto: alvo }), /já olhou/); } else nega(() => R.jogar(e, 'A', { inv: i, foto: c.elenco?.[0] ?? 0 }), /não viu ninguém/);
  });
  if (T.fim) continue;
  if (c.frente) { nega(() => R.jogar(e, 'A', { frente: [0, 0] }), /Escolha duas/); const par = [[0, 1], [1, 2], [0, 2]][q % 3], mentiu = par.filter((i) => G[i].mente), t = T.t; R.jogar(e, 'A', { frente: par }); const n = T.notas.at(-1); conta.frente++; assert.deepEqual(n.cala, mentiu.map((i) => c.lug[T.cid][i])); assert.equal(T.t, mentiu.length ? t : dorme(t + 1)); if (mentiu.length) { conta.confessou++; assert(n.a ? s[n.a] === n.v : n.dest); } if (!T.fim) { nega(() => R.jogar(e, 'A', { frente: par }), /uma vez por caso/); assert(!R.visao(e, 'A').frente); } } else nega(() => R.jogar(e, 'A', { frente: [0, 1] }), /uma vez por caso/);
  const txt = JSON.stringify(R.visao(e, 'A')); assert(!/"mente"/.test(txt));
}
// cidade errada: ninguém tem o que contar, e não sobra segunda pergunta
for (let q = 0; q < Q; q++) { const e = novo(1), c = e.caso, T = e.times.todos, d = R.visao(e, 'A').voos.findIndex(([x]) => !c.rota.includes(x)); R.jogar(e, 'A', { voa: d }); R.jogar(e, 'A', { inv: 0, q: 'como' }); assert(T.notas.at(-1).nada && !T.notas.at(-1).q); nega(() => R.jogar(e, 'A', { inv: 0, q: 'onde' }), /já contou tudo/); }
// um caso guardado antes desta novidade continua valendo: conversa única, com tudo junto
for (let q = 0; q < Q; q++) { const e = novo(2), c = e.caso; delete c.perg; delete c.todos; delete c.foto; delete c.frente; const G = c.gente[e.times.todos.cid]; G.forEach((w, i) => { if (i) delete w.p; }); R.jogar(e, 'A', { inv: 0 }); const n = e.times.todos.notas[0]; assert((n.dest || n.cif) && !n.q && !!n.a === !!G[0].p); nega(() => R.jogar(e, 'A', { inv: 0 }), /já conversou/); conta.velho++; }
console.log('perguntas ok:', JSON.stringify(conta)); void INICIO; void LUGAR;
