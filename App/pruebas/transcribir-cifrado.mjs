// Borrador de un cifrado comercial a partir de un audio que el usuario tiene legalmente (compra, CD, su propia grabación).
// NUNCA con audio descargado de YouTube ni de otro servicio de streaming: sus términos lo prohíben.
// Lo usa la skill transcribir-cifrados-gc. El resultado es un BORRADOR: se revisa escuchando antes de publicar.
//
// Qué hace, con las piezas del motor de la app (js/dsp/fft.js y croma.js):
//   1. Decodifica el audio con ffmpeg a mono de 22 050 Hz, en memoria (no deja archivos intermedios).
//   2. Pulso: curva de ataques (flujo espectral), tempo por autocorrelación y seguimiento de pulsos por programación
//      dinámica (Ellis, 2007). Si se da --bpm, el tempo se busca solo cerca de ese valor.
//   3. Acordes: croma por pulso (más la croma del bajo para la raíz), comparada con plantillas de tríadas mayores, menores
//      y de séptima; Viterbi con castigo por cambiar, para que no salte en cada pulso.
//   4. Compases: agrupa los pulsos de a `compas` y elige el primer tiempo donde caen los cambios de acorde.
//   5. Tono (perfiles de Krumhansl), cejilla que deja más acordes abiertos, líneas de 4 compases con su minuto y su
//      volumen, y letras para las líneas que se repiten (A, B…), para partir la canción en secciones.
//
// Uso: node pruebas/transcribir-cifrado.mjs <audio> [--bpm 76] [--compas 4] [--desde 0] [--hasta 400] [--json salida.json]
// Exporta transcribir(muestras, sr, opciones) para las pruebas (pruebas/probar-transcripcion.mjs).
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { espectro } from '../js/dsp/fft.js';
import { croma } from '../js/dsp/croma.js';
import { leerAcorde, transponer } from '../js/dsp/voicings.js';

const NOTAS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const TIPOS = [
  { suf: '', int: [[0, 1], [4, 1], [7, 0.8]], castigo: 0 },
  { suf: 'm', int: [[0, 1], [3, 1], [7, 0.8]], castigo: 0 },
  { suf: '7', int: [[0, 1], [4, 1], [7, 0.8], [10, 0.7]], castigo: 0.04 }
];
const ABIERTOS = new Set(['C', 'D', 'E', 'G', 'A', 'Am', 'Em', 'Dm', 'E7', 'A7', 'D7', 'G7', 'C7', 'B7']);

// ---------- Plantillas de acordes ----------
const PLANTILLAS = [];
for (let r = 0; r < 12; r++) for (const t of TIPOS) {
  const v = new Float32Array(12);
  for (const [i, w] of t.int) v[(r + i) % 12] = w;
  const n = Math.hypot(...v);
  for (let i = 0; i < 12; i++) v[i] /= n;
  PLANTILLAS.push({ nombre: NOTAS[r] + t.suf, raiz: r, v, castigo: t.castigo });
}
const unitario = c => { const o = Float32Array.from(c, x => Math.sqrt(Math.max(0, x))); const n = Math.hypot(...o) || 1; return o.map(x => x / n); };

