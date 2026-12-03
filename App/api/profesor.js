// Clases: un profesor crea clases con un código; sus estudiantes se unen con él.
//   GET  ?r=clases                     → clases del profesor (admin: todas)
//   POST ?r=clase { nombre }           → crea una clase                      (permiso crear_clases)
//   POST ?r=clase_borrar { id }
//   GET  ?r=clase&id                   → estudiantes con su avance           (permiso ver_avance)
//   POST ?r=quitar { clase, usuario }  → saca a un estudiante de la clase
//   POST ?r=mensaje { clase, asunto, texto, correo }  → aviso en la app y, si se permite, correo
//   GET  ?r=mis_clases                 → clases a las que pertenece quien pregunta
//   GET  ?r=ver&codigo                 → nombre de la clase y del profesor, para confirmar antes de unirse
//   POST ?r=unirse { codigo } · POST ?r=salir { clase }
import { randomInt } from 'node:crypto';
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido, anotar } from './_lib/bd.js';
import { usuarioDeSesion, origenValido } from './_lib/sesion.js';
import { cargar, puede } from './_lib/ajustes.js';
import { crearLote, procesarLote, correoListo, plantilla } from './_lib/correo.js';

const error = (status, msg) => Object.assign(new Error(msg), { status });
const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const ID = v => (/^\d{1,18}$/.test(String(v ?? '')) ? String(v) : null);
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const nuevoCodigo = () => Array.from({ length: 6 }, () => LETRAS[randomInt(LETRAS.length)]).join('');
const esProfe = u => u.rol === 'profesor' || u.rol === 'admin';

