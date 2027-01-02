// Gera e julga os casos. Nada aqui desenha: só regras.
// Todo caso sai por raciocínio. As complicações têm sempre um jeito de ser desmascaradas:
//   mentira   quem mente erra um fato sobre a própria cidade
//   conflito  dois destinos possíveis; mandar o parceiro a um deles tira a dúvida
//   mentora   a ligação verdadeira traz a senha certa (as letras do nome da cidade)
//   peruca    uma pista de cabelo é desmentida mais adiante
//   blefe     duas mentem; vale o mesmo teste do fato errado
//   avesso    os cúmplices decoraram a cidade: quem se atrapalha é que fala a verdade
//   plantada  quem mente também descreve um inocente
//   apaga     a pista de quem é some do caderno na viagem seguinte
//   cena      há uma coisa fora do lugar na paisagem; achá-la dá a pista de graça
//   sabota    o infiltrado de crachá falso troca o nome do mandado uma vez
//   protocolo pedido de mandado depois das 17h só vale às 9h do dia seguinte
//   caca      na terceira conversa na mesma cidade, a caçadora de recompensas alcança você
//   comando   a recruta viaja e já chega conversando com duas pessoas
//   anonimo   um bilhete ao contrário diz o caminho; em "armadilha", diz o caminho errado
import * as comp from './complica.js?v=e0476f1b';
import { deltaDe, guiado } from './costumes.js?v=e0476f1b';
import { semAcento, seq } from '../util.js?v=e0476f1b';
import { IMAGINARIAS, LUGAR } from './imaginario.js?v=e0476f1b';
import { DIFICIL, REGIOES, cidadesDe, transporte } from './mundo.js?v=e0476f1b';
import { DOLUGAR, ESTRANHO } from './objetos.js?v=e0476f1b';
import { FATO, FRASE, ONDE } from './falas.js?v=e0476f1b';
import { OLHO, TRACOS } from './tracos.js?v=e0476f1b';
import { NOVOS } from './bandos.js?v=e0476f1b';
export { FATO, FRASE, ONDE, TRACOS };

