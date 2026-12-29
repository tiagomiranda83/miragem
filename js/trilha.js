// Trilha sonora composta na hora. Nada é gravação: os instrumentos são sintetizados e um pequeno compositor
// escreve melodia, acompanhamento, baixo e percussão no estilo de cada cidade. O tema da Miragem
// (TEMA, seis notas) volta em todas elas, na escala do lugar. Cada volta da música é escrita de novo.
import { dados } from './miragem/caso.js?v=620dd2ce';
import { seq } from './util.js?v=620dd2ce';

const SR = 32000, TAU = Math.PI * 2, hz = (m) => 440 * 2 ** ((m - 69) / 12);
const ESC = { maior: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], dorico: [0, 2, 3, 5, 7, 9, 10], mixo: [0, 2, 4, 5, 7, 9, 10], frigio: [0, 1, 3, 5, 7, 8, 10], hijaz: [0, 1, 4, 5, 7, 8, 10], bizantino: [0, 1, 4, 5, 7, 8, 11], lidio: [0, 2, 4, 6, 7, 9, 11], penta: [0, 2, 4, 7, 9], pentam: [0, 3, 5, 7, 10], insen: [0, 1, 5, 7, 10], hira: [0, 2, 3, 7, 8], pelog: [0, 1, 3, 7, 8], tons: [0, 2, 4, 6, 8, 10] };
const TEMA = [[4, 3], [5, 1], [4, 2], [1, 2], [2, 4], [0, 4]]; // graus da escala e duração em dezesseis avos de dois compassos

