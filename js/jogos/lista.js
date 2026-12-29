import rastro from './rastro.js?v=8d22237a';

export const JOGOS = { rastro };
// os outros modos só são baixados quando alguém escolhe
const OUTROS = { ladrao: () => import('./ladrao.js?v=8d22237a') };
export async function carregaJogo(id) { if (!JOGOS[id] && OUTROS[id]) JOGOS[id] = (await OUTROS[id]()).default; return !!JOGOS[id]; }
export const MODOS = [['rastro', 'Rastro da Miragem'], ['ladrao', 'Você é o ladrão']];
