// Ícone do jogo (traço escuro, preenchimento branco).
const D = {
  ladrao: '<path d="M10 24q22-10 44 0-2-3-8-5-1-13-14-13T18 19q-6 2-8 5z" fill="#fff"/><path d="M20 24q0 12 12 12t12-12" fill="#fff"/><path d="M24 26h5M35 26h5" stroke-width="4"/><path d="M14 58q0-18 18-22 18 4 18 22z" fill="#fff"/><path d="M32 36v22M26 44l6 5 6-5"/>',
  rastro: '<path d="M8 50c10-16 14-6 20-16S44 20 56 14" stroke-dasharray="1 7"/><circle cx="26" cy="26" r="15" fill="#fff"/><path d="M37 37l15 15" stroke-width="7"/><path d="M14 26h24M26 11c-9 9-9 21 0 30 9-9 9-21 0-30z"/>',
};
export const desenho = (id) => `<svg class="desenho" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${D[id] || ''}</svg>`;
