// A sua equipe: alguém novo entra a cada uma ou duas temporadas, e quem já estava sobe de patente
// a cada caso resolvido. Fora a Cacau, que cuida da papelada o tempo todo, cada pessoa pode ser
// chamada quando a coisa aperta. Ninguém faz nada que a própria pessoa não pudesse descobrir na tela.
import { CAPITULOS, abertoAte, arruma } from './campanha.js?v=dac7b84d';
export const RECRUTA_EM = 4;
const semClaro = (v) => v.notas.findIndex((n) => n.cid === v.cid && n.cif && !n.claro), cartaFechada = (v) => (v.cartas || []).findIndex((c) => c.cif && !c.claro);
export const EQUIPE = [
  { id: 'cacau', temp: 0, de: 'Salvador', faz: 'Separa os suspeitos e deixa o mandado pronto.', fixa: true },
  { id: 'taina', temp: 2, de: 'Manaus', faz: 'Conhece todo mapa: risca um destino errado.', serve: (v) => v.voos.length > 1 && !v.dificil && !v.leilao },
  { id: 'bento', temp: 3, de: 'Lisboa', faz: 'Trinta anos de balcão: diz quem mentiu nesta cidade.', serve: (v) => v.notas.some((n) => n.cid === v.cid && n.fato && n.selo === undefined) },
  { id: 'amara', temp: 4, de: 'Dacar', faz: 'Lê códigos como quem lê jornal: decifra um bilhete.', serve: (v) => semClaro(v) >= 0 || cartaFechada(v) >= 0 },
  { id: 'kenji', temp: 6, de: 'Tóquio', faz: 'Dirige, pilota e rema: a próxima viagem leva metade do tempo.', serve: (v) => !v.turbo && !v.leilao },
  { id: 'zofia', temp: 8, de: 'Cracóvia', faz: 'Fala com a chefia no tom certo: mais 6 horas de prazo.', serve: (v) => !v.semPrazo && !v.leilao },
  { id: 'zeca', temp: 8, de: 'todos os becos', faz: 'Informante. Conhece todo mundo: diz em que porta vale a pena bater.', serve: (v) => v.visto.length < v.lug.length && !v.leilao && !v.notas.some((n) => n.cid === v.cid && n.nada) },
  { id: 'vitinho', temp: 9, de: 'depois da aula', faz: 'Estagiário. Aposta num destino e nunca acertou nenhum. Isso ajuda.', serve: (v) => v.voos.length > 1 && !v.dificil && !v.leilao },
];
export const membro = (id) => EQUIPE.find((x) => x.id === id);
const COMECO = EQUIPE.map((x) => CAPITULOS.findIndex((c) => c.temp === x.temp));
export const liberados = (car) => { const c = arruma(car), a = abertoAte(c); return EQUIPE.filter((x, i) => (x.id === 'cacau' ? c.casos >= RECRUTA_EM : a >= COMECO[i])).map((x) => x.id); };
const PATENTE = [[0, 'Recruta'], [4, 'Agente'], [10, 'Detetive'], [20, 'Inspetor'], [35, 'Lenda']];
const MULHER = new Set(['cacau', 'taina', 'amara', 'zofia']);
export const patenteDe = (id, n = 0) => { const p = PATENTE.filter(([m]) => n >= m).at(-1)[1]; return p === 'Inspetor' && MULHER.has(id) ? 'Inspetora' : p; };
export const proximaPatente = (n = 0) => PATENTE.find(([m]) => m > n)?.[0] ?? null;
// uma ajuda por caso; duas quando alguém chega a Detetive, três com uma Lenda na casa
export const chamadas = (car) => { const m = Math.max(0, ...EQUIPE.filter((x) => !x.fixa).map((x) => arruma(car).equipe[x.id] || 0)); return 1 + (m >= 10) + (m >= 35); };
// quem subiu de patente com este caso
export const cresce = (car) => { const c = arruma(car), subiu = []; for (const id of liberados(c)) { const n = c.equipe[id] || 0; c.equipe[id] = n + 1; if (patenteDe(id, n) !== patenteDe(id, n + 1)) subiu.push(id); } return [c.equipe, subiu]; };
