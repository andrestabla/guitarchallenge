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
// Tarareo («mmm»): una frase con su curva de tono. f: tono en centésimas de semitono MIDI; g: fuerza de 0 a 100; paso: segundos
// entre valores. Sus armónicos pesan como en una boca casi cerrada, así el tono resbala de una nota a otra como al cantar.
export function tarareo(f, g, paso, sr, o = {}) {
  const gan = o.gan ?? 0.25, sube = (o.semis ?? 0) * 100, largo = Math.floor(f.length * paso * sr), y = new Float32Array(largo), rand = o.rand ?? azar(3);
  const boca = q => Math.exp(-(((q - 300) / 230) ** 2)) + 0.4 * Math.exp(-(((q - 850) / 300) ** 2)) + 0.07 * Math.exp(-(((q - 2300) / 500) ** 2));
  const ataque = 0.035 * sr, cola = Math.min(0.07 * sr, largo / 3), BLOQUE = 64, A = new Float32Array(13), B = new Float32Array(13);
  const en = (v, x) => { const i = Math.min(v.length - 1, Math.floor(x)), j = Math.min(v.length - 1, i + 1); return v[i] + (v[j] - v[i]) * (x - i); };
  const pesos = (q, a) => { let s = 0; for (let h = 1; h <= 12; h++) { a[h] = h * q < 0.45 * sr ? boca(h * q) / h ** 0.6 : 0; s += a[h] * a[h]; } s = Math.sqrt(s) || 1; for (let h = 1; h <= 12; h++) a[h] /= s; };
  let fase = rand() * 6.2832, soplo = 0;
  for (let n = 0; n < largo; n += BLOQUE) {
    const q0 = 440 * 2 ** ((en(f, n / sr / paso) + sube - 6900) / 1200), q1 = 440 * 2 ** ((en(f, (n + BLOQUE) / sr / paso) + sube - 6900) / 1200);
    const v0 = en(g, n / sr / paso) / 100, v1 = en(g, (n + BLOQUE) / sr / paso) / 100;
    pesos(q0, A); pesos(q1, B);
    for (let i = 0; i < BLOQUE && n + i < largo; i++) {
      const x = i / BLOQUE, k = n + i; let s = 0;
      fase += 6.283185307 * (q0 + (q1 - q0) * x) / sr;
      for (let h = 1; h <= 12; h++) { const a = A[h] + (B[h] - A[h]) * x; if (a > 0.002) s += a * Math.sin(h * fase); }
      soplo += 0.15 * ((rand() * 2 - 1) - soplo);
      y[k] = gan * (v0 + (v1 - v0) * x) ** 0.7 * (s + 0.05 * soplo) * Math.min(1, k / ataque, (largo - k) / cola);
    }
    fase %= 6.283185307;
  }
  return y;
}
// Canto con sílabas neutras («na»): la misma curva que tarareo(), con el color de una voz grabada.
// timbre: { sr, largo, granos: [Float32Array] }. Cada grano es lo que suena con un pulso de la garganta; todos son de la
// vocal menos el último, que es la «n». Se suma uno por ciclo del tono, así la nota y la duración cambian sin deformar la voz.
// o.silabas: índices de la curva donde empieza cada sílaba. Devuelve la frase con 0,45 s más de sala.
export function canto(f, g, paso, sr, timbre, o = {}) {
  const gan = o.gan ?? 0.25, sube = (o.semis ?? 0) * 100, rand = o.rand ?? azar(5), dur = f.length * paso, n = Math.floor(dur * sr), seca = new Float32Array(n + Math.ceil(0.03 * sr));
  const { granos, largo } = timbre, vocales = granos.length - 1, r = timbre.sr / sr, tam = Math.floor((largo - 2) / r);
  const en = (v, t) => { const x = t / paso, i = Math.min(v.length - 1, Math.floor(x)), j = Math.min(v.length - 1, i + 1); return v[i] + (v[j] - v[i]) * (x - i); };
  const silabas = (o.silabas ?? [0]).map(i => i * paso);
  // Cuánto hay de «n» en t: se cierra antes de la sílaba y abre a la vocal justo en ella, que es como se canta a tiempo
  const nasal = t => { let m = 0; for (const s of silabas) { const d = t - s + 0.08; if (d > -0.03 && d < 0.085) m = Math.max(m, d < 0 ? 1 + d / 0.03 : d < 0.05 ? 1 : 1 - (d - 0.05) / 0.035); } return m; };
  const pon = (grano, pos, a) => {
    const i0 = Math.ceil(pos), fr = (i0 - pos) * r;
    for (let k = 0; k < tam && i0 + k < seca.length; k++) { const x = fr + k * r, i = x | 0; seca[i0 + k] += a * (grano[i] + (grano[i + 1] - grano[i]) * (x - i)); }
  };
  let t = 0, color = rand() * vocales;
  while (t < dur) {
    const q = 440 * 2 ** ((en(f, t) + sube - 6900) / 1200), v = (en(g, t) / 100) ** 0.7 * Math.min(1, t / 0.03 + 0.05, (dur - t) / 0.06), na = nasal(t);
    const a = gan * v * (1 + 0.05 * (rand() - 0.5)) * Math.sqrt(220 / q), i = Math.floor(color), x = color - i;
    if (na < 1) { pon(granos[i % vocales], t * sr, a * (1 - na) * (1 - x)); pon(granos[(i + 1) % vocales], t * sr, a * (1 - na) * x); }
    if (na > 0) pon(granos[vocales], t * sr, a * na * 0.25);
    color = (color + 14 / q) % vocales;
    t += (1 + 0.006 * (rand() - 0.5)) / q;
  }
  // Aire: ruido muy suave que respira con la voz
  let b = 0, c = 0;
  for (let k = 0; k < n; k++) { const z = rand() * 2 - 1; b += 0.55 * (z - b); c += 0.18 * (b - c); seca[k] += (b - c) * gan * 0.02 * (en(g, k / sr) / 100); }
  // Sala pequeña: cuatro ecos realimentados y apagados, a bajo volumen
  const y = new Float32Array(n + Math.ceil(0.45 * sr)); y.set(seca.subarray(0, Math.min(seca.length, y.length)));
  for (const [d, k] of [[0.0297, 0.72], [0.0371, 0.69], [0.0411, 0.67], [0.0437, 0.65]]) {
    const D = Math.round(d * sr), cola = new Float32Array(D); let p = 0, lp = 0;
    for (let i = 0; i < y.length; i++) { const s = cola[p]; lp += 0.45 * (s - lp); cola[p] = (i < seca.length ? seca[i] : 0) + k * lp; p = (p + 1) % D; y[i] += 0.09 * s * Math.min(1, (y.length - i) / (0.1 * sr)); }
  }
  return y;
}
// Nota de piano: parciales un poco estirados, como en una cuerda rígida, dos cuerdas casi al unísono y el golpe del martillo.
// Los agudos se apagan antes, y cada parcial cae primero deprisa y luego despacio. Las notas se ligan con dur (el apagador).
export function piano(frec, sr, o = {}) {
  const gan = o.gan ?? 0.25, largo = Math.floor((o.dur ?? 3) * sr), y = new Float32Array(largo), rand = o.rand ?? azar(11);
  const B = 0.00035 * frec / 261.6, pesos = [];
  for (let h = 1; h <= 24; h++) { const q = h * frec * Math.sqrt(1 + B * h * h); if (q < Math.min(10000, 0.45 * sr)) pesos.push([q, (Math.abs(Math.sin(Math.PI * h / 8.2)) + 0.05) * Math.exp(-q / 1700) / h ** 0.35]); }
  const total = Math.sqrt(pesos.reduce((s, p) => s + p[1] ** 2, 0));
  for (const [q, p] of pesos) {
    const lento = 0.45 + q / 2600, rapido = 2.2 + q / 420, a = gan * p / total;
    for (const [des, parte] of [[-0.00022, 0.55], [0.00026, 0.45]]) {
      const w = 6.283185307 * q * (1 + des) / sr, c = 2 * Math.cos(w), f0 = rand() * 0.6; let s1 = Math.sin(f0 - w), s2 = Math.sin(f0 - 2 * w), e1 = 0.72, e2 = 0.28; const d1 = Math.exp(-rapido / sr), d2 = Math.exp(-lento / sr);
      for (let k = 0; k < largo; k++) { const s = c * s1 - s2; s2 = s1; s1 = s; y[k] += a * parte * s * (e1 + e2); e1 *= d1; e2 *= d2; }
    }
  }
  let b = 0, g = 0; const at = Math.floor(0.003 * sr), fin = Math.min(largo, Math.floor(0.04 * sr));
  for (let k = 0; k < fin; k++) { b += 0.12 * (rand() * 2 - 1 - b); g += 0.02 * (b - g); y[k] += (b - g) * gan * 0.35 * Math.exp(-k / (0.008 * sr)); }
  for (let k = 0; k < at && k < largo; k++) y[k] *= 0.5 - 0.5 * Math.cos(Math.PI * k / at);
  const apaga = Math.min(Math.floor(0.12 * sr), largo); for (let k = 0; k < apaga; k++) y[largo - 1 - k] *= k / apaga;
  return y;
}
// Lee el archivo de un timbre: granos de 16 bits en base 64
export function leerTimbre(j) {
  const bytes = Uint8Array.from(atob(j.datos), c => c.charCodeAt(0)), x = new Int16Array(bytes.buffer), granos = [];
  for (let i = 0; i + j.largo <= x.length; i += j.largo) granos.push(Float32Array.from(x.subarray(i, i + j.largo), v => v / 32768));
  return { sr: j.sr, largo: j.largo, granos };
}
// Cuerda apagada: un golpe sordo sin nota clara
export function cuerdaApagada(sr, o = {}) {
  const rand = o.rand ?? Math.random, gan = o.gan ?? 0.25, largo = Math.floor(sr * 0.12), y = new Float32Array(largo);
  let lp = 0;
  for (let i = 0; i < largo; i++) { lp += 0.12 * ((rand() * 2 - 1) - lp); y[i] = gan * 2.2 * lp * Math.exp(-i / (0.02 * sr)); }
  return y;
}
// Una sacudida de maraca: ruido entre 1 y 6 kHz que sube en 12 ms (las semillas llegan a la pared) y cae enseguida, con una cola corta
export function maraca(sr, o = {}) {
  const rand = o.rand ?? Math.random, gan = o.gan ?? 0.25, largo = Math.floor(sr * 0.2), y = new Float32Array(largo);
  const a = 1 - Math.exp(-2 * Math.PI * 5500 / sr), b = 1 - Math.exp(-2 * Math.PI * 1200 / sr), sube = 0.012 * sr;
  let l1 = 0, l2 = 0, grave = 0, pico = 0;
  for (let i = 0; i < largo; i++) {
    l1 += a * ((rand() * 2 - 1) - l1); l2 += a * (l1 - l2); grave += b * (l2 - grave);
    const d = (i - sube) / sr, env = d < 0 ? (i / sube) ** 2 : 0.85 * Math.exp(-d / 0.017) + 0.15 * Math.exp(-d / 0.06);
    y[i] = (l2 - grave) * env; pico = Math.max(pico, Math.abs(y[i]));
  }
  for (let i = 0; i < largo; i++) y[i] *= gan / (pico || 1);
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
