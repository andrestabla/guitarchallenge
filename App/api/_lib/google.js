// Ingreso con Google: verifica el ID token de Google Identity Services, crea o actualiza el usuario y abre sesión.
// Las claves públicas de Google se piden a su JWKS. Las pruebas inyectan otro juego de claves llamando a
// crearManejadorGoogle({ claves }) desde código; no hay ninguna vía por entorno ni por petición para cambiarlas.
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido } from './bd.js';
import { crearSesion, ponerCookie, origenValido, usuarioPublico, cerrarTodas } from './sesion.js';
import { aceptacionDe } from './legal.js';
import { avisar } from './correo.js';
import { cargar, permisosDe } from './ajustes.js';

const EMISORES = ['accounts.google.com', 'https://accounts.google.com'];
let clavesGoogle = null;
const clavesPorDefecto = () => (clavesGoogle ??= createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs')));

// Devuelve el payload verificado o lanza un error
export async function verificarCredencial(credencial, { claves, clientId }) {
  if (!clientId) throw new Error('Falta el client id');
  const { payload } = await jwtVerify(credencial, claves, {
    issuer: EMISORES,
    audience: clientId,
    algorithms: ['RS256'],
    clockTolerance: 30,
    requiredClaims: ['sub', 'exp', 'iat'],
  });
  if (payload.email_verified !== true && payload.email_verified !== 'true') throw new Error('Correo sin verificar');
  if (typeof payload.sub !== 'string' || !payload.sub || typeof payload.email !== 'string' || !payload.email) throw new Error('Faltan datos');
  return payload;
}

const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const fotoSegura = v => (typeof v === 'string' && v.length <= 1000 && /^https:\/\//.test(v) ? v : null);

export function crearManejadorGoogle({ claves, clientId } = {}) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') return metodoNoPermitido(res, 'POST');
    if (!origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
    const id = clientId ?? process.env.GOOGLE_CLIENT_ID;
    if (!id) return res.status(503).json({ error: 'El ingreso con Google no está configurado' });
    if (!sql) return sinBD(res);
    const b = cuerpo(req);
    const credencial = b && typeof b.credential === 'string' ? b.credential : '';
    if (!credencial || credencial.length > 4096) return res.status(400).json({ error: 'Falta la credencial' });

    let p;
    try { p = await verificarCredencial(credencial, { claves: claves ?? clavesPorDefecto(), clientId: id }); }
    catch { return res.status(401).json({ error: 'Credencial no válida' }); }

    try {
      await preparar();
      const email = texto(p.email, 320).toLowerCase(), nombre = texto(p.name, 200) || email.split('@')[0], foto = fotoSegura(p.picture);
      let id, nuevo = false;
      const [ya] = await sql`SELECT id FROM usuarios WHERE google_sub = ${p.sub}`;
      if (ya) {
        // Mientras no llene su perfil, el nombre y el correo siguen a Google; la foto, mientras no suba una propia
        id = ya.id;
        await sql`UPDATE usuarios SET
            email = CASE WHEN perfil_completo THEN email ELSE ${email} END,
            nombre = CASE WHEN perfil_completo THEN nombre ELSE ${nombre} END,
            foto = CASE WHEN foto_propia THEN foto ELSE ${foto} END,
            ultimo_ingreso = now()
          WHERE id = ${id}`;
      } else {
        // ¿Ya hay una cuenta con usuario y contraseña con este correo? Google demuestra que el correo es suyo: se unen.
        const [otra] = await sql`SELECT id, email_verificado FROM usuarios WHERE google_sub IS NULL AND lower(email) = ${email} ORDER BY id LIMIT 1`;
        if (otra) {
          id = otra.id;
          if (!otra.email_verificado) {
            // Nadie había confirmado ese correo: pudo crearla otra persona. Su contraseña y sus sesiones dejan de valer.
            await sql`UPDATE usuarios SET clave_hash = NULL, perfil_completo = false WHERE id = ${id}`;
            await sql`DELETE FROM aceptaciones WHERE usuario_id = ${id}`;     // las políticas las acepta quien es dueño del correo
            await cerrarTodas(id);
          }
          await sql`UPDATE usuarios SET google_sub = ${p.sub}, email_verificado = true,
              foto = CASE WHEN foto_propia THEN foto ELSE ${foto} END, ultimo_ingreso = now() WHERE id = ${id}`;
        } else {
          const [f] = await sql`
            INSERT INTO usuarios (google_sub, email, nombre, foto, email_verificado) VALUES (${p.sub}, ${email}, ${nombre}, ${foto}, true)
            ON CONFLICT (google_sub) DO UPDATE SET ultimo_ingreso = now()
            RETURNING id, (xmax = 0) AS nuevo`;
          id = f.id; nuevo = f.nuevo;
        }
      }
      const [u] = await sql`SELECT id, nombre, email, foto, rol, estado, usuario, perfil_completo, email_verificado, google_sub,
          (clave_hash IS NOT NULL) AS clave_hash FROM usuarios WHERE id = ${id}`;
      if (u.estado !== 'activo') return res.status(403).json({ error: 'Esta cuenta está suspendida. Si crees que es un error, escríbenos en Soporte, al pie de la página.' });
      const token = await crearSesion(u.id);
      ponerCookie(req, res, token);
      await cargar();
      if (nuevo) await avisar('bienvenida', u.id, { enlace: '/#/ruta' });
      u.politicas_al_dia = (await aceptacionDe(u.id)).alDia;
      const usuario = usuarioPublico(u);
      return res.status(200).json({ usuario: { ...usuario, permisos: permisosDe(usuario.rol) } });
    } catch (e) { return fallo(res, 'auth/google', e); }
  };
}
