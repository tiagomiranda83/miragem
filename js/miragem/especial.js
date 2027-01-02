// O que os casos especiais têm em comum: o alto da tela e o que cada um deixa na carreira.
import { guarda } from '../perfis.js?v=0e29fbf5';
import { arruma } from './campanha.js?v=0e29fbf5';
import { LUGAR } from './imaginario.js?v=0e29fbf5';
import { existe, nomeDe } from './museu.js?v=0e29fbf5';
import { cena } from '../cenario.js?v=0e29fbf5';

export const NIVEIS = { id: 'nivel', nome: 'Dificuldade', padrao: 1, valores: [[0, 'Leve'], [1, 'Média'], [2, 'Puxada']] };
export const topo = (cid, h, titulo, txt, extra = '') => `<div class="quadroC topoE">${cena(LUGAR[cid], h, { tempo: 'sol' })}<div class="placaC"><div><b>${titulo}</b><small>${txt}</small></div></div>${extra}</div>`;
// conta o caso e leva a peça para o museu; devolve a peça, se for nova
let ultimo = null;
export function premia(k, peca) {
  const c = arruma(guarda.ler('miragem-carreira')), nova = peca && existe(peca) && !c.museu.includes(peca); c.conta = { ...c.conta, [k]: (c.conta[k] || 0) + 1 }; c.est = { ...c.est, [`x${k}`]: 1 }; if (nova) c.museu = [...c.museu, peca]; guarda.por('miragem-carreira', c); return (ultimo = nova ? peca : null);
}
export const novaPeca = () => (ultimo ? `<p class="certo">🏛️ <b>Peça nova no museu:</b> ${nomeDe(ultimo)}.</p>` : '');