export const AT = Object.keys(TRACOS), AT4 = AT.slice(0, 4), VELHOS = 35, AT11 = AT.slice(0, 11); const VA = AT.map((k) => Object.keys(TRACOS[k].v));
// o que leva na cabeça já está no retrato; o resto do rosto sai do nome, sempre igual
const NA_CABECA = { fedora: 1, cartola: 1, palha: 1, vaqueiro: 1, pirata: 1, avesso: 1, pluma: 1, boina: 2, gorro: 2, marujo: 2, touca: 2, veu: 3, lenco: 3, turbante: 3, laco: 4, flor: 4, agulhas: 4, estrelas: 4, capacete: 5 };
const cara = (nome, k, n) => { let a = 7; for (const x of nome + k) a = (Math.imul(a, 31) + x.charCodeAt(0)) >>> 0; return (a ^ (a >>> 13)) % n; };
const g = (nome, apelido, t, pele, jeito, roupa, estilo, x = {}) => ({ nome, apelido, pele, jeito, roupa, estilo, ...x, ...Object.fromEntries(AT.map((k, i) => [k, VA[i][k === 'cabeca' ? NA_CABECA[x.chapeu] || 0 : t[i] ?? Math.abs(cara(nome, k, VA[i].length))]])) });
const ele = { ele: true };
// num: a posição no crime. Quem tem número só aparece quando a história chama.
export const GANGUE = [
  g('Vera Vulto', 'some no meio da multidão', '0000234304401441', 0, 0, '#4f8a6d', 'noite'), g('Armando Cilada', 'nunca entra pela porta', '1102220122301341', 2, 1, '#8a4f5e', 'alto', ele), g('Isadora Cofre', 'abre qualquer fechadura', '2230302211400124', 4, 3, '#4b6f9c', 'alto'),
  g('Tito Meia-Noite', 'só trabalha no escuro', '3312004410303224', 3, 1, '#3f4663', 'noite', ele), g('Marina Maresia', 'foge pelo mar', '0213103043103332', 5, 0, '#2f8c9c', 'agua'), g('Caio Fumaça', 'desaparece em segundos', '1021302130222200', 1, 1, '#a0567a', 'recado', ele),
  g('Dolores Disfarce', 'já usou trezentas perucas', '3131101214000012', 1, 3, '#7a5aa0', 'recado'), g('Zeca Atalho', 'conhece todos os becos', '2323203022224230', 2, 1, '#c07a3c', 'agua', ele), g('Lola Labirinto', 'deixa pistas falsas', '1203031333104303', 4, 2, '#b0484f', 'agua'),
  g('Barão do Bigode', 'rouba com muita educação', '0332210401004000', 0, 1, '#38506b', 'recado', { ...ele, chapeu: 'bigode' }), g('Nina Neblina', 'age em dias nublados', '2111014144401012', 5, 2, '#5b7f8c', 'noite'), g('Otto Eco', 'imita qualquer voz', '3020023322003413', 3, 1, '#6b8a4a', 'alto', ele),
  g('Madame Miragem', 'a chefe: quase ninguém a viu de verdade', '3201312204400440', 2, 3, '#4b3b78', 'recado', { capa: true, num: 1 }),
  g('Bóris Blefe', 'aposta até a própria sombra', '0110100421202122', 0, 1, '#7a2f3c', 'recado', { ...ele, num: 4, chapeu: 'cartola' }), g('Florindo Falsário', 'troca o original e deixa um erro', '1102221403103410', 4, 1, '#4f7f9c', 'alto', { ...ele, num: 3, chapeu: 'monoculo' }),
  g('Dona Ninguém', 'apaga o próprio rastro', '2000114012300143', 5, 2, '#5d5f6e', 'noite', { num: 2, chapeu: 'veu' }), g('Silvano Avesso', 'faz tudo ao contrário', '2311132340014223', 3, 1, '#2c4f4a', 'agua', { ...ele, num: 0, chapeu: 'avesso' }),
  g('Pipa Ventania', 'foge no primeiro vento', '3123113133001104', 4, 0, '#d98a3c', 'alto'), g('Juca Jacaré', 'sorri demais para ser honesto', '0301023041302234', 1, 1, '#3f7f4f', 'agua', { ...ele, chapeu: 'palha' }), g('Sílvia Silêncio', 'nunca disse uma palavra', '0211124202100131', 3, 3, '#6f7f9c', 'noite'),
  g('Heitor Holofote', 'rouba, mas posa para a foto', '2022130431224423', 2, 1, '#c9a02c', 'recado', ele), g('Dora Dobradiça', 'cabe em qualquer mala', '0123331020303334', 0, 2, '#b0567a', 'alto'), g('Ravi Relâmpago', 'quando você viu, já foi', '2230322332222341', 5, 1, '#c8503f', 'agua', { ...ele, chapeu: 'gorro' }),
  g('Olga Ostra', 'só coleciona pérolas dos outros', '1233033244103014', 2, 3, '#4f8c8a', 'agua', { chapeu: 'flor' }), g('Fausto Fiado', 'promete pagar depois', '3010230110414101', 4, 1, '#7f5f3c', 'recado', { ...ele, chapeu: 'boina' }), g('Kiki Quimera', 'conta uma vida diferente por dia', '0303001103300010', 0, 0, '#8f4fa0', 'noite'),
  g('Nestor Nó', 'não há corda que o prenda', '1310312140201432', 1, 1, '#5f6f3c', 'alto', ele),
  g('Tereza Tramoia', 'tem plano B, C e D', '4154542123401203', 1, 0, '#5a7a4c', 'recado'), g('Gaspar Gatuno', 'pisa leve e come pesado', '5544454024400404', 5, 1, '#4a5a86', 'noite', ele), g('Pérola Falsete', 'canta para distrair o guarda', '6435501234022031', 4, 2, '#b8467a', 'alto'),
  g('Edgar Engodo', 'já vendeu a mesma ponte três vezes', '5405110411312011', 0, 1, '#8a6a2c', 'recado', ele), g('Zuleica Ziguezague', 'nunca foge em linha reta', '4240433300114223', 2, 2, '#3f8a7a', 'alto'), g('Bira Bagunça', 'esquece metade do que rouba', '6053352333210340', 3, 1, '#c8643c', 'agua', ele),
  g('Úrsula Último-Trem', 'embarca sempre no último segundo', '4522244212212302', 5, 3, '#6a4f8f', 'noite'), g('Tonho Trambique', 'dá o troco errado de propósito', '5031523042014432', 2, 1, '#4f7a8a', 'agua', ele),
  // daqui para baixo, quem entrou no fim de dez/2026: primeiro a turma da Miragem, depois a do Avesso
  g('Celeste Cartola', 'tira qualquer coisa do chapéu', '5677665565603012', 3, 0, '#7a3f8f', 'recado', { chapeu: 'cartola' }),
  g('Plínio Pincel', 'pinta uma saída na parede e sai por ela', '4776775665601340', 0, 1, '#4f7f5a', 'alto', { ...ele, chapeu: 'boina' }),
  g('Marquesa de Fumo', 'some no meio da própria frase', '6666744555500214', 2, 3, '#6a3f5c', 'noite', { chapeu: 'pluma' }),
  g('Lino Legenda', 'explica o roubo em três línguas', '5475455555502121', 5, 1, '#3f6f8a', 'recado', ele),
  g('Rosa dos Ventos', 'sempre sabe para que lado fugir', '4574665655504233', 1, 2, '#c06a3c', 'agua', { chapeu: 'lenco' }),
  g('Ulisses Vitrine', 'só leva o que está em exposição', '6647575651603120', 4, 1, '#2f5f7f', 'noite', { ...ele, chapeu: 'monoculo' }),
  g('Iolanda Inventário', 'anota tudo o que leva e deixa recibo', '4755641565602223', 0, 3, '#8a6a3c', 'recado'),
  g('Crispim Cortina', 'aparece e desaparece em três atos', '5767765551501303', 3, 1, '#a03048', 'alto', { ...ele, chapeu: 'fedora' }),
  g('Rita Revés', 'desfaz tudo o que os outros fazem', '6744750665510444', 2, 2, '#3f7f8a', 'agua'),
  g('Ulpiano Contramão', 'só anda no sentido contrário', '6456671652614011', 5, 1, '#5a5f3c', 'alto', ele),
  g('Dina Desmancha', 'desmonta relógio, cofre e festa', '2766560565111142', 4, 0, '#b0683c', 'noite', { chapeu: 'lenco' }),
  g('Omar Ramo', 'o nome se lê igual de trás para a frente', '3445665464511023', 1, 1, '#3c5f4a', 'recado', { ...ele, chapeu: 'fedora' }),
  g('Luzia Apaga-Luz', 'apaga a luz e ainda leva a lâmpada', '4557472625513134', 3, 2, '#4a4066', 'noite'),
  g('Barnabé Borracha', 'apaga até a própria assinatura', '6674770444611231', 0, 1, '#7f4f5f', 'agua', ele),
  g('Cida Contrária', 'diz não até para o sim', '5665645650612314', 5, 3, '#8f7a2c', 'recado', { chapeu: 'laco' }),
  g('Otávio Oitavo', 'era o sétimo, mas inverteu a fila', '1676575313514000', 2, 1, '#4f5a8a', 'alto', { ...ele, chapeu: 'palha' }),
  g('Pascoal Pacato', 'o fugitivo mais calmo do mundo', '2554775552523440', 4, 1, '#6f8a5f', 'agua', { ...ele }),
  ...NOVOS.map(([nome, ap, t, pele, jeito, roupa, est, x]) => g(nome, ap, t, pele, jeito, roupa, est, x)), // janeiro de 2027: bandos.js
];
// jeito de fugir: aparece uma vez por caso, na segunda cidade, e vale como pista
export const MANIAS = { noite: 'age no escuro', agua: 'foge pela água', alto: 'foge pelo alto', recado: 'deixa recados' };
// quem trabalha na Agência; a escala do dia muda a cada caso
export const ESCALA = {
  turno: { nome: 'Turno', sinal: '🕐', p: 'Em que turno?', v: ['manhã', 'tarde', 'noite', 'madrugada'], f: (x, n) => `${n ? 'não ' : ''}estava no turno da ${x}` },
  sala: { nome: 'Sala', sinal: '🔑', p: 'Que chave tem?', v: ['arquivo', 'laboratório', 'garagem', 'rádio'], f: (x, n) => `${n ? 'não ' : ''}tem a chave ${{ arquivo: 'do arquivo', laboratório: 'do laboratório', garagem: 'da garagem', rádio: 'da sala de rádio' }[x]}` },
  cracha: { nome: 'Crachá', sinal: '🎫', p: 'E o crachá?', v: ['azul', 'verde', 'roxo', 'branco'], f: (x, n) => `${n ? 'não ' : ''}usa crachá ${x}` },
  bebida: { nome: 'Bebida', sinal: '☕', p: 'O que bebe?', v: ['chá', 'café', 'mate', 'suco'], f: (x, n) => `${n ? 'não toma' : 'só toma'} ${x}` },
};
export const AGENCIA = [
  ['Comissário Brandão', 'assina todas as ordens', 'grisalho', 4, 1, '#38506b'], ['Lia Lacre', 'guarda as provas', 'preto', 3, 0, '#8a4f5e'], ['Beto Rádio', 'cuida das ligações', 'ruivo', 0, 1, '#4f8a6d'], ['Nair Carimbo', 'registra os mandados', 'grisalho', 1, 3, '#7a5aa0'],
  ['Ivo Lupa', 'analisa pegadas', 'preto', 5, 1, '#c07a3c'], ['Cora Chave', 'abre e fecha o prédio', 'loiro', 0, 2, '#2f8c9c'], ['Davi Atlas', 'marca as passagens', 'loiro', 4, 1, '#a0567a'], ['Rute Rolamento', 'conserta os carros', 'ruivo', 2, 0, '#6b8a4a'],
].map(([nome, apelido, cabelo, pele, jeito, roupa]) => ({ nome, apelido, cabelo, pele, jeito, roupa }));
export const PECA = {
  metal: { nome: 'Metal', sinal: '🔔', p: 'De que metal?', v: ['ouro', 'prata', 'cobre', 'aço azul'], f: (x) => `a verdadeira é de ${x}` },
  pedra: { nome: 'Pedra', sinal: '💎', p: 'E a pedra?', v: ['vermelha', 'verde', 'azul', 'amarela'], f: (x) => `a pedra do meio é ${x}` },
  borda: { nome: 'Borda', sinal: '⭕', p: 'E a borda?', v: ['lisa', 'de pontas', 'de bolinhas', 'de cordão'], f: (x) => `a borda é ${x}` },
  desenho: { nome: 'Desenho', sinal: '✏️', p: 'Que desenho?', v: ['sol', 'lua', 'estrela', 'onda'], f: (x) => `tem ${{ sol: 'um sol gravado', lua: 'luas gravadas', estrela: 'estrelas gravadas', onda: 'ondas gravadas' }[x]}` },
};
export const LUGARES = [['🏦', 'Banco', 'a gerente', 'moeda'], ['📚', 'Biblioteca', 'o bibliotecário', 'lingua'], ['🍽️', 'Restaurante', 'a cozinheira', 'comida'], ['🏛️', 'Museu', 'a guia', 'marco'], ['✈️', 'Aeroporto', 'o despachante', 'bandeira'], ['⚓', 'Porto', 'um marinheiro', 'geo'], ['🏨', 'Hotel', 'a recepcionista', 'marco'], ['🛍️', 'Mercado', 'um vendedor', 'moeda'], ['🚉', 'Estação', 'o maquinista', 'geo'], ['🎭', 'Teatro', 'a bilheteira', 'lingua'], ['🏟️', 'Estádio', 'a treinadora', 'esporte'], ['⛲', 'Praça', 'o sorveteiro', 'oi'], ['🎬', 'Cinema', 'a diretora', 'famoso'],
  ['🧺', 'Feira', 'a feirante', 'comida'], ['🥖', 'Padaria', 'o padeiro', 'comida'], ['🏫', 'Escola', 'a professora', 'lingua'], ['📻', 'Rádio', 'o locutor', 'famoso'], ['💈', 'Barbearia', 'o barbeiro', 'esporte'], ['📮', 'Correio', 'a moça do correio', 'geo'], ['🧭', 'Turismo', 'a atendente', 'marco'], ['💱', 'Câmbio', 'o moço do câmbio', 'moeda'], ['🏳️', 'Consulado', 'a cônsul', 'bandeira'],
  ['📕', 'Livraria', 'a livreira', 'famoso'], ['🏋️', 'Ginásio', 'o instrutor', 'esporte'], ['🌳', 'Parque', 'o jardineiro', 'oi'], ['🚕', 'Táxi', 'a taxista', 'oi'], ['🗼', 'Farol', 'a faroleira', 'geo'], ['🏖️', 'Praia', 'o salva-vidas', 'esporte'], ['🚡', 'Mirante', 'a guia da montanha', 'marco'], ['🐪', 'Oásis', 'o cameleiro', 'geo'], ['🌿', 'Trilha', 'a guarda-parque', 'geo']];
