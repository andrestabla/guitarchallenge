// Altura de una sola nota por el método YIN. Devuelve { frec, claridad (0–1), rms }.
export function yin(buf, sr, o = {}) {
  const fmin = o.fmin ?? 70, fmax = o.fmax ?? 1100, umbral = o.umbral ?? 0.15;
  const W = buf.length >> 1;
  const tauMax = Math.min(W - 2, Math.ceil(sr / fmin)), tauMin = Math.max(2, Math.floor(sr / fmax));
  let e = 0;
  for (let i = 0; i < buf.length; i++) e += buf[i] * buf[i];
  const rms = Math.sqrt(e / buf.length);
  if (rms < (o.rmsMin ?? 0.002)) return { frec: null, claridad: 0, rms };
  const d = new Float32Array(tauMax + 2);
  d[0] = 1;
  let acum = 0;
  for (let tau = 1; tau <= tauMax + 1; tau++) {
    let s = 0;
    for (let j = 0; j < W; j++) { const x = buf[j] - buf[j + tau]; s += x * x; }
    acum += s;
    d[tau] = acum > 0 ? s * tau / acum : 1;
  }
  let tau = -1;
  for (let t = tauMin; t <= tauMax; t++) {
    if (d[t] < umbral) { while (t + 1 <= tauMax && d[t + 1] < d[t]) t++; tau = t; break; }
  }
  if (tau < 0) {
    let mejor = tauMin;
    for (let t = tauMin; t <= tauMax; t++) if (d[t] < d[mejor]) mejor = t;
    if (d[mejor] > 0.35) return { frec: null, claridad: 1 - d[mejor], rms };
    tau = mejor;
  }
  const a = d[tau - 1], b = d[tau], c = d[tau + 1], den = a - 2 * b + c;
  const corr = den !== 0 ? 0.5 * (a - c) / den : 0;
  return { frec: sr / (tau + corr), claridad: 1 - b, rms };
}
