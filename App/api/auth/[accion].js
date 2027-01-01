// Cuentas: una sola función para todas las rutas de /api/auth/<acción> (Vercel permite 11 funciones en este plan).
//
//   GET    yo           → { usuario } con sesión, o 401. Renueva la sesión (otros 60 días) si tiene más de un día
//                          Sin sesión: 401 { usuario: null, motivo } (motivo 'inactividad' si se cerró por inactividad)
//   DELETE yo           → borra la cuenta (usuario, sesiones, avance, foto: en cascada)
//   POST   salir        → cierra la sesión de este navegador
//   POST   google       { credential }                                   → entra o crea la cuenta con Google
//   POST   registro     { nombres, apellidos, usuario, email, clave, acepto } → crea la cuenta y envía el enlace para confirmar el correo
//   POST   entrar       { usuario (o correo), clave }                    → abre sesión
//   POST   recuperar    { usuario (o correo) }                           → envía un enlace para elegir contraseña (responde igual exista o no)
//   POST   restablecer  { token, clave }                                 → cambia la contraseña, cierra las demás sesiones y abre una
//   POST   verificar    { token }                                        → confirma el correo (el de la cuenta o uno nuevo)
//   POST   reenviar                                                     → vuelve a enviar el enlace para confirmar el correo
//   GET    perfil                                                       → { perfil }
//   POST   perfil       { nombres, apellidos, email, pais, rango_edad, genero, nivel_guitarra, intereses, usuario? }
//   POST   aceptar      { acepto: true }                                 → acepta la versión vigente de la privacidad y las condiciones
//   POST   clave        { actual?, nueva }                               → cambia (o crea, si entró con Google) la contraseña
//   POST   foto         { datos: 'data:image/jpeg;base64,…' } · DELETE foto · GET foto?u=<id>
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido, anotar } from '../_lib/bd.js';
import { usuarioDeSesion, renovarSesion, crearSesion, ponerCookie, borrarCookie, cerrarSesion, cerrarTodas, origenValido, usuarioPublico, hash } from '../_lib/sesion.js';
import { cargar, permisosDe, SITIO } from '../_lib/ajustes.js';
import { crearManejadorGoogle } from '../_lib/google.js';
import { cifrarClave, claveCorrecta, crearEnlace, frenado, anotarIntento, limpiarIntentos, ipDe, TOKEN_ENLACE } from '../_lib/claves.js';
import { limpiarNombres, limpiarCorreo, limpiarUsuario, revisarClave, limpiarPerfil, perfilDe, texto } from '../_lib/perfil.js';
import { correoDirecto, avisar } from '../_lib/correo.js';
import { aceptacionDe, aceptar } from '../_lib/legal.js';

const google = crearManejadorGoogle();
const error = (status, msg) => Object.assign(new Error(msg), { status });
const DIAS2 = 48 * 60;

async function usuarioCompleto(id) {
  const [u] = await sql`SELECT id, nombre, email, foto, rol, usuario, perfil_completo, email_verificado, google_sub, (clave_hash IS NOT NULL) AS clave_hash
    FROM usuarios WHERE id = ${id}`;
  await cargar();
  u.politicas_al_dia = (await aceptacionDe(id)).alDia;
  const p = usuarioPublico(u);
  return { ...p, permisos: permisosDe(p.rol) };
}
async function abrirSesion(req, res, id) {
  ponerCookie(req, res, await crearSesion(id));
  await sql`UPDATE usuarios SET ultimo_ingreso = now() WHERE id = ${id}`;
  return usuarioCompleto(id);
}
const enlaceSitio = ruta => `${SITIO()}/#/${ruta}`;
async function enviarVerificacion(u) {
  const token = await crearEnlace(u.id, 'verificar', { minutos: DIAS2 });
  return correoDirecto('verificar_correo', u, u.email, { enlace: enlaceSitio(`verificar/${token}`) });
}
const libre = async (campo, valor, salvo = 0) => {
  const filas = campo === 'usuario'
    ? await sql`SELECT 1 FROM usuarios WHERE lower(usuario) = ${valor} AND id <> ${salvo} LIMIT 1`
    : await sql`SELECT 1 FROM usuarios WHERE lower(email) = ${valor} AND id <> ${salvo} LIMIT 1`;
  return !filas.length;
};

