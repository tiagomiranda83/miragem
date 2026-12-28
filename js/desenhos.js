// Ícone do jogo (traço escuro, preenchimento branco).
const D = {
  rastro: '<path d="M8 50c10-16 14-6 20-16S44 20 56 14" stroke-dasharray="1 7"/><circle cx="26" cy="26" r="15" fill="#fff"/><path d="M37 37l15 15" stroke-width="7"/><path d="M14 26h24M26 11c-9 9-9 21 0 30 9-9 9-21 0-30z"/>',
};
export const desenho = (id) => `<svg class="desenho" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${D[id] || ''}</svg>`;
