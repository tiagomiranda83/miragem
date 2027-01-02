// A virada: quem perde um caso não o entrega a ninguém. A pessoa que fugiu se acha a salvo e faz o que todo mundo faz:
// posta. Em três etapas, sem relógio, só com o que é público, quem joga descobre o perfil, a cidade e o lugar exato.
// Resolveu, o caso é de quem joga. Acabou a bateria, o caso fica em aberto: ninguém mais termina por você.
// Cada enigma tem uma resposta só, e tudo o que é preciso está na tela. `certa` nunca vai para a visão.
import { GANGUE, TRACOS, dados, distinta, primeiro } from './caso.js?v=0e29fbf5';
import { LUGAR, TODAS, noLugar } from './imaginario.js?v=0e29fbf5';
import { ELENCO } from './arte.js?v=0e29fbf5';
import { RIVAIS } from './campanha.js?v=0e29fbf5';
import { relogio } from './agora.js?v=0e29fbf5';
import { cidade, retrato } from '../cenario.js?v=0e29fbf5';
import { B, D, G, O, Q, T, figurao, rep } from './luxo.js?v=0e29fbf5';
import { erro, inteiro, jm, seq } from '../util.js?v=0e29fbf5';
export { ABERTO, ENTREGA, PARTE } from '../dados/abertos.js?v=0e29fbf5';

