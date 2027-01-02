// “Um dia em…”: um filme de seis quadros para cada lugar do mundo, do nascer do sol à noite, com as paisagens novas e a luz
// de verdade do motor (pedido de 01/01/2027: “mais vídeos, mais paisagens da mesma cidade”). Nada é escrito à mão aqui: os
// fatos são os da própria cidade, e a semente muda os quadros, a ordem dos lugares e o tempo que faz. Sem som e com legenda.
import { LUGAR, noLugar } from './imaginario.js?v=e0476f1b';
import { LENDAS } from '../dados/lendas.js?v=e0476f1b';
import { clima, vistasDe } from '../cenario.js?v=e0476f1b';
import { segundo } from '../segundos.js?v=e0476f1b';
import { dados } from './caso.js?v=e0476f1b';
import { ELENCO } from './arte.js?v=e0476f1b';
import { ator, poe, vai } from './estudio.js?v=e0476f1b';
import { gatoE } from './cinema4.js?v=e0476f1b';

const maiu = (s) => s[0].toUpperCase() + s.slice(1), ponto = (s) => (/[.!?”]$/.test(s) ? s : `${s}.`);
// quem passeia: duas pessoas da Agência de folga e, sempre atrás, o gato
const gente = (k, acao = 'anda', e = 0.64) => poe(ator(ELENCO[k], { acao }), 0, 0, e);
const PASSA = [
  (a, b) => vai(gente(a), [[20, 398], [780, 398]], { dur: 11, jeito: 'linear', foto: 1 }) + vai(poe(gatoE(), 0, 0, 0.62), [[-60, 398], [700, 398]], { dur: 11, jeito: 'linear', foto: 1 }),
  (a, b) => vai(gente(a), [[90, 398], [300, 398], [300, 398]], { dur: 8 }) + vai(poe(gente(b), 0, 0, 1, 0, true), [[760, 398], [420, 398], [420, 398]], { dur: 8 }),
  (a, b) => poe(gente(a, 'aponta'), 250, 398) + poe(gente(b, 'para'), 320, 398),
  (a, b) => poe(gente(a, 'acena'), 560, 398, 1, 0, true) + vai(poe(gatoE(), 0, 0, 0.66), [[820, 398], [470, 398], [470, 398], [-60, 398]], { dur: 9, foto: 1 }),
  (a, b) => vai(poe(gente(a), 0, 0, 1, 0, true) + poe(gente(b), -52, 0, 1, 0, true), [[840, 398], [60, 398]], { dur: 12, jeito: 'linear', foto: 1 }),
  () => '',
];
const GATO = (a) => poe(gente(a, 'para'), 330, 398) + vai(poe(gatoE(), 0, 0, 0.7), [[-60, 398], [392, 398], [392, 398]], { dur: 5 });

export function filme(x) {
  const [id, s = '1'] = String(x).split('.'), c = LUGAR[id]; if (!c) return null; const R = dados(`umdia${id}${s}`), em = noLugar.em(c), tem = vistasDe(id), v = (...l) => R.um(l.filter((k) => k === '' || tem.includes(k))) ?? '', o = segundo(id), L = LENDAS[id];
  const meio = R.mistura([
    { h: 9, vista: v('feira'), txt: R.um([`Nove da manhã, e a feira já cheira a ${c.comida}.`, `Na feira, a primeira coisa que oferecem é ${c.comida}. Recusar não é opção.`, `Café da manhã reforçado: ${c.comida}.`]) },
    { h: 11, vista: v('', 'perto', 'jardim'), txt: R.um([`Onze horas, e todo mundo para no mesmo lugar: ${c.marco}.`, `O cartão-postal de sempre: ${c.marco}. De perto, é ainda melhor.`]), obrig: !o },
    ...(o ? [{ h: 13.5, vista: v('outro', 'outro', ...tem.filter((k) => k.startsWith('outro.'))), txt: R.um([`Quem volta descobre mais: ${o.nome}.`, `Agora, um lugar que pouca gente vê na primeira visita: ${o.nome}.`, `Mais adiante, ${o.nome}. Merece a foto.`]), obrig: true }] : []),
    { h: 12.5, vista: v('janela'), txt: `Na mesa da janela, alguém puxa conversa: “${c.sabia}”` },
    ...(c.hist ? [{ h: 15, vista: v('rua', 'arco'), txt: R.um(['Cada rua daqui guarda uma data. ', 'Pare um minuto nesta esquina. ', 'Estas pedras já viram muita coisa. ']) + ponto(R.um(c.hist)) }] : []),
    ...(L ? [{ h: 16.5, vista: v('mural'), txt: `No muro, pintaram ${L.mito}. Pergunte a quem mora aqui, e prepare-se para uma história comprida.` }] : []),
    ...(c.famoso ? [{ h: 17, vista: v('jardim', 'perto', 'telhados'), txt: `Pergunte por alguém famoso, e a resposta vem na hora: ${ponto(c.famoso)}` }] : []),
    ...(c.brio ? [{ h: 17.8, vista: v('telhados', 'mirante'), txt: `E nem pense em discordar: “${ponto(c.brio[0])}”` }] : []),
    ...(c.plano ? [{ h: 14.5, vista: v('orla', 'balao', 'mirante'), txt: `O que fazer à tarde? ${ponto(maiu(R.um(c.plano)))}` }] : []),
    ...(c.festa ? [{ h: 18.4, vista: v('rua', 'feira'), txt: `E, quando é dia de festa, é ${ponto(c.festa)}` }] : []),
  ]);
  const usa = new Set(), l = []; for (const q of [...meio].sort((a, b) => !!b.obrig - !!a.obrig)) if (l.length < 4 && !usa.has(q.vista)) { usa.add(q.vista); l.push(q); }
  const novo = (...k) => v(...k.filter((y) => !usa.has(y))) || v(...k), [a, b] = R.mistura(['cacau', 'vitinho', 'iris', 'bento', 'taina']), dia = R.ate(90), abre = novo('estrada', 'balao', 'mirante'); usa.add(abre);
  const todos = [{ h: 6, vista: abre, txt: R.um([`Seis da manhã ${em}. A cidade ainda boceja.`, `O dia começa cedo ${em}. O sol, pontual, já bateu o ponto.`, `Bom dia! Quem acorda cedo ${em} pega a praça vazia.`]), cena: 5 }, ...l.sort((p, q) => p.h - q.h), { h: 20.5, vista: novo('rua', 'orla', 'outro', 'feira', ''), txt: R.um([`E a noite cai ${em}, com as luzes acendendo uma a uma. Até a próxima.`, `Fim do dia ${em}. As fotos ficaram ótimas. O gato saiu em todas.`, `Boa noite, ${c.nome}. Amanhã o sol começa tudo de novo.`]), cena: 'gato' }];
  return { titulo: `Um dia ${em}`, l: todos.map((q, i) => ({ c: id, h: q.h, vivo: true, vista: q.vista, tempo: clima(c, dia), cam: ['a', 'c', 'b'][(i + dia) % 3], txt: q.txt, gente: () => (q.cena === 'gato' ? GATO(a) : PASSA[q.cena ?? R.ate(PASSA.length)](a, b)) })) };
}