// ---------- instrumentos: cada nota vira um pedaço de som, guardado para reusar ----------
let semente = 1; const al = () => { semente = (Math.imul(semente, 1664525) + 1013904223) | 0; return (semente >>> 0) / 2147483648 - 1; };
function corda(f, { dec = 0.996, bril = 0.5, toque = 0.18, corpo = 0.25, dur = 2.4, zum = 0, sobe = 0 }) { // corda dedilhada (Karplus-Strong)
  const n = Math.floor(SR * dur), y = new Float32Array(n), am = 0.5 + 0.48 * bril, P = SR / f - (1 - am), N = Math.ceil(P), fr = N - P, b = new Float32Array(N + 2); let lp = 0;
  for (let i = 0; i < N; i++) { lp += (al() - lp) * (0.25 + bril * 0.7); b[i] = lp; } const k = Math.floor(N * toque) || 1; for (let i = N - 1; i >= k; i--) b[i] -= b[i - k] * 0.85;
  let i0 = 0, ant = 0, c1 = 0, c2 = 0; const g = dec ** (220 / Math.max(110, f) * 0.6 + 0.4);
  for (let i = 0; i < n; i++) { const a = b[i0], pr = b[(i0 + 1) % N], v = a + (pr - a) * fr; let s = (v * am + ant * (1 - am)) * g; ant = v; b[i0] = s; i0 = (i0 + 1) % N; c1 += (v - c1) * 0.045; c2 += (c1 - c2) * 0.02; y[i] = v + corpo * (c1 - c2) * 6 + (zum ? zum * Math.sin(v * 9) * Math.min(1, Math.abs(v) * 5) * 0.5 : 0); }
  if (sobe) { const z = new Float32Array(n); let q = 0; for (let i = 0; i < n && q < n - 2; i++) { const a = Math.floor(q); z[i] = y[a] + (y[a + 1] - y[a]) * (q - a); q += 1 - sobe * Math.exp(-i / (SR * 0.05)); } return z; } return y;
}
function lamina(f, { m, d, a, dur = 2, bate = 0.3, trem = 0 }) { // marimba, sinos, vibrafone
  const n = Math.floor(SR * dur), y = new Float32Array(n); m.forEach((r, k) => { if (f * r > SR * 0.45) return; const w = TAU * f * r / SR, dk = Math.exp(-1 / (SR * d[k])); let e = a[k]; for (let i = 0; i < n; i++) { y[i] += Math.sin(w * i) * e; e *= dk; } });
  if (bate) { let lp = 0; for (let i = 0; i < SR * 0.012; i++) { lp += (al() - lp) * 0.5; y[i] += lp * bate * (1 - i / (SR * 0.012)); } } if (trem) for (let i = 0; i < n; i++) y[i] *= 1 - trem * 0.5 * (1 + Math.sin(TAU * 5.2 * i / SR)); return y;
}
function sopro(f, { h, atq = 0.05, vib = 0.004, vv = 5.2, ar = 0.05, dur = 3.2, det = 0, desl = 0, brilhoAtq = 0 }) { // tubos, arcos, foles e vozes: soma de harmônicos
  const n = Math.floor(SR * dur), y = new Float32Array(n), T = 2048, tab = new Float32Array(T + 1); for (let i = 0; i <= T; i++) h.forEach((q, k) => { if (f * (k + 1) < SR * 0.42) tab[i] += q * Math.sin(TAU * (k + 1) * i / T + k * 0.7); });
  const vozes = det ? [1 - det, 1, 1 + det] : [1]; let b1 = 0, b2 = 0; const w = 2 * Math.sin(Math.PI * Math.min(f * 2, 5200) / SR);
  vozes.forEach((dv, q) => { let fa = q * 0.31; for (let i = 0; i < n; i++) { const t = i / SR, v = 1 + vib * Math.min(1, Math.max(0, (t - 0.18) * 3)) * Math.sin(TAU * vv * t + q) - desl * Math.exp(-t / 0.05); fa += f * dv * v / SR; fa -= Math.floor(fa); const z = fa * T, a = z | 0; y[i] += (tab[a] + (tab[a + 1] - tab[a]) * (z - a)) / vozes.length; } });
  let lp = 0; for (let i = 0; i < n; i++) { const t = i / SR, e = Math.min(1, t / atq); if (brilhoAtq) { const c = 0.12 + brilhoAtq * e; lp += (y[i] - lp) * Math.min(1, c); y[i] = lp; } if (ar) { b1 += w * b2; b2 += w * (al() - b1 - 0.6 * b2); y[i] += b2 * ar * (0.5 + 1.2 * Math.exp(-t / 0.06)); } y[i] *= e; } return y;
}
const serra = (n, r = 1, k0 = 1) => seq(n).map((k) => 1 / (k + 1) ** r * k0), impar = (n, r) => seq(n).map((k) => (k % 2 ? 0.04 : 1 / (k + 1) ** r));
const voz = (n, fs) => (f) => seq(n).map((k) => fs.reduce((s, [c, l, g]) => s + g * Math.exp(-((((k + 1) * f - c) / l) ** 2)), 0.02) / (k + 1) ** 0.4);
export const INST = {
  violao: [(f) => corda(f, { dec: 0.9965, bril: 0.42, corpo: 0.5 }), 0.62, 0.3], nylon: [(f) => corda(f, { dec: 0.995, bril: 0.3, toque: 0.3, corpo: 0.6 }), 0.7, 0.28], aco: [(f) => corda(f, { dec: 0.9975, bril: 0.75, toque: 0.12, corpo: 0.3 }), 0.5, 0.3], harpa: [(f) => corda(f, { dec: 0.998, bril: 0.5, toque: 0.42, dur: 3 }), 0.6, 0.5],
  koto: [(f) => corda(f, { dec: 0.9955, bril: 0.85, toque: 0.09, corpo: 0.2, sobe: 0.018 }), 0.55, 0.4], oud: [(f) => corda(f, { dec: 0.99, bril: 0.34, toque: 0.16, corpo: 0.8, dur: 1.6 }), 0.75, 0.24], sitar: [(f) => corda(f, { dec: 0.9985, bril: 0.9, toque: 0.07, zum: 0.5, sobe: 0.03, dur: 3 }), 0.4, 0.4], kora: [(f) => corda(f, { dec: 0.9965, bril: 0.6, toque: 0.35, corpo: 0.3 }), 0.58, 0.36], bandolim: [(f) => corda(f, { dec: 0.992, bril: 0.9, toque: 0.1, dur: 1.2 }), 0.5, 0.3], charango: [(f) => corda(f, { dec: 0.99, bril: 0.8, toque: 0.2, dur: 1.1 }), 0.5, 0.32], guzheng: [(f) => corda(f, { dec: 0.9978, bril: 0.7, toque: 0.14, sobe: 0.012, dur: 3 }), 0.5, 0.42],
  baixo: [(f) => corda(f, { dec: 0.993, bril: 0.16, toque: 0.3, corpo: 1, dur: 1.8 }), 1.1, 0.08], grave: [(f) => sopro(f, { h: [1, 0.35, 0.1], atq: 0.02, ar: 0, vib: 0, dur: 2 }), 0.5, 0.05],
  piano: [(f) => lamina(f, { m: seq(9).map((k) => (k + 1) * (1 + 0.0004 * (k + 1) ** 2)), d: seq(9).map((k) => 1.7 / (1 + k * 0.55) * (220 / Math.max(110, f)) ** 0.4), a: [0.6, 0.42, 0.26, 0.16, 0.11, 0.07, 0.045, 0.03, 0.02], dur: 3, bate: 0.12 }), 0.42, 0.3], rhodes: [(f) => lamina(f, { m: [1, 2, 3, 14], d: [1.5, 0.7, 0.4, 0.06], a: [0.8, 0.16, 0.08, 0.1], dur: 2.6, bate: 0, trem: 0.25 }), 0.45, 0.35],
  marimba: [(f) => lamina(f, { m: [1, 3.93, 9.2], d: [0.42, 0.12, 0.04], a: [0.95, 0.22, 0.1], dur: 1.3 }), 0.6, 0.28], kalimba: [(f) => lamina(f, { m: [1, 2.01, 5.4, 8.9], d: [0.9, 0.3, 0.1, 0.05], a: [0.85, 0.12, 0.16, 0.07], dur: 2 }), 0.5, 0.4], vibra: [(f) => lamina(f, { m: [1, 4, 10], d: [2.2, 0.6, 0.12], a: [0.8, 0.14, 0.05], dur: 3.2, trem: 0.4, bate: 0.05 }), 0.42, 0.5], sino: [(f) => lamina(f, { m: [1, 2, 2.76, 5.4, 8.93], d: [2.4, 1.3, 0.8, 0.4, 0.2], a: [0.6, 0.22, 0.26, 0.14, 0.06], dur: 3.4, bate: 0.06 }), 0.34, 0.6], caixinha: [(f) => lamina(f, { m: [1, 3, 6.3], d: [1.2, 0.4, 0.1], a: [0.8, 0.16, 0.12], dur: 2.2, bate: 0.1 }), 0.42, 0.5], ranat: [(f) => lamina(f, { m: [1, 2.76, 5.4], d: [0.3, 0.1, 0.04], a: [0.9, 0.3, 0.16], dur: 0.9, bate: 0.5 }), 0.55, 0.25], gamelao: [(f) => lamina(f, { m: [1, 1.008, 2.72, 4.1], d: [2.2, 2.2, 0.7, 0.3], a: [0.45, 0.45, 0.24, 0.12], dur: 3.2, bate: 0.12 }), 0.42, 0.5],
  flauta: [(f) => sopro(f, { h: [1, 0.28, 0.08, 0.03], atq: 0.06, ar: 0.05, vib: 0.005 }), 0.36, 0.45], quena: [(f) => sopro(f, { h: [1, 0.36, 0.16, 0.05], atq: 0.05, ar: 0.14, vib: 0.008, vv: 5.8, desl: 0.02 }), 0.34, 0.55], bambu: [(f) => sopro(f, { h: [1, 0.2, 0.22, 0.04], atq: 0.09, ar: 0.17, vib: 0.011, vv: 4.4, desl: 0.035 }), 0.36, 0.6], ney: [(f) => sopro(f, { h: [1, 0.5, 0.38, 0.14, 0.08], atq: 0.1, ar: 0.16, vib: 0.007, desl: 0.03 }), 0.28, 0.55], clarinete: [(f) => sopro(f, { h: impar(9, 1.15), atq: 0.04, ar: 0.02, vib: 0.003 }), 0.26, 0.36], duduk: [(f) => sopro(f, { h: [1, 0.7, 0.62, 0.3, 0.24, 0.1], atq: 0.1, ar: 0.03, vib: 0.009, vv: 4.8, desl: 0.025 }), 0.22, 0.5], gaita: [(f) => sopro(f, { h: serra(9, 0.8), atq: 0.04, ar: 0.05, vib: 0.006 }), 0.16, 0.4],
  sanfona: [(f) => sopro(f, { h: serra(12, 0.85), atq: 0.05, ar: 0.012, vib: 0, det: 0.0042, brilhoAtq: 0.4 }), 0.24, 0.28], trompete: [(f) => sopro(f, { h: serra(12, 0.62), atq: 0.05, ar: 0.02, vib: 0.005, brilhoAtq: 0.42 }), 0.17, 0.36], surdina: [(f) => sopro(f, { h: [0.4, 0.7, 1, 0.8, 0.5, 0.35, 0.22, 0.12], atq: 0.04, ar: 0.02, vib: 0.006 }), 0.13, 0.42], violino: [(f) => sopro(f, { h: serra(14, 0.95), atq: 0.09, ar: 0.02, vib: 0.0075, vv: 5.9, brilhoAtq: 0.45 }), 0.19, 0.45], arcos: [(f) => sopro(f, { h: serra(10, 1.25), atq: 0.5, ar: 0.008, vib: 0.003, det: 0.0032, dur: 5, brilhoAtq: 0.24 }), 0.24, 0.6], coro: [(f) => sopro(f, { h: voz(16, [[620, 170, 1], [1100, 220, 0.5], [2600, 400, 0.14]])(f), atq: 0.4, ar: 0.03, vib: 0.006, det: 0.004, dur: 5 }), 0.24, 0.65], didge: [(f) => sopro(f, { h: voz(18, [[f, 60, 1], [480, 150, 0.5], [1250, 260, 0.3]])(f), atq: 0.12, ar: 0.05, vib: 0.02, vv: 2.6, dur: 5 }), 0.4, 0.2],
};
const bum = (f0, f1, q, d, r = 0, cor = 0.3) => () => { const n = Math.floor(SR * Math.min(2, d * 6)), y = new Float32Array(n); let fa = 0, lp = 0; for (let i = 0; i < n; i++) { const t = i / SR; fa += (f1 + (f0 - f1) * Math.exp(-t / q)) / SR; lp += (al() - lp) * cor; y[i] = Math.sin(TAU * fa) * Math.exp(-t / d) + r * lp * Math.exp(-t / 0.012); } return y; };
const chiado = (d, baixo, alto, tq = 0.001) => () => { const n = Math.floor(SR * d * 6), y = new Float32Array(n); let a = 0, b = 0; for (let i = 0; i < n; i++) { const t = i / SR, r = al(); a += (r - a) * alto; b += (a - b) * baixo; y[i] = (a - b) * Math.exp(-t / d) * Math.min(1, t / tq); } return y; };
const metal = (fs, d) => () => { const n = Math.floor(SR * d * 5), y = new Float32Array(n); for (let i = 0; i < n; i++) { const t = i / SR; for (const f of fs) y[i] += Math.sin(TAU * f * t) / fs.length; y[i] *= Math.exp(-t / d) * Math.min(1, t * 900); } return y; };
export const PERC = { // [som, volume, lado, eco]
  bumbo: [bum(120, 48, 0.03, 0.14, 0.1), 0.85, 0, 0.06], surdo: [bum(95, 62, 0.04, 0.26, 0.12), 0.7, -0.1, 0.12], tambor: [bum(180, 88, 0.03, 0.2, 0.3), 0.6, 0.15, 0.2], taiko: [bum(130, 58, 0.05, 0.42, 0.4, 0.2), 0.75, 0, 0.4], conga: [bum(320, 205, 0.015, 0.13, 0.2), 0.42, 0.3, 0.16], tumba: [bum(230, 142, 0.02, 0.17, 0.18), 0.46, 0.2, 0.16], tum: [bum(190, 96, 0.02, 0.2, 0.16), 0.6, 0, 0.18], teque: [chiado(0.035, 0.3, 0.9), 0.5, 0.15, 0.2], tabla: [bum(380, 330, 0.01, 0.2, 0.35, 0.8), 0.36, 0.18, 0.2], dagga: [bum(70, 118, 0.09, 0.26, 0.15), 0.6, -0.12, 0.14],
  caixa: [chiado(0.07, 0.12, 0.7), 0.3, 0.08, 0.2], vassoura: [chiado(0.09, 0.35, 0.8, 0.03), 0.26, 0.12, 0.18], chocalho: [chiado(0.032, 0.6, 0.98, 0.012), 0.26, 0.35, 0.08], ganza: [chiado(0.02, 0.7, 1, 0.006), 0.24, -0.35, 0.06], prato: [chiado(0.22, 0.75, 1, 0.002), 0.14, 0.4, 0.16], palma: [chiado(0.045, 0.14, 0.5), 0.55, -0.2, 0.35], pandeiro: [chiado(0.06, 0.62, 1), 0.28, 0.25, 0.14], clave: [metal([2480, 2510], 0.022), 0.34, -0.3, 0.3], bloco: [metal([1180, 1790], 0.028), 0.34, 0.3, 0.26], agogoA: [metal([1140, 1720, 2810], 0.12), 0.18, -0.3, 0.26], agogoG: [metal([760, 1160, 1900], 0.14), 0.2, -0.3, 0.26], triangulo: [metal([4100, 5630, 7200], 0.24), 0.1, 0.42, 0.3], tinguio: [metal([3300, 4900], 0.6), 0.1, -0.4, 0.5], relogio: [metal([2900, 4300], 0.012), 0.2, 0.2, 0.24],
};