// ---------- Pulso ----------
function curvaDeAtaques(x, sr, H) {
  const N = 2048, frames = Math.floor((x.length - N) / H);
  const o = new Float32Array(Math.max(0, frames));
  let antes = null;
  const kMax = Math.floor(5000 * N / sr);
  for (let f = 0; f < frames; f++) {
    const mag = espectro(x.subarray(f * H, f * H + N), N), ahora = new Float32Array(kMax);
    let s = 0;
    for (let k = 1; k < kMax; k++) { ahora[k] = Math.log1p(1000 * mag[k]); if (antes) s += Math.max(0, ahora[k] - antes[k]); }
    o[f] = s; antes = ahora;
  }
  // Quita la media local (1 s) y normaliza
  const W = Math.round(sr / H), y = new Float32Array(o.length);
  let acum = 0;
  for (let i = 0; i < o.length; i++) {
    acum += o[i] - (i >= W ? o[i - W] : 0);
    y[i] = Math.max(0, o[i] - acum / Math.min(W, i + 1));
  }
  const media = y.reduce((a, b) => a + b, 0) / (y.length || 1), sd = Math.sqrt(y.reduce((a, b) => a + (b - media) ** 2, 0) / (y.length || 1)) || 1;
  return y.map(v => v / sd);
}
function tempo(o, fps, bpm) {
  const [lo, hi] = bpm ? [bpm * 0.92, bpm * 1.08] : [55, 190];
  let mejor = null;
  for (let lag = Math.floor(60 * fps / hi); lag <= Math.ceil(60 * fps / lo); lag++) {
    let s = 0;
    for (let i = lag; i < o.length; i++) s += o[i] * o[i - lag];
    const b = 60 * fps / lag, prior = bpm ? 1 : Math.exp(-0.5 * (Math.log2(b / 105) / 0.9) ** 2);
    const p = s * prior;
    if (!mejor || p > mejor.p) mejor = { p, lag, bpm: b };
  }
  return mejor;
}
function pulsos(o, P, alfa = 120) {
  const n = o.length, puntaje = new Float32Array(n), previo = new Int32Array(n).fill(-1);
  for (let t = 0; t < n; t++) {
    let m = 0, k = -1;
    for (let tau = t - Math.round(2 * P); tau <= t - Math.round(P / 2); tau++) {
      if (tau < 0) continue;
      const v = puntaje[tau] - alfa * Math.log((t - tau) / P) ** 2;
      if (k < 0 || v > m) { m = v; k = tau; }
    }
    puntaje[t] = o[t] + (k >= 0 ? m : 0); previo[t] = k;
  }
  let t = n - 1;
  for (let i = n - 1; i >= Math.max(0, n - Math.round(P)); i--) if (puntaje[i] > puntaje[t]) t = i;
  const b = [];
  while (t >= 0) { b.push(t); t = previo[t]; }
  return b.reverse();
}

// ---------- Acordes por pulso ----------
function cromasPorPulso(x, sr, tiempos) {
  const N = 8192, salida = [];
  for (let i = 0; i < tiempos.length - 1; i++) {
    const a = tiempos[i], b = tiempos[i + 1], c = new Float32Array(12), bajo = new Float32Array(12);
    let energia = 0, cuantos = 0;
    // Dos ventanas por pulso, centradas en el primer y el segundo tercio (evita el ataque, donde suena todo)
    for (const q of [0.35, 0.7]) {
      const centro = Math.round((a + (b - a) * q) * sr), ini = Math.max(0, centro - N / 2);
      const trozo = x.subarray(ini, Math.min(x.length, ini + N));
      if (trozo.length < N / 2) continue;
      const mag = espectro(trozo, N);
      const cr = croma(mag, sr, N, { fmin: 80, fmax: 1500 }), cb = croma(mag, sr, N, { fmin: 40, fmax: 160 });
      for (let k = 0; k < 12; k++) { c[k] += cr[k]; bajo[k] += cb[k]; }
      for (let k = 0; k < trozo.length; k++) energia += trozo[k] * trozo[k];
      cuantos += trozo.length;
    }
    salida.push({ c: unitario(c), bajo: unitario(bajo), rms: Math.sqrt(energia / (cuantos || 1)), t: a });
  }
  return salida;
}
function acordesPorPulso(cs, cambio = 0.12) {
  const S = PLANTILLAS.length, n = cs.length;
  const em = cs.map(({ c, bajo }) => PLANTILLAS.map(p => {
    let s = 0;
    for (let k = 0; k < 12; k++) s += c[k] * p.v[k];
    return s + 0.25 * bajo[p.raiz] - p.castigo;
  }));
  const dp = em[0].slice(), atras = [];
  for (let i = 1; i < n; i++) {
    let mejor = 0;
    for (let s = 1; s < S; s++) if (dp[s] > dp[mejor]) mejor = s;
    const nuevo = new Float32Array(S), de = new Int16Array(S);
    for (let s = 0; s < S; s++) {
      const quedarse = dp[s], saltar = dp[mejor] - cambio;
      if (quedarse >= saltar) { nuevo[s] = quedarse + em[i][s]; de[s] = s; } else { nuevo[s] = saltar + em[i][s]; de[s] = mejor; }
    }
    atras.push(de); for (let s = 0; s < S; s++) dp[s] = nuevo[s];
  }
  let s = 0;
  for (let k = 1; k < S; k++) if (dp[k] > dp[s]) s = k;
  const r = [s];
  for (let i = n - 2; i >= 0; i--) { s = atras[i][s]; r.push(s); }
  return r.reverse().map(k => PLANTILLAS[k].nombre);
}

