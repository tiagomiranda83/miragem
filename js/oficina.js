// Fabrica os sons da trilha longe da tela, para a animação não engasgar.
import { fabrica } from './trilha.js?v=f1f16f51';
onmessage = ({ data }) => { for (const k of data) { const y = fabrica(k); postMessage({ k, y }, [y.buffer]); } };