// ---------- o estilo de cada lugar ----------
// esc: escala; ton: tônica; p: segundos por passo; c: passos por compasso; h: graus dos acordes; m: quem canta;
// a: acompanhamento (c acorde, a dedilhado, b baixo do acorde); b: baixo (1 fundamental, 3, 5, 8 oitava); t: percussão
const S = (esc, ton, p, c, h, m, a, b, t, x = {}) => ({ esc: ESC[esc], ton, p, c, h, m: m.split(' '), a, b, t, ...x });
export const ESTILOS = {
  salvador: S('mixo', 55, 0.142, 16, [0, 6, 3, 0, 0, 6, 4, 0], 'flauta marimba violao', ['violao', 'c..c.c..c.c..c.c'], ['baixo', '1..1..5.1..1..8.'], { agogoA: 'x...x...x..x....', agogoG: '..x...x...x..x.x', conga: '..xo..xx..xo.xx.', surdo: 'x.......x.......', chocalho: 'xoxoxoxoxoxoxoxo' }),
  rio: S('maior', 50, 0.128, 16, [0, 0, 1, 4, 2, 5, 1, 4], 'flauta nylon vibra', ['nylon', 'c..c..c...c..c..'], ['baixo', '1.....5.5.....1.'], { clave: 'x..x..x...x..x..', ganza: 'xoxoxoxoxoxoxoxo', bumbo: 'o.....o.o.....o.' }, { set: true }),
  manaus: S('dorico', 52, 0.13, 16, [0, 0, 3, 0, 6, 3, 0, 0], 'flauta marimba quena', ['marimba', 'a.aa.a.aa.a.aa.a'], ['baixo', '1...1..5....1.5.'], { tambor: 'x..x..x.x..x..x.', chocalho: 'x.xxx.xxx.xxx.xx', bloco: '....x.......x..x' }),
  buenosaires: S('harm', 50, 0.13, 16, [0, 0, 3, 3, 4, 4, 0, 4], 'sanfona violino piano', ['piano', 'c...c...c...c.c.'], ['baixo', '1.....5.1...5.1.'], { relogio: '....o.......o...' }, { marca: true }),
  cusco: S('pentam', 57, 0.15, 16, [0, 0, 1, 1, 2, 1, 0, 0], 'quena charango harpa', ['charango', 'c.cc.cc.c.cc.cc.'], ['violao', '1...5...1...5...'], { tambor: 'x...o.x.x...o...', chocalho: '..x...x...x...x.' }),
  mexico: S('maior', 55, 0.125, 12, [0, 0, 4, 4, 4, 4, 0, 0], 'trompete violino', ['violao', '....c...c...'], ['baixo', '1...........'], { palma: '........o...' }, { tercas: true }),
  novayork: S('dorico', 48, 0.118, 16, [0, 0, 3, 3, 1, 4, 0, 4], 'surdina piano vibra', ['piano', '..c...c....c....'], ['baixo', '1...3...5...3...'], { prato: 'x...x.x.x...x.x.', vassoura: '....x.......x...', bumbo: 'o.......o.......' }, { sw: 0.28, set: true, anda: true }),
  saofrancisco: S('lidio', 50, 0.2, 16, [0, 0, 1, 1, 5, 5, 1, 4], 'rhodes flauta vibra', ['rhodes', 'c.....a.a...a...'], ['grave', '1.........1.5...'], { bumbo: 'x.........x.....', vassoura: '....x.......x...', ganza: 'o.o.o.o.o.o.o.o.' }, { set: true }),
  toronto: S('maior', 53, 0.135, 16, [0, 4, 5, 3], 'piano violino caixinha', ['aco', 'a.a.a.a.a.a.a.a.'], ['grave', '1.......1.....5.'], { bumbo: 'x.....x.x.......', palma: '....x.......x...', ganza: 'xoxoxoxoxoxoxoxo' }),
  havana: S('harm', 50, 0.115, 16, [0, 0, 3, 4, 0, 0, 4, 0], 'trompete piano violao', ['piano', 'a.aa.aa.a.aa.aa.'], ['baixo', '...1..5....1..5.'], { clave: 'x..x..x...x.x...', conga: 'o.xoo.xxo.xoo.xx', tumba: '......x.......x.', bloco: 'x...x...x...x...', chocalho: 'x.oox.oox.oox.oo' }),
  lisboa: S('harm', 52, 0.19, 16, [0, 0, 4, 4, 3, 0, 4, 0], 'bandolim violino', ['nylon', 'b.a.c.a.b.a.c.a.'], ['baixo', '1.......5.......'], {}, { tremulo: true }),
  barcelona: S('frigio', 52, 0.115, 12, [0, 1, 2, 1, 3, 2, 1, 0], 'nylon violao trompete', ['nylon', 'c.aac.aac.c.'], ['baixo', '1.....5...1.'], { palma: 'x..x..x.x.x.', bumbo: 'x.....x.....', bloco: '..x..x...x.x' }),
  paris: S('menor', 57, 0.145, 12, [0, 0, 3, 3, 4, 4, 0, 0], 'sanfona clarinete piano', ['violao', '....c...c...'], ['baixo', '1...........'], { vassoura: '....o...o...', triangulo: '........o...' }),
  londres: S('dorico', 50, 0.155, 16, [0, 3, 0, 4, 5, 3, 1, 4], 'clarinete vibra violino', ['piano', '..c...c...c...c.'], ['baixo', '1...5...1...3...'], { relogio: 'x...o...x...o...', vassoura: '....x.......x.o.' }, { sw: 0.2, anda: true }),
  amsterda: S('maior', 58, 0.15, 12, [0, 4, 0, 3, 0, 4, 4, 0], 'caixinha flauta sanfona', ['harpa', 'a.a.a.a.a.a.'], ['baixo', '1.....5.....'], { triangulo: 'o...........', bloco: '....o...o...' }),
  roma: S('menor', 57, 0.105, 12, [0, 0, 4, 4, 0, 3, 4, 0], 'bandolim sanfona clarinete', ['violao', 'c..c.cc..c.c'], ['baixo', '1.....5.....'], { pandeiro: 'x.ox.ox.ox.o', tambor: 'x.....o.....' }, { tremulo: true }),
  atenas: S('bizantino', 50, 0.135, 14, [0, 0, 1, 0, 6, 0, 1, 0], 'bandolim clarinete', ['bandolim', 'c.a.c.a.c.a.a.'], ['baixo', '1...5...1..5..'], { tum: 'x.......x.....', teque: '...xx.x...x.xx' }, { tremulo: true, cel: ['x.x.x...x.x.x.', 'x...x.x.x...x.', 'xxx.x...xxx.x.'] }),
  reykjavik: S('lidio', 52, 0.27, 16, [0, 0, 4, 4, 5, 5, 1, 1], 'piano arcos caixinha', ['harpa', 'a...a...a.a.....'], ['arcos', '1...............'], { taiko: 'o...............' }, { larga: true, almofada: 'coro' }),
  istambul: S('hijaz', 50, 0.125, 18, [0, 0, 1, 0, 6, 1, 0, 0], 'clarinete oud ney', ['oud', 'a.a.a.a.a.a.a.aa.a'.slice(0, 18)], ['baixo', '1...5...1...1..5..'], { tum: 'x...x.......x.....', teque: '..x...x.x.xx..x.xx', pandeiro: 'o.o.o.o.o.o.o..o..' }, { cel: ['x...x.x.x...x.x...', 'x.x.x...x.x.x..x..', 'xxx.x...xxx.x.....'] }),
  moscou: S('harm', 50, 0.15, 16, [0, 0, 3, 3, 4, 4, 0, 4], 'violino bandolim coro', ['bandolim', '..c...c...c...c.'], ['baixo', '1...5...1...5...'], { pandeiro: '....x.......x...' }, { acelera: true, tremulo: true }),
  cairo: S('hijaz', 52, 0.13, 16, [0, 0, 0, 1, 0, 0, 6, 0], 'ney oud violino', ['oud', 'b..a.a..b.a.a.a.'], ['baixo', '1..1....1...5...'], { tum: 'x.......x.......', teque: '..x...x...x.xxx.', pandeiro: 'oooooooooooooooo' }),
  marrakech: S('pentam', 45, 0.115, 12, [0, 0, 0, 1, 0, 0, 3, 0], 'oud ney coro', ['oud', 'b.a.ab.a.aa.'], ['baixo', '1..1.51..1.8'], { palma: 'x..x..x..x..', chocalho: 'x.xx.xx.xx.x', tambor: 'x.....x..x..' }),
  nairobi: S('maior', 54, 0.115, 16, [0, 3, 4, 3], 'kalimba violao flauta', ['violao', 'a.aa.a.aa.aa.a.a'], ['baixo', '1..3..5...1.5.3.'], { bumbo: 'x...x...x...x...', prato: '..x...x...x...x.', chocalho: 'xoxoxoxoxoxoxoxo', conga: '...x..x....x..x.' }),
  cabo: S('maior', 53, 0.13, 16, [0, 3, 4, 4], 'marimba trompete flauta', ['marimba', 'c..c..c.a.a.c...'], ['baixo', '1..1..1.5...5.3.'], { bumbo: 'x...x...x...x...', palma: '....x..x....x..x', chocalho: '..x...x...x...x.', bloco: 'x..x...x..x.x...' }),
  luanda: S('mixo', 50, 0.12, 16, [0, 0, 4, 4, 3, 3, 4, 0], 'violao sanfona flauta', ['violao', 'c.a.ac.a.ac.a.a.'], ['baixo', '1..5..1.1..5..3.'], { bumbo: 'x..x..x.x..x..x.', caixa: '....x..x....x..x', ganza: 'xoxoxoxoxoxoxoxo' }),
  dubai: S('hijaz', 48, 0.14, 16, [0, 0, 5, 4, 3, 3, 4, 0], 'ney violino oud', ['harpa', 'a.a.a.a.a.a.a.a.'], ['grave', '1.....1...1...5.'], { bumbo: 'x.....x...x.....', teque: '..x.x..x..x.x.xx', palma: '....x.......x...' }, { almofada: 'arcos' }),
  agra: S('hijaz', 49, 0.14, 14, [0], 'sitar bambu violino', ['sitar', 'b...a..b...a..'], ['grave', '1.............'], { tabla: 'x.xx..x.xx.xx.', dagga: 'x.....x...x...' }, { bordao: true, cel: ['x.x.x.xx..x...', 'x...x.x...xxx.', 'xxx.x...x.x...'] }),
  pequim: S('penta', 55, 0.17, 16, [0, 0, 3, 3, 1, 1, 4, 0], 'guzheng violino bambu', ['guzheng', 'a.a.a.a.a.a.a.a.'], ['harpa', '1.......5.......'], { bloco: 'x.....x.x.......', tinguio: 'o...............' }),
  toquio: S('insen', 50, 0.17, 16, [0, 0, 2, 0, 3, 3, 2, 0], 'bambu koto caixinha', ['koto', 'a..a..a.a..a....'], ['koto', '1.......5.......'], { taiko: 'x.......o..o....', bloco: '......x.......x.' }),
  bangkok: S('penta', 58, 0.115, 16, [0, 0, 1, 0, 3, 3, 1, 0], 'ranat clarinete flauta', ['ranat', 'a.aaa.aaa.aaa.aa'], ['gamelao', '1.......5.......'], { tinguio: '....x...........', tambor: 'x..x....x.x.....', bloco: '..x...x...x...x.' }),
  singapura: S('pelog', 52, 0.13, 16, [0, 0, 2, 2, 3, 3, 1, 0], 'gamelao flauta rhodes', ['gamelao', 'a.a.a.a.a.a.a.a.'], ['grave', '1.......3.......'], { bumbo: 'x.....x...x.....', tinguio: '........x.......', palma: '....x.......x...' }),
  sydney: S('dorico', 50, 0.15, 16, [0, 0, 6, 0, 3, 3, 6, 0], 'aco gaita flauta', ['aco', 'c..a.a.ac..a.a.a'], ['didge', '1...............'], { bloco: 'x...x...x...x...', tambor: 'x.....x.x.......', chocalho: '..x...x...x...x.' }),
  montevideu: S('dorico', 50, 0.13, 16, [0, 0, 3, 0, 6, 6, 3, 0], 'sanfona nylon violino', ['nylon', 'c..c..c...c.c...'], ['baixo', '1.....5.1...5...'], { tambor: 'x..x..x...x.x...', conga: '..x..x.xx.x..x.x', tumba: 'x.....x...x.....', clave: 'x..x..x...x.x...' }),
  santiago: S('mixo', 52, 0.12, 12, [0, 0, 4, 4, 0, 3, 4, 0], 'violao harpa sanfona', ['violao', 'c.cc.cc.c.cc'], ['baixo', '1.....5.....'], { palma: '..x..x..x.x.', pandeiro: 'x.xx.xx.xx.x', bumbo: 'x.....x.....' }),
  lapaz: S('pentam', 55, 0.13, 16, [0, 0, 1, 1, 3, 1, 0, 0], 'quena charango bambu', ['charango', 'c.c.cc.cc.c.cc.c'], ['violao', '1...1...5...5...'], { surdo: 'x...x...x...x...', chocalho: 'x.xxx.xxx.xxx.xx' }),
  cartagena: S('menor', 53, 0.135, 16, [0, 0, 4, 0, 3, 0, 4, 0], 'clarinete sanfona trompete', ['sanfona', '..c...c...c...c.'], ['baixo', '1.....5.1...5...'], { ganza: 'x.xxx.xxx.xxx.xx', tambor: '..x...x...x...x.', bumbo: 'x.......x.......', caixa: '....o..x....o..x' }),
  quito: S('pentam', 52, 0.14, 12, [0, 0, 1, 0, 3, 3, 1, 0], 'quena violao violino', ['violao', 'c..c.cc..c.c'], ['baixo', '1.....5.....'], { tambor: 'x..o..x..o..', chocalho: 'x.xx.xx.xx.x' }),
  assuncao: S('maior', 55, 0.125, 12, [0, 0, 4, 4, 3, 0, 4, 0], 'harpa violino flauta', ['harpa', 'a.aa.aa.aa.a'], ['baixo', '1...5...1...'], { triangulo: 'o.....o.....' }, { tercas: true }),
  caracas: S('maior', 50, 0.115, 12, [0, 0, 3, 3, 4, 4, 0, 4], 'charango harpa clarinete', ['charango', 'c.cc.cc.cc.c'], ['baixo', '1...5...1...'], { chocalho: 'x.xx.xx.xx.x', bloco: 'x.....x.x...' }),
  saopaulo: S('dorico', 48, 0.125, 16, [0, 3, 1, 4, 0, 5, 1, 4], 'rhodes clarinete surdina', ['nylon', 'c.c..c.c..c.c.c.'], ['baixo', '1...5..1.1..5...'], { surdo: '....x.......x...', pandeiro: 'x.ooxoo.x.ooxoo.', ganza: 'xoxoxoxoxoxoxoxo', bloco: 'x.x..x.x.x.x..x.' }, { set: true }),
  brasilia: S('menor', 52, 0.145, 16, [0, 5, 2, 6], 'aco violao gaita', ['aco', 'a.a.a.a.a.a.a.a.'], ['grave', '1.1.1.1.1.1.1.1.'], { bumbo: 'x.....x.x.......', caixa: '....x.......x...', prato: 'x...x...x...x...' }),
  recife: S('maior', 53, 0.098, 16, [0, 0, 4, 4, 5, 1, 4, 0], 'trompete clarinete surdina', ['trompete', '..c...c...c...c.'], ['baixo', '1...5...1...5...'], { surdo: 'x...x...x...x...', caixa: 'xxoxxoxxoxxoxxox', pandeiro: 'x.x.x.x.x.x.x.x.' }, { tercas: true }),
  ouropreto: S('harm', 50, 0.19, 16, [0, 4, 0, 3, 5, 3, 4, 0], 'violino flauta coro', ['harpa', 'b.a.a.a.b.a.a.a.'], ['arcos', '1...............'], { tinguio: 'x...............' }, { almofada: 'arcos' }),
  belem: S('maior', 52, 0.118, 16, [0, 0, 4, 4, 3, 0, 4, 0], 'violao clarinete flauta', ['violao', 'a.aa.a.aa.aa.a.a'], ['baixo', '1..5..1.1..5..3.'], { tambor: 'x..x..x.x..x..x.', chocalho: 'xoxxxoxxxoxxxoxx', triangulo: 'x.x.x.x.x.x.x.x.' }),
  foz: S('lidio', 52, 0.16, 12, [0, 1, 0, 1, 5, 1, 4, 0], 'harpa flauta quena', ['harpa', 'a.a.a.a.a.a.'], ['arcos', '1...........'], { chocalho: 'o..o..o..o..', tambor: 'x.....o.....' }, { almofada: 'coro' }),
  portoalegre: S('menor', 50, 0.14, 12, [0, 0, 4, 4, 3, 3, 4, 0], 'sanfona violao violino', ['violao', 'c.cc.cc.cc.c'], ['baixo', '1.....5.....'], { tambor: 'x.....x..x..', bloco: '..x..x..x..x' }),
  fortaleza: S('mixo', 50, 0.122, 16, [0, 0, 6, 0, 3, 0, 6, 0], 'sanfona bandolim flauta', ['sanfona', '..c...c...c...c.'], ['baixo', '1.....5.1.....5.'], { surdo: 'x..x....x..x....', triangulo: 'x.xxx.xxx.xxx.xx', bloco: '....x..x....x..x' }),
  // países imaginários
  portobruma: S('menor', 48, 0.24, 12, [0, 0, 5, 5, 3, 3, 4, 0], 'sanfona sino flauta', ['harpa', 'a.a.a.a.a.a.'], ['arcos', '1...........'], { tinguio: 'x...........', surdo: 'o.....o.....' }, { larga: true, almofada: 'coro' }),
  ninhoalto: S('tons', 50, 0.125, 14, [0, 1, 3, 2], 'clarinete vibra gaita', ['piano', 'b..c..b..c.c..'], ['baixo', '1.....1.......'], { relogio: 'x.x.x.x.x..x..', bloco: '...x......x...' }, { cel: ['x..x..x.x..x..', 'x.xx..x...x.x.'] }),
  santelmo: S('mixo', 52, 0.14, 12, [0, 6, 3, 0], 'gaita violino caixinha', ['violao', 'c..c.cc..c.c'], ['baixo', '1.....5.....'], { relogio: 'x.....x.....', tambor: 'x..o..x..o..', pandeiro: '..x..x..x..x' }),
  mirapasso: S('bizantino', 46, 0.13, 16, [0, 0, 1, 1, 0, 0, 6, 0], 'duduk oud coro', ['oud', 'b.a...a.b.a.a...'], ['didge', '1...............'], { tambor: 'x...x.x...x.x...', chocalho: 'x.xxx.xxx.xxx.xx' }),
  selene: S('lidio', 54, 0.23, 16, [0, 1, 0, 1, 4, 5, 1, 0], 'vibra coro caixinha', ['sino', 'a...a.....a...a.'], ['arcos', '1...............'], { relogio: 'o.......o.......' }, { larga: true, almofada: 'coro' }),
  altavigia: S('dorico', 52, 0.16, 12, [0, 0, 3, 3, 6, 6, 0, 0], 'violino flauta harpa', ['harpa', 'a.a.a.a.a.a.'], ['arcos', '1...........'], { tambor: 'x.....o.x...', triangulo: 'x...........' }),
  // telas
  casa: S('harm', 48, 0.135, 16, [0, 0, 5, 5, 3, 3, 4, 4], 'surdina vibra violino', ['piano', '..c...c...c..c..'], ['baixo', '1...3...5...6...'], { prato: 'x...x.x.x...x.x.', vassoura: '....x.......x...', relogio: 'o...............' }, { sw: 0.24, anda: true, tema: true, almofada: 'arcos' }),
  quartel: S('dorico', 50, 0.142, 16, [0, 3, 0, 4, 5, 3, 1, 4], 'rhodes clarinete vibra', ['nylon', '..c..c....c..c..'], ['baixo', '1...5...3...5...'], { ganza: 'x.oox.oox.oox.oo', bumbo: 'x.....o.x.......', clave: '......x.....x...' }, { sw: 0.12, set: true, tema: true }),
  abertura: S('harm', 48, 0.15, 16, [0, 0, 5, 4], 'arcos vibra', ['nylon', 'b.a.a.a.b.a.a.a.'], ['grave', '1.......1.......'], { relogio: 'x...o...x...o...', taiko: 'o...............' }, { tema: true, almofada: 'arcos', larga: true }),
  escola: S('maior', 55, 0.145, 16, [0, 3, 4, 0, 5, 1, 4, 0], 'clarinete caixinha flauta', ['marimba', 'b.c.b.c.b.c.b.c.'], ['baixo', '1...5...1...5...'], { bloco: 'x..x..x...x.x...', caixa: '....o.......o...', ganza: 'xoxoxoxoxoxoxoxo' }),
  voo: S('lidio', 50, 0.118, 16, [0, 1, 4, 1], 'violino flauta', ['harpa', 'aaaaaaaaaaaaaaaa'], ['grave', '1...1...1...1...'], { bumbo: 'x...x...x...x...', prato: '..o...o...o...o.' }, { almofada: 'arcos', larga: true }),
  vitoria: S('maior', 55, 0.13, 16, [0, 3, 4, 0], 'trompete violino', ['piano', 'c..c..c.c..c..c.'], ['baixo', '1...5...1...5...'], { bumbo: 'x...x...x...x...', caixa: '....x.......x.xx', prato: 'x.......x.......' }, { tema: true, tercas: true }),
  derrota: S('harm', 45, 0.24, 16, [0, 3, 4, 0], 'clarinete piano', ['piano', 'b...c...a...c...'], ['baixo', '1.......5.......'], { relogio: 'o.......o.......' }, { tema: true, larga: true }),
};
// quanto cada música precisa subir ou descer para soarem todas no mesmo volume (medido)
const GANHO = {montevideu: 1.06, santiago: 1.06, lapaz: 1.12, cartagena: 1.12, quito: 1.26, assuncao: 1.46, caracas: 1.22, saopaulo: 0.94, brasilia: 0.93, recife: 0.89, ouropreto: 2.11, belem: 0.91, foz: 2.0, portoalegre: 1.2, fortaleza: 0.95, salvador: 0.92, rio: 1.11, manaus: 0.91, buenosaires: 1.19, cusco: 1.76, mexico: 2.19, novayork: 1.19, saofrancisco: 1.27, toronto: 1.08, havana: 1.12, lisboa: 2.0, barcelona: 0.92, paris: 2.16, londres: 1.45, amsterda: 1.27, roma: 1.36, atenas: 1.2, reykjavik: 3.02, istambul: 1.1, moscou: 1.48, cairo: 1.19, marrakech: 0.81, nairobi: 0.88, cabo: 0.91, luanda: 0.83, dubai: 1.14, agra: 1.23, pequim: 3.2, toquio: 1.93, bangkok: 1.41, singapura: 1.1, sydney: 1.76, portobruma: 2.92, ninhoalto: 1.48, santelmo: 1.26, mirapasso: 1.46, selene: 2.29, altavigia: 2.14, casa: 1.22, quartel: 1.11, abertura: 1.36, escola: 1.11, voo: 0.9, vitoria: 1.06, derrota: 1.93};
const CEL = { 16: ['x...x...x.x.x...', 'x..x..x...x.x...', '..x.x.x.x...x...', 'x.....x.x...x.x.', 'x.x.x...x..x..x.', '....x.x.x.x.x...', 'x...x.x...x.....', 'x.xxx...x.xxx...'], 12: ['x.....x...x.', 'x...x.x...x.', 'x.x.x.x.....', 'x..x..x.x.x.', 'x.......x.x.', '..x.x.x...x.'], 14: ['x...x...x..x..', 'x.x.x...x.x...'], 18: ['x...x...x...x.....'] };
const LARGA = { 16: ['x.......x...x...', 'x...........x...', 'x.....x.........', '....x...x.......'], 12: ['x.......x...', 'x...x.......', 'x...........'], 14: ['x.......x.....'], 18: ['x.......x.........'] };

