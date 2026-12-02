// Avance del estudiante en Postgres (Neon), ligado a su cuenta de Google. Requiere sesión (cookie gc_sesion).
//   GET  /api/progreso  → { lecciones: { "1.01": { puas, puntaje, fecha } } }
//   POST /api/progreso  { leccion, puas, puntaje, fecha }      → { ok: true, aceptadas }
//   POST /api/progreso  { lecciones: { "1.01": {...}, ... } }  → { ok: true, aceptadas }   (hasta 200 lecciones)
// Se guarda solo la mejor marca de cada lección: más púas o, con las mismas púas, mayor puntaje.
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido } from './_lib/bd.js';
import { usuarioDeSesion, origenValido } from './_lib/sesion.js';
import { accesoDe, esLibre, pasarelas, prepararAportes } from './_lib/aportes.js';
import { verTodaLaRuta } from './_lib/ajustes.js';

const LECCION = /^[1-4]\.\d{2}$/, FECHA = /^\d{4}-\d{2}-\d{2}$/, MAX_LOTE = 200;

// Normaliza una marca; devuelve null si no es válida
function marca(leccion, d) {
  if (!d || typeof d !== 'object') return null;
  const lec = String(leccion || ''), puas = Number(d.puas);
  if (!LECCION.test(lec) || ![1, 2, 3].includes(puas)) return null;
  const puntaje = Math.round(Math.min(1, Math.max(0, Number(d.puntaje) || 0)) * 100) / 100;
  const f = String(d.fecha || '');
  const fecha = FECHA.test(f) && !Number.isNaN(Date.parse(f)) ? f : new Date().toISOString().slice(0, 10);
  return { lec, puas, puntaje, fecha };
}

async function guardar(usuarioId, marcas) {
  if (!marcas.length) return;
  await sql`
    INSERT INTO avance (usuario_id, leccion, puas, puntaje, fecha)
    SELECT ${usuarioId}::bigint, m.leccion, m.puas, m.puntaje, m.fecha
    FROM unnest(${marcas.map(m => m.lec)}::text[], ${marcas.map(m => m.puas)}::smallint[],
                ${marcas.map(m => m.puntaje)}::real[], ${marcas.map(m => m.fecha)}::date[]) AS m(leccion, puas, puntaje, fecha)
    ON CONFLICT (usuario_id, leccion) DO UPDATE
      SET puas = EXCLUDED.puas, puntaje = EXCLUDED.puntaje, fecha = EXCLUDED.fecha, actualizado = now()
      WHERE avance.puas < EXCLUDED.puas OR (avance.puas = EXCLUDED.puas AND avance.puntaje < EXCLUDED.puntaje)`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return metodoNoPermitido(res, 'GET, POST');
  if (req.method === 'POST' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return sinBD(res);
  try {
    await preparar(); await prepararAportes();
    const usuario = await usuarioDeSesion(req);
    if (!usuario) return res.status(401).json({ error: 'Inicia sesión para guardar tu progreso' });

    if (req.method === 'GET') {
      const filas = await sql`SELECT leccion, puas, puntaje, to_char(fecha, 'YYYY-MM-DD') AS fecha FROM avance WHERE usuario_id = ${usuario.id}::bigint`;
      const lecciones = {};
      for (const f of filas) lecciones[f.leccion] = { puas: f.puas, puntaje: Math.round(Number(f.puntaje) * 100) / 100, fecha: f.fecha };
      return res.status(200).json({ lecciones });
    }

    const b = cuerpo(req);
    if (!b || typeof b !== 'object') return res.status(400).json({ error: 'Cuerpo no válido' });
    let marcas;
    if (b.lecciones !== undefined) {
      if (!b.lecciones || typeof b.lecciones !== 'object' || Array.isArray(b.lecciones)) return res.status(400).json({ error: 'Lecciones no válidas' });
      const entradas = Object.entries(b.lecciones);
      if (entradas.length > MAX_LOTE) return res.status(400).json({ error: `Máximo ${MAX_LOTE} lecciones por envío` });
      marcas = entradas.map(([lec, d]) => marca(lec, d)).filter(Boolean);     // las entradas no válidas se ignoran
    } else {
      const m = marca(b.leccion, b);
      if (!m) return res.status(400).json({ error: 'Datos no válidos' });
      marcas = [m];
    }
    // Desde la 1.11 solo se guarda el avance con un aporte vigente
    if (pasarelas().length && !verTodaLaRuta(usuario) && marcas.some(m => !esLibre(m.lec)) && !(await accesoDe(usuario.id)).activo) marcas = marcas.filter(m => esLibre(m.lec));
    await guardar(usuario.id, marcas);
    return res.status(200).json({ ok: true, aceptadas: marcas.length });
  } catch (e) { return fallo(res, 'progreso', e); }
}
