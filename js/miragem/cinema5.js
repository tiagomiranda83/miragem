// Cinema, quinta bobina (01/01/2027: “mais vídeos”): mais doze prisões, oito fugas, oito devoluções e doze entreatos.
// Mesma gramática das outras: cada roteiro recebe o elenco do caso e devolve três quadros. Ninguém se machuca.
import { B, C, CHAO, D, O, POLICIA, Q, T, ator, chao, confete, fundo, mar, mexe, nuvem, poe, povo, rep, some, vai } from './estudio.js?v=0e29fbf5';
import { gatoE } from './cinema4.js?v=0e29fbf5';

const E = 1.25, Y = CHAO, P2 = '#fffaf0', X = '#2b2338';
const em = (svg, x, e = E, vira = false, y = Y) => poe(svg, x, y, e, 0, vira);
const anda = (svg, a, b, { y = Y, y2 = y, e = E, vira = b < a, ...o } = {}) => vai(poe(svg, 0, 0, e, 0, vira), [[a, y], [b, y2]], { foto: 1, jeito: 'linear', ...o });
const pol = (i, acao = 'corre', o = {}) => ator(POLICIA[i % 4], { acao, ...o }), gent = (i, acao = 'para', o = {}) => ator(povo(i), { acao, ...o });
const balao = (t, x, y, e = 1) => `<g class="falaE">${poe(`<g transform="scale(${Math.max(1, t.length / 10.5).toFixed(2)} 1)">${C.burburinho()}</g>` + `<text y="-24" text-anchor="middle" font-size="19" font-weight="800" fill="${X}">${t}</text>`, x, y, e)}</g>`;
const pum = (t, x, y, de = 2, e = 1, c) => `<g class="falaE">${some(vai(C.estouro(t, c), [[x, y, -20, 0.2 * e], [x, y, 8, 1.25 * e], [x, y, 0, e]], { dur: 0.5, espera: de, foto: 2 }), de)}</g>`;
const letra = (t, x, y, fs, c = P2, w = 900) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${c}">${t}</text>`;
const peca = (z, x, y, e = 1.4, g = 0) => poe(z.peca, x, y, e, g);
// ---------- objetos desta bobina ----------
const sala = (c = '#d9c8ae', q = 1) => fundo(c, (q ? B(90, 70, 150, 130, P2, 6) + B(100, 80, 130, 110, '#8fd0ee', 3) + Q(140, 120, 26, 9, '#fff', 'opacity=".9"') + T('M165 80V190M100 135H230', P2, 5) : '') + B(0, 372, 800, 78, '#a5825f') + B(0, 368, 800, 8, '#7f6043'));
const toca = () => fundo('#4a4160', rep(5, (i) => B(40 + i * 160, 60 + (i % 2) * 26, 110, 10, '#5d5378', 4)) + B(0, 372, 800, 78, '#332c47') + B(0, 368, 800, 8, '#2a2440') + D('M360 48h80l26 30H334z', '#f2c65a') + D('M334 78h132l120 294H214z', 'rgba(255,230,150,.10)'));
const mesa = (x, l = 260, c = '#8a5230') => B(x - l / 2, 318, l, 14, c, 4) + T(`M${x - l / 2 + 22} 332V400M${x + l / 2 - 22} 332V400`, c, 9);
const estante = (x, e = 1) => poe(B(-70, -230, 140, 230, '#6b4630', 4) + rep(4, (l) => B(-62, -220 + l * 55, 124, 46, '#3b271c') + rep(9, (i) => B(-58 + i * 13, -216 + l * 55 + (i * 7 % 3) * 5, 11, 42 - (i * 7 % 3) * 5, ['#c8503f', '#4b86b8', '#e0b94a', '#4f9a7a', '#8a6ab0'][(i + l) % 5]))), x, Y, e);
const piano = (c = X) => D('M-120-60Q-120-120-40-120H60Q120-120 120-70V-60z', c) + B(-124, -62, 248, 16, c, 4) + B(-112, -46, 224, 12, P2) + rep(15, (i) => B(-106 + i * 15, -46, 7, 7, X)) + T('M-104-34V0M104-34V0M0-34V0', c, 9);
const patinete = () => T('M-34-10H40L54-96H40', '#4a4f63', 7) + O(-36, -9, 10, X) + O(44, -9, 10, X) + O(-36, -9, 4, '#cfd6df') + O(44, -9, 4, '#cfd6df') + B(34, -102, 30, 8, '#e4576b', 4);
const boneco = (nariz = 1) => O(0, -32, 34, '#f4f9ff') + O(0, -82, 26, '#f4f9ff') + O(0, -122, 19, '#f4f9ff') + O(-7, -126, 2.6, X) + O(7, -126, 2.6, X) + (nariz ? D('M0-121l22 5-22 3z', '#f2933c') : '') + rep(3, (i) => O(0, -94 + i * 16, 3, X)) + B(-22, -140, 44, 6, X, 2) + B(-14, -162, 28, 24, X, 2) + T('M-24-88L-58-112M24-88L58-106', '#6b4630', 4);
const espelho = (x, s) => poe(B(-50, -210, 100, 210, '#c9a25a', 10) + B(-42, -202, 84, 194, '#bfe3ee', 6) + D('M-34-190L-4-202H-34zM10-20L42-60V-20z', 'rgba(255,255,255,.5)') + poe(s, 0, -8, 0.95), x, Y);
const vagao = (c = '#3a6ea8') => B(-400, -170, 800, 150, c, 22) + B(-400, -76, 800, 12, P2) + rep(5, (i) => B(-360 + i * 160, -150, 90, 62, '#cfe6ee', 8)) + rep(8, (i) => O(-350 + i * 100, -14, 15, X) + O(-350 + i * 100, -14, 6, '#9aa6ba'));
const tablado = () => em(C.palco(), 400, 1.35, false, 420);
const radio = () => B(-44, -50, 88, 50, '#8a5230', 8) + O(-18, -24, 15, '#3b271c') + B(6, -40, 30, 8, '#f2c65a', 2) + O(14, -18, 5, P2) + O(30, -18, 5, P2);
const mapa = (x, y) => B(x - 170, y - 110, 340, 200, '#f2e6c8', 6) + D(`M${x - 130} ${y - 40}q40-50 90-20t60 40-60 50-90-20z`, '#9cc08a') + D(`M${x + 20} ${y - 60}q60-30 110 10t-20 80-80 0z`, '#9cc08a');