// ---------- Acciones ----------
async function registro(req, res) {
  const b = cuerpo(req) || {}, ip = ipDe(req);
  if (await frenado(`registro:${ip}`, 6, 60)) throw error(429, 'Se crearon demasiadas cuentas desde esta conexión. Inténtalo más tarde.');
  const { nombres, apellidos, nombre } = limpiarNombres(b);
  const usuario = limpiarUsuario(b.usuario), email = limpiarCorreo(b.email);
  const clave = revisarClave(b.clave, { usuario, email });
  if (b.acepto !== true) throw error(400, 'Para crear la cuenta acepta las condiciones y la política de privacidad');
  if (!(await libre('usuario', usuario))) throw error(409, 'Ese usuario ya existe: elige otro');
  if (!(await libre('email', email))) throw error(409, 'Ya hay una cuenta con ese correo. Entra con tu usuario o con Google, o recupera tu contraseña.');
  await anotarIntento(`registro:${ip}`);
  let u;
  try {
    [u] = await sql`INSERT INTO usuarios (email, nombre, nombres, apellidos, usuario, clave_hash)
      VALUES (${email}, ${nombre}, ${nombres}, ${apellidos}, ${usuario}, ${await cifrarClave(clave)}) RETURNING id, nombre, email, usuario`;
  } catch (e) { if (e.code === '23505') throw error(409, 'Ese usuario ya existe: elige otro'); throw e; }
  await aceptar(u.id, 'registro');
  const usuarioRes = await abrirSesion(req, res, u.id);
  await enviarVerificacion(u);
  await avisar('bienvenida', u.id, { enlace: '/#/ruta' });
  await anotar(u.id, 'cuenta.registro', { usuario });
  return { usuario: usuarioRes };
}

async function entrar(req, res) {
  const b = cuerpo(req) || {}, ip = ipDe(req);
  const id = texto(b.usuario, 254).toLowerCase(), clave = typeof b.clave === 'string' ? b.clave.slice(0, 200) : '';
  if (!id || !clave) throw error(400, 'Escribe tu usuario (o correo) y tu contraseña');
  if (await frenado(`entrar:u:${id}`, 8, 15) || await frenado(`entrar:ip:${ip}`, 40, 15))
    throw error(429, 'Demasiados intentos. Espera 15 minutos o recupera tu contraseña.');
  const [f] = await sql`SELECT id, clave_hash, estado FROM usuarios WHERE lower(usuario) = ${id} OR lower(email) = ${id}
    ORDER BY (clave_hash IS NOT NULL) DESC, (lower(usuario) = ${id}) DESC NULLS LAST, id LIMIT 1`;
  const ok = await claveCorrecta(clave, f?.clave_hash);
  if (!ok) {
    await anotarIntento(`entrar:u:${id}`); await anotarIntento(`entrar:ip:${ip}`);
    throw error(401, 'Usuario o contraseña incorrectos');
  }
  if (f.estado !== 'activo') throw error(403, 'Esta cuenta está suspendida. Si crees que es un error, escríbenos en Soporte, al pie de la página.');
  await limpiarIntentos(`entrar:u:${id}`);
  return { usuario: await abrirSesion(req, res, f.id) };
}

async function recuperar(req) {
  const b = cuerpo(req) || {}, ip = ipDe(req);
  const id = texto(b.usuario ?? b.email, 254).toLowerCase();
  if (!id) throw error(400, 'Escribe tu usuario o tu correo');
  if (await frenado(`recuperar:ip:${ip}`, 10, 60)) throw error(429, 'Demasiadas solicitudes. Inténtalo en una hora.');
  await anotarIntento(`recuperar:ip:${ip}`);
  if (await frenado(`recuperar:u:${id}`, 3, 60)) return { ok: true };       // en silencio: no revela nada
  await anotarIntento(`recuperar:u:${id}`);
  const [u] = await sql`SELECT id, nombre, email, usuario FROM usuarios WHERE (lower(usuario) = ${id} OR lower(email) = ${id}) AND estado = 'activo'
    ORDER BY (lower(usuario) = ${id}) DESC NULLS LAST, id LIMIT 1`;
  if (u) {
    const token = await crearEnlace(u.id, 'clave', { minutos: 60 });
    const r = await correoDirecto('recuperar_clave', u, u.email, { enlace: enlaceSitio(`clave/${token}`) });
    await anotar(u.id, 'cuenta.recuperar', { enviado: !!r.ok });
  }
  return { ok: true };
}

