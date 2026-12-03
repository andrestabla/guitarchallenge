// Avance del estudiante en Postgres (Neon), lección por lección y parte por parte. Requiere sesión (cookie gc_sesion).
//   GET  /api/progreso  → { lecciones: { "1.01": { puas, puntaje, fecha, pasos, intentos, practica, superada } } }
//   POST /api/progreso  { leccion, puas?, puntaje?, fecha?, pasos?, intentos?, practica? }  → { ok: true, aceptadas }
//   POST /api/progreso  { lecciones: { "1.01": {...}, ... } }                               → { ok: true, aceptadas }   (hasta 200)
// Nada se pierde: las partes (pasos) se suman, la validación se queda con la mejor marca (más púas o, con las mismas,
// mayor puntaje) y la práctica con el máximo. Una lección queda superada (superada_en) cuando tiene las cuatro partes:
// la definición está en js/progreso-reglas.js y es la misma que usa el navegador.
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido } from './_lib/bd.js';
import { usuarioDeSesion, origenValido } from './_lib/sesion.js';
import { accesoDe, esLibre, pasarelas, prepararAportes } from './_lib/aportes.js';
import { verTodaLaRuta } from './_lib/ajustes.js';
import { normalizar, ID_LECCION, PARTES } from '../js/progreso-reglas.js';

const MAX_LOTE = 200;
// Las partes que se guardan en «pasos»; la cuarta, «valida», es tener púas
const PASOS_PARA_SUPERAR = PARTES.filter(p => p !== 'valida');

// Normaliza una marca; devuelve null si no es válida
function marca(leccion, d) {
  const lec = String(leccion || '');
  if (!ID_LECCION.test(lec)) return null;
  const m = normalizar(d);
  return m ? { lec, ...m } : null;
}

async function guardar(usuarioId, marcas) {
  if (!marcas.length) return;
  const datos = JSON.stringify(marcas.map(m => ({ leccion: m.lec, puas: m.puas, puntaje: m.puntaje, fecha: m.fecha, pasos: m.pasos, intentos: m.intentos, practica: m.practica })));
  // Solo se escribe si la marca aporta algo (así «actualizado» mide actividad real)
  await sql`
    INSERT INTO avance AS a (usuario_id, leccion, puas, puntaje, fecha, pasos, intentos, practica)
    SELECT ${usuarioId}::bigint, m.leccion, m.puas, coalesce(m.puntaje, 0), coalesce(m.fecha, CURRENT_DATE), coalesce(m.pasos, '{}'::jsonb), coalesce(m.intentos, 0), m.practica
    FROM jsonb_to_recordset(${datos}::jsonb) AS m(leccion text, puas smallint, puntaje real, fecha date, pasos jsonb, intentos integer, practica real)
    ON CONFLICT (usuario_id, leccion) DO UPDATE SET
      puas    = CASE WHEN EXCLUDED.puas IS NOT NULL AND (a.puas IS NULL OR a.puas < EXCLUDED.puas OR (a.puas = EXCLUDED.puas AND a.puntaje < EXCLUDED.puntaje)) THEN EXCLUDED.puas ELSE a.puas END,
      puntaje = CASE WHEN EXCLUDED.puas IS NOT NULL AND (a.puas IS NULL OR a.puas < EXCLUDED.puas OR (a.puas = EXCLUDED.puas AND a.puntaje < EXCLUDED.puntaje)) THEN EXCLUDED.puntaje ELSE a.puntaje END,
      fecha   = CASE WHEN EXCLUDED.puas IS NOT NULL AND (a.puas IS NULL OR a.puas < EXCLUDED.puas OR (a.puas = EXCLUDED.puas AND a.puntaje < EXCLUDED.puntaje)) THEN EXCLUDED.fecha ELSE a.fecha END,
      pasos    = EXCLUDED.pasos || a.pasos,
      intentos = GREATEST(a.intentos, EXCLUDED.intentos),
      practica = GREATEST(a.practica, EXCLUDED.practica),
      actualizado = now()
    WHERE (EXCLUDED.puas IS NOT NULL AND (a.puas IS NULL OR a.puas < EXCLUDED.puas OR (a.puas = EXCLUDED.puas AND a.puntaje < EXCLUDED.puntaje)))
       OR NOT (a.pasos ?& ARRAY(SELECT jsonb_object_keys(EXCLUDED.pasos)))
       OR EXCLUDED.intentos > a.intentos
       OR EXCLUDED.practica > coalesce(a.practica, -1)`;
  // Superada: la primera vez que la lección tiene las cuatro partes
  await sql`
    UPDATE avance SET superada_en = now()
    WHERE usuario_id = ${usuarioId}::bigint AND leccion = ANY(${marcas.map(m => m.lec)}::text[])
      AND superada_en IS NULL AND puas IS NOT NULL AND pasos ?& ${PASOS_PARA_SUPERAR}::text[]`;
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
      const filas = await sql`
        SELECT leccion, puas, puntaje, to_char(fecha, 'YYYY-MM-DD') AS fecha, pasos, intentos, practica, superada_en IS NOT NULL AS superada
        FROM avance WHERE usuario_id = ${usuario.id}::bigint`;
      const lecciones = {};
      for (const f of filas) {
        const m = normalizar({ ...f, pasos: typeof f.pasos === 'string' ? JSON.parse(f.pasos) : f.pasos });
        if (m) lecciones[f.leccion] = { ...m, superada: !!f.superada };
      }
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
