// Piezas compartidas por los comprobadores.
import { notaNueva } from '../dsp/nota-nueva.js';
import { aCuartos, activaciones } from '../dsp/rasgueo.js';
import { N_FFT } from '../motor/nucleo.js';

// Púas: 1 al aprobar; 2 y 3 según el margen sobre el umbral (0 = justo, 1 = perfecto)
export function puasDe(aprobado, margen) {
  if (!aprobado) return 0;
  return margen >= 0.8 ? 3 : margen >= 0.4 ? 2 : 1;
}
export const margenSobre = (valor, umbral) => (umbral >= 1 ? (valor >= 1 ? 1 : 0) : Math.max(0, Math.min(1, (valor - umbral) / (1 - umbral))));

// ¿Qué nota entró con este ataque? Compara el espectro de antes y de después.
// siguiente: cuadro del ataque siguiente, si ya se conoce (acorta la ventana)
export function oirNota(motor, cuadro, siguiente, o = {}) {
  const sr = motor.sr, iniPost = cuadro + 0.03 * sr;
  let finPost = iniPost + (o.largo ?? 0.3) * sr;
  if (siguiente && siguiente - 0.01 * sr < finPost) finPost = siguiente - 0.01 * sr;
  if (finPost - iniPost < (o.minimo ?? 0.07) * sr) return { rapido: true };
  const antes = motor.espectro(cuadro - 0.02 * sr, 0.3 * sr), despues = motor.espectro(finPost, finPost - iniPost);
  const r = notaNueva(antes, despues, sr, N_FFT, { desde: 38, hasta: 90 });
  r.limpia = r.midi != null && r.energia >= (o.energiaMin ?? 0.004) && r.pureza >= (o.purezaMin ?? 0.45);
  return r;
}
// ¿Qué notas entraron con este rasgueo? Activación de cada nota (ver dsp/rasgueo.js) y energía nueva.
export function oirRasgueo(motor, cuadro, siguiente, o = {}) {
  const sr = motor.sr, ini = cuadro + 0.05 * sr;
  let fin = ini + (o.largo ?? 0.35) * sr;
  if (siguiente && siguiente - 0.01 * sr < fin) fin = siguiente - 0.01 * sr;
  if (fin - ini < 0.15 * sr) return { rapido: true };
  const antes = motor.espectro(cuadro - 0.02 * sr, 0.3 * sr), despues = motor.espectro(fin, fin - ini);
  const d = new Float32Array(despues.length);
  for (let k = 0; k < d.length; k++) d[k] = Math.max(0, despues[k] - antes[k]);
  return activaciones(aCuartos(d, sr, N_FFT));
}
// Mismo tono o misma nota una octava arriba o abajo
export const mismaNota = (a, b) => a != null && b != null && (a === b || Math.abs(a - b) === 12);

// Lista de ataques recientes, para saber cuándo empieza el siguiente
export class Ataques {
  constructor() { this.lista = []; }
  sumar(c) { this.lista.push(c); if (this.lista.length > 64) this.lista.shift(); }
  despues(c) { return this.lista.find(q => q > c); }
}
