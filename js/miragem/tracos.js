// Como cada suspeito é: os assuntos da ficha, a pergunta (p) e cada opção, como aparece na ficha.
// As frases das testemunhas ficam em `ditos.js`, que chega logo depois da abertura.
// Opção nova só no fim de cada lista: a ficha dos suspeitos guarda a posição (`GANGUE`).
export const TRACOS = {
  cabelo: { nome: 'Cabelo', sinal: '💇', p: 'E o cabelo?', v: { ruivo: 'cabelo ruivo', preto: 'cabelo preto', loiro: 'cabelo loiro', grisalho: 'cabelo grisalho', castanho: 'cabelo castanho', careca: 'careca', colorido: 'cabelo colorido' } },
  paixao: { nome: 'Paixão', sinal: '💛', p: 'Gostava de quê?', v: { violão: 'toca violão', xadrez: 'joga xadrez', surfe: 'pega onda', astronomia: 'olha estrelas', dança: 'vive dançando', pescaria: 'gosta de pescar', 'mágica': 'faz mágica', 'origami': 'dobra papel' } },
  veiculo: { nome: 'Veículo', sinal: '🛵', p: 'Como chegou?', v: { moto: 'anda de moto', balão: 'anda de balão', patins: 'anda de patins', conversível: 'anda de conversível', bicicleta: 'anda de bicicleta', trator: 'anda de trator', 'patinete': 'anda de patinete', 'caiaque': 'anda de caiaque' } },
  gosto: { nome: 'Gosto', sinal: '😋', p: 'O que comeu?', v: { pimenta: 'adora pimenta', sorvete: 'adora sorvete', café: 'adora café', manga: 'adora manga', queijo: 'adora queijo', pipoca: 'adora pipoca', 'limão': 'adora limão', 'brigadeiro': 'adora brigadeiro' } },
  medo: { nome: 'Medo', sinal: '😱', p: 'Tinha medo?', v: { galinha: 'medo de galinha', palhaço: 'medo de palhaço', elevador: 'medo de elevador', trovão: 'medo de trovão', borboleta: 'medo de borboleta', dentista: 'medo de dentista', 'aspirador': 'medo de aspirador', 'gelatina': 'medo de gelatina' } },
  mania: { nome: 'Mania', sinal: '🌀', p: 'Alguma mania?', v: { assobiar: 'assobia sem parar', rimar: 'fala rimando',
'três relógios': 'usa três relógios', espirrar: 'espirra sem parar',
'contar degraus': 'conta degraus',
'falar com plantas': 'conversa com plantas', 'estalar os dedos': 'estala os dedos', 'bocejar': 'boceja sem parar' } },
  voz: { nome: 'Voz', sinal: '🗣️', p: 'E a voz?', v: { grossa: 'voz grossa', fininha: 'voz fininha', rouca: 'voz rouca', cantada: 'fala cantando', sussurro: 'fala sussurrando', 'de locutor': 'voz de locutor' } },
  sapato: { nome: 'Calçado', sinal: '👞', p: 'E os sapatos?', v: { chinelo: 'usa chinelo', bota: 'usa botas', salto: 'usa salto alto',
'tênis trocado': 'tênis trocados',
'sapato lustrado': 'sapato lustrado', 'pantufa': 'usa pantufas', 'sandália': 'usa sandálias' } },
  cheiro: { nome: 'Cheiro', sinal: '🌸', p: 'Que cheiro tinha?', v: { lavanda: 'cheira a lavanda', naftalina: 'cheira a naftalina', alho: 'cheira a alho', chiclete: 'cheira a chiclete', maresia: 'cheira a maresia', 'hortelã': 'cheira a hortelã', 'gasolina': 'cheira a gasolina' } },
  marca: { nome: 'Marca', sinal: '✨', p: 'Alguma marca?', v: { tatuagem: 'tem tatuagem',
'dente de ouro': 'dente de ouro', cicatriz: 'tem cicatriz', sardas: 'tem sardas', pinta: 'tem uma pinta', 'covinha': 'tem covinhas' } },
  companhia: { nome: 'Companhia', sinal: '🐾', p: 'Estava só?', v: { papagaio: 'anda com papagaio', tartaruga: 'anda com tartaruga', cachorro: 'anda com cachorro', iguana: 'anda com iguana', gato: 'anda com gato', 'coruja': 'anda com coruja', 'porquinho-da-índia': 'anda com porquinho-da-índia' } },
  // daqui para baixo, os que entraram no fim de dez/2026
  bando: { nome: 'Bando', sinal: '🎭', p: 'De que lado?', v: { 'Miragem': 'bando da Miragem', 'Avesso': 'bando do Avesso', 'por conta': 'por conta própria', 'Picadeiro': 'Trupe do Picadeiro', 'Maré Mansa': 'Piratas da Maré Mansa', 'Crochê': 'Clube do Crochê', 'lobo': 'lobo solitário', 'Olimpo': 'Olimpo de Araque', 'Nuvem': 'Nuvem Pirata', 'Meia-Noite': 'Confraria da Meia-Noite' } },
  andar: { nome: 'Andar', sinal: '🚶', p: 'Como andava?', v: { 'na ponta dos pés': 'anda na ponta dos pés', 'saltitando': 'anda saltitando', 'marchando': 'anda marchando', 'arrastando os pés': 'arrasta os pés', 'de lado': 'anda de lado' } },
  risada: { nome: 'Risada', sinal: '😄', p: 'E a risada?', v: { 'de trem': 'risada de trem', 'silenciosa': 'risada silenciosa', 'soluçada': 'ri aos soluços', 'contagiosa': 'risada contagiosa', 'de porquinho': 'ronca quando ri' } },
  acessorio: { nome: 'Acessório', sinal: '🧤', p: 'O que levava?', v: { 'bengala': 'leva uma bengala', 'leque': 'leva um leque', 'luvas': 'usa luvas', 'lenço de bolinhas': 'usa lenço de bolinhas', 'relógio de bolso': 'leva relógio de bolso' } },
  letra: { nome: 'Letra', sinal: '✍️', p: 'E a letra?', v: { 'caprichada': 'letra caprichada', 'garrancho': 'letra de garrancho', 'maiúsculas': 'escreve em maiúsculas', 'miudinha': 'letra miudinha', 'com corações': 'põe corações na letra' } },
  // janeiro de 2027: o rosto, que o retrato mostra e o retrato falado monta
  rosto: { nome: 'Rosto', sinal: '🙂', p: 'O rosto era como?', v: { 'redondo': 'rosto redondo', 'comprido': 'rosto comprido', 'quadrado': 'rosto quadrado', 'de coração': 'rosto de coração', 'oval': 'rosto oval' } },
  olhos: { nome: 'Olhos', sinal: '👀', p: 'E os olhos?', v: { 'castanhos': 'olhos castanhos', 'verdes': 'olhos verdes', 'azuis': 'olhos azuis', 'pretos': 'olhos pretos', 'cor de mel': 'olhos cor de mel' } },
  nariz: { nome: 'Nariz', sinal: '👃', p: 'E o nariz?', v: { 'arrebitado': 'nariz arrebitado', 'comprido': 'nariz comprido', 'de batatinha': 'nariz de batatinha', 'fininho': 'nariz fininho', 'de gancho': 'nariz de gancho' } },
  boca: { nome: 'Boca', sinal: '👄', p: 'E a boca?', v: { 'carnuda': 'boca carnuda', 'fininha': 'boca fininha', 'de coração': 'boca de coração', 'torta': 'sorriso torto', 'larga': 'boca larga' } },
  cabeca: { nome: 'Na cabeça', sinal: '🧢', p: 'Usava chapéu?', v: { 'nada': 'nada na cabeça', 'chapéu': 'usa chapéu', 'gorro': 'usa gorro ou boina', 'lenço': 'usa lenço ou véu', 'enfeite': 'usa enfeite no cabelo', 'capacete': 'usa capacete' } },
};
// de cada lugar, no que se repara mais: o barbeiro olha o cabelo; a feirante sente o cheiro. Na ordem de LUGARES
export const OLHO = ['sapato marca letra olhos', 'voz paixao letra olhos', 'gosto cheiro risada boca', 'paixao marca acessorio rosto', 'companhia medo andar rosto', 'cheiro marca risada cabeca', 'companhia medo letra rosto', 'gosto sapato acessorio nariz', 'mania veiculo andar cabeca', 'voz mania risada boca', 'paixao medo andar rosto', 'gosto companhia risada boca', 'paixao mania acessorio olhos', 'cheiro gosto bando nariz', 'gosto mania risada nariz', 'voz medo letra olhos', 'voz paixao risada boca', 'cabelo cheiro acessorio rosto', 'mania sapato letra cabeca', 'veiculo companhia bando cabeca', 'marca voz letra olhos', 'voz marca bando rosto', 'paixao mania letra olhos', 'sapato marca andar rosto', 'companhia medo andar cabeca', 'veiculo cheiro risada nariz', 'veiculo medo andar cabeca', 'paixao marca andar boca', 'sapato medo acessorio cabeca', 'companhia veiculo acessorio cabeca', 'sapato companhia andar nariz'].map((x) => x.split(' '));
let DITOS = {}, vindo = null;
export const chegamDitos = () => (vindo ||= import('./ditos.js?v=9b893730').then((m) => { DITOS = m.DITOS; }).catch(() => { vindo = null; /* sem internet: por ora, fica a ficha */ }));
export const ficha = (a, v) => TRACOS[a]?.v[v] ?? v; // como aparece na ficha do suspeito
export const dizTraco = (a, v, n) => { const l = DITOS[a]?.[v]; if (!l) chegamDitos(); return l ? l[n % l.length] : `reparei bem: ${ficha(a, v)}`; };