const X = '#2b2338', P2 = '#fffaf0', maiu = (s) => s[0].toUpperCase() + s.slice(1);
const txt = (t, x, y, n, c = X, p = 800, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${n}" font-weight="${p}" fill="${c}">${t}</text>`;

// ---------- 1. o perfil certo: o que a pessoa é aparece no que ela posta, sem dizer com todas as letras ----------
const POSTS = {
  paixao: {
    violão: ['Seis cordas, três acordes e um vizinho batendo na parede.', 'Afinei. Desafinei. Chamei de jazz.'], xadrez: ['Perdi a rainha. Não, não é o que vocês estão pensando.', 'Joguei contra mim. Roubei. Perdi.'],
    surfe: ['O mar estava bom. Eu, nem tanto. Engoli meio oceano.', 'Parafina no cabelo é estilo, sim.'], astronomia: ['Saturno tem anéis e eu não tenho nem um parafuso.', 'Passei a noite com o pescoço para cima. Valeu cada torcicolo.'],
    dança: ['Dois para lá, dois para cá, e um vaso a menos.', 'O porteiro pediu para eu não fazer passinho no elevador.'], pescaria: ['Seis horas em silêncio. Peguei uma bota e uma gripe.', 'O que eu peguei era DESTE tamanho. A foto não saiu.'],
    mágica: ['Sumi com a moeda. Agora não acho a moeda.', 'O coelho pediu aumento.'], origami: ['Era para ser um cisne. Digamos que é um guardanapo sensível.', 'Mil dobras e um corte no dedo.'],
  },
  gosto: {
    pimenta: ['Pedi com bastante. Chorei. Pedi mais.', 'O garçom perguntou se eu tinha certeza. Ele trouxe um copo de leite por conta dele.'], sorvete: ['Três bolas e nenhum arrependimento. Está escorrendo no cotovelo.', 'Está nevando? Ótimo, assim não derrete.'],
    café: ['Quinta xícara. Já vi o futuro. Ele treme.', 'Só durmo às quatro. Não sei por quê. Passa a garrafa.'], manga: ['Fiapo no dente desde terça. Não largo por nada.', 'Comi no pé, com a camisa branca. Era branca.'],
    queijo: ['A mala apitou no raio X. Era só um meia-cura.', 'Ganhei flores. Troquei por um pedaço de gorgonzola.'], pipoca: ['Cheguei no fim do filme, mas o balde estava cheio, e era isso que importava.', 'Achei um milho no bolso. De quando? Não interessa.'],
    limão: ['Chupei puro, sem careta. Mentira, olhem a minha cara.', 'Espremi no peixe, na salada e no olho do vizinho. Foi sem querer.'], brigadeiro: ['Era para enrolar. Comi de colher, na panela.', 'Festa de criança que não conheço. Só passei na mesa do bolo.'],
  },
  medo: {
    galinha: ['Mudei de calçada. Ela também. Não estou bem.', 'Hotel lindo, mas tem um galinheiro. Dormi no carro.'], palhaço: ['Nariz vermelho à vista. Cancelei o aniversário.', 'O circo chegou à cidade. Eu saí.'],
    elevador: ['Vigésimo andar, de escada, de novo. Panturrilha de aço.', 'Ele fechou a porta olhando para mim. Fui a pé.'], trovão: ['Relampejou. Estou escrevendo debaixo da cama.', 'Previsão de tempestade: já pus o travesseiro na cabeça.'],
    borboleta: ['Jardim bonito, até uma delas pousar em mim. Gritei fininho.', 'Ela tem asas de olho. OLHO. Quem aprovou isso?'], dentista: ['Ouvi um motorzinho e pulei a janela. Era o liquidificador.', 'Desmarquei pela nona vez. O dente entende.'],
    aspirador: ['A camareira ligou aquela coisa. Estou em cima da mesa.', 'Prefiro o pó. O pó não ronca.'], gelatina: ['Serviram uma coisa verde que TREME. Saí sem pagar.', 'Se a sobremesa se mexe sozinha, eu não confio.'],
  },
  veiculo: {
    moto: ['Duas rodas, vento na cara e um besouro no dente.', 'O capacete bagunçou o penteado. O penteado agradeceu.'], balão: ['Subi. Agora é ver onde desce.', 'Trânsito? Não conheço. Aqui em cima só tem urubu.'],
    patins: ['Oito rodinhas e nenhum freio. Cuidado aí na frente!', 'Ladeira? Que ladeiraaaaaaa'], conversível: ['Capota aberta, chuva forte. Foi uma decisão.', 'Perdi dois chapéus na estrada. Sem teto é assim.'],
    bicicleta: ['A corrente caiu no meio da subida. A minha dignidade também.', 'Campainha nova: trim-trim! Saiam da ciclovia.'], trator: ['Doze quilômetros por hora. A paisagem agradece.', 'Buzinaram atrás de mim. Eu arei a faixa da direita.'],
    patinete: ['Uma perna empurra, a outra reclama.', 'Estacionei dobrado debaixo do braço.'], caiaque: ['Remo de um lado, remo do outro, e a maré rindo de mim.', 'Cheguei ao jantar molhado da cintura para baixo.'],
  },
  mania: {
    assobiar: ['O passarinho respondeu. Agora somos uma dupla.', 'Pediram que eu saísse da biblioteca. Fiu-fiu.'], rimar: ['Pedi pão com manteiga e mel, e subi para o quarto do hotel.', 'O recepcionista achou ruim: eu só respondo assim.'],
    'três relógios': ['São 15h02, 15h04 e 14h58. Gosto de ter opções.', 'Pulso esquerdo: dois. Direito: um. Atraso: todos.'], espirrar: ['Atch… espera… atch… já volto… ATCHIM.', 'Saúde para mim, e para os 41 que responderam hoje.'],
    'contar degraus': ['Da rua até aqui são 312. Conferi descendo: 311. Vou subir de novo.', 'Torre linda. 1.204. Perguntem qualquer coisa.'], 'falar com plantas': ['A samambaia do saguão concorda comigo.', 'Contei o meu dia ao cacto. Ele é de poucas palavras.'],
    'estalar os dedos': ['Tec, tec, tec. A moça do lado mudou de lugar.', 'Dez de uma vez! Chamaram um médico.'], bocejar: ['Aaaah… bom dia… aaaah… boa noite.', 'O museu inteiro pegou o meu sono. Uma excursão caiu.'],
  },
  companhia: {
    papagaio: ['Ele repetiu a senha do hotel para o saguão inteiro.', 'Pedi silêncio. Ele pediu também. Três vezes.'], tartaruga: ['Saímos para passear às oito. Já estamos quase na esquina.', 'Ela trouxe a casa. Economizei uma diária.'],
    cachorro: ['Ele late para a mala. Ele sabe.', 'Comeu a passagem de volta. Bom garoto.'], iguana: ['Ela toma sol, eu tomo prejuízo.', 'Ficou verde de raiva. Mentira, ela é assim.'],
    gato: ['Dormiu em cima do mapa. Vamos para onde ele deixar.', 'Derrubou o copo me olhando nos olhos.'], coruja: ['Ela vira a cabeça inteira para me julgar.', 'Acordada de noite, dorme de dia. Dividimos bem o quarto.'],
    'porquinho-da-índia': ['Cabe no bolso do casaco. O bolso, agora, tem serragem.', 'Ele fez cuí-cuí no cinema. Fingi que fui eu.'],
  },
};
const ARROBA = ['@naofui.eu', '@turista_normal', '@so.olhando', '@cidadao.exemplar', '@zero.suspeitas', '@quero.ferias', '@ninguem.aqui', '@saindo.de.fininho', '@pessoa_comum', '@bigode.postico', '@mala.pronta', '@nem.te.conto', '@sol.e.sombra', '@rapidinho.ja.volto'], BICHO = ['🎩', '🦆', '🌵', '🍍', '🧦', '🪴', '🐙', '🥐', '🧢', '🍉', '🦩', '🪁'];
export const SUBS = Object.keys(POSTS), temPost = (k, v) => POSTS[k][v]?.length > 1;
function perfil(R, { q, n }) {
  const s = GANGUE[q], ks = R.mistura(SUBS.filter((k) => POSTS[k][s[k]])).slice(0, 3), outro = (k) => R.um(Object.keys(POSTS[k]).filter((v) => v !== s[k])), nomes = R.mistura(ARROBA), bic = R.mistura(BICHO), certa = R.ate(4);
  const falsos = R.mistura([[1, 1, 0], [1, 0, 1], [0, 1, 1], ...(n ? [] : [[0, 0, 1]])]).slice(0, 3), cards = seq(4).map((i) => { const m = i === certa ? [1, 1, 1] : falsos[i - (i > certa)]; return { at: nomes[i], av: bic[i], p: R.mistura(ks.map((k, j) => { const v = m[j] ? s[k] : outro(k); return [k, v, R.ate(2)]; })) }; });
  return { k: 'perfil', certa, sabe: ks.map((k) => [k, s[k]]), c: cards };
}

// ---------- 1. a conta certa, só pelos números que qualquer um vê ----------
const COMIDA = ['🍍', '🥐', '🍉', '🧀', '🍕'], ANIMAL = ['🦆', '🐙', '🦩', '🐢', '🦉'], COISA = ['🎩', '🧦', '🪁', '🧢', '🌂'];
const FILTRO = {
  segue: [(c) => c.segue > c.seg, 'Segue mais gente do que tem de seguidores.'], famosa: [(c) => c.seg > c.segue, 'Tem mais seguidores do que gente que segue.'], nova: [(c) => c.desde >= 2024, 'A conta é nova: foi aberta de 2024 para cá.'], velha: [(c) => c.desde < 2024, 'A conta é antiga: foi aberta antes de 2024.'],
  noite: [(c) => c.h < 6, 'Só posta de madrugada, antes das 6h.'], dia: [(c) => c.h >= 6, 'Nunca posta de madrugada.'], pouco: [(c) => c.posts < 50, 'Publicou menos de 50 vezes.'], muito: [(c) => c.posts >= 50, 'Publicou 50 vezes ou mais.'],
  par: [(c) => c.posts % 2 === 0, 'O número de publicações é par. A Cacau reparou.'], impar: [(c) => c.posts % 2 === 1, 'O número de publicações é ímpar. A Cacau reparou.'], come: [(c) => c.tipo === 0, 'O desenho do perfil é de comer.'], bicho: [(c) => c.tipo === 1, 'O desenho do perfil é um bicho.'],
};
function conta(R, { n }) {
  for (let t = 0; t < 4000; t++) {
    const nomes = R.mistura(ARROBA), c = seq(n ? 6 : 5).map((i) => { const tipo = R.ate(3); return { at: nomes[i], tipo, av: [COMIDA, ANIMAL, COISA][tipo][(i + R.ate(3)) % 5], seg: 3 + R.ate(900), segue: 3 + R.ate(900), desde: 2019 + R.ate(8), h: R.n() < 0.45 ? R.ate(6) : 8 + R.ate(14), posts: 8 + R.ate(R.n() < 0.5 ? 40 : 300) }; });
    if (new Set(c.map((x) => x.av)).size < c.length) continue; const fs = R.mistura(Object.keys(FILTRO)).slice(0, 3), passa = (l) => seq(c.length).filter((i) => l.every((f) => FILTRO[f][0](c[i]))), ok = passa(fs);
    if (ok.length !== 1 || fs.some((f) => passa(fs.filter((x) => x !== f)).length < 2)) continue; return { k: 'conta', certa: ok[0], fs, c };
  }
  return perfil(R, { q: 0, n: 0 });
}

// ---------- 2. três fotos, e duas são montagem: numa foto de verdade, tudo combina ----------
const CENA_H = { dia: [12, ['Meio-dia, sol a pino. Passei protetor até no chapéu.', 'Almoço ao ar livre, com óculos escuros.']], noite: [22, ['Dez da noite, e a cidade toda acesa.', 'Fim de noite, caminhando sob as estrelas.']] };
const FURO = { moeda: (a, b) => `o dinheiro: ${noLugar.em(a)} se paga em ${a.moeda}, não em ${b.moeda}`, lingua: (a, b) => `a língua: ${noLugar.em(a)} se fala ${a.lingua}, não ${b.lingua}`, comida: (a, b) => `o prato: ${b.comida} é de ${b.nome}`, hora: (a, b, p) => `o céu: o texto diz ${p.diz === 'dia' ? 'meio-dia' : 'dez da noite'}, e a foto mostra ${p.ceu === 'dia' ? 'o sol lá no alto' : 'noite fechada'}` };
function foto(R, { cs, dest }) {
  const l = R.mistura([dest, ...cs.slice(0, 2)]), certa = l.indexOf(dest), fs = R.mistura(Object.keys(FURO)).slice(0, 2); let u = 0;
  return { k: 'foto', certa, p: l.map((cid, i) => { const diz = R.um(['dia', 'noite']), f = i === certa ? null : fs[u++], troca = R.um(l.filter((x) => x !== cid)), de = (k) => (f === k ? troca : cid); return { cid, diz, t: R.ate(2), ceu: f === 'hora' ? (diz === 'dia' ? 'noite' : 'dia') : diz, moeda: de('moeda'), lingua: de('lingua'), comida: de('comida'), ...(f && { f, troca }) }; }) };
}

// ---------- 2. que horas são aí? ----------
const emMin = (id, d) => { const a = relogio(id, d), b = relogio('brasilia', d); return a && b ? a.min - b.min : null; };
function fuso(R, { cs, dest, n }, d = new Date()) {
  const dif = (x) => emMin(x, d), D0 = dif(dest); if (D0 == null || D0 % 60 || !D0) return null; const l = [dest]; for (const x of cs) { const y = dif(x); if (y != null && y % 60 === 0 && y && l.every((z) => Math.abs(dif(z) - y) >= 120)) l.push(x); if (l.length > 3) break; } if (l.length < 4) return null;
  const op = R.mistura(l), dh = D0 / 60; let h; for (let t = 0; t < 60; t++) { h = R.ate(24); const y = h + dh; if (n || (y >= 0 && y < 24)) break; }
  return { k: 'fuso', certa: op.indexOf(dest), op, dif: op.map((x) => dif(x) / 60), h, la: (((h + dh) % 24) + 24) % 24, m: R.ate(12) * 5 };
}

// ---------- 2. vazou o grupo da quadrilha ----------
const ZAP = ['Tia do Crochê', 'Capitã Boia', 'Primo do Primo', 'DJ Nuvem', 'Zeus da Silva', 'Garçom Fantasma', 'O Número 9', 'Dona Mala'], QUANTOS = ['nenhuma', 'só uma', 'exatamente duas', 'exatamente três'];
const DIZ = { em: [(a, x) => x === a[0], (c) => `Foi para ${c[0]}, certeza.`], nao: [(a, x) => x !== a[0], (c) => `Para ${c[0]} é que não foi.`], ou: [(a, x) => x === a[0] || x === a[1], (c) => `Ou ${c[0]}, ou ${c[1]}. Uma das duas.`], nem: [(a, x) => x !== a[0] && x !== a[1], (c) => `Nem ${c[0]}, nem ${c[1]}.`] };
function grupo(R, { cs, dest, n }) {
  const op = R.mistura([dest, ...cs.slice(0, 3)]), certa = op.indexOf(dest), N = n ? 4 : 3;
  for (let t = 0; t < 6000; t++) {
    const fs = seq(N).map(() => { const k = R.um(Object.keys(DIZ)), a = R.mistura(seq(4)).slice(0, k === 'ou' || k === 'nem' ? 2 : 1); return [k, a]; }), V = n > 1 ? R.um([1, 2, 3]) : R.um([1, N - 1]), cabe = (x) => fs.filter(([k, a]) => DIZ[k][0](a, x)).length === V;
    if (new Set(fs.map(([k, a]) => k + [...a].sort())).size < N || seq(4).filter(cabe).join() !== String(certa)) continue; if (!n && fs.filter(([k]) => k === 'em').length < 1) continue; return { k: 'grupo', certa, op, fs, V, nomes: R.mistura(ZAP).slice(0, N) };
  }
  return null;
}

// ---------- 3. quantas quadras: três distâncias e um lugar só ----------
const MARCO = [['🗼', 'da torre'], ['⛲', 'da fonte'], ['🚉', 'da estação'], ['🎡', 'da roda-gigante'], ['⚓', 'do cais'], ['🎪', 'do circo'], ['⛪', 'da igreja'], ['🏟️', 'do estádio']], PASSEIO = ['Caminhei {n} quadras {m} até aqui. Meu relógio comemorou com fogos.', 'Vim a pé {m}: {n} quadras. O sapato novo discorda da ideia.', 'O entregador reclamou: “são {n} quadras {m}!”'];
const anda = (a, b, N) => Math.abs((a % N) - (b % N)) + Math.abs(Math.floor(a / N) - Math.floor(b / N));
function quadras(R, { n }) {
  const N = n ? 7 : 6; for (let t = 0; t < 4000; t++) { const ms = R.mistura(MARCO).slice(0, 3), em = R.mistura(seq(N * N)).slice(0, 4), [alvo, ...p] = em, ds = p.map((x) => anda(alvo, x, N)), serve = seq(N * N).filter((c) => !p.includes(c) && p.every((x, i) => anda(c, x, N) === ds[i])); if (serve.length !== 1 || ds.some((x) => x < 2 || x > 7) || p.some((a, i) => p.some((b, j) => j > i && anda(a, b, N) < 3))) continue; if (seq(3).some((i) => seq(N * N).filter((c) => !p.includes(c) && p.every((x, j) => j === i || anda(c, x, N) === ds[j])).length < 2)) continue; return { k: 'quadras', certa: alvo, N, p, ds, ms: ms.map((x) => MARCO.indexOf(x)), fr: R.mistura(seq(3)), livre: !n }; }
  return null;
}

// ---------- 3. três transmissões ao mesmo tempo, e só uma tem gente de verdade ----------
// cada objeto: [o desenho certo ou errado, o que estava errado]
const mao = (k) => O(0, 0, 11, '#f1c9a5') + rep(k, (i) => { const a = (-90 + (i - (k - 1) / 2) * (150 / k)) * Math.PI / 180; return T(`M${(Math.cos(a) * 9).toFixed(1)} ${(Math.sin(a) * 9).toFixed(1)}L${(Math.cos(a) * 24).toFixed(1)} ${(Math.sin(a) * 24).toFixed(1)}`, '#f1c9a5', 6); });
const gatoD = (r) => Q(0, -12, 16, 12, '#4a4052') + O(13, -28, 9, '#4a4052') + D('M6-34l1-9 6 5zM20-34l0-9-6 5z', '#4a4052') + O(10, -29, 1.6, '#ffd54a') + O(17, -29, 1.6, '#ffd54a') + T('M-14-12q-14-4-12-22', '#4a4052', 5) + (r ? '' : T('M-14-9q-20 2-22-14', '#4a4052', 5));
const OBJ = {
  relogio: [(r, s) => B(-38, -17, 76, 34, X, 6) + txt(r ? ['14:35', '20:10', '09:45'][s % 3] : ['14:75', '27:10', '09:85'][s % 3], 0, 9, 24, '#6fdcc0'), 'o relógio marcava uma hora que não existe'],
  calendario: [(r, s) => B(-28, -32, 56, 64, P2, 5) + B(-28, -32, 56, 18, '#e4433b', 5) + txt(['FEV', 'ABR', 'JUN'][s % 3], 0, -18, 14, '#fff') + txt(r ? ['27', '29', '30'][s % 3] : ['31', '32', '31'][s % 3], 0, 22, 32), 'o calendário tinha um dia que nunca chega'],
  mao: [(r) => mao(r ? 5 : 8), 'a mão tinha oito dedos'],
  gato: [(r) => gatoD(r), 'o gato tinha dois rabos'],
  placa: [(r, s) => B(-46, -17, 92, 34, '#f2c65a', 6) + txt(r ? ['SAÍDA', 'CAFÉ', 'HOTEL'][s % 3] : ['SAÍAD', 'CFAÉ', 'HTOEL'][s % 3], 0, 9, 24), 'as letras da placa estavam embaralhadas'],
  caneca: [(r) => B(-34, 16, 68, 7, '#8a5230', 2) + `<g transform="translate(0 ${r ? 0 : -26})">${B(-12, -10, 24, 26, '#4b86b8', 4) + T('M12-4q12 2 0 14', '#4b86b8', 4) + T('M-5-16q4-6 0-12M5-16q4-6 0-12', 'rgba(255,255,255,.7)', 2.4)}</g>` + (r ? '' : Q(0, 14, 14, 3, 'rgba(0,0,0,.25)')), 'a caneca flutuava em cima da mesa'],
  espelho: [(r) => Q(0, 0, 26, 32, '#c9a06a') + Q(0, 0, 21, 27, '#cfe6ee') + O(0, 6, 10, '#f1c9a5') + B(-9, 3, 18, 4, X, 2) + (r ? B(-13, -6, 26, 4, X, 1) + B(-8, -20, 16, 15, X, 1) : D('M-13-2q0-16 13-16t13 16z', '#e4576b') + O(0, -19, 4, P2)), 'no espelho, a cartola virava gorro'],
};
const POS = { relogio: [64, 34], calendario: [44, 128], mao: [250, 92], gato: [318, 176], placa: [318, 36], caneca: [88, 180], espelho: [348, 104] }, TOM = ['#5f6f9a', '#8a6a8f', '#5f8a7a'];
function clone(R, { n }) {
  const ks = R.mistura(Object.keys(OBJ)).slice(0, 5), certa = R.ate(3), e = R.mistura(ks), por = n ? 1 : 2; let u = 0;
  return { k: 'clone', certa, ks, j: seq(3).map((i) => ({ s: R.ate(3), cor: i, ruim: i === certa ? [] : e.slice(u, (u += por)) })) };
}
const janela = (j, ks) => `<svg viewBox="0 0 400 210" aria-hidden="true">${B(0, 0, 400, 210, TOM[j.cor])}${B(0, 186, 400, 24, 'rgba(0,0,0,.25)')}${G(196, 206, 3.1, figurao({ cor: 4, pose: 0 }))}${ks.map((k) => `<g transform="translate(${POS[k]})${k === 'mao' ? ' rotate(8)' : ''}">${OBJ[k][0](!j.ruim.includes(k), j.s)}</g>`).join('')}${B(8, 8, 0, 0, 'none')}</svg>`;

// ---------- 3. que casa é? ----------
const CORES = [['amarela', '#f2c65a'], ['azul', '#5b9bd0'], ['verde', '#63a877'], ['rosa', '#ee8fb0'], ['branca', '#f6f1e6'], ['laranja', '#ef8f4e']];
const PISTA = {
  gato: [(h) => h.gato, () => 'Tem um gato na janela. Ele me julgou.'], semgato: [(h) => !h.gato, () => 'Não tem gato na janela. Procurei bastante.'], toldo: [(h) => h.toldo, () => 'É a que tem toldo listrado.'], semtoldo: [(h) => !h.toldo, () => 'Não tem toldo. Tomei chuva.'],
  dois: [(h) => h.and === 2, () => 'Tem dois andares.'], um: [(h) => h.and === 1, () => 'É casa baixinha, de um andar só.'], flor: [(h) => h.flor, () => 'Tem um vaso de flor na porta.'], semflor: [(h) => !h.flor, () => 'Nada de flor na porta.'],
  dir: [(h, i, l, a) => i === a + 1, (l, a) => `Fica logo à direita da casa ${CORES[l[a].cor][0]}.`], esq: [(h, i, l, a) => i === a - 1, (l, a) => `Fica logo à esquerda da casa ${CORES[l[a].cor][0]}.`], depois: [(h, i, l, a) => i > a, (l, a) => `Fica em algum lugar à direita da casa ${CORES[l[a].cor][0]}.`], antes: [(h, i, l, a) => i < a, (l, a) => `Fica em algum lugar à esquerda da casa ${CORES[l[a].cor][0]}.`], ponta: [(h, i, l) => i > 0 && i < l.length - 1, () => 'Não é a da ponta: tem vizinho dos dois lados.'],
};
function rua(R, { n }) {
  const N = n ? 6 : 5; for (let t = 0; t < 6000; t++) {
    const l = R.mistura(seq(6)).slice(0, N).map((cor) => ({ cor, gato: R.n() < 0.5, toldo: R.n() < 0.5, and: 1 + R.ate(2), flor: R.n() < 0.5 })), ps = R.mistura(Object.keys(PISTA)).slice(0, 3).map((k) => [k, R.ate(N)]), passa = (q) => seq(N).filter((i) => q.every(([k, a]) => PISTA[k][0](l[i], i, l, a) && !(['dir', 'esq', 'depois', 'antes'].includes(k) && i === a))), ok = passa(ps);
    if (ok.length !== 1 || !ps.some(([k]) => ['dir', 'esq', 'depois', 'antes', 'ponta'].includes(k)) || ps.some((p) => passa(ps.filter((x) => x !== p)).length < 2)) continue; return { k: 'rua', certa: ok[0], l, ps };
  }
  return null;
}
const casa = (h) => { const c = CORES[h.cor][1], y = h.and === 2 ? 44 : 84, jan = (x, yy, g) => B(x, yy, 22, 24, '#cfe6ee', 2, `stroke="${X}" stroke-width="2"`) + (g ? O(x + 11, yy + 15, 6, '#4a4052') + D(`M${x + 6} ${yy + 12}l1-7 5 4zM${x + 16} ${yy + 12}l-1-7-5 4z`, '#4a4052') : ''); return `<svg viewBox="0 0 100 170" aria-hidden="true">${D(`M4 ${y}L50 ${y - 32} 96 ${y}z`, '#8a4a3a')}${B(10, y, 80, 160 - y, c, 0, `stroke="${X}" stroke-width="2.4"`)}${h.and === 2 ? jan(20, 56, h.gato) + jan(58, 56) + jan(20, 104) : jan(20, 104, h.gato)}${B(56, 112, 24, 48, '#8a5230', 2)}${O(75, 137, 2.4, '#ffd54a')}${h.toldo ? rep(4, (i) => B(50 + i * 9, 98, 9, 14, i % 2 ? '#fff' : '#e4433b')) : ''}${h.flor ? B(84, 148, 12, 12, '#b8663c', 2) + O(90, 142, 6, '#e4576b') + O(90, 142, 2, '#ffd54a') : ''}${B(0, 160, 100, 10, '#9a9084')}</svg>`; };

// ---------- a partida ----------
const FAZ = { perfil, conta, foto, fuso, grupo, quadras, clone, rua }, FASE = [['perfil', 'conta'], ['foto', 'fuso', 'grupo'], ['quadras', 'clone', 'rua']];
export const TIPOS = FASE.flat();
// cidades que não se confundem: moeda e língua diferentes, e nada de lugar inventado
const servem = TODAS.filter((c) => !c.imag && c.moeda && c.comida && c.oi);
// passos: 3 numa virada, 5 no caso especial. `evita`: tipos que a pessoa viu há pouco
export function nova(R, { q, por, n = 0, perto, longe = [], passos = 3, evita = [] }) {
  const pool = (perto || []).filter((c) => servem.includes(c) && !longe.includes(c.id)), base = new Set(pool.map((c) => c.moeda)).size > 5 ? pool : servem.filter((c) => !longe.includes(c.id)), fases = passos === 5 ? [0, 1, 1, 2, 2] : [0, 1, 2], usados = [];
  for (let t = 0; t < 200; t++) {
    const d = R.um(base), cs = []; for (const c of R.mistura(base)) { if (c.id !== d.id && distinta(c, d) && c.comida !== d.comida && cs.every((x) => distinta(LUGAR[x], c) && LUGAR[x].comida !== c.comida)) cs.push(c.id); if (cs.length > 9) break; } if (cs.length < 5) continue;
    usados.length = 0; const ontem = cs.pop(), S = fases.map((f, i) => { const d1 = passos === 5 && i === 1; const op = FASE[f].filter((k) => !usados.includes(k)), bons = op.filter((k) => !evita.includes(k)); let s = null; for (const k of [...R.mistura(bons), ...R.mistura(op)]) { s = FAZ[k](R, { q, n, cs: R.mistura(cs), dest: d1 ? ontem : d.id }); if (s) { usados.push(s.k); break; } } return s; });
    if (S.some((s) => !s)) continue; return { por, q, n, k: -1, S, dest: d.id, bat: n ? 3 : 4, max: n ? 3 : 4, nao: fases.map(() => []), fases };
  }
  return null;
}
const ACERTO = [['Achamos o perfil! A Faísca já abriu as publicações. Todas públicas: ninguém invadiu nada.', 'É essa conta. A Cacau quase curtiu sem querer. Quase.'], ['É isso! Já sabemos a cidade. Falta a porta.', 'Cidade confirmada. A passagem está comprada, e é na janela.'], ['Endereço achado, e mandado assinado com o nome certo. Vamos!', 'É aí. Todo mundo de tênis?']];
const SAIDA = ['Vitinho curtiu uma foto de 2019. Sem querer. A pessoa viu, apagou a conta e trocou de chapéu.', 'A bateria acabou bem na hora. Quando o celular voltou, o perfil tinha virado uma loja de meias.', 'Alguém da Agência comentou “achei você!”. Não era para comentar. A conta sumiu em dois minutos.'];
// devolve 'ok' (pegou), 'fim' (ficou em aberto) ou nada, se a caçada continua
export function joga(V, r) {
  if (r === 'larga') { V.diz = null; return 'fim'; } if (V.k < 0) { if (r !== 'vai') erro('Primeiro abra o rastro digital.'); V.k = 0; return; }
  const S = V.S[V.k], total = { perfil: 4, conta: S.c?.length, foto: 3, fuso: 4, grupo: 4, quadras: S.N ** 2, clone: 3, rua: S.l?.length }[S.k]; if (!inteiro(r, total)) erro('Escolha uma das opções.'); if (S.k === 'quadras' && S.p.includes(r)) erro('Aí é o ponto de referência, não o esconderijo.'); if (V.nao[V.k].includes(r)) erro('Essa você já conferiu.');
  if (r === S.certa) { V.diz = { ok: true, t: ACERTO[V.fases[V.k]][(V.q + V.k) % 2] }; V.k++; return V.k >= V.S.length ? 'ok' : undefined; }
  V.nao[V.k].push(r); V.bat--; V.errou = (V.errou || 0) + 1; V.diz = { ok: false, t: explica(S, r) }; return V.bat <= 0 ? 'fim' : undefined;
}
// por que aquela não serve: errar também ensina
function explica(S, r) {
  if (S.k === 'perfil') { const f = S.sabe.find(([k, v]) => !S.c[r].p.some(([a, b]) => a === k && b === v)); return `${S.c[r].at} não combina em tudo: nenhuma publicação lembra “${TRACOS[f[0]].v[f[1]]}”.`; }
  if (S.k === 'conta') { const f = S.fs.find((x) => !FILTRO[x][0](S.c[r])); return `${S.c[r].at} não serve. Releia: “${FILTRO[f][1]}”`; }
  if (S.k === 'foto') { const p = S.p[r]; return `Montagem! Repare n${FURO[p.f](LUGAR[p.cid], LUGAR[p.troca], p)}.`; }
  if (S.k === 'fuso') return `${maiu(noLugar.em(LUGAR[S.op[r]]))}, naquela hora, o relógio marcaria ${hh(S.h + S.dif[r])}, e não ${hh(S.la)}.`;
  if (S.k === 'grupo') { const v = S.fs.filter(([k, a]) => DIZ[k][0](a, r)).length; return `Se fosse ${LUGAR[S.op[r]].nome}, ${v ? `${v} ${v > 1 ? 'mensagens seriam verdadeiras' : 'mensagem seria verdadeira'}` : 'nenhuma mensagem seria verdadeira'}. O combinado é ${S.V}.`; }
  if (S.k === 'quadras') { const i = S.p.findIndex((x, j) => anda(x, r, S.N) !== S.ds[j]), x = anda(S.p[i], r, S.N); return `Dali são ${x} ${x > 1 ? 'quadras' : 'quadra'} até o ${MARCO[S.ms[i]][0]}, e o post fala em ${S.ds[i]}.`; }
  if (S.k === 'clone') return `Era computador: ${S.j[r].ruim.map((k) => OBJ[k][1]).join(', e ')}.`;
  const p = S.ps.find(([k, a]) => !PISTA[k][0](S.l[r], r, S.l, a) || (r === a && ['dir', 'esq', 'depois', 'antes'].includes(k))); return `A casa ${CORES[S.l[r].cor][0]} não bate com: “${PISTA[p[0]][1](S.l, p[1])}”`;
}
const hh = (x) => `${((x % 24) + 24) % 24}h`;
// o que a tela recebe: tudo, menos a resposta e o que a denuncia
function limpa(S) {
  const { certa, ...x } = S; if (S.k === 'foto') x.p = S.p.map(({ f, troca, ...p }) => p); if (S.k === 'clone') x.j = S.j; return x; // na janela, o erro é o próprio desenho
}
export const mostra = (V) => ({ por: V.por, k: V.k, n: V.S.length, nv: V.n, bat: V.bat, max: V.max, nao: V.nao[Math.max(0, V.k)] || [], S: V.k >= 0 && V.k < V.S.length ? limpa(V.S[V.k]) : null, fase: V.fases[Math.max(0, V.k)], diz: V.diz || null, dest: V.fases.lastIndexOf(1) < V.k ? V.dest : null });
export const saiu = (como, n) => (como === 'larga' ? 'Você guardou o celular e deixou a pessoa achar que venceu. Às vezes é a melhor armadilha.' : SAIDA[n % 3]);

// ---------- telas ----------
const COMO = {
  prazo: ['O prazo acabou, e quem fugiu sumiu do mapa.', 'Do mapa. Da internet, não: cinco minutos depois, já tinha foto nova.'],
  errado: ['A pessoa errada ganhou um pedido de desculpas e um bolo.', 'Quem fugiu de verdade comemorou. Em público, com filtro.'],
  sem: ['Sem mandado com o nome, ninguém é preso: é a lei, e ela protege todo mundo.', 'A pessoa saiu pela porta da frente, acenando. E postou o aceno.'],
  peca: ['A peça que você trouxe era cópia, das boas.', 'A verdadeira saiu pelos fundos, debaixo de um casaco. E quem levou não aguentou: postou.'],
  busca: ['Essa história ficou em aberto, e você voltou para terminar.', 'O perfil está ativo de novo. Trocou o chapéu, mas não a mania de postar.'],
  avulso: ['Uma peça sumiu, e ninguém viu nada.', 'Ninguém na rua. Na internet, a pessoa contou quase tudo.'],
};
const abreTxt = (v) => (v.vir.por === 'rival' ? [`${RIVAIS[v.rival].nome} chegou primeiro, com fanfarra.`, 'Quem fugia ouviu a fanfarra e saiu pela janela, com tudo. Agora é com você: dessa vez, em silêncio.'] : COMO[v.vir.por === 'errado' ? (v.obj === 'autenticar' ? 'peca' : v.mandado == null ? 'sem' : 'errado') : v.vir.por] || COMO.prazo);
const ETAPA = ['O perfil', 'A cidade', 'O lugar'], post = (av, at, corpo, acao = '') => `<article class="postV"><header><i>${av}</i><b>${at}</b>${acao}</header>${corpo}</article>`;
const bt = (i, joga, t, cl = '') => `<button class="bt ${cl}" data-k="vi${i}" ${joga ? `data-m="${jm({ vira: i })}"` : 'disabled'}>${t}</button>`;
const TELA = {
  perfil: (v, S, joga) => `<h3>Qual destes perfis é de quem fugiu?</h3><p class="pedeV">As testemunhas contaram que a pessoa ${S.sabe.map(([k, x]) => `<b>${TRACOS[k].v[x].startsWith('medo') ? `tem ${TRACOS[k].v[x]}` : TRACOS[k].v[x]}</b>`).join(', ').replace(/, (?=[^,]*$)/, ' e ')}. O perfil certo combina com as três coisas.</p><div class="listaV">${S.c.map((c, i) => `<div class="${v.nao.includes(i) ? 'foraV' : ''}">${post(c.av, c.at, `<ul>${c.p.map(([k, x, z]) => `<li>${POSTS[k][x][z]}</li>`).join('')}</ul>`, v.nao.includes(i) ? '' : bt(i, joga, 'É este'))}</div>`).join('')}</div>`,
  conta: (v, S, joga) => `<h3>Qual destas contas é de quem fugiu?</h3><ul class="pistasV">${S.fs.map((f) => `<li>${FILTRO[f][1]}</li>`).join('')}</ul><div class="listaV">${S.c.map((c, i) => `<div class="${v.nao.includes(i) ? 'foraV' : ''}">${post(c.av, c.at, `<dl class="numV">${[['Seguidores', c.seg], ['Segue', c.segue], ['Publicou', c.posts], ['Desde', c.desde], ['Posta às', `${c.h}h`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`, v.nao.includes(i) ? '' : bt(i, joga, 'É esta'))}</div>`).join('')}</div>`,
  foto: (v, S, joga) => `<h3>Qual destas fotos é de verdade?</h3><p class="pedeV">A pessoa postou três fotos, para confundir. Duas foram montadas por computador e têm <b>uma coisa que não combina</b>. Na verdadeira, tudo bate.</p><div class="tabV almV"><table><caption>Do Almanaque</caption><thead><tr><th></th><th scope="col">Dinheiro</th><th scope="col">Língua</th><th scope="col">Comida</th></tr></thead><tbody>${S.p.map((p) => { const c = LUGAR[p.cid]; return `<tr><th scope="row">${c.nome}</th><td>${c.moeda}</td><td>${c.lingua}</td><td>${c.comida}</td></tr>`; }).join('')}</tbody></table></div><div class="listaV">${S.p.map((p, i) => `<div class="${v.nao.includes(i) ? 'foraV' : ''}">${post('🎩', `📍 ${LUGAR[p.cid].nome}`, `<div class="fotoVi">${cidade(LUGAR[p.cid], CENA_H[p.ceu][0], `v${i}`)}<svg viewBox="0 0 800 400" aria-hidden="true">${G(400, 396, 2.8, figurao({ pose: 1 }))}</svg></div><p>${CENA_H[p.diz][1][p.t]} Ouvi ${LUGAR[p.lingua].lingua} o dia todo, paguei em ${LUGAR[p.moeda].moeda} e comi ${LUGAR[p.comida].comida}.</p>`, v.nao.includes(i) ? '' : bt(i, joga, 'É esta'))}</div>`).join('')}</div>`,
  fuso: (v, S, joga) => `<h3>De que cidade veio esta foto?</h3><p class="pedeV">A foto foi publicada às <b>${hh(S.h)}${S.m ? String(S.m).padStart(2, '0') : ''}</b>, no horário de Brasília. Na parede do quarto há um relógio, com a hora de lá.</p>${post('🎩', 'Quarto de hotel, sem legenda', `<div class="fotoVi"><svg viewBox="0 0 800 400" aria-hidden="true">${quarto(S)}</svg></div>`)}<div class="opsVi">${S.op.map((x, i) => `<button data-k="vi${i}" class="${v.nao.includes(i) ? 'foraV' : ''}" ${joga && !v.nao.includes(i) ? `data-m="${jm({ vira: i })}"` : 'disabled'}><b>${LUGAR[x].nome}</b><small>${Math.abs(S.dif[i])} ${Math.abs(S.dif[i]) > 1 ? 'horas' : 'hora'} ${S.dif[i] > 0 ? 'na frente' : 'atrás'} de Brasília</small></button>`).join('')}</div>`,
  grupo: (v, S, joga) => `<h3>Para onde a pessoa foi?</h3><p class="pedeV">Alguém da quadrilha mandou o bate-papo para o grupo errado: o nosso. Sabemos uma coisa sobre ele: <b>${QUANTOS[S.V]} ${S.V > 1 ? 'destas mensagens são verdadeiras' : 'destas mensagens é verdadeira'}</b>.</p><div class="zapV">${S.fs.map(([k, a], i) => `<p><b>${S.nomes[i]}</b>${DIZ[k][1](a.map((x) => LUGAR[S.op[x]].nome))}</p>`).join('')}</div><p class="miudo">Experimente cada cidade: se fosse ela, quantas mensagens diriam a verdade?</p><div class="opsVi">${S.op.map((x, i) => `<button data-k="vi${i}" class="${v.nao.includes(i) ? 'foraV' : ''}" ${joga && !v.nao.includes(i) ? `data-m="${jm({ vira: i })}"` : 'disabled'}><b>${LUGAR[x].nome}</b><small>${LUGAR[x].pais}</small></button>`).join('')}</div>`,
  quadras: (v, S, joga, L) => { const r = L.raioV || [], sel = L.quadV, COR = ['#e4576b', '#2f8fc0', '#d99a1f'], vista = (c) => seq(3).filter((i) => r.includes(i) && anda(c, S.p[i], S.N) === S.ds[i]); return `<h3>Em que quadra é o esconderijo?</h3><p class="pedeV">Três publicações, três distâncias. Contam-se as quadras andando pelas ruas, sem cortar na diagonal.</p><div class="distV">${S.p.map((_, i) => `<button data-a="raioV" data-x="${i}" data-k="ra${i}" aria-pressed="${r.includes(i)}" style="--cr:${COR[i]}"><i>${MARCO[S.ms[i]][0]}</i><span>${PASSEIO[S.fr[i]].replace('{n}', S.ds[i]).replace('{m}', MARCO[S.ms[i]][1])}</span></button>`).join('')}</div><p class="miudo">${S.livre ? 'Toque num post para pintar as quadras que servem.' : 'Toque num post para pintar as quadras que servem. Um de cada vez.'}</p><div class="gradeV" style="--n:${S.N}">${seq(S.N * S.N).map((c) => { const m = S.p.indexOf(c), t = vista(c); return m >= 0 ? `<span class="marcoV" style="--cr:${COR[m]}">${MARCO[S.ms[m]][0]}</span>` : `<button data-a="quadV" data-x="${c}" data-k="q${c}" class="${v.nao.includes(c) ? 'naoV' : ''} ${sel === c ? 'selV' : ''}" aria-pressed="${sel === c}" aria-label="Quadra, linha ${Math.floor(c / S.N) + 1}, coluna ${(c % S.N) + 1}${t.length ? ', serve' : ''}">${t.map((i) => `<i style="--cr:${COR[i]}"></i>`).join('')}</button>`; }).join('')}</div><p class="linha"><button class="bt" data-k="viq" ${joga && Number.isInteger(sel) && !v.nao.includes(sel) && !S.p.includes(sel) ? `data-m="${jm({ vira: sel })}"` : 'disabled'}>Esperar nesta quadra</button></p>`; },
  clone: (v, S, joga) => `<h3>Em qual das três a pessoa está de verdade?</h3><p class="pedeV">Três transmissões ao mesmo tempo. Em duas, a pessoa foi feita por computador, e o computador ${v.nv ? 'errou uma coisa' : 'errou duas coisas'} em cada uma. Olhe os objetos.</p><div class="listaV">${S.j.map((j, i) => `<div class="${v.nao.includes(i) ? 'foraV' : ''}">${post('🔴', `Ao vivo, sala ${i + 1}`, `<div class="fotoVi camV">${janela(j, S.ks)}</div>`, v.nao.includes(i) ? '' : bt(i, joga, 'É esta'))}</div>`).join('')}</div>`,
  rua: (v, S, joga) => `<h3>Em que casa a pessoa está?</h3><p class="pedeV">A pessoa pediu uma pizza, e o entregador, perdido, foi dando notícias:</p><ul class="pistasV">${S.ps.map(([k, a]) => `<li>${PISTA[k][1](S.l, a)}</li>`).join('')}</ul><div class="ruaV" style="--n:${S.l.length}">${S.l.map((h, i) => `<button data-k="vi${i}" class="${v.nao.includes(i) ? 'foraV' : ''}" ${joga && !v.nao.includes(i) ? `data-m="${jm({ vira: i })}"` : 'disabled'} aria-label="Casa ${CORES[h.cor][0]}, ${h.and === 2 ? 'dois andares' : 'um andar'}${h.gato ? ', com gato' : ', sem gato'}${h.toldo ? ', com toldo' : ', sem toldo'}${h.flor ? ', com flor' : ', sem flor'}">${casa(h)}<small>${maiu(CORES[h.cor][0])}</small></button>`).join('')}</div><p class="miudo">Toque numa casa para bater à porta.</p>`,
};
// o quarto: janela com o céu da hora de lá, e o relógio na parede
function quarto(S) {
  const h = S.la, dia = h >= 7 && h < 17, meio = (h >= 5 && h < 7) || (h >= 17 && h < 19), c = dia ? '#8fd0ee' : meio ? '#f2a878' : '#1d2450';
  return B(0, 0, 800, 400, '#cbb59a') + B(0, 330, 800, 70, '#8a6a4a') + B(70, 50, 230, 200, '#fffaf0', 8) + B(84, 64, 202, 172, c, 3) + (dia ? O(240, 108, 24, '#ffe27a') : meio ? O(185, 226, 30, '#ffd873') : O(238, 104, 18, '#f4f0d8') + rep(9, (i) => O(102 + i * 19, 84 + ((i * 47) % 90), 2, '#fff'))) + T('M185 64V236M84 150H286', '#fffaf0', 7) + B(560, 76, 190, 84, X, 12) + txt(`${String(h).padStart(2, '0')}:${String(S.m).padStart(2, '0')}`, 655, 136, 50, '#6fdcc0') + G(430, 380, 3.1, figurao({ pose: 0 })) + B(560, 262, 200, 90, '#e4576b', 14) + B(560, 244, 200, 44, '#fffaf0', 12);
}
export function pagina(v, joga, L) {
  const V = v.vir, s = ELENCO.cacau, leva = `<button class="discreto" data-k="viL" data-g2="1" ${joga ? `data-m="${jm({ vira: 'larga' })}"` : 'disabled'}>${v.rastroS ? 'Encerrar' : 'Deixar em aberto e seguir'}</button>`;
  if (V.k < 0) { const [a, b] = abreTxt(v); return `<div class="rastro viraV abreV"><section class="papel"><p class="seloV">A virada</p><h2>${a}</h2><p>${b}</p><div class="celV" aria-hidden="true"><div><header><i>🎩</i><b>Alguém</b><small>agora</small></header><svg viewBox="0 0 400 220">${B(0, 0, 400, 220, '#f2a878')}${O(300, 90, 44, '#ffe27a')}${B(0, 170, 400, 50, '#3f8fb0')}${G(150, 212, 3.2, figurao({ pose: 2 }), 'respira')}</svg><p>♥ 1.204 <span>“Ninguém me acha. Beijos!”</span></p></div></div><p class="linha"><button class="bt grande" data-k="viV" ${joga ? `data-m="${jm({ vira: 'vai' })}"` : 'disabled'}>Seguir o rastro digital</button></p><div class="balao">${retrato(s)}<p><b>${s.nome}</b>“${V.por === 'busca' || V.por === 'avulso' ? 'Só olhamos o que é público' : 'Este caso ainda é seu. Só olhamos o que é público'}: o perfil, a cidade e o lugar. Três etapas, sem relógio.”</p></div><p class="linha">${leva}</p></section></div>`; }
  const S = V.S; if (!S) return ''; if (L.kV !== V.k) Object.assign(L, { kV: V.k, raioV: [], quadV: null }); L.livreV = !!S.livre;
  return `<div class="rastro viraV"><section class="papel"><header class="barraV"><ol>${seq(V.n).map((i) => `<li class="${i < V.k ? 'foiV' : i === V.k ? 'eV' : ''}">${i < V.k ? '✓' : i + 1}</li>`).join('')}<span>${ETAPA[V.fase]}</span></ol><p class="batV" role="img" aria-label="Bateria: ${V.bat} de ${V.max}">${seq(V.max).map((i) => `<i class="${i < V.bat ? 'temV' : ''}"></i>`).join('')}</p></header>
    ${V.diz ? `<p class="dizV ${V.diz.ok ? 'okVi' : 'errV'}" role="status">${V.diz.t}</p>` : ''}${V.dest ? `<p class="destV">📍 A pessoa está ${noLugar.em(LUGAR[V.dest], 'b')}.</p>` : ''}
    <div class="jogoV" data-novo="vj${V.k}">${TELA[S.k]({ ...V, nao: V.nao }, S, joga, L)}</div><p class="linha">${leva}</p></section></div>`;
}
export const acoes = {
  raioV(ctx, x) { const l = ctx.local.raioV || [], i = +x, livre = ctx.local.livreV; ctx.local.raioV = l.includes(i) ? l.filter((y) => y !== i) : livre ? [...l, i] : [i]; ctx.redesenhar(); },
  quadV(ctx, x) { ctx.local.quadV = ctx.local.quadV === +x ? null : +x; ctx.redesenhar(); },
};

// ---------- recados de quem ainda está à solta: a pessoa se lembra de como o caso acabou ----------
const RECADO = {
  prazo: ['Cheguei, tomei café, li o jornal e dei uma volta no quarteirão. Você ainda vinha?', 'Guardei um lugar para você no avião. Foi a minha mala que aproveitou.', 'Atrasado? Imagine. A culpa é do meu relógio, que é pontual.'],
  errado: ['Mande lembranças para quem você prendeu no meu lugar. Gostei do bolo de desculpas: vi a foto.', 'Fiquei com ciúme. Meu nome é tão bonito, e você escreveu outro no papel.', 'Quase. Você acertou que era uma pessoa.'],
  rival: ['Aquela fanfarra foi muito gentil. Contratem sempre.', 'Agradeça ao colega com pressa. Ele abriu a porta, e eu saí por ela.', 'Dois detetives atrás de mim! Mamãe ficou orgulhosa.'],
};
const ONDE_FOI = (x) => (x.foi && LUGAR[x.foi] ? ` Ah, soube que você foi me procurar ${noLugar.em(LUGAR[x.foi])}. Eu nunca nem passei por lá.` : '');
export const recado = (x, n) => { const l = RECADO[x.por] || RECADO.prazo; return `${l[n % l.length]}${ONDE_FOI(x)}`; };
export const quemE = (q) => primeiro(GANGUE[q]);
