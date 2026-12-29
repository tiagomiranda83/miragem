// Como cada suspeito é: os assuntos da ficha, a pergunta (p) e cada opção, como aparece na ficha.
// As frases das testemunhas ficam em `ditos.js`, que chega logo depois da abertura.
// Opção nova só no fim de cada lista: a ficha dos suspeitos guarda a posição (`GANGUE`).
export const TRACOS = {
  cabelo: { nome: 'Cabelo', sinal: '💇', p: 'E o cabelo?', v: { ruivo: 'cabelo ruivo', preto: 'cabelo preto', loiro: 'cabelo loiro', grisalho: 'cabelo grisalho', castanho: 'cabelo castanho', careca: 'careca', colorido: 'cabelo colorido' } },
  paixao: { nome: 'Paixão', sinal: '💛', p: 'Gostava de quê?', v: { violão: 'toca violão', xadrez: 'joga xadrez', surfe: 'pega onda', astronomia: 'olha estrelas', dança: 'vive dançando', pescaria: 'gosta de pescar' } },
  veiculo: { nome: 'Veículo', sinal: '🛵', p: 'Como chegou?', v: { moto: 'anda de moto', balão: 'anda de balão', patins: 'anda de patins', conversível: 'anda de conversível', bicicleta: 'anda de bicicleta', trator: 'anda de trator' } },
  gosto: { nome: 'Gosto', sinal: '😋', p: 'O que comeu?', v: { pimenta: 'adora pimenta', sorvete: 'adora sorvete', café: 'adora café', manga: 'adora manga', queijo: 'adora queijo', pipoca: 'adora pipoca' } },
  medo: { nome: 'Medo', sinal: '😱', p: 'Tinha medo?', v: { galinha: 'medo de galinha', palhaço: 'medo de palhaço', elevador: 'medo de elevador', trovão: 'medo de trovão', borboleta: 'medo de borboleta', dentista: 'medo de dentista' } },
  mania: { nome: 'Mania', sinal: '🌀', p: 'Alguma mania?', v: { assobiar: 'assobia sem parar', rimar: 'fala rimando',
'três relógios': 'usa três relógios', espirrar: 'espirra sem parar',
'contar degraus': 'conta degraus',
'falar com plantas': 'conversa com plantas' } },
  voz: { nome: 'Voz', sinal: '🗣️', p: 'E a voz?', v: { grossa: 'voz grossa', fininha: 'voz fininha', rouca: 'voz rouca', cantada: 'fala cantando', sussurro: 'fala sussurrando' } },
  sapato: { nome: 'Calçado', sinal: '👞', p: 'E os sapatos?', v: { chinelo: 'usa chinelo', bota: 'usa botas', salto: 'usa salto alto',
'tênis trocado': 'tênis trocados',
'sapato lustrado': 'sapato lustrado' } },
  cheiro: { nome: 'Cheiro', sinal: '👃', p: 'Que cheiro tinha?', v: { lavanda: 'cheira a lavanda', naftalina: 'cheira a naftalina', alho: 'cheira a alho', chiclete: 'cheira a chiclete', maresia: 'cheira a maresia' } },
  marca: { nome: 'Marca', sinal: '✨', p: 'Alguma marca?', v: { tatuagem: 'tem tatuagem',
'dente de ouro': 'dente de ouro', cicatriz: 'tem cicatriz', sardas: 'tem sardas', pinta: 'tem uma pinta' } },
  companhia: { nome: 'Companhia', sinal: '🐾', p: 'Estava só?', v: { papagaio: 'anda com papagaio', tartaruga: 'anda com tartaruga', cachorro: 'anda com cachorro', iguana: 'anda com iguana', gato: 'anda com gato' } },
};
// de cada lugar, no que se repara mais: o barbeiro olha o cabelo; a feirante sente o cheiro. Na ordem de LUGARES
export const OLHO = ['sapato marca', 'voz paixao', 'gosto cheiro', 'paixao marca', 'companhia medo', 'cheiro marca', 'companhia medo', 'gosto sapato', 'mania veiculo', 'voz mania', 'paixao medo', 'gosto companhia', 'paixao mania', 'cheiro gosto', 'gosto mania', 'voz medo', 'voz paixao', 'cabelo cheiro', 'mania sapato', 'veiculo companhia', 'marca voz', 'voz marca', 'paixao mania', 'sapato marca', 'companhia medo', 'veiculo cheiro', 'veiculo medo', 'paixao marca', 'sapato medo', 'companhia veiculo', 'sapato companhia'].map((x) => x.split(' '));
let DITOS = {}, vindo = null;
export const chegamDitos = () => (vindo ||= import('./ditos.js?v=bbb2d95b').then((m) => { DITOS = m.DITOS; }).catch(() => { vindo = null; /* sem internet: por ora, fica a ficha */ }));
export const ficha = (a, v) => TRACOS[a]?.v[v] ?? v; // como aparece na ficha do suspeito
export const dizTraco = (a, v, n) => { const l = DITOS[a]?.[v]; if (!l) chegamDitos(); return l ? l[n % l.length] : `reparei bem: ${ficha(a, v)}`; };
