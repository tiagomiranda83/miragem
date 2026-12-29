// Onde mora o progresso na nuvem: o endereço de um Realtime Database do Firebase, sem barra no fim.
// Vazio, a nuvem fica desligada e nada aparece na tela. Ao preencher, ponha o mesmo endereço em
// connect-src, no index.html, e as regras de testes/nuvem-regras.json no banco.
const ENDERECO = '';
const teste = globalThis.location?.hostname === 'localhost' && new URLSearchParams(location.search).get('nuvem'); // só no próprio computador
export const NUVEM = teste || ENDERECO;