// ---------- Tono ----------
const MAYOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MENOR = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
function tonoDe(cs) {
  const tot = new Float32Array(12);
  for (const { c } of cs) for (let k = 0; k < 12; k++) tot[k] += c[k];
  const corr = (perfil, r) => { const a = [...tot], b = perfil.map((_, k) => perfil[(k - r + 12) % 12]); const ma = a.reduce((x, y) => x + y) / 12, mb = b.reduce((x, y) => x + y) / 12; let s = 0, sa = 0, sb = 0; for (let k = 0; k < 12; k++) { s += (a[k] - ma) * (b[k] - mb); sa += (a[k] - ma) ** 2; sb += (b[k] - mb) ** 2; } return s / Math.sqrt(sa * sb); };
  let mejor = null;
  for (let r = 0; r < 12; r++) for (const [perfil, suf] of [[MAYOR, ''], [MENOR, 'm']]) { const v = corr(perfil, r); if (!mejor || v > mejor.v) mejor = { v, tono: NOTAS[r] + suf }; }
  return mejor.tono;
}

// Tono por los acordes: la tonalidad cuyos acordes cubren la canción y cuya tónica más suena, abre y cierra
function tonoPorAcordes(compases) {
  const lista = compases.flatMap(c => c.acorde.split('+').map(a => leerAcorde(a)).filter(Boolean).map(a => ({ raiz: a.raiz, menor: !!a.menor })));
  if (!lista.length) return null;
  const DIAT = { mayor: [[0, 0], [2, 1], [4, 1], [5, 0], [7, 0], [9, 1]], menor: [[0, 1], [3, 0], [5, 1], [7, 0], [7, 1], [8, 0], [10, 0]] };
  let mejor = null;
  for (let r = 0; r < 12; r++) for (const modo of ['mayor', 'menor']) {
    const set = new Set(DIAT[modo].map(([i, m]) => `${(r + i) % 12}${m}`));
    const esTonica = a => a.raiz === r && a.menor === (modo === 'menor');
    const cubre = lista.filter(a => set.has(`${a.raiz}${a.menor ? 1 : 0}`)).length / lista.length;
    const p = 2 * cubre + lista.filter(esTonica).length / lista.length + (esTonica(lista.at(-1)) ? 0.3 : 0) + (esTonica(lista[0]) ? 0.2 : 0);
    if (!mejor || p > mejor.p) mejor = { p, tono: NOTAS[r] + (modo === 'menor' ? 'm' : '') };
  }
  return mejor.tono;
}

