// A escola parceira no meio do caso. Quem se formou ou fez intercâmbio num país encontra a turma de lá quando um caso
// passa por ele: metade do trabalho já está feita (dois suspeitos, quase sempre um homem e uma mulher), e sobra uma
// charada que só a pessoa resolve. Nada do que a turma diz é mentira. Resolver mostra a próxima cidade.
import { LUGAR } from './imaginario.js?v=0948fecd';
import { GANGUE } from './caso.js?v=0948fecd';
import { nova } from './charadas.js?v=0948fecd';
import { DO_PAIS, TURMA } from './escola.js?v=0948fecd';
import { retrato } from '../cenario.js?v=0948fecd';
import { jm } from '../util.js?v=0948fecd';

export const mestreDe = (iso) => (iso === 'br' ? 'Professora Jacira' : TURMA[iso]?.[0]);
const um = (l, n) => l[n % l.length];
export const TENTA = 3; // depois disto a turma resolve junto, e o caso anda
// quem mais se parece com a pessoa certa, de preferência do outro lado do banheiro
function sombra(c, R) {
  const s = GANGUE[c.culpado], op = c.elenco.filter((i) => i !== c.culpado && GANGUE[i].num === undefined), igual = (i) => c.at.filter((a) => a !== 'cabelo' && GANGUE[i][a] === s[a]).length, serve = op.filter((i) => c.at.some((a) => a !== 'cabelo' && GANGUE[i][a] !== s[a]) && c.at.filter((a) => GANGUE[i][a] !== s[a]).length > 1), outro = serve.filter((i) => !!GANGUE[i].ele !== !!s.ele), l = R.mistura(outro.length ? outro : serve).sort((a, b) => igual(b) - igual(a)).slice(0, 3);
  return l.length ? R.um(l) : null;
}
// onde a turma espera: uma cidade certa do meio do caminho, sem outra coisa grande acontecendo
export function semeia(c, R, { parceiros, chance = 0.6, nivel = 1, onde, quem = true, forca = false }) {
  if (c.obj === 'reunir' || c.reg.comando || !parceiros?.length) return; const n = c.rota.length, l = c.rota.map((x, i) => [x, i]).filter(([x, i]) => i < n - 1 && (onde !== undefined ? i === onde : i > 0) && parceiros.includes(LUGAR[x].iso) && (forca || (!c.cena?.[x] && !c.ligou?.[x] && !c.olho?.[x])));
  if (!l.length || R.n() > chance) return; const [cid] = R.um(l), iso = LUGAR[cid].iso, ch = nova(iso, R, nivel), b = quem && c.obj === 'prender' && !c.pronto ? sombra(c, R) : null;
  c.parc = { cid, iso, ch, i: R.ate(60), ...(b !== null && { so: R.mistura([c.culpado, b]) }) }; for (const k of ['desa', 'cena', 'ligou', 'olho']) if (c[k]) delete c[k][cid]; if (c.plan?.[cid]?.chega) delete c.plan[cid];
}
const genero = (so) => { const h = so.filter((i) => GANGUE[i].ele).length; return h === 1 ? 'um homem e uma mulher' : h ? 'dois homens' : 'duas mulheres'; };
const DUPLA = [
  (n) => `A turma passou a noite nisso e chegou a dois nomes: ${genero(n.so)}. Falta a charada que achamos no casaco. Travamos todos.`,
  (n) => `Cruzamos câmera com passagem, e passagem com padaria. Sobraram dois: ${genero(n.so)}. O resto está trancado nesta charada.`,
  (n) => `Boa notícia: são só dois suspeitos, ${genero(n.so)}. Má notícia: a pista do caminho virou charada, e o nosso melhor aluno está de férias.`,
  (n) => `Fizemos a nossa parte: ${genero(n.so)}, e mais ninguém. Esta charada aqui você aprendeu com a gente. Mostre!`,
  (n) => `Riscamos um por um até sobrar a dupla: ${genero(n.so)}. Agora, silêncio na sala, que a visita vai resolver a charada.`,
];
const SO = [
  () => 'A pessoa passou por aqui e deixou isto para trás. Quem resolver descobre para onde ela foi.', () => 'Temos a charada, o giz e o café. Só falta quem saiba resolver.', () => 'A turma apostou que você resolve antes do sinal. Eu apostei também.',
];
export const fala = (n) => um(n.so ? DUPLA : SO, n.i || 0)(n);
export const quemE = (n) => `${mestreDe(n.iso)}, da Escola ${DO_PAIS[n.iso]}`;
// os dois rostos e o convite, dentro do cartão do recado
export const cartao = (n, v, joga) => `${n.so ? `<div class="duplaE">${n.so.map((i) => `<figure>${retrato(GANGUE[i])}<figcaption>${GANGUE[i].nome}</figcaption></figure>`).join('<b>ou</b>')}</div>` : ''}${joga && v.parc ? `<button class="bt" data-a="charada" data-k="charada">${v.parc.sinal} ${v.parc.nome}<small>${v.semPrazo ? 'resolver a charada' : '1 hora por tentativa'}</small></button>` : ''}`;
export const fim = (n) => (n.junto ? um(['A turma inteira pôs a mão na massa, e saiu.', 'Foi no mutirão: cada um resolveu um pedacinho.'], n.i || 0) : um(['A sala inteira bateu palmas. Um aluno pediu autógrafo.', 'Dez com louvor, e o giz é seu.', 'O diretor viu pela janela e fez que sim com a cabeça.', 'A turma anotou tudo. Amanhã cai na prova.'], n.i || 0));
export const envia = (r) => `data-m="${jm({ char: r })}"`;
