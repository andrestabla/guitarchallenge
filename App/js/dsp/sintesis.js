// Cuerda pulsada sintética, con afinación exacta. Sirve para los sonidos de referencia,
// para la demostración, el modo de prueba de QA y las pruebas automáticas del motor.
export function azar(semilla) {
  let a = semilla >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function cuerdaPulsada(frec, sr, o = {}) {
  const dur = o.dur ?? 2.6, rand = o.rand ?? Math.random, gan = o.gan ?? 0.25;
  const largo = Math.floor(sr * dur), y = new Float32Array(largo);
  const H = Math.min(36, Math.floor(0.42 * sr / frec));
  for (let h = 1; h <= H; h++) {
    const amp = gan * (1 / h) * (0.6 + 0.4 * rand()) * (0.25 + Math.abs(Math.sin(Math.PI * h * 0.19)));
    const tau = (frec < 200 ? 1.5 : 1.1) / (1 + 0.35 * (h - 1));
    const w = 2 * Math.PI * h * frec / sr, fase = rand() * 6.2832, caida = Math.exp(-1 / (tau * sr));
    let env = amp;
    for (let i = 0; i < largo && env > 2e-6; i++) { y[i] += env * Math.sin(w * i + fase); env *= caida; }
  }
  const ruido = Math.floor(sr * 0.012);
  for (let i = 0; i < ruido; i++) y[i] += gan * 0.3 * (rand() * 2 - 1) * (1 - i / ruido);
  const sube = Math.floor(sr * 0.002), baja = Math.floor(sr * 0.25);
  for (let i = 0; i < sube; i++) y[i] *= i / sube;
  for (let i = 0; i < baja; i++) y[largo - 1 - i] *= i / baja;
  return y;
}
// Cuerda apagada: un golpe sordo sin nota clara
export function cuerdaApagada(sr, o = {}) {
  const rand = o.rand ?? Math.random, gan = o.gan ?? 0.25, largo = Math.floor(sr * 0.12), y = new Float32Array(largo);
  let lp = 0;
  for (let i = 0; i < largo; i++) { lp += 0.12 * ((rand() * 2 - 1) - lp); y[i] = gan * 2.2 * lp * Math.exp(-i / (0.02 * sr)); }
  return y;
}
// Clic de metrónomo: tono corto y agudo
export function clic(sr, frec = 7500, gan = 0.3) {
  const largo = Math.floor(sr * 0.025), y = new Float32Array(largo);
  for (let i = 0; i < largo; i++) y[i] = gan * Math.sin(2 * Math.PI * frec * i / sr) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / (largo - 1)));
  return y;
}

// Cuerda con altura variable: curva(t) devuelve semitonos sobre frec en el segundo t.
// Sirve para bends, vibrato, slides y ligados de la demostración y de las pruebas.
export function cuerdaCurva(frec, curva, sr, o = {}) {
  const dur = o.dur ?? 2, rand = o.rand ?? Math.random, gan = o.gan ?? 0.25, largo = Math.floor(sr * dur), y = new Float32Array(largo);
  const paso = 64, H = Math.min(18, Math.floor(0.4 * sr / (frec * 1.5)));
  const factor = new Float32Array(Math.ceil(largo / paso) + 1);
  for (let j = 0; j < factor.length; j++) factor[j] = Math.pow(2, curva(j * paso / sr) / 12);
  for (let h = 1; h <= H; h++) {
    const amp = gan * (1 / h) * (0.6 + 0.4 * rand()) * (0.25 + Math.abs(Math.sin(Math.PI * h * 0.19)));
    const caida = Math.exp(-1 / (((frec < 200 ? 1.5 : 1.1) / (1 + 0.35 * (h - 1))) * sr * (o.sostener ?? 1)));
    let fase = rand() * 6.2832, env = amp;
    const w0 = 2 * Math.PI * h * frec / sr;
    for (let i = 0; i < largo && env > 2e-6; i++) { fase += w0 * factor[i / paso | 0]; y[i] += env * Math.sin(fase); env *= caida; }
  }
  const ruido = Math.floor(sr * 0.012);
  for (let i = 0; i < ruido; i++) y[i] += gan * 0.3 * (rand() * 2 - 1) * (1 - i / ruido);
  // Golpes de ligado: una nota nueva sin púa, solo un pequeño impulso
  for (const t of o.golpes || []) { const i0 = Math.floor(t * sr); for (let i = 0; i < sr * 0.004 && i0 + i < largo; i++) y[i0 + i] += gan * 0.08 * (rand() * 2 - 1); }
  const sube = Math.floor(sr * 0.002), baja = Math.floor(sr * 0.2);
  for (let i = 0; i < sube; i++) y[i] *= i / sube;
  for (let i = 0; i < baja; i++) y[largo - 1 - i] *= i / baja;
  return y;
}
// Nota apagada con la palma: ataque normal y caída muy rápida
export function cuerdaPalma(frec, sr, o = {}) {
  const y = cuerdaPulsada(frec, sr, { ...o, dur: 0.4 });
  for (let i = 0; i < y.length; i++) y[i] *= Math.exp(-i / (0.06 * sr));
  return y;
}
// Armónico natural: casi una sinusoide pura, larga
export function armonico(frec, sr, o = {}) {
  const dur = o.dur ?? 2.5, rand = o.rand ?? Math.random, gan = o.gan ?? 0.2, largo = Math.floor(sr * dur), y = new Float32Array(largo);
  [[1, 1], [2, 0.12], [3, 0.05]].forEach(([h, a]) => {
    const w = 2 * Math.PI * h * frec / sr, f0 = rand() * 6.28, caida = Math.exp(-1 / (1.4 * sr));
    let env = gan * a;
    for (let i = 0; i < largo; i++) { y[i] += env * Math.sin(w * i + f0); env *= caida; }
  });
  const sube = Math.floor(sr * 0.004);
  for (let i = 0; i < sube; i++) y[i] *= i / sube;
  return y;
}
