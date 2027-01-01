// A virada: gera milhares de caçadas pelo celular e resolve cada etapa só com o que a tela recebe.
// Cada enigma tem de ter uma resposta só; errar tem de explicar; nada de `certa` na visão.
const V = '?v=' + (await import('node:fs')).readFileSync(new URL('../js/app.js', import.meta.url), 'utf8').match(/\?v=(\w+)/)[1], de = (f) => import(`../js/${f}.js${V}`); // o mesmo carimbo em tudo, para não carregar o jogo duas vezes
const Z = await de('miragem/virada'), { GANGUE, TRACOS, dados } = await de('miragem/caso'), { LUGAR, TODAS } = await de('miragem/imaginario'), { chegaResto } = await de('jogos/rastro');
const N = +process.argv[2] || 3000; let ruim = 0; const mal = (x) => { if (ruim++ < 12) console.log('✗', x); };
await chegaResto();
for (const k of Z.SUBS) for (const v of Object.keys(TRACOS[k].v)) if (!Z.temPost(k, v)) mal(`falta publicação para ${k}: ${v}`);
const CAS = { amarela: 0, azul: 1, verde: 2, rosa: 3, branca: 4, laranja: 5 };
// resolve olhando só para o que foi mostrado e para o texto da tela
function resolve(S, html) {
  const acha = (l, f) => l.map((x, i) => (f(x, i) ? i : -1)).filter((i) => i >= 0), t = (h) => h.replace(/<[^>]*>/g, ' ');
  if (S.k === 'perfil') return acha(S.c, (c) => S.sabe.every(([k, v]) => c.p.some(([a, b]) => a === k && b === v)));
  if (S.k === 'conta') return acha(S.c, (c) => S.fs.every((f) => { const q = { segue: c.segue > c.seg, famosa: c.seg > c.segue, nova: c.desde >= 2024, velha: c.desde < 2024, noite: c.h < 6, dia: c.h >= 6, pouco: c.posts < 50, muito: c.posts >= 50, par: c.posts % 2 === 0, impar: c.posts % 2 === 1, come: c.tipo === 0, bicho: c.tipo === 1 }; return q[f]; }));
  if (S.k === 'foto') return acha(S.p, (p) => { const c = LUGAR[p.cid]; return LUGAR[p.moeda].moeda === c.moeda && LUGAR[p.lingua].lingua === c.lingua && LUGAR[p.comida].comida === c.comida && p.diz === p.ceu; });
  if (S.k === 'fuso') return acha(S.op, (_, i) => (((S.h + S.dif[i]) % 24) + 24) % 24 === S.la);
  if (S.k === 'grupo') return acha(S.op, (_, x) => S.fs.filter(([k, a]) => ({ em: x === a[0], nao: x !== a[0], ou: a.includes(x), nem: !a.includes(x) })[k]).length === S.V);
  if (S.k === 'quadras') return Array.from({ length: S.N ** 2 }, (_, i) => i).filter((c) => !S.p.includes(c) && S.p.every((x, i) => Math.abs((c % S.N) - (x % S.N)) + Math.abs(Math.floor(c / S.N) - Math.floor(x / S.N)) === S.ds[i]));
  if (S.k === 'clone') return acha(S.j, (j) => !j.ruim.length);
  const ps = [...t(html.match(/<ul class="pistasV">.*?<\/ul>/)[0]).split('.').map((x) => x.trim()).filter(Boolean)], cor = (x) => S.l.findIndex((h) => h.cor === CAS[x.match(/casa (\w+)$/)?.[1]]);
  return acha(S.l, (h, i) => ps.every((x) => /^Tem um gato/.test(x) ? h.gato : /^Não tem gato/.test(x) ? !h.gato : /^É a que tem toldo/.test(x) ? h.toldo : /^Não tem toldo/.test(x) ? !h.toldo : /^Tem dois/.test(x) ? h.and === 2 : /baixinha/.test(x) ? h.and === 1 : /^Tem um vaso/.test(x) ? h.flor : /^Nada de flor/.test(x) ? !h.flor : /logo à direita/.test(x) ? i === cor(x) + 1 : /logo à esquerda/.test(x) ? i === cor(x) - 1 : /lugar à direita/.test(x) ? i > cor(x) : /lugar à esquerda/.test(x) ? i < cor(x) : /ponta/.test(x) ? i > 0 && i < S.l.length - 1 : true));
}
const conta = {}, combina = new Set(); let erros = 0;
for (let t = 0; t < N; t++) {
  const R = dados(`v${t}`), q = R.ate(GANGUE.length), passos = t % 4 ? 3 : 5, V = Z.nova(R, { q, por: ['prazo', 'errado', 'rival', 'busca', 'avulso'][t % 5], n: t % 3, perto: t % 2 ? TODAS.filter((c) => c.iso === 'br') : TODAS.slice(40, 90), passos }); if (!V) { mal(`não gerou (${t})`); continue; }
  const v = (x) => ({ vir: Z.mostra(V), rival: 'hugo', obj: t % 2 ? 'prender' : 'autenticar', mandado: t % 3 ? 2 : null }), L = {}; let h = Z.pagina(v(), true, L); if (/undefined|NaN|\[object/.test(h)) mal(`texto quebrado na abertura (${t})`); Z.joga(V, 'vai'); let fim; combina.add(V.S.map((s) => s.k).join());
  while (!fim) {
    const M = Z.mostra(V), S = M.S; conta[S.k] = (conta[S.k] || 0) + 1; if (JSON.stringify(M).includes('certa')) mal(`a resposta vazou em ${S.k}`); if (S.k === 'foto' && S.p.some((p) => p.f)) mal('o furo da foto vazou');
    h = Z.pagina(v(), true, L); if (/undefined|NaN|\[object/.test(h)) mal(`texto quebrado em ${S.k} (${t}): ${h.match(/.{40}(undefined|NaN|\[object).{40}/)?.[0]}`);
    const ok = resolve(S, h); if (ok.length !== 1 || ok[0] !== V.S[V.k].certa) { mal(`${S.k}: ${ok.length} respostas (${t}) ${JSON.stringify(ok)} ${V.S[V.k].certa}`); break; }
    if (t % 7 === 0 && V.bat > 1) { const op = { perfil: 4, conta: S.c?.length, foto: 3, fuso: 4, grupo: 4, quadras: S.N ** 2, clone: 3, rua: S.l?.length }[S.k], e = [...Array(op).keys()].find((i) => i !== ok[0] && !M.nao.includes(i) && !S.p?.includes?.(i)); Z.joga(V, e); erros++; if (!V.diz || V.diz.ok || /undefined|NaN/.test(V.diz.t)) mal(`errar não explicou em ${S.k}: ${V.diz?.t}`); if (erros < 9) console.log('  ', S.k, '→', V.diz.t); }
    fim = Z.joga(V, ok[0]);
  }
  if (fim && fim !== 'ok') mal('resolveu tudo e não acabou bem');
}
// os filmes novos, um por um, e o roteiro dos melhores momentos de cada capítulo
const F = await import(`../js/miragem/filmes.js${V}`), Y = await import(`../js/miragem/replay.js${V}`), { default: R } = await import(`../js/jogos/rastro.js${V}`), { CAPITULOS } = await import(`../js/miragem/campanha.js${V}`), B = F.cine; let quadros = 0;
for (const b of [...B.ENTREATOS.map((k) => ({ g: 'ENTRE', k })), { g: 'TRAILER', k: 'um' }, { g: 'CREDITOS', k: 'fim' }, ...['VIRADA', 'ABERTA'].flatMap((g) => Object.keys(B.PRATELEIRAS[g]).flatMap((k) => ['celular', 'normal', 'sombra'].map((e) => ({ g, k, e }))))]) for (const q of [3, 60, 120]) {
  const x = { cid: 'lisboa', h: 15, s: q * 7, q, t: 'o sino rachado', ...b }, r = B.roteiro(x); if (!r?.titulo || r.l.length < 3) mal(`filme ${b.g}.${b.k} sem roteiro`); r.l.forEach((_, i) => { quadros++; const h = F.tela({ filme: { tipo: 'cine', x, q: i } }, {}); if (/undefined|NaN|\[object/.test(h)) mal(`filme ${b.g}.${b.k}, quadro ${i}: ${h.match(/.{30}(undefined|NaN|\[object).{30}/)?.[0]}`); });
}
const fechos = {}; let viradas = 0;
CAPITULOS.forEach((c, cap) => { for (const nivel of ['facil', 'dificil']) { const e = R.criar(['A'], { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu' }); R.jogar(e, 'A', { cap }); let k = 0; while (!e.fim && ++k < 500) { try { R.jogar(e, 'A', R.bot(e, 'A', nivel)); } catch (x) { if (x.constructor.name !== 'Aviso') throw x; R.jogar(e, 'A', { espera: 1 }); } } const v = R.visao(e, 'A'), r = Y.roteiro(v, 'Bia'); if (v.virou) viradas++; fechos[r.fecho] = (fechos[r.fecho] || 0) + 1; const t = JSON.stringify([r.cenas, r.lance, r.nums, r.tesouro]); if (/undefined|NaN|null,"onde|<[a-z]/.test(t)) mal(`replay de ${c.id}: ${t.slice(0, 300)}`); if (v.meu !== 'ok' && !v.aberto) mal(`${c.id}: perdeu sem passar pela virada`); } });
// da mensagem no Quartel-General direto para o celular; e o que a história faz quando um chefão escapa
{ const { arruma } = await import(`../js/miragem/campanha.js${V}`), BASE = { casos: 30, selos: ['lima', 'paris'], soltas: [3, 13, 20].map((q, i) => ({ t: `a peça ${i}`, q, cid: 'paris', d: 20000, por: ['prazo', 'errado', 'rival'][i], foi: 'oslo' })) }; let car; globalThis.localStorage = { getItem: (k) => (k.startsWith('miragem-carreira') ? JSON.stringify(car) : null), setItem() {}, removeItem() {} };
  const guarda = { ler: () => car, por: (_, x) => { car = x; } }, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'agencia' }, ctx = (local = {}) => ({ eu: 'A', local, guarda, depois() {}, efeito() {}, avisar() {}, redesenhar() {} }), limpo = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, ''), olha = (v, L, n) => { const h = limpo(R.desenhar(v, ctx(L))); if (/undefined|NaN|\[object/.test(h)) mal(`${n}: ${h.match(/.{40}(undefined|NaN|\[object).{20}/)?.[0]}`); return h; };
  for (let q = 0; q < 60; q++) for (const vence of [true, false]) {
    car = arruma(structuredClone(BASE)); const e = R.criar(['A'], op), i = q % 3; if (!olha(R.visao(e, 'A'), {}, 'quartel').includes('recadoQ')) mal('faltou o recado no quartel'); R.jogar(e, 'A', { rastro: i }); const T = e.times.todos; if (!T.vir || e.fim) { mal('o rastro não abriu'); continue; } olha(R.visao(e, 'A'), {}, 'rastro'); R.jogar(e, 'A', { vira: 'vai' }); let k = 0; while (!e.fim && ++k < 9) { R.jogar(e, 'A', { vira: vence ? T.vir.S[T.vir.k].certa : 'larga' }); }
    const v = R.visao(e, 'A'); if ((v.meu === 'ok') !== vence) mal('rastro acabou do avesso'); R.terminou(v, { eu: 'A' }, guarda); olha(v, { passouF: true }, 'jornal do rastro'); if (car.soltas.length !== (vence ? 2 : 3)) mal(`peças à solta: ${car.soltas.length}`);
  }
  for (const id of ['numeroquatro', 'numerotres', 'numerodois', 'olhos', 'oavesso', 'ab', 'depois', 'quarteto', 'pirataseco', 'chaparadois', 'seispaises', 'luz']) for (const vence of [true, false]) {
    car = arruma({ casos: 40, selos: ['lima'] }); const cap = CAPITULOS.findIndex((c) => c.id === id), e = R.criar(['A'], op); R.jogar(e, 'A', { cap }); let k = 0; while (!e.times.todos.vir && !e.fim && ++k < 900) { const T = e.times.todos; try { R.jogar(e, 'A', T.rede?.escolhe ? R.bot(e, 'A', 'facil') : T.impr ? { impr: 'espera' } : T.leilao ? { mand: (e.caso.culpado + 1) % 8 } : { espera: 1 }); } catch (x) { if (x.constructor.name !== 'Aviso') throw x; R.jogar(e, 'A', R.bot(e, 'A', 'facil')); } }
    const T = e.times.todos; if (!T.vir) { if (!e.fim?.venceu.length) mal(`${id}: sem virada`); continue; } R.jogar(e, 'A', { vira: 'vai' }); while (!e.fim) R.jogar(e, 'A', { vira: vence ? T.vir.S[T.vir.k].certa : 'larga' }); const v = R.visao(e, 'A'), C = CAPITULOS[cap]; R.terminou(v, { eu: 'A' }, guarda); const h = olha(v, { passouF: true }, `jornal de ${id}`);
    if (vence ? !car.est[id] : !car.pass.includes(id) || !h.includes('Caso em aberto')) mal(`${id}: ${vence ? 'virou' : 'perdeu'} e a carreira não soube`); if (!vence && C.culpado !== undefined && C.obj === 'prender' && !!car.cad.l.includes(C.culpado) !== Z.ENTREGA.has(id)) mal(`${id}: chefão no lugar errado`); if (vence && v.bando && (v.bando.presos ? v.bando.presos.length : v.bando.pegos.length + 1) !== v.bando.n) mal(`${id}: virou e faltou gente do bando`); if (/outra agência|Agência Polar|terminou o caso/i.test(h)) mal(`${id}: alguém resolveu no lugar da pessoa`);
  }
}
console.log(`${quadros} quadros de filmes novos; replays`, fechos, `${viradas} de virada`);
console.log(`${N} caçadas, ${combina.size} combinações de etapas, ${erros} erros explicados.`, conta); console.log(ruim ? `${ruim} problemas` : 'tudo certo'); process.exit(ruim ? 1 : 0);