async function restablecer(req, res) {
  const b = cuerpo(req) || {};
  const token = typeof b.token === 'string' ? b.token : '';
  if (!TOKEN_ENLACE.test(token)) throw error(400, 'El enlace no es válido: pide uno nuevo.');
  const [e] = await sql`SELECT e.usuario_id, u.usuario, u.email FROM enlaces e JOIN usuarios u ON u.id = e.usuario_id
    WHERE e.token_hash = ${hash(token)} AND e.tipo = 'clave' AND e.expira > now() AND u.estado = 'activo'`;
  if (!e) throw error(400, 'El enlace ya no vale (dura una hora y sirve una sola vez). Pide uno nuevo.');
  const clave = revisarClave(b.clave, { usuario: e.usuario, email: e.email });
  const [usado] = await sql`DELETE FROM enlaces WHERE token_hash = ${hash(token)} AND tipo = 'clave' RETURNING usuario_id`;
  if (!usado) throw error(400, 'El enlace ya se usó. Pide uno nuevo.');
  // Quien recibió el enlace demostró que el correo es suyo
  await sql`UPDATE usuarios SET clave_hash = ${await cifrarClave(clave)}, email_verificado = true WHERE id = ${e.usuario_id}`;
  await cerrarTodas(e.usuario_id);
  await limpiarIntentos(`entrar:u:${(e.usuario || '').toLowerCase()}`); await limpiarIntentos(`entrar:u:${e.email.toLowerCase()}`);
  await anotar(e.usuario_id, 'cuenta.clave_restablecida');
  return { usuario: await abrirSesion(req, res, e.usuario_id) };
}

async function verificar(req) {
  const b = cuerpo(req) || {};
  const token = typeof b.token === 'string' ? b.token : '';
  if (!TOKEN_ENLACE.test(token)) throw error(400, 'El enlace no es válido.');
  const [e] = await sql`DELETE FROM enlaces WHERE token_hash = ${hash(token)} AND tipo IN ('verificar', 'correo')
    RETURNING usuario_id, tipo, dato, expira > now() AS vigente`;
  if (!e || !e.vigente) throw error(400, 'El enlace ya no vale (dura 48 horas y sirve una sola vez). Pide uno nuevo desde tu perfil.');
  if (e.tipo === 'verificar') {
    await sql`UPDATE usuarios SET email_verificado = true WHERE id = ${e.usuario_id}`;
    return { ok: true, tipo: 'verificar' };
  }
  const email = limpiarCorreo(e.dato);
  if (!(await libre('email', email, e.usuario_id))) throw error(409, 'Ese correo ya lo usa otra cuenta.');
  await sql`UPDATE usuarios SET email = ${email}, email_verificado = true WHERE id = ${e.usuario_id}`;
  await anotar(e.usuario_id, 'cuenta.correo_cambiado');
  return { ok: true, tipo: 'correo', email };
}

async function pendiente(id) {
  const [p] = await sql`SELECT dato FROM enlaces WHERE usuario_id = ${id} AND tipo = 'correo' AND expira > now() ORDER BY creado DESC LIMIT 1`;
  return p?.dato || null;
}
async function leerPerfil(id) {
  const [f] = await sql`SELECT id, nombre, nombres, apellidos, email, usuario, foto, foto_propia, pais, rango_edad, genero, nivel_guitarra, intereses,
      perfil_completo, email_verificado, google_sub, (clave_hash IS NOT NULL) AS clave_hash FROM usuarios WHERE id = ${id}`;
  return { ...perfilDe({ ...f, correo_pendiente: await pendiente(id) }), politicas: await aceptacionDe(id) };
}

