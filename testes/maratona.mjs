// A maratona: uma pessoa só, do zero, com tudo guardado entre um caso e outro: a escola, a história inteira na ordem,
// pedidos, intercâmbio, resgates e casos do dia pelo caminho. Desenha as telas a cada jogada e as salas a cada caso,
// e mede o que costuma estragar com o tempo: texto quebrado, tamanho do que fica guardado, demora do motor e repetição.
// Uso: node testes/maratona.mjs [voltas] [chance de errar] [1 = guarda e retoma no meio de cada caso]
import assert from 'node:assert/strict';
const loja = {}, L0 = { getItem: (k) => loja[k] ?? null, setItem(k, v) { loja[k] = String(v); }, removeItem(k) { delete loja[k]; } }; globalThis.localStorage = L0; globalThis.sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} };
{ // nada que o Safari de antes do iOS 16.4 recuse: um `(?<!` derruba o jogo inteiro nesses aparelhos
  const fs = await import('node:fs'), raiz = new URL('../js/', import.meta.url); for (const f of fs.readdirSync(raiz, { recursive: true })) if (String(f).endsWith('.js')) assert(!/\(\?<[!=]/.test(fs.readFileSync(new URL(String(f), raiz), 'utf8').replace(/^\s*\/\/.*$/gm, '')), `${f}: expressão que olha para trás`);
}
const VOLTAS = +process.argv[2] || 1, ERRA = +process.argv[3] || 0, RETOMA = process.argv[4] === '1'; process.argv[3] = 'so';
const { default: R, nomeDoCaso, ondeParou, chegaResto } = await import('../js/jogos/rastro.js'); await chegaResto(); const { joga } = await import('./regras.mjs');
const V = '?v=' + (await import('node:fs')).readFileSync(new URL('../js/jogos/rastro.js', import.meta.url), 'utf8').match(/\?v=(\w+)/)[1], de = (f) => import(`../js/miragem/${f}.js${V}`);
const { CAPITULOS, PEDIDOS, TEMPORADAS, arruma, proximoCap } = await de('campanha'), { ESCOLA } = await de('escola'), { ORDEM } = await de('intercambio');
const guarda = { ler: (k) => JSON.parse(loja[k] ?? 'null'), por(k, v) { loja[k] = JSON.stringify(v); return true; } }, car = () => arruma(guarda.ler('miragem-carreira')), op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' };
const semSvg = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/data-m="[^"]*"/g, ''), ruim = /undefined|NaN|\[object|>null<|\{peca\}|\{quem\}|\{cid\}| null |[?!]\.(?=[\s<])|[a-zà-ú]\.\.(?=[\s<])/, traco = /="[^"]*(undefined|NaN)[^"]*"/;
const erros = {}, anota = (t, onde) => { (erros[t] ||= []).push(onde); }, olha = (h, onde) => { const t = semSvg(h), m = t.match(ruim); if (m) anota(`texto: …${t.slice(Math.max(0, m.index - 70), m.index + 40).replace(/\s+/g, ' ')}`, onde); const s = h.match(traco); if (s) anota(`desenho: ${s[0].slice(0, 90)}`, onde); };
let telas = 0, k = 0, atual = ''; const loc = {}, ctx = (L = loc, novo = false) => ({ eu: 'A', local: L, novo, guarda, depois() {}, efeito() {}, nome: (p) => p, redesenhar() {}, avisar() {} });
const ABAS = ['cidade', 'mapa', 'caderno', 'suspeitos', 'almanaque', 'cidade']; let L = {}, aberto = null;
const jogar = R.jogar; let dentro = false;
R.jogar = function (e, pid, m) { // tudo o que o jogador simulado faz passa por aqui: depois de cada jogada, a tela
  if (dentro) return jogar.call(this, e, pid, m); dentro = true; try { const r = jogar.call(this, e, pid, m); if (e.fase === 'caso') { if (aberto !== e) { aberto = e; L = { viu: false }; } try { const v = R.visao(e, 'A'); L.aba = ABAS[k++ % ABAS.length]; olha(R.desenhar(v, ctx(L, true)), atual); L.viu = L.abriuT = true; L.hq = true; L.voo = null; telas++; } catch (x) { anota(`quebrou: ${x.message} ${(x.stack.split('\n')[1] || '').trim().slice(-70)}`, atual); } } return r; } finally { dentro = false; } };
