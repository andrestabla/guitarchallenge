// ¿Cuánto tarda el clic del metrónomo en volver por el micrófono? Es el retraso real del equipo (salida más entrada):
// lo que hay que restarle a cada golpe para saber si llegó a tiempo. El navegador solo lo estima, y en algunos celulares
// se equivoca en más de 100 ms. El clic es un tono de 7500 Hz de 30 ms, que una guitarra casi no tiene: se sigue esa
// frecuencia después de cada clic de la cuenta atrás y se busca el retraso en que coinciden.
// Si los clics no se oyen (audífonos, volumen bajo) o no coinciden, devuelve null y se usa la estimación del navegador.
//
//   medirRetraso(x, sr, clics, o)   x: sonido · clics: muestra de x en que se programó cada uno → segundos o null
export const FREC_CLIC = 7500;
const HASTA = 0.4, VENTANA = 0.004, PASO = 0.001, ACUERDO = 0.006;

export function medirRetraso(x, sr, clics, { frec = FREC_CLIC, minimo = 3 } = {}) {
  const paso = Math.round(PASO * sr), w = Math.round(VENTANA * sr), n = Math.floor(HASTA / PASO);
  // Envolvente de la frecuencia del clic, desde que se programó hasta HASTA después
  const envolvente = ini => {
    const e = new Float32Array(n), c = Math.cos(2 * Math.PI * frec / sr), s = Math.sin(2 * Math.PI * frec / sr);
    for (let j = 0; j < n; j++) {
      let re = 0, im = 0, a = 1, b = 0;
      const o = ini + j * paso;
      for (let i = 0; i < w; i++) {
        const v = (x[o + i] ?? 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / w));
        re += v * a; im += v * b;
        const t = a * c - b * s; b = a * s + b * c; a = t;
      }
      e[j] = Math.hypot(re, im) / w;
    }
    return e;
  };
  const enteros = clics.map(Math.round).filter(i => i >= 0 && i + Math.round(HASTA * sr) + w <= x.length);
  if (enteros.length < minimo) return null;
  const es = enteros.map(envolvente), mediana = v => { const o = Float32Array.from(v).sort(); return o[(o.length - 1) >> 1]; };
  const junta = Float32Array.from({ length: n }, (_, j) => mediana(es.map(e => e[j])));
  let p = 0; for (let j = 1; j < n; j++) if (junta[j] > junta[p]) p = j;
  const fondo = mediana(junta);
  if (!(junta[p] > 6 * fondo) || junta[p] < 1e-6) return null;
  // Cada clic tiene que tener su propio pico en ese mismo lugar: si no, es otro sonido
  const r = Math.round(ACUERDO / PASO);
  const deAcuerdo = es.filter(e => { let m = 0; for (let j = 0; j < n; j++) if (e[j] > e[m]) m = j; return Math.abs(m - p) <= r; }).length;
  if (deAcuerdo < minimo || deAcuerdo < 0.7 * es.length) return null;
  // El comienzo: donde la subida llega a la mitad del pico. El centro de la ventana y los 3 ms de ataque del clic se compensan.
  let j = p; while (j > 0 && junta[j - 1] >= junta[p] / 2) j--;
  return Math.max(0, j * PASO + VENTANA / 2 - 0.0015);
}
