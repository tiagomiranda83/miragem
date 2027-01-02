// Para os testes que medem o caso em si: quando a pessoa perde, larga o celular na hora, e o caso acaba como perdido.
// A virada tem o próprio teste (virada.mjs) e aparece também em telas.mjs.
import R from '../js/jogos/rastro.js'; import { vigia } from './etiquetas.mjs'; vigia(R);
const jogar = R.jogar;
R.jogar = function (e, pid, m) { const r = jogar.call(this, e, pid, m); for (const T of Object.values(e.times || {})) if (T.vir && !T.fim && m.rastro === undefined && m.vira === undefined) jogar.call(this, e, pid, { vira: 'larga' }); return r; };