// lugares que só existem em certas paisagens; aparecem mais nelas
const SO_EM = { 5: ['mar', 'floresta'], 26: ['mar'], 27: ['mar'], 28: ['serra', 'gelo'], 29: ['deserto'], 30: ['floresta', 'savana'] };
// dentro do Brasil, moeda, língua e bandeira do país não separam uma cidade da outra
const TIPO_BR = ['apelido', 'apelido', 'comida', 'marco', 'bandEst', 'geo', 'marco', 'comida', 'geo', 'festa', 'esporte', 'giria', 'famoso', 'comida', 'comida', 'apelido', 'famoso', 'giria', 'bandEst', 'marco', null, null, 'famoso', 'esporte', 'giria', 'festa', 'geo', 'esporte', 'marco', null, 'geo'];
export const tipoDe = (k, dentro) => (dentro ? TIPO_BR[k] : LUGARES[k][3]);
const fatosDe = (dentro, hist) => (hist ? [...fatosDe(dentro), 'hist', 'hist', 'hist'] : dentro ? ['comida', 'bandEst', 'apelido', 'festa', 'brio', 'brio', 'brio'] : ['moeda', 'lingua', 'comida', 'bandeira', 'brio', 'brio', 'brio', 'brio']);

// Cada testemunha repara em duas ou três coisas, conforme o lugar em que trabalha. Vale para qualquer cidade,
// certa ou errada, e não depende de quem mente. Juntas, reparam em tudo o que há na ficha
export const assuntos = (c) => (c.obj === 'prender' ? c.at : Object.keys(c.obj === 'autenticar' ? PECA : ESCALA));
export function repara(c, cid) {
  const L = c.lug[cid], T = assuntos(c), q = T.length > 6 ? 4 : T.length > 4 ? 3 : 2, R = dados(`${cid}${L}${T}`), r = L.map(() => []), gosta = (j, a) => (OLHO[L[j]].includes(a) ? 2 : 0) + R.n() - r[j].length, melhor = (l) => l.map((x) => [x[0], gosta(...x[1])]).sort((a, b) => b[1] - a[1])[0][0];
  for (const a of R.mistura(T)) r[melhor([...r.keys()].filter((j) => r[j].length < q).map((j) => [j, [j, a]]))].push(a);
  r.forEach((l, j) => { while (l.length < q) l.push(melhor(T.filter((a) => !l.includes(a)).map((a) => [a, [j, a]]))); });
  return r.map((l) => T.filter((a) => l.includes(a)));
}

