// Índice del currículo: los cuatro niveles, la lista plana de lecciones y búsquedas rápidas.
// Las lecciones del código son la base; el panel de administración pone encima una capa (aplicarCapa):
// lecciones editadas, nuevas, ocultas, eliminadas y su orden. NIVELES y LECCIONES se actualizan en su lugar.
import { NIVEL as N1 } from './nivel-1.js';
import { NIVEL as N2 } from './nivel-2.js';
import { NIVEL as N3 } from './nivel-3.js';
import { NIVEL as N4 } from './nivel-4.js';

export const METALES = ['bronce', 'plata', 'oro', 'platino'];
// Copia intacta del código: el panel la usa para comparar y para «volver al original»
export const BASE = [N1, N2, N3, N4].map((n, i) => ({ ...n, metal: METALES[i] }));
export const NIVELES = BASE.map(n => ({ ...n }));
export const LECCIONES = NIVELES.flatMap(n => n.lecciones.map(l => ({ ...l, nivel: n.n })));
let porId = new Map(LECCIONES.map((l, i) => [l.id, i]));
let ocultas = new Map();          // lecciones ocultas: solo el panel y la vista previa de administración las abren

export const leccion = id => LECCIONES[porId.get(id)] ?? null;
export const leccionOculta = id => ocultas.get(id) ?? null;
export const nivel = n => NIVELES[n - 1] ?? null;
export const siguiente = id => LECCIONES[(porId.get(id) ?? -2) + 1] ?? null;
export const anterior = id => LECCIONES[(porId.get(id) ?? 0) - 1] ?? null;
export const bloqueDe = l => nivel(l.nivel)?.bloques.find(b => b.id === l.bloque) ?? null;

// Arma un nivel con la capa encima. Devuelve todas sus lecciones con estado y origen (para el panel)
export function armarNivel(base, filas) {
  const meta = filas.find(f => f.clave === `n:${base.n}` && f.datos);
  const props = new Map(filas.filter(f => f.clave.startsWith('l:') && f.nivel === base.n).map(f => [f.clave.slice(2), f]));
  const todas = base.lecciones.map((l, i) => {
    const f = props.get(l.id);
    return { ...l, ...(f?.datos || {}), id: l.id, nivel: base.n, estado: f?.estado || 'publicada', origen: 'base', editada: !!f?.datos, orden: f?.orden ?? i + 1 };
  });
  for (const [id, f] of props) if (f.origen === 'nueva' && f.datos) todas.push({ ...f.datos, id, nivel: base.n, estado: f.estado, origen: 'nueva', editada: true, orden: f.orden ?? 10_000 });
  todas.sort((a, b) => a.orden - b.orden || a.id.localeCompare(b.id));
  const nv = { ...base, ...(meta?.datos || {}), n: base.n, metal: base.metal, todas };
  // Ninguna lección se queda sin bloque: si su bloque ya no está en el nivel, se agrega al final
  const ids = new Set(nv.bloques.map(b => b.id));
  for (const l of todas) if (l.estado !== 'eliminada' && !ids.has(l.bloque)) {
    ids.add(l.bloque);
    nv.bloques = [...nv.bloques, { id: l.bloque, titulo: base.bloques.find(b => b.id === l.bloque)?.titulo || l.bloque }];
  }
  return nv;
}

let versionCapa = 0;
export const versionContenido = () => versionCapa;
export function aplicarCapa(capa) {
  const filas = Array.isArray(capa?.filas) ? capa.filas : [];
  versionCapa = capa?.v || 0;
  ocultas = new Map();
  const nuevos = BASE.map(b => {
    const { todas, ...n } = armarNivel(b, filas);
    for (const l of todas) if (l.estado === 'oculta') ocultas.set(l.id, { ...l, oculta: true });
    let lecciones = todas.filter(l => l.estado === 'publicada');
    if (!lecciones.length) lecciones = todas.filter(l => l.origen === 'base').slice(0, 1);      // un nivel nunca queda vacío
    return { ...n, lecciones: lecciones.map(({ estado, origen, editada, orden, ...l }) => l) };
  });
  NIVELES.splice(0, NIVELES.length, ...nuevos);
  LECCIONES.splice(0, LECCIONES.length, ...NIVELES.flatMap(n => n.lecciones.map(l => ({ ...l, nivel: n.n }))));
  porId = new Map(LECCIONES.map((l, i) => [l.id, i]));
}

// Reto con los ajustes de un momento aplicados: 'muestra' | 'practica' | 'valida'
export function retoPara(l, momento) {
  const r = { ...l.reto };
  if (momento === 'practica') Object.assign(r, l.practica?.ajustes || {});
  if (momento === 'muestra') {
    for (const k of ['notas', 'acordes', 'compases', 'patron', 'patrones', 'bpm', 'items']) if (l.muestra?.[k] != null) r[k] = l.muestra[k];
    // En los cuestionarios, el ejemplo resuelto sale de las preguntas de práctica: así no se adelanta una pregunta del reto
    const k = r.comprobador === 'saber' ? 'preguntas' : r.comprobador === 'oido' ? 'items' : null;
    if (k && l.muestra?.[k] == null && l.practica?.ajustes?.[k]) r[k] = l.practica.ajustes[k];
  }
  // En una creación o una melodía, los acordes de «muestra» son la pista (progresion); en una creación, sus notas son el ejemplo
  // que toca la aplicación, y `compases` sigue siendo cuántos se graban
  const pista = l.muestra?.compases;
  if (Array.isArray(pista) && ['creacion', 'melodia'].includes(r.comprobador)) {
    r.progresion = pista;
    if (r.compases === pista) { if (r.comprobador === 'creacion') r.compases = pista.length; else delete r.compases; }
  }
  if (r.comprobador === 'creacion' && l.muestra?.notas) r.notas = l.muestra.notas;
  return r;
}
