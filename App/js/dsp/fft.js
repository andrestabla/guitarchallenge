// Espectro de magnitud con ventana de Hann. n debe ser potencia de 2; x puede ser más corto (se rellena con ceros).
const planes = new Map();
function plan(n) {
  let p = planes.get(n);
  if (p) return p;
  const bits = Math.round(Math.log2(n));
  if (1 << bits !== n) throw new Error('n debe ser potencia de 2');
  const inv = new Uint32Array(n);
  for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b); inv[i] = r; }
  const cos = new Float64Array(n / 2), sin = new Float64Array(n / 2);
  for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = Math.sin(2 * Math.PI * i / n); }
  p = { inv, cos, sin, re: new Float64Array(n), im: new Float64Array(n) };
  planes.set(n, p);
  return p;
}
export function espectro(x, n) {
  const { inv, cos, sin, re, im } = plan(n), L = Math.min(x.length, n);
  re.fill(0); im.fill(0);
  for (let i = 0; i < L; i++) re[inv[i]] = x[i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / (L - 1)));
  for (let tam = 2; tam <= n; tam <<= 1) {
    const mitad = tam >> 1, paso = n / tam;
    for (let i = 0; i < n; i += tam) {
      for (let j = 0, k = 0; j < mitad; j++, k += paso) {
        const a = i + j, b = a + mitad;
        const tr = re[b] * cos[k] + im[b] * sin[k], ti = im[b] * cos[k] - re[b] * sin[k];
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
      }
    }
  }
  const mag = new Float32Array(n / 2);
  for (let k = 0; k < n / 2; k++) mag[k] = Math.hypot(re[k], im[k]) * 2 / L;
  return mag;
}
