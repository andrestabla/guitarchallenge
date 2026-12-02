// POST /api/auth/salir → borra la sesión y la cookie
import { sql, sinBD, fallo, metodoNoPermitido } from '../_lib/bd.js';
import { cerrarSesion, borrarCookie, origenValido } from '../_lib/sesion.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return metodoNoPermitido(res, 'POST');
  if (!origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  borrarCookie(req, res);
  if (!sql) return sinBD(res);
  try {
    await cerrarSesion(req);
    return res.status(200).json({ ok: true });
  } catch (e) { return fallo(res, 'auth/salir', e); }
}