async function guardarPerfil(req, yo) {
  const b = cuerpo(req) || {};
  const d = limpiarPerfil(b);
  const debeAceptar = !(await aceptacionDe(yo.id)).alDia;
  if (debeAceptar && b.acepto !== true) throw error(400, 'Para continuar, lee y acepta la política de privacidad y las condiciones del servicio');
  const [actual] = await sql`SELECT email, usuario FROM usuarios WHERE id = ${yo.id}`;
  let usuario = actual.usuario;
  if (b.usuario != null && texto(b.usuario, 40) !== '' && texto(b.usuario, 40).toLowerCase() !== (actual.usuario || '')) {
    usuario = limpiarUsuario(b.usuario);
    if (!(await libre('usuario', usuario, yo.id))) throw error(409, 'Ese usuario ya existe: elige otro');
  }
  let correoPendiente = null;
  if (d.email !== actual.email.toLowerCase()) {
    if (!(await libre('email', d.email, yo.id))) throw error(409, 'Ese correo ya lo usa otra cuenta.');
    if (await frenado(`correo:${yo.id}`, 5, 60)) throw error(429, 'Pediste cambiar el correo muchas veces. Inténtalo en una hora.');
    await anotarIntento(`correo:${yo.id}`);
    const token = await crearEnlace(yo.id, 'correo', { dato: d.email, minutos: DIAS2 });
    const r = await correoDirecto('correo_nuevo', { id: yo.id, nombre: d.nombre, email: actual.email, usuario }, d.email, { enlace: enlaceSitio(`verificar/${token}`) });
    if (!r.ok) throw error(502, 'No pudimos enviar el correo de confirmación. Inténtalo más tarde o conserva tu correo actual.');
    correoPendiente = d.email;
  }
  try {
    await sql`UPDATE usuarios SET nombre = ${d.nombre}, nombres = ${d.nombres}, apellidos = ${d.apellidos}, usuario = ${usuario},
        pais = ${d.pais}, rango_edad = ${d.rango_edad}, genero = ${d.genero}, nivel_guitarra = ${d.nivel_guitarra}, intereses = ${d.intereses},
        perfil_completo = true WHERE id = ${yo.id}`;
  } catch (e) { if (e.code === '23505') throw error(409, 'Ese usuario ya existe: elige otro'); throw e; }
  if (debeAceptar) { await aceptar(yo.id, 'primer-ingreso'); await anotar(yo.id, 'cuenta.acepto_politicas', { origen: 'primer-ingreso' }); }
  return { perfil: await leerPerfil(yo.id), usuario: await usuarioCompleto(yo.id), correoPendiente };
}

async function cambiarClave(req, res, yo) {
  const b = cuerpo(req) || {};
  const [f] = await sql`SELECT clave_hash, usuario, email FROM usuarios WHERE id = ${yo.id}`;
  if (f.clave_hash) {
    if (await frenado(`clave:${yo.id}`, 6, 15)) throw error(429, 'Demasiados intentos. Espera 15 minutos.');
    if (!(await claveCorrecta(typeof b.actual === 'string' ? b.actual : '', f.clave_hash))) { await anotarIntento(`clave:${yo.id}`); throw error(400, 'La contraseña actual no es correcta'); }
  }
  const nueva = revisarClave(b.nueva, { usuario: f.usuario, email: f.email });
  await sql`UPDATE usuarios SET clave_hash = ${await cifrarClave(nueva)} WHERE id = ${yo.id}`;
  await cerrarTodas(yo.id);                         // las demás sesiones dejan de valer; esta se abre de nuevo
  await anotar(yo.id, f.clave_hash ? 'cuenta.clave_cambiada' : 'cuenta.clave_creada');
  return { usuario: await abrirSesion(req, res, yo.id) };
}

const TIPOS_FOTO = { 'image/jpeg': [0xff, 0xd8, 0xff], 'image/png': [0x89, 0x50, 0x4e, 0x47], 'image/webp': [0x52, 0x49, 0x46, 0x46] };
async function subirFoto(req, yo) {
  const b = cuerpo(req) || {};
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(typeof b.datos === 'string' ? b.datos : '');
  if (!m) throw error(400, 'La foto debe ser JPG, PNG o WebP');
  const bytes = Buffer.from(m[2], 'base64');
  if (bytes.length > 300_000) throw error(400, 'La foto es demasiado pesada (máximo 300 KB)');
  if (!TIPOS_FOTO[m[1]].every((x, i) => bytes[i] === x)) throw error(400, 'El archivo no es una imagen válida');
  await sql`INSERT INTO fotos (usuario_id, tipo, datos) VALUES (${yo.id}, ${m[1]}, ${m[2]})
    ON CONFLICT (usuario_id) DO UPDATE SET tipo = EXCLUDED.tipo, datos = EXCLUDED.datos, actualizado = now()`;
  await sql`UPDATE usuarios SET foto = ${`/api/auth/foto?u=${yo.id}&v=${Date.now().toString(36)}`}, foto_propia = true WHERE id = ${yo.id}`;
  return { perfil: await leerPerfil(yo.id), usuario: await usuarioCompleto(yo.id) };
}
async function quitarFoto(yo) {
  await sql`DELETE FROM fotos WHERE usuario_id = ${yo.id}`;
  await sql`UPDATE usuarios SET foto = NULL, foto_propia = false WHERE id = ${yo.id}`;
  return { perfil: await leerPerfil(yo.id), usuario: await usuarioCompleto(yo.id) };
}
async function verFoto(req, res, yo) {
  const id = String(req.query.u || '');
  if (!/^\d{1,18}$/.test(id)) return res.status(404).end();
  const [f] = await sql`SELECT tipo, datos FROM fotos WHERE usuario_id = ${id}`;
  if (!f) return res.status(404).end();
  res.setHeader('Content-Type', f.tipo);
  res.setHeader('Cache-Control', 'private, max-age=31536000, immutable');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'");
  return res.status(200).send(Buffer.from(f.datos, 'base64'));
}

