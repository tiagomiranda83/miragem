// Cinema, terceira bobina: o bando que se separa, os bandos que se juntam ou se traem, a formatura de cada patente e as
// marcas de quem foge (o xadrez, a salada de frutas, o palco). Mesma gramática das outras bobinas.
import { B, C, CHAO, D, O, POLICIA, Q, T, algema, ator, chao, confete, fundo, mar, mexe, nuvem, poe, povo, rep, some, vai } from './estudio.js?v=6a2f96e8';
import { HEROI } from './cinema2.js?v=6a2f96e8';
import { emblema, FAMILIAS } from './patentes.js?v=6a2f96e8';

const E = 1.25, Y = CHAO, P2 = '#fffaf0', X = '#2b2338';
const em = (svg, x, e = E, vira = false, y = Y) => poe(svg, x, y, e, 0, vira);
const anda = (svg, a, b, { y = Y, y2 = y, e = E, vira = b < a, ...o } = {}) => vai(poe(svg, 0, 0, e, 0, vira), [[a, y], [b, y2]], { foto: 1, jeito: 'linear', ...o });
const pol = (i, acao = 'corre', o = {}) => ator(POLICIA[i % 4], { acao, ...o }), heroi = (acao = 'para', o) => ator(HEROI, { acao, ...o });
const balao = (x, y, t, e = 1) => `<g class="falaE">${poe(`<g transform="scale(${Math.max(1, t.length / 10.5).toFixed(2)} 1)">${C.burburinho()}</g>` + `<text y="-24" text-anchor="middle" font-size="19" font-weight="800" fill="${X}">${t}</text>`, x, y, e)}</g>`;
const pum = (t, x, y, de = 2, e = 1, c) => `<g class="falaE">${some(vai(C.estouro(t, c), [[x, y, -20, 0.2 * e], [x, y, 8, 1.25 * e], [x, y, 0, e]], { dur: 0.5, espera: de, foto: 2 }), de)}</g>`;
const letra = (t, x, y, fs, c = P2, w = 900) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${c}">${t}</text>`;
const mesa = (x, l = 260, c = '#8a5230') => B(x - l / 2, 318, l, 14, c, 4) + T(`M${x - l / 2 + 22} 332V400M${x + l / 2 - 22} 332V400`, c, 9);
const gente = (n, s, acao = 'para', y = 392, e = 0.95) => rep(n, (i) => em(ator(povo(i + s), { acao: Array.isArray(acao) ? acao[i % acao.length] : acao }), 60 + i * (680 / Math.max(1, n - 1)), e, i % 2 === 1, y));

// ---------- o bando se separa ----------
export const RACHA = {
  portas: (z) => [
    [() => chao('#b5a894') + rep(z.todos.length, (i) => poe(B(-46, -150, 92, 150, ['#c9484f', '#3f8f7a', '#4f7fc0', '#c9962c'][i], 6) + O(30, -74, 5, '#ffd54a'), z.lugar(i), 372, 1.15)) + z.todos.map((p, i) => em(ator(p, { acao: 'para' }), z.lugar(i), 1.15)).join('') + em(balao(0, 0, 'No três!'), 400, 1, false, 120), `Plano genial ${z.doBando}: contar até três e correr, cada pessoa por uma porta.`],
    [() => chao('#b5a894') + z.todos.map((p, i) => anda(ator(p, { acao: 'corre' }), 400, i % 2 ? 900 : -100, { dur: 2.6, espera: i * 0.3, e: 1.2 })).join('') + pum('UM!', 400, 180, 0.1, 1), 'Ninguém combinou se era “no três” ou “depois do três”. Foi no um.'],
    [() => chao('#b5a894') + em(heroi('para'), 400) + rep(z.todos.length, (i) => poe(T('M0 0h70m-22-16l22 16-22 16', ['#c9484f', '#3f8f7a', '#4f7fc0', '#c9962c'][i], 9), 400 + [-150, 90, -60, 20][i], [250, 250, 130, 90][i], 1, [180, 0, 225, 315][i])), 'Agora são vários caminhos e um relógio só. Por quem você começa?', 'planta']],
  mapa: (z) => [
    [() => chao() + mesa(400, 340) + B(270, 286, 260, 34, '#f4e3b8', 3) + T('M290 300q40-16 70 4t80-4 60 2', '#c9484f', 4) + z.todos.map((p, i) => em(ator(p, { acao: 'aponta' }), z.lugar(i) + (i % 2 ? 60 : -60), 1.1, i % 2 === 1)).join(''), `O mapa da fuga, e em volta dele ${z.oBando}. Cada dedo aponta para um lado.`],
    [() => chao() + z.todos.map((p, i) => em(ator(p, { acao: 'rende' }), z.lugar(i), 1.15)).join('') + rep(z.todos.length, (i) => vai(D('M-40-24l70-8 12 40-76 16z', '#f4e3b8') + T('M-26 0l44-8', '#c9484f', 4), [[400, 230, 0], [z.lugar(i), 150, -20 + i * 20]], { dur: 1.6, foto: 1 })) + pum('RASG!', 400, 170, 1.2, 1), 'O mapa também tomou uma decisão.'],
    [() => chao() + z.todos.map((p, i) => anda(ator(p, { acao: 'anda', leva: D('M-14-8l24-4 6 16-28 6z', '#f4e3b8') }), z.lugar(i), i % 2 ? 860 : -60, { dur: 4, e: 1.15 })).join(''), 'Cada um levou o seu pedaço. Nenhum pedaço tem a parte que diz “você está aqui”.']],
  lanche: (z) => [
    [() => chao('#7fae74') + em(C.sol(), 690, 0.6, false, 80) + B(230, 372, 340, 30, '#e4576b', 4) + rep(6, (i) => B(230 + i * 58, 372, 28, 30, P2)) + z.todos.map((p, i) => em(ator(p, { acao: 'senta' }), z.lugar(i) - 10, 1.05, i % 2 === 1, 396)).join('') + em(C.bolo(), 400, 0.8, false, 378), `O ponto de encontro era um piquenique. Até no crime, ${z.oBando} almoça.`],
    [() => chao('#7fae74') + em(C.bolo(), 400, 1.1) + z.todos.map((p, i) => em(ator(p, { acao: 'aponta' }), 400 + (i % 2 ? 1 : -1) * (130 + 60 * Math.floor(i / 2)), 1.15, i % 2 === 1)).join('') + em(balao(0, 0, 'Esse pedaço é meu!'), 400, 1, false, 130), 'Sobrou um pedaço de bolo, e a amizade durou até ali.'],
    [() => chao('#7fae74') + em(C.bolo(), 400, 0.7) + em(C.pombo(), 440, 1.6) + z.todos.map((p, i) => anda(ator(p, { acao: 'corre' }), 400, i % 2 ? 880 : -80, { dur: 3, e: 1.1, espera: i * 0.3 })).join(''), 'Cada um foi para um lado, ofendido. O pombo ficou com o bolo.']],
};

