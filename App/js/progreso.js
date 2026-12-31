// Progreso del estudiante, lección por lección. Siempre hay una copia en este navegador (localStorage).
// Con sesión, el progreso pertenece a la cuenta y se guarda también en el servidor:
//   - cada avance (abrir una parte, practicar, aprobar el reto) se envía al momento; si falla, queda pendiente
//     y se reintenta (al volver la conexión, al cabo de unos segundos y al recargar);
//   - al entrar, el avance hecho sin sesión en este navegador se une a la cuenta y luego se trae el de la cuenta;
//   - al salir, la copia local de la cuenta se borra de este navegador (sigue guardada en la cuenta). Lo que el
//     servidor aún no había confirmado (por ejemplo, un reto aprobado justo cuando la sesión caducó) no se pierde:
//     queda aparte, sin mostrarse, y se envía cuando esa misma cuenta vuelve a entrar.
//   - nada sale de la lista de pendientes hasta que el servidor dice que lo guardó. Lo que rechaza (por ejemplo, una
//     lección con aporte cuando el aporte venció) sigue en la lista y se vuelve a ofrecer al recargar o al cambiar el acceso;
//   - con varias pestañas abiertas, cada una suma a la copia del navegador lo suyo sin pisar lo de las demás.
// estadoGuardado() dice en qué va, para mostrarlo en la lección: el estudiante tiene que poder verlo.
// Sin sesión, o sin API, funciona solo con localStorage.
// Qué cuenta como parte hecha y cuándo una lección está superada: js/progreso-reglas.js.
import * as cuenta from './cuenta.js';
import * as R from './progreso-reglas.js';
import { leccion } from './contenido/indice.js';
import { videoDe, alIdentidad } from './sitio.js';

const CLAVE = 'gc-progreso', CLAVE_DUENO = 'gc-progreso-dueno', CLAVE_PEND = 'gc-progreso-pendiente', CLAVE_APARTE = 'gc-progreso-sin-enviar', LOTE = 200;
const leerJSON = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } };
function leerLocal() {
  const p = leerJSON(CLAVE, {}), out = {};
  if (p && typeof p === 'object' && !Array.isArray(p)) for (const [id, d] of Object.entries(p)) { const m = R.normalizar(d); if (m) out[id] = m; }
  return out;
}
const guardarLocal = p => { try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch {} };
const leerDueno = () => { try { return localStorage.getItem(CLAVE_DUENO); } catch { return null; } };
const ponerDueno = id => { duenoVisto = id || null; try { id ? localStorage.setItem(CLAVE_DUENO, id) : localStorage.removeItem(CLAVE_DUENO); } catch {} };
const leerPend = () => { const v = leerJSON(CLAVE_PEND, []); return new Set(Array.isArray(v) ? v.filter(x => typeof x === 'string') : []); };
// Avance sin confirmar de una cuenta que salió: { dueno, lecciones }
const leerAparte = () => { const v = leerJSON(CLAVE_APARTE, null); return v && typeof v.dueno === 'string' && v.lecciones && typeof v.lecciones === 'object' ? v : null; };
const guardarAparte = v => { try { v ? localStorage.setItem(CLAVE_APARTE, JSON.stringify(v)) : localStorage.removeItem(CLAVE_APARTE); } catch {} };
function apartarPendientes() {
  const dueno = duenoVisto ?? leerDueno();
  if (leerDueno() === dueno) { sumarDelNavegador(); for (const id of leerPend()) pendientes.add(id); }     // también lo de una pestaña que ya se cerró
  const ids = [...pendientes].filter(id => progreso[id]);
  if (!dueno || !ids.length) return;
  const ant = leerAparte(), lecciones = ant?.dueno === dueno ? { ...ant.lecciones } : {};
  for (const id of ids) lecciones[id] = R.fusionar(lecciones[id], progreso[id]);
  guardarAparte({ dueno, lecciones });
}
const escribirPend = s => { try { s.size ? localStorage.setItem(CLAVE_PEND, JSON.stringify([...s])) : localStorage.removeItem(CLAVE_PEND); } catch {} };
// La lista de pendientes es de todas las pestañas: se suma o se quita sobre la que está guardada, no se reescribe entera
const sumarPend = ids => { for (const id of ids) pendientes.add(id); escribirPend(new Set([...leerPend(), ...ids])); };
const quitarPend = ids => { const s = leerPend(); for (const id of ids) { pendientes.delete(id); retenidas.delete(id); s.delete(id); } escribirPend(s); };
const vaciarPend = () => { pendientes.clear(); retenidas.clear(); escribirPend(pendientes); };
// Trae lo que otra pestaña de la misma cuenta guardó en este navegador. Devuelve true si había algo nuevo.
function sumarDelNavegador() {
  if ((leerDueno() ?? null) !== (duenoVisto ?? null)) return false;      // cambió la cuenta en otra pestaña: no se mezclan
  let nuevo = false;
  for (const [id, d] of Object.entries(leerLocal())) {
    const m = R.fusionar(progreso[id], d);
    if (m && JSON.stringify(m) !== JSON.stringify(progreso[id] ?? null)) { progreso = { ...progreso, [id]: m }; nuevo = true; }
  }
  return nuevo;
}

