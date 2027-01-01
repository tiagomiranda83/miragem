import rastro from './rastro.js?v=6a2f96e8';

export const JOGOS = { rastro };
// os outros modos só são baixados quando alguém escolhe
const OUTROS = { ladrao: () => import('./ladrao.js?v=6a2f96e8'), lapso: () => import('./lapso.js?v=6a2f96e8'), inverso: () => import('./inverso.js?v=6a2f96e8'), dupla: () => import('./dupla.js?v=6a2f96e8'), posts: () => import('./posts.js?v=6a2f96e8') };
export async function carregaJogo(id) { if (!JOGOS[id] && OUTROS[id]) JOGOS[id] = (await OUTROS[id]()).default; return !!JOGOS[id]; }
export const MODOS = [['rastro', 'Rastro da Miragem'], ['ladrao', 'Você é o ladrão'], ['dupla', 'Praça em dupla'], ['lapso', 'O dia que sumiu'], ['inverso', 'De trás para a frente'], ['posts', 'Rastro digital']];