// ---------- Entrada ----------
const PUBLICAS = new Set(['registro', 'entrar', 'recuperar', 'restablecer', 'verificar']);
export default async function handler(req, res) {
  const accion = String(req.query?.accion || '');
  if (accion === 'google') return google(req, res);
  res.setHeader('Cache-Control', 'no-store');
  const metodos = { yo: ['GET', 'DELETE'], salir: ['POST'], perfil: ['GET', 'POST'], foto: ['GET', 'POST', 'DELETE'], clave: ['POST'], reenviar: ['POST'], aceptar: ['POST'] };
  const permitidos = metodos[accion] || (PUBLICAS.has(accion) ? ['POST'] : null);
  if (!permitidos) return res.status(404).json({ error: 'No encontrado' });
  if (!permitidos.includes(req.method)) return metodoNoPermitido(res, permitidos.join(', '));
  if (req.method !== 'GET' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (accion === 'salir') borrarCookie(req, res);
  if (!sql) return sinBD(res);
  try {
    await preparar();
    if (accion === 'salir') { await cerrarSesion(req); return res.status(200).json({ ok: true }); }
    if (PUBLICAS.has(accion)) {
      const r = await ({ registro, entrar, recuperar, restablecer, verificar })[accion](req, res);
      return res.status(200).json(r);
    }
    const yo = await usuarioDeSesion(req);
    if (!yo) {
      if (accion !== 'yo') return res.status(401).json({ error: 'Sin sesión' });
      // Una sesión cerrada por inactividad se avisa una sola vez: aquí se borra con su cookie
      if (req.cierreSesion) { await cerrarSesion(req); borrarCookie(req, res); }
      return res.status(401).json({ usuario: null, motivo: req.cierreSesion || null });
    }
    if (accion === 'yo' && req.method === 'GET') { await renovarSesion(req, res); return res.status(200).json({ usuario: await usuarioCompleto(yo.id) }); }
    if (accion === 'yo') {
      if (yo.rol === 'admin' && (await sql`SELECT count(*)::int AS n FROM usuarios WHERE rol = 'admin'`)[0].n <= 1)
        return res.status(400).json({ error: 'Eres la única cuenta de administración: dale el rol a otra persona antes de borrar la tuya.' });
      await sql`DELETE FROM usuarios WHERE id = ${yo.id}`;
      borrarCookie(req, res);
      return res.status(200).json({ ok: true });
    }
    if (accion === 'foto' && req.method === 'GET') return verFoto(req, res, yo);
    let r;
    if (accion === 'perfil') r = req.method === 'GET' ? { perfil: await leerPerfil(yo.id) } : await guardarPerfil(req, yo);
    else if (accion === 'clave') r = await cambiarClave(req, res, yo);
    else if (accion === 'aceptar') {
      if ((cuerpo(req) || {}).acepto !== true) throw error(400, 'Marca la casilla para aceptar la política de privacidad y las condiciones');
      if (!(await aceptacionDe(yo.id)).alDia) { await aceptar(yo.id, 'actualizacion'); await anotar(yo.id, 'cuenta.acepto_politicas', { origen: 'actualizacion' }); }
      r = { ok: true, politicas: await aceptacionDe(yo.id), usuario: await usuarioCompleto(yo.id) };
    }
    else if (accion === 'foto') r = req.method === 'POST' ? await subirFoto(req, yo) : await quitarFoto(yo);
    else if (accion === 'reenviar') {
      if (yo.emailVerificado) return res.status(200).json({ ok: true, yaVerificado: true });
      if (await frenado(`reenviar:${yo.id}`, 3, 60)) throw error(429, 'Ya te enviamos varios enlaces. Revisa tu correo (también la carpeta de spam) o inténtalo en una hora.');
      await anotarIntento(`reenviar:${yo.id}`);
      const [u] = await sql`SELECT id, nombre, email, usuario FROM usuarios WHERE id = ${yo.id}`;
      const e = await enviarVerificacion(u);
      if (!e.ok) throw error(502, 'No pudimos enviar el correo. Inténtalo más tarde.');
      r = { ok: true };
    }
    return res.status(200).json(r);
  } catch (e) {
    if (e.status && e.status < 500 || e.status === 502) return res.status(e.status).json({ error: e.message });
    return fallo(res, `auth/${accion}`, e);
  }
}
