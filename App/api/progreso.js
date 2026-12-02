// Progreso de los estudiantes en Postgres (Neon). Sin cuentas: cada navegador tiene un identificador anónimo.
//   GET  /api/progreso   cabecera x-estudiante → { lecciones: { "1.01": { puas, puntaje, fecha } } }
//   POST /api/progreso   { estudiante, leccion, puas, puntaje, fecha } → { ok: true }
// Se guarda solo la mejor marca de cada lección.
import { neon } from '@neondatabase/serverless';

const URL_BD = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const sql = URL_BD ? neon(URL_BD) : null;
const ID = /^[a-z0-9]{8,40}$/i, LECCION = /^[1-4]\.\d{2}$/, FECHA = /^\d{4}-\d{2}-\d{2}$/;

let tablaLista = null;
const preparar = () => (tablaLista ??= sql`
  CREATE TABLE IF NOT EXISTS progreso (
    estudiante  text        NOT NULL,
    leccion     text        NOT NULL,
    puas        smallint    NOT NULL CHECK (puas BETWEEN 1 AND 3),
    puntaje     real        NOT NULL DEFAULT 0,
    fecha       date        NOT NULL DEFAULT CURRENT_DATE,
    actualizado timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (estudiante, leccion)
  )`.catch(e => { tablaLista = null; throw e; }));

function cuerpo(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return null; }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!sql) return res.status(503).json({ error: 'Sin base de datos configurada' });
  try {
    await preparar();
    if (req.method === 'GET') {
      const est = String(req.headers['x-estudiante'] || '');
      if (!ID.test(est)) return res.status(400).json({ error: 'Código no válido' });
      const filas = await sql`SELECT leccion, puas, puntaje, to_char(fecha, 'YYYY-MM-DD') AS fecha FROM progreso WHERE estudiante = ${est}`;
      const lecciones = {};
      for (const f of filas) lecciones[f.leccion] = { puas: f.puas, puntaje: Number(f.puntaje), fecha: f.fecha };
      return res.status(200).json({ lecciones });
    }
    if (req.method === 'POST') {
      const b = cuerpo(req);
      if (!b) return res.status(400).json({ error: 'Cuerpo no válido' });
      const est = String(b.estudiante || ''), lec = String(b.leccion || ''), puas = Number(b.puas);
      const puntaje = Math.min(1, Math.max(0, Number(b.puntaje) || 0));
      const fecha = FECHA.test(String(b.fecha || '')) ? b.fecha : new Date().toISOString().slice(0, 10);
      if (!ID.test(est) || !LECCION.test(lec) || ![1, 2, 3].includes(puas)) return res.status(400).json({ error: 'Datos no válidos' });
      await sql`
        INSERT INTO progreso (estudiante, leccion, puas, puntaje, fecha) VALUES (${est}, ${lec}, ${puas}, ${puntaje}, ${fecha})
        ON CONFLICT (estudiante, leccion) DO UPDATE SET puas = EXCLUDED.puas, puntaje = EXCLUDED.puntaje, fecha = EXCLUDED.fecha, actualizado = now()
        WHERE progreso.puas < EXCLUDED.puas OR (progreso.puas = EXCLUDED.puas AND progreso.puntaje < EXCLUDED.puntaje)`;
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Método no permitido' });
  } catch (e) {
    console.error('progreso', e);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}
