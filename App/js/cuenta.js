// Cuenta del estudiante: ingreso solo con Google. La primera vez que alguien entra, se le crea la cuenta.
// Sin client id configurado, o sin API (servidor local en Python), la app sigue funcionando sin cuentas:
// estado().configurado es false y nada lanza errores.
//
//   iniciar()                        → Promise<estado>   pide /api/config y /api/auth/yo (una sola vez)
//   estado()                         → { usuario, configurado, listo, enLinea, error }
//   alCambiar(fn)                    → función para dejar de escuchar; fn(estado) en cada cambio
//   pintarBotonGoogle(el, opciones)  → Promise<boolean>   pinta el botón oficial de Google en el elemento
//   salir()                          → Promise<void>
//   borrarCuenta()                   → Promise<boolean>   borra la cuenta, sus sesiones y su avance en el servidor
const GSI = 'https://accounts.google.com/gsi/client';

let est = { usuario: null, configurado: false, listo: false, enLinea: false, error: null };
let clientId = null, inicio = null, gsi = null, gsiIniciado = false;
const oyentes = new Set();

function poner(cambios) {
  est = { ...est, ...cambios };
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

export function iniciar() {
  return (inicio ??= (async () => {
    let configurado = false, enLinea = false, usuario = null;
    try {
      const { r, datos } = await pedirJSON('/api/config');
      if (r.ok && datos) { enLinea = true; clientId = typeof datos.googleClientId === 'string' && datos.googleClientId ? datos.googleClientId : null; configurado = !!clientId; }
    } catch {}
    if (enLinea) {
      try {
        const { r, datos } = await pedirJSON('/api/auth/yo');
        if (r.ok && datos?.usuario) usuario = datos.usuario;
        else if (r.status !== 401) enLinea = false;       // 503/500: la API no puede confirmar la sesión
      } catch { enLinea = false; }
    }
    poner({ usuario, configurado, enLinea, listo: true });
    return est;
  })());
}

// Vuelve a preguntar al servidor quién es el usuario (por ejemplo, si una petición respondió 401)
export async function refrescar() {
  await iniciar();
  try {
    const { r, datos } = await pedirJSON('/api/auth/yo');
    if (r.ok && datos?.usuario) poner({ usuario: datos.usuario, enLinea: true });
    else if (r.status === 401) poner({ usuario: null, enLinea: true });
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

export async function salir() {
  try { await pedirJSON('/api/auth/salir', { method: 'POST' }); } catch {}
  try { window.google?.accounts?.id?.disableAutoSelect(); } catch {}
  poner({ usuario: null, error: null });
}

export async function borrarCuenta() {
  try {
    const { r } = await pedirJSON('/api/auth/yo', { method: 'DELETE' });
    if (!r.ok) return false;
  } catch { return false; }
  try { window.google?.accounts?.id?.disableAutoSelect(); } catch {}
  poner({ usuario: null, error: null });
  return true;
}
