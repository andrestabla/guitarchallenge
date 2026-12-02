// GET /api/auth/yo → { usuario } con sesión, o 401 { usuario: null }
// DELETE /api/auth/yo → borra la cuenta: el usuario, sus sesiones y su avance (en cascada)
import { sql, sinBD, fallo, metodoNoPermitido } from '../_lib/bd.js';
import { usuarioDeSesion, borrarCookie, origenValido } from '../_lib/sesion.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'DELETE') return metodoNoPermitido(res, 'GET, DELETE');
  if (req.method === 'DELETE' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return sinBD(res);
  try {
    const usuario = await usuarioDeSesion(req);
    if (req.method === 'GET') return usuario ? res.status(200).json({ usuario }) : res.status(401).json({ usuario: null });
    if (!usuario) return res.status(401).json({ error: 'Sin sesión' });
    await sql`DELETE FROM usuarios WHERE id = ${usuario.id}`;
    borrarCookie(req, res);
    return res.status(200).json({ ok: true });
  } catch (e) { return fallo(res, 'auth/yo', e); }
}
