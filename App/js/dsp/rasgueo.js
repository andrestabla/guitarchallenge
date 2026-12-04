// ¿Qué notas sonaron en un rasgueo? Separa las notas que entraron con un ataque y revisa un acorde cuerda por cuerda.
// Método: el espectro nuevo (después del golpe menos antes) se pasa a una escala de cuartos de semitono y se explica
// como suma de «plantillas» de nota (una fundamental con sus armónicos), con mínimos cuadrados no negativos.
// Cada nota recibe una «activación»: cuánto de ella hay en lo que sonó. Una cuerda al aire y su octava son plantillas
// distintas, así que se puede saber si la 4.ª de Em (Mi3) sonó aunque suenen también la 6.ª (Mi2) y la 1.ª (Mi4).
import { midiAFrec, notasDeAcorde } from './notas.js';

const DESDE = 38, HASTA = 88;                 // Re2 … Mi6: lo que da una guitarra en los primeros trastes
const FMIN = 70, FMAX = 4500, POR_SEMI = 4;   // cuartos de semitono
const NB = Math.ceil(12 * POR_SEMI * Math.log2(FMAX / FMIN));
const binDe = f => 12 * POR_SEMI * Math.log2(f / FMIN);

// Plantillas: armónicos con amplitud 1/h (algo menos en los agudos), cada uno repartido en los cuartos de semitono vecinos
let PLANTILLAS = null;
function plantillas() {
  if (PLANTILLAS) return PLANTILLAS;
  PLANTILLAS = [];
  for (let m = DESDE; m <= HASTA; m++) {
    const w = new Float32Array(NB), f0 = midiAFrec(m);
    for (let h = 1; h <= 20 && h * f0 < FMAX; h++) {
      const b = binDe(h * f0 * Math.sqrt(1 + 3e-5 * h * h)), amp = 1 / Math.pow(h, 0.9);
      for (let k = Math.floor(b) - 2; k <= Math.ceil(b) + 2; k++) if (k >= 0 && k < NB) w[k] += amp * Math.exp(-((k - b) ** 2) / (2 * 0.6 * 0.6));
    }
    let s = 0; for (let k = 0; k < NB; k++) s += w[k] * w[k];
    s = Math.sqrt(s); for (let k = 0; k < NB; k++) w[k] /= s;
    PLANTILLAS.push(w);
  }
  return PLANTILLAS;
}

// Espectro (magnitudes de fft.js, n puntos) → escala de cuartos de semitono: el máximo de cada franja
export function aCuartos(mag, sr, n) {
  const v = new Float32Array(NB), hz = sr / n;
  for (let k = Math.ceil(FMIN / hz); k < Math.min(mag.length, FMAX / hz); k++) {
    const b = Math.round(binDe(k * hz));
    if (b >= 0 && b < NB && mag[k] > v[b]) v[b] = mag[k];
  }
  return v;
}

// Mínimos cuadrados no negativos por actualizaciones multiplicativas. Devuelve { midi → activación }
export function activaciones(v, iter = 300) {
  const W = plantillas(), M = W.length, a = new Float32Array(M).fill(0), wv = new Float32Array(M);
  let e = 0; for (let k = 0; k < NB; k++) e += v[k] * v[k];
  if (e === 0) return { notas: {}, energia: 0 };
  for (let j = 0; j < M; j++) { let s = 0; const w = W[j]; for (let k = 0; k < NB; k++) s += w[k] * v[k]; wv[j] = s; a[j] = Math.max(1e-9, s); }
  // G = WᵀW, fija
  const G = Array.from({ length: M }, (_, i) => { const r = new Float32Array(M); for (let j = 0; j < M; j++) { let s = 0; for (let k = 0; k < NB; k++) s += W[i][k] * W[j][k]; r[j] = s; } return r; });
  for (let it = 0; it < iter; it++) {
    for (let i = 0; i < M; i++) { let s = 1e-12; const g = G[i]; for (let j = 0; j < M; j++) s += g[j] * a[j]; a[i] *= wv[i] / s; }
  }
  const notas = {};
  for (let j = 0; j < M; j++) notas[DESDE + j] = a[j];
  return { notas, energia: Math.sqrt(e) };
}

