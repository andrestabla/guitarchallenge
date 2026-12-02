// Índice del currículo: los cuatro niveles, la lista plana de lecciones y búsquedas rápidas.
import { NIVEL as N1 } from './nivel-1.js';
import { NIVEL as N2 } from './nivel-2.js';
import { NIVEL as N3 } from './nivel-3.js';
import { NIVEL as N4 } from './nivel-4.js';

export const METALES = ['bronce', 'plata', 'oro', 'platino'];
export const NIVELES = [N1, N2, N3, N4].map((n, i) => ({ ...n, metal: METALES[i] }));
export const LECCIONES = NIVELES.flatMap(n => n.lecciones.map(l => ({ ...l, nivel: n.n })));
const porId = new Map(LECCIONES.map((l, i) => [l.id, i]));

export const leccion = id => LECCIONES[porId.get(id)] ?? null;
export const nivel = n => NIVELES[n - 1] ?? null;
export const siguiente = id => LECCIONES[(porId.get(id) ?? -2) + 1] ?? null;
export const anterior = id => LECCIONES[(porId.get(id) ?? 0) - 1] ?? null;
export const bloqueDe = l => nivel(l.nivel)?.bloques.find(b => b.id === l.bloque) ?? null;

// Reto con los ajustes de un momento aplicados: 'muestra' | 'practica' | 'valida'
export function retoPara(l, momento) {
  const r = { ...l.reto };
  if (momento === 'practica') Object.assign(r, l.practica?.ajustes || {});
  if (momento === 'muestra') for (const k of ['notas', 'acordes', 'compases', 'bpm']) if (l.muestra?.[k] != null) r[k] = l.muestra[k];
  return r;
}
