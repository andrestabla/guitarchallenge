// Aportes de la cuenta.
//   GET  /api/aportes                                  → { libres, planes, pasarelas, acceso }   (acceso: null sin sesión)
//   POST /api/aportes { accion: 'iniciar', pasarela, plan } → { url }      lleva a la pasarela
//   POST /api/aportes { accion: 'confirmar', pasarela, id } → { acceso }   al volver de la pasarela
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido } from '../_lib/bd.js';
import { usuarioDeSesion, origenValido } from '../_lib/sesion.js';
import { pasarelas, accesoDe, iniciar, confirmar, prepararAportes } from '../_lib/aportes.js';
import { verTodaLaRuta } from '../_lib/ajustes.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return metodoNoPermitido(res, 'GET, POST');
  if (req.method === 'POST' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return req.method === 'GET' ? res.status(200).json({ libres: 10, planes: {}, pasarelas: [], acceso: null }) : sinBD(res);
  try {
    await preparar();
    const p = await prepararAportes();
    const planes = Object.fromEntries(Object.entries(p.planes).filter(([, x]) => x.activo !== false));
    const base = { libres: p.libres, planes, pasarelas: pasarelas() };
    const usuario = await usuarioDeSesion(req);
    if (req.method === 'GET') {
      const acceso = usuario ? await accesoDe(usuario.id) : null;
      if (acceso && !acceso.activo && verTodaLaRuta(usuario)) Object.assign(acceso, { activo: true, equipo: true });
      return res.status(200).json({ ...base, acceso });
    }
    if (!usuario) return res.status(401).json({ error: 'Entra con Google para hacer tu aporte' });
    const b = cuerpo(req) || {};
    if (b.accion === 'iniciar') {
      try { return res.status(200).json({ url: await iniciar(String(b.pasarela || ''), String(b.plan || ''), usuario) }); }
      catch (e) { if (e.status) return res.status(e.status).json({ error: e.message }); throw e; }
    }
    if (b.accion === 'confirmar') {
      await confirmar(String(b.pasarela || ''), String(b.id || ''), usuario);
      return res.status(200).json({ acceso: await accesoDe(usuario.id) });
    }
    return res.status(400).json({ error: 'Acción no válida' });
  } catch (e) { return fallo(res, 'aportes', e); }
}
