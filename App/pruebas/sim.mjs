// Guitarra sintetizada para las pruebas: convierte una lista de eventos en sonido.
import { cuerdaPulsada, cuerdaApagada, clic, azar, cuerdaCurva, cuerdaPalma, armonico } from '../js/dsp/sintesis.js';
import { midiAFrec, notasDeAcorde } from '../js/dsp/notas.js';

// eventos: { t, cuerda, midi, cents?, gan?, apagada? } o { t, clic: true }
export function tocar(eventos, sr, dur, o = {}) {
  const y = new Float32Array(Math.ceil(dur * sr)), rand = azar(o.semilla ?? 7);
  const ev = [...eventos].sort((a, b) => a.t - b.t);
  ev.forEach((e, idx) => {
    const ini = Math.round(e.t * sr);
    let buf;
    if (e.clic) buf = clic(sr, e.frec ?? 7500, e.gan ?? 0.3);
    else if (e.apagada) buf = cuerdaApagada(sr, { rand, gan: e.gan });
    else {
      const f = midiAFrec(e.midi) * Math.pow(2, (e.cents ?? 0) / 1200), g = e.gan ?? 0.25;
      if (e.curva) buf = cuerdaCurva(f, e.curva, sr, { rand, gan: g, dur: e.dur, golpes: e.golpes });
      else if (e.palma) buf = cuerdaPalma(f, sr, { rand, gan: g });
      else if (e.armonico) buf = armonico(f, sr, { rand, gan: g });
      else buf = cuerdaPulsada(f, sr, { rand, gan: g });
    }
    let fin = ini + buf.length, cortada = false;
    if (e.cuerda != null) {                       // una cuerda vuelve a sonar: la nota anterior se corta
      const sig = ev.find((q, j) => j > idx && q.cuerda === e.cuerda);
      if (sig && Math.round(sig.t * sr) < fin) { fin = Math.round(sig.t * sr); cortada = true; }
    }
    const desv = Math.floor(sr * 0.004);
    for (let i = ini; i < fin && i < y.length; i++) y[i] += buf[i - ini] * (cortada && fin - i < desv ? (fin - i) / desv : 1);
  });
  const ruido = o.ruido ?? 0.002;
  for (let i = 0; i < y.length; i++) y[i] += ruido * (rand() * 2 - 1);
  if (o.pasaAltos) {                              // imita un micrófono de celular, que casi no capta los graves
    const w = 2 * Math.PI * o.pasaAltos / sr, c = Math.cos(w), a = Math.sin(w) / 1.414, a0 = 1 + a;
    const b0 = (1 + c) / 2 / a0, b1 = -(1 + c) / a0, a1 = -2 * c / a0, a2 = (1 - a) / a0;
    for (let paso = 0; paso < 2; paso++) {
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < y.length; i++) { const x = y[i], v = b0 * x + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = v; y[i] = v; }
    }
  }
  return y;
}
export function rasgueo(t, acorde, o = {}) {
  let notas = notasDeAcorde(acorde).map((midi, cuerda) => (midi == null ? null : { cuerda, midi })).filter(Boolean);
  if (o.arriba) notas = notas.slice(-4).reverse();
  return notas.map((n, k) => ({ t: t + k * 0.012, cuerda: n.cuerda, midi: n.midi, gan: o.gan ?? 0.2 }));
}
export function alimentar(motor, y, inicio = 0, trozo = 1024) {
  for (let i = 0; i < y.length; i += trozo) motor.empujar(y.subarray(i, Math.min(y.length, i + trozo)), inicio + i);
}
