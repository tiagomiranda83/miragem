// Rastro digital: o caso que se resolve só pelo celular. Cinco etapas da virada, em fila: o perfil, a cidade de ontem, a
// de hoje e o lugar exato, com um flagrante no fim. Sem relógio, sem viagem e sem ninguém invadindo nada.
import { erro } from '../util.js?v=814ad8f3';
import { GANGUE, dados } from '../miragem/caso.js?v=814ad8f3';
import { LUGAR, TODAS, noLugar } from '../miragem/imaginario.js?v=814ad8f3';
import { NIVEIS, novaPeca, premia, topo } from '../miragem/especial.js?v=814ad8f3';
import { ELENCO } from '../miragem/arte.js?v=814ad8f3';
import { retrato } from '../cenario.js?v=814ad8f3';
import { liga } from '../miragem/ajustes.js?v=814ad8f3';
import * as F from '../miragem/filmes.js?v=814ad8f3';
import * as Z from '../miragem/virada.js?v=814ad8f3';

const maiu = (s) => s[0].toUpperCase() + s.slice(1);
// o que se aprende com cada caso: vale para quem joga e para quem já tem celular
const DICA = ['Foto de viagem, só depois de voltar. Quem posta onde está, na hora em que está, conta para todo mundo.', 'Antes de acreditar numa foto, procure a coisa que não combina: a hora, o dinheiro, a língua, a sombra.', 'Conta nova, com pouca gente e muita pressa? Desconfie, mesmo quando ela elogia.', 'Três fontes dizendo a mesma coisa valem mais que uma dizendo três vezes.', 'Ver o que é público é investigar. Entrar na conta dos outros é crime. A diferença é essa.'];
export default {
  id: 'posts', nome: 'Rastro digital', cor: '#5f8fd0', min: 1, max: 7, semPc: true, aparelho: true,
  resumo: 'Uma peça sumiu, e quem levou não resistiu: postou. Ache o perfil, a cidade e a porta, só com o que é público.',
  regras: ['São cinco etapas, e cada uma tem uma resposta só. Tudo o que é preciso está na tela.', 'Não há relógio. Há bateria: cada erro gasta uma barra, e o jogo explica por que aquela resposta não servia.', 'Nada aqui depende de som.', 'Ninguém invade nada: só se olha o que qualquer pessoa pode ver.'],
  opcoes: [NIVEIS],
  criar(js, op) { const s = `${Math.random()}`, R = dados(s), nivel = [0, 1, 2].includes(op.nivel) ? op.nivel : 1, q = R.um(GANGUE.map((_, i) => i).filter((i) => GANGUE[i].num === undefined && i !== 7)), cid = R.um(TODAS.filter((c) => c.tesouro && !c.imag)).id, V = Z.nova(R, { q, por: 'avulso', n: nivel, longe: [cid], passos: 5 }); V.k = 0; return { js, nivel, q, cid, V, s: R.ate(900), fase: 'caso' }; },
  vez: (e) => e.js,
  jogar(e, pid, m) { if (m.vira === undefined || e.fim) erro('Escolha uma das opções.'); const r = Z.joga(e.V, m.vira); if (r === 'ok') e.fim = { venceu: [...e.js], texto: 'Achado pelo celular!' }; else if (r === 'fim') e.fim = { venceu: [], texto: 'A conta saiu do ar!' }; },
  visao(e) { const fim = !!e.fim; return { js: e.js, nivel: e.nivel, cid: e.cid, s: e.s, vir: fim ? null : Z.mostra(e.V), rastroS: true, obj: 'prender', mandado: null, rival: 'hugo', q: fim ? e.q : null, dest: fim ? e.V.dest : null, errou: e.V.errou || 0, ok: fim ? e.fim.venceu.length > 0 : null, fim: e.fim || null }; },
  pontos: () => null, denovo: () => 'Outro rastro', status: () => '',
  musica: (v) => (v.fim ? { nome: v.ok ? 'triunfo' : 'casa', sem: v.s } : { nome: v.cid, sem: v.s, hora: 20, tempo: 'sol', fundo: LUGAR[v.cid].fundo }),
  terminou(v) { if (v.ok) premia('posts', v.cid); },
  tecla(ctx, v, k) { if (!ctx.local.filme) return false; if (k === 'Escape') F.acoes.ffecha(ctx); else if (k === 'ArrowRight') F.acoes.fvai(ctx, 1); else if (k === 'ArrowLeft') F.acoes.fvai(ctx, -1); else return false; return true; },
  desenhar(v, ctx) {
    const L = ctx.local, alto = topo(v.cid, 20, 'Rastro digital', `Sumiu ${LUGAR[v.cid].tesouro}, ${noLugar.em(LUGAR[v.cid])}`), filme = F.tela(L, v);
    if (!v.fim) return `<div class="especialE postsE">${v.vir.k ? '' : alto}${Z.pagina(v, v.js.includes(ctx.eu), L)}</div>${filme}`;
    const s = GANGUE[v.q], b = { g: 'VIRADA', k: ['aovivo', 'selfie', 'entrega', 'bateria', 'autografo', 'wifi', 'filtro'][v.s % 7], e: ['celular', 'jornal', 'quadrinho', 'futebol', 'normal'][v.s % 5], cid: v.dest, q: v.q, t: LUGAR[v.cid].tesouro, h: 20, s: v.s };
    return `<div class="rastro especialE postsE">${alto}<section class="papel"><h3>${v.ok ? `Era ${s.nome}, ${noLugar.em(LUGAR[v.dest])}.` : 'A bateria acabou, e a conta sumiu.'}</h3><div class="balao">${retrato(s)}<p><b>${s.nome}</b>“${v.ok ? ['Apaga! Apaga! Como é que apaga?', 'Mas a foto ficou boa, não ficou?', 'Eu só tinha doze seguidores. Três eram vocês.', 'Foi o filtro que me entregou.'][v.s % 4] : ['Ninguém me acha. Vou postar sobre isso.', 'Troquei o chapéu e o nome. O chapéu ficou melhor.', 'Obrigado pela curtida sem querer!'.replace('Obrigado', s.ele ? 'Obrigado' : 'Obrigada')][v.s % 3]}”</p></div>
      <p>${v.ok ? `${maiu(LUGAR[v.cid].tesouro)} volta hoje para casa. Foram cinco etapas${v.errou ? '' : ', sem gastar uma barra de bateria'}.` : `Quem estava com a peça era ${s.nome}. Fica para o próximo rastro: gente assim sempre posta de novo.`}</p>
      <div class="balao">${retrato(ELENCO.cacau)}<p><b>${ELENCO.cacau.nome}</b>“${DICA[v.s % DICA.length]}”</p></div>${v.ok ? novaPeca() : ''}${v.ok && liga('filmes') ? `<button class="filmeJ" data-livre="1" data-a="cena4" data-x="${encodeURIComponent(JSON.stringify(b))}" data-k="cena4"><i>▶</i><span><b>${F.cine.titulo(b)}</b><small>Como foi a prisão. Sem som, com legenda.</small></span></button>` : ''}</section></div>${filme}`;
  },
  acoes: { ...F.acoes, ...Z.acoes, cena4(ctx, x) { F.abre(ctx, 'cine', JSON.parse(decodeURIComponent(x))); } },
};