let progreso = leerLocal(), remoto = null;      // remoto: true si la última operación con el servidor salió bien
let unido = false;                              // ya se trajo el avance de la cuenta en esta página
const pendientes = leerPend();                  // lecciones con cambios que el servidor todavía no confirmó
const retenidas = new Set();                     // pendientes que el servidor no aceptó: no se reintentan solas
let duenoVisto = leerDueno();                    // de qué cuenta es lo que hay en memoria
const oyentes = new Set();
const avisar = id => oyentes.forEach(f => { try { f(progreso, id); } catch (e) { console.error(e); } });

export const leer = () => progreso;
export const de = id => progreso[id] || null;
// ¿Tiene la lección un video publicado? (el asignado en el panel o el del contenido). Si lo tiene, verlo cuenta.
// (Igual que la tarjeta de video de la lección: sin ficha de video en el contenido no se muestra ninguno.)
export const tieneVideo = id => { const v = leccion(id)?.video; return !!v && !!(videoDe(id) || R.idVideo(v.url)); };
export const partes = id => R.partesDe(tieneVideo(id));
export const superada = id => R.superada(progreso[id], tieneVideo(id));
export const porcentaje = id => R.porcentaje(progreso[id], tieneVideo(id));
export const faltan = id => R.faltan(progreso[id], tieneVideo(id));
export const parteHecha = (id, parte) => R.parteHecha(progreso[id], parte);
export const alCambiar = f => { oyentes.add(f); return () => oyentes.delete(f); };
export const usuario = () => cuenta.estado().usuario;
export const conServidor = () => !!usuario() && remoto === true;
export const codigo = () => null;               // ya no hay códigos anónimos: el progreso viaja con la cuenta

// Une `cambio` con la marca de la lección. Devuelve true si algo cambió.
function actualizar(id, cambio) {
  if (!R.ID_LECCION.test(String(id))) return false;
  const ant = progreso[id] || null, nueva = R.fusionar(ant, cambio);
  if (!nueva || (ant && JSON.stringify(nueva) === JSON.stringify(ant))) return false;
  progreso = { ...progreso, [id]: nueva };
  sumarDelNavegador(); guardarLocal(progreso);
  retenidas.delete(id); sumarPend([id]);
  avisar(id); avisarGuardado();
  programarEnvio();
  return true;
}

// Resultado aprobado del reto de «Se valida» (r: { puas, puntaje })
export function registrar(id, r) {
  if (!r || ![1, 2, 3].includes(Number(r.puas))) return false;
  return actualizar(id, { puas: Number(r.puas), puntaje: r.puntaje ?? 1, fecha: R.hoy() });
}
// Una parte vista o hecha: 'ensena' | 'muestra' | 'practica' | 'video'
export function marcarPaso(id, paso) {
  if (!R.PASOS.includes(paso) || progreso[id]?.pasos?.[paso]) return false;
  return actualizar(id, { pasos: { [paso]: R.hoy() } });
}
// Una ronda de práctica terminada (r: { puntaje } opcional). Cuenta como parte «practica» hecha.
export function registrarPractica(id, r) {
  const m = progreso[id];
  return actualizar(id, { pasos: { practica: R.hoy() }, intentos: (m?.intentos || 0) + 1, practica: r?.puntaje ?? null });
}
// Borra la copia de este navegador. Con sesión, lo guardado en la cuenta vuelve en la próxima sincronización.
export function borrar() { progreso = {}; guardarLocal(progreso); vaciarPend(); avisar(null); avisarGuardado(); }

