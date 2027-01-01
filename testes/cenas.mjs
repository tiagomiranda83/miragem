// Cenas: resolve cada tipo como uma pessoa faria, só com o que a tela mostra. A resposta é uma só, e nunca vaza
import assert from 'node:assert/strict'; let car = {}, aju = {};
globalThis.localStorage = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : /ajustes/.test(k) ? JSON.stringify(aju) : null), setItem() {}, removeItem() {} };
const { default: R, GANGUE, chegaResto } = await import('../js/jogos/rastro.js'); await chegaResto(); const { CAPITULOS, PEDIDOS } = await import('../js/miragem/campanha.js'), { ESCOLA } = await import('../js/miragem/escola.js'), C = await import('../js/miragem/cenas.js'), P = await import('../js/miragem/praca.js'), { LUGAR } = await import('../js/miragem/imaginario.js'), { conversa, dorme, MAIS } = await import('../js/miragem/caso.js');
await import('./larga.mjs');
const Q = +process.argv[2] || 12, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' }, conta = {}, soma = (k) => { conta[k] = (conta[k] || 0) + 1; }, nega = (f) => assert.throws(f, (x) => x.constructor.name === 'Aviso'), ruim = /undefined|NaN|\[object|null/;
const CHARADA = { janela: /chove|cortina|rua entra/, quadro: /arte|paisagem|moldura/, relogio: /ponteiros|sem sair do lugar|tique/, espelho: /mão direita|Só mostra|Repete/, telefone: /Toca|gancho|alô/, gaveta: /meias|quadril|emperra/, abajur: /chapéu|lua pequena|Acende/, travesseiro: /fada|cabeça passa|segredo/, mala: /passagem|camisas|aeroportos/, tapete: /pisa|contos|embaixo/, lixeira: /papel o dia|ninguém quer|boca aberta/ };
// a frase diz uma coisa só sobre a pessoa: serve para quem a tem, e só para quem a tem
const bateP = (p, t) => { for (const k of Object.keys(P.VER)) { if ((p[k] || k === 'cor' || k === 'pano') && P.DIZ[k].some((f) => f(p) === t)) return true; } return P.DIZ.enigmas[p.leva]?.includes(t) || false; };
const GE = await import('../js/miragem/gestos.js'), C2 = await import('../js/miragem/cenas2.js'), { CONTOS_M } = await import('../js/dados/contos.js'), { DEUSES } = await import('../js/dados/deuses.js');
const COISA = (t) => t.replace('Na janela, ', '').replace('.', '');
// quem joga vê: pistas, desenho e o que já se sabe do caso
export const resolve = {
  gestos: (d) => d.op.flatMap((y, i) => (d.gs.every((x) => GE.bate(x, y, d.de)) ? [i] : [])),
  multidao: (d) => d.op.flatMap((p, i) => (d.ks.every(([k, x]) => C.traje[k](p) === x) ? [i] : [])), painel: (d) => d.op.flatMap((l, i) => (d.cs.every(([k, x]) => C.CANHOTO[k].bate(l, x)) ? [i] : [])),
  quarto: (d) => d.rs.map((t) => { const l = Object.keys(CHARADA).filter((k) => CHARADA[k].test(t)); assert.equal(l.length, 1, `charada ambígua: ${t}`); return l[0]; }),
  ruas: (d) => { const [c, l] = C.anda(d.pontos[0], d.passos); return d.pontos.flatMap(([a, b], i) => (a === c && b === l ? [i] : [])); },
  malas: (d) => d.op.flatMap((l, i) => (l.every(([k, y]) => LUGAR[y][k] === LUGAR[d.ant][k]) ? [i] : [])),
  escuta: (d) => d.op.flatMap((l, i) => (l.f.every(([k, x]) => (k === 'veio' ? x === d.passou.at(-2) : k === 'comeco' ? x === d.passou[0] : k === 'conta' ? x === d.passou.length : x === d.tesouro)) ? [i] : [])),
  praca: (d) => d.rs.map((t) => { const l = d.vagas.filter((v) => v[0] === 'v' && (d.enigma ? P.dizVin(v[3]).r.includes(t) : t.toLowerCase() === `${P.dizVin(v[3]).n}.`.toLowerCase())); assert.equal(l.length, 1, `charada ambígua: ${t}`); return l[0][3]; }),
  flagra: (d) => d.vagas.flatMap((v, i) => (v[0] === 'p' && d.ds.every((t) => bateP(P.decodifica(v[3]), t)) ? [i] : [])),
  falado: (d) => [d.ks.map((k, i) => { const l = Object.entries(C2.ROSTO[k][1]).filter(([, f]) => f.includes(d.falas[i])); assert.equal(l.length, 1, 'descrição ambígua'); return Object.keys(C2.ROSTO[k][1]).indexOf(l[0][0]); }).join('.')],
  bonecos: (d) => { const h = CONTOS_M.find((x) => x.nome === d.nome); return h.p.map((t) => d.op.indexOf(t)); },
  dragao: (d) => d.op.flatMap((_, i) => (d.cs.every(([k, x]) => C2.REGRA_D[k].bate(i, d.op, x)) ? [i] : [])),
  drone: (d) => d.op.flatMap((p, i) => (C2.voa(d, p)?.join() === d.alvo.join() ? [i] : [])),
  zoom: (d) => d.op.flatMap((w, i) => (d.ds.every((t) => (/^Cortina/.test(t) ? t === `Cortina ${['vermelha', 'azul', 'verde', 'amarela'][w.c]}.` : /^Luz/.test(t) ? t === (w.l ? 'Luz acesa.' : 'Luz apagada.') : COISA(t) === { gato: 'um gato', planta: 'uma planta', violao: 'um violão', bolo: 'um bolo', globo: 'um globo', relogio: 'um despertador', livro: 'uma pilha de livros', peixe: 'um aquário' }[w.x])) ? [i] : [])),
  trama: (d) => { const c = C2.regraT(d.g, d.l, d.c).join(); return d.op.flatMap((t, i) => (t.join() === c ? [i] : [])); },
  mar: (d) => d.op.flatMap((l, i) => (C2.navega(d, l)?.[1] === d.porto ? [i] : [])), lanca: (d) => d.op.flatMap((w, i) => (d.cs.every(([k, x]) => C2.RASPA[k].bate(w, x)) ? [i] : [])),
  bateria: (d) => d.op.flatMap((r, i) => (C2.chegaB(r, d.a) ? [i] : [])), deuses: (d) => d.op.flatMap((x, i) => (d.cs.every((c) => C2.bateG(DEUSES[x], c)) ? [i] : [])), xadrez: (d) => d.op.flatMap((m, i) => (C2.MATES.some((x) => x.startsWith(`${d.fen}|${m}`)) ? [i] : [])),
  fotos: (d) => d.a.map(([k]) => k).filter((k) => !d.b.some(([y]) => y === k)),
};
if (process.argv[1].endsWith('cenas.mjs')) {
  car = { casos: 30, est: Object.fromEntries(CAPITULOS.slice(0, -1).map((c) => [c.id, 2])) }; aju = { cenas: 'muito', impr: 'nunca', desafio: 'muito', plantao: 'muito' };
  for (let q = 0; q < Q; q++) for (let cap = 0; cap < CAPITULOS.length + PEDIDOS.length; cap++) {
    const e = R.criar(['A'], op); R.jogar(e, 'A', cap < CAPITULOS.length ? { cap } : { pedido: cap - CAPITULOS.length }); const c = e.caso, T = e.times.todos; soma('casos'); if (!c.cena) { soma('sem cena'); continue; } const S = c.obj === 'prender' ? GANGUE[c.culpado] : c.cat[c.culpado];
    for (const [x, d] of Object.entries(c.cena)) { const i = c.rota.indexOf(x); assert(i > 0 && i < c.rota.length - 2 && !c.desa?.[x] && !c.plan?.[x] && !c.vest?.[x] && !c.ligou?.[x] && !c.olho?.[x]); soma(d.k); assert((S[d.p.a] === d.p.v) !== !!d.p.nega && !(c.reg.peruca && d.p.a === 'cabelo'), 'a cena mentiu sobre a pessoa'); }
    for (let k = 0; k < c.rota.length - 1 && !T.fim; k++) {
      let v = R.visao(e, 'A'); assert(!/"(certa|qs)":[^n]/.test(JSON.stringify({ ...v.cena, S: 0 })), 'a cena vazou');
      if (v.cena) {
        const d = c.cena[T.cid], r = resolve[d.k](v.cena), certas = Array.isArray(d.certa) ? d.certa : [d.certa]; assert.deepEqual([...r].sort(), [...certas].sort(), `${d.k}: a resposta não é uma só`);
        const tela = R.desenhar(v, ctx({ viu: true })); assert(tela.includes(`c-${d.k}`), 'a cena não abriu'); assert(!ruim.test(tela.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/data-m="[^"]*"/g, '')), 'texto quebrado');
        const opcoes = d.k === 'praca' ? [] : d.k === 'flagra' ? d.vagas.map((_, i) => i).filter((i) => d.vagas[i][0] === 'p' && i !== d.certa) : d.k === 'quarto' ? ['janela', 'quadro', 'relogio', 'espelho', 'tapete', 'gaveta'].filter((y) => !certas.includes(y)) : d.k === 'fotos' ? d.a.map(([y]) => y).filter((y) => y !== d.certa) : d.k === 'falado' ? [0, 1, 2].map((j) => d.certa.split('.').map((z, w) => (w === j ? (+z + 1) % 3 : z)).join('.')).filter((z) => z !== d.certa) : d.k === 'bonecos' ? [certas[1], certas[2], certas[3]] : (d.op || d.pontos).map((_, i) => i).filter((i) => i !== d.certa && !(d.k === 'ruas' && !i)), erra = opcoes.length ? Math.min(q % 3, opcoes.length > 2 ? 2 : 1) : 0; let t = T.t; if (d.k === 'praca') { const outra = d.vagas.find((y) => y[0] === 'v' && !certas.includes(y[3]))[3]; R.jogar(e, 'A', { cena: outra }); assert.equal(T.t, t); assert(R.desenhar(R.visao(e, 'A'), ctx({ viu: true })).includes('bolhaP')); if (q % 2) { R.jogar(e, 'A', { cena: 'dica' }); t = dorme(t + MAIS); assert.equal(T.t, t); assert.equal(R.visao(e, 'A').cena.vagas[R.visao(e, 'A').cena.luz][3], certas[0]); nega(() => R.jogar(e, 'A', { cena: 'dica' })); } if (T.fim) break; }
        for (let j = 0; j < (erra === 2 ? 3 : erra); j++) { R.jogar(e, 'A', { cena: opcoes[j] }); t = dorme(t + MAIS); assert.equal(T.t, t); if (T.fim) break; if (j < 2) { assert(!T.cenas[T.cid].ok); nega(() => R.jogar(e, 'A', { cena: opcoes[j] })); assert(R.desenhar(R.visao(e, 'A'), ctx({ viu: true })).includes('erroC')); } } if (T.fim) break;
        if (erra < 2) for (const y of certas) { R.jogar(e, 'A', { cena: y }); t = dorme(t + (['quarto', 'bonecos'].includes(d.k) ? MAIS : d.k === 'praca' && y !== certas[2] ? 0 : conversa(T.cid))); } assert.equal(T.t, t); if (T.fim) break;
        const n = T.notas.findLast((y) => y.cena); assert(n && n.cid === T.cid && !!n.socorro === (erra === 2) && (n.dest || n.vai === c.rota[k + 1]) && n.a); nega(() => R.jogar(e, 'A', { cena: certas[0] })); v = R.visao(e, 'A'); const fim = R.desenhar(v, ctx({ viu: true, fala: v.notas.indexOf(v.notas.findLast((y) => y.cena)) })); assert(fim.includes('fimC') && !ruim.test(fim.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/data-m="[^"]*"/g, ''))); for (const aba of ['mapa', 'caderno', 'suspeitos']) assert(!ruim.test(R.desenhar(v, ctx({ viu: true, aba })).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/data-m="[^"]*"/g, ''))); soma('resolvidas');
      }
      if (T.impr) R.jogar(e, 'A', { impr: T.impr.certa }); if (T.fim) break; v = R.visao(e, 'A'); const j = v.voos.findIndex(([y]) => y === c.rota[k + 1]); if (j < 0) break; R.jogar(e, 'A', { voa: j });
    }
  }
  for (let q = 0; q < Q * 30; q++) { aju = { cenas: ['nunca', 'pouco', 'muito'][q % 3] }; for (const k of C.TIPOS_C) if (Math.random() < 0.4) aju[`c_${k}`] = false; const e = R.criar(['A'], op); R.jogar(e, 'A', { cap: q % CAPITULOS.length }); const l = Object.values(e.caso.cena || {}); if (aju.cenas === 'nunca') assert(!l.length); assert(l.every((d) => aju[`c_${d.k}`] !== false)); const s = R.criar(['A'], op); R.jogar(s, 'A', { aula: q % ESCOLA.length }); assert(!s.caso.cena); }
  // nada no jogo depende de som: nenhuma cena nem desafio manda escutar
{ const { TIPOS } = await import('../js/miragem/desafios.js'), fonte = (await import('node:fs')).readFileSync(new URL('../js/miragem/cenas.js', import.meta.url), 'utf8'); for (const k in TIPOS) assert(!/escut|ouça|ouvir|ouviu/i.test(`${TIPOS[k].nome} ${TIPOS[k].pede}`), 'desafio pede para ouvir: ' + k); assert(!/pede: [^\n]{0,200}(escute|ouça)/i.test(fonte)); }
console.log('cenas ok:', JSON.stringify(conta));
}
function ctx(L) { return { eu: 'A', local: L, guarda: { ler: (k) => (k === 'miragem-carreira' ? car : null), por() {} }, depois() {}, efeito() {}, nome: (p) => p, redesenhar() {}, avisar() {} }; }
