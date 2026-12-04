// Elige la vista de reto según el comprobador. Cada vista devuelve una función para desmontarse.
import { montarQuiz } from './quiz.js';
import { montarNota, montarAcorde, montarTecnica } from './altura.js';
import { montarCancion, montarMelodia, montarCreacion } from './tiempo.js';
import { montarUbicar } from './ubicar.js';
import { montarSenalar } from './senalar.js';

const VISTAS = { saber: montarQuiz, oido: montarQuiz, nota: montarNota, acorde: montarAcorde, tecnica: montarTecnica, pulso: montarCancion, cancion: montarCancion, melodia: montarMelodia, creacion: montarCreacion, ubicar: montarUbicar, senalar: montarSenalar };
// Hace falta una fuente de sonido salvo en los cuestionarios que se responden solo eligiendo o señalando
export const necesitaSonido = cfg => !['saber', 'oido', 'senalar'].includes(cfg.comprobador) || (cfg.preguntas ?? cfg.items ?? []).some(q => q.toca);
export function montarReto(caja, o) {
  const v = VISTAS[o.cfg.comprobador];
  if (!v) { caja.textContent = `Comprobador desconocido: ${o.cfg.comprobador}`; return () => {}; }
  return v(caja, o);
}
export const NOMBRE_COMPROBADOR = { saber: 'Preguntas', oido: 'Oído', nota: 'Notas afinadas', acorde: 'Acorde limpio', pulso: 'Ritmo', cancion: 'Canción a tiempo', melodia: 'Melodía', tecnica: 'Técnica', creacion: 'Creación', ubicar: 'Toca la parte', senalar: 'Toca en la foto' };
