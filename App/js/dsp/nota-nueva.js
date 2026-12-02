// ¿Qué nota acaba de entrar? Compara el espectro de antes y de después del ataque,
// para oír la cuerda recién pulsada aunque las anteriores sigan sonando.
import { midiAFrec } from './notas.js';
export function notaNueva(antes, despues, sr, n, o = {}) {
  const D = new Float32Array(despues.length);
  for (let k = 0; k < D.length; k++) { const v = despues[k] - antes[k]; if (v > 0) D[k] = v; }
  const pico = f => {
    const kc = f * n / sr, w = Math.max(1.2, kc * 0.0204);          // ±35 cents o ±1,2 casillas
    let m = 0;
    for (let k = Math.max(1, Math.floor(kc - w)); k <= Math.min(D.length - 1, Math.ceil(kc + w)); k++) if (D[k] > m) m = D[k];
    return m;
  };
  let mejor = { midi: null, puntaje: 0 }, segundo = 0;
  for (let m = o.desde ?? 38; m <= (o.hasta ?? 79); m++) {
    const f0 = midiAFrec(m);
    let s = 0, castigo = 0;
    for (let h = 1; h <= 8 && h * f0 < 4000; h++) {
      const w = Math.pow(0.85, h - 1);
      s += w * pico(h * f0);
      if (h <= 4) castigo += w * pico((h - 0.5) * f0);              // energía entre armónicos = la nota real está una octava abajo
    }
    const puntaje = s - 0.5 * castigo;
    if (puntaje > mejor.puntaje) { segundo = mejor.puntaje; mejor = { midi: m, puntaje }; }
    else if (puntaje > segundo) segundo = puntaje;
  }
  // Pureza: qué parte de la energía nueva cae en los armónicos de la nota elegida
  let total = 0, armonica = 0;
  const kMin = Math.ceil(60 * n / sr), kMax = Math.min(D.length - 1, Math.floor(4000 * n / sr));
  for (let k = kMin; k <= kMax; k++) total += D[k] * D[k];
  if (mejor.midi != null) {
    const f0 = midiAFrec(mejor.midi), usados = new Uint8Array(D.length);
    for (let h = 1; h * f0 < 4000 && h <= 16; h++) {
      const kc = Math.round(h * f0 * n / sr), w = Math.max(3, Math.round(kc * 0.02));
      for (let k = Math.max(kMin, kc - w); k <= Math.min(kMax, kc + w); k++) if (!usados[k]) { usados[k] = 1; armonica += D[k] * D[k]; }
    }
  }
  return { midi: mejor.midi, puntaje: mejor.puntaje, segundo, energia: Math.sqrt(total), pureza: total > 0 ? armonica / total : 0 };
}
