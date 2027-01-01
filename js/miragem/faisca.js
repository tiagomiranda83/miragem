// Faísca, a inteligência artificial da Agência. Responde na hora, com toda a confiança do mundo, e às vezes se apoia numa
// fonte furada. Uma vez por caso, a pessoa pergunta e depois confere as três fontes no Almanaque: se uma delas erra um fato
// sobre a cidade, é só apontar. Julgou certo, a resposta vale e é sempre verdadeira. Julgou errado, ela apaga a resposta.
// Uma resposta não conferida nunca entra no caderno.
import { FATO } from './falas.js?v=d7ba46c3';
import { LUGAR } from './imaginario.js?v=d7ba46c3';
import { cidadesDe } from './mundo.js?v=d7ba46c3';
import { jm, seq } from '../util.js?v=d7ba46c3';

const um = (l, n) => l[n % l.length];
const FONTE = ['um blog de viagem com três leitores', 'a placa da rodoviária', 'a resenha de uma lanchonete', 'um folheto molhado', 'a legenda de uma foto de gato', 'a ata do clube do dominó', 'um trabalho de escola nota sete', 'o verso de um cardápio', 'o perfil de um papagaio famoso', 'um cartaz na porta do cinema', 'a letra miúda de uma passagem', 'o jornal do bairro', 'um comentário com duas curtidas', 'a embalagem de um sabonete'];
export const PERGUNTAS = { rumo: ['🧭', 'Para onde a pessoa foi?'], quem: ['👤', 'Como ela é?'] };
// três fontes, cada uma com um fato daqui. Em mais ou menos metade das vezes, uma fala de outra cidade
export function consulta(R, cid, regiao, dentro) {
  const x = LUGAR[cid], ds = R.mistura((dentro ? ['comida', 'bandEst', 'apelido', 'festa'] : ['moeda', 'lingua', 'comida', 'bandeira']).filter((d) => x[d])).slice(0, 3), furo = R.n() < 0.55 ? R.ate(ds.length) : null, onde = R.mistura(FONTE).slice(0, 3);
  const fr = ds.map((d, i) => { const outros = cidadesDe(regiao).filter((y) => y[d] && y[d] !== x[d] && y.iso !== (dentro ? null : x.iso)), de = i === furo ? R.um(outros) : x, f = [...new Set(seq(FATO[d].n).map((q) => FATO[d](de, q)))]; return [onde[i], R.um(f)]; });
  return { cid, fr, furo };
}
const ABRE = ['Pronto! Li quatro mil páginas enquanto você piscava.', 'Resposta achada em 0,2 segundo. O resto do tempo eu passei me achando.', 'Achei! Tenho 97% de certeza. Os outros 3% são com você.', 'Calculei tudo duas vezes, e as duas deram certo. Eu acho.', 'Terminei. Nunca dormi, nunca almocei e nunca errei. Quer dizer, confira.'];
const CERTO = ['Fonte furada! Obrigada, chefe. Refiz a conta sem ela.', 'Nossa, essa fonte era um papagaio. Corrigi.', 'Você leu melhor do que eu. Não conte para as outras máquinas.'], BOM = ['Conferido! Gosto de trabalhar com gente que confere.', 'Três fontes boas. Pode carimbar.', 'Sem furo. Hoje eu mereço um parafuso novo.'];
const ERRO = ['Opa. Fui rever, e a fonte errada era outra. Apaguei a resposta, por segurança.', 'Era para conferir no Almanaque! Retiro o que disse, e a hora já foi.'], DUVIDOU = ['A fonte estava certa. Como ficou a dúvida, apaguei a resposta. Regra da casa.', 'Desconfiou à toa, mas antes isso do que acreditar em tudo.'];
export const diz = (n) => um(n.furo ? CERTO : BOM, n.i || 0);
export const errou = (furo, n) => um(furo === null ? DUVIDOU : ERRO, n);
const cara = (feliz = true) => `<svg class="faiscaF" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4v10" stroke="#3a3052" stroke-width="3" stroke-linecap="round"/><g class="mv brilho"><path d="M40-2l4 7-4 7-4-7z" fill="#ffd54a"/></g><rect x="10" y="14" width="60" height="50" rx="19" fill="#5a6fd0"/><rect x="17" y="22" width="46" height="31" rx="13" fill="#1c1f3d"/><g class="mv olhosP"><circle cx="31" cy="36" r="4.6" fill="#8ff0e0"/><circle cx="49" cy="36" r="4.6" fill="#8ff0e0"/></g><path d="${feliz ? 'M33 45q7 6 14 0' : 'M33 47q7-5 14 0'}" fill="none" stroke="#8ff0e0" stroke-width="2.6" stroke-linecap="round"/><path d="M6 34v12M74 34v12" stroke="#3a3052" stroke-width="5" stroke-linecap="round"/><path d="M26 64h28l5 12H21z" fill="#7f93e8"/><path d="M42 65l-6 6h6l-3 5" stroke="#ffd54a" stroke-width="2.6" fill="none" stroke-linejoin="round"/></svg>`;
export { cara };
export const escolhe = (obj, custa) => `<div class="faiF" data-novo="fai0"><header>${cara()}<p><b>Pergunte à Faísca</b>Ela responde na hora. Conferir é com você.</p></header><div class="opD">${Object.entries(PERGUNTAS).map(([k, [i, t]]) => `<button data-k="fa${k}" data-m="${jm({ fai: k })}">${i} ${k === 'quem' && obj !== 'prender' ? (obj === 'autenticar' ? 'Como é a peça verdadeira?' : 'Quem anda vazando?') : t}${custa ? '<small>1 hora</small>' : ''}</button>`).join('')}</div><p class="saiD"><small>Uma vez por caso. Se uma das fontes falar de outra cidade, não caia nessa: aponte.</small><button class="discreto" data-a="faisca" data-k="faiv">Agora não</button></p></div>`;
export const pagina = (f, joga, n) => `<div class="faiF" data-novo="fai1"><header>${cara()}<p><b>Faísca</b>${um(ABRE, n)} A resposta está aqui, lacrada. Antes, <b>confira as fontes</b>: todas falam desta cidade?</p></header><ol class="fontesF">${f.fr.map(([o, t], i) => `<li><button data-k="fo${i}" ${joga ? `data-m="${jm({ fok: i })}"` : 'disabled'}><small>${o[0].toUpperCase() + o.slice(1)}</small><span>“${t}.”</span><em>Está furada</em></button></li>`).join('')}</ol><p class="saiD"><button class="bt" data-k="fook" ${joga ? `data-m="${jm({ fok: 'tudo' })}"` : 'disabled'}>As três estão certas</button><button class="discreto" data-a="aba" data-x="almanaque">Abrir o Almanaque</button></p></div>`;