// ---------- bandos que se juntam e bandos que se traem. z.ba e z.bb: os dois bandos, { nome, sinal } ----------
const placa = (x, y, t, c = '#fff3c4') => B(x - 130, y - 30, 260, 54, c, 8) + letra(t.length > 20 ? `${t.slice(0, 19)}…` : t, x, y + 5, t.length > 15 ? 18 : 22, X, 800);
export const UNIAO = {
  mudanca: (z) => [
    [() => chao() + z.todos.slice(0, 2).map((p, i) => em(ator(p, { acao: 'senta' }), 330 + i * 140, E, false, 404)).join('') + rep(5, (i) => T(`M${120 + i * 140} 372h60`, '#6b6478', 6)) + placa(400, 130, z.ba.nome), `Reunião geral do grupo ${z.ba.sinal} ${z.ba.nome}. Com tanta prisão, vieram ${z.todos.length > 1 ? 'dois' : 'um'}, e sobrou cadeira.`],
    [() => chao() + vai(poe(C.van(), 0, 0, 1.1), [[-160, Y], [330, Y]], { dur: 3, foto: 1 }) + em(z.ator(z.anfitria, 'acena'), 620, E, true) + placa(620, 120, z.bb.nome, '#dff1e4'), `Bateram à porta do grupo ${z.bb.sinal} ${z.bb.nome}, com uma mala, uma planta e um pudim.`],
    [() => chao() + gente(3, z.s, 'danca', 388, 0.9) + z.todos.slice(0, 2).map((p, i) => em(ator(p, { acao: 'danca' }), 250 + i * 300)).join('') + em(z.ator(z.anfitria, 'danca'), 400) + confete(16), 'Aceitaram por causa do pudim. Daqui em diante, são um bando só.']],
  camisa: (z) => [
    [() => chao('#b5a894') + rep(5, (i) => D(`M${110 + i * 140} 210l-34 18 12 26 12-8v70h60v-70l12 8 12-26-34-18q-20 14-40 0z`, '#e4576b')) + T('M40 204H760', X, 4) + placa(400, 110, z.bb.nome), `O grupo ${z.bb.sinal} ${z.bb.nome} mandou fazer camisetas. Vieram a mais.`],
    [() => chao('#b5a894') + z.todos.slice(0, 2).map((p, i) => vai(poe(ator({ ...p, roupa: '#e4576b' }, { acao: 'anda' }), 0, 0, E), [[-80 - i * 120, Y], [460 - i * 150, Y]], { dur: 3.4, foto: 1 })).join('') + em(z.ator(z.anfitria, 'para'), 650, E, true), `Quem sobrou do grupo ${z.ba.sinal} ${z.ba.nome} passou na frente da loja. Serviu direitinho.`],
    [() => fundo('#fffdf2') + z.todos.slice(0, 2).map((p, i) => em(ator({ ...p, roupa: '#e4576b' }, { acao: 'acena' }), 220 + i * 360, 1.7)).join('') + em(ator({ ...z.anfitria, roupa: '#e4576b' }, { acao: 'acena' }), 400, 1.7) + pum('FLASH!', 660, 110, 0.4, 1), 'Foto oficial do novo time. A camisa encolheu na primeira lavagem. O bando cresceu.']],
};
export const TRAICAO = {
  cadeira: (z) => [
    [() => chao('#8a7f9a') + mesa(400, 420) + [200, 320, 480].map((x, i) => em(ator(z.todos[i % z.todos.length] || povo(i), { acao: 'senta' }), x, 1.15, false, 400)).join('') + em(B(-24, -60, 10, 60, '#8a5230') + B(-24, -34, 44, 8, '#8a5230'), 620, 1.2), `Jantar do grupo ${z.ba.sinal} ${z.ba.nome}. Uma cadeira vazia, e um bilhete no prato.`],
    [() => fundo('#3a3148') + B(200, 90, 400, 260, P2, 6) + letra('“Fui embora.', 400, 160, 34, X) + letra('Levei a receita', 400, 212, 34, X) + letra('do pudim.”', 400, 264, 34, X) + em(C.coracao('#4f7fc0'), 540, 1, false, 320), `Assinado: ${z.p.nome}. Com um coração, o que piorou tudo.`],
    [() => chao() + em(z.A('acena'), 300) + em(z.ator(z.anfitria, 'rende'), 520, E, true) + placa(520, 110, z.bb.nome, '#dff1e4') + confete(10), `Naquela noite, ${z.n} jantou com o grupo ${z.bb.sinal} ${z.bb.nome}. Ninguém mais confia em ninguém. Ótima hora para nós.`]],
  placa: (z) => [
    [() => chao() + placa(400, 200, z.ba.nome) + T('M330 226V400M470 226V400', '#8a5230', 9) + em(z.A('para'), 180), `Duas da manhã, na porta do grupo ${z.ba.sinal} ${z.ba.nome}. ${z.n} trouxe tinta.`, 'sombra'],
    [() => chao() + placa(400, 200, z.ba.nome) + T('M330 226V400M470 226V400', '#8a5230', 9) + em(z.A('aponta', { leva: T('M0 0V-26', '#8a5230', 4) + B(-5, -38, 10, 14, '#4f7fc0', 2) }), 250) + T('M278 176L520 216M278 218L520 178', '#4f7fc0', 12), 'Riscou a placa e escreveu “eu avisei”. Ninguém tinha sido avisado de nada.'],
    [() => chao() + anda(z.A('corre'), 120, 560, { dur: 3.4 }) + em(z.ator(z.anfitria, 'acena'), 690, E, true) + placa(650, 120, z.bb.nome, '#dff1e4') + gente(2, z.s + 3, 'rende', 388, 0.8), `Foi direto para o grupo ${z.bb.sinal} ${z.bb.nome}. Do outro lado, estão trocando a fechadura.`]],
};