export const PEGO5 = {
  corrida: (z) => [
    [() => chao() + em(z.A('acena'), 330) + em(C.telefone(), 430, 1.6, false, 330) + em(balao('Chegando!', 470, 170), 0, 1, false, 0), `${z.n} pediu um carro pelo celular. Chegou em quarenta segundos. Ninguém achou estranho.`],
    [() => chao() + anda(C.viatura(), -160, 330, { dur: 2.6, e: 1.3 }) + em(z.A('aponta'), 560, E, true), 'O carro era azul, com uma luzinha em cima. “Que moderno”, comentou.'],
    [() => chao() + vai(poe(C.viatura(), 0, 0, 1.3) + poe(z.A('rende'), 30, -40, 0.7), [[330, Y], [420, Y], [1000, Y]], { dur: 5, foto: 1 }) + em(balao('Boa viagem!', 250, 150), 0, 1, false, 0), `Foi pres${z.o} com ar-condicionado e balinha. Elogiou o motorista.`]],
  retrato: (z) => [
    [() => chao() + em(z.A('aponta', { leva: poe(C.telefone(), 0, 0, 0.7) }), 400) + mexe(rep(3, (i) => poe(C.pombo(), 180 + i * 200, 380, 1.2)), 'balanca'), `${z.n} parou de fugir por um minuto: a luz estava linda.`],
    [() => chao() + em(pol(0, 'acena'), 220) + em(pol(1, 'acena'), 590, E, true) + em(pol(2, 'acena'), 300, 1.1) + em(z.A('aponta', { leva: poe(C.telefone(), 0, 0, 0.7) }), 430) + some(B(0, 0, 800, 450, '#fff', 0, 'opacity=".85"'), 2, 2.25), 'Na foto, três pessoas de farda sorriam ao fundo. Muito simpáticas.'],
    [() => chao() + em(pol(0, 'aponta'), 250) + em(z.A('rende'), 400) + em(pol(1, 'para'), 550, E, true) + em(balao('De novo, pisquei!', 400, 110), 0, 1, false, 0), `Pediu para repetir. Repetiram, na delegacia, de frente e de perfil.`]],
  fragil: (z) => [
    [() => chao('#b5a894') + em(C.caixa(), 400, 2) + vai(poe(z.A('senta'), 0, 0, 1.05), [[240, Y], [400, 250], [400, 330]], { dur: 2.4 }) + em(C.caixa(), 400, 2), `${z.n} teve a ideia perfeita: fugir pelo correio, com nota fiscal e tudo.`],
    [() => chao('#b5a894') + em(C.esteira(), 400, 1.15) + vai(poe(C.caixa(), 0, 0, 1.6) + letra('FRÁGIL', 0, -20, 17, '#c8403c'), [[-80, 352], [820, 352]], { dur: 6, jeito: 'linear', foto: 1 }), 'Endereço, letra caprichada, selo de passarinho. Só trocou o destinatário pelo remetente.'],
    [() => sala('#b9c4d6') + mesa(400, 300, '#5d6a80') + vai(poe(C.caixa(), 0, 0, 1.4), [[400, 120], [400, 318]], { dur: 0.8 }) + some(em(z.A('rende'), 400, 0.95, false, 290), 1.4) + em(pol(3, 'acena'), 180) + em(pol(1, 'acena'), 620, E, true), 'Entregue na delegacia, no prazo. Precisava assinar. Assinou.']],
  afinador: (z) => [
    [() => sala('#8a6a8f', 0) + vai(poe(z.A('corre'), 0, 0, E), [[-60, Y], [330, Y]], { dur: 2.4, jeito: 'linear' }) + em(piano(), 470, 1.5), `Sala de concerto vazia, um piano de cauda aberto. ${z.n} nem pensou duas vezes.`],
    [() => sala('#8a6a8f', 0) + em(piano(), 400, 1.7) + em(gent(3, 'aponta'), 170) + poe(C.nota('#ffe9a8'), 330, 170, 1.3) + poe(C.nota('#ffe9a8'), 430, 130, 1.1), 'Chegou o afinador. Dó, perfeito. Ré, perfeito. Mi, perfeito.'],
    [() => sala('#8a6a8f', 0) + em(piano(), 400, 1.7) + some(em(z.A('rende'), 400, 1, false, 236), 1.1) + em(gent(3, 'treme'), 150) + em(pol(2, 'acena'), 660, E, true) + pum('ATCHIM!', 560, 120, 0.7, 1.1), 'O fá espirrou. Um piano de respeito não espirra.']],
  impedido: (z) => [
    [() => chao('#5fa05a') + em(C.trave(), 680, 1.3) + anda(z.A('corre', { leva: poe(z.peca, 0, 0, 0.5) }), -60, 480, { dur: 3.2 }) + rep(3, (i) => em(gent(i + 1, 'corre'), 150 + i * 130, 0.9)), `${z.n} cortou caminho pelo campo. Era final de campeonato, com trinta mil pessoas.`],
    [() => chao('#5fa05a') + em(gent(4, 'acena', { leva: T('M0 0V-44', X, 3) + D('M0-44h30v20H0z', '#f2c65a') }), 180) + em(z.A('treme'), 430) + em(balao('Impedimento!', 200, 130), 0, 1, false, 0), 'A bandeirinha subiu na hora. Impedimento claríssimo.'],
    [() => chao('#5fa05a') + em(C.trave(), 560, 1.6) + em(pol(0, 'rende'), 560, 1.1) + em(z.A('rende'), 440) + confete(24), 'O goleiro reserva era o sargento Lopes, de folga. Defendeu com as duas mãos. A torcida cantou o nome dele.']],
  danca: (z) => [
    [() => sala('#d98aa5', 0) + em(radio(), 690, 1.5) + [180, 300, 420].map((x, i) => em(gent(i * 2 + 1, 'danca'), x)).join('') + anda(z.A('corre'), 860, 560, { dur: 1.6 }), `Para despistar, ${z.n} entrou na primeira porta. Era a aula de dança das cinco.`],
    [() => sala('#d98aa5', 0) + em(radio(), 690, 1.5) + [170, 290, 410].map((x, i) => em(gent(i * 2 + 1, 'danca'), x)).join('') + em(z.A('danca'), 540) + poe(C.nota(), 620, 200, 1.2), 'Pegou a coreografia em dois minutos. Tem jeito para a coisa, é preciso admitir.'],
    [() => sala('#d98aa5', 0) + em(z.A('danca'), 370) + em(pol(1, 'danca'), 450, E, true) + em(gent(1, 'acena'), 170) + em(gent(3, 'acena'), 650, E, true) + confete(18), 'No último giro, caiu direto nos braços do cabo. Dez pela técnica, algemas pela vida pregressa.']],
  silencio: (z) => [
    [() => fundo('#c9b28f', B(0, 372, 800, 78, '#8a6a4a')) + estante(150) + estante(330) + estante(660) + anda(z.A('anda'), -40, 480, { dur: 4 }), `${z.n} atravessou a biblioteca na ponta dos pés. Nem uma tábua rangeu.`],
    [() => fundo('#c9b28f', B(0, 372, 800, 78, '#8a6a4a')) + estante(140) + estante(660) + mesa(470, 220) + em(gent(3, 'aponta'), 560, 1.1, true) + em(z.A('treme'), 300) + em(balao('Seu livro.', 600, 120), 0, 1, false, 0), 'Foi a bibliotecária quem parou tudo: havia um livro atrasado. “Como sumir sem deixar rastro”, desde 2019.'],
    [() => fundo('#c9b28f', B(0, 372, 800, 78, '#8a6a4a')) + estante(140) + estante(660) + em(z.A('rende'), 400) + em(pol(0, 'aponta'), 250) + em(gent(3, 'acena'), 550, E, true) + em(balao('Psiu!', 560, 110), 0, 0.9, false, 0), `Foi pres${z.o} aos sussurros. A multa do livro ainda está sendo calculada.`]],
  pulapula: (z) => [
    [() => chao() + B(440, 180, 40, 220, '#b5654a') + vai(poe(z.A('voa'), 0, 0, 1.1), [[200, 380], [440, 190], [640, 330]], { dur: 2.4, foto: 1 }) + em(C.cama(), 640, 1.5), `${z.n} pulou o muro com estilo. Do outro lado, havia uma festa infantil.`],
    [() => chao() + em(C.cama(), 400, 1.9) + vai(poe(z.A('rende'), 0, 0, 1.05), [[400, 316], [400, 215, 14], [400, 316], [400, 200, -14], [400, 316]], { dur: 3.4, volta: true }) + em(gent(1, 'acena'), 170, 0.85) + em(gent(5, 'acena'), 640, 0.85, true), 'Cama elástica. Subiu, desceu, subiu de novo, cumprimentou a aniversariante.'],
    [() => chao() + em(C.cama(), 400, 1.9) + vai(poe(z.A('rende'), 0, 0, 1.05), [[400, 316], [400, 220, 10], [400, 316]], { dur: 2, volta: true }) + em(pol(1, 'para'), 190) + em(pol(2, 'para'), 620, E, true) + em(balao('Quando descer…', 560, 110), 0, 1, false, 0), 'A polícia esperou a vez, como todo mundo. Ganhou bolo e uma pulseira de neon.']],
  fila: (z) => [
    [() => chao() + rep(6, (i) => em(gent(i, 'para'), 90 + i * 82, 1)) + anda(z.A('corre'), 860, 640, { dur: 1.4 }) + B(620, 200, 150, 30, '#e4576b', 4) + letra('PASTEL', 695, 222, 19), `Fuga dá fome. ${z.n} viu a barraca de pastel e furou a fila.`],
    [() => chao() + rep(6, (i) => em(gent(i, 'aponta'), 90 + i * 82, 1)) + em(z.A('treme'), 640, 1.1, true) + pum('EI!', 380, 110, 0.6, 1.3), 'Dá para escapar de helicóptero, de cachorro, de satélite. De fila brasileira, não.'],
    [() => chao() + em(z.A('senta'), 400) + rep(3, (i) => em(gent(i, 'bate'), 150 + i * 70, 1)) + em(pol(0, 'acena'), 600, E, true) + em(balao('Próximo!', 640, 120), 0, 0.95, false, 0), 'A polícia prendeu, agradeceu às quarenta testemunhas e foi para o fim da fila.']],
  neve: (z) => [
    [() => chao('#e6eef6') + rep(14, (i) => O(30 + i * 57, 60 + (i * 83) % 260, 4, '#fff')) + em(boneco(), 560, 1.3) + anda(z.A('corre'), -60, 380, { dur: 3 }), `Sem ter onde se esconder, ${z.n} teve uma ideia branca e gelada.`],
    [() => chao('#e6eef6') + em(boneco(), 560, 1.3) + em(boneco(), 330, 1.3) + em(z.A('treme'), 330, 0.72, false, 318) + em(C.cavalo(), 90, 0.9), 'Dois bonecos de neve no parque. Um deles batia os dentes.'],
    [() => chao('#e6eef6') + em(boneco(), 590, 1.3) + em(boneco(0), 360, 1.3) + vai(poe(C.cavalo(), 0, 0, 1), [[90, Y], [200, Y]], { dur: 1.6 }) + em(pol(2, 'aponta'), 480, 1.1, true) + em(balao('Cenoura!', 210, 150), 0, 1, false, 0), 'O cavalo da patrulha comeu o nariz. O boneco reclamou. Bonecos de neve não reclamam.']],
  patinete: (z) => [
    [() => chao() + vai(poe(patinete(), 0, 0, 1.4) + poe(z.A('para'), -8, -16, 1.15), [[-80, Y], [560, Y]], { dur: 2.6, jeito: 'linear' }), `Patinete elétrico, vento no cabelo: ${z.n} já se sentia longe.`],
    [() => chao() + vai(poe(patinete(), 0, 0, 1.4) + poe(z.A('treme'), -8, -16, 1.15), [[330, Y], [420, Y]], { dur: 6 }) + em(balao('1% de bateria', 430, 110), 0, 1, false, 0) + anda(gent(3, 'anda', { leva: T('M0 0V46', '#8a5230', 5) }), -60, 800, { dur: 6, e: 1.05 }), 'Faltou ler a tela: um por cento de bateria. Uma senhora de bengala passou e deu bom-dia.'],
    [() => chao() + em(patinete(), 470, 1.4) + em(z.A('rende'), 380) + em(pol(1, 'acena'), 210) + em(gent(3, 'acena', { leva: T('M0 0V46', '#8a5230', 5) }), 620, 1.05, true), `Foi pres${z.o} empurrando o patinete, na calçada, como manda a lei.`]],
  espelhos: (z) => [
    [() => fundo('#3b2a5a', B(0, 372, 800, 78, '#241a3a')) + espelho(160, gent(2)) + espelho(640, gent(4)) + anda(z.A('corre'), -50, 400, { dur: 2.4 }), `No parque de diversões, ${z.n} entrou na sala dos espelhos. Saída garantida, dizia a placa.`],
    [() => fundo('#3b2a5a', B(0, 372, 800, 78, '#241a3a')) + [110, 250, 550, 690].map((x, i) => espelho(x, pol(i, 'para'))).join('') + em(z.A('treme'), 400), 'Lá dentro, polícia por todos os lados. Vinte, trinta, uma companhia inteira.'],
    [() => fundo('#3b2a5a', B(0, 372, 800, 78, '#241a3a')) + espelho(140, pol(0, 'acena')) + espelho(660, pol(1, 'acena')) + em(pol(0, 'acena'), 270) + em(z.A('rende'), 400) + em(pol(1, 'acena'), 530, E, true), `Rendeu-se a todos ao mesmo tempo. Eram dois. Um deles, aliás, também estava perdido.`]],
};