// ---------- relógio ----------
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export const INICIO = 32, horaDe = (t) => t % 24;
export const quando = (t) => `${DIAS[Math.floor(t / 24) % 7]}, ${String(t % 24).padStart(2, '0')}h`;
export const voo = (a, b) => transporte(a, b).h;
export const dorme = (t) => { const h = t % 24; return h >= 23 ? t + 24 - h + 7 : h < 7 ? t + 7 - h : t; };
export const conversa = (cid) => (cid === 'selene' ? 4 : 2);
export const chega = (t, de, para) => { const x = dorme(t + voo(de, para)); return para === 'mirapasso' && x % 24 >= 18 ? x + 24 - (x % 24) + 7 : x; };
// a conversa diz para onde a pessoa foi; cada pergunta a mais, à mesma testemunha, leva 1 hora
export const MAIS = 1;
// não há o que perguntar onde ninguém viu nada, nem quando a pessoa já está ali
export const direto = (v) => !v.perg || v.notas.some((n) => n.cid === v.cid && (n.nada || n.perto || n.sosia));
// foto: parecido é ter pelo menos dois traços da ficha iguais
export const parecido = (at, a, b) => at.filter((k) => a[k] === b[k]).length >= 2;
// na perseguição, puxar conversa com alguém novo custa caro
// o frio encurta a conversa, o sol do deserto estica: com a hora na mão, o jeito do lugar também conta
export const custo = (c, cid, t) => Math.max(1, conversa(cid) + (c.reg?.persegue ? 2 : 0) - (c.plan?.[cid]?.curta ? 1 : 0) + (t === undefined || !c.jl ? 0 : deltaDe(cid, t, c.jl)) + (t !== undefined && c.frio && comp.chove(c.frio, cid, t) ? 1 : 0)); // com festa na cidade, ninguém quer conversa longa
// como se chama alguém sem o sobrenome: “Dona Ninguém” não vira “Dona”. (sem \b: o ó e o ê não contam como letra para ele)
const HONRA = /^(Seu|Dona|Dom|Tia|Vovó|Madame|Coronel|Capitã|Marquesa|Barão|Conde|Baronesa|Maître) /;
export const primeiro = (s) => { const l = s.nome.split(' '); return HONRA.test(s.nome) ? l.slice(0, /^(de|da|do)$/.test(l[1]) ? 3 : 2).join(' ') : l[0]; };
export const letras = (cid) => LUGAR[cid].nome.replace(/[ ’'-]/g, '').length;

// ---------- sorteio com semente: o caso do dia é igual para todos ----------
export function dados(semente) {
  let a = 2166136261; for (const x of String(semente)) a = Math.imul(a ^ x.charCodeAt(0), 16777619);
  const n = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ate = (k) => Math.floor(n() * k), mistura = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = ate(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  return { n, ate, um: (l) => l[ate(l.length)], mistura };
}
// no mundo todo, também moeda e língua diferem; numa região basta outro país; no Brasil, outra cidade
const regraDe = (r) => (!r || r === 'mundo' ? distinta : REGIOES[r].dentro ? (a, b) => (a.uf || a.id) !== (b.uf || b.id) : (a, b) => a.id !== b.id && a.pais !== b.pais);
export const distinta = (a, b) => a.id !== b.id && a.pais !== b.pais && a.moeda !== b.moeda && a.lingua !== b.lingua;

// teclado de telefone, código de luz (Morse) e número da letra: entram na temporada 5, com a tabela na tela
export const MORSE = Object.fromEntries('A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--..'.split(' ').map((x) => [x[0], x.slice(1)]));
export const TECLAS = ['', '', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];
const NOVAS = {
  telefone: (x) => { const k = TECLAS.findIndex((l) => l.includes(x)); return String(k).repeat(TECLAS[k].indexOf(x) + 1); },
  luz: (x) => [...MORSE[x]].map((y) => (y === '.' ? '•' : '–')).join(''), numeros: (x) => String(x.charCodeAt(0) - 64),
};
const LE = (t) => Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((x) => [NOVAS[t](x), x]));
// abre um código conhecido; as vogais comidas se resolvem comparando com os destinos
export function decifra(c, ops) {
  if (NOVAS[c.t]) { const m = LE(c.t); return c.txt.split(' / ').map((p) => p.split(' ').map((x) => m[x]).join('')).join(' '); }
  if (c.t === 'espelho') return [...c.txt].reverse().join(''); if (c.t === 'cesar') { const n = c.conta.match(/\d+/g).map(Number); return gira(c.txt, -(/−/.test(c.conta) ? n[0] - n[1] : /÷/.test(c.conta) ? n[0] / n[1] : /raiz/.test(c.conta) ? Math.sqrt(n[0]) : n[0] / 2)); }
  return (ops || []).map((x) => semAcento(LUGAR[x].nome)).find((n) => n.replace(/[AEIOU]/g, '_') === c.txt) || null;
}
export function cifra(R, nome, cfg = {}) {
  const claro = semAcento(nome), t = R.um(['cesar', 'cesar', 'espelho', 'vogais', ...(cfg.cifras ? ['telefone', 'luz', 'numeros', 'telefone', 'luz', 'numeros'] : [])]);
  if (NOVAS[t]) return { t, txt: claro.split(' ').map((p) => [...p].map(NOVAS[t]).join(' ')).join(' / ') };
  if (t === 'espelho') return { t, txt: [...claro].reverse().join('') };
  if (t === 'vogais') return { t, txt: claro.replace(/[AEIOU]/g, '_') };
  const k = 2 + R.ate(8), m = 3 + R.ate(12);
  return { t, txt: gira(claro, k), conta: R.um([`${k + m} − ${m}`, `${k * 3} ÷ 3`, `a raiz quadrada de ${k * k}`, `metade de ${k * 2}`]) };
}
export const gira = (txt, k) => txt.replace(/[A-Z]/g, (x) => String.fromCharCode(65 + ((x.charCodeAt(0) - 65 + k + 260) % 26)));

let cansados = null; // lugares dos últimos casos: ficam para o fim da fila
// de duas a quatro testemunhas (a escola fica sempre em três), com pistas de tipos diferentes
const quantas = (R, vario, min = 2) => (vario ? Math.max(min, R.um([2, 2, 2, 3, 3, 3, 3, 4, 4, 4])) : 3);
const lugaresDe = (R, cid, dentro, ops = [], menos = null, n = 3) => { // só valem os tipos de pista que separam todos os destinos daquele mapa
  const tipos = new Set(), l = [], serve = (d) => LUGAR[cid][d] !== undefined && ops.every((y) => LUGAR[y][d]) && new Set(ops.map((y) => LUGAR[y][d])).size === ops.length; const fila = R.mistura([...seq(LUGARES.length), ...Object.keys(SO_EM).map(Number)]); if (cansados) fila.sort((a, b) => cansados.has(a) - cansados.has(b)); if (menos?.size && R.n() < 0.5) fila.sort((a, b) => menos.has(tipoDe(a, dentro)) - menos.has(tipoDe(b, dentro))); // o que a pessoa já domina aparece menos
  for (const k of fila) { const d = tipoDe(k, dentro); if (l.length === n) break; if (!d || (SO_EM[k] && !SO_EM[k].includes(LUGAR[cid].fundo))) continue; if (!tipos.has(d) && serve(d)) { tipos.add(d); l.push(k); } } return l; };
const deCodigo = (def, l) => Object.fromEntries(Object.keys(def).map((k, i) => [k, def[k].v[l[i]]]));
// oito fichas, duas a duas com no máximo dois itens iguais
function fichas(R, def, n) {
  for (;;) { const l = []; for (let q = 0; q < 400 && l.length < n; q++) { const x = seq(4).map(() => R.ate(4)); if (l.every((y) => x.filter((a, i) => a === y[i]).length <= 2)) l.push(x); } if (l.length === n) return l.map((x) => deCodigo(def, x)); }
}

// o que inventa quem mente: outro valor para o mesmo traço, ou o contrário do que se sabe do traidor
function falsoTraco(cfg, reg, c, R, p) {
  if (cfg.obj === 'traidor') return { a: p.a, v: p.v, nega: !p.nega };
  if (cfg.obj === 'autenticar') return { a: p.a, v: R.um(PECA[p.a].v.filter((v) => v !== p.v)) };
  const s = GANGUE[c.culpado], a = reg.peruca && p.a === 'cabelo' ? R.um(c.at.filter((k) => k !== 'cabelo')) : p.a; return { a, v: R.um(Object.keys(TRACOS[a].v).filter((v) => v !== s[a])) };
}
export function gerar(cfg, R) { cansados = cfg.rec?.lug.length ? new Set(cfg.rec.lug) : null; let c; try { c = cfg.obj === 'reunir' ? gerarBusca(cfg, R) : gerarFuga(cfg, R); } finally { cansados = null; } c.regiao = cfg.regiao || 'mundo'; if (c.todos && !c.reg.comando && !cfg.semPergunta) { c.perg = 2; const n = cfg.nivel ?? cfg.temp ?? 0; if (n > 0 && c.obj !== 'autenticar' && !cfg.semFoto) c.foto = true; if (n > 1 && !cfg.semFrente && (c.reg.mentira || c.reg.blefe || c.reg.avesso)) c.frente = true; } c.dentro = !!REGIOES[c.regiao].dentro; return c; }

// quem desligou as cidades novas joga só com as de antes; numa região feita quase só delas, valem todas
const daqui = (cfg) => { const l = cidadesDe(cfg.regiao), v = cfg.semNovas ? l.filter((x) => !x.irma) : l; return v.length > 13 ? v : l; };
// a ficha cresce com a história: quatro assuntos no começo, oito nas últimas temporadas
export const TAMANHO = [4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8];
const assuntosN = (cfg) => (cfg.temp !== undefined ? TAMANHO[cfg.temp] : [5, 6, 8][cfg.nivel ?? 0]) || 5;
function gerarFuga(cfg, R) {
  const reg = Object.fromEntries((cfg.reg || []).map((k) => [k, true])), n = cfg.passos, c = { obj: cfg.obj, reg, voos: {}, lug: {}, gente: {}, sosia: {}, ...(cfg.vario && { vario: true }), ...(cfg.jl && { jl: cfg.jl }) };
  const cidades = ((l) => (cfg.longe ? l.filter((x) => x.id === cfg.de || !cfg.longe.includes(x.id)) : l))(daqui(cfg)), outra = regraDe(cfg.regiao), dentro = !!REGIOES[cfg.regiao || 'mundo'].dentro, comFato = reg.mentira || reg.blefe || reg.avesso, inicio = cfg.de && cidades.find((x) => x.id === cfg.de);
  const gosta = (l) => (cfg.semTracos || cfg.temp === 0 || R.n() > 0.6 ? l : ((x) => [x, ...l.filter((y) => y !== x)])(R.um(['paixao', 'gosto']))); // do que a pessoa gosta aparece mais: é o que rende marca e filme
  c.at = cfg.at || AT.filter(((l) => (k) => k === 'cabelo' || l.includes(k))(gosta(R.mistura((cfg.semTracos || cfg.temp === 0 ? AT11 : AT).slice(1).filter((k) => k !== 'bando' || (cfg.temp ?? (cfg.nivel ?? 0) * 3) > 2))).slice(0, cfg.semTracos ? 4 : assuntosN(cfg) - 1))); // a cor do cabelo e mais alguns, sorteados a cada caso
  const quemHa = seq(cfg.semNovatos ? VELHOS : GANGUE.length); c.elenco = cfg.elenco?.filter((i) => quemHa.includes(i)) || (cfg.culpado === undefined || cfg.obj !== 'prender' ? R.mistura(quemHa).slice(0, 14) : [cfg.culpado, ...R.mistura(quemHa.filter((i) => i !== cfg.culpado && GANGUE[i].num === undefined)).slice(0, 13)]).sort((a, b) => a - b); if (cfg.rival) c.quemRival = cfg.rival; if (cfg.voz) c.voz = cfg.voz; if (cfg.turma) { c.turma = cfg.turma; if (cfg.encontro) c.encontro = true; }
  const menos = cfg.domina?.length ? new Set(cfg.domina) : null, vezes = (x) => cfg.visitas?.[x.id] || 0, menosVista = (op) => { const a = R.um(op), b = R.um(op); return vezes(a) <= vezes(b) ? a : b; }; // cidades menos visitadas saem mais
  // caminho
  let rota;
  for (;;) {
    if (cfg.rota) { rota = cfg.rota.map((x) => LUGAR[x]); break; } // caso criado por alguém: o caminho já vem pronto
    rota = [inicio || menosVista(cidades)]; const imag = R.mistura(IMAGINARIAS), quer = reg.fora ? Math.min(n - 1, 2 + R.ate(2)) : 0, onde = new Set(R.mistura(seq(n - 1).map((i) => i + 1)).slice(0, quer));
    const dupla = cfg.fica && !dentro && !reg.parceiro && !reg.fora && n > 3 && R.n() < 0.6 ? 1 + R.ate(n - 2) : 0; // uma vez por caso, a pessoa pode ficar no mesmo país
    for (let i = 1; i < n; i++) { const ali = rota[i - 1], op = (onde.has(i) ? imag : cidades).filter((x) => rota.every((y) => outra(x, y))), casa = i === dupla ? cidades.filter((x) => x.pais === ali.pais && !x.imag && x.id !== ali.id && (x.uf || x.id) !== (ali.uf || ali.id) && rota.every((y) => y === ali || outra(x, y))) : []; if (!op.length) break; rota.push(menosVista(casa.length ? casa : op)); }
    if (rota.length < n) continue;
    if (reg.fora && cfg.obj === 'prender') { // sempre há onde pedir o mandado depois de juntar as pistas
      const u = rota[n - 1], p = rota[n - 2]; if (!(u.imag && u.id !== 'ninhoalto') && !(p.imag && p.id !== 'ninhoalto')) continue;
      if (cfg.juiz && !rota.some((x) => x.id === 'ninhoalto')) continue;
    }
    break;
  }
  c.rota = rota.map((x) => x.id); c.tesouro = cfg.tesouro || rota[0].tesouro;
  const base = reg.fora ? [...cidades, ...IMAGINARIAS] : cidades;
  // quem procurar e quais pistas
  const pistas = []; // uma por cidade, menos a última
  if (cfg.obj === 'prender') {
    c.culpado = cfg.culpado ?? R.um(((l) => { const f = l.filter((i) => !cfg.rec?.cul.includes(i)); return f.length > 2 ? f : l; })(((l) => { const f = l.filter((i) => !cfg.naoCulpa?.includes(i)); return f.length > 2 ? f : l; })(c.elenco.filter((i) => GANGUE[i].num === undefined && i !== cfg.preso)))); const s = GANGUE[c.culpado], ordem = R.mistura(c.at);
    if (reg.peruca) { const o = ['cabelo', ...ordem.filter((k) => k !== 'cabelo')], falso = c.peruca = R.um(Object.keys(TRACOS.cabelo.v).filter((x) => x !== s.cabelo && x !== 'careca')); for (let i = 0; i < n - 1; i++) pistas.push(i === 0 ? { a: 'cabelo', v: falso } : i < 4 ? { a: o[i], v: s[o[i]], ...(i === 2 ? { peruca: falso } : {}) } : { a: o[1 + (i % 3)], v: s[o[1 + (i % 3)]] }); }
    else for (let i = 0; i < n - 1; i++) pistas.push({ a: ordem[i % ordem.length], v: s[ordem[i % ordem.length]] });
    if (cfg.pronto) pistas.fill(undefined); // na escola, às vezes já se sabe quem é
    else if (!cfg.curto && !c.turma && c.elenco.map((i) => GANGUE[i]).filter((x) => pistas.every((p) => (reg.peruca && p.a === 'cabelo') || x[p.a] === p.v)).length > 1) return gerarFuga(cfg, R);
  } else if (cfg.obj === 'autenticar') {
    const l = fichas(R, PECA, 8); c.culpado = R.ate(8); c.cat = l; const ordem = R.mistura(Object.keys(PECA)); let sobra = seq(8);
    for (let i = 0; i < n - 1; i++) { const a = ordem[i % 4]; pistas.push({ a, v: l[c.culpado][a] }); sobra = sobra.filter((j) => l[j][a] === l[c.culpado][a]); }
    if (sobra.length > 1) return gerarFuga(cfg, R);
  } else { // traidor: quase todas as pistas são do tipo "não é"
    const l = fichas(R, ESCALA, AGENCIA.length); c.culpado = cfg.culpado ?? R.ate(AGENCIA.length); c.cat = l; const s = l[c.culpado];
    const op = R.mistura(Object.keys(ESCALA).flatMap((a) => ESCALA[a].v.map((v) => ({ a, v, ...(s[a] === v ? {} : { nega: true }) })))); let sobra = seq(l.length), pos = 0;
    const passa = (p) => (j) => (l[j][p.a] === p.v) !== !!p.nega;
    for (let i = 0; i < n - 1; i++) {
      const cand = op.filter((p) => !pistas.includes(p) && (p.nega || pos < 1)).map((p) => [p, sobra.filter(passa(p)).length]).filter(([, q]) => q < sobra.length); if (!cand.length) break;
      cand.sort((a, b) => a[1] - b[1]); const p = i === n - 2 ? cand[0][0] : cand[R.ate(Math.min(3, cand.length))][0]; if (!p.nega) pos++; pistas.push(p); sobra = sobra.filter(passa(p));
    }
    if (sobra.length > 1) return gerarFuga(cfg, R); while (pistas.length < n - 1) pistas.push(pistas[0]);
  }
  if (reg.plantada) c.alvo = cfg.preso ?? R.um(c.elenco.filter((i) => i !== c.culpado && GANGUE[i].num === undefined)); // o inocente que querem incriminar
  // a resposta de quem fala a verdade e a de quem mente, assunto por assunto. Antes de acharem a peruca, todo mundo viu a peruca
  const S = cfg.obj === 'prender' ? GANGUE[c.culpado] : c.cat[c.culpado], nao = cfg.obj === 'traidor' ? Object.fromEntries(Object.keys(ESCALA).map((a) => [a, R.mistura(ESCALA[a].v.filter((v) => v !== S[a]))])) : null;
  // em turma, cada resposta traz um valor por pessoa; quem mente erra em todas
  const resposta = (a, i, mente) => { const r = resposta1(a, i, mente); return c.turma ? { ...r, vs: c.turma.map((q, k) => (!k ? r.v : mente ? R.um(Object.keys(TRACOS[a].v).filter((x) => x !== GANGUE[q][a])) : GANGUE[q][a])) } : r; };
  const resposta1 = (a, i, mente) => {
    if (nao) { const p = i === n - 2 ? { v: S[a] } : pistas[i].a === a ? pistas[i] : // perto do fim, quem viu já diz o que é, e não só o que não é
      { v: nao[a][i % 3], nega: true }; return { v: p.v, ...(!!p.nega !== !!mente && { nega: true }) }; }
    const v = a === 'cabelo' && reg.peruca && i < 2 ? c.peruca : S[a]; if (!mente) return { v }; if (reg.plantada && c.alvo !== undefined) return { v: GANGUE[c.alvo][a] };
    return { v: R.um((cfg.obj === 'prender' ? Object.keys(TRACOS[a].v) : PECA[a].v).filter((x) => x !== S[a] && x !== v)) };
  };
  // onde a trilha se divide
  const garfo = new Set(reg.conflito ? R.mistura(seq(n - 1)).slice(0, n > 5 ? 2 : 1) : []);
  const comCifra = new Set(reg.cifra ? R.mistura(seq(n - 1).filter((i) => !garfo.has(i))).slice(0, Math.max(1, Math.floor(n / 2))) : []);
  rota.forEach((x, i) => {
    const volta = i ? [rota[i - 1].id] : [], vai = rota[i + 1];
    // os destinos do mesmo mapa nunca se confundem: moeda, língua e país diferentes
    const falsos = [], perto = [x, ...(i ? [rota[i - 1]] : []), ...(vai ? [vai] : [])]; for (const y of R.mistura(base)) { if (falsos.length === (vai ? 3 - volta.length : 3)) break; if (!c.rota.includes(y.id) && !c.sosia[y.id] && [...perto, ...falsos.map((z) => LUGAR[z])].every((z) => outra(y, z))) falsos.push(y.id); }
    c.voos[x.id] = R.mistura([...volta, ...(vai ? [vai.id] : []), ...falsos]); c.lug[x.id] = lugaresDe(R, x.id, dentro, [...new Set([...c.voos[x.id], ...(reg.parceiro ? c.rota.filter((y) => y !== x.id) : [])])], menos, garfo.has(i) || ((reg.blefe || reg.avesso) && vai) ? quantas(R, c.vario, 3) : c.vario && guiado(c, x.id) ? 2 : quantas(R, c.vario)); const Q = c.lug[x.id].length; // o parceiro pode abrir um destino a mais
    if (!vai) { const j = R.ate(Q); c.gente[x.id] = seq(Q).map((k) => ({ fim: k === j })); return; }
    const p = pistas[i], dono = R.ate(Q), outros = R.mistura(seq(Q).filter((k) => k !== dono)), L = c.lug[x.id], gente = L.map((k) => ({ d: cfg.facil ? (dentro ? 'bandEst' : 'bandeira') : tipoDe(k, dentro), para: vai.id })); if (p) gente[dono].p = p;
    if (garfo.has(i)) {
      const s = falsos[0]; c.sosia[s] = vai.id; const [b, q] = R.mistura(seq(Q)); gente[b].para = s; gente[q].dois = true;
      c.voos[s] = R.mistura([x.id, vai.id, ...R.mistura(base.filter((y) => !c.rota.includes(y.id) && y.id !== s && !c.sosia[y.id] && outra(y, vai) && outra(y, x))).slice(0, 2).map((y) => y.id)]); c.lug[s] = lugaresDe(R, s, dentro, [...new Set([...c.voos[s], ...c.rota])], null, quantas(R, c.vario));
    } else if (reg.blefe || reg.avesso) { const onde = R.mistura([...falsos, ...falsos]); outros.slice(0, 2).forEach((m, k) => { gente[m].mente = true; gente[m].para = onde[k]; }); if (!gente[dono].p) gente[dono].p = undefined; }
    else if (reg.mentira && (cfg.sempreMente || reg.plantada || R.n() < (cfg.mente ?? 0.8))) { const m = R.um(outros); gente[m].mente = true; gente[m].para = R.um(falsos); if (reg.plantada && cfg.obj === 'prender') { const a = R.um(c.at.filter((k) => GANGUE[c.alvo][k] !== GANGUE[c.culpado][k])); gente[m].p = { a, v: GANGUE[c.alvo][a] }; } }
    if (cfg.passeio && !cfg.facil) { // às vezes, em vez da moeda ou da comida, a pessoa contou o programa da viagem; e, se vai ficar no país, alguém sabe disso
      const S2 = dados(`${c.rota}${i}pl`), ops = c.voos[x.id], serve = ops.every((y) => LUGAR[y].plano) && !garfo.has(i), honesta = seq(Q).filter((k) => !gente[k].mente); if (serve && S2.n() < 0.5) gente[S2.ate(Q)].d = 'plano'; else if (cfg.lendas && !garfo.has(i) && ops.every((y) => LUGAR[y].mito) && S2.n() < 0.34) gente[S2.ate(Q)].d = 'mito';
      if (!dentro && vai.pais === x.pais && !vai.imag && !garfo.has(i) && ops.filter((y) => LUGAR[y].pais === x.pais).length === 1 && S2.n() < 0.9) gente[S2.um(honesta)].d = 'fica';
    }
    // todos repararam na pessoa. Quem mente descreve errado; quem fala a verdade diz o mesmo que os outros
    if (p) { c.todos = true; gente.forEach((w) => { if (!w.mente) w.p = p; else if (!w.p) w.p = falsoTraco(cfg, reg, c, R, p); }); }
    if (p && !reg.comando && !cfg.semPergunta) { const rep = repara(c, x.id); gente.forEach((w, k) => { w.diz = Object.fromEntries(rep[k].map((a) => [a, resposta(a, i, w.mente)])); if (reg.peruca && i === 2 && !w.mente) w.peruca = c.peruca; }); }
    // ninguém mente, mas alguém tem medo de falar: perguntar de novo à mesma pessoa resolve
    if (reg.omite && !cfg.semPergunta && !garfo.has(i) && R.n() < 0.7) { const q = R.um(seq(Q).filter((k) => !gente[k].mente)); gente[q].omite = true; }
    if (comCifra.has(i)) { const q = R.um(seq(Q).filter((k) => !gente[k].mente)); gente[q].cif = cifra(R, vai.nome, cfg); }
    // cada testemunha solta um fato sobre a cidade. Quem erra é o mentiroso; com o Avesso, é o contrário
    if (comFato) { const usados = new Set(), ha = new Set(fatosDe(dentro, cfg.historia).filter((d) => x[d])).size; gente.forEach((w) => { let d; do d = R.um(fatosDe(dentro, cfg.historia)); while ((usados.has(d) && usados.size < ha) || !x[d]); usados.add(d); const erra = reg.avesso ? !w.mente && !garfo.has(i) : w.mente; let q = R.ate(12); if (cfg.rec) { const k = `a.${d}`; c.nf = { ...c.nf, [k]: (c.nf?.[k] || 0) + 1 }; q = (cfg.rec.giro[k] || 0) + c.nf[k]; } w.fato = !erra ? FATO[d](x, q) : d === 'brio' ? x.brio[1] : FATO[d](R.um(cidades.filter((y) => y[d] && y[d] !== x[d])), q); }); }
    if (reg.cena && pistas[i] && R.n() < 0.85) { const l = R.mistura(DOLUGAR).slice(0, 3), e = R.um(ESTRANHO.filter((k) => k !== 'pinguim' || (x.fundo !== 'gelo' && x.id !== 'cabo'))); (c.olho ||= {})[x.id] = { l: R.mistura([...l, e]), p: pistas[i] }; }
    if ((reg.anonimo || reg.armadilha) && (garfo.has(i) || R.n() < 0.75)) (c.anon ||= {})[x.id] = [...semAcento(reg.armadilha ? R.um(falsos.map((y) => LUGAR[y].nome)) : vai.nome)].reverse().join('');
    c.gente[x.id] = gente;
  });
  // as complicações de relojoeiro entram por último: só mudam o jeito de contar, a hora e o tempo, nunca o caminho
  const aMais = comp.LEVES.some((k) => reg[k]) ? comp.semeia(c, dados(`${c.rota}${c.prazo}${R.n()}`), garfo, voo) : 0;
  // mesmo quem perguntou mal no começo tem saída: a gente honesta da penúltima cidade, sozinha, leva a um nome só
  if (c.todos && !reg.comando && !cfg.semPergunta) {
    const F = cfg.obj === 'prender' ? c.elenco.map((i) => GANGUE[i]) : c.cat, d = c.gente[c.rota[n - 2]].filter((w) => !w.mente && w.diz).flatMap((w) => Object.entries(w.diz)).filter(([a]) => !(reg.peruca && a === 'cabelo'));
    if ((c.turma || [0]).some((_, k) => F.filter((f) => d.every(([a, x]) => (f[a] === (x.vs ? x.vs[k] : x.v)) !== !!x.nega)).length !== 1)) return gerarFuga(cfg, R);
  }
  if (cfg.obj === 'prender' && !cfg.pronto && n > 2 && !c.turma) c.estilo = c.rota[1];
  if (reg.mentora) { // liga em quase toda cidade; às vezes é uma imitação
    c.ligou = {}; c.rota.slice(0, -1).forEach((x, i) => { if (garfo.has(i) && R.n() < 0.5) return; if (R.n() > 0.85) return; const falsa = R.n() < 0.45, cs = c.voos[x].filter((y) => y !== c.rota[i + 1]); c.ligou[x] = { para: falsa ? R.um(cs) : c.rota[i + 1], senha: falsa ? letras(x) + R.um([-2, -1, 1, 2]) : letras(x), falsa }; });
  }
  // prazo: um bom jogador, com folga
  let t = INICIO; const marca = [INICIO]; const muita = reg.blefe || reg.avesso, fala = reg.comando ? (comFato ? 2 : 1) : muita || comFato ? 2 : 1, mais = reg.comando ? 0 : comFato ? 2 : 1;
  for (let i = 0; i < n; i++) { for (let k = 0; k < (i === n - 1 ? Math.max(2, c.lug[c.rota[i]].length - 1) : garfo.has(i) ? c.lug[c.rota[i]].length : fala); k++) t = dorme(t + custo(c, c.rota[i], t)); if (garfo.has(i)) t += 4; else if (i < n - 1 && !cfg.pronto) t = dorme(t + (mais + (reg.omite ? 1 : 0)) * MAIS); if (reg.caca && comFato && i < n - 1) t += 1; if (i < n - 1) { t = chega(t, c.rota[i], c.rota[i + 1]); marca.push(t); } }
  if (c.todos && !reg.comando && !cfg.semPergunta) t += 2 * MAIS; // duas perguntas a mais, para quem escolheu o assunto errado
  if (reg.fora && cfg.obj === 'prender') t = dorme(t + 8);
  t = dorme(t + aMais);
  c.conta = c.rota.reduce((a, _, i) => a + (i === n - 1 ? c.lug[c.rota[i]].length : muita || garfo.has(i) ? 3 : comFato || reg.omite ? 2 : 1), 0) + 1; // conversas que bastam para quem escolhe bem
  c.ideal = t - INICIO; c.prazo = INICIO + Math.ceil(c.ideal * cfg.folga);
  if (reg.rival) { const f = (cfg.folga - 0.12); c.rival = marca.map((x) => INICIO + Math.round((x - INICIO) * f)); c.rival[0] = INICIO + 1; c.rivalFim = Math.min(c.prazo - 1, INICIO + Math.round(c.ideal * f)); }
  if (reg.pane) { const a = marca[n - 2] - 3; c.pane = [a, marca[n - 1] + 5]; }
  if (cfg.semPrazo) c.prazo = 9999;
  return c;
}

const permuta = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => permuta([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
const percurso = (de, ordem, dorminhoco = true) => { let t = INICIO, a = de; const h = []; for (const x of ordem) { t = dorminhoco ? chega(t, a, x) : t + voo(a, x); for (let k = 0; k < 2; k++) t = dorminhoco ? dorme(t + conversa(x)) : t + 2; h.push(t); a = x; } return h; };
function gerarBusca(cfg, R) {
  const reg = Object.fromEntries((cfg.reg || []).map((k) => [k, true])), m = cfg.pecas, cidades = daqui(cfg), outra = regraDe(cfg.regiao), dentro = !!REGIOES[cfg.regiao || 'mundo'].dentro, base = R.mistura(reg.fora ? [...R.mistura(IMAGINARIAS).slice(0, 5), ...R.mistura(cidades).slice(0, 14)] : cidades), nos = [];
  const quer = m + 4; if (reg.fora) base.sort((a, b) => !!b.imag - !!a.imag);
  for (const x of base) if (nos.length < quer && nos.every((y) => outra(x, y))) nos.push(x); if (nos.length < quer) return gerarBusca(cfg, R);
  const mist = R.mistura(nos), ini = reg.fora ? mist.find((x) => !x.imag) || mist[0] : mist[0], alvos = R.mistura(mist.filter((x) => x !== ini)).slice(0, m);
  const c = { obj: 'reunir', reg, inicio: ini.id, nos: nos.map((x) => x.id), alvos: alvos.map((x) => x.id), tesouro: cfg.tesouro, voos: {}, lug: {}, gente: {}, sosia: {}, ...(cfg.vario && { vario: true }), ...(cfg.jl && { jl: cfg.jl }), ...(cfg.rival && { quemRival: cfg.rival }) };
  for (const x of nos) { c.voos[x.id] = nos.filter((y) => y !== x).map((y) => y.id); c.lug[x.id] = lugaresDe(R, x.id, dentro, [], null, quantas(R, c.vario)); const Q = c.lug[x.id].length, j = R.ate(Q); c.gente[x.id] = seq(Q).map((k) => (alvos.includes(x) ? (k === j ? { peca: true } : { em: c.lug[x.id][j] }) : {})); }
  const tipos = R.mistura(dentro ? ['comida', 'marco', 'bandEst', 'geo', 'apelido', 'festa', 'giria', 'esporte'] : ['moeda', 'lingua', 'comida', 'marco', 'bandeira', 'geo', 'famoso', 'esporte', 'oi']).filter((d) => nos.every((x) => x[d]) && new Set(nos.map((x) => x[d])).size === nos.length); c.cartas = alvos.map((x, i) => (reg.cifra && i % 2 ? { cif: cifra(R, x.nome, cfg) } : { txt: ONDE[tipos[i % tipos.length]](x, R.ate(12)) }));
  const ps = permuta(c.alvos), h = ps.map((o) => percurso(ini.id, o)), melhor = Math.min(...h.map((x) => x.at(-1))); c.meta = m; c.rota = ps[h.findIndex((x) => x.at(-1) === melhor)];
  let alvo = melhor;
  if (reg.parceiro) for (const o of ps) for (let k = 1; k < m; k++) alvo = Math.min(alvo, Math.max(percurso(ini.id, o.slice(0, k)).at(-1), percurso(ini.id, o.slice(k), false).at(-1)));
  if (reg.rival) { // o rival segue o caminho dele, à vista de todos; leva quem juntar a maioria
    c.meta = Math.ceil((m + 1) / 2); let de = ini.id, falta = [...c.alvos], t = 0; const o = [];
    while (falta.length) { const longe = falta.sort((a, b) => voo(de, a) - voo(de, b))[o.length ? 0 : Math.min(1, falta.length - 1)]; t += voo(de, longe) + 4; o.push([longe, t]); de = longe; falta = falta.filter((x) => x !== longe); }
    // velocidade ajustada para sempre existir um caminho que ganha com folga
    let f = 1; for (; f < 9; f += 0.1) { const at = Object.fromEntries(o.map(([x, q]) => [x, INICIO + Math.round(q * f)])), fim = INICIO + Math.round(o[c.meta - 1][1] * f); if (ps.some((p, i) => { let k = 0, quandoFoi = 0; p.forEach((x, j) => { if (k < c.meta && INICIO + (h[i][j] - INICIO) * 1.5 < at[x]) { k++; quandoFoi = h[i][j]; } }); return k >= c.meta && INICIO + (quandoFoi - INICIO) * 1.5 < fim; })) break; }
    if (f >= 9) return gerarBusca(cfg, R);
    c.hugo = o.map(([x, q]) => [x, INICIO + Math.round(q * f)]); alvo = Math.min(...h.map((x) => x[c.meta - 1]));
  }
  c.conta = m * 2;
  c.ideal = alvo - INICIO; c.prazo = cfg.semPrazo ? 9999 : c.hugo ? INICIO + Math.round(c.ideal * 2.4) : INICIO + Math.ceil(c.ideal * cfg.folga);
  return c;
}

// ---------- partida ----------
export const novoTime = (c) => ({ cid: c.inicio || c.rota[0], t: INICIO, visto: {}, notas: [], mandado: null, log: [], fim: null, idas: [c.inicio || c.rota[0]], achou: 0, erros: 0, itens: [], leis: [], ...(c.reg.parceiro ? { par: { cid: c.inicio || c.rota[0], em: 0, res: null } } : {}) });
// Errou a cidade? As pistas continuam valendo: dá para seguir direto para as outras opções
// que havia antes. Só de lugares de difícil acesso é preciso voltar por onde se entrou.
export const perdido = (c, T) => !c.voos[T.cid];
export function destinos(c, T) {
  if (perdido(c, T)) {
    if (!c.lug[T.cid]) { const R = dados(T.cid + c.prazo); c.lug[T.cid] = lugaresDe(R, T.cid, c.dentro, [], null, quantas(R, c.vario)); } const boa = T.idas.findLast((y) => c.voos[y]) || T.idas[0];
    return DIFICIL.has(T.cid) ? [boa] : [boa, ...c.voos[boa].filter((y) => y !== T.cid && (c.voos[y] || !T.idas.includes(y)))];
  }
  const v = c.voos[T.cid]; return T.par?.res === 'rastro' && T.par.cid !== T.cid && !v.includes(T.par.cid) ? [...v, T.par.cid] : v;
}
export const pego = (c, T, x) => c.hugo?.find(([y, t]) => y === x && t <= T.t && !T.itens.includes(x));
export const doRival = (c, T) => (c.hugo || []).filter(([x]) => pego(c, T, x)).length;
export const fechado = (c, T, i) => { // o rival já interrogou alguém aqui (nunca quem tem a pista da pessoa)
  if (c.turno?.[T.cid]?.[i] && !comp.aberto(c.turno[T.cid][i], T.t)) return true;
  if (!c.rival) return false; const k = c.rota.indexOf(T.cid); if (k < 1 || k === c.rota.length - 1 || c.rival[k] > T.entrou) return false;
  if (c.gente[T.cid].some((w) => w.dois)) return false;
  const G = c.gente[T.cid], alvo = [...G.keys()].reverse().find((q) => (c.todos || !G[q].p) && !G[q].mente && !G[q].cif && !G[q].dois && G.filter((w, z) => z !== q && !w.mente && !w.dois && !w.cif).length); return alvo === i;
};
// O parceiro chega, olha em volta e manda notícias
export function andar(c, T) {
  const P = T.par; if (!P || !P.em || P.em > T.t) return;
  P.em = 0; const n = { par: true, cid: P.cid, t: T.t };
  if (c.obj === 'reunir') {
    if (c.alvos.includes(P.cid) && !T.itens.includes(P.cid) && !pego(c, T, P.cid)) { T.itens.push(P.cid); n.peca = true; } else n.nada = true;
  } else {
    const i = c.rota.indexOf(P.cid);
    if (i >= 0) { P.res = 'rastro'; n.rastro = true; if (i < c.rota.length - 1) { const w = c.gente[P.cid].find((x) => !x.mente && !x.dois && x.para === c.rota[i + 1]); n.dest = FRASE[w.d](LUGAR[c.rota[i + 1]], T.notas.length); } else n.perto = true; } else if (c.sosia[P.cid]) { P.res = 'sosia'; n.sosia = true; } else { P.res = 'nada'; n.nada = true; }
  }
  T.notas.push(n);
}