async function claseDe(id, yo) {
  const [c] = await sql`SELECT c.*, p.nombre AS profesor FROM clases c JOIN usuarios p ON p.id = c.profesor_id WHERE c.id = ${id}::bigint`;
  if (!c || (yo.rol !== 'admin' && String(c.profesor_id) !== String(yo.id))) throw error(404, 'No encontramos esa clase');
  return c;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return metodoNoPermitido(res, 'GET, POST');
  if (req.method === 'POST' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return sinBD(res);
  const r = String(req.query?.r || ''), q = req.query || {}, b = req.method === 'POST' ? (cuerpo(req) || {}) : {};
  try {
    await preparar(); await cargar();
    const yo = await usuarioDeSesion(req);
    if (!yo) return res.status(401).json({ error: 'Inicia sesión' });
    const ok = d => res.status(200).json(d);

    // ---- Lo de cualquier estudiante ----
    if (r === 'mis_clases') return ok({ clases: await sql`SELECT c.id::text, c.nombre, p.nombre AS profesor, m.unida FROM clase_miembros m JOIN clases c ON c.id = m.clase_id JOIN usuarios p ON p.id = c.profesor_id WHERE m.usuario_id = ${yo.id}::bigint ORDER BY m.unida DESC` });
    if (r === 'ver') {
      const codigo = texto(q.codigo, 12).toUpperCase();
      const [c] = await sql`SELECT c.id::text, c.nombre, p.nombre AS profesor, EXISTS (SELECT 1 FROM clase_miembros m WHERE m.clase_id = c.id AND m.usuario_id = ${yo.id}::bigint) AS dentro FROM clases c JOIN usuarios p ON p.id = c.profesor_id WHERE c.codigo = ${codigo}`;
      if (!c) throw error(404, 'No hay ninguna clase con ese código');
      return ok({ clase: c });
    }
    if (r === 'unirse' && req.method === 'POST') {
      if (!puede(yo, 'unirse_clases')) throw error(403, 'Pídele a tu profesor que te agregue a la clase');
      const codigo = texto(b.codigo, 12).toUpperCase();
      const [c] = await sql`SELECT id, nombre, profesor_id FROM clases WHERE codigo = ${codigo}`;
      if (!c) throw error(404, 'No hay ninguna clase con ese código');
      await sql`INSERT INTO clase_miembros (clase_id, usuario_id) VALUES (${c.id}, ${yo.id}::bigint) ON CONFLICT DO NOTHING`;
      return ok({ ok: true, clase: { id: String(c.id), nombre: c.nombre } });
    }
    if (r === 'salir' && req.method === 'POST') {
      await sql`DELETE FROM clase_miembros WHERE clase_id = ${ID(b.clase)}::bigint AND usuario_id = ${yo.id}::bigint`;
      return ok({ ok: true });
    }

    // ---- Lo del profesor ----
    if (!esProfe(yo)) return res.status(403).json({ error: 'Esta sección es para profesores' });
    if (r === 'clases' && req.method === 'GET') {
      const clases = await sql`
        SELECT c.id::text, c.nombre, c.codigo, c.creada, p.nombre AS profesor,
          (SELECT count(*) FROM clase_miembros m WHERE m.clase_id = c.id)::int AS estudiantes,
          (SELECT count(DISTINCT a.usuario_id) FROM avance a JOIN clase_miembros m ON m.usuario_id = a.usuario_id AND m.clase_id = c.id WHERE a.actualizado > now() - interval '7 days')::int AS activos
        FROM clases c JOIN usuarios p ON p.id = c.profesor_id
        WHERE ${yo.rol === 'admin'} OR c.profesor_id = ${yo.id}::bigint ORDER BY c.creada DESC`;
      return ok({ clases, permisos: { crear: puede(yo, 'crear_clases'), avance: puede(yo, 'ver_avance'), app: puede(yo, 'mensajes_app'), correo: puede(yo, 'mensajes_correo') && correoListo() } });
    }
    if (r === 'clase' && req.method === 'POST') {
      if (!puede(yo, 'crear_clases')) throw error(403, 'Tu rol no permite crear clases');
      const nombre = texto(b.nombre, 80);
      if (!nombre) throw error(400, 'Ponle un nombre a la clase');
      for (let i = 0; i < 5; i++) {
        try {
          const [c] = await sql`INSERT INTO clases (profesor_id, nombre, codigo) VALUES (${yo.id}::bigint, ${nombre}, ${nuevoCodigo()}) RETURNING id::text, nombre, codigo`;
          await anotar(yo.id, 'clase.crear', { id: c.id });
          return ok({ clase: c });
        } catch (e) { if (!/unique|duplicate/i.test(e.message)) throw e; }
      }
      throw error(500, 'No se pudo generar el código');
    }
    if (r === 'clase_borrar' && req.method === 'POST') {
      const c = await claseDe(ID(b.id), yo);
      await sql`DELETE FROM clases WHERE id = ${c.id}`; await anotar(yo.id, 'clase.borrar', { id: String(c.id) });
      return ok({ ok: true });
    }
    if (r === 'clase' && req.method === 'GET') {
      const c = await claseDe(ID(q.id), yo);
      const verAvance = puede(yo, 'ver_avance');
      const estudiantes = await sql`
        SELECT u.id::text, u.nombre, u.email, u.foto, m.unida,
          coalesce(av.n, 0)::int AS lecciones, coalesce(av.puas, 0)::int AS puas, av.ultima, av.ultima_leccion
        FROM clase_miembros m JOIN usuarios u ON u.id = m.usuario_id
        LEFT JOIN LATERAL (SELECT count(*) FILTER (WHERE a.superada_en IS NOT NULL) AS n, sum(a.puas) FILTER (WHERE a.superada_en IS NOT NULL) AS puas, max(a.actualizado) AS ultima,
            (SELECT leccion FROM avance x WHERE x.usuario_id = u.id ORDER BY x.leccion DESC LIMIT 1) AS ultima_leccion
          FROM avance a WHERE a.usuario_id = u.id) av ON ${verAvance}
        WHERE m.clase_id = ${c.id} ORDER BY u.nombre`;
      let detalle = {};
      if (verAvance && estudiantes.length) {
        const filas = await sql`SELECT usuario_id::text AS u, leccion, puas FROM avance WHERE usuario_id = ANY(${estudiantes.map(e => e.id)}::bigint[]) AND superada_en IS NOT NULL`;
        for (const f of filas) (detalle[f.u] ??= {})[f.leccion] = f.puas;
      }
      return ok({ clase: { id: String(c.id), nombre: c.nombre, codigo: c.codigo, profesor: c.profesor, creada: c.creada }, estudiantes, detalle, verAvance });
    }
    if (r === 'quitar' && req.method === 'POST') {
      const c = await claseDe(ID(b.clase), yo);
      await sql`DELETE FROM clase_miembros WHERE clase_id = ${c.id} AND usuario_id = ${ID(b.usuario)}::bigint`;
      return ok({ ok: true });
    }
    if (r === 'mensaje' && req.method === 'POST') {
      const c = await claseDe(ID(b.clase), yo);
      const asunto = texto(b.asunto, 140), mensaje = texto(b.texto, 4000);
      if (!asunto || !mensaje) throw error(400, 'Escribe el asunto y el mensaje');
      const conCorreo = !!b.correo && puede(yo, 'mensajes_correo') && correoListo();
      if (!puede(yo, 'mensajes_app') && !conCorreo) throw error(403, 'Tu rol no permite enviar mensajes');
      const canal = conCorreo ? (puede(yo, 'mensajes_app') ? 'ambos' : 'correo') : 'app';
      // Se usa la plantilla «Mensaje de un profesor» (editable en el panel) con el texto del profesor dentro
      const p = await plantilla('mensaje_profesor');
      const vars = { profesor: yo.nombre, clase: c.nombre, mensaje };
      const llenar = t => t.replace(/\{\{\s*(profesor|clase|mensaje)\s*\}\}/g, (m, k) => vars[k].replace(/\{\{/g, '{ {'));
      const r2 = await crearLote({ asunto, cuerpo: llenar(p?.cuerpo || mensaje), canal, plantilla: 'mensaje_profesor', segmento: { clase: String(c.id) }, por: yo.id, de: `${yo.nombre} · ${c.nombre}` });
      if (r2.correos) await procesarLote(r2.lote, 60);
      await anotar(yo.id, 'clase.mensaje', { clase: String(c.id), canal, app: r2.app, correos: r2.correos });
      return ok({ ok: true, app: r2.app, correos: r2.correos });
    }
    return res.status(404).json({ error: 'Ruta desconocida' });
  } catch (e) {
    if (e.status && e.status < 600) return res.status(e.status).json({ error: e.message });
    return fallo(res, `profesor ${r}`, e);
  }
}
