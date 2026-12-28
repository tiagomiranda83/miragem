// Confere os estilos da trilha: instrumentos e percussões existem, padrões têm o tamanho do compasso, notas cabem na escala.
import { ESTILOS, INST, PERC, escreve } from '../js/trilha.js'; import { dados } from '../js/miragem/caso.js'; import { TODAS } from '../js/miragem/imaginario.js';
let ruim = 0; const diz = (...x) => { ruim++; console.log('ERRO', ...x); };
for (const x of TODAS) if (!ESTILOS[x.id]) diz('sem música:', x.id);
for (const [k, E] of Object.entries(ESTILOS)) {
  for (const m of [...E.m, E.a[0], E.b[0], E.almofada].filter(Boolean)) if (!INST[m]) diz(k, 'instrumento', m);
  for (const [p, s] of Object.entries(E.t)) { if (!PERC[p]) diz(k, 'percussão', p); if (s.length !== E.c) diz(k, p, `${s.length} de ${E.c}`); }
  for (const s of [E.a[1], E.b[1], ...(E.cel || [])]) if (s.length !== E.c) diz(k, s, `${s.length} de ${E.c}`);
  let mn = 99, mx = -99, c = 0; const versoes = new Set(); for (let q = 0; q < 40; q++) { const P = escreve(E, dados(k + q), q % 3); c += P.length; versoes.add(JSON.stringify(P)); for (const b of P) for (const n of b.mel) { if (!(n.d > 0) || n.s >= E.c || !Number.isInteger(n.g)) diz(k, 'nota', JSON.stringify(n)); mn = Math.min(mn, n.g); mx = Math.max(mx, n.g); } }
  if (versoes.size < 38) diz(k, 'repete demais'); console.log(k.padEnd(13), `${(c / 40 * E.c * E.p).toFixed(0)} s por volta`, 'graus', mn, 'a', mx);
}
const t = performance.now(); for (const k in INST) INST[k][0](220); console.log('ms por nota', ((performance.now() - t) / Object.keys(INST).length).toFixed(1)); if (ruim) process.exit(1); console.log('tudo certo');
// afinação: mede o período de cada nota e compara com o esperado, em centésimos de semitom
const cents = (y, f) => { const a = Math.floor(32000 * 0.35), n = Math.min(9000, y.length - a - 2000), P = 32000 / f, k = Math.max(1, Math.floor(1200 / P)); let melhor = -1e9, em = 0; const c = (l) => { let s = 0; for (let i = 0; i < n; i++) s += y[a + i] * y[a + i + l]; return s; }; const l0 = Math.round(P * k), j = Math.ceil(P * 0.3); for (let l = l0 - j; l <= l0 + j; l++) { const v = c(l); if (v > melhor) { melhor = v; em = l; } } const u = c(em - 1), w = c(em + 1), fin = em + (u - w) / (2 * (u - 2 * melhor + w)); return 1200 * Math.log2((P * k) / fin); };
let fora = 0; for (const k in INST) { const e = [110, 220, 440, 660].map((f) => { const y = INST[k][0](f); if (!y.every(Number.isFinite)) { diz(k, 'som quebrado em', f); return 99; } return Math.round(cents(y, f)); }); if (Math.max(...e.map(Math.abs)) > 14) { console.log('afinação', k, e.join(' ')); fora++; } } console.log('instrumentos fora de 14 centésimos:', fora);
if (ruim) process.exit(1);
