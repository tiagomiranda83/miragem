// O dia que sumiu: um tombo bobo, um galo na testa e algumas horas de branco. Com o que ficou nos bolsos, a pessoa põe o
// próprio dia em ordem e descobre onde deixou a mala. Tudo se resolve lendo: a ordem é uma só, e nada custa nada.
import { erro, esc, inteiro, jm, seq } from '../util.js?v=0948fecd';
import { dados } from '../miragem/caso.js?v=0948fecd';
import { LUGAR, TODAS, noLugar } from '../miragem/imaginario.js?v=0948fecd';
import { NIVEIS, estrelas, notaDe, novaPeca, premia, topo } from '../miragem/especial.js?v=0948fecd';
import { G, T, gente } from '../miragem/luxo.js?v=0948fecd';
import * as F from '../miragem/filmes.js?v=0948fecd';
import { liga } from '../miragem/ajustes.js?v=0948fecd';
import { ELENCO } from '../miragem/arte.js?v=0948fecd';
import { retrato } from '../cenario.js?v=0948fecd';

// [sinal, lugar, artigo do lugar, o que estava no bolso, a marca que o lugar deixa nas outras coisas, a lembrança, quem estava lá]
const PARADA = [
  ['🥐', 'padaria', 'a', 'saquinho de pão', 'farinha', 'você tomou café e provou o pão de queijo “só para conferir”. Conferiu quatro', 'Seu Nonô'],
  ['📚', 'biblioteca', 'a', 'ficha da biblioteca', 'poeira de livro', 'você leu o mesmo mapa três vezes. Estava de cabeça para baixo', 'Dona Lourdes'],
  ['🎨', 'ateliê', 'o', 'pincel', 'tinta azul', 'você ajudou a pintar uma parede e um gato que passava', 'Mestre Joca'],
  ['🎣', 'cais', 'o', 'anzol embrulhado', 'cheiro de peixe', 'você pescou uma bota. Do seu número', 'Capitão Tomé'],
  ['💈', 'barbearia', 'a', 'cartão da barbearia', 'fiapos de cabelo', 'você só entrou para perguntar as horas e saiu com outro penteado', 'Seu Valdir'],
  ['🍦', 'sorveteria', 'a', 'palito de sorvete', 'calda de morango', 'você pediu uma bola e ganhou três, porque sorriu bonito', 'Dona Creusa'],
  ['🌻', 'floricultura', 'a', 'pétala amarela', 'pólen', 'você espirrou em cinco tipos de flor, por ordem alfabética', 'Rosália'],
  ['🎠', 'parque', 'o', 'ficha do carrossel', 'grama', 'você deu uma volta no carrossel. A trabalho', 'Tio Bira'],
  ['🧵', 'costureira', 'a', 'botão dourado', 'linha vermelha', 'costuraram o seu bolso, que andava perdendo coisas', 'Dona Zefa'],
  ['🎷', 'coreto', 'o', 'partitura dobrada', 'graxa de trompete', 'você tocou triângulo com a banda. Uma nota só, mas com sentimento', 'Maestro Lino'],
  ['🧀', 'feira', 'a', 'casca de queijo', 'cheiro de queijo', 'você discutiu com um papagaio sobre o preço do queijo. Ele ganhou', 'Dona Iaiá'],
  ['🏺', 'museu', 'o', 'canhoto do ingresso', 'cera do assoalho', 'você elogiou um extintor, achando que era arte moderna', 'Guarda Otávio'],
  ['🐶', 'canil', 'o', 'biscoito de cachorro', 'pelo de cachorro', 'você passeou com seis cachorros. Ou eles com você', 'Doutora Bia'],
  ['🎟️', 'cinema', 'o', 'pipoca no bolso', 'manteiga de pipoca', 'você viu metade de um filme e inventou o final para os vizinhos', 'Seu Ari'],
];
// [o tombo, o desenho]
const TOMBO = [
  ['Pisou numa casca de banana. Sim, isso acontece mesmo.', '🍌'], ['Cumprimentou um passarinho e não viu o galho.', '🌳'], ['Foi segurar a porta para um gato e escorregou no tapete.', '🐈'], ['Uma bola de futebol pediu passagem. Você deu, com a testa.', '⚽'], ['Contou os degraus em voz alta e errou por um.', '🪜'], ['Sentou na rede. A rede girou.', '🪢'], ['Tentou patins emprestados. Eram muito animados.', '🛼'], ['A porta giratória girou mais do que o combinado.', '🚪'], ['Correu atrás do próprio chapéu e alcançou um poste.', '🎩'], ['Uma melancia rolou ladeira abaixo. Você pulou. Quase tudo.', '🍉'],
];
const HORAS = { 4: [8, 11, 14, 17], 5: [8, 10, 13, 15, 18], 6: [8, 10, 12, 14, 16, 18] }, o = (p) => `${p[2]} ${p[1]}`, do_ = (p) => `d${p[2]} ${p[1]}`, no = (p) => `n${p[2]} ${p[1]}`;
// cada pista: confere uma ordem (pos[i] é o lugar da coisa i) e diz isso por escrito
const PISTA = {
  hora: { bate: (p, i, x, n) => p[i] === x, diz: (P, i, x, n) => `Tem hora carimbada: ${HORAS[n][x]}h.` },
  depois: { bate: (p, i, x) => p[i] > p[x], diz: (P, i, x) => `Tem ${P[x][4]}: veio depois ${do_(P[x])}.` },
  logo: { bate: (p, i, x) => p[i] === p[x] + 1, diz: (P, i, x) => `Veio com o troco ${do_(P[x])}: foi logo em seguida.` },
  antes: { bate: (p, i, x) => p[i] < p[x], diz: (P, i, x) => `No verso, a sua letra: “mais tarde, passar ${no(P[x])}”.` },
  primeira: { bate: (p, i) => p[i] === 0, diz: () => 'No verso: “começando bem o dia!”. Foi a primeira parada.' },
  ultima: { bate: (p, i, x, n) => p[i] === n - 1, diz: () => 'Ainda estava na sua mão na hora do tombo. Foi a última parada.' },
  nemPonta: { bate: (p, i, x, n) => p[i] > 0 && p[i] < n - 1, diz: () => 'No verso: “nem começo nem fim, só o meio”.' },
};
export const batem = (ps, p, n) => ps.every(([k, i, x]) => PISTA[k].bate(p, i, x, n));
const PERM = {}; export const ordens = (n) => (PERM[n] ||= (function f(l) { return l.length < 2 ? [l] : l.flatMap((x, i) => f([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])); })(seq(n)));
export function monta(R, nivel) {
  const n = [4, 5, 6][nivel], P = R.mistura(PARADA).slice(0, n), pos = R.mistura(seq(n)), em = (q) => pos.indexOf(q); // pos[i]: em que hora do dia a coisa i entrou no bolso
  for (let t = 0; t < 3000; t++) {
    const ps = seq(n).map((i) => { const q = pos[i], antes = seq(n).filter((x) => pos[x] < q), dps = seq(n).filter((x) => pos[x] > q), op = [...(nivel < 2 ? [['hora', i, q]] : t > 1500 ? [['hora', i, q]] : []), ...(antes.length ? [['depois', i, R.um(antes)], ['logo', i, em(q - 1)], ['logo', i, em(q - 1)]] : [['primeira', i]]), ...(dps.length ? [['antes', i, R.um(dps)]] : [['ultima', i]]), ...(q && q < n - 1 && nivel ? [['nemPonta', i]] : [])]; return R.um(op); });
    if (ps.filter(([k]) => k === 'hora').length > 2 - (nivel > 0)) continue; if (ordens(n).filter((p) => batem(ps, p, n)).length !== 1) continue;
    const mala = 1 + R.ate(n - 2); return { n, P, pos, ps, mala }; // a mala ficou na parada `mala`: até ali ela aparece, depois não
  }
  return monta(R, Math.max(0, nivel - 1));
}
const COM = ['“Volumes: uma mala”, diz o papel.', 'Na foto, a mala está do seu lado.', 'A mala levou um adesivo.', 'Cobraram um lugar a mais, para a mala.'], SEM = ['“Volumes: nenhum”, diz o papel.', 'Na foto, as suas mãos estão livres.', 'Você saiu assobiando, sem peso nenhum.', 'Perguntaram: “Cadê a mala?” Você piscou.'];
const passo = (e) => { const s = e.ordem.indexOf(null); return s; };
const quem = (v) => (v.js.length > 1 ? 'vocês' : 'você');
const abertura = (v) => ({ titulo: 'O tombo', l: [{ c: v.cid, h: 17, cam: 'a', txt: `Fim de tarde, ${noLugar.em(LUGAR[v.cid])}. Você anda, de bem com a vida, com os bolsos cheios.` }, { c: v.cid, h: 17, cam: 'z', frente: G(330, 372, 2.6, `<g transform="rotate(-62 0 -8)">${gente({ cor: 2, pose: 2, fio: 1 })}</g>`, 'sombrinha') + `<text x="520" y="350" font-size="92" class="mv respira">${TOMBO[v.tombo][1]}</text>` + T('M250 250l-26-20M286 216l-12-32M330 206l4-34', '#fff', 7), txt: TOMBO[v.tombo][0] }, { c: v.cid, h: 18, cam: 'c', frente: G(400, 376, 2.8, gente({ cor: 2, pose: 0, fio: 1 }) + T('M-8-57h16', '#fffaf0', 4)) + [[330, 196], [400, 170], [470, 196], [364, 150], [440, 148]].map(([x, y], i) => `<text x="${x}" y="${y}" font-size="38" class="mv brilho" text-anchor="middle">${i % 2 ? '⭐' : '💫'}</text>`).join(''), txt: 'Dona Dalva, do posto, olhou e deu risada: “É só um galo. A memória volta até o jantar.” Mas onde ficou a mala?' }] });
const final = (v) => ({ titulo: 'O dia inteiro de volta', l: [...v.ordem.map((i, s) => ({ c: v.cid, h: HORAS[v.n][s], cam: s % 2 ? 'b' : 'a', frente: `<text x="400" y="330" font-size="150" text-anchor="middle" class="mv respira">${v.P[i][0]}</text>` + (s <= v.mala ? `<text x="560" y="350" font-size="80">🧳</text>` : ''), txt: `Às ${HORAS[v.n][s]}h, ${no(v.P[i])}, ${v.P[i][5]}.` })), { c: v.cid, h: 19, cam: 'c', frente: `<text x="400" y="330" font-size="140" text-anchor="middle" class="mv respira">🧳</text>`, txt: `A mala ficou ${no(v.P[v.ordem[v.mala]])}, com ${v.P[v.ordem[v.mala]][6]}. Dentro dela, ${LUGAR[v.cid].tesouro}.` }] });
export default {
  id: 'lapso', nome: 'O dia que sumiu', cor: '#e8a23c', min: 1, max: 7, semPc: true, aparelho: true,
  resumo: 'Um tombo bobo, um galo na testa, e o dia de hoje virou um branco. Remonte tudo com o que ficou nos seus bolsos.',
  regras: ['Toque nas coisas na ordem em que elas foram parar no bolso. Cada uma conta alguma coisa sobre a hora.', 'Tocar numa coisa que já está na linha do tempo devolve ela para a mesa.', 'Conferir mostra o que está no lugar certo. Não há relógio nem castigo: errar só custa estrela.', 'Com o dia em ordem, descubra em que parada ficou a mala.', 'Aqui é brincadeira. Na vida de verdade, quem bate a cabeça procura um médico.'],
  opcoes: [NIVEIS],
  criar(js, op) { const s = `${Math.random()}`, R = dados(s), nivel = [0, 1, 2].includes(op.nivel) ? op.nivel : 1, m = monta(R, nivel); return { js, n: m.n, nivel, cid: R.um(TODAS.filter((c) => c.tesouro)).id, P: m.P, pos: m.pos, ps: m.ps, mala: m.mala, tombo: R.ate(TOMBO.length), q: R.ate(40), ordem: seq(m.n).map(() => null), presa: [], erros: 0, fase: 'bolsos', foi: [] }; },
  vez: (e) => e.js,
  jogar(e, pid, m) {
    if (e.fase === 'bolsos') {
      if (m.poe !== undefined) { if (!inteiro(m.poe, e.n)) erro('Escolha uma coisa da mesa.'); if (e.ordem.includes(m.poe)) erro('Essa já está na linha do tempo.'); e.ordem[passo(e)] = m.poe; e.nota = null; return; }
      if (m.tira !== undefined) { if (!inteiro(m.tira, e.n) || e.ordem[m.tira] === null) erro('Aí não há nada.'); if (e.presa.includes(m.tira)) erro('Essa já está no lugar certo.'); e.ordem[m.tira] = null; e.nota = null; return; }
      if (m.confere) { if (e.ordem.includes(null)) erro('Complete a linha do tempo primeiro.'); const certas = seq(e.n).filter((s) => e.pos[e.ordem[s]] === s); if (certas.length === e.n) { e.fase = 'mala'; e.nota = null; return 'A memória voltou! Falta a mala.'; } e.erros++; e.presa = certas; e.nota = certas.length; e.ordem = e.ordem.map((i, s) => (certas.includes(s) ? i : null)); return certas.length ? `${certas.length} no lugar certo. O resto voltou para a mesa.` : 'Nenhuma no lugar. Leia as marcas com calma.'; }
      erro('Agora é hora de pôr as coisas em ordem.');
    }
    if (!inteiro(m.onde, e.n) || e.foi.includes(m.onde)) erro('Escolha uma parada.'); if (m.onde !== e.mala) { e.erros++; e.foi.push(m.onde); return 'Cacau foi lá e voltou de mãos vazias. Olhe de novo quem ainda estava com a mala.'; }
    e.fim = { venceu: [...e.js], texto: 'O dia voltou inteiro!' };
  },
  // a tela nunca recebe a ordem certa nem a parada da mala antes da hora
  visao(e) { const fim = !!e.fim, dia = e.fase !== 'bolsos'; return { js: e.js, n: e.n, nivel: e.nivel, cid: e.cid, P: e.P, ps: e.ps, tombo: e.tombo, q: e.q, ordem: e.ordem, presa: e.presa, nota: e.nota ?? null, erros: e.erros, fase: e.fase, foi: e.foi, com: dia ? seq(e.n).map((s) => s <= e.mala) : null, mala: fim ? e.mala : null, fim: e.fim || null }; },
  pontos: () => null, denovo: () => 'Outro tombo', status: (v) => (v.fim ? '' : v.fase === 'mala' ? 'Onde ficou a mala?' : 'Ponha o seu dia em ordem'),
  musica: (v) => (v.fim ? { nome: 'triunfo', sem: v.q } : { nome: v.cid, sem: v.q, hora: 17, tempo: 'sol', fundo: LUGAR[v.cid].fundo }),
  terminou(v) { premia('lapso', notaDe(v.erros), v.cid); },
  tecla(ctx, v, k) { if (!ctx.local.filme) return false; if (k === 'Escape') F.acoes.ffecha(ctx); else if (k === 'ArrowRight') F.acoes.fvai(ctx, 1); else if (k === 'ArrowLeft') F.acoes.fvai(ctx, -1); else return false; return true; },
  desenhar(v, ctx) {
    const L = ctx.local, comF = liga('filmes'), h = HORAS[v.n], falta = v.ordem.indexOf(null);
    const alto = topo(v.cid, 17, 'O dia que sumiu', `${LUGAR[v.cid].nome}, ${LUGAR[v.cid].pais}`), filme = F.tela(L, v), fala = (t) => `<blockquote class="falaE">${retrato(ELENCO.cacau)}<p>${t}</p></blockquote>`;
    const linha = `<ol class="linhaE" style="--n:${v.n}" aria-label="Linha do tempo">${v.ordem.map((i, s) => `<li class="${v.presa.includes(s) || v.fase !== 'bolsos' ? 'certaE' : i === null ? (s === falta ? 'agoraE' : '') : 'cheiaE'}">${i === null ? `<span aria-label="Vaga das ${h[s]} horas">?</span>` : `<button data-k="s${s}" ${v.fase === 'bolsos' && !v.presa.includes(s) ? `data-m="${jm({ tira: s })}"` : 'disabled'} aria-label="${esc(v.P[i][3])}, às ${h[s]} horas">${v.P[i][0]}</button>`}<small>${h[s]}h</small></li>`).join('')}</ol>`;
    if (v.fim) { const p = v.P[v.ordem[v.mala]]; return `<div class="rastro especialE">${alto}<section class="papel">${estrelas(notaDe(v.erros))}<h3>A mala estava ${no(p)}, com ${p[6]}.</h3><p>Dentro dela, ${LUGAR[v.cid].tesouro}, sem um arranhão. O seu galo também está ótimo.</p>${linha}<ul class="diaE">${v.ordem.map((i, s) => `<li><b>${h[s]}h</b> ${v.P[i][0]} ${v.P[i][5][0].toUpperCase()}${v.P[i][5].slice(1)}.</li>`).join('')}</ul>${novaPeca()}${comF ? '<button class="bt claro" data-a="filme" data-x="feito:fim" data-livre="1" data-k="ffim">▶ Ver o dia inteiro<small>sem som, com legenda</small></button>' : ''}</section></div>${filme}`; }
    if (v.fase === 'mala') return `<div class="rastro especialE">${alto}<section class="papel">${fala(`Agora lembrei de tudo por ${quem(v)}! Quer dizer, quase: a mala saiu com você de manhã. Em que parada ela ficou?`)}${linha}<ul class="paradasE">${v.ordem.map((i, s) => `<li><button data-k="o${s}" class="${v.foi.includes(s) ? 'viuQ' : ''}" ${v.foi.includes(s) ? 'disabled' : `data-m="${jm({ onde: s })}"`}><i>${v.P[i][0]}</i><span><b>${h[s]}h, ${no(v.P[i])}</b><small>${v.com[s] ? COM[(v.q + s) % COM.length] : SEM[(v.q + s) % SEM.length]}</small></span></button></li>`).join('')}</ul></section></div>${filme}`;
    return `<div class="rastro especialE">${alto}<section class="papel">${fala(`${TOMBO[v.tombo][0]} Foi só um galo, mas ${quem(v)} não ${v.js.length > 1 ? 'lembram' : 'lembra'} do dia. Vamos pelos bolsos: toque nas coisas <b>na ordem em que aconteceram</b>.${comF ? ' <button class="filmeM" data-a="filme" data-x="feito:abre" data-k="fabre">▶ Ver o tombo</button>' : ''}`)}
      ${linha}${v.nota !== null ? `<p class="miudo">${v.nota ? 'O que ficou na linha está certo.' : 'Nada ficou no lugar desta vez.'} Tente outra ordem para o resto.</p>` : ''}
      ${falta < 0 ? `<button class="bt grande" data-k="confere" data-m="${jm({ confere: 1 })}">Conferir o meu dia</button>` : ''}
      <ul class="bolsoE">${v.P.map((p, i) => (v.ordem.includes(i) ? '' : `<li><button data-k="b${i}" data-m="${jm({ poe: i })}"><i>${p[0]}</i><span><b>${p[3][0].toUpperCase()}${p[3].slice(1)}, ${do_(p)}</b><small>${PISTA[v.ps[i][0]].diz(v.P, i, v.ps[i][2], v.n)}</small></span></button></li>`)).join('')}</ul></section></div>${filme}`;
  },
  acoes: { ...F.acoes, filme(ctx, x, v) { F.abre(ctx, 'feito', x.endsWith('fim') ? final(v) : abertura(v)); } },
};
