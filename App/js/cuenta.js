// Cuenta del estudiante: se entra con Google o con usuario y contraseña. La primera vez se llena el perfil.
// Sin client id configurado, o sin API (servidor local en Python), la app sigue funcionando sin cuentas:
// estado().configurado es false y nada lanza errores.
//
//   iniciar()                        → Promise<estado>   pide /api/config y /api/auth/yo (una sola vez)
//   estado()                         → { usuario, configurado, listo, enLinea, error, cierre }
//                                      cierre: 'inactividad' si la sesión se cerró por inactividad (para avisar), si no null
//   cerrarPorInactividad()           → Promise<void>   sale y deja cierre = 'inactividad'
//   olvidarCierre()                  → el aviso ya se mostró
//   antesDeSalir(fn)                 → fn se espera antes de cerrar la sesión (el progreso envía lo que le falta)
//   alCambiar(fn)                    → función para dejar de escuchar; fn(estado) en cada cambio
//   pintarBotonGoogle(el, opciones)  → Promise<boolean>   pinta el botón oficial de Google en el elemento
//   salir()                          → Promise<void>
//   borrarCuenta()                   → Promise<boolean>   borra la cuenta, sus sesiones y su avance en el servidor
//   registrar(datos) · entrarConClave(usuario, clave) · recuperar(usuario) · restablecer(token, clave) · verificar(token)
//   leerPerfil() · guardarPerfil(datos) · cambiarClave(actual, nueva) · subirFoto(dataURL) · quitarFoto() · reenviarVerificacion()
//     → Promise<datos de la respuesta>; si el servidor responde con error, lanza un Error con su mensaje
const GSI = 'https://accounts.google.com/gsi/client';

let est = { usuario: null, configurado: false, listo: false, enLinea: false, error: null, cierre: null };
let clientId = null, inicio = null, gsi = null, gsiIniciado = false;
const oyentes = new Set();

function poner(cambios) {
  est = { ...est, ...cambios };
  if (est.usuario) est.cierre = null;     // con sesión no hay cierre que avisar
  for (const f of [...oyentes]) { try { f(est); } catch (e) { console.error(e); } }
}

async function pedirJSON(url, opciones = {}) {
  const r = await fetch(url, { credentials: 'same-origin', ...opciones, headers: { accept: 'application/json', ...(opciones.headers || {}) } });
  let datos = null;
  if ((r.headers.get('content-type') || '').includes('application/json')) { try { datos = await r.json(); } catch {} }
  return { r, datos };
}

export const estado = () => est;
export const alCambiar = fn => { oyentes.add(fn); return () => { oyentes.delete(fn); }; };

export function iniciar() { return (inicio ??= comprobar()); }
async function comprobar() {
  let configurado = false, enLinea = false, usuario = null, cierre = null;
  try {
    const { r, datos } = await pedirJSON('/api/config');
    if (r.ok && datos) { enLinea = true; clientId = typeof datos.googleClientId === 'string' && datos.googleClientId ? datos.googleClientId : null; configurado = !!clientId; }
  } catch {}
  if (enLinea) {
    try {
      const { r, datos } = await pedirJSON('/api/auth/yo');
      if (r.ok && datos?.usuario) usuario = datos.usuario;
      else if (r.status === 401) cierre = datos?.motivo === 'inactividad' ? 'inactividad' : null;
      else enLinea = false;       // 503/500: la API no puede confirmar la sesión
    } catch { enLinea = false; }
  }
  if (est.usuario && !enLinea) return est;            // un reintento sin respuesta no toca una sesión abierta entretanto
  poner({ usuario, configurado: configurado || est.configurado, enLinea, listo: true, cierre });
  if (!enLinea) reintentar();
  return est;
}
// Si al abrir la página el servidor no respondió, se vuelve a preguntar: si no, la sesión (y con ella el guardado del
// avance en la cuenta) quedaría apagada hasta recargar. Seis intentos cada vez más espaciados, y al volver la conexión.
let intentos = 0, espera = 0;
function reintentar() {
  clearTimeout(espera);
  if (intentos < 6) espera = setTimeout(comprobarOtraVez, 3000 * 2 ** intentos++);
}
function comprobarOtraVez() { clearTimeout(espera); if (est.listo && !est.enLinea && !est.usuario) comprobar(); }
if (typeof window !== 'undefined') {
  window.addEventListener('online', comprobarOtraVez);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') comprobarOtraVez(); });
}

// Vuelve a preguntar al servidor quién es el usuario (por ejemplo, si una petición respondió 401)
export async function refrescar() {
  await iniciar();
  try {
    const { r, datos } = await pedirJSON('/api/auth/yo');
    if (r.ok && datos?.usuario) poner({ usuario: datos.usuario, enLinea: true });
    else if (r.status === 401) poner({ usuario: null, enLinea: true, cierre: datos?.motivo === 'inactividad' ? 'inactividad' : est.cierre });
  } catch {}
  return est;
}

