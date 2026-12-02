// GET /api/auth/yo → { usuario } con sesión, o 401 { usuario: null }
import { sql, sinBD, fallo, metodoNoPermitido } from '../_lib/bd.js';
import { usuarioDeSesion } from '../_lib/sesion.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return metodoNoPermitido(res, 'GET');
  if (!sql) return sinBD(res);
  try {
    const usuario = await usuarioDeSesion(req);
    return usuario ? res.status(200).json({ usuario }) : res.status(401).json({ usuario: null });
  } catch (e) { return fallo(res, 'auth/yo', e); }
}
