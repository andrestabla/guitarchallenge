// Progreso del estudiante: se guarda en este navegador y, si hay base de datos, también en el servidor.
// El estudiante no tiene cuenta: se le asigna un identificador anónimo y un código para recuperar su avance.
const CLAVE = 'gc-progreso', CLAVE_ID = 'gc-estudiante';
const leerLocal = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } };
const guardarLocal = p => { try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch {} };

function idEstudiante() {
  try {
    let id = localStorage.getItem(CLAVE_ID);
    if (!id) { id = (crypto.randomUUID?.() || String(Math.random()).slice(2) + Date.now()).replace(/-/g, '').slice(0, 20); localStorage.setItem(CLAVE_ID, id); }
    return id;
  } catch { return null; }
}

let progreso = leerLocal(), remoto = null;     // remoto: true si la API respondió
const oyentes = new Set();
const avisar = () => oyentes.forEach(f => f(progreso));

export const leer = () => progreso;
export const de = id => progreso[id] || null;
export const alCambiar = f => { oyentes.add(f); return () => oyentes.delete(f); };
export const conServidor = () => remoto === true;
export const codigo = () => idEstudiante();

export function registrar(id, r) {
  const ant = progreso[id];
  if (ant && (ant.puas || 0) >= (r.puas || 0)) return false;
  progreso = { ...progreso, [id]: { puas: r.puas, puntaje: Math.round((r.puntaje ?? 1) * 100) / 100, fecha: new Date().toISOString().slice(0, 10) } };
  guardarLocal(progreso); avisar();
  enviar(id, progreso[id]);
  return true;
}
export function borrar() { progreso = {}; guardarLocal(progreso); avisar(); }

async function enviar(id, dato) {
  const est = idEstudiante();
  if (!est || remoto === false) return;
  try {
    const r = await fetch('/api/progreso', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ estudiante: est, leccion: id, ...dato }) });
    remoto = r.ok;
  } catch { remoto = false; }
}
// Trae el progreso del servidor y lo une con el local (gana el mayor número de púas)
export async function sincronizar(otroCodigo) {
  const est = otroCodigo || idEstudiante();
  if (!est) return false;
  try {
    const r = await fetch('/api/progreso', { headers: { 'x-estudiante': est } });
    if (!r.ok) { remoto = false; return false; }
    const { lecciones = {} } = await r.json();
    remoto = true;
    let cambio = false;
    for (const [id, d] of Object.entries(lecciones)) if ((progreso[id]?.puas || 0) < d.puas) { progreso[id] = d; cambio = true; }
    if (otroCodigo) { try { localStorage.setItem(CLAVE_ID, otroCodigo); } catch {} for (const [id, d] of Object.entries(progreso)) enviar(id, d); }
    if (cambio) { guardarLocal(progreso); avisar(); }
    return true;
  } catch { remoto = false; return false; }
}
