// Os casos especiais: cada um é jogado do começo ao fim só com o que está na tela, e a resposta é sempre uma só
import assert from 'node:assert/strict'; let car = {};
globalThis.localStorage = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : k === 'miragem-perfis' ? '[{"id":"aaaaaaaaaa","nome":"A","avatar":"🐼"}]' : null), setItem(k, x) { if (/carreira/.test(k)) car = JSON.parse(x); }, removeItem() {} }; globalThis.sessionStorage = { getItem: () => 'aaaaaaaaaa', setItem() {}, removeItem() {} };
const { chegamMonumentos } = await import('../js/cenario.js'); await chegamMonumentos(); const { dados } = await import('../js/miragem/caso.js');
const Q = +process.argv[2] || 60, conta = {}, soma = (k, n = 1) => { conta[k] = (conta[k] || 0) + n; }, ruim = /undefined|NaN|\[object|null(?!")/, nega = (f) => assert.throws(f, (x) => x.constructor.name === 'Aviso');
const { vigia } = await import('./etiquetas.mjs'); const ctx = (G, eu = 'A') => ({ eu, local: {}, novo: false, guarda: { ler: () => car, por() {} }, depois() {}, efeito() {}, nome: (p) => p, jog: (p) => ({ nome: p }), redesenhar() {}, avisar() {} });
function olha(G, e, eu = 'A', local = {}) { const v = G.visao(e, eu), c = ctx(G, eu); c.local = local; const h = G.desenhar(v, c), limpo = h.replace(/<svg[\s\S]*?<\/svg>/g, (x) => (/NaN|undefined/.test(x) ? 'NaN no desenho' : '')); const m = limpo.match(ruim); assert(!m, m && limpo.slice(Math.max(0, m.index - 100), m.index + 60)); for (const [x] of limpo.matchAll(/data-m="[^"]*"/g)) JSON.parse(x.slice(8, -1).replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&#34;', '"')); G.musica?.(v, c.local); G.status(v, c); soma('telas'); return v; }
const filmes = (G, v) => { const c = ctx(G); G.desenhar(v, c); for (const x of ['feito:abre', 'feito:fim']) if (x === 'feito:abre' || v.fim) { G.acoes.filme(c, x, v); for (let q = 0; q < 12; q++) { const h = G.desenhar(v, c).replace(/<svg[\s\S]*?<\/svg>/g, (y) => (/NaN|undefined/.test(y) ? 'NaN' : '')); assert(h.includes('filmeF') && !ruim.test(h)); G.acoes.fvai(c, 1, v); } G.acoes.ffecha(c); soma('filmes'); } };

{ // ---------- o dia que sumiu ----------
  const L = await import('../js/jogos/lapso.js'), G = vigia(L.default, 1);
  for (let q = 0; q < Q * 3; q++) {
    const nivel = q % 3, e = G.criar(['A', 'B'], { nivel }); let v = olha(G, e); if (q < 6) filmes(G, v); assert(!JSON.stringify(v).includes('"pos"') && v.mala === null && v.com === null, 'vazou'); assert.equal(v.n, 4 + nivel);
    const boas = L.ordens(v.n).filter((p) => L.batem(v.ps, p, v.n)); assert.equal(boas.length, 1, 'a ordem não é uma só'); const pos = boas[0]; nega(() => G.jogar(e, 'A', { confere: 1 }));
    if (q % 4 === 0) { for (let i = 0; i < v.n; i++) G.jogar(e, 'A', { poe: (pos.indexOf(i) + 1) % v.n }); nega(() => G.jogar(e, 'A', { poe: 0 })); G.jogar(e, 'B', { confere: 1 }); olha(G, e); assert.equal(e.erros, 1); assert(e.ordem.every((i, s) => i === null || pos[i] === s)); }
    for (let s = 0; s < v.n; s++) if (e.ordem[s] === null) G.jogar(e, 'A', { poe: pos.indexOf(s) }); if (q % 7 === 0 && !e.presa.includes(0)) { G.jogar(e, 'A', { tira: 0 }); G.jogar(e, 'A', { poe: pos.indexOf(0) }); } G.jogar(e, 'A', { confere: 1 }); assert.equal(e.fase, 'mala');
    v = olha(G, e); const onde = v.com.lastIndexOf(true); assert(onde > 0 && onde < v.n - 1); if (q % 5 === 0) G.jogar(e, 'A', { onde: 0 }); G.jogar(e, 'A', { onde }); assert(e.fim); v = olha(G, e); if (q < 6) filmes(G, v); G.terminou(v); soma(`lapso ${nivel}`);
  }
  assert(car.conta.lapso === Q * 3 && car.museu.length && car.est.xlapso === 1);
}
{ // ---------- de trás para a frente ----------
  const V = await import('../js/jogos/inverso.js'), G = vigia(V.default, 1), { LUGAR } = await import('../js/miragem/imaginario.js');
  for (const t in V.COMO) { assert.equal(new Set(V.COMO[t].l.map((x) => x[0])).size, V.COMO[t].l.length); V.COMO[t].l.forEach((x) => assert(!ruim.test(x.join()))); }
  for (let q = 0; q < Q * 3; q++) {
    const nivel = q % 3, e = G.criar(['A'], { nivel }); let v = olha(G, e, 'A', { ficha: `${e.i}.0` }); if (q < 6) filmes(G, v); assert.equal(v.n, 4 + nivel); assert(!v.rota && !v.como && !JSON.stringify(v).includes('"certa"') && v.tesouro === null, 'vazou');
    while (e.fase === 'volta') { v = olha(G, e); assert(v.sabe.slice(0, v.i).every((x) => x === null)); const bate = v.op.map((x) => v.achados.every(([, txt, k]) => LUGAR[x][k] && V.ACHADO[k][1](LUGAR[x]) === txt)); assert.equal(bate.filter(Boolean).length, 1, 'achado ambíguo'); if (q % 4 === 0 && v.i === v.n - 1) { const er = bate.indexOf(false); G.jogar(e, 'A', { veio: er }); nega(() => G.jogar(e, 'A', { veio: er })); assert.equal(e.erros, 1); olha(G, e); } G.jogar(e, 'A', { veio: bate.indexOf(true) }); }
    while (!e.fim) { v = olha(G, e); assert.equal(v.lembra.length, 3); const { t, op } = v.pergunta, dica = v.lembra.find(([k]) => k === t)[1], l = op.flatMap((x, i) => (V.COMO[t].l[x][1] === dica ? [i] : [])); assert.equal(l.length, 1); G.jogar(e, 'A', { r: l[0] }); }
    v = olha(G, e); if (q < 6) filmes(G, v); G.terminou(v); soma(`inverso ${nivel}`);
  }
  assert.equal(car.conta.inverso, Q * 3);
}
{ // ---------- praça em dupla ----------
  const G = vigia((await import('../js/jogos/dupla.js')).default, 1), { dizVin } = await import('../js/miragem/praca.js');
  for (let q = 0; q < Q; q++) {
    const js = [['A'], ['A', 'B'], ['A', 'B', 'C']][q % 3], e = G.criar(js, {});
    while (!e.fim) {
      const le = js.find((p) => e.um || e.le.includes(p)), ve = js.find((p) => e.um || !e.le.includes(p)); let a = olha(G, e, le), b = olha(G, e, ve, { praca: true, quem: 3 }); if (!e.um) { assert(a.vagas === null && b.dicas === null && !b.recados.length, 'vazou'); nega(() => G.jogar(e, le, { toca: 0 })); nega(() => G.jogar(e, ve, { manda: 0 })); G.jogar(e, le, { manda: 0 }); G.jogar(e, le, { manda: 1 }); if (q % 2) { G.jogar(e, le, { manda: 2 }); G.jogar(e, le, { manda: 3 }); } b = olha(G, e, ve); assert.equal(b.recados[0], a.dicas[0]); }
      const alvo = b.vagas.flatMap((v, i) => (v[0] === 'v' && !b.ja.includes(v[3]) && a.dicas.slice(0, 2).every((t) => dizVin(v[3]).r.includes(t)) ? [i] : [])); assert.equal(alvo.length, 1, 'charada ambígua'); if (q % 5 === 0 && !b.ja.length) { const er = b.vagas.findIndex((v, i) => v[0] === 'v' && i !== alvo[0]); G.jogar(e, ve, { toca: er }); assert.equal(e.erros, 1); olha(G, e, ve); } const antes = e.le.join(); G.jogar(e, ve, { toca: alvo[0] }); if (!e.um && e.ja.length === 3) assert.notEqual(e.le.join(), antes);
    }
    for (const p of js) olha(G, e, p); G.terminou(G.visao(e, 'A')); soma(`dupla ${js.length}`);
  }
}
{ // ---------- Miragem contra Avesso ----------
  const M = await import('../js/jogos/rastro.js'), G = M.default; await M.chegaResto(); car = { casos: 20 }; const op = { tipo: 'livre', modo: 'equipes', nivel2: 'agente', tempo: 'tanto', memo: 'agencia' };
  for (let q = 0; q < Q; q++) {
    const js = [['A'], ['A', 'B'], ['A', 'B', 'C', 'D']][q % 3], e = G.criar(js, { ...op, nivel2: ['recruta', 'agente', 'lenda'][q % 3 ? 1 : (q / 3) % 3 | 0] }, Date.now()), c = e.caso; assert(e.modo === 'equipes' && Object.keys(e.times).join() === 'miragem,avesso' && e.um === (q % 3 === 0)); assert(!['rival', 'parceiro', 'conflito', 'caca', 'sabota', 'comando'].some((k) => c.reg[k]));
    const de = (t) => (e.um ? 'A' : js.find((p) => e.lado[p] === t)), locais = { A: {}, B: {}, C: {}, D: {} }; if (js.length === 4 && q % 2) { G.jogar(e, 'A', { lado: 1 }); assert.equal(e.lado.A, 'avesso'); nega(() => (G.jogar(e, 'C', { lado: 1 }), G.jogar(e, 'C', { lado: 1 }), e.lado.C === 'miragem' && G.jogar(e, 'C', { lado: 1 }))); }
    let voltas = 0; while (!e.fim && voltas++ < 60) {
      const t = e.um ? e.daVez : ['miragem', 'avesso'][voltas % 2], p = de(t), T = e.times[t]; if (T.fim || !p) continue; const v = olha(G, e, p, locais[p]); assert.equal(v.time.eu, t); assert.equal(v.cid, T.cid); if (e.um && locais[p].timeV !== t) { assert(G.desenhar(v, { ...ctx(G, p), local: locais[p] }).includes('cortinaT')); G.acoes.cortina({ ...ctx(G, p), local: locais[p] }, '', v); assert.equal(locais[p].timeV, t); locais[p].viu = true; olha(G, e, p, locais[p]); }
      if (v.impr) { G.jogar(e, p, { impr: 'espera' }); continue; } if (v.sala) { G.jogar(e, p, { sala: 'fim' }); continue; } if (v.fuga) { G.jogar(e, p, { fuga: 0 }); continue; } if (v.chefe) { G.jogar(e, p, { chefe: 'nao' }); continue; }
      const livre = v.lug.findIndex((_, i) => !v.visto.includes(i) && !v.fechado.includes(i)); if (v.cena && !v.cena.ok) { const d = c.cena[T.cid]; for (const y of [d.certa].flat()) if (!e.fim) G.jogar(e, p, { cena: y }); } else if (!v.visto.length && livre >= 0) G.jogar(e, p, { inv: livre }); if (e.fim || T.fim) continue;
      if (v.time.podePregar && !T.usou && q % 2) { const O = e.times[t === 'miragem' ? 'avesso' : 'miragem'], t0 = O.t; G.jogar(e, p, { prega: 1 }); assert(O.t > t0 && O.levou); soma('peças pregadas'); }
      const i = c.rota.indexOf(T.cid); if (i === c.rota.length - 1) { T.mandado = c.culpado; const l = G.visao(e, p), k = l.lug.findIndex((_, j) => !l.visto.includes(j) && !l.fechado.includes(j)); if (k >= 0) G.jogar(e, p, { inv: k }); continue; }
      const w = G.visao(e, p), alvo = i < 0 ? c.rota[Math.max(1, T.achou + 1)] : c.rota[i + 1], k = w.voos.findIndex(([y]) => y === alvo), daVez = e.daVez; G.jogar(e, p, { voa: k >= 0 ? k : 0 }); if (e.um && !e.fim && !T.fim) assert.notEqual(e.daVez, daVez, 'o aparelho não mudou de mãos');
    }
    assert(e.fim, 'não acabou'); for (const p of js) { const v = olha(G, e, p, { ...locais[p], timeV: G.visao(e, p).time.eu }); G.terminou(v, { eu: p }, { ler: () => car, por(k, x) { car = x; } }); } soma(`times ${js.length}`); soma(e.fim.venceu.length ? 'times: alguém ganhou' : 'times: ninguém');
  }
}
{ // ---------- filminhos, maravilhas, museu e a escola em outros países ----------
  const M = await import('../js/jogos/rastro.js'), R = M.default, F = await import('../js/miragem/filmes.js'), mu = await import('../js/miragem/museu.js'), { MARAVILHAS, NOVAS } = await import('../js/dados/novas.js'), { TODAS } = await import('../js/miragem/imaginario.js'), { LUXO } = await import('../js/miragem/luxo.js'), { CAPITULOS, arruma } = await import('../js/miragem/campanha.js'), { ESCOLA, TURMA } = await import('../js/miragem/escola.js'), fs = await import('node:fs');
  await import('./larga.mjs');
  const limpo = (h) => { assert(!/NaN|undefined/.test(h), 'quebrado'); const t = h.replace(/<svg[\s\S]*?<\/svg>/g, ''); assert(!ruim.test(t), t.match(ruim) && t.slice(Math.max(0, t.match(ruim).index - 80), t.match(ruim).index + 60)); return t; };
  for (const g of Object.values(MARAVILHAS)) { assert.equal(g.l.length, 7); for (const [c] of g.l) { assert(F.temFilme(c), c); const q = F.quadros('mar', c); assert.equal(q.l.length, 3); for (let i = 0; i < 3; i++) limpo(F.tela({ filme: { tipo: 'mar', x: c, q: i } }, {})); } }
  for (let i = 0; i < LUXO.length; i++) for (let q = 0; q < 4; q++) limpo(F.tela({ filme: { tipo: 'luxo', x: 0, q } }, { obj: 'prender', notas: [{ cid: 'rodes', plan: 'esbanja', t0: 'luxo', i, meio: { a: 'cabelo', v: ['ruivo', 'preto'] } }] }));
  const nada = { historia: () => '', etiqueta: () => '' }; limpo(mu.sala(arruma({ casos: 0 }), {}, true, nada)); const cheia = arruma({ casos: 90, selos: TODAS.map((c) => c.id), est: Object.fromEntries(CAPITULOS.map((c) => [c.id, 3])), museu: [...TODAS.map((c) => c.id), ...CAPITULOS.filter((c) => c.tesouro && c.obj !== 'traidor').map((c) => `_${c.id}`)], soltas: [{ t: TODAS[0].tesouro, q: 3, cid: 'paris', d: 20000 }] });
  for (const ala of ['br', 'sul', 'norte', 'europa', 'africa', 'asia', 'imag', 'hist']) for (let pagM = 0; pagM < 5; pagM++) limpo(mu.sala(cheia, { ala, pagM, peca: ala === 'hist' ? '_folha' : 'paris' }, true, nada)); for (const c of TODAS) assert(mu.existe(c.id) && mu.desenho(c.tesouro).length > 60);
  { const v = arruma({ casos: 12, selos: ['paris', 'roma', 'cairo'] }); assert.equal(v.caixas, 12); assert.equal(mu.caixas(v), 3); } limpo(F.maravilhas(TODAS.map((c) => c.id), true)); limpo(F.maravilhas([], true, 'natureza'));
  for (const n of NOVAS) assert(n.hist.length >= 3 && n.falas.length >= 2 && n.brio, n.id); for (const c of TODAS) if (c.est) assert(fs.existsSync(new URL(`../img/bandeiras/${c.est}.svg`, import.meta.url)), c.est); for (const c of TODAS) assert(fs.existsSync(new URL(`../img/bandeiras/${c.iso}.svg`, import.meta.url)), c.iso);
  car = { casos: 0 }; for (const pais in TURMA) for (let q = 0; q < Math.max(3, Q / 10); q++) for (let i = 0; i < ESCOLA.length; i++) { const e = R.criar(['A'], { tipo: 'campanha', modo: 'juntos', memo: 'eu' }); R.jogar(e, 'A', { aula: i, pais }); assert(e.caso.regiao === pais && (e.caso.rota || e.caso.nos).every((x) => TODAS.find((c) => c.id === x).iso === pais)); limpo(R.desenhar(R.visao(e, 'A'), { ...ctx(R), guarda: { ler: () => car, por() {} } })); limpo(R.desenhar(R.visao(e, 'A'), { ...ctx(R), local: { viu: true }, guarda: { ler: () => car, por() {} } })); soma('aulas fora'); }
}
console.log('especiais ok:', JSON.stringify(conta));
