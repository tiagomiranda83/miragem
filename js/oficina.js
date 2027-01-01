// Fabrica os sons da trilha longe da tela, para a animação não engasgar.
import { fabrica } from './trilha.js?v=d7ba46c3';
onmessage = ({ data }) => { for (const k of data) { const y = fabrica(k); postMessage({ k, y }, [y.buffer]); } };
