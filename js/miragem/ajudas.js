// Ajudas que a pessoa conquista: o jogo só faz por ela o que ela já provou que sabe fazer.
// Também moram aqui a dica da Íris em três degraus, o glossário e a leitura em voz alta.
import { semSom } from './ajustes.js?v=0e29fbf5';
import { semAcento } from '../util.js?v=0e29fbf5';
import { LUGAR } from './imaginario.js?v=0e29fbf5';
import { FRASE, todas } from './falas.js?v=0e29fbf5';
import { decifra, voo } from './caso.js?v=0e29fbf5';

export const SABE = { dominio: 8, cifra: 3, senha: 5 };
// assunto de cada pista, com o que ela conta
export const TEMA = { moeda: 'Moeda', lingua: 'Língua', comida: 'Comida', bandeira: 'Bandeira', bandEst: 'Bandeira do estado', apelido: 'Apelido', festa: 'Festa', marco: 'Para ver', geo: 'Onde fica', famoso: 'Gente famosa', esporte: 'Esporte', oi: 'Obrigado', giria: 'Jeito de falar', plano: 'Programa', mito: 'Lenda', fica: 'Mesmo país', horas: 'Horas de viagem' };
const OLHE = { moeda: 'a moeda de cada destino', lingua: 'a língua de cada destino', comida: 'a comida de cada destino', bandeira: 'a bandeira de cada destino', bandEst: 'a bandeira do estado de cada destino', apelido: 'o apelido de cada destino', festa: 'a festa de cada destino', marco: 'o que há para ver em cada destino', geo: 'onde fica cada destino', famoso: 'a gente famosa de cada destino', esporte: 'o esporte de cada destino', oi: 'como se agradece em cada destino', giria: 'o jeito de falar de cada destino', plano: 'o programa de quem vai a cada destino', mito: 'a lenda de cada destino', fica: 'o país de cada destino com o país em que você está', horas: 'as horas de viagem de cada destino, na aba Viajar' };
// para qual destes destinos a pista aponta. Só compara textos: não sabe se alguém mentiu
export const aponta = (n, ops) => { if (n.vai) return n.vai; const l = ops.filter((x) => (n.cif ? decifra(n.cif, ops) === semAcento(LUGAR[x].nome) : n.d === 'horas' ? voo(n.cid, x) === n.h : n.d === 'fica' ? LUGAR[x].pais === LUGAR[n.cid]?.pais : n.d && todas(FRASE[n.d], LUGAR[x]).includes(n.dest))); return l.length === 1 ? l[0] : null; };
export const domina = (car, d) => (car.dom?.[d] || 0) >= SABE.dominio;
export const abreSo = (car, t) => (car.cifras?.[t] || 0) >= SABE.cifra;
// o que um caso resolvido ensinou: tipos de pista e de código que levaram à cidade certa
export function aprendeu(v) {
  const r = { dom: {}, cifras: {} }, vistos = new Set(); if (!v.rota || v.obj === 'reunir') return r;
  v.idas.forEach((cid, i) => { const k = v.rota.indexOf(cid); if (k < 0 || v.idas[i + 1] !== v.rota[k + 1] || v.idas[i + 1] === undefined || vistos.has(cid)) return; vistos.add(cid); const ds = new Set(), cs = new Set(); for (const n of v.notas) if (n.cid === cid && !n.claro) { if (n.cif) cs.add(n.cif.t); else if (n.d && n.d !== 'horas' && aponta(n, [v.idas[i + 1]])) ds.add(n.d); } ds.forEach((d) => { r.dom[d] = 1 + (r.dom[d] || 0); }); cs.forEach((t) => { r.cifras[t] = 1 + (r.cifras[t] || 0); }); });
  return r;
}