// ---------- o compositor ----------
const altura = (E, g) => { const n = E.esc.length; return E.ton + 12 * Math.floor(g / n) + E.esc[((g % n) + n) % n]; };
const acorde = (E, r) => (E.bordao ? [0, 4] : E.set ? [r, r + 2, r + 4, r + 6] : [r, r + 2, r + 4]);
export function escreve(E, R, volta) { // uma volta da música: lista de compassos, cada um com suas notas
  const n = E.esc.length, meia = n === 7 ? 1 : n / 7, H = E.h, L = Math.max(4, Math.min(8, H.length)), quem = R.mistura(E.m), forte = (s) => s % 4 === 0;
  const base = E.larga ? LARGA[E.c] : E.cel || CEL[E.c], centro = n + Math.round(2 * meia);
  const linha = (q, ini, cel, fim) => { // melodia que caminha pela escala e pousa em notas do acorde
    let g = ini; const out = []; q.forEach((r, k) => { const c = cel[k % cel.length], on = [...c].map((x, i) => (x === 'x' ? i : -1)).filter((i) => i >= 0), ac = acorde(E, r).map((x) => ((x % n) + n) % n); const bar = [];
      on.forEach((s, i) => { const passo = R.um([-2, -1, -1, 1, 1, 2, 0]); g += passo + (g > centro + n * 0.6 ? -1 : g < centro - n * 0.55 ? 1 : 0); if (forte(s) || i === on.length - 1) { let m = 0; while (m < 4 && !ac.includes(((g % n) + n) % n)) { g += passo >= 0 ? 1 : -1; m++; } } if (fim && k === q.length - 1 && i === on.length - 1) g = centro - Math.round(2 * meia); while (g > centro + n) g -= n; while (g < centro - n) g += n; const prox = on[i + 1] ?? E.c; bar.push({ s, d: prox - s, g, v: forte(s) ? 1 : 0.8 }); }); out.push(bar); }); return out; };
  const c2 = [R.um(base), R.um(base)], perg = linha(H.slice(0, 2), centro, [c2[0], c2[1]]), resp = linha([H[2 % H.length], H[3 % H.length]], centro + 1, [c2[0], R.um(base)], true), A = [...perg, ...resp];
  const varia = (f) => f.map((bar, k) => bar.flatMap((x) => (k % 2 && x.d >= 4 && R.n() < 0.4 ? [{ ...x, d: x.d / 2 }, { s: x.s + x.d / 2, d: x.d / 2, g: x.g + R.um([1, -1]), v: 0.7 }] : [x])));
  const tema = () => { const q = E.c / 16, out = [[], []]; let s = 0; for (const [g, d] of TEMA) { const k = Math.floor(s / 8), a = Math.round((s % 8) * 2 * q); if (k < 2) out[k].push({ s: a, d: Math.max(1, Math.round(d * 2 * q)), g: Math.round(g * meia) + n, v: 1 }); s += d; } return out; };
  const T = tema(), B = [...T, ...linha([H[4 % H.length], H[5 % H.length]], centro + 2, [R.um(base)]).map((x) => x), ...T.map((b) => b.map((x) => ({ ...x, g: x.g + (n === 7 ? 0 : 0) }))), ...linha([H[6 % H.length], H[0]], centro, [R.um(base)], true)];
  const partes = []; const bota = (mel, h, op) => mel.forEach((bar, k) => partes.push({ mel: bar, r: h[k % h.length], k, ...op }));
  const vazio = (q) => seq(q).map(() => []);
  if (volta === 0) bota(vazio(E.larga ? 1 : 2), H, { cama: true, perc: 0.5 });
  if (E.tema && volta === 0) bota(B, [H[0], H[1 % L], H[4 % L], H[5 % L], H[0], H[1 % L], H[6 % L], H[0]], { q: quem[0], perc: 1, baixo: true, cama: true });
  bota(A, H, { q: quem[0], perc: 0.8, baixo: true, cama: true }); bota(varia(A), H.length > 4 ? H.slice(4) : H, { q: quem[0], perc: 1, baixo: true, cama: true, dupla: E.tercas });
  if (R.n() < 0.7) bota(vazio(2), H, { perc: 1, baixo: true, cama: R.n() < 0.5, quebra: true });
  bota(B, H, { q: quem[1 % quem.length], perc: 1, baixo: true, cama: true, almo: true });
  bota(varia(A), H, { q: quem[(volta + 2) % quem.length], perc: R.n() < 0.4 ? 0.4 : 1, baixo: true, cama: true, oit: R.n() < 0.35 ? 1 : 0, dupla: E.tercas || R.n() < 0.25 });
  bota(vazio(2), H, { perc: 0.6, baixo: R.n() < 0.6, cama: true, almo: true }); return partes;
}