// ---------- a formatura de cada patente (k de 0 a 11, pela temporada) ----------
const grande = (f, g, e, x = {}) => emblema(f, g, { px: 100, ...x }).replace('<svg ', '<svg x="-50" y="-50" ').replace(/^/, `<g transform="scale(${e})">`) + '</g>';
const BECA = (x) => poe(D('M-26 0L0-11 26 0 0 11z', X) + B(-11, 2, 22, 9, X) + T('M20 1v15', '#f2c65a', 2.500) + O(20, 17, 3, '#f2c65a'), 0, x, 1);
const PALCO_G = [ // onde cada família se forma: [o cenário, a legenda]
  [(z) => chao('#c9a070') + C.pegadas(14, 'rgba(90,50,20,.5)').replace(/^/, '<g transform="translate(150 410)">') + '</g>' + em(z.ator(z.e('iris'), 'acena'), 660, E, true), 'O caminho até o palco tinha pegadas. Eram as suas, de mais cedo: você se perdeu no corredor.'],
  [(z) => fundo('#1b1733') + chao('#3a3462') + rep(5, (i) => mexe(poe(B(-9, -14, 18, 26, '#ffd54a', 5) + T('M0-14v-16', '#8a7a9a', 3) + O(0, 0, 26, 'rgba(255,213,74,.25)'), 110 + i * 145, 120 + (i % 2) * 40, 1.3), 'balanca')) + em(z.ator(z.e('hugo'), 'aponta'), 670, E, true), 'Faltou luz na hora do discurso. Ninguém se mexeu: todo mundo tinha trazido lanterna.'],
  [(z) => chao('#7fae74') + em(z.ator(z.e('taina'), 'danca'), 620) + em(z.ator(z.e('cacau'), 'danca'), 720) + confete(18), 'Formatura com sanfona. A bússola apontou para a mesa dos doces, e estava certa.'],
  [(z) => chao('#b5a894') + em(z.ator(z.e('teo'), 'aponta', { leva: T('M0 4v14', '#8a5230', 5) + O(0, -8, 12, '#bfe0f2', 'stroke="#2b2338" stroke-width="3"') }), 640, E, true) + em(z.ator(z.e('bento'), 'para'), 740, 1.1, true), 'Téo examinou o diploma com a lupa. Achou um erro de vírgula. Foi ele quem escreveu.'],
  [(z) => mar(350) + poe(D('M-30 0h60l-14-190h-32z', P2) + D('M-26-50h52l-4-46h-44zM-19-130h38l-4-40h-30z', '#e4576b') + B(-22, -214, 44, 26, '#ffd54a', 3) + mexe(D('M10-204l240-50v110z', '#ffe9a8', 'opacity=".55"'), 'pisca'), 650, 372, 1.1) + em(z.ator(z.e('amara'), 'acena'), 480, 1.1, true, 372), 'O farol piscou três vezes. Em linguagem de farol, é aplauso.'],
  [(z) => mar(340) + em(C.barco(), 600, 1.3, false, 392) + rep(10, (i) => O(60 + i * 76, 60 + ((i * 47) % 110), 3, '#ffd54a')), 'Cerimônia em alto-mar. O diploma quase caiu na água, mas o astrolábio avisou.'],
  [(z) => chao('#d8b0b0') + rep(5, (i) => mexe(poe(O(0, 0, 24, '#e4433b') + B(-8, -28, 16, 6, '#ffd54a') + B(-8, 22, 16, 6, '#ffd54a'), 100 + i * 150, 120, 1.2), 'balanca', i)) + em(z.ator(z.e('kenji'), 'rende'), 660, E, true), 'Kenji serviu o jantar na hora exata. Você mediu com o sextante, e ele ficou orgulhoso.'],
  [(z) => chao() + em(z.ator(z.e('zeca'), 'acena'), 640, E, true) + em(C.jornal(), 740, 1.6) + confete(12), 'Zeca Atalho apareceu, de terno emprestado. “Quem erra e volta merece duas palmas”, disse. E bateu três.'],
  [(z) => fundo('#1b1733') + rep(30, (i) => O((i * 137) % 800, (i * 71) % 300, 1.5 + (i % 3), P2)) + chao('#6b4f3a') + vai(D('M0 0L-180-60L-170-30z', '#9fd4f2', 'opacity=".7"') + O(0, 0, 14, '#ffd54a'), [[-40, 40], [900, 230]], { dur: 4, foto: 0 }) + em(z.ator(z.e('zofia'), 'para'), 660, E, true), 'O cometa passou no meio do juramento. Zofia tinha calculado. Ela não contou, para não estragar.'],
  [(z) => fundo('#22204a') + chao('#3a3462') + T('M90 120L210 70 330 140 470 60 600 130 720 80', '#aab4ff', 3) + [[90, 120], [210, 70], [330, 140], [470, 60], [600, 130], [720, 80]].map(([x, y], i) => mexe(O(x, y, 8, '#ffd54a'), 'pisca', i * 0.4)).join('') + ['cacau', 'taina', 'bento', 'amara'].map((k, i) => em(z.ator(z.e(k), 'acena'), 440 + i * 90, 1)).join(''), 'A equipe inteira veio. Vista de longe, desenha uma constelação. De perto, é um empurra-empurra.'],
  [(z) => fundo('#122a3a') + mexe(D('M0 190Q180 20 340 150T640 70 800 130V40Q600-20 400 60T0 40z', '#7fe0b0', 'opacity=".6"') + D('M0 230Q220 90 400 190T800 150V120Q560 60 380 140T0 120z', '#b08af0', 'opacity=".5"'), 'flutua') + chao('#cfdbe6') + em(z.ator(z.e('anacleto'), 'acena'), 660, E, true), 'Aurora boreal encomendada? Mestre Anacleto jura que não. Estava de luvas verdes de tinta.'],
  [(z) => fundo('#f2a05c') + em(C.sol(), 560, 2, false, 300) + mar(310, '#8a4f6a') + em(z.ator(z.e('iris'), 'para'), 300, E) , 'Íris ficou olhando o horizonte com você. “Eu achava que era uma linha”, disse. “É um convite.”'],
];
export const GRAU = (k) => (z) => { const [n, art] = FAMILIAS[k + 1], c = FAMILIAS[k + 1][3]; return [
  [() => fundo('#1b1430') + rep(18, (i) => `<g transform="rotate(${i * 20} 400 200)">${D('M400 200L370-260H430z', c, 'opacity=".35"')}</g>`) + vai(grande(k + 1, 2, 2.2, { ouro: true }), [[400, 190, -90, 0.2], [400, 190, 6, 1.1], [400, 190, 0, 1]], { dur: 1, foto: 2 }) + letra(`Patente ${art} ${n}`, 400, 380, 44), `Temporada ${k + 1} completa, objetivo cumprido. Hoje tem formatura.`],
  [() => PALCO_G[k][0](z) + em(heroi('rende'), 250, 1.35) + vai(BECA(0), [[250, 210, 0], [250, 90, 200], [250, 224, 360]], { dur: 2.4, foto: 0 }), PALCO_G[k][1]],
  [() => chao('#b5a894') + B(150, 60, 500, 250, '#8a5230', 8) + B(166, 76, 468, 218, '#fff8e2', 4) + letra('DIPLOMA', 400, 128, 34, X) + letra(`${n}, grau Avanti`, 400, 170, 25, c, 800) + T('M230 214H480M230 244H430', '#cbbf9f', 5) + poe(grande(k + 1, 2, 0.8, { ouro: true }), 560, 236) + em(heroi('aponta'), 110, 1.15) + em(C.pombo(), 690, 1.7), `Na parede, ao lado dos outros. O pombo também quis tirar foto.`]]; };