export const FOGE5 = {
  trem: (z) => [
    [() => fundo('#c9d3e0', B(0, 372, 800, 78, '#7d8794')) + vai(vagao(), [[1200, 380], [420, 380]], { dur: 2.2 }) + anda(z.A('corre'), -60, 250, { dur: 2 }) + anda(pol(0), -220, 90, { dur: 2 }), `O trem chegou, ${z.n} entrou por uma porta. A polícia, logo atrás.`],
    [() => fundo('#c9d3e0', B(0, 372, 800, 78, '#7d8794')) + poe(vagao(), 420, 380) + rep(2, (i) => poe(pol(i, 'para'), 300 + i * 160, 366, 0.95)) + anda(z.A('corre'), 560, 860, { dur: 2, y: 440, e: 1.35 }), 'Trem tem duas portas. Saiu pela outra, com licença e por favor.'],
    [() => fundo('#c9d3e0', B(0, 372, 800, 78, '#7d8794')) + vai(vagao() + poe(pol(0, 'acena'), -90, -20, 0.9) + poe(pol(1, 'rende'), 70, -20, 0.9), [[420, 380], [-900, 380]], { dur: 4, foto: 0 }) + em(z.A('acena'), 640), 'O trem era direto, sem paradas. Os policiais mandaram um postal muito bonito.']],
  excursao: (z) => [
    [() => chao() + rep(6, (i) => anda(gent(i, 'anda', { frente: D('M-24-136q24-30 48 0z', '#ffd54a') + B(-28, -138, 56, 5, '#f2bd2b', 2) }), -60 - i * 70, 620 - i * 92, { dur: 5, e: 0.95 })) , 'Passava pela praça uma excursão: trinta pessoas de boné amarelo e uma guia com apito.'],
    [() => chao() + rep(5, (i) => em(gent(i, 'para', { frente: D('M-24-136q24-30 48 0z', '#ffd54a') + B(-28, -138, 56, 5, '#f2bd2b', 2) }), 110 + i * 84, 0.95)) + em(z.A('para', { frente: D('M-24-136q24-30 48 0z', '#ffd54a') + B(-28, -138, 56, 5, '#f2bd2b', 2) }), 540, 0.95) + em(pol(2, 'aponta'), 700, 1.1, true) + em(balao('29, 30, 31…', 600, 120), 0, 1, false, 0), 'A polícia contou: trinta e um. Contou de novo: trinta e um. A guia disse que era normal.'],
    [() => chao() + B(60, 190, 520, 170, '#f2c65a', 20) + rep(5, (i) => B(84 + i * 98, 214, 78, 60, '#cfe6ee', 6) + poe(i === 3 ? z.A('acena') : gent(i), 122 + i * 98, 326, 0.52)) + O(160, 364, 24, X) + O(480, 364, 24, X) + em(pol(2, 'rende'), 690, E, true), `${z.n} viu três museus, comprou um ímã de geladeira e sumiu na quarta parada.`]],
  neblina: (z) => [
    [() => mar(330) + em(C.barco(), 560, 1) + vai(poe(C.lancha(), 0, 0, 1) + poe(pol(0, 'aponta'), -10, -40, 0.7), [[-120, 400], [220, 400]], { dur: 3 }) + em(z.A('senta'), 560, 0.75, false, 372), 'A lancha da polícia já estava perto. Faltavam dez metros.'],
    [() => mar(330) + rep(8, (i) => vai(nuvem(0, 0, 2.6), [[-200 + i * 120, 150 + (i % 4) * 70], [60 + i * 110, 150 + (i % 4) * 70]], { dur: 6, foto: 1 })) + em(balao('Cadê o mar?', 400, 190), 0, 1.1, false, 0), 'Aí desceu a neblina. Ninguém via nem a própria opinião.'],
    [() => mar(330) + vai(poe(C.lancha(), 0, 0, 1) + poe(pol(0, 'acena'), -10, -40, 0.7), [[240, 400], [300, 396]], { dur: 4, volta: true }) + em(C.lancha(), 560, 1, true, 404) + em(pol(1, 'rende'), 560, 0.7, false, 366), 'Quando abriu, uma lancha da polícia tinha cercado a outra lancha da polícia. Os dois se renderam.']],
  pipa: (z) => [
    [() => nuvem(150, 90) + nuvem(620, 130, 1.3) + chao('#8fb56a') + em(C.pipa(), 560, 1.3, false, 170) + anda(z.A('corre'), -60, 420, { dur: 2.6 }), `Festival de pipas. ${z.n} escolheu a maior de todas e pediu para segurar um pouquinho.`],
    [() => nuvem(150, 90) + chao('#8fb56a') + vai(poe(C.pipa(), 0, -150, 1.3) + poe(z.A('voa'), 0, 120, 0.9), [[420, 260], [520, 120, 8], [700, -40, 14]], { dur: 4, foto: 1 }) + em(pol(1, 'aponta'), 200) + em(gent(1, 'rende'), 320, 0.9), 'Veio um vento daqueles de virar guarda-chuva. Adeus, chão.'],
    [() => nuvem(260, 130, 1.4) + nuvem(560, 220, 1.1) + vai(poe(C.pipa(), 0, -90, 0.6) + poe(z.A('acena'), 0, 40, 0.42), [[-60, 210], [860, 120]], { dur: 7, jeito: 'linear', foto: 1 }), 'A torre de controle registrou: “objeto colorido, educado, acenou para o avião”.']],
  aplauso: (z) => [
    [() => tablado() + em(gent(2, 'acena'), 300, 1, false, 385) + anda(z.A('corre'), 860, 480, { dur: 1.6, y: 385, e: 1 }), 'A saída dos fundos dava num palco. Com gente. No meio do terceiro ato.'],
    [() => tablado() + em(z.A('rende'), 400, 1.1, false, 385) + em(gent(2, 'aponta'), 240, 1, false, 385) + em(balao('Ó, destino!', 430, 130), 0, 1, false, 0), `${z.n} improvisou. Disse “ó, destino” com tanta verdade que a primeira fila chorou.`],
    [() => tablado() + em(z.A('acena'), 400, 1.1, false, 385) + em(pol(0, 'bate'), 130, 0.95, false, 440) + em(pol(1, 'bate'), 680, 0.95, true, 440) + rep(7, (i) => poe(C.coracao(['#e4576b', '#ff8ac0'][i % 2]), 180 + i * 70, 130 + (i % 3) * 30, 0.7)) + confete(20), 'Três voltas ao palco, flores, bis. Quando a polícia parou de aplaudir, só havia flores.']],
  caixas: (z) => [
    [() => chao('#b5a894') + rep(6, (i) => em(C.caixa(), 110 + i * 116, 1.15)) + anda(z.A('corre'), -60, 340, { dur: 2 }), `Depósito do porto: duzentas caixas iguais. ${z.n} escolheu uma com vista.`],
    [() => chao('#b5a894') + rep(6, (i) => (i === 3 ? vai(poe(T('M-16-8V8M16-8V8', X, 9), 0, 0, 1.15) + poe(C.caixa(), 0, -8, 1.15), [[458, Y], [480, Y], [458, Y]], { dur: 2 }) : em(C.caixa(), 110 + i * 116, 1.15))) + em(pol(3, 'aponta'), 60, 1), 'A polícia abriu cento e noventa e nove. A última tinha andado um pouquinho.'],
    [() => chao('#b5a894') + vai(poe(T('M-16-8V8M16-8V8', X, 9), 0, 0, 1.15) + poe(C.caixa(), 0, -8, 1.15), [[330, Y], [900, Y]], { dur: 4, jeito: 'linear', foto: 0 }) + em(pol(3, 'senta'), 140) + em(C.caixa(), 210, 1), 'Saiu andando pela porta da frente. O vigia segurou a porta: caixa pesada, coitada.']],
  sosias: (z) => [
    [() => tablado() + [230, 340, 450, 560].map((x, i) => em(z.A(i === 2 ? 'para' : 'acena'), x, 0.95, false, 385)).join(''), `Era o concurso municipal de sósias de ${z.n}. Ninguém na polícia sabia que existia.`],
    [() => tablado() + [230, 340, 450, 560].map((x, i) => em(z.A('aponta'), x, 0.95, i > 1, 385)).join('') + em(balao('É ele!', 300, 120), 0, 0.9, false, 0) + em(balao('É ele!', 560, 120), 0, 0.9, false, 0).replace(/É ele!/g, z.p.ele ? 'É ele!' : 'É ela!'), 'Perguntaram quem era de verdade. Todo mundo apontou para o lado.'],
    [() => tablado() + em(z.A('acena', { leva: B(-12, -34, 24, 22, '#f2c65a', 4) + B(-3, -12, 6, 12, '#f2c65a') }), 400, 1.1, false, 385) + em(pol(0, 'rende'), 130, 0.95, false, 440) + confete(24), `${z.n} ficou em segundo lugar. Pegou a medalha e saiu de fininho, um pouco ofendid${z.o}.`]],
  faxina: (z) => [
    [() => sala('#b9c4d6') + em(z.A('anda', { leva: T('M0 20V-90', '#8a5230', 5) + Q(0, 24, 18, 8, '#cfd6df') }), 380) + em(pol(0, 'senta'), 640, 1.1, true), `${z.n} entrou na delegacia de avental e balde. Ninguém barra quem está de balde.`],
    [() => sala('#b9c4d6') + em(z.A('aponta', { leva: T('M0 20V-90', '#8a5230', 5) + Q(0, 24, 18, 8, '#cfd6df') }), 300) + em(pol(0, 'treme'), 560) + em(pol(1, 'treme'), 660) + em(balao('Chão molhado!', 330, 110), 0, 1, false, 0), 'Encerou tudo. Mandou a equipe inteira levantar os pés. Levantaram.'],
    [() => sala('#dfe8f2') + rep(6, (i) => D(`M${120 + i * 110} 330l6-16 6 16 16 6-16 6-6 16-6-16-16-6z`, '#fff')) + em(pol(0, 'rende'), 560) + em(B(-40, -30, 80, 46, P2, 3) + letra('Volto terça', 0, -2, 13, X), 260, 1.6, false, 300), 'Só depois viram a ficha em branco, a gaveta vazia e o chão mais limpo da história da polícia.']],
};