// ---------- dica da Íris: empurrão, dica e resposta ----------
// quem chama conhece o caso inteiro; o texto cresce um degrau por pedido
export function dica(c, T, ops, grau, quem) {
  const id = T.cid, i = c.rota.indexOf(id), aqui = T.notas.filter((n) => n.cid === id && !n.par && !n.lei), G = c.gente?.[id], nome = (x) => LUGAR[x].nome;
  if (c.obj === 'reunir') {
    const falta = c.rota.filter((x) => !T.itens.includes(x) && !c.hugo?.some(([y, t]) => y === x && t <= T.t)); if (!falta.length) return ['Não há mais nada para buscar.'];
    if (falta.includes(id)) return [['Há uma peça nesta cidade. Pergunte em outro lugar daqui.'], [`Quem tem a peça está aqui. Se alguém apontar um lugar, vá direto a ele.`], [`Está em ${nome(id)}, com a ${1 + (G || []).findIndex((w) => w.peca)}ª pessoa da lista.`]][grau]; const w = ops.find((x) => !falta.includes(x) && x !== id);
    return [['Leia as cartas com o Almanaque aberto e escreva o nome de cada cidade antes de viajar.'], [w ? `Em ${nome(w)} não há nada para você.` : 'Todas as que faltam estão no mapa.', w], [`Vá agora a ${nome(falta[0])}.`]][grau];
  }
  const ultimo = i === c.rota.length - 1, nomeC = quem(c.culpado);
  if (ultimo) return T.leilao ? [['Compare as peças com o que está no caderno, item por item.'], ['Descarte primeiro as que erram o metal ou a pedra.'], [`É o lote ${c.culpado + 1}.`]][grau] : [['A pessoa está nesta cidade. Confira o nome no mandado antes de bater na última porta.'], [c.obj === 'autenticar' ? 'Continue perguntando: um dos lugares leva ao leilão.' : T.mandado === null ? 'Falta um nome no papel. Vá aos Suspeitos e use as suas pistas.' : 'Releia as pistas de como a pessoa é: o nome no mandado combina com todas?'], [c.obj === 'autenticar' ? `É o ${1 + G.findIndex((w) => w.fim)}º lugar da lista.` : `${nomeC}.`]][grau];
  if (i < 0) { const x = c.rota[T.achou + 1]; return [['Ninguém daqui viu nada: a cidade está errada. As pistas da cidade anterior continuam valendo.'], [`Volte ao caderno e releia o que disseram em ${nome(c.rota[T.achou])}.`], [ops.includes(x) ? `Vá a ${nome(x)}.` : `Volte a ${nome(ops[0])}.`]][grau]; }
  const vai = c.rota[i + 1], fora = ops.find((x) => x !== vai && !T.idas.includes(x) && !T.riscos?.includes(x)) || ops.find((x) => x !== vai), n = aqui.find((y) => (y.d || y.cif) && y.selo !== false), mentiu = G?.some((w) => w.mente) && aqui.some((y) => y.fato && G.some((w) => w.mente && w.fato === y.fato));
  return [
    [!aqui.length ? 'Comece perguntando para onde a pessoa foi. Uma testemunha costuma bastar.' : mentiu ? 'Alguém aqui tropeçou num fato sobre a própria cidade. Confira no Almanaque.' : n?.ou ? 'Aqui cada pessoa dá duas opções. Ouça duas pessoas: a cidade que se repete é a certa.' : aqui.some((y) => y.acena && !y.vai) ? 'Esta pessoa responde com a cabeça. Aponte uma cidade e veja se é sim ou não.' : n?.cif ? 'O bilhete em código traz o nome da próxima cidade. A regra está escrita embaixo dele.' : n ? `Compare ${OLHE[n.d]}. O Almanaque tem tudo.` : aqui.some((y) => y.dois) ? 'Alguém viu duas pessoas. Pergunte nos outros lugares e mande Téo a um dos lados.' : 'Falta saber para onde a pessoa foi. Pergunte isso a alguém.'],
    [fora ? `Pode riscar ${nome(fora)}: não é por ali.` : 'Só sobrou um caminho.', fora], [`É ${nome(vai)}.`],
  ][grau];
}

