import rastro from './rastro.js?v=0e29fbf5';

export const JOGOS = { rastro };
// os outros modos só são baixados quando alguém escolhe
const OUTROS = { ladrao: () => import('./ladrao.js?v=0e29fbf5'), lapso: () => import('./lapso.js?v=0e29fbf5'), inverso: () => import('./inverso.js?v=0e29fbf5'), dupla: () => import('./dupla.js?v=0e29fbf5'), posts: () => import('./posts.js?v=0e29fbf5') };
export async function carregaJogo(id) { if (!JOGOS[id] && OUTROS[id]) JOGOS[id] = (await OUTROS[id]()).default; return !!JOGOS[id]; }
export const MODOS = [['rastro', 'Rastro da Miragem'], ['ladrao', 'Você é o ladrão'], ['dupla', 'Praça em dupla'], ['lapso', 'O dia que sumiu'], ['inverso', 'De trás para a frente'], ['posts', 'Rastro digital']];
