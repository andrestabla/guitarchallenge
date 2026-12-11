// Sesiones: un token aleatorio de 32 bytes viaja en la cookie gc_sesion (HttpOnly).
// En la base de datos solo se guarda su SHA-256, con fecha de expiración. No hace falta ningún secreto.
// La sesión se renueva con el uso (renovarSesion, en GET /api/auth/yo): solo caduca tras 60 días sin entrar.
// Además se cierra por inactividad: la app la cierra tras 1 hora sin que el usuario haga nada (js/ui/inactividad.js)
// y el servidor la rechaza tras INACTIVIDAD_S sin peticiones (cubre pestañas cerradas y equipos apagados).
// Cada petición con sesión anota la actividad (como mucho una escritura por minuto).
import { randomBytes, createHash } from 'node:crypto';
import { sql, preparar } from './bd.js';
import { vigencias } from './legal.js';

export const COOKIE = 'gc_sesion';
export const DURACION_S = 60 * 24 * 60 * 60;        // 60 días
const RENOVAR_TRAS_S = 24 * 60 * 60;                 // se renueva como mucho una vez al día
export const INACTIVIDAD_S = 65 * 60;                 // 1 hora de la app más 5 minutos de margen para su aviso periódico
const TOKEN = /^[A-Za-z0-9_-]{43}$/;                  // 32 bytes en base64url

export const hash = token => createHash('sha256').update(token).digest('hex');

export function leerCookies(req) {
  const out = {};
  for (const parte of String(req.headers.cookie || '').split(';')) {
    const i = parte.indexOf('=');
    if (i < 0) continue;
    const k = parte.slice(0, i).trim();
    if (!k || k in out) continue;
    try { out[k] = decodeURIComponent(parte.slice(i + 1).trim()); } catch { out[k] = parte.slice(i + 1).trim(); }
  }
  return out;
}

const host = req => String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
const esLocal = req => /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host(req));
const esHttps = req => String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https' || !!req.socket?.encrypted;

// Secure siempre, salvo en http://localhost (el servidor local de desarrollo)
function atributos(req, maxAge) {
  const a = ['Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${maxAge}`];
  if (!esLocal(req) || esHttps(req)) a.push('Secure');
  return a.join('; ');
}
export const ponerCookie = (req, res, token) => res.setHeader('Set-Cookie', `${COOKIE}=${token}; ${atributos(req, DURACION_S)}`);
export const borrarCookie = (req, res) => res.setHeader('Set-Cookie', `${COOKIE}=; ${atributos(req, 0)}`);

// Protección básica contra CSRF: si llega Origin, su host debe ser el de la petición
export function origenValido(req) {
  const origen = req.headers.origin;
  if (!origen) return true;
  try { return new URL(origen).host.toLowerCase() === host(req); } catch { return false; }
}

export async function crearSesion(usuarioId) {
  const token = randomBytes(32).toString('base64url');
  await sql`DELETE FROM sesiones WHERE usuario_id = ${usuarioId} AND expira < now()`;
  await sql`INSERT INTO sesiones (token_hash, usuario_id, expira)
            VALUES (${hash(token)}, ${usuarioId}, now() + make_interval(secs => ${DURACION_S}))`;
  return token;
}

// Si a la sesión de esta petición le queda menos de 60 días menos un día, vuelve a durar 60 días: en la base y en la cookie.
// Devuelve true si la renovó. Una sesión caducada no se renueva.
export async function renovarSesion(req, res) {
  const token = leerCookies(req)[COOKIE];
  if (!token || !TOKEN.test(token)) return false;
  let filas;
  try {
    filas = await sql`
      UPDATE sesiones SET expira = now() + make_interval(secs => ${DURACION_S})
      WHERE token_hash = ${hash(token)} AND expira > now() AND actividad > now() - make_interval(secs => ${INACTIVIDAD_S})
        AND expira < now() + make_interval(secs => ${DURACION_S - RENOVAR_TRAS_S})
      RETURNING 1`;
  } catch (e) { console.error('renovarSesion', e?.message); return false; }     // sin renovar, la sesión sigue valiendo
  if (!filas.length) return false;
  ponerCookie(req, res, token);
  return true;
}

export const ROLES = ['estudiante', 'profesor', 'admin'];
// Lo que el navegador sabe del usuario. perfilCompleto: ya llenó el perfil del primer ingreso;
// politicasAlDia: aceptó la versión vigente de la política de privacidad y de las condiciones.
const publico = f => ({ id: String(f.id), nombre: f.nombre, email: f.email, foto: f.foto || null, rol: ROLES.includes(f.rol) ? f.rol : 'estudiante',
  usuario: f.usuario || null, perfilCompleto: !!f.perfil_completo, emailVerificado: !!f.email_verificado, conGoogle: !!f.google_sub, conClave: !!f.clave_hash,
  politicasAlDia: !!f.politicas_al_dia });

// Usuario de la sesión de esta petición, o null. Una cuenta suspendida no tiene sesión.
export async function usuarioDeSesion(req) {
  const token = leerCookies(req)[COOKIE];
  if (!token || !TOKEN.test(token)) return null;
  await preparar();
  const v = await vigencias();
  const [f] = await sql`
    SELECT u.id, u.nombre, u.email, u.foto, u.rol, u.usuario, u.perfil_completo, u.email_verificado, u.google_sub, (u.clave_hash IS NOT NULL) AS clave_hash,
      (EXISTS (SELECT 1 FROM aceptaciones a WHERE a.usuario_id = u.id AND a.tipo = 'privacidad' AND a.vigente >= ${v.privacidad}::date)
       AND EXISTS (SELECT 1 FROM aceptaciones a WHERE a.usuario_id = u.id AND a.tipo = 'condiciones' AND a.vigente >= ${v.condiciones}::date)) AS politicas_al_dia
    FROM sesiones s JOIN usuarios u ON u.id = s.usuario_id
    WHERE s.token_hash = ${hash(token)} AND s.expira > now() AND s.actividad > now() - make_interval(secs => ${INACTIVIDAD_S}) AND u.estado = 'activo'`;
  if (!f) {
    // ¿Existía pero se cerró por inactividad? La respuesta 401 lo dice, para que la app avise
    const [inactiva] = await sql`SELECT 1 FROM sesiones WHERE token_hash = ${hash(token)} AND expira > now() AND actividad <= now() - make_interval(secs => ${INACTIVIDAD_S})`;
    if (inactiva) req.cierreSesion = 'inactividad';
    return null;
  }
  // Anota la actividad, como mucho una vez por minuto
  await sql`UPDATE sesiones SET actividad = now() WHERE token_hash = ${hash(token)} AND actividad < now() - interval '1 minute'`;
  return publico(f);
}

export async function cerrarSesion(req) {
  const token = leerCookies(req)[COOKIE];
  if (!token || !TOKEN.test(token)) return;
  await preparar();
  await sql`DELETE FROM sesiones WHERE token_hash = ${hash(token)}`;
}

// Cierra todas las sesiones de una cuenta (al cambiar o recuperar la contraseña)
export async function cerrarTodas(usuarioId) { await sql`DELETE FROM sesiones WHERE usuario_id = ${usuarioId}`; }

export { publico as usuarioPublico };