// ---------- palavra difícil explicada ----------
const PALAVRAS = {
  mandado: 'Papel assinado que permite prender alguém.', acareação: 'Pôr duas pessoas frente a frente para ver quem diz a verdade.', álibi: 'Prova de que a pessoa estava em outro lugar.', sósia: 'Alguém muito parecido com outra pessoa.', autêntica: 'Verdadeira, original.', medalhão: 'Joia redonda, grande, que se usa no pescoço.', estandarte: 'Bandeira enfeitada que abre um desfile.', quadrilha: 'Grupo de ladrões. A de festa junina é outra, e mais divertida.', atlas: 'Livro de mapas.', informante: 'Quem conta o que viu para a polícia.', caravana: 'Grupo que atravessa o deserto junto, com camelos.', manuscrito: 'Livro ou papel escrito à mão.', manuscritos: 'Livros ou papéis escritos à mão.', minarete: 'Torre de mesquita, de onde se chama para a oração.', mesquita: 'Templo dos muçulmanos.', mesquitas: 'Templos dos muçulmanos.', basílica: 'Igreja grande e importante.', fiorde: 'Braço de mar comprido entre montanhas.', geleira: 'Rio de gelo que desce devagar da montanha.', pagode: 'Torre de muitos telhados, comum na Ásia. No Brasil, também é samba.', gôndola: 'Barco comprido e fino de Veneza.', faroleira: 'Quem cuida de um farol.', despachante: 'Quem cuida dos papéis para os outros.', cônsul: 'Quem representa um país numa cidade de outro.', maquinista: 'Quem conduz o trem.', partitura: 'Folha com a música escrita.', mosaico: 'Desenho feito de pedacinhos.', recompensa: 'Prêmio para quem ajuda a achar alguém.', plantada: 'Aqui, posta de propósito para enganar.', cifrados: 'Escritos em código.', decifrou: 'Descobriu o que o código dizia.', rastro: 'Marca que alguém deixa por onde passa.', interrogatório: 'Conversa em que a polícia faz as perguntas.', cúmplices: 'Quem ajudou no crime.', falsário: 'Quem faz cópias e diz que são originais.',
};
const RE = new RegExp(`(^|[^\\p{L}])(${Object.keys(PALAVRAS).join('|')})(?![\\p{L}])`, 'iu');
// (sem olhar para trás com `(?<!`: o Safari de antes do iOS 16.4 não entende e o jogo não abriria)
// marca as palavras difíceis de um texto, no máximo duas, sem mexer nas etiquetas
export function explica(html) { let n = 0; return html.split(/(<[^>]*>)/).map((t) => (t[0] === '<' || n > 1 ? t : t.replace(RE, (_, antes, m) => { n++; return `${antes}<button class="palavraD" data-livre="1" data-a="palavra" data-x="${m.toLowerCase()}">${m}</button>`; }))).join(''); }
export const significado = (x) => PALAVRAS[x];

// ---------- voz alta, com a voz do próprio aparelho ----------
const limpo = (html) => html.replace(/<(svg|small|button|i)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&quot;|&#34;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export function leia(html, tom = 1, ling = 'pt-BR') { const S = globalThis.speechSynthesis; if (!S || !html || semSom()) return; S.cancel(); const u = new SpeechSynthesisUtterance(limpo(html)); const vozes = S.getVoices(), l2 = ling.slice(0, 2).toLowerCase(); u.lang = ling; u.voice = vozes.find((x) => x.lang.replace('_', '-').toLowerCase() === ling.toLowerCase()) || vozes.find((x) => x.lang.slice(0, 2).toLowerCase() === l2) || null; u.rate = ling === 'pt-BR' ? 0.96 : 0.85; u.pitch = tom; S.speak(u); }
export const cala = () => globalThis.speechSynthesis?.cancel();
