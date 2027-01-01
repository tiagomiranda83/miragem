import rastro from './rastro.js?v=dac7b84d';

export const JOGOS = { rastro };
// os outros modos só são baixados quando alguém escolhe
const OUTROS = { ladrao: () => import('./ladrao.js?v=dac7b84d'), lapso: () => import('./lapso.js?v=dac7b84d'), inverso: () => import('./inverso.js?v=dac7b84d'), dupla: () => import('./dupla.js?v=dac7b84d') };
export async function carregaJogo(id) { if (!JOGOS[id] && OUTROS[id]) JOGOS[id] = (await OUTROS[id]()).default; return !!JOGOS[id]; }
export const MODOS = [['rastro', 'Rastro da Miragem'], ['ladrao', 'Você é o ladrão'], ['dupla', 'Praça em dupla'], ['lapso', 'O dia que sumiu'], ['inverso', 'De trás para a frente']];