// um som pelo nome: 'violao57' (instrumento e nota) ou '_clave' (percussão)
export function fabrica(k) {
  semente = 1 + k.length * 7919 + k.charCodeAt(0) * 31 + k.charCodeAt(k.length - 1); const m = /^([a-z]+)(\d+)$/.exec(k), y = k[0] === '_' ? PERC[k.slice(1)][0]() : INST[m[1]][0](hz(+m[2]));
  let mx = 0.0001; for (let i = 0; i < y.length; i++) mx = Math.max(mx, Math.abs(y[i])); const q = Math.min(400, y.length); for (let i = 0; i < y.length; i++) y[i] /= mx; for (let i = 0; i < q; i++) y[y.length - 1 - i] *= i / q; return y;
}
// ---------- quem toca ----------
export class Banda {
  constructor(ctx, saida) {
    this.ctx = ctx; this.sons = new Map(); this.fila = []; this.som = ctx.createGain(); this.som.connect(saida);
    const eco = this.eco = ctx.createConvolver(), n = Math.floor(ctx.sampleRate * 2.3), ir = ctx.createBuffer(2, n, ctx.sampleRate); semente = 99;
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n; lp += (al() - lp) * (0.75 - 0.6 * t); d[i] = lp * (1 - t) ** 2.6 * (i < 500 ? i / 500 : 1); } } eco.buffer = ir; const ge = ctx.createGain(); ge.gain.value = 0.55; eco.connect(ge).connect(this.som);
    this.canal = null;
  }
  // devolve o som pronto; se ainda não existe, pede à oficina (ou faz na hora, quando não há oficina)
  pedaco(k) {
    if (this.ensaio) { this.ensaio.add(k); return null; } let b = this.sons.get(k); if (b) { this.sons.delete(k); this.sons.set(k, b); return b; }
    if (this.oficina) { this.encomenda([k]); return null; } return this.guarda(k, fabrica(k));
  }
  guarda(k, y) { const b = this.ctx.createBuffer(1, y.length, SR); b.copyToChannel(y, 0); this.sons.set(k, b); this.pedidos?.delete(k); if (this.sons.size > 220) this.sons.delete(this.sons.keys().next().value); return b; }
  encomenda(l) { this.pedidos ||= new Set(); const f = l.filter((k) => !this.sons.has(k) && !this.pedidos.has(k)); f.forEach((k) => this.pedidos.add(k)); if (f.length) this.oficina.postMessage(f); }
  // toca tudo em silêncio para saber de que sons vai precisar, na ordem
  ensaia(partes, E, volta) { if (!this.oficina) return []; const v = { partes: this.partes, E: this.E, i: this.i, s: this.s, t: this.t, arp: this.arp, volta: this.volta }; this.ensaio = new Set(); Object.assign(this, { partes, E, i: 0, s: 0, arp: 0, volta }); for (let k = 0; k < partes.length * E.c; k++) this.passo({}); const l = [...this.ensaio]; this.ensaio = null; Object.assign(this, v); this.encomenda(l); return l; }
  nota(inst, m, t, d, v = 1, lado = 0, cn = this.canal) {
    const [, vol, eco] = INST[inst], ref = Math.round(m / 3) * 3, b = this.pedaco(inst + ref); if (!b) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = 2 ** ((m - ref) / 12);
    const x = vol * v * 0.5, fim = t + Math.min(d, b.duration - 0.1), rel = ['arcos', 'coro', 'didge'].includes(inst) ? 0.7 : 0.14; g.gain.setValueAtTime(x, t); g.gain.setValueAtTime(x, fim); g.gain.exponentialRampToValueAtTime(0.0008, fim + rel); this.solta(s, g, t, fim + rel + 0.02, lado, eco, cn);
  }
  bate(k, t, v = 1, cn = this.canal) { const [, vol, lado, eco] = PERC[k], b = this.pedaco('_' + k); if (!b) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = 1 + (Math.random() - 0.5) * 0.03; g.gain.value = vol * v * 0.5; this.solta(s, g, t, t + s.buffer.duration, lado, eco, cn); }
  solta(s, g, t, fim, lado, eco, cn) { const p = this.ctx.createStereoPanner(); p.pan.value = lado; s.connect(g).connect(p).connect(cn.seco); if (eco) { const e = this.ctx.createGain(); e.gain.value = eco; p.connect(e).connect(cn.eco); } s.start(Math.max(0, t)); s.stop(fim); }
  novoCanal(t, entra, vol = 1) { const seco = this.ctx.createGain(), eco = this.ctx.createGain(), lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 15000; lp.Q.value = 0.3; seco.connect(lp).connect(this.som); eco.connect(this.eco); for (const g of [seco, eco]) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + entra); } return { seco, eco, lp }; }
  comeca(nome, sem, t = this.ctx.currentTime + 0.08, entra = 0.6) {
    const velho = this.canal; if (velho) { for (const g of [velho.seco, velho.eco]) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1); } setTimeout(() => { velho.seco.disconnect(); velho.lp.disconnect(); velho.eco.disconnect(); }, 5000); }
    const R = dados(`${nome}${sem}`), B = ESTILOS[nome]; this.canal = this.novoCanal(t, entra, GANHO[nome] || 1); this.nome = nome; this.R = R; this.volta = 0;
    this.E = { ...B, ton: B.ton + R.um([-2, -1, 0, 0, 1, 2]), p: B.p * (0.95 + R.n() * 0.1) }; this.partes = escreve(this.E, R, 0); this.i = 0; this.s = 0; this.t = t; this.arp = 0; this.seguinte = null; this.falta = this.ensaia(this.partes, this.E, 0).slice(0, 14); this.limite = t + 2.5;
  }
  para(t = this.ctx.currentTime, d = 0.8) { const c = this.canal; if (!c) return; for (const g of [c.seco, c.eco]) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); } this.canal = null; this.nome = null; }
  // escreve no futuro até o instante pedido
  agenda(ate, op = {}) {
    if (!this.canal) return;
    if (this.falta?.length) { this.falta = this.falta.filter((k) => !this.sons.has(k)); if (this.falta.length && this.ctx.currentTime < this.limite) { this.t = this.ctx.currentTime + 0.12; return; } this.falta = null; }
    if (this.t < this.ctx.currentTime - 0.4) this.t = this.ctx.currentTime + 0.05; // a aba dormiu
    while (this.t < ate) this.passo(op);
  }
  passo({ tensao = 0, noite = 0 }) {
    {
      const { E } = this;
      const P = this.partes[this.i], { s } = this, sw = E.sw && s % 4 === 2 ? E.sw * E.p * 2 : 0, t = this.t + sw, hum = () => (Math.random() - 0.5) * 0.008, ac = acorde(E, P.r), pas = E.p;
      if (s === 0) { if (!this.ensaio) this.canal.lp.frequency.setTargetAtTime(noite ? 6500 : 15000, t, 1.5); if (P.almo && E.almofada && !noite) ac.slice(0, 3).forEach((g, k) => this.nota(E.almofada, altura(E, g), t, pas * E.c * 0.98, 0.5, [-0.4, 0.4, 0][k])); }
      // melodia
      if (P.q) for (const x of P.mel) if (x.s === s && !(noite && R01(this.i * 7 + s) < 0.14)) { const m = altura(E, x.g + (P.oit ? E.esc.length : 0)), d = x.d * pas * 0.96, v = x.v * 0.82 * (0.92 + Math.random() * 0.14); if (E.tremulo && P.q === 'bandolim' && d > pas * 2.5) { for (let k = 0; k * pas * 0.5 < d; k++) this.nota(P.q, m, t + k * pas * 0.5, pas * 0.6, v * (k ? 0.55 : 1), 0.12); } else this.nota(P.q, m, t + hum(), d, v, 0.08); if (P.dupla) this.nota(P.q, altura(E, x.g - 2 + (P.oit ? E.esc.length : 0)), t + hum(), d, v * 0.55, -0.25); }
      // acompanhamento
      const [ia, pa] = E.a, q = pa[s % pa.length]; if (P.cama && q !== '.') { const sobe = altura(E, ac[0]) < 50 ? E.esc.length : 0, v = (P.q ? 0.42 : 0.56) * (noite ? 0.85 : 1); if (q === 'c') ac.slice(E.set ? 1 : 0).forEach((g, k) => this.nota(ia, altura(E, g + sobe), t + k * 0.009 + hum(), pas * 2.4, v * 0.7, -0.22)); else if (q === 'b') this.nota(ia, altura(E, ac[0]), t, pas * 3, v, -0.2); else { const o = [0, 1, 2, 3, 2, 1][this.arp++ % 6], g = o < ac.length ? ac[o] : ac[0] + E.esc.length; this.nota(ia, altura(E, g + sobe), t + hum(), pas * 3, v * (s % 4 ? 0.72 : 0.95), -0.25); } }
      // baixo
      const [ib, pb] = E.b, w = pb[s % pb.length]; if (P.baixo && w !== '.' && w) { const g = { 1: 0, 3: 2, 5: 4, 6: 5, 8: E.esc.length }[w]; let m = altura(E, (E.bordao ? 0 : P.r) + Math.round(g * (E.esc.length === 7 ? 1 : E.esc.length / 7))); while (m > 52) m -= 12; while (m < 31) m += 12; const longo = ['arcos', 'didge'].includes(ib); this.nota(ib, m, t + hum(), longo ? pas * E.c : pas * 3.4, longo ? 0.8 : 0.85, 0); }
      // percussão; com o prazo apertando, o pulso cresce
      for (const k in E.t) { const x = E.t[k][s]; if (!x || x === '.') continue; if (P.perc < 0.6 && !['relogio', 'chocalho', 'ganza', 'prato', 'triangulo'].includes(k)) continue; this.bate(k, t + hum(), (x === 'x' ? 1 : 0.5) * (P.perc < 1 ? 0.75 : 1) * (noite ? 0.72 : 1)); }
      if (this.i % 8 === 7 && s >= E.c - 4 && P.perc >= 0.8 && E.t.bumbo) this.bate('tambor', t, 0.35 + 0.12 * (s - E.c + 4));
      if (tensao > 0.05) { if (s % 2 === 0) this.nota('grave', altura(E, 0) - 12 + (s % 8 === 6 ? 1 : 0), t, pas * 1.1, tensao * (s % 4 ? 0.3 : 0.5)); if (s % 4 === 0) this.bate('relogio', t, tensao); if (tensao > 0.6 && s === 0) this.bate('taiko', t, tensao * 0.7); }
      this.t += pas * (1 - 0.10 * tensao) * (E.acelera ? 1 - 0.14 * Math.min(1, this.i / 20) : 1); this.s++;
      if (this.s < E.c) return; this.s = 0; this.i++; if (this.ensaio) { this.i %= this.partes.length; return; }
      if (this.i === this.partes.length - 5) { const N = { ...E, ton: ESTILOS[this.nome].ton + this.R.um([-3, -2, 0, 0, 2, 3]) }, partes = escreve(N, this.R, this.volta + 1); this.seguinte = { E: N, partes }; this.ensaia(partes, N, this.volta + 1); } // a próxima volta já fica escrita
      if (this.i >= this.partes.length) { this.i = 0; this.volta++; Object.assign(this, this.seguinte); }
    }
  }
}
const R01 = (x) => { const y = Math.sin(x * 127.1) * 43758.5453; return y - Math.floor(y); };