// Una cuerda se puede comprobar sola si su nota no coincide con un armónico de otra nota más grave del acorde
// (octava, octava y quinta, dos octavas…). Si coincide, su ausencia no se distingue de forma fiable: la cuerda
// grave ya pone energía justo ahí. Así, en Em se comprueban la 6.ª, la 5.ª y la 3.ª; la 4.ª, la 2.ª y la 1.ª no.
const ARMONICOS = [12, 19, 24, 28, 31];
export function cuerdasComprobables(acorde) {
  const t = notasDeAcorde(acorde);
  return t.map((m, c) => m != null && !t.some((n, d) => d !== c && n != null && n < m && ARMONICOS.includes(m - n)));
}

// Revisa un acorde rasgueado. notas: activaciones; acorde: nombre de ACORDES.
// Devuelve { limpio, cuerdas: [{ cuerda (0 = 6.ª), midi, estado: 'ok' | 'apagada' | 'otra' | 'sobra', sono? }] }
// - 'apagada': una cuerda comprobable que debía sonar y casi no está.
// - 'otra': suena la nota de un traste vecino a la de esa cuerda (el dedo está en otro traste o pisa mal).
// - 'sobra': una cuerda con X que sonó.
// Las cuerdas no comprobables quedan 'ok' mientras no suene una nota ajena cerca de la suya.
export function revisarRasgueo(notas, acorde, o = {}) {
  const esperadas = notasDeAcorde(acorde), act = m => notas[m] ?? 0, comprobable = cuerdasComprobables(acorde);
  const suenan = esperadas.map((m, c) => (m == null ? null : { cuerda: c, midi: m })).filter(Boolean);
  const mediana = v => { const x = [...v].sort((a, b) => a - b); return x[Math.floor(x.length / 2)] || 1e-9; };
  // Referencia: la mediana de las cuerdas comprobables. Si faltan casi todas (Em sin la 6.ª, la 5.ª y la 4.ª), la mediana
  // se hunde y nada parecería apagado; por eso no baja de 0,3 de la nota más fuerte del acorde. Con guitarra sintetizada,
  // una cuerda que suena nunca queda por debajo de 0,1 de ese máximo y, con tres apagadas, ninguna pasa de 0,09.
  const ref = Math.max(mediana(suenan.filter(s => comprobable[s.cuerda]).map(s => act(s.midi))), 0.3 * Math.max(0, ...suenan.map(s => act(s.midi))));
  const falta = o.falta ?? 0.2, sobra = o.sobra ?? 0.3;   // probados con guitarra sintetizada; pendientes de tomas reales
  const cuerdas = suenan.map(s => ({ ...s, estado: 'ok' }));
  // Notas ajenas fuertes, a uno o dos semitonos de una cuerda: esa cuerda suena en otro traste
  // (no cuentan las que caen en un armónico de una nota del acorde: con un micrófono sin graves, el armónico de una
  // cuerda grave se parece a una nota aguda que no está; ej. el 3.er armónico de Si2 es Fa♯4)
  const armonico = m => esperadas.some(n => n != null && ARMONICOS.includes(m - n));
  const ajenas = Object.keys(notas).map(Number).filter(m => !esperadas.includes(m) && !armonico(m) && act(m) >= sobra * ref).sort((a, b) => act(b) - act(a));
  for (const m of ajenas) {
    // la nota ajena tiene que superar a la de la cuerda: si la cuerda suena bien, lo de al lado es solo derrame
    const c = cuerdas.filter(x => x.estado === 'ok' && Math.abs(x.midi - m) <= 2 && act(m) > (o.supera ?? 1) * act(x.midi) / suenan.filter(s => s.midi === x.midi).length)
      .sort((a, b) => Math.abs(a.midi - m) - Math.abs(b.midi - m))[0];
    if (c) { c.estado = 'otra'; c.sono = m; }
  }
  for (const c of cuerdas) if (c.estado === 'ok' && comprobable[c.cuerda] && act(c.midi) < falta * ref) c.estado = 'apagada';
  // Cuerdas con X: su nota al aire no debería sonar, salvo que el acorde ya la tenga
  esperadas.forEach((m, c) => {
    if (m != null) return;
    const aire = [40, 45, 50, 55, 59, 64][c];
    if (!esperadas.includes(aire) && act(aire) >= sobra * ref) cuerdas.push({ cuerda: c, midi: aire, estado: 'sobra' });
  });
  cuerdas.sort((a, b) => a.cuerda - b.cuerda);
  return { limpio: cuerdas.every(c => c.estado === 'ok'), cuerdas, ref };
}
