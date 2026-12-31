// Piezas compartidas por los comprobadores.
import { notaNueva } from '../dsp/nota-nueva.js';
import { aCuartos, activaciones } from '../dsp/rasgueo.js';
import { espectro } from '../dsp/fft.js';
import { N_FFT } from '../motor/nucleo.js';

// Púas: 1 al aprobar; 2 y 3 según el margen sobre el umbral (0 = justo, 1 = perfecto)
export function puasDe(aprobado, margen) {
  if (!aprobado) return 0;
  return margen >= 0.8 ? 3 : margen >= 0.4 ? 2 : 1;
}
export const margenSobre = (valor, umbral) => (umbral >= 1 ? (valor >= 1 ? 1 : 0) : Math.max(0, Math.min(1, (valor - umbral) / (1 - umbral))));

// ¿Cuánto sonido nuevo quedó sonando después de un ataque? Un golpe deja cuerdas sonando: entre 30 y 60 ms después hay
// armónicos que antes no estaban. Un roce (el dedo que se apoya antes de pulsar, la mano que cae, un toque en la caja)
// hace ruido y se va: no deja casi nada. Con guitarra sintetizada, un golpe da de 5 a 100 y un roce, menos de 1,4.
// Se puede llamar desde 65 ms después del ataque (TRAS_ATAQUE).
const N_CORTO = 1024;
export const TRAS_ATAQUE = 0.065;
export const ROCE = 2.5;
export function sonidoNuevo(motor, cuadro) {
  const sr = motor.sr, hz = sr / N_CORTO, G = 2000 * motor.ataques.escala;
  const en = fin => espectro(motor.ventana(Math.round(fin), N_CORTO), N_CORTO);
  const antes = en(cuadro - 0.005 * sr), a = en(cuadro + 0.04 * sr + N_CORTO / 2), b = en(cuadro + 0.05 * sr + N_CORTO / 2);
  let s = 0;
  for (let k = Math.max(2, Math.round(80 / hz)); k <= Math.round(5000 / hz); k++) {
    const ref = Math.max(antes[k - 1], antes[k], antes[k + 1]), queda = Math.min(a[k], b[k]);
    if (queda > ref) s += Math.log10((1 + G * queda) / (1 + G * ref));
  }
  return s;
}
// Un roce seguido de cerca por otro ataque es la mano que se prepara para pulsar, no un intento de tocar la nota
export const esPreparacion = (motor, cuadro, siguiente) => !!siguiente && siguiente - cuadro < 0.4 * motor.sr && sonidoNuevo(motor, cuadro) < ROCE;

// ¿Qué nota entró con este ataque? Compara el espectro de antes y de después.
// siguiente: cuadro del ataque siguiente, si ya se conoce (acorta la ventana)
// La energía mínima baja con la escala del motor: un micrófono que capta poco no vuelve «apagada» una nota que suena.
export function oirNota(motor, cuadro, siguiente, o = {}) {
  const sr = motor.sr, iniPost = cuadro + 0.03 * sr;
  let finPost = iniPost + (o.largo ?? 0.3) * sr;
  if (siguiente && siguiente - 0.01 * sr < finPost) finPost = siguiente - 0.01 * sr;
  if (finPost - iniPost < (o.minimo ?? 0.07) * sr) return { rapido: true };
  const antes = motor.espectro(cuadro - 0.02 * sr, 0.3 * sr), despues = motor.espectro(finPost, finPost - iniPost);
  const r = notaNueva(antes, despues, sr, N_FFT, { desde: 38, hasta: 90 });
  r.limpia = r.midi != null && r.energia >= (o.energiaMin ?? 0.004) / motor.ataques.escala && r.pureza >= (o.purezaMin ?? 0.45);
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

// Latencia de un reto con tiempo. Si es un número se usa ya. Si es una función, se pregunta un cuarto de segundo antes del
// primer tiempo, cuando la cuenta atrás ya sonó y se pudo medir con el clic (dsp/retraso.js).
export const ANTES_DE_EMPEZAR = 0.25;
export function conLatencia(motor, latencia, cuadro0, fn) {
  if (typeof latencia !== 'function') return fn(latencia ?? 0);
  motor.en(cuadro0 - ANTES_DE_EMPEZAR * motor.sr, () => fn(latencia()));
}