// ---------- o ar do lugar: mar, vento, chuva, bichos, rua ----------
class Ar {
  constructor(ctx, saida) { this.ctx = ctx; this.g = ctx.createGain(); this.g.connect(saida); this.capas = {}; const n = ctx.sampleRate * 5, b = this.ruido = ctx.createBuffer(2, n, ctx.sampleRate); semente = 5; for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let p = 0; for (let i = 0; i < n; i++) { const r = al(); p = p * 0.97 + r * 0.03; d[i] = r * 0.35 + p * 2.2; } for (let i = 0; i < 4000; i++) d[i] = d[i] * (i / 4000) + d[n - 4000 + i] * (1 - i / 4000); } this.prox = 0; }
  capa(k, tipo, f, q, onda, prof) { const { ctx } = this, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(), m = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain(); s.buffer = this.ruido; s.loop = true; s.loopEnd = 4.9; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; l.frequency.value = onda; lg.gain.value = prof; l.connect(lg).connect(m.gain); m.gain.value = 1 - prof; s.connect(fl).connect(m).connect(g).connect(this.g); g.gain.value = 0; s.start(0, Math.random() * 4); l.start(); return this.capas[k] = g; }
  muda({ fundo, hora, tempo }) {
    const D = { mar: ['lowpass', 620, 0.4, 0.11, 0.42], vento: ['bandpass', 420, 1.1, 0.07, 0.45], chuva: ['highpass', 1500, 0.3, 0.3, 0.1], rua: ['lowpass', 210, 0.6, 0.05, 0.25], mata: ['bandpass', 3200, 0.5, 0.09, 0.4] };
    const V = { mar: fundo === 'mar' ? 0.34 : fundo === 'floresta' ? 0.1 : 0, vento: { gelo: 0.3, serra: 0.2, deserto: 0.22, savana: 0.1 }[fundo] || (tempo === 'neblina' ? 0.14 : 0), chuva: { chuva: 0.17, garoa: 0.07 }[tempo] || 0, rua: fundo === 'cidade' ? 0.36 : 0, mata: fundo === 'floresta' ? 0.05 : 0 };
    for (const k in D) { if (V[k] && !this.capas[k]) this.capa(k, ...D[k]); this.capas[k]?.gain.setTargetAtTime(V[k], this.ctx.currentTime, 0.9); } const noite = hora >= 20 || hora < 6, molhado = ['chuva', 'garoa', 'neve'].includes(tempo); this.bichos = !fundo || molhado || fundo === 'gelo' ? null : noite ? (fundo === 'deserto' ? null : 'grilo') : fundo === 'mar' ? 'gaivota' : 'passaro';
  }
  vive(t) { if (t < this.prox || !this.bichos) return; const { ctx } = this, k = this.bichos, o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner(), a = t + 0.05; p.pan.value = Math.random() * 1.6 - 0.8; o.connect(g).connect(p).connect(this.g); g.gain.setValueAtTime(0, a);
    if (k === 'grilo') { o.frequency.value = 4200 + Math.random() * 500; for (let i = 0; i < 3; i++) { g.gain.setTargetAtTime(0.02, a + i * 0.055, 0.004); g.gain.setTargetAtTime(0, a + i * 0.055 + 0.028, 0.006); } o.start(a); o.stop(a + 0.3); this.prox = t + 0.5 + Math.random() * 0.7; }
    else if (k === 'gaivota') { o.type = 'triangle'; const n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { const z = a + i * 0.34; o.frequency.setValueAtTime(900, z); o.frequency.linearRampToValueAtTime(1500, z + 0.07); o.frequency.exponentialRampToValueAtTime(820, z + 0.28); g.gain.setTargetAtTime(0.022, z, 0.02); g.gain.setTargetAtTime(0, z + 0.2, 0.03); } o.start(a); o.stop(a + n * 0.34 + 0.2); this.prox = t + 7 + Math.random() * 12; }
    else { const n = 2 + (Math.random() * 5 | 0), f = 2400 + Math.random() * 2000; for (let i = 0; i < n; i++) { const z = a + i * (0.09 + Math.random() * 0.06); o.frequency.setValueAtTime(f * (0.9 + Math.random() * 0.3), z); o.frequency.exponentialRampToValueAtTime(f * (0.8 + Math.random() * 0.6), z + 0.06); g.gain.setTargetAtTime(0.024, z, 0.008); g.gain.setTargetAtTime(0, z + 0.045, 0.012); } o.start(a); o.stop(a + n * 0.16 + 0.2); this.prox = t + 2 + Math.random() * 6; } }
}

