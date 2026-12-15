// Avance del estudiante en Postgres (Neon), lección por lección y parte por parte. Requiere sesión (cookie gc_sesion).
//   GET  /api/progreso  → { lecciones: { "1.01": { puas, puntaje, fecha, pasos, intentos, practica, superada } } }
//   POST /api/progreso  { leccion, puas?, puntaje?, fecha?, pasos?, intentos?, practica? }  → { ok: true, aceptadas, rechazadas }
//   POST /api/progreso  { lecciones: { "1.01": {...}, ... } }                               → { ok: true, aceptadas, rechazadas }   (hasta 200)
// rechazadas: ids que no se guardaron por necesitar un aporte vigente. El navegador las conserva y las vuelve a ofrecer.
// Nada se pierde: las partes (pasos) se suman, la validación se queda con la mejor marca (más púas o, con las mismas,
// mayor puntaje) y la práctica con el máximo. Una lección está superada (superada_en) cuando tiene todas sus partes,
// el video incluido si la lección lo tiene: la definición está en js/progreso-reglas.js y es la misma del navegador.
// superada_en se recalcula al guardar y al leer, así sigue la regla aunque cambie (por ejemplo, al publicar un video).
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido } from './_lib/bd.js';
import { usuarioDeSesion, origenValido } from './_lib/sesion.js';
import { accesoDe, esLibre, pasarelas, prepararAportes } from './_lib/aportes.js';
import { verTodaLaRuta, ajuste } from './_lib/ajustes.js';
import { normalizar, ID_LECCION, PARTES, idVideo } from '../js/progreso-reglas.js';
import { BASE } from '../js/contenido/indice.js';

const MAX_LOTE = 200;
// Las partes que se guardan en «pasos»; la cuarta, «valida», es tener púas
const PASOS_PARA_SUPERAR = PARTES.filter(p => p !== 'valida');

// Lecciones con video publicado, con la misma regla que la tarjeta de video de la lección:
// la lección tiene ficha de video (contenido o capa del panel) y un video de YouTube (asignado en el panel o en la ficha)
const FICHAS = new Map(BASE.flatMap(n => n.lecciones.map(l => [l.id, l.video || null])));
async function leccionesConVideo() {
  const fichas = new Map(FICHAS);
  const capa = await sql`SELECT substr(clave, 3) AS id, datos->'video' AS video FROM contenido WHERE clave LIKE 'l:%' AND datos ? 'video'`;
  for (const f of capa) fichas.set(f.id, (typeof f.video === 'string' ? JSON.parse(f.video) : f.video) || null);
  const asignados = ajuste('videos') || {};
  return [...fichas].filter(([id, v]) => v && (asignados[id] || idVideo(v.url))).map(([id]) => id);
}

// Pone superada_en donde la lección cumple la regla y lo quita donde ya no la cumple (lecciones: null = todas)
async function recalcular(usuarioId, lecciones = null) {
  const conVideo = await leccionesConVideo();
  await sql`
    UPDATE avance SET superada_en = CASE WHEN superada_en IS NULL THEN now() END
    WHERE usuario_id = ${usuarioId}::bigint AND (${lecciones}::text[] IS NULL OR leccion = ANY(${lecciones}::text[]))
      AND (superada_en IS NULL) = (puas IS NOT NULL AND pasos ?& ${PASOS_PARA_SUPERAR}::text[] AND (pasos ? 'video' OR NOT (leccion = ANY(${conVideo}::text[]))))`;
}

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
  await recalcular(usuarioId, marcas.map(m => m.lec));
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
      await recalcular(usuario.id);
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
    const rechazadas = [];
    if (pasarelas().length && !verTodaLaRuta(usuario) && marcas.some(m => !esLibre(m.lec)) && !(await accesoDe(usuario.id)).activo) {
      rechazadas.push(...marcas.filter(m => !esLibre(m.lec)).map(m => m.lec));
      marcas = marcas.filter(m => esLibre(m.lec));
    }
    await guardar(usuario.id, marcas);
    return res.status(200).json({ ok: true, aceptadas: marcas.length, rechazadas });
  } catch (e) { return fallo(res, 'progreso', e); }
}