async function pedir(metodo, cuerpo, keepalive = false) {
  const r = await fetch('/api/progreso', {
    method: metodo, credentials: 'same-origin', keepalive,
    headers: cuerpo ? { 'content-type': 'application/json', accept: 'application/json' } : { accept: 'application/json' },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  if (r.status === 401) cuenta.refrescar();     // la sesión caducó: que la cuenta lo sepa
  return r;
}

// ── En qué va el guardado ──
// 'guardado'  todo está en la cuenta            'guardando' hay cambios en camino
// 'pendiente' no hubo conexión: está en este equipo y se reintenta solo
// 'retenido'  el servidor no aceptó guardar alguna lección (el aporte venció)       'local' sin sesión: solo en este navegador
// null        todavía no se sabe (la sesión se está comprobando)
const oyentesGuardado = new Set();
export const alGuardar = f => { oyentesGuardado.add(f); return () => oyentesGuardado.delete(f); };
export function estadoGuardado() {
  const e = cuenta.estado();
  if (!e.listo) return null;
  if (!usuario()) return e.enLinea || !Object.keys(progreso).length ? 'local' : 'pendiente';
  if (remoto === false) return 'pendiente';
  if ([...pendientes].some(id => !retenidas.has(id))) return 'guardando';
  if (retenidas.size) return 'retenido';
  return remoto ? 'guardado' : 'guardando';
}
function avisarGuardado() { const s = estadoGuardado(); oyentesGuardado.forEach(f => { try { f(s); } catch (e) { console.error(e); } }); }
// Anota qué guardó el servidor. rechazadas: lecciones que no aceptó guardar; siguen pendientes, sin insistir.
function confirmar(ids, rechazadas = []) {
  const no = new Set(rechazadas);
  quitarPend(ids.filter(id => !no.has(id)));
  for (const id of ids) if (no.has(id)) retenidas.add(id);
}

// Envía las lecciones pendientes (agrupadas). Con keepalive sirve también al cerrar la pestaña.
let temporizador = 0, reintento = 0, enviando = null;
function programarEnvio(ms = 400) { clearTimeout(temporizador); temporizador = setTimeout(() => { enviarPendientes(); }, ms); }
async function enviarPendientes(keepalive = false) {
  clearTimeout(temporizador);
  if (!usuario() || actual !== usuario().id || !pendientes.size) return;
  if (enviando && !keepalive) { await enviando; if (!pendientes.size || actual !== usuario()?.id) return; }
  const sobran = [...pendientes].filter(id => !progreso[id]);
  if (sobran.length) quitarPend(sobran);
  const ids = [...pendientes].filter(id => !retenidas.has(id)).slice(0, LOTE);
  if (!ids.length) return;
  const enviado = Object.fromEntries(ids.map(id => [id, progreso[id]]));
  const t = (async () => {
    try {
      const r = await pedir('POST', { lecciones: enviado }, keepalive);
      remoto = r.ok;
      if (r.ok) {
        const { rechazadas } = await r.json().catch(() => ({}));
        // Solo se quitan de pendientes las que no cambiaron mientras se enviaban
        confirmar(ids.filter(id => progreso[id] === enviado[id]), rechazadas); reintento = 0;
        if ([...pendientes].some(id => !retenidas.has(id))) programarEnvio(50);
      } else throw new Error(String(r.status));
    } catch { remoto = false; reintento = Math.min(6, reintento + 1); programarEnvio(2000 * 2 ** reintento); }
  })();
  enviando = t;
  try { await t; } finally { if (enviando === t) enviando = null; avisarGuardado(); }
}
// Envía ya lo que falte y espera la respuesta, como mucho `ms`. Se usa justo antes de cerrar la sesión.
export async function enviarYa(ms = 4000) {
  if (!usuario() || !pendientes.size) return;
  reintento = 0;
  await Promise.race([enviarPendientes(), new Promise(r => setTimeout(r, ms))]);
}
cuenta.antesDeSalir(() => enviarYa());
// Vuelve a ofrecer al servidor lo que no había aceptado (cambió el acceso: un aporte nuevo)
export function reofrecer() { if (!retenidas.size) return; retenidas.clear(); avisarGuardado(); programarEnvio(50); }
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => { reintento = 0; if (usuario() && !unido) sincronizar(); else enviarPendientes(); });
  // Otra pestaña guardó avance: se suma al de esta, para que ninguna escriba una copia vieja
  window.addEventListener('storage', ev => { if (ev.key === CLAVE && ev.newValue && sumarDelNavegador()) avisar(null); });
  window.addEventListener('pagehide', () => { if (pendientes.size) enviarPendientes(true); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && pendientes.size) enviarPendientes(true); });
}