function cargarGSI() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google);
  return (gsi ??= new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = GSI; s.async = true; s.defer = true;
    s.onload = () => (window.google?.accounts?.id ? ok(window.google) : mal(new Error('Google no respondió')));
    s.onerror = () => mal(new Error('No se pudo cargar Google'));
    document.head.append(s);
  }).catch(e => { gsi = null; throw e; }));
}

async function alRecibirCredencial(respuesta) {
  const credential = respuesta?.credential;
  if (!credential) { poner({ error: 'Google no entregó la credencial.' }); return; }
  try {
    const { r, datos } = await pedirJSON('/api/auth/google', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ credential }),
    });
    if (r.ok && datos?.usuario) poner({ usuario: datos.usuario, enLinea: true, error: null });
    else poner({ error: datos?.error || 'No pudimos iniciar tu sesión. Inténtalo de nuevo.' });
  } catch { poner({ error: 'Sin conexión con el servidor.' }); }
}

// Pinta el botón oficial «Continuar con Google». opciones: las de google.accounts.id.renderButton
// (type, theme, size, text, shape, width, locale…). Devuelve false si el ingreso no está disponible.
export async function pintarBotonGoogle(elemento, opciones = {}) {
  await iniciar();
  if (!clientId || !elemento) return false;
  try {
    const google = await cargarGSI();
    if (!gsiIniciado) {
      google.accounts.id.initialize({ client_id: clientId, callback: alRecibirCredencial, ux_mode: 'popup', auto_select: false, context: 'signin' });
      gsiIniciado = true;
    }
    google.accounts.id.renderButton(elemento, { type: 'standard', theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', logo_alignment: 'left', locale: 'es', ...opciones });
    return true;
  } catch (e) {
    poner({ error: 'No se pudo cargar el ingreso con Google.' });
    return false;
  }
}

const previos = new Set();
export const antesDeSalir = fn => { previos.add(fn); };
export async function salir() {
  for (const fn of previos) { try { await fn(); } catch (e) { console.error(e); } }
  try { await pedirJSON('/api/auth/salir', { method: 'POST' }); } catch {}
  try { window.google?.accounts?.id?.disableAutoSelect(); } catch {}
  poner({ usuario: null, error: null });
}

export async function cerrarPorInactividad() {
  await salir();
  poner({ cierre: 'inactividad' });
}
export const olvidarCierre = () => { if (est.cierre) poner({ cierre: null }); };

export async function borrarCuenta() {
  try {
    const { r } = await pedirJSON('/api/auth/yo', { method: 'DELETE' });
    if (!r.ok) return false;
  } catch { return false; }
  try { window.google?.accounts?.id?.disableAutoSelect(); } catch {}
  poner({ usuario: null, error: null });
  return true;
}

// ---------- Usuario y contraseña, perfil ----------
async function llamar(accion, metodo = 'POST', datos) {
  let r, d;
  try {
    ({ r, datos: d } = await pedirJSON(`/api/auth/${accion}`, metodo === 'GET' ? {} : {
      method: metodo, headers: { 'content-type': 'application/json' }, body: datos === undefined ? undefined : JSON.stringify(datos) }));
  } catch { throw new Error('Sin conexión con el servidor. Revisa tu internet e inténtalo de nuevo.'); }
  if (!r.ok) throw Object.assign(new Error(d?.error || 'No se pudo completar. Inténtalo de nuevo.'), { status: r.status });
  if (d?.usuario) poner({ usuario: d.usuario, enLinea: true, error: null });
  return d || {};
}
export const registrar = datos => llamar('registro', 'POST', datos);
export const entrarConClave = (usuario, clave) => llamar('entrar', 'POST', { usuario, clave });
export const recuperar = usuario => llamar('recuperar', 'POST', { usuario });
export const restablecer = (token, clave) => llamar('restablecer', 'POST', { token, clave });
export const verificar = token => llamar('verificar', 'POST', { token });
export const reenviarVerificacion = () => llamar('reenviar', 'POST');
export const leerPerfil = () => llamar('perfil', 'GET');
export const guardarPerfil = datos => llamar('perfil', 'POST', datos);
export const cambiarClave = (actual, nueva) => llamar('clave', 'POST', { actual, nueva });
export const subirFoto = datos => llamar('foto', 'POST', { datos });
export const quitarFoto = () => llamar('foto', 'DELETE');
export const aceptarPoliticas = () => llamar('aceptar', 'POST', { acepto: true });
