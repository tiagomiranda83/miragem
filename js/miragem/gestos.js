// A criança que não fala, só faz gestos. Cada gesto diz uma verdade sobre a próxima cidade, e a legenda conta o que ela fez:
// dá para resolver só lendo, ou só olhando. Usado pela cena `gestos` de cenas.js.
import { ponto } from '../dados/mapa.js?v=1abdb575';
import { semAcento } from '../util.js?v=1abdb575';
import { LUGAR } from './imaginario.js?v=1abdb575';
import { transporte } from './mundo.js?v=1abdb575';
import { letras } from './caso.js?v=1abdb575';

const D = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`, T = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, O = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const lado = (de, x) => { const a = ponto(...LUGAR[de].c), b = ponto(...LUGAR[x].c); return [b[0] - a[0], b[1] - a[1]]; };
export const PAISAGEM = { mar: 'à beira-mar', deserto: 'no deserto', gelo: 'na terra do frio', serra: 'na montanha', floresta: 'no meio do verde', cidade: 'cidade grande', savana: 'na savana' };
const LADO = { norte: ['para cima, no mapa', (d) => -d[1]], sul: ['para baixo, no mapa', (d) => d[1]], leste: ['para a direita, no mapa', (d) => d[0]], oeste: ['para a esquerda, no mapa', (d) => -d[0]] };
const NUM = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove', 'vinte'];
// cada gesto: que valor tem em cada cidade, e o que a criança faz
export const GESTO = {
  chao: { de: (y) => LUGAR[y].fundo, diz: (x) => ({ mar: 'Faz ondinhas com a mão e tapa o nariz.', deserto: 'Enxuga a testa e anda como quem pisa em areia fofa.', gelo: 'Treme inteira e assopra as mãos.', serra: 'Sobe degraus que não existem e finge perder o fôlego.', floresta: 'Vira árvore, com os braços feito galhos, e depois um macaco.', cidade: 'Buzina no ar e desvia de gente invisível.', savana: 'Estica o pescoço e mastiga folhas lá no alto.' })[x], ver: (y) => PAISAGEM[LUGAR[y].fundo] },
  letras: { de: (y) => letras(y), diz: (x) => `Escreve no ar e conta nos dedos: ${NUM[x] || x} letras.`, ver: (y) => `${letras(y)} letras` },
  modo: { de: (y, cid) => transporte(cid, y).modo, diz: (x) => ({ aviao: 'Abre os braços e corre em curva, feito avião.', trem: 'Puxa um apito e mexe os cotovelos, feito trem.', barco: 'Rema, rema e quase cai do banquinho.', carro: 'Gira um volante e faz “bi-bi” sem som.', onibus: 'Segura numa barra e balança nas curvas, feito ônibus.' })[x], ver: (y, cid) => ({ aviao: 'de avião', trem: 'de trem', barco: 'de barco', carro: 'de carro', onibus: 'de ônibus' })[transporte(cid, y).modo] },
  lado: { de: (y, cid) => { const d = lado(cid, y); return Math.abs(d[0]) > Math.abs(d[1]) ? (d[0] > 0 ? 'leste' : 'oeste') : d[1] > 0 ? 'sul' : 'norte'; }, diz: (x) => `Pega o mapa e aponta: ${LADO[x][0].split(',')[0]}.`, ver: (y, cid) => LADO[GESTO.lado.de(y, cid)][0].replace(', no mapa', '') },
  inicial: { de: (y) => semAcento(LUGAR[y].nome)[0], diz: (x) => `Desenha no ar uma letra enorme: ${x}.`, ver: () => '' },
};
export const bate = ([k, x], y, cid) => GESTO[k].de(y, cid) === x;
// o lado só vale quando se vê bem no mapa, em todas as opções
const claroNoMapa = (ops, cid) => ops.every((y) => { const d = lado(cid, y).map(Math.abs); return Math.max(...d) > 1.5 * Math.min(...d) && Math.max(...d) > 3; });
export function sorteia(R, { voos, vai, cid, nivel }) {
  const op = R.mistura(voos), ks = ['chao', 'letras', 'modo', ...(claroNoMapa(op, cid) ? ['lado'] : []), ...(nivel < 3 ? ['inicial'] : [])]; if (op.length < 3) return null; let melhor = null;
  for (let q = 0; q < 40; q++) {
    const gs = R.mistura(ks).slice(0, 3).map((k) => [k, GESTO[k].de(vai, cid)]), resta = (l) => op.filter((y) => l.every((x) => bate(x, y, cid))).length;
    if (resta(gs) !== 1) continue; const sozinhos = gs.filter((x) => resta([x]) === 1).length; if (!melhor || sozinhos < melhor.s) melhor = { s: sozinhos, gs }; if (!sozinhos) break;
  }
  return melhor && { op, certa: op.indexOf(vai), gs: melhor.gs, de: cid, ar: R.ate(60) };
}
export const POR_QUE = ['A única testemunha tem seis anos e a boca cheia de paçoca. Falar, não fala. Mas faz.', 'Quem viu foi uma criança que perdeu os dois dentes da frente e hoje não abre a boca para ninguém.', 'A menina prometeu à avó que não fala com estranhos. Gesto, ela combinou, não é fala.', 'O menino gritou gol a manhã inteira e ficou sem voz. Sobraram as mãos.', 'É a vez dela no jogo de mímica, e ela não perde por nada. Nem por você.', 'A criança guarda segredo: só conta se você adivinhar.'];
// ---------- o desenho ----------
const PELE = ['#f0c4a0', '#c98a5e', '#8d5a3c', '#e2a877'], ROUPA = [['#e4576b', '#f2c65a'], ['#4b86b8', '#fffaf0'], ['#4f9a7a', '#ffe08a'], ['#8456bb', '#f7a8c4']];
const BR = { // braço esquerdo, braço direito (do ombro à mão), o que a imaginação desenha em volta e o movimento
  mar: ['M46 66L34 54 47 45', 'M74 66L92 74 104 66', T('M8 100q8-9 16 0t16 0M80 96q8-9 16 0t16 0M20 112q8-9 16 0t16 0', '#4b86b8', 4), 'boia'], deserto: ['M46 66L30 60 44 36', 'M74 66L88 78 92 92', O(98, 22, 11, '#f2b63a') + T('M98 4v-1M116 22h1M112 9l2-2M83 11l-2-2', '#f2b63a', 4) + D('M4 114q18-14 36 0z', '#e6bb80'), 'passeia'],
  gelo: ['M46 66L40 58 55 52', 'M74 66L80 58 65 52', T('M16 24v18M8 28l16 10M24 28L8 38M100 60v18M92 64l16 10M108 64l-16 10', '#7fb4e0', 3), 'treme'], serra: ['M46 66L36 78 30 68', 'M74 66L88 56 94 42', T('M66 116h14v-10h14V96h14', '#8a7a68', 4) + D('M4 116l16-30 14 30z', '#b9b0c4'), 'respira'],
  floresta: ['M46 66L30 50 34 32', 'M74 66L90 50 86 32', O(26, 28, 10, '#5f9a63') + O(38, 20, 9, '#74b076') + O(82, 20, 9, '#74b076') + O(95, 29, 10, '#5f9a63') + D('M4 92q10-14 18-6-6 2-10 12z', '#f2c94c'), 'sombrinha'], cidade: ['M46 66L30 70 22 60', 'M74 66L90 72 100 62', T('M10 46l-6-4M8 56H1M12 66l-6 4', '#d8433b', 3) + D('M92 40h7v14h-7zM101 30h8v24h-8zM84 46h6v8h-6z', '#9aa7bd'), 'respira'],
  savana: ['M46 66L34 78 44 88', 'M74 66L86 48 82 28', O(84, 16, 9, '#7d9a52') + O(97, 12, 9, '#93ad64') + O(92, 23, 7, '#7d9a52') + T('M100 20V60', '#8a6a4c', 4), 'respira'],
  letras: ['M46 66L32 56 28 40', 'M74 66L88 56 92 40', T('M28 40l-6-9M28 40l-1-11M28 40l5-10M92 40l-5-10M92 40l1-11M92 40l6-9', 'P', 4), 'respira'],
  aviao: ['M46 66L22 62 6 66', 'M74 66L98 62 114 66', T('M4 88h16M100 92h16M10 100h10', '#a9c4d3', 4) + D('M22 24q10-8 20 0z', '#e6eef4'), 'passeia'], trem: ['M46 66L34 80 48 84', 'M74 66L88 50 88 30', T('M88 28v-14', '#8a5a3c', 3) + O(20, 30, 6, '#cfd3d9') + O(30, 20, 8, '#dfe3e8') + T('M4 114h112', '#8a7a68', 3), 'respira'],
  barco: ['M46 66L34 80 24 88', 'M74 66L60 82 40 90', T('M14 78L52 104', '#8a5a3c', 5) + T('M4 112q8-8 16 0t16 0 16 0 16 0 16 0 16 0', '#4b86b8', 4), 'boia'], carro: ['M46 66L38 80 48 84', 'M74 66L82 80 72 84', `<circle cx="60" cy="86" r="14" fill="none" stroke="#3a3052" stroke-width="5"/>` + T('M104 88l8-3M104 96h9', '#d8433b', 3), 'respira'], onibus: ['M46 66L36 80 38 92', 'M74 66L88 48 84 24', T('M30 20H114M84 20v8', '#8b98ab', 5), 'sombrinha'],
  norte: ['M46 66L38 82 44 94', 'M74 66L82 46 80 24', D('M80 2l9 14H71z', '#d8433b'), 'respira'], sul: ['M46 66L38 82 44 94', 'M74 66L92 76 92 92', D('M92 116l9-14H83z', '#d8433b'), 'respira'], leste: ['M46 66L38 82 44 94', 'M74 66L92 64 104 64', D('M120 64l-13 9V55z', '#d8433b'), 'respira'], oeste: ['M46 66L28 64 16 64', 'M74 66L82 82 76 94', D('M0 64l13 9V55z', '#d8433b'), 'respira'],
  inicial: ['M46 66L38 82 44 94', 'M74 66L90 56 98 42', '', 'respira'],
};
export function desenho([k, x], ar) {
  const s = PELE[ar % 4], [c, c2] = ROUPA[(ar >> 2) % 4], [a, b, volta, mexe] = BR[k === 'letras' || k === 'inicial' ? k : x], extra = k === 'letras' ? `<text x="60" y="17" text-anchor="middle" font-size="21" font-weight="800" fill="#6a4aa8">${x}</text>` : k === 'inicial' ? `<text x="99" y="38" text-anchor="middle" font-size="40" font-weight="800" fill="none" stroke="#6a4aa8" stroke-width="2.4" stroke-dasharray="4 3">${x}</text>` : '';
  const mao = (d) => { const n = d.trim().split(/[ L]/); return O(+n.at(-2), +n.at(-1), 4.6, s); }, tranca = ar % 2;
  return `<svg viewBox="0 0 120 120" aria-hidden="true">${volta.replaceAll('"P"', `"${s}"`)}${extra}<g class="mv ${mexe}">${tranca ? T('M46 40Q36 46 38 58M74 40Q84 46 82 58', '#4a2f20', 6) : ''}${T('M54 92V111M66 92V111', '#3b4a6b', 8)}${T('M52 114h4M64 114h4', '#d8433b', 6)}${D('M46 62q14-7 28 0l3 32H43z', c)}${D('M45 78h30l.7 6H44.300z', c2)}${T(a, c, 7)}${T(b, c, 7)}${mao(a)}${mao(b)}${O(60, 42, 17, s)}${tranca ? D('M42 42q0-21 18-21t18 21q-6-12-18-12T42 42z', '#4a2f20') : D('M42 38q0-18 18-18t18 18z', c2) + D('M72 36h15q2 4-2 5H72z', c2)}${O(54, 43, 2, '#2b2338')}${O(66, 43, 2, '#2b2338')}${T(k === 'chao' && x === 'gelo' ? 'M55 52q2-3 5 0t5 0' : 'M55 50q5 5 10 0', '#8a4030', 2)}${O(49, 48, 2.6, 'rgba(228,87,107,.35)')}${O(71, 48, 2.6, 'rgba(228,87,107,.35)')}</g></svg>`;
}