// Une el progreso local con la cuenta `id` y deja en local la unión de los dos
async function unir(id) {
  const dueno = leerDueno();
  if (dueno && dueno !== id) { progreso = {}; guardarLocal(progreso); vaciarPend(); ponerDueno(id); avisar(null); }   // era de otra cuenta
  // Lo que esta cuenta dejó sin enviar al salir vuelve y se envía con lo demás
  const aparte = leerAparte();
  if (aparte?.dueno === id) {
    const vuelven = [];
    for (const [lec, d] of Object.entries(aparte.lecciones)) {
      const m = R.ID_LECCION.test(lec) && R.normalizar(d);
      if (m) { progreso = { ...progreso, [lec]: R.fusionar(progreso[lec], m) }; vuelven.push(lec); }
    }
    guardarLocal(progreso); sumarPend(vuelven); ponerDueno(id); guardarAparte(null); avisar(null);
  }
  retenidas.clear(); unido = false;
  try {
    const entradas = Object.entries(progreso), rechazadas = [];
    for (let i = 0; i < entradas.length; i += LOTE) {
      const r = await pedir('POST', { lecciones: Object.fromEntries(entradas.slice(i, i + LOTE)) });
      if (!r.ok) return sinUnir(id);
      rechazadas.push(...((await r.json().catch(() => ({}))).rechazadas || []));
      if (actual !== id) return false;
    }
    const r = await pedir('GET');
    if (!r.ok) return sinUnir(id);
    const { lecciones = {} } = await r.json();
    if (actual !== id) return false;
    const nuevo = {};
    for (const [lec, d] of Object.entries(lecciones)) { const m = R.normalizar(d); if (m) nuevo[lec] = m; }
    for (const [lec, d] of Object.entries(progreso)) nuevo[lec] = R.fusionar(nuevo[lec], d);
    // Lo que ya está en el servidor sale de pendientes; lo que le falta (cambió mientras se sincronizaba, o no lo aceptó) se queda
    const deben = Object.keys(progreso).filter(lec => R.aporta(lecciones[lec], progreso[lec]));
    const estan = Object.keys(progreso).filter(lec => !deben.includes(lec));
    progreso = nuevo; remoto = true; unido = true; reintento = 0;
    quitarPend(estan); sumarPend(deben);
    for (const lec of rechazadas) if (pendientes.has(lec)) retenidas.add(lec);
    ponerDueno(id); sumarDelNavegador(); guardarLocal(progreso); avisar(null); avisarGuardado();
    if (deben.some(lec => !retenidas.has(lec))) programarEnvio();
    return true;
  } catch { return sinUnir(id); }
}
// No se pudo unir (sin conexión o el servidor falló): se vuelve a intentar solo, cada vez más espaciado
let temporizadorUnir = 0;
function sinUnir(id) {
  remoto = false; avisarGuardado();
  clearTimeout(temporizadorUnir); reintento = Math.min(6, reintento + 1);
  temporizadorUnir = setTimeout(() => { if (actual === id && !unido) sincronizar(); }, 2000 * 2 ** reintento);
  return false;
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
    if ((duenoVisto ?? leerDueno()) && (previo || e.enLinea)) { apartarPendientes(); progreso = {}; guardarLocal(progreso); vaciarPend(); ponerDueno(null); avisar(null); }
    return null;
  }
  const t = (tarea = unir(id).finally(() => { if (tarea === t) tarea = null; }));
  return t;
}
cuenta.alCambiar(e => { alinear(e); avisarGuardado(); });
// Los videos asignados en el panel llegan con la identidad del sitio: cambian qué lecciones piden video
alIdentidad(() => avisar(null));

// Con sesión, une el progreso con la cuenta. Devuelve true si el servidor respondió.
// El argumento de código de la versión anónima ya no se usa.
export async function sincronizar(otroCodigo) {
  if (otroCodigo) return false;
  await cuenta.iniciar();
  if (!usuario()) return false;
  return (await alinear(cuenta.estado(), true)) ?? false;
}
