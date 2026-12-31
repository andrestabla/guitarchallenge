// Reglas del progreso de una lección. Las usan el navegador (js/progreso.js) y la API (api/progreso.js):
// una sola definición de «superada».
//
// Una lección se supera solo cuando tiene todas sus partes (100 %):
//   ensena    abrir «Se enseña»
//   muestra   abrir «Se muestra»
//   video     reproducir el video de la lección (solo en las lecciones que tienen video publicado)
//   practica  hacer al menos un intento de práctica (abrirla no basta)
//   valida    aprobar el reto de «Se valida» (queda la mejor marca: puas 1 a 3)
// Las funciones que juzgan una marca reciben conVideo: si la lección tiene video, verlo es obligatorio.
//
// Marca de una lección:
//   { puas, puntaje, fecha,                 mejor validación aprobada (null si aún no)
//     pasos: { ensena, muestra, practica, video },   fecha (AAAA-MM-DD) de la primera vez
//     intentos, practica }                   rondas de práctica terminadas y mejor puntaje de práctica (0 a 1)

export const PARTES = ['ensena', 'muestra', 'practica', 'valida'];          // las cuatro de toda lección
export const PARTES_CON_VIDEO = ['ensena', 'muestra', 'video', 'practica', 'valida'];
export const partesDe = conVideo => (conVideo ? PARTES_CON_VIDEO : PARTES);
export const PASOS = ['ensena', 'muestra', 'practica', 'video'];
export const ID_LECCION = /^[1-4]\.\d{2,3}$/;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

// Id de YouTube de una dirección (watch, youtu.be, embed, shorts) o null
export const idVideo = url => (/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(String(url || '')) || [])[1] || null;

export const hoy = () => new Date().toISOString().slice(0, 10);
const fecha = f => (typeof f === 'string' && FECHA.test(f) && !Number.isNaN(Date.parse(f)) ? f : null);
const fraccion = x => (x == null || x === '' || !Number.isFinite(Number(x)) ? null : Math.round(Math.min(1, Math.max(0, Number(x))) * 100) / 100);

// Deja una marca en su forma canónica; null si no trae nada válido
export function normalizar(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return null;
  const p = Number(d.puas), valida = [1, 2, 3].includes(p);
  const pasos = {};
  const src = d.pasos && typeof d.pasos === 'object' && !Array.isArray(d.pasos) ? d.pasos : {};
  for (const k of PASOS) { const f = src[k] === true ? hoy() : fecha(src[k]); if (f) pasos[k] = f; }
  const intentos = Math.max(0, Math.min(100000, Math.floor(Number(d.intentos) || 0)));
  const practica = fraccion(d.practica);
  const m = {
    puas: valida ? p : null,
    puntaje: valida ? (fraccion(d.puntaje) ?? 1) : null,
    fecha: valida ? (fecha(d.fecha) || hoy()) : null,
    pasos, intentos, practica,
  };
  return m.puas || Object.keys(pasos).length || intentos || practica != null ? m : null;
}

// ¿La validación de a es mejor que la de b? Más púas o, con las mismas, mayor puntaje
const mejorValidacion = (a, b) => !!a?.puas && (!b?.puas || a.puas > b.puas || (a.puas === b.puas && (a.puntaje ?? 0) > (b.puntaje ?? 0)));

// Une dos marcas sin perder nada: las partes se suman (fecha más antigua), la validación se queda con la mejor
export function fusionar(a, b) {
  const x = normalizar(a), y = normalizar(b);
  if (!x || !y) return x || y;
  const v = mejorValidacion(y, x) ? y : x;
  const pasos = { ...x.pasos };
  for (const [k, f] of Object.entries(y.pasos)) if (!pasos[k] || f < pasos[k]) pasos[k] = f;
  return { puas: v.puas, puntaje: v.puntaje, fecha: v.fecha, pasos, intentos: Math.max(x.intentos, y.intentos),
    practica: x.practica == null ? y.practica : y.practica == null ? x.practica : Math.max(x.practica, y.practica) };
}

// ¿Agrega b algo que a no tenga? Las fechas no cuentan: el servidor conserva la suya y no habría nada que enviar
const sinFechas = m => m && JSON.stringify([m.puas, m.puntaje, Object.keys(m.pasos).sort(), m.intentos, m.practica]);
export const aporta = (a, b) => sinFechas(fusionar(a, b)) !== sinFechas(normalizar(a));

export const parteHecha = (m, parte) => !!m && (parte === 'valida' ? !!m.puas : !!m.pasos?.[parte]);
export const partesHechas = (m, conVideo = false) => partesDe(conVideo).filter(k => parteHecha(m, k));
export const faltan = (m, conVideo = false) => partesDe(conVideo).filter(k => !parteHecha(m, k));
export const porcentaje = (m, conVideo = false) => Math.round((partesHechas(m, conVideo).length / partesDe(conVideo).length) * 100);
export const superada = (m, conVideo = false) => partesDe(conVideo).every(k => parteHecha(m, k));