// ---------- marcas: o que só aquela pessoa faria. O disfarce esconde o resto ----------
export const DISFARCE = { cabelo: 'careca', pele: 2, jeito: 1, roupa: '#3a3148', chapeu: 'capuz', capa: true };
const q = (acao = 'para', o) => ator(DISFARCE, { acao, ...o }), cartola = (x, y, e = 1) => poe(B(-20, -34, 40, 32, X, 3) + Q(0, 0, 32, 6, X) + B(-20, -11, 40, 7, '#c9484f'), x, y, e);
const nota = (n = 5) => mexe(rep(n, (i) => poe(C.nota(P2), 120 + i * 130, 120 - (i % 2) * 34, 1.4)), 'flutua');
const sumiu = (z, txt, x = '') => [() => chao() + gente(5, z.s, ['anda', 'para'], 392, 1) + x + em(heroi('para'), 400) + em(balao(0, 0, 'Ué?'), 430, 1, false, 150), txt];
const peao = (x, y, c, e = 1) => poe(O(0, -26, 8, c) + D('M-5-20h10l5 18h-20z', c) + B(-12, -4, 24, 6, c, 2), x, y, e), torre = (x, y, c, e = 1) => poe(D('M-12-34h6v5h4v-5h4v5h4v-5h6v12H-12z', c) + B(-9, -22, 18, 20, c) + B(-13, -4, 26, 6, c, 2), x, y, e), cavaloX = (x, y, c, e = 1) => poe(D('M-10-2q-2-16 6-22l-12 4-4-7 12-13 4-5 3 6q12 6 10 37z', c) + B(-13, -4, 27, 6, c, 2), x, y, e);
const tabuleiro = (x, y, l) => B(x - 8, y - 8, l * 8 + 16, l * 8 + 16, '#5a3a22', 4) + rep(64, (i) => B(x + (i % 8) * l, y + Math.floor(i / 8) * l, l + 0.4, l + 0.4, (i + Math.floor(i / 8)) % 2 ? '#9a6a42' : '#f0dcb4'));
export const MARCA = {
  paixao: {
    'violão': ['O show foi curto', (z) => [
      [() => em(C.palco(), 400, 1.15) + em(q('para', { frente: poe(Q(0, 0, 17, 21, '#c9783c') + Q(0, 0, 6, 6, X) + B(-4, -62, 8, 46, '#6b4a2c'), 6, -52, 1, 60) }), 400, 1.35, false, 372) + nota() + gente(4, z.s, 'danca', 448, 0.9), 'No palco da praça, alguém de capa toca violão. Toca bem. E toca olhando para você.'],
      [() => em(C.palco(), 400, 1.15) + em(q('acena'), 400, 1.35, false, 372) + gente(6, z.s, 'rende', 448, 0.9) + em(heroi('corre'), 120, 0.95, false, 448), 'Piscou o olho, com a calma de quem contou a multidão. Do fundo até o palco são trezentas pessoas.'],
      [() => em(C.palco(), 400, 1.15) + em(heroi('para'), 400, 1.3, false, 372) + poe(Q(0, 0, 24, 30, '#c9783c') + Q(0, 0, 9, 9, X) + B(-5, -84, 10, 60, '#6b4a2c'), 540, 340, 1, 24) + nota(3), 'Quando você chegou, só havia o violão, ainda quente, e o refrão na boca do povo.']]],
    xadrez: ['Mate em um, disse o bilhete', (z) => [
      [() => chao('#7fae74') + tabuleiro(250, 40, 36) + torre(286, 320, P2, 1) + peao(394, 176, X, 1) + cavaloX(466, 248, P2, 1) + em(q('aponta'), 130, 1.2), 'Na mesa de pedra da praça, um tabuleiro montado. Alguém de capa move uma peça, levanta e acena.'],
      [() => chao('#7fae74') + mesa(400, 200, '#9a948a') + B(340, 302, 120, 16, '#f0dcb4', 2) + cavaloX(372, 304, X, 0.9) + peao(420, 304, P2, 0.9) + em(heroi('corre'), 180) + anda(q('corre'), 560, 900, { dur: 3 }), 'Você correu até a mesa. A cadeira ainda balançava.'],
      [() => fundo('#f0dcb4') + B(180, 70, 440, 250, P2, 6) + letra('“As brancas jogam', 400, 150, 32, X) + letra('e ganham.', 400, 196, 32, X) + letra('Eu também.”', 400, 242, 32, X) + cavaloX(560, 306, X, 1.6), 'Debaixo do cavalo, um bilhete. Arrogante, mas com letra de quem pensa antes.']]],
    surfe: ['A última onda', (z) => [
      [() => mar(300) + em(C.sol(), 680, 0.8, false, 90) + vai(poe(D('M-70 4Q0-14 78 0 0 18-70 4z', '#ffd54a') + poe(q('danca'), 0, 0, 0.9), 0, 0), [[-80, 350, -8], [420, 330, 6]], { dur: 4, foto: 1 }), 'Lá vem alguém de capa em cima de uma prancha. A capa atrapalha. O estilo compensa.'],
      [() => mar(300) + em(C.sol(), 680, 0.8, false, 90) + D('M260 400Q300 180 470 200 600 220 560 330 520 260 440 290 380 320 420 400z', '#5fb4d0') + em(heroi('acena'), 120, 1.1, false, 430) + em(balao(0, 0, 'Você está preso!'), 200, 1, false, 250), 'Você gritou da areia. A onda gritou mais alto.'],
      [() => mar(300) + em(C.sol(), 680, 0.8, false, 90) + D('M330 410q70-16 140-4 -70 20-140 4z', '#ffd54a') + cartola(400, 396, 0.8) + em(heroi('para'), 200, 1.1, false, 430), 'Sobraram a prancha, a cartola e uma pista: quem foge assim pega onda desde criança.']]],
    astronomia: ['Aponte para cima', (z) => [
      [() => fundo('#1b1733') + rep(34, (i) => O((i * 137) % 800, (i * 61) % 290, 1.4 + (i % 3), P2)) + chao('#3a3462') + em(q('aponta'), 360) + poe(B(-50, -8, 100, 16, '#9aa6ba', 4) + T('M0 8L-20 90M0 8L20 90', '#9aa6ba', 5), 470, 300, 1.1, -32), 'Uma figura de capa monta um telescópio no meio da praça e faz fila: “Uma olhada, por favor, sem empurrar.”'],
      [() => fundo('#0f0d22') + O(400, 210, 170, '#1b1733') + rep(40, (i) => O(260 + ((i * 83) % 280), 80 + ((i * 47) % 260), 1.5 + (i % 3), P2)) + O(440, 200, 44, '#e8c98a') + Q(440, 200, 84, 14, 'none', 'stroke="#c9a05a" stroke-width="8" transform="rotate(-18 440 200)"'), 'Você olhou também. Saturno, com anel e tudo. Lindo. Foram uns vinte segundos.'],
      sumiu(z, 'Vinte segundos bastam. Só ficou o telescópio, apontado para o lugar certo do céu e errado da rua.', poe(B(-50, -8, 100, 16, '#9aa6ba', 4) + T('M0 8L-20 90M0 8L20 90', '#9aa6ba', 5), 560, 300, 1.1, -32))]],
    'dança': ['Um, dois, três, tchau', (z) => [
      [() => chao('#c98a5a') + gente(4, z.s, 'danca', 388, 1) + em(q('danca'), 400, 1.4) + nota(), 'Baile na praça. A pessoa de capa conduz, gira, agradece e troca de par. Troca muito de par.'],
      [() => chao('#c98a5a') + em(q('danca'), 360, 1.35) + em(heroi('danca'), 470, 1.35, true) + mexe(poe(C.coracao(), 420, 130, 1.1), 'flutua') + nota(3), 'Na quinta troca, o par era você. Ninguém prende ninguém no meio de uma valsa: seria grosseria.'],
      [() => chao('#c98a5a') + em(heroi('tonta'), 400, 1.35) + gente(4, z.s, 'danca', 388, 1) + em(balao(0, 0, 'Cadê o meu par?'), 420, 1, false, 130), 'Um giro, dois giros, e você ficou dançando com a própria gabardine.']]],
    pescaria: ['O peixe era outro', (z) => [
      [() => mar(330) + em(B(-120, -18, 240, 18, '#8a5230'), 200, 1.3, false, 350) + em(q('senta', { leva: T('M0 0L70-90', '#6b4a2c', 4) + T('M70-90V60', P2, 1.500) }), 220, 1.2, false, 330), 'No píer, alguém de capa pesca em silêncio. Ofereceu a você a outra vara. Foi até gentil.'],
      [() => mar(330) + em(B(-120, -18, 240, 18, '#8a5230'), 200, 1.3, false, 350) + em(heroi('empurra', { leva: T('M0 0L70-60', '#6b4a2c', 4) }), 240, 1.2, false, 330) + vai(D('M-40 0Q0-30 44 0 0 30-40 0zM40 0l30-20v40z', '#8fa6c0'), [[420, 420, 0], [460, 230, -30], [520, 420, 20]], { dur: 2.4, foto: 1 }), 'Fisgou! Era enorme! Você puxou, puxou, puxou…'],
      [() => mar(330) + em(B(-120, -18, 240, 18, '#8a5230'), 200, 1.3, false, 350) + em(heroi('para', { leva: D('M-16-6h20v-16h12V14h-32z', '#6b4a2c') }), 230, 1.2, false, 330) + anda(em(C.pato(), 0, 0.8, false, 0), 560, 780, { y: 380, dur: 5 }), 'Era uma bota. E o banquinho do lado, vazio, ainda com o anzol reserva.']]],
    'mágica': ['Está na sua manga', (z) => [
      [() => em(C.palco(), 400, 1.15) + em(q('aponta', { leva: T('M0 0V-30', X, 4) + O(0, -32, 3, P2) }), 340, 1.3, false, 372) + cartola(470, 330, 1.4) + gente(4, z.s, 'rende', 448, 0.9), '“Preciso de alguém da plateia”, disse a pessoa de capa. Apontou direto para você.'],
      [() => em(C.palco(), 400, 1.15) + em(q('rende'), 300, 1.3, false, 372) + em(heroi('para'), 480, 1.3, true, 372) + mexe(rep(6, (i) => B(-13 + 180 + i * 78, 90 + (i % 2) * 40, 30, 42, [P2, '#ffd9df'][i % 2], 4) + O(182 + i * 78, 111 + (i % 2) * 40, 5, ['#e4576b', X][i % 2])), 'flutua'), 'Escolha uma carta. Olhe bem para ela. Não conte para ninguém. Conte até dez, de olhos fechados.'],
      [() => em(C.palco(), 400, 1.15) + em(heroi('rende'), 400, 1.3, false, 372) + gente(5, z.s, 'rende', 448, 0.9) + pum('TCHARÃ!', 400, 120, 0.3, 1), 'No dez, não havia ninguém. Aplaudiram de pé. Você também: tinha sido muito bem-feito.']]],
    origami: ['Mil dobras', (z) => [
      [() => chao('#d8b0b0') + mesa(400, 260) + em(q('senta'), 320, 1.2, false, 400) + rep(5, (i) => mexe(D('M-30 0L0-20 30 0 8-4 0 18-8-4z', ['#e4576b', '#ffd54a', '#4f7fc0', '#3f8f7a', '#fffaf0'][i]), 'flutua', i * 0.5).replace(/^/, `<g transform="translate(${170 + i * 115} ${150 - (i % 2) * 40})">`) + '</g>'), 'No café, a pessoa de capa dobra guardanapos. Um pássaro, outro pássaro, mais um. As crianças fizeram roda.'],
      [() => chao('#d8b0b0') + em(heroi('aponta'), 250) + D('M420 260l130-40-50 130-26-50z', P2) + D('M474 300l76-80-50 130z', '#e6dcc8') + gente(3, z.s, 'rende', 392, 0.75), 'Um deles voou até a sua mão. Dentro da asa, com letra pequena: “Desdobre com cuidado. Eu já dobrei a esquina.”'],
      sumiu(z, 'E tinha dobrado mesmo. Ficou a mesa cheia de pássaros, e nenhum era o que você queria.', rep(4, (i) => D(`M${470 + i * 60} 380l24-16 24 16-18-3-6 14-6-14z`, ['#e4576b', '#ffd54a', '#4f7fc0', '#3f8f7a'][i])))]],
  },
  gosto: {
    pimenta: ['Com ou sem?', (z) => [
      [() => chao() + B(440, 230, 220, 170, '#c9484f', 6) + rep(6, (i) => B(440 + i * 37, 210, 37, 30, i % 2 ? P2 : '#e4576b')) + em(q('aponta'), 360) + em(ator(povo(z.s)), 560, 1.1, false, 340), 'Na barraca, a pessoa de capa pediu pimenta. Depois, mais pimenta. O dono tirou o chapéu, em respeito.'],
      [() => chao() + em(heroi('treme'), 400, 1.4) + mexe(rep(5, (i) => D(`M${340 + i * 30} 150q-14-26 0-44 16 20 0 44z`, ['#f2933c', '#e4576b', '#ffd54a'][i % 3])), 'flutua') + em(balao(0, 0, 'Á-g-u-a!'), 560, 1, false, 150), 'Deixou uma empadinha paga para você, com um bilhete: “Essa é a fraquinha.” Não era.'],
      sumiu(z, 'Quando você parou de chorar, a barraca estava vazia. Ardia a boca e ardia o orgulho.')]],
    sorvete: ['De duas bolas', (z) => [
      [() => chao() + em(C.sorvete(), 560, 1.3) + em(q('rende', { leva: D('M-8 0h16L0 26z', '#d9a05a') + O(0, -6, 10, '#f7a8c4') + O(0, -20, 9, P2) }), 360), 'O carrinho parou, e a pessoa de capa comprou dois sorvetes. Um, deu a uma criança. O outro, deixou no banco, para você.'],
      [() => chao() + B(300, 350, 200, 14, '#8a5230', 4) + em(heroi('senta', { leva: D('M-8 0h16L0 26z', '#d9a05a') + O(0, -6, 10, '#f7a8c4') }), 390, 1.3, false, 396) + em(C.sol(), 690, 0.7, false, 90), 'Estava derretendo. Seria um desperdício. Você se sentou só um minuto.'],
      sumiu(z, 'Um minuto é o que dura um sorvete, e o que dura uma fuga.')]],
    'café': ['O terceiro expresso', (z) => [
      [() => chao('#b5a894') + mesa(420, 240) + em(q('senta'), 330, 1.2, false, 400) + rep(5, (i) => poe(B(-11, -14, 22, 16, P2, 4) + T('M11-10q9 2 0 9', P2, 3), 350 + i * 34, 316, 1)) + rep(3, (i) => mexe(T(`M${360 + i * 40} 290q8-14 0-26`, 'rgba(255,255,255,.7)', 4), 'flutua')), 'Cinco xícaras vazias na mesma mesa, e a pessoa de capa pedindo a sexta. Sem açúcar e sem piscar.'],
      [() => chao('#b5a894') + em(ator(povo(z.s), { acao: 'para' }), 560, 1.2, true) + em(heroi('aponta'), 300, 1.2) + em(balao(0, 0, 'Quem paga?'), 560, 1, false, 150), 'O garçom trouxe a conta. Para você. “Disse que são da mesma família.”'],
      sumiu(z, 'Você pagou, claro. Quem toma seis cafés corre muito mais do que quem toma um.')]],
    manga: ['Salada de frutas', (z) => [
      [() => chao('#7fae74') + B(430, 250, 250, 150, '#8a5230', 6) + rep(7, (i) => O(450 + i * 34, 244, 17, ['#f2933c', '#e4576b', '#7fbf4f', '#ffd54a'][i % 4])) + em(q('aponta'), 340) + em(ator(povo(z.s)), 560, 1.05, true, 330), 'Na feira, a pessoa de capa escolheu as mangas uma a uma, cheirou, aprovou e encomendou uma salada de frutas.'],
      [() => chao('#7fae74') + em(ator(povo(z.s), { acao: 'acena' }), 520, 1.2, true) + em(heroi('rende', { leva: D('M-20-4h40l-8 20h-24z', P2) + O(-8, -8, 7, '#f2933c') + O(4, -10, 7, '#e4576b') + O(12, -6, 6, '#7fbf4f') }), 330, 1.3) + em(balao(0, 0, 'Já está paga!'), 540, 1, false, 140), 'O feirante entregou a tigela a você. “Mandaram dar para quem chegasse correndo, de gabardine.”'],
      sumiu(z, 'Estava ótima, com muita manga. No meio da multidão, uma cartola acenou e sumiu entre os abacaxis.', cartola(660, 250, 0.7))]],
    queijo: ['Meia cura, fuga inteira', (z) => [
      [() => chao() + rep(6, (i) => poe(D('M-40 0h80v-26L-40-40z', '#ffd54a') + O(-10, -14, 6, '#e0b030') + O(16, -10, 4, '#e0b030'), 420 + (i % 3) * 90, 400 - Math.floor(i / 3) * 44, 1)) + em(q('aponta'), 300), 'A pessoa de capa provou doze queijos e elogiou os doze. O queijeiro já falava em casamento com a sobrinha.'],
      [() => chao() + rep(7, (i) => poe(D('M-9 0h18v-7L-9-10z', '#ffd54a'), 180 + i * 72, 392, 1)) + em(heroi('anda'), 150, 1.2) + em(C.cachorro(), 690, 1), 'Saiu com um pedaço no bolso furado. Você seguiu os farelos, dobrou a esquina, dobrou outra…'],
      [() => chao() + em(heroi('para'), 260) + em(C.cachorro(), 420, 1.5, true) + em(balao(0, 0, 'Au.'), 470, 1, false, 250), '…e achou um cachorro gordinho, muito satisfeito, no fim da trilha.']]],
    pipoca: ['Sessão das seis', (z) => [
      [() => fundo('#241b2e') + B(180, 50, 440, 200, '#bfe0ea', 6) + gente(6, z.s, 'senta', 430, 0.95) + em(q('senta', { leva: D('M-12 0h24l4-26h-32z', '#e4576b') + rep(4, (i) => O(-10 + i * 7, -28, 6, P2)) }), 410, 1, false, 430), 'Cinema ao ar livre. Na terceira fila, de capa e balde gigante, quem você procura. Comendo de dois em dois.'],
      [() => fundo('#241b2e') + B(180, 50, 440, 200, '#f2b26a', 6) + gente(6, z.s, ['senta', 'treme'], 430, 0.95) + em(heroi('senta'), 410, 1, false, 430) + em(balao(0, 0, 'Shhh!'), 300, 1, false, 320), 'Você foi chegando pela fileira: com licença, perdão, com licença. Era bem na melhor parte do filme.'],
      [() => fundo('#241b2e') + B(180, 50, 440, 200, '#bfe0ea', 6) + letra('FIM', 400, 175, 90, X) + rep(14, (i) => O(300 + ((i * 53) % 220), 400 + ((i * 17) % 36), 6, P2)) + em(heroi('para'), 400, 1.1, false, 440), 'Acenderam as luzes. No lugar, um balde vazio e um rastro de pipoca que ia até o estacionamento.']]],
    'limão': ['Careta', (z) => [
      [() => chao('#7fae74') + B(460, 290, 200, 110, '#ffd54a', 6) + letra('LIMONADA', 560, 350, 26, X) + em(q('rende', { leva: O(0, -4, 11, '#9fd04f') }), 340), 'Um concurso de careta na praça. A pessoa de capa chupou quatro limões seguidos sem mexer uma sobrancelha.'],
      [() => chao('#7fae74') + em(heroi('treme'), 400, 1.5) + O(470, 250, 16, '#9fd04f') + pum('UI!', 540, 150, 0.4, 1), 'Por educação, ofereceram um a você. Você ganhou o concurso.'],
      sumiu(z, 'O prêmio foi uma fita azul. Quem levou o segundo lugar já tinha virado a esquina.')]],
    brigadeiro: ['Festa de alguém', (z) => [
      [() => chao('#f2c6d4') + em(C.bolo(), 420, 1.4) + rep(8, (i) => O(260 + i * 44, 392, 11, '#5a3222')) + em(q('para'), 200) + gente(3, z.s, 'danca', 388, 0.7), 'Festa infantil no salão. Entre os convidados, uma criança de um metro e oitenta, de capa, ao lado dos brigadeiros.'],
      [() => chao('#f2c6d4') + gente(4, z.s, 'danca', 388, 0.75) + em(heroi('danca'), 400, 1.2) + confete(20) + em(balao(0, 0, 'Parabéns pra você!'), 400, 1, false, 120), 'Apagaram a luz e cantaram. Não se interrompe uma coisa dessas. Você bateu palmas no ritmo.'],
      [() => chao('#f2c6d4') + mesa(400, 300, '#d8708a') + rep(9, (i) => D(`M${270 + i * 30} 318l5-10h10l5 10z`, '#8a5230')) + em(heroi('para'), 620, 1.2, true), 'Quando a luz voltou, a bandeja era só de forminhas. E a criança de um metro e oitenta tinha ido embora sem lembrancinha.']]],
  },
};
void algema; void mar; void nuvem;
