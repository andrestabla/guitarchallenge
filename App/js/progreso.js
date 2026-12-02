// Progreso del estudiante. Siempre hay una copia en este navegador (localStorage).
// Con sesión de Google, el progreso pertenece a la cuenta y se guarda también en el servidor:
//   - al entrar, el avance hecho sin sesión en este navegador se une a la cuenta y luego se trae el de la cuenta;
//   - al salir, la copia local de la cuenta se borra de este navegador (sigue guardada en la cuenta).
// Sin sesión, o sin API, funciona solo con localStorage, como antes.
import * as cuenta from './cuenta.js';

const CLAVE = 'gc-progreso', CLAVE_DUENO = 'gc-progreso-dueno', LOTE = 200;
const leerLocal = () => { try { const p = JSON.parse(localStorage.getItem(CLAVE)); return p && typeof p === 'object' && !Array.isArray(p) ? p : {}; } catch { return {}; } };
const guardarLocal = p => { try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch {} };
const leerDueno = () => { try { return localStorage.getItem(CLAVE_DUENO); } catch { return null; } };
const ponerDueno = id => { try { id ? localStorage.setItem(CLAVE_DUENO, id) : localStorage.removeItem(CLAVE_DUENO); } catch {} };

let progreso = leerLocal(), remoto = null;      // remoto: true si la última operación con el servidor salió bien
const oyentes = new Set();
const avisar = () => oyentes.forEach(f => f(progreso));
const mejor = (a, b) => (a?.puas || 0) > (b?.puas || 0) || ((a?.puas || 0) === (b?.puas || 0) && (a?.puntaje || 0) > (b?.puntaje || 0));

export const leer = () => progreso;
export const de = id => progreso[id] || null;
export const alCambiar = f => { oyentes.add(f); return () => oyentes.delete(f); };
export const usuario = () => cuenta.estado().usuario;
export const conServidor = () => !!usuario() && remoto === true;
export const codigo = () => null;               // ya no hay códigos anónimos: el progreso viaja con la cuenta de Google

export function registrar(id, r) {
  const ant = progreso[id];
  if (ant && (ant.puas || 0) >= (r.puas || 0)) return false;
  progreso = { ...progreso, [id]: { puas: r.puas, puntaje: Math.round((r.puntaje ?? 1) * 100) / 100, fecha: new Date().toISOString().slice(0, 10) } };
  guardarLocal(progreso); avisar();
  enviar({ leccion: id, ...progreso[id] });
  return true;
}
// Borra la copia de este navegador. Con sesión, lo guardado en la cuenta vuelve en la próxima sincronización.
export function borrar() { progreso = {}; guardarLocal(progreso); avisar(); }

async function pedir(metodo, cuerpo) {
  const r = await fetch('/api/progreso', {
    method: metodo, credentials: 'same-origin',
    headers: cuerpo ? { 'content-type': 'application/json', accept: 'application/json' } : { accept: 'application/json' },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  if (r.status === 401) cuenta.refrescar();     // la sesión caducó: que la cuenta lo sepa
  return r;
}

async function enviar(dato) {
  if (!usuario()) return;
  try { remoto = (await pedir('POST', dato)).ok; } catch { remoto = false; }
}

// Une el progreso local con la cuenta `id` y deja en local lo que tiene la cuenta
async function unir(id) {
  const dueno = leerDueno();
  if (dueno && dueno !== id) { progreso = {}; guardarLocal(progreso); ponerDueno(id); avisar(); }   // era de otra cuenta
  try {
    const entradas = Object.entries(progreso);
    for (let i = 0; i < entradas.length; i += LOTE) {
      const r = await pedir('POST', { lecciones: Object.fromEntries(entradas.slice(i, i + LOTE)) });
      if (!r.ok) { remoto = false; return false; }
      if (actual !== id) return false;
    }
    const r = await pedir('GET');
    if (!r.ok) { remoto = false; return false; }
    const { lecciones = {} } = await r.json();
    if (actual !== id) return false;
    const nuevo = { ...lecciones };
    for (const [lec, d] of Object.entries(progreso)) if (mejor(d, nuevo[lec])) nuevo[lec] = d;
    progreso = nuevo; remoto = true;
    guardarLocal(progreso); ponerDueno(id); avisar();
    return true;
  } catch { remoto = false; return false; }
}

let actual, tarea = null;     // actual: id del usuario ya alineado (null sin sesión; undefined al principio)
function alinear(e, forzar = false) {
  if (!e.listo) return null;
  const id = e.usuario?.id ?? null;
  if (id === actual && (tarea || !forzar)) return tarea;
  const previo = actual;
  actual = id;
  if (!id) {
    remoto = null;
    // Al salir, o si el servidor dice que la sesión ya no vale, la copia de la cuenta no se queda en este navegador
    if (leerDueno() && (previo || e.enLinea)) { progreso = {}; guardarLocal(progreso); ponerDueno(null); avisar(); }
    return null;
  }
  const t = (tarea = unir(id).finally(() => { if (tarea === t) tarea = null; }));
  return t;
}
cuenta.alCambiar(e => { alinear(e); });

// Con sesión, une el progreso con la cuenta. Devuelve true si el servidor respondió.
// El argumento de código de la versión anónima ya no se usa.
export async function sincronizar(otroCodigo) {
  if (otroCodigo) return false;
  await cuenta.iniciar();
  if (!usuario()) return false;
  return (await alinear(cuenta.estado(), true)) ?? false;
}