const tempos = [], nomes = [], viagens = [], soma = { casos: 0, perdidos: 0 }, maior = {}; let pausas = 0;
function partida(nome, cria) {
  atual = nome; aberto = null; const t0 = performance.now(); let e; try { e = cria(); } catch (x) { anota(`não começou: ${x.message}`, nome); return null; } tempos.push([performance.now() - t0, nome]);
  nomes.push(nomeDoCaso(e)); olha(nomeDoCaso(e) + ondeParou(e), nome); viagens.push((e.etapas || [e.caso]).flatMap((c) => c.rota).join());
  if (RETOMA && !e.fim) { for (let i = 0; i < 3 && !e.fim; i++) { try { R.jogar(e, 'A', R.bot(e, 'A', 'dificil')); } catch { break; } } e = JSON.parse(JSON.stringify(e)); pausas++; } // sai no meio e volta depois
  try { joga(e, false, ERRA); } catch (x) { if (!(RETOMA && /ambígua/.test(x.message))) anota(`parou: ${x.message.slice(0, 120)} ${(x.stack.split('\n').find((s) => /\/js\//.test(s)) || '').trim().slice(-60)}`, nome); return null; }
  if (!e.fim) { anota('não acabou', nome); return null; }
  try { const v = R.visao(e, 'A'), l = {}; R.terminou(v, { ...ctx(l), eu: 'A' }, guarda); const J = R.desenhar(v, ctx(l)); olha(J, `${nome} (jornal)`); jornal(v, J, nome); soma.casos++; if (v.meu !== 'ok') soma.perdidos++; } catch (x) { anota(`fim: ${x.message} ${(x.stack.split('\n')[1] || '').trim().slice(-70)}`, nome); return null; }
  salas(nome); for (const c of Object.keys(loja)) maior[c] = Math.max(maior[c] || 0, loja[c].length); return e;
}
// o que o jornal conta bate com o que aconteceu: quem foi preso, com quem ficou a peça, e o que entrou no museu
const meias = { inteiro: 0, parte: 0, 'peça foi junto': 0 }; function jornal(v, J, nome) {
  const b = v.bando; if (!b?.jeito || v.meu !== 'ok') return; const t = J.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' '), falta = b.presos.length < b.n, longe = b.peca != null && !b.presos.includes(b.peca), c = car(); meias[longe ? 'peça foi junto' : falta ? 'parte' : 'inteiro']++;
  if (!b.presos.includes(v.culpado)) anota('o retrato é de quem não foi preso', nome); if (/\b1 de \d (já )?estão/.test(t)) anota('concordância: 1 estão', nome); if (longe !== c.soltas.some((x) => x.t === v.tesouro)) anota('a peça está em dois lugares', nome);
  if (longe ? !t.includes('sumiu do mapa com') || t.includes(`A Agência recuperou ${v.tesouro} `) || t.includes('Peça nova no museu') : !t.includes(`A Agência recuperou ${v.tesouro}`)) anota(`peça mal contada: ${t.slice(0, 400)}`, nome);
}
function salas(nome) { const e = R.criar(['A'], op), v = R.visao(e, 'A'); for (const sala of soma.casos % 5 ? ['historia', 'trofeus'] : ['historia', 'amigos', 'equipe', 'resgate', 'operacoes', 'museu', 'trofeus']) for (const estante of sala === 'trofeus' ? ['trofeus', 'patentes', 'passaporte', 'pratos', 'medalhas', 'cinema', 'mundo', 'album', 'acervo', 'diario', 'dias'] : ['']) { try { olha(R.desenhar(v, ctx({ sala, estante, pag: 0 })), `${nome} (sala ${sala} ${estante})`); telas++; } catch (x) { anota(`sala ${sala} ${estante}: ${x.message} ${(x.stack.split('\n')[1] || '').trim().slice(-70)}`, nome); } } }
const comeca = (m) => () => { const e = R.criar(['A'], op); R.jogar(e, 'A', m); return e; };
salas('primeira abertura'); ESCOLA.forEach((_, aula) => { for (let t = 0; t < 9 && !car().escola[aula]; t++) partida(`escola ${aula}`, comeca({ aula })); }); // quem não passa repete a lição
let dia = 1.7987e12, pais = 0;
for (let volta = 0; volta < VOLTAS; volta++) CAPITULOS.forEach((C, cap) => {
  if (!volta) { const p = proximoCap(car()); if (p !== cap && CAPITULOS[p].id !== C.id) anota('a história não abriu o capítulo seguinte', `${C.id} (abriu ${CAPITULOS[p]?.id})`); }
  partida(`${C.id}${volta ? ` volta ${volta + 1}` : ''}`, comeca({ cap }));
  if (cap % 5 === 2) { const p = PEDIDOS.findIndex((x, i) => x.temp <= C.temp && !car().est[x.id]); if (p >= 0) partida(`pedido ${PEDIDOS[p].id}`, comeca({ pedido: p })); }
  if (cap % 6 === 4) partida(`dia ${dia}`, () => R.criar(['A'], { ...op, tipo: 'dia' }, dia += 864e5));
  if (cap % 3 === 1 && pais < ORDEM.length * 2) { const iso = ORDEM[pais >> 1], n = pais % 2; pais++; partida(`intercâmbio ${iso}${n}`, comeca({ inter: iso, n })); }
  if (cap % 7 === 5) partida('sem fim', () => R.criar(['A'], { ...op, tipo: 'livre', nivel2: ['recruta', 'agente', 'lenda'][cap % 3] }));
  if (car().soltas.length > 2) partida('resgate', comeca({ resgate: car().soltas.length > 4 ? 'todas' : 0 }));
});
const c = car(), ordena = tempos.map(([t]) => t).sort((a, b) => a - b), q = Math.floor(tempos.length / 4), media = (l) => l.reduce((a, [t]) => a + t, 0) / l.length, pior = tempos.reduce((a, b) => (b[0] > a[0] ? b : a));
const iguais = nomes.filter((n, i) => nomes.slice(Math.max(0, i - 12), i).includes(n)).length, mesma = viagens.filter((n, i) => viagens.indexOf(n) !== i).length;
console.log(`${soma.casos} casos seguidos (${soma.perdidos} perdidos${pausas ? `, ${pausas} retomados no meio` : ''}), ${telas} telas; capítulos resolvidos ${CAPITULOS.filter((x) => c.est[x.id]).length} de ${CAPITULOS.length}, em aberto ${c.pass.length}`);
console.log(`começar um caso: ${media(tempos.slice(0, q)).toFixed(0)} ms no início, ${media(tempos.slice(-q)).toFixed(0)} ms no fim, mediana ${ordena[ordena.length >> 1].toFixed(0)}, pior ${pior[0].toFixed(0)} (${pior[1]})`);
if (process.env.V) nomes.forEach((n, i) => { if (nomes.slice(Math.max(0, i - 12), i).includes(n)) console.log('título repetido:', n); }); console.log(`títulos repetidos nos últimos 12: ${iguais}; viagens repetidas: ${mesma}; guardado no aparelho: ${Object.entries(maior).map(([a, b]) => `${a.replace('miragem-', '')} ${(b / 1024).toFixed(0)} KB`).join(', ')}`);
console.log('bandos', JSON.stringify(meias)); for (const [t, l] of Object.entries(erros)) console.log('ERRO', l.length, t, '|', [...new Set(l)].slice(0, 4).join(', ')); void TEMPORADAS;
if (mesma) viagens.forEach((n, i) => { const j = viagens.indexOf(n); if (j !== i) console.log('mesma viagem:', tempos[j][1], '=', tempos[i][1], n); }); assert.equal(mesma, 0); assert.equal(Object.keys(erros).length, 0); console.log('tudo certo');
