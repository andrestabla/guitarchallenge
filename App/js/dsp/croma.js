// Croma: cuánta energía hay en cada una de las 12 notas, sin importar la octava.
export function croma(mag, sr, n, o = {}) {
  const fmin = o.fmin ?? 75, fmax = o.fmax ?? 1050, c = new Float32Array(12);
  const k0 = Math.ceil(fmin * n / sr), k1 = Math.min(mag.length - 1, Math.floor(fmax * n / sr));
  for (let k = k0; k <= k1; k++) {
    const m = 69 + 12 * Math.log2(k * sr / n / 440), r = Math.round(m), desv = m - r;
    c[((r % 12) + 12) % 12] += mag[k] * mag[k] * Math.exp(-desv * desv / 0.045);
  }
  return c;
}
export function normalizar(c) {
  const o = new Float32Array(12); let s = 0;
  for (let i = 0; i < 12; i++) { o[i] = Math.sqrt(c[i]); s += o[i] * o[i]; }
  s = Math.sqrt(s) || 1;
  for (let i = 0; i < 12; i++) o[i] /= s;
  return o;
}
// candidatos: { Em: [4, 7, 11], Am: [9, 0, 4] } → lista ordenada de { acorde, parecido }
export function compararAcordes(cromaCruda, candidatos) {
  const c = normalizar(cromaCruda);
  return Object.entries(candidatos)
    .map(([acorde, clases]) => ({ acorde, parecido: clases.reduce((s, pc) => s + c[pc], 0) / Math.sqrt(clases.length) }))
    .sort((a, b) => b.parecido - a.parecido);
}
