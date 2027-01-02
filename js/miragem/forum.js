// O fórum: aqui a Justiça funciona, sempre. Quem apronta é a quadrilha, que abre balcão falso na calçada,
// ou a vida, que derruba a luz e atrasa o estagiário. Ninguém da Justiça engana ninguém neste jogo.
import { retrato } from '../cenario.js?v=9b893730';
const jm = (m) => JSON.stringify(m).replace(/"/g, '&quot;');

// ---------- por que os mandados pararam por umas horas ----------
const MOTIVO = ['Faltou luz no prédio do fórum.', 'Um esquilo roeu o cabo do servidor. O esquilo passa bem.', 'O Vitinho tropeçou no fio e desligou tudo. Está muito envergonhado.', 'A chuva alagou a casa de máquinas.', 'Caiu a internet do bairro inteiro.', 'Trocaram o servidor hoje, e o novo ainda está lendo o manual.'];
export const motivo = (n) => MOTIVO[n % MOTIVO.length];

// ---------- os três balcões de Ninho Alto: só um é do fórum ----------
const CERTO = ['Bom dia. Não há taxa nenhuma. Confira o nome e leve o número do protocolo.', 'O pedido é gratuito. Assine aqui e guarde este protocolo.', 'Está tudo completo. O protocolo sai na hora, e o serviço não custa nada.', 'Pode guardar a carteira. Daqui só se leva um papel: o do protocolo.'];
const COBRA = ['O protocolo sai na hora. A pressa é que custa dez moedas.', 'Com protocolo e tudo! E uma taxinha de amizade, claro.', 'Carimbo, protocolo e selo: três moedas cada um. Faço pacote.', 'Dou protocolo, nota e abraço. Só preciso de um adiantamento.'];
const SEM = ['É de graça! Protocolo? Para quê? Confie em mim.', 'Não cobro nada e não escrevo nada. Fica tudo aqui, na cabeça.', 'Gratuito e sem papelada. O protocolo eu mando por pombo, um dia desses.', 'Nada de taxa. E nada de protocolo: a impressora está tímida.'];
const GENTE = [['preto', 3, 3], ['grisalho', 1, 1], ['castanho', 4, 0], ['loiro', 0, 2], ['preto', 5, 1], ['ruivo', 0, 3]];
export function balcoes(R, m) {
  const g = R.mistura(GENTE), l = R.mistura([[R.um(CERTO), 1], [R.um(COBRA), 0], [R.um(SEM), 0]]);
  return { m, op: l.map(([f], i) => ({ f, g: g[i] })), certa: l.findIndex(([, x]) => x) };
}
export const paginaBalcao = (b, joga, semPrazo) => `<div class="desafioF balcaoF" data-novo="balcao"><header><i>⚖️</i><p><b>Três balcões na calçada</b>Um é do fórum. Os outros dois são da quadrilha, de toga alugada.</p></header><p class="cartazB">Na porta do fórum: “Todo pedido é <b>gratuito</b> e recebe <b>protocolo</b>.”</p><div class="balcoesB">${b.op.map((x, i) => `<button data-k="bl${i}" ${joga ? `data-m="${jm({ balcao: i })}"` : 'disabled'}>${retrato({ cabelo: x.g[0], pele: x.g[1], jeito: x.g[2], roupa: '#2b2338' })}<span><b>Balcão ${i + 1}</b>“${x.f}”</span></button>`).join('')}</div><p class="saiD"><small>${semPrazo ? 'Balcão errado: o pedido não vale.' : 'Balcão errado: o pedido não vale, e lá se vão 6 horas.'}</small>${joga ? `<button class="discreto" data-k="blnao" data-m="${jm({ balcao: 'nao' })}">Pedir depois</button>` : ''}</p></div>`;

// ---------- quem o impostor imitava estava, na verdade, longe dali ----------
export const ESTAVA = ['pescava num lago sem sinal de telefone', 'fazia um curso de cerâmica no interior', 'visitava a mãe, sem levar o rádio', 'estava de férias na serra e mandou postal', 'treinava para uma maratona, em outra cidade', 'cuidava do primeiro neto', 'acampava, sem mapa e sem arrependimento', 'participava de um campeonato de dominó'];