export const VOLTA5 = {
  achados: (z) => [
    [() => sala() + mesa(440, 320) + peca(z, 440, 318, 1.7) + em(gent(3, 'senta'), 620, 1.1, true) + em(pol(0, 'acena'), 200), `Seção de Achados e Perdidos, quinta-feira. Alguém entregou ${z.t}.`],
    [() => sala() + mesa(440, 320) + peca(z, 340, 318, 1.4) + B(440, 270, 90, 46, P2, 3) + T('M452 284H518M452 296H500M452 306H510', '#9a9084', 3) + em(gent(3, 'aponta'), 620, 1.1, true) + em(balao('Valor sentimental?', 560, 110), 0, 1, false, 0), 'Foi preciso preencher o formulário: cor, tamanho, onde viu pela última vez.'],
    [() => sala() + peca(z, 400, 300, 2.3) + em(gent(3, 'acena'), 200) + em(gent(1, 'acena'), 600, E, true) + confete(22), `O museu buscou no mesmo dia. Levou, de quebra, sete guarda-chuvas que não eram dele.`]],
  janela: (z) => [
    [() => fundo('#b9d6ea', B(0, 372, 800, 78, '#7d8794')) + poe(vagao('#c8503f'), 400, 380, 1.1) + poe(z.peca, 408, 292, 0.9), `${z.T} voltou de trem, no lugar da janela.`],
    [() => fundo('#8fc9e8', rep(4, (i) => D(`M${i * 230 - 60} 330l120-150 120 150z`, '#7fa88a')) + B(0, 326, 800, 124, '#8a5f4a')) + peca(z, 400, 326, 2.2) + T('M330 300L470 250', X, 9) + B(388, 262, 24, 18, '#cfd6df', 3), 'Com cinto de segurança. E, a pedido da museóloga, com uma almofadinha.'],
    [() => chao() + em(C.pedestal(), 400, 1.5) + vai(poe(z.peca, 0, 0, 1.9), [[170, 380], [300, 210], [400, 226]], { dur: 2 }) + em(gent(5, 'acena'), 600, E, true) + confete(16), `${z.Em}, desembarcou antes dos passageiros. Ninguém reclamou.`]],
  paninho: (z) => [
    [() => sala('#dfe3d2') + mesa(400, 260) + `<g style="filter:brightness(.6) saturate(.5)">${peca(z, 400, 318, 2)}</g>` + em(gent(5, 'aponta'), 220), `Antes de ir para a vitrine, ${z.t} passou pelas mãos da restauradora.`],
    [() => sala('#dfe3d2') + mesa(400, 260) + peca(z, 400, 318, 2) + vai(Q(0, 0, 26, 14, '#f7d0da'), [[340, 250], [460, 290], [350, 300], [450, 240]], { dur: 3, volta: true }) + em(gent(5, 'bate'), 200), 'Um paninho, duas gotas de paciência, três séculos de poeira.'],
    [() => sala('#f2ecd8') + mesa(400, 260) + mexe(`<g style="filter:brightness(1.12)">${peca(z, 400, 318, 2.1)}</g>`, 'balanca') + rep(5, (i) => D(`M${280 + i * 62} ${170 + (i % 2) * 50}l5-15 5 15 15 5-15 5-5 15-5-15-15-5z`, '#ffe08a')) + em(gent(5, 'acena'), 200), 'Brilhou tanto que a restauradora pôs óculos escuros. E pediu para ficar mais um minutinho.']],
  turno: (z) => [
    [() => fundo('#2a2f55', B(0, 372, 800, 78, '#1b2040') + B(560, 70, 130, 120, '#16204d', 6) + O(640, 110, 18, '#fbf1cf')) + em(C.pedestal(), 540, 1.4) + peca(z, 540, 238, 1.7) + em(gent(3, 'senta'), 260), `Primeira noite de volta. Só ${z.t}, o vigia e o tique-taque.`],
    [() => fundo('#2a2f55', B(0, 372, 800, 78, '#1b2040')) + mesa(400, 160) + rep(3, (l) => rep(4, (k) => B(364 + k * 18, 304 + l * 5, 18, 5, (k + l) % 2 ? X : P2))) + em(gent(3, 'aponta'), 250) + em(C.pedestal(), 580, 1.1) + peca(z, 580, 272, 1.5), 'Para passar o tempo, ele armou o tabuleiro de damas. Jogou pelos dois, com toda a honestidade.'],
    [() => fundo('#e9b98a', B(0, 372, 800, 78, '#a5825f') + O(640, 200, 46, '#ffe08a')) + em(C.pedestal(), 540, 1.4) + peca(z, 540, 238, 1.7) + em(gent(3, 'treme'), 260) + em(balao('Perdi?!', 300, 120), 0, 1, false, 0), `De manhã, o placar: ${z.t}, três; vigia, zero. Ele pediu revanche.`]],
  excursaoV: (z) => [
    [() => sala('#cfe0ea', 0) + em(C.pedestal(), 400, 1.5) + peca(z, 400, 226, 1.9) + rep(5, (i) => anda(gent(i, 'anda'), -80 - i * 60, 300 - i * 62, { dur: 3, e: 0.72 })), `Quarenta crianças vieram ver ${z.t}. Duas professoras, quarenta lancheiras.`],
    [() => sala('#cfe0ea', 0) + em(C.pedestal(), 400, 1.5) + peca(z, 400, 226, 1.9) + [110, 190, 270, 540, 620, 700].map((x, i) => em(gent(i, 'senta', { leva: B(-10, -6, 26, 20, P2, 2) }), x, 0.72, i > 2)).join(''), 'Sentaram no chão e desenharam. Uma hora de silêncio: recorde do museu.'],
    [() => sala('#cfe0ea', 0) + rep(4, (i) => B(110 + i * 155, 90, 120, 100, '#c9a25a', 4) + B(118 + i * 155, 98, 104, 84, P2, 2) + poe(z.peca, 170 + i * 155, 160, 0.9 + (i % 3) * 0.15, [-14, 8, 0, 20][i])) + [160, 320, 480, 640].map((x, i) => em(gent(i, 'acena'), x, 0.8)).join(''), 'Os desenhos foram para a parede ao lado. Há quem ache que ficaram melhores que o original.']],
  sirene: (z) => [
    [() => chao() + vai(B(-130, -110, 200, 92, '#d3403a', 8) + D('M70-100h34l24 40v42H70z', '#c0342f') + D('M80-90h20l16 28H80z', '#cfe6ee') + B(-130, -124, 190, 10, '#cfd6df', 3) + O(-86, -16, 19, X) + O(82, -16, 19, X) + mexe(B(76, -116, 16, 14, '#4b86b8', 3), 'pisca') + poe(z.peca, -40, -124, 1.2), [[-180, Y], [420, Y]], { dur: 3.4, jeito: 'linear' }), `Não havia carro-forte livre. ${z.T} voltou no caminhão dos bombeiros.`],
    [() => chao() + rep(4, (i) => em(gent(i, 'acena'), 90 + i * 110, 1)) + em(balao('De novo!', 220, 120), 0, 1, false, 0), 'Deram três voltas na praça, porque uma menina pediu. Depois mais uma, porque os bombeiros quiseram.'],
    [() => chao() + em(C.pedestal(), 420, 1.5) + peca(z, 420, 226, 1.9) + T('M560 400L470 210', '#8a5230', 8) + T('M600 400L510 210', '#8a5230', 8) + rep(7, (i) => T(`M${554 - i * 12} ${386 - i * 26}h40`, '#8a5230', 6)) + em(gent(4, 'acena', { frente: D('M-26-136q26-34 52 0z', '#d3403a') }), 230) + confete(18), 'Subiram a escada Magirus para colocar no pedestal. O pedestal tem um metro e vinte.']],
  festaRua: (z) => [
    [() => chao() + rep(9, (i) => D(`M${40 + i * 90} 90h40l-20 34z`, ['#e4576b', '#f2c65a', '#4b86b8', '#4f9a7a'][i % 4])) + T('M0 90Q400 130 800 90', '#4a4f63', 3) + em(C.bolo(), 400, 1.7) + em(gent(1, 'danca'), 210) + em(gent(5, 'danca'), 600), `${z.Em}, puseram bandeirinhas na rua e encomendaram um bolo igualzinho à peça.`],
    [() => chao() + em(C.bolo(), 300, 1.9) + peca(z, 520, 400, 2.2) + em(gent(3, 'treme'), 680, E, true) + em(balao('Qual é qual?', 430, 120), 0, 1.1, false, 0), 'Ficou tão parecido que houve um momento de tensão com a faca.'],
    [() => chao() + em(C.pedestal(), 400, 1.5) + peca(z, 400, 226, 1.9) + [130, 240, 560, 670].map((x, i) => em(gent(i, 'danca'), x, 1.05)).join('') + confete(28), `A verdadeira foi para o museu. A de chocolate não chegou ao fim da tarde.`]],
  selo: (z) => [
    [() => sala('#d9c8ae') + mesa(400, 260) + B(330, 196, 140, 120, P2, 3) + B(340, 206, 120, 100, '#cfe6ee', 2) + poe(z.peca, 400, 296, 1.2) + em(gent(5, 'aponta'), 190), `Para comemorar, ${z.t} virou selo do correio.`],
    [() => fundo('#c9784f') + rep(3, (i) => B(110 + i * 210, 110, 160, 190, P2, 2) + rep(8, (k) => O(110 + i * 210 + k * 23, 110, 5, '#c9784f') + O(110 + i * 210 + k * 23, 300, 5, '#c9784f')) + B(124 + i * 210, 124, 132, 140, ['#cfe6ee', '#f7e2b8', '#e9d3ea'][i], 2) + poe(z.peca, 190 + i * 210, 252, 1.5) + letra('1,00', 232 + i * 210, 288, 17, X)), 'Três cores, tiragem pequena. Esgotou antes do almoço.'],
    [() => chao() + rep(6, (i) => vai(B(-26, -18, 52, 36, P2, 2) + B(10, -14, 12, 14, '#e4576b', 1), [[-60 - i * 40, 330 - i * 40], [300 + i * 30, 120 + i * 20, 12], [860, 60 + i * 30, 20]], { dur: 5 + i * 0.4, foto: 1 })) + em(gent(5, 'acena'), 400), `E assim a peça roubada já visitou mais países que ${z.n === 'Madame' ? 'a Madame' : 'quem a levou'}. Desta vez, com carimbo.`]],
};

