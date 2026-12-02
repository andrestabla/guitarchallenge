// GET /api/auth/yo → { usuario } con sesión, o 401 { usuario: null }
// DELETE /api/auth/yo → borra la cuenta: el usuario, sus sesiones y su avance (en cascada)
import { sql, sinBD, fallo, metodoNoPermitido } from '../_lib/bd.js';
import { usuarioDeSesion, borrarCookie, origenValido } from '../_lib/sesion.js';
import { cargar, permisosDe } from '../_lib/ajustes.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'DELETE') return metodoNoPermitido(res, 'GET, DELETE');
  if (req.method === 'DELETE' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return sinBD(res);
  try {
    const usuario = await usuarioDeSesion(req);
    if (req.method === 'GET') { if (!usuario) return res.status(401).json({ usuario: null }); await cargar(); return res.status(200).json({ usuario: { ...usuario, permisos: permisosDe(usuario.rol) } }); }
    if (!usuario) return res.status(401).json({ error: 'Sin sesión' });
    if (usuario.rol === 'admin' && (await sql`SELECT count(*)::int AS n FROM usuarios WHERE rol = 'admin'`)[0].n <= 1)
      return res.status(400).json({ error: 'Eres la única cuenta de administración: dale el rol a otra persona antes de borrar la tuya.' });
    await sql`DELETE FROM usuarios WHERE id = ${usuario.id}`;
    borrarCookie(req, res);
    return res.status(200).json({ ok: true });
  } catch (e) { return fallo(res, 'auth/yo', e); }
}
