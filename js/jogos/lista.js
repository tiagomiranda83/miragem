import rastro from './rastro.js?v=e0476f1b';

export const JOGOS = { rastro };
// os outros modos só são baixados quando alguém escolhe
const OUTROS = { ladrao: () => import('./ladrao.js?v=e0476f1b'), lapso: () => import('./lapso.js?v=e0476f1b'), inverso: () => import('./inverso.js?v=e0476f1b'), dupla: () => import('./dupla.js?v=e0476f1b'), posts: () => import('./posts.js?v=e0476f1b') };
export async function carregaJogo(id) { if (!JOGOS[id] && OUTROS[id]) JOGOS[id] = (await OUTROS[id]()).default; return !!JOGOS[id]; }
export const MODOS = [['rastro', 'Rastro da Miragem'], ['ladrao', 'Você é o ladrão'], ['dupla', 'Praça em dupla'], ['lapso', 'O dia que sumiu'], ['inverso', 'De trás para a frente'], ['posts', 'Rastro digital']];