// ---------- mesa de som do jogo ----------
const VOL = { musica: 0.7, ambiente: 0.6, efeitos: 0.8 }; let ctx = null, banda = null, ar = null, buses = null, ligado = true, quer = null, estado = {};
try { Object.assign(VOL, JSON.parse(localStorage.getItem('miragem-volumes')) || {}); } catch { /* usa o padrão */ }
export const volumes = () => ({ ...VOL });
const curva = (x) => x * x * 1.9;
export function volume(k, x) { if (!(k in VOL)) return; VOL[k] = Math.max(0, Math.min(1, x)); try { localStorage.setItem('miragem-volumes', JSON.stringify(VOL)); } catch { /* navegação privada */ } buses?.[k].gain.setTargetAtTime(curva(VOL[k]), ctx.currentTime, 0.05); }
export function mesa(c) { const lim = c.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 4; lim.attack.value = 0.006; lim.release.value = 0.22; const ger = c.createGain(), fim = c.createGain(); fim.gain.value = 0.8; ger.connect(lim).connect(fim).connect(c.destination); const b = Object.fromEntries(Object.keys(VOL).map((k) => { const g = c.createGain(); g.gain.value = curva(VOL[k]); g.connect(ger); return [k, g]; })); b.geral = ger; return b; }
function acorda() { // o navegador só deixa tocar depois do primeiro toque na tela
  if (!ligado) return; try { if (!ctx) { ctx = new AudioContext({ latencyHint: 'playback' }); buses = mesa(ctx); banda = new Banda(ctx, buses.musica); try { const w = new Worker(new URL('./oficina.js?v=620dd2ce', import.meta.url), { type: 'module' }); w.onmessage = ({ data: { k, y } }) => banda.guarda(k, y); w.onerror = () => { banda.oficina = null; }; banda.oficina = w; banda.encomenda([...['taiko', 'palma', 'vassoura', 'bloco'].map((x) => '_' + x), ...[75, 78, 81, 87, 84].map((x) => 'vibra' + x), 'arcos63', 'arcos69', 'clarinete54', 'clarinete51']); } catch { /* sem processo separado: faz na hora */ } ar = new Ar(ctx, buses.ambiente); banda.extra = banda.novoCanal(0, 0.01); setInterval(bate, 90); } if (ctx.state !== 'running') ctx.resume(); if (quer) toca(quer); } catch { /* sem áudio */ }
}
function bate() { if (ctx.state !== 'running' || document.hidden) return; try { banda.agenda(ctx.currentTime + 0.55, estado); ar.vive(ctx.currentTime); } catch (e) { console.error(e); } }
if (typeof document !== 'undefined') { for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, acorda, { passive: true }); document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (ligado) ctx.resume(); }); }
// o jogo diz onde a pessoa está; a música só troca quando o lugar muda
export function toca(q) { quer = q; if (!ctx || !q) return; const k = `${q.nome}|${q.sem ?? ''}`; estado = { tensao: q.tensao || 0, noite: q.hora !== undefined && (q.hora >= 21 || q.hora < 6) ? 1 : 0 }; if (k !== banda.k) { banda.k = k; if (ESTILOS[q.nome]) banda.comeca(q.nome, q.sem ?? ''); else banda.para(); } const a = `${q.fundo}${q.hora}${q.tempo}`; if (a !== ar.k) { ar.k = a; ar.muda(q); } }
export function liga(x) { ligado = x; if (!ctx) { if (x) acorda(); return; } buses.geral.gain.setTargetAtTime(x ? 1 : 0, ctx.currentTime, 0.06); if (x) ctx.resume(); }
// efeitos curtos
const EF = {
  toque: (b, t) => b.bate('bloco', t, 0.5, b.extra), pagina: (b, t) => b.bate('vassoura', t, 1.1, b.extra), carimbo: (b, t) => { b.bate('taiko', t, 1.1, b.extra); b.bate('palma', t + 0.01, 0.7, b.extra); },
  pista: (b, t) => [0, 4, 7, 12].forEach((x, i) => b.nota('vibra', 74 + x, t + i * 0.075, 0.8, 0.8, 0.1, b.extra)), vulto: (b, t) => { [62, 63, 68].forEach((m, i) => b.nota('arcos', m, t + i * 0.05, 1.2, 0.9, 0, b.extra)); b.bate('taiko', t, 0.8, b.extra); }, erro: (b, t) => [55, 51].forEach((m, i) => b.nota('clarinete', m, t + i * 0.16, 0.22, 0.8, 0, b.extra)),
  aviao: (b, t) => { const c = b.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = ar.ruido; f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(180, t); f.frequency.exponentialRampToValueAtTime(1500, t + 1.4); f.frequency.exponentialRampToValueAtTime(300, t + 3.1); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2); s.connect(f).connect(g).connect(b.extra.seco); s.start(t); s.stop(t + 3.3); },
};
export function efeito(k) { if (!ctx || !ligado || ctx.state !== 'running') return; try { const b = Object.create(banda); b.extra = { seco: buses.efeitos, eco: banda.eco }; EF[k]?.(b, ctx.currentTime + 0.02); } catch (e) { console.error(e); } }
export function notas(l) { if (!ctx || !ligado || ctx.state !== 'running') return; l.forEach((f, i) => banda.nota('vibra', 69 + 12 * Math.log2(f / 440), ctx.currentTime + 0.02 + i * 0.1, 0.6, 0.8, 0, { seco: buses.efeitos, eco: banda.eco })); }
