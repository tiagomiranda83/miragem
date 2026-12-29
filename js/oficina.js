// Fabrica os sons da trilha longe da tela, para a animação não engasgar.
import { fabrica } from './trilha.js?v=8d22237a';
onmessage = ({ data }) => { for (const k of data) { const y = fabrica(k); postMessage({ k, y }, [y.buffer]); } };
