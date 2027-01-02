import rastro from './rastro.js?v=9b893730';

export const JOGOS = { rastro };
// os outros modos só são baixados quando alguém escolhe
const OUTROS = { ladrao: () => import('./ladrao.js?v=9b893730'), lapso: () => import('./lapso.js?v=9b893730'), inverso: () => import('./inverso.js?v=9b893730'), dupla: () => import('./dupla.js?v=9b893730'), posts: () => import('./posts.js?v=9b893730') };
export async function carregaJogo(id) { if (!JOGOS[id] && OUTROS[id]) JOGOS[id] = (await OUTROS[id]()).default; return !!JOGOS[id]; }
export const MODOS = [['rastro', 'Rastro da Miragem'], ['ladrao', 'Você é o ladrão'], ['dupla', 'Praça em dupla'], ['lapso', 'O dia que sumiu'], ['inverso', 'De trás para a frente'], ['posts', 'Rastro digital']];
