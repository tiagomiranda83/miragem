// A cadeia: quem foi preso sai da lista de suspeitos e só volta quando os portões se abrem, no fim da temporada 9.
// Quem escapa (por erro no último lance, ou porque a história manda) continua na rua e na lista. Vale para a história, os
// pedidos, o intercâmbio, o resgate e os casos sem fim. Caso do dia, torneio, caso criado e escola são casos de arquivo:
// contam uma história antiga, iguais para todos, e não prendem ninguém de novo.
// `car.cad`: { l: quem está preso, na ordem; f: quantas vezes cada um escapou; s: quem já cumpriu a pena; n: portões abertos }
import { GANGUE } from './caso.js?v=6a2f96e8';
import { CAPITULOS, jogado } from './campanha.js?v=6a2f96e8';
import { BANDOS, bandoDe } from './bandos.js?v=6a2f96e8';
import { retrato } from '../cenario.js?v=6a2f96e8';

export const LISTA = 14, PORTOES = 'oavesso'; // depois deste capítulo, todo mundo volta
const ZECA = 7, BORIS = 13, seq = (n) => Array.from({ length: n }, (_, i) => i), num = (i) => GANGUE[i]?.num !== undefined;
// quem jogava antes de a cadeia existir: estão presos os que ele já prendeu, menos quem a história precisa na rua
function antiga(car) {
  const passou = jogado(car, PORTOES), l = passou ? [...new Set(car.rec.cul)].filter((i) => car.presos.includes(i) && !num(i)) : car.presos.filter((i) => i !== ZECA && i !== BORIS);
  if (passou) for (const c of CAPITULOS) if (c.temp === 9 && c.culpado !== undefined && car.est[c.id] && !l.includes(c.culpado)) l.push(c.culpado);
  const fora = guardados(car), soltas = new Set((car.soltas || []).map((x) => x.q)); return { l: l.filter((i) => !fora.has(i) && !soltas.has(i)), f: {}, s: [], n: passou };
}
export const de = (car) => { if (!car.cad) car.cad = antiga(car); return car.cad; };
export const preso = (car, i) => de(car).l.includes(i);
// quem a história vai prender num capítulo que ainda não foi jogado não pode cair antes, em outro caso
export const guardados = (car) => new Set([ZECA, ...CAPITULOS.filter((c) => c.obj === 'prender' && !jogado(car, c.id)).flatMap((c) => [...(c.culpado !== undefined ? [c.culpado] : []), ...(c.gang || [])])]);

// ---------- a lista de suspeitos de um caso novo ----------
// primeiro, quem combina com a temporada; depois, gente livre de outros bandos. Se um dia faltar gente, quem está preso há
// mais tempo cumpriu a pena e sai pela porta da frente, com tudo assinado
// numa lembrança (capítulo repetido), ou com a regra desligada, a cadeia não conta: qualquer um pode estar na lista
export function lista(car, cfg, R, vale = true) {
  const C = vale ? de(car) : { l: [], s: [], f: {} }, lim = cfg.semNovatos ? 35 : GANGUE.length, tem = [cfg.culpado, cfg.preso, ...(cfg.gang || [])].filter((i) => i !== undefined), reserva = guardados(car);
  const pode = (i) => i < lim && !C.l.includes(i) && !(i === ZECA && car.est.manchete) && !tem.includes(i), solto = [];
  const base = () => (cfg.elenco || seq(lim).filter((i) => !num(i))).filter(pode), resto = () => seq(lim).filter((i) => !num(i) && pode(i) && !cfg.elenco?.includes(i)), serve = (i) => !num(i) && !reserva.has(i);
  while ([...base(), ...resto()].filter(serve).length < LISTA) { const i = C.l.find((x) => !num(x) && x < lim && !solto.includes(x)); if (i === undefined) break; C.l = C.l.filter((x) => x !== i); solto.push(i); }
  if (solto.length) C.s = [...C.s, ...solto].slice(-60);
  const bs = R.mistura(base()), rs = R.mistura(resto()), cul = [...bs, ...rs].filter(serve).slice(0, 7), l = [...new Set([...tem, ...cul, ...bs, ...rs])].slice(0, LISTA); // sete que podem ser mesmo, no mínimo
  return { l: l.sort((a, b) => a - b), solto, nao: [...reserva] };
}
// ---------- o que muda quando um caso acaba ----------
export const prende = (car, i) => { const C = de(car); C.l = [...C.l.filter((x) => x !== i), i]; C.s = C.s.filter((x) => x !== i); };
export const foge = (car, i) => { const C = de(car); C.l = C.l.filter((x) => x !== i); C.f = { ...C.f, [i]: (C.f[i] || 0) + 1 }; };
export const abre = (car) => { const C = de(car); C.l = []; C.s = []; C.n = true; };
export const fugas = (car, i) => de(car).f[i] || 0;

// ---------- o mural de procurados ----------
export function mural(car, L) {
  const C = de(car), q = L.muralB || 'todos', conhece = (i) => car.presos.includes(i) || C.f[i], tudo = seq(GANGUE.length).filter((i) => !(i === ZECA && car.est.manchete)), do_ = (b) => tudo.filter((i) => bandoDe(GANGUE[i]).id === b), ver = q === 'todos' ? tudo : do_(q), ordem = (i) => (C.l.includes(i) ? 1 : C.f[i] ? 0 : conhece(i) ? 2 : 3), B = BANDOS.find((b) => b.id === q);
  const ficha = (i) => { const s = GANGUE[i], ps = C.l.includes(i), f = C.f[i], sabe = conhece(i), st = ps ? (car.vezes[i] > 1 ? `na cadeia, ${car.vezes[i]}ª vez` : 'na cadeia') : f ? `escapou ${f > 1 ? `${f} vezes` : 'uma vez'}` : C.s.includes(i) ? 'cumpriu a pena' : sabe ? 'solta na grande fuga' : s.num ? `Número ${s.num}` : 'à solta'; return `<figure class="${ps ? 'presoP' : f ? 'fugiuP' : sabe ? '' : 'incP'}">${sabe ? retrato(s) : `<span class="retrato">?</span>`}<figcaption>${sabe ? s.nome : '???'}<small>${st === 'solta na grande fuga' && s.ele ? 'solto na grande fuga' : st}</small></figcaption></figure>`; };
  return `<h3>Mural de procurados</h3><p><b>${C.l.length}</b> na cadeia, <b>${tudo.length - C.l.length}</b> à solta${Object.keys(C.f).length ? `, e <b>${Object.values(C.f).filter((x) => x).length}</b> que já escapou de você` : ''}. Quem está preso não aparece na lista de suspeitos.</p><p class="maravN"><button data-a="muralB" data-x="todos" data-k="mutodos" aria-pressed="${q === 'todos'}">Todos</button>${BANDOS.map((b) => `<button data-a="muralB" data-x="${b.id}" data-k="mu${b.id}" aria-pressed="${q === b.id}">${b.sinal} ${b.nome} <small>${do_(b.id).filter((i) => C.l.includes(i)).length} de ${do_(b.id).length}</small></button>`).join('')}</p>${B ? `<p class="miudo">“${B.lema}”</p>` : ''}<div class="muralP">${ver.sort((a, b) => ordem(a) - ordem(b) || a - b).slice(0, L.muralT ? 999 : 24).map(ficha).join('')}</div>${ver.length > 24 ? `<p class="linha"><button class="discreto" data-a="muralT" data-k="muralT">${L.muralT ? 'Mostrar menos' : `Ver os outros ${ver.length - 24}`}</button></p>` : ''}`;
}
