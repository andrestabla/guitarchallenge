// Reparto de una tablatura en líneas, como en una partitura: los compases que caben van en una línea y el resto baja a la siguiente.
// No toca el DOM: lo usa `tablatura` de figuras.js y lo comprueba pruebas/probar-tab.mjs.
//   repartirTab(notas, { ancho, paso, compas }) → [{ desde, hasta, paso, ancho, xs, barras }]
//     notas   las de leerNotas          ancho   espacio para las notas, en unidades del dibujo
//     paso    separación de una corchea compas  pulsos por compás
//   Cada línea trae las notas [desde, hasta), la x de cada una (`xs`, desde 0) y dónde van las barras de compás.

export const PASO_MIN = 20;        // los números miden 16: con menos de 20 se tocarían
const ESTIRA_MAX = 1.5;
const peso = n => Math.max(1, n.pulsos * 1.6);
// Los tresillos se escriben 0.3333: la suma de un compás no da exactamente 4
const esMultiplo = (acum, u) => Math.abs(acum / u - Math.round(acum / u)) * u < 0.02;

// Trozos que no se parten: terminan en un múltiplo de `u` pulsos
function trozos(ns, u) {
  const out = []; let desde = 0, acum = 0, p = 0;
  ns.forEach((n, i) => {
    acum += n.pulsos; p += peso(n);
    if (esMultiplo(acum, u) || i === ns.length - 1) { out.push({ desde, hasta: i + 1, peso: p }); desde = i + 1; p = 0; }
  });
  return out;
}

export function repartirTab(ns, { ancho, paso = 26, compas = 4 }) {
  if (!ns.length) return [];
  // Compás entero si cabe (apretando un poco las notas si hace falta); si no, medio compás; si no, pulso a pulso
  const unidades = [compas, ...(compas % 2 ? [] : [compas / 2]), 1];
  let partes, p;
  for (const u of unidades) {
    partes = trozos(ns, u);
    p = Math.min(paso, ancho / Math.max(...partes.map(t => t.peso)));
    if (p >= PASO_MIN) break;
  }
  const grupos = [];
  for (const t of partes) {
    const g = grupos.at(-1);
    if (g && (g.peso + t.peso) * p <= ancho + 1e-6) { g.hasta = t.hasta; g.peso += t.peso; } else grupos.push({ ...t });
  }
  let acum = 0, previo = ESTIRA_MAX;
  return grupos.map((g, k) => {
    // Las líneas se estiran hasta el borde; la última, no más que la anterior
    const tope = k === grupos.length - 1 ? previo : ESTIRA_MAX, f = Math.min(tope, ancho / (g.peso * p));
    previo = f;
    const q = p * f, xs = [], barras = []; let x = 0;
    for (let i = g.desde; i < g.hasta; i++) {
      xs.push(x); x += peso(ns[i]) * q; acum += ns[i].pulsos;
      if (esMultiplo(acum, compas)) barras.push(x);
    }
    return { desde: g.desde, hasta: g.hasta, paso: q, ancho: x, xs, barras };
  });
}