export const ENTRE5 = {
  bolao: [0, 'O bolão da Agência', (z) => [
    [() => sala() + B(440, 80, 250, 170, '#2f5a46', 6) + rep(4, (i) => letra(['Vitinho: 12', 'Cacau: 31', 'Íris: 33', 'Gato: 41'][i], 565, 118 + i * 36, 22)) + em(z.ator(z.e('cacau'), 'aponta'), 360) + em(z.ator(z.e('vitinho'), 'para'), 190), 'Na Agência, há um bolão secreto: quem acerta primeiro o culpado de cada caso.'],
    [() => sala() + mesa(420, 260) + em(gatoE(), 420, 1.5, false, 318) + em(z.ator(z.e('iris'), 'aponta'), 190) + em(z.ator(z.e('vitinho'), 'treme'), 640, E, true), 'O gato aposta sentando em cima de uma foto. Ninguém o ensinou.'],
    [() => sala() + em(gatoE(), 400, 2, false, 400) + poe(B(-40, -30, 80, 60, '#f2c65a', 10) + letra('1º', 0, 12, 34, X), 560, 200) + confete(20) + em(z.ator(z.e('cacau'), 'bate'), 190), 'Ganha desde março. O prêmio é sardinha. Ele insistiu.']]],
  alfinete: [0, 'O mapa do Vitinho', (z) => [
    [() => sala('#c9b79a', 0) + mapa(480, 190) + em(z.ator(z.e('vitinho'), 'aponta'), 220), 'Vitinho viu num filme: detetive sério tem mapa, alfinete e fio vermelho.'],
    [() => sala('#c9b79a', 0) + mapa(480, 190) + T('M360 150L440 220 560 130 600 240 400 260 520 170 340 210', '#e4433b', 3) + rep(7, (i) => O([360, 440, 560, 600, 400, 520, 340][i], [150, 220, 130, 240, 260, 170, 210][i], 6, '#e4433b')) + em(z.ator(z.e('vitinho'), 'treme'), 260), 'Ligou uma cidade à outra. E à outra. E à cadeira. E ao próprio sapato.'],
    [() => sala('#c9b79a', 0) + mapa(480, 190) + em(z.ator(z.e('vitinho'), 'rende'), 420) + T('M360 250Q470 290 480 330Q360 340 470 370Q370 380 480 392', '#e4433b', 4) + em(z.ator(z.e('iris'), 'para'), 200) + em(balao('Achei o nó.', 220, 120), 0, 1, false, 0), 'Íris levou vinte minutos para soltá-lo. No meio do fio, havia uma pista boa de verdade.']]],
  reuniaoA: [0, 'A reunião das quinze', (z) => [
    [() => sala() + mesa(420, 380) + em(z.ator(z.e('iris'), 'aponta'), 200) + [330, 430, 530].map((x, i) => em(z.ator([z.e('cacau'), z.e('vitinho'), povo(3)][i], 'senta'), x, 1)).join(''), 'Três da tarde, reunião sobre como fazer reuniões mais curtas.'],
    [() => sala('#c9b28f') + mesa(420, 380) + em(z.ator(z.e('iris'), 'aponta'), 200) + [330, 430, 530].map((x, i) => em(z.ator([z.e('cacau'), z.e('vitinho'), povo(3)][i], 'senta'), x, 1) + poe(C.zzz(), x, 210 - i * 14, 0.7)).join(''), 'Já são cinco e meia. A Íris está no slide quatro.'],
    [() => sala('#8a7a9a') + mesa(420, 380) + em(C.pombo(), 420, 2.2, false, 318) + B(460, 292, 60, 26, P2, 2) + em(z.ator(z.e('iris'), 'acena'), 200), 'Só o pombo tomou nota. A ata diz “prru”, e todo mundo concordou que resume bem.']]],
  bigode: [1, 'Bigode vencido', (z) => [
    [() => toca() + rep(8, (i) => D(`M${150 + (i % 4) * 150} ${150 + Math.floor(i / 4) * 80}q-20-18-44-4 8 22 44 10 36 12 44-10-24-14-44 4z`, ['#3b271c', '#8a5230', '#c9a25a', '#9aa6ba'][i % 4])) + em(z.ator(z.g(13), 'para'), 400, 1.1), 'No depósito de disfarces, dia de conferir a validade dos bigodes.'],
    [() => toca() + em(z.ator(z.g(13), 'aponta'), 300) + em(z.ator(z.g(14), 'treme'), 520, E, true) + em(balao('Venceu em abril!', 330, 110), 0, 1, false, 0), 'Metade estava vencida. A cola também. Isso explicava muita coisa.'],
    [() => chao() + em(z.ator(z.g(14), 'para'), 400) + vai(D('M0 0q-20-18-44-4 8 22 44 10 36 12 44-10-24-14-44 4z', '#3b271c'), [[400, 232], [520, 200, 40], [680, 90, 120]], { dur: 2.4 }) + em(gent(2, 'aponta'), 190), 'No dia seguinte, em pleno assalto, um bigode levantou voo sozinho. Foi visto pela última vez rumo ao sul.']]],
  parabens: [2, 'Parabéns, baixinho', (z) => [
    [() => toca() + em(C.bolo(), 400, 1.8) + [180, 290, 520, 630].map((x, i) => em(z.ator(z.g([0, 2, 5, 9][i]), 'para'), x, 1.1, i > 1)).join(''), 'Aniversário no esconderijo. Regra número um: nenhum barulho.'],
    [() => toca() + em(C.bolo(), 400, 1.8) + [180, 290, 520, 630].map((x, i) => em(z.ator(z.g([0, 2, 5, 9][i]), 'bate'), x, 1.1, i > 1)).join('') + em(balao('(parabéns…)', 400, 130), 0, 1, false, 0), 'Cantaram sussurrando. Bateram palmas com luvas. Comeram o bolo sem mastigar alto.'],
    [() => toca() + em(C.bolo(), 400, 1.8) + em(z.ator(z.g(0), 'treme'), 220) + em(z.ator(z.g(5), 'rende'), 600, E, true) + pum('FIUUU!', 400, 130, 0.6, 1.4), 'Tudo perfeito. Até alguém soprar a língua de sogra.']]],
  traduz: [3, 'Tradução simultânea', (z) => [
    [() => sala('#b9c4d6') + em(z.ator(z.e('iris'), 'para'), 200) + em(z.ator(z.e('cacau'), 'aponta'), 400) + em(gent(4, 'acena'), 610, E, true) + em(balao('Blá, blá, blá!', 600, 110), 0, 1, false, 0), 'Visita de um colega estrangeiro. Cacau garantiu que traduzia tudo.'],
    [() => sala('#b9c4d6') + em(z.ator(z.e('iris'), 'para'), 200) + em(z.ator(z.e('cacau'), 'aponta'), 400) + em(gent(4, 'danca'), 610, E, true) + em(balao('Ele disse: oi.', 380, 110), 0, 1, false, 0), 'Ele falou por onze minutos, com mapas e gestos. Cacau resumiu: “Ele disse oi”.'],
    [() => sala('#b9c4d6') + em(z.ator(z.e('iris'), 'acena'), 240) + em(z.ator(z.e('cacau'), 'acena'), 400) + em(gent(4, 'acena'), 560, E, true) + em(balao('Oi!', 240, 110), 0, 0.9, false, 0), 'Íris respondeu “oi”. Ele se emocionou. Às vezes é só isso mesmo.']]],
  boliche: [3, 'Noite de boliche', (z) => [
    [() => toca() + B(80, 380, 640, 50, '#c99a5f', 6) + rep(6, (i) => Q(600 + (i % 3) * 26 - (i > 2 ? -13 : 0), 352 - (i > 2 ? 18 : 0), 9, 24, P2) + B(591 + (i % 3) * 26 - (i > 2 ? -13 : 0), 338 - (i > 2 ? 18 : 0), 18, 4, '#e4433b')) + em(z.ator(z.g(12), 'aponta', { leva: O(0, 10, 15, '#4b3b78') }), 200), 'Terça é noite de boliche da quadrilha. A Madame não joga: ela observa a pista.'],
    [() => toca() + B(80, 380, 640, 50, '#c99a5f', 6) + vai(O(0, 0, 18, '#4b3b78'), [[240, 372], [600, 372, 720], [860, 372, 1080]], { dur: 2.6, jeito: 'linear', foto: 1 }) + rep(5, (i) => vai(Q(0, 0, 9, 24, P2), [[590 + i * 26, 352], [590 + i * 26, 352], [540 + i * 70, 180 + (i % 3) * 50, 200 + i * 60]], { dur: 2.6, foto: 2 })) + em(z.ator(z.g(13), 'rende'), 200), 'Bóris apostou que derrubava todos. Derrubou nove. O décimo cumprimentou.'],
    [() => toca() + em(gatoE(), 560, 1.6, false, 400) + Q(470, 372, 10, 27, P2) + B(460, 356, 20, 4, '#e4433b') + em(z.ator(z.g(13), 'senta'), 250), 'Descobriram depois que o décimo pino era o dos sapatos. E que o gato frequenta os dois lados.']]],
  alonga: [4, 'Alongamento', (z) => [
    [() => sala('#cfe3d6') + [200, 340, 480, 620].map((x, i) => em(z.ator([z.e('iris'), z.e('cacau'), z.e('bento'), z.e('taina')][i], 'rende'), x, 1.1)).join(''), 'Ordem da médica da Agência: dez minutos de alongamento por dia.'],
    [() => sala('#cfe3d6') + [200, 340, 620].map((x, i) => em(z.ator([z.e('iris'), z.e('cacau'), z.e('taina')][i], 'rende'), x, 1.1)).join('') + poe(z.ator(z.e('bento'), 'aponta'), 520, 350, 1.1, 88), 'Bento desceu até encostar a mão no chão. Muito bem. Agora, a volta.'],
    [() => sala('#cfe3d6') + mexe(poe(z.ator(z.e('bento'), 'acena'), 470, 384, 1.1, 88), 'balanca') + em(z.ator(z.e('cacau'), 'aponta'), 220) + em(balao('Daqui vejo tudo.', 420, 260), 0, 1, false, 0), 'Ficou ali até as quatro, e resolveu um caso: achou debaixo do armário a pista que faltava.']]],
  fotoG: [5, 'A foto do calendário', (z) => [
    [() => sala('#d9b8c4') + [170, 280, 390, 500, 610].map((x, i) => em(z.ator([z.e('iris'), z.e('cacau'), z.e('bento'), z.e('amara'), z.e('vitinho')][i], 'acena'), x, 1)).join(''), 'Foto oficial do calendário da Agência. Todo mundo olhando para a frente, por favor.'],
    [() => sala('#d9b8c4') + [170, 280, 390, 500].map((x, i) => em(z.ator([z.e('iris'), z.e('cacau'), z.e('bento'), z.e('amara')][i], ['aponta', 'treme', 'danca', 'para'][i]), x, 1, i % 2 === 0)).join('') + anda(z.ator(z.e('vitinho'), 'corre'), 620, 860, { dur: 1.6, e: 1 }) + some(B(0, 0, 800, 450, '#fff', 0, 'opacity=".85"'), 1.4, 1.6), 'Trinta e sete tentativas. Em todas, alguém piscou, espirrou ou foi atender a porta.'],
    [() => sala('#d9b8c4') + B(190, 60, 420, 300, P2, 6) + B(206, 76, 388, 230, '#cfe6ee', 3) + em(gatoE(), 400, 2.4, false, 300) + letra('JANEIRO', 400, 344, 30, X), 'O calendário saiu com doze fotos do gato. Vendeu como nunca.']]],
  malaK: [6, 'A mala do Kenji', (z) => [
    [() => sala('#cfd6c0') + em(C.mala('#3a6ea8'), 420, 1.6) + em(z.ator(z.e('kenji'), 'aponta'), 240) + em(balao('Cabe.', 260, 120), 0, 0.9, false, 0), 'Kenji viaja com uma mala só. Pequena. Dobra tudo com uma técnica que não conta a ninguém.'],
    [() => sala('#cfd6c0') + em(C.mala('#3a6ea8'), 420, 1.6) + [[C.barco(), 0.5], [C.cavalo(), 0.45], [C.trave(), 0.5]].map(([s, e], i) => vai(poe(s, 0, 0, e), [[620, 120 + i * 90], [470, 180], [420, 320, 0, 0.1]], { dur: 2.4, espera: i * 0.9, foto: 0 })).join('') + em(z.ator(z.e('kenji'), 'acena'), 220), 'Camisas, sapatos, uma cafeteira, uma barraca, o barco.'],
    [() => sala('#cfd6c0') + em(C.mala('#3a6ea8'), 400, 1.6) + em(z.ator(z.e('vitinho'), 'treme'), 560, E, true) + em(z.ator(z.e('kenji'), 'para'), 230) + em(balao('E o Bento?', 580, 110), 0, 1, false, 0), 'Vitinho pediu para aprender. Praticou a tarde toda. Ainda estão procurando o Bento.']]],
  carneiros: [7, 'A Madame não dorme', (z) => [
    [() => fundo('#232a55', B(0, 372, 800, 78, '#181d3f') + O(660, 90, 28, '#fbf1cf')) + em(z.ator(z.g(12), 'senta'), 250) + [470, 560].map((x) => em(Q(0, -24, 30, 20, P2) + O(28, -34, 10, X) + T('M-14-8V0M12-8V0', X, 5), x, 1.2)).join(''), 'Três da manhã no esconderijo. A Madame conta carneiros.'],
    [() => fundo('#232a55', B(0, 372, 800, 78, '#181d3f') + O(660, 90, 28, '#fbf1cf')) + B(390, 330, 120, 10, '#8a5230') + B(400, 320, 8, 60, '#8a5230') + B(492, 320, 8, 60, '#8a5230') + vai(Q(0, -24, 30, 20, P2) + O(28, -34, 10, X) + B(14, -40, 28, 7, X, 3), [[250, Y], [450, 270, -12], [680, Y]], { dur: 2.6 }) + em(z.ator(z.g(12), 'aponta'), 130), 'O de número quarenta e três passou de máscara. Ela reparou. Ela sempre repara.'],
    [() => fundo('#232a55', B(0, 372, 800, 78, '#181d3f') + O(660, 90, 28, '#fbf1cf')) + em(z.ator(z.g(12), 'treme'), 250) + em(z.ator(z.g(16), 'acena'), 620, 1.1, true) + em(Q(0, -24, 30, 20, P2) + O(28, -34, 10, X), 520, 1.2) + em(balao('Devolve!', 300, 120), 0, 1, false, 0), 'Faltava um. Alguém tinha roubado um carneiro de dentro da insônia dela. Silvano Avesso mandou lembranças.']]],
  regador: [1, 'Operação Regador', (z) => [
    [() => sala('#cfe3d6') + em(z.ator(z.e('cacau'), 'anda', { leva: B(-10, -8, 30, 24, '#4b86b8', 5) + T('M20 2l20-14', '#4b86b8', 5) }), 260) + em(B(-20, -30, 40, 30, '#b8663c', 4) + T('M0-30V-90', '#3f7f4f', 7) + Q(-14, -92, 16, 9, '#4f9a5f') + Q(14, -84, 16, 9, '#4f9a5f'), 560, 1.4), 'Aviso no mural: a samambaia da recepção morreu de sede nas férias. Nunca mais.'],
    [() => sala('#cfe3d6') + mar(360, '#5fa8c8') + [200, 330, 620].map((x, i) => em(z.ator([z.e('iris'), z.e('vitinho'), povo(3)][i], 'para', { leva: B(-10, -8, 30, 24, '#4b86b8', 5) + T('M20 2l20-14', '#4b86b8', 5) }), x, 1.1)).join(''), 'Todo mundo regou. Cada um achou que era o único. Foram dezenove regadores.'],
    [() => sala('#cfe3d6') + mar(330, '#5fa8c8') + vai(poe(C.cisne(), 0, 0, 1) + poe(z.ator(z.e('vitinho'), 'acena'), -10, -40, 0.75), [[250, 392], [480, 388]], { dur: 6, volta: true }) + em(C.pato(), 640, 1.2, true, 402), 'A planta passa bem. A recepção agora tem pedalinho.']]],
};
export const TITULO5 = {
  PEGO: { corrida: 'Seu carro chegou', retrato: 'Modo retrato', fragil: 'Este lado para cima', afinador: 'Fá, com espirro', impedido: 'Impedimento', danca: 'Cinco, seis, sete, oito', silencio: 'Devolução em atraso', pulapula: 'Altos e baixos', fila: 'Ninguém fura fila', neve: 'Frio na barriga', patinete: 'Um por cento', espelhos: 'Cercado por dois' },
  FOGE: { trem: 'Duas portas', excursao: 'Trinta e um', neblina: 'Tempo instável', pipa: 'Com linha', aplauso: 'Bravo!', caixas: 'Duzentas caixas', sosias: 'Segundo lugar', faxina: 'Chão molhado' },
  VOLTA: { achados: 'Achados e perdidos', janela: 'Lugar na janela', paninho: 'Um paninho', turno: 'Três a zero', excursaoV: 'Visita escolar', sirene: 'Com sirene', festaRua: 'Qual é o bolo?', selo: 'Virou selo' },
};