// ---------- Todo junto ----------
// o: { bpm?, compas? (4 o 3), desde? (s) } → { bpm, compas, tono, capo, compases: [{ t, acorde }], lineas, pulsos }
export function transcribir(x, sr, o = {}) {
  const H = 512, fps = sr / H, compas = o.compas ?? 4;
  const ataques = curvaDeAtaques(x, sr, H);
  const tp = tempo(ataques, fps, o.bpm);
  const P = 60 * fps / tp.bpm;
  const marcas = pulsos(ataques, P).map(f => f / fps + 1024 / sr);   // centro de la ventana de 2048
  if (marcas.length < compas * 4) throw new Error('El audio es muy corto o no encontré el pulso.');
  const cs = cromasPorPulso(x, sr, marcas);
  const porPulso = acordesPorPulso(cs);
  // Primer tiempo: el desfase donde los cambios de acorde caen al empezar el compás
  let fase = 0, mejor = -Infinity;
  for (let k = 0; k < compas; k++) {
    let p = 0;
    for (let i = 1; i < porPulso.length; i++) if (porPulso[i] !== porPulso[i - 1]) p += (i - k) % compas === 0 ? 1 : -0.5;
    if (p > mejor) { mejor = p; fase = k; }
  }
  const compases = [];
  for (let i = fase; i + compas <= porPulso.length; i += compas) {
    const ps = porPulso.slice(i, i + compas), mitad = Math.floor(compas / 2);
    const cuenta = l => { const m = new Map(); l.forEach(a => m.set(a, (m.get(a) || 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1]); };
    const a1 = cuenta(ps.slice(0, mitad))[0][0], a2 = cuenta(ps.slice(mitad))[0][0];
    const unico = cuenta(ps)[0];
    const acorde = unico[1] >= compas - 1 || a1 === a2 ? unico[0] : `${a1}+${a2}`;
    const rms = cs.slice(i, i + compas).reduce((s, q) => s + q.rms, 0) / compas;
    compases.push({ t: marcas[i] + (o.desde || 0), acorde, rms });
  }
  // Cejilla: la que deja más formas abiertas
  const unicos = [...new Set(compases.flatMap(c => c.acorde.split('+')))];
  let capo = 0, abiertos = -1;
  for (let n = 0; n <= 7; n++) {
    const a = unicos.filter(u => ABIERTOS.has(leerAcorde(transponer(u, -n))?.simbolo ?? transponer(u, -n))).length;
    if (a > abiertos) { abiertos = a; capo = n; }
  }
  // Líneas de 4 compases, con una letra por progresión (igual o casi igual = misma letra)
  const lineas = [], letras = [];
  for (let i = 0; i < compases.length; i += 4) {
    const cs4 = compases.slice(i, i + 4), seq = cs4.map(c => c.acorde);
    let letra = letras.find(l => l.seq.length === seq.length && l.seq.filter((a, k) => a === seq[k]).length >= seq.length - 1)?.letra;
    if (!letra) { letra = String.fromCharCode(65 + letras.length); letras.push({ letra, seq }); }
    const db = 20 * Math.log10(cs4.reduce((s, c) => s + c.rms, 0) / cs4.length + 1e-9);
    lineas.push({ t: cs4[0].t, letra, compases: seq, db: Math.round(db) });
  }
  return { bpm: Math.round(tp.bpm), compas, tono: tonoPorAcordes(compases) || tonoDe(cs), capo, formas: unicos.map(u => [u, transponer(u, -capo)]), compases, lineas, pulsos: marcas.length };
}

// ---------- Línea de comandos ----------
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function decodificar(ruta, sr, desde, hasta) {
  return new Promise((ok, mal) => {
    const args = ['-v', 'error', ...(desde ? ['-ss', String(desde)] : []), ...(hasta ? ['-to', String(hasta)] : []), '-i', ruta, '-ac', '1', '-ar', String(sr), '-f', 'f32le', '-'];
    const p = spawn('ffmpeg', args), trozos = [];
    p.stdout.on('data', d => trozos.push(d));
    let err = '';
    p.stderr.on('data', d => { err += d; });
    p.on('close', c => {
      if (c) return mal(new Error(`ffmpeg no pudo leer el audio: ${err.trim()}`));
      const b = Buffer.concat(trozos);
      ok(new Float32Array(b.buffer, b.byteOffset, Math.floor(b.length / 4)));
    });
  });
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const args = process.argv.slice(2), opc = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
  const ruta = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
  if (!ruta) { console.log('Uso: node pruebas/transcribir-cifrado.mjs <audio> [--bpm 76] [--compas 4] [--desde 0] [--hasta 400] [--json salida.json]'); process.exit(1); }
  if (/youtu\.?be|vimeo|spotify|https?:/i.test(ruta)) { console.log('Solo audios locales que tengas legalmente. Nunca audio descargado de YouTube ni de otro servicio de streaming.'); process.exit(1); }
  const sr = 22050, desde = Number(opc('desde') || 0), hasta = opc('hasta') ? Number(opc('hasta')) : null;
  const x = await decodificar(ruta, sr, desde, hasta);
  const r = transcribir(x, sr, { bpm: opc('bpm') ? Number(opc('bpm')) : null, compas: Number(opc('compas') || 4), desde });
  console.log(`Borrador (revisar escuchando): ${r.bpm} ppm · ${r.compas}/4 · tono ${r.tono} · ${r.compases.length} compases · cejilla sugerida ${r.capo}`);
  if (r.capo) console.log(`Formas con cejilla ${r.capo}: ${r.formas.map(([s, f]) => `${s}→${f}`).join('  ')}`);
  console.log('\nminuto  línea  dB   compases');
  for (const l of r.lineas) console.log(`${mmss(l.t).padStart(5)}   ${l.letra}    ${String(l.db).padStart(4)}  | ${l.compases.join(' | ')} |`);
  if (opc('json')) { writeFileSync(opc('json'), JSON.stringify(r, null, 1)); console.log(`\nGuardado en ${opc('json')}`); }
}
