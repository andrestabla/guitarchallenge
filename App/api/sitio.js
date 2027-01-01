// Rutas públicas del sitio (una sola función para no pasar el límite de funciones de Vercel).
//   GET  /api/sitio?r=identidad              → identidad visual, aviso global, videos por lección, lecciones libres
//   GET  /api/sitio?r=contenido              → capa del panel sobre las lecciones del código { v, filas }
//   GET  /api/sitio?r=doc&t=privacidad|condiciones → versión publicada desde el panel (o null)
//   POST /api/sitio?r=v  { ruta, ref }        → analítica propia, sin cookies (204)
//   GET  /api/sitio?r=notificaciones          → { lista, sinLeer }         (con sesión)
//   POST /api/sitio?r=notificaciones { leer: [ids] | 'todas' }
//   GET  /api/sitio?r=soporte                 → { casos }                  (con sesión: los suyos)
//   GET  /api/sitio?r=soporte&id=&t=          → { caso, mensajes }         (con su sesión o con la clave del enlace)
//   POST /api/sitio?r=soporte { accion: 'crear', tipo, asunto, mensaje, ruta, nombre?, email? } → { id, clave }   (con o sin cuenta)
//   POST /api/sitio?r=soporte { accion: 'responder' | 'cerrar', id, t?, mensaje }              → { caso, mensajes }
//   GET  /api/sitio?r=soporte_claude          → { cola } · con &caso= → la conversación   (Authorization: Bearer <clave de la conexión>)
//   POST /api/sitio?r=soporte_claude { propuesta, hasta, situacion, diagnostico, correccion, respuesta } → deja la propuesta
//   GET|POST /api/sitio?r=baja&u=&t=          → deja de recibir correos masivos (enlace firmado)
//   GET  /api/sitio?r=tarea                   → tarea diaria de Vercel Cron (Authorization: Bearer CRON_SECRET)
import { createHash, timingSafeEqual } from 'node:crypto';
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido } from './_lib/bd.js';
import { usuarioDeSesion, origenValido } from './_lib/sesion.js';
import { cargar, ajuste, firmar } from './_lib/ajustes.js';
import { formato, avisar, procesarLote } from './_lib/correo.js';
import { capa } from './_lib/contenido.js';
import { ipDe } from './_lib/claves.js';
import { crearCaso, casosDe, verCaso, responderCaso, cerrarCaso, derivarPendientes } from './_lib/soporte.js';
import { atenderClaude } from './_lib/soporte-claude.js';

export const config = { maxDuration: 60 };

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios|node-fetch/i;
const RUTA = /^#?\/[\w./-]{0,80}$/;

async function identidad(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=300');
  if (sql) { await preparar(); await cargar(); }
  const id = ajuste('identidad');
  return res.status(200).json({ ...id, videos: ajuste('videos'), libres: ajuste('planes').libres });
}

async function contenido(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=20, stale-while-revalidate=300');
  if (!sql) return res.status(200).json({ v: 0, filas: [] });
  await preparar();
  return res.status(200).json(await capa());
}

async function documento(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=600');
  const tipo = String(req.query.t || '');
  if (!['privacidad', 'condiciones'].includes(tipo)) return res.status(404).json({ error: 'Documento desconocido' });
  if (!sql) return res.status(200).json({ documento: null });
  await preparar();
  const [d] = await sql`SELECT contenido, to_char(vigente, 'YYYY-MM-DD') AS vigente FROM documentos WHERE tipo = ${tipo} ORDER BY creado DESC LIMIT 1`;
  return res.status(200).json({ documento: d ? { html: formato(d.contenido, { base: '' }), vigente: d.vigente } : null });
}

async function visita(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return metodoNoPermitido(res, 'POST');
  const ua = String(req.headers['user-agent'] || '');
  if (!sql || BOT.test(ua) || !ua) return res.status(204).end();
  const b = cuerpo(req) || {};
  let ruta = String(b.ruta || '#/').split('?')[0];
  if (!RUTA.test(ruta)) return res.status(204).end();
  // El enlace de un caso de soporte puede llevar su clave: solo se cuenta la sección
  ruta = ruta.replace(/^#?\/soporte\/.*$/, '#/soporte').replace(/^#?\/(l\/[\d.]+)\/\w+$/, '#/$1').replace(/^\//, '#/').replace(/^#\/$/, '#/');
  let referente = null;
  try { const h = new URL(String(b.ref || '')).hostname.replace(/^www\./, ''); if (h && !/guitarchallenge\.org$|localhost/.test(h)) referente = h.slice(0, 80); } catch {}
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  const dia = new Date().toISOString().slice(0, 10);
  // Hash diario e irreversible: sirve para contar visitantes del día sin cookies y sin guardar la IP
  const visitante = createHash('sha256').update(`${process.env.CLAVE_CIFRADO || 'gc'}|${dia}|${ip}|${ua}`).digest('base64url').slice(0, 16);
  const dispositivo = /Mobi|Android|iPhone|iPod/i.test(ua) ? 'movil' : /iPad|Tablet/i.test(ua) ? 'tableta' : 'escritorio';
  const pais = String(req.headers['x-vercel-ip-country'] || '').slice(0, 2) || null;
  try {
    await preparar();
    // No se liga a la cuenta: la analítica es anónima aunque haya sesión
    await sql`INSERT INTO visitas (ruta, visitante, referente, dispositivo, pais) VALUES (${ruta}, ${visitante}, ${referente}, ${dispositivo}, ${pais})`;
  } catch (e) { console.error('visita', e); }
  return res.status(204).end();
}

async function notificaciones(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return metodoNoPermitido(res, 'GET, POST');
  if (req.method === 'POST' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return res.status(200).json({ lista: [], sinLeer: 0 });
  await preparar();
  const u = await usuarioDeSesion(req);
  if (!u) return res.status(401).json({ error: 'Sin sesión' });
  if (req.method === 'POST') {
    const b = cuerpo(req) || {};
    if (b.leer === 'todas') await sql`UPDATE notificaciones SET leida = now() WHERE usuario_id = ${u.id}::bigint AND leida IS NULL`;
    else if (Array.isArray(b.leer)) {
      const ids = b.leer.filter(x => /^\d+$/.test(String(x))).map(String).slice(0, 100);
      await sql`UPDATE notificaciones SET leida = now() WHERE usuario_id = ${u.id}::bigint AND id = ANY(${ids}::bigint[]) AND leida IS NULL`;
    }
  }
  const lista = await sql`SELECT id, titulo, cuerpo, enlace, de, leida, creada FROM notificaciones WHERE usuario_id = ${u.id}::bigint ORDER BY creada DESC LIMIT 30`;
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM notificaciones WHERE usuario_id = ${u.id}::bigint AND leida IS NULL`;
  return res.status(200).json({ lista: lista.map(f => ({ ...f, id: String(f.id) })), sinLeer: n });
}

async function soporte(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return metodoNoPermitido(res, 'GET, POST');
  if (req.method === 'POST' && !origenValido(req)) return res.status(403).json({ error: 'Origen no permitido' });
  if (!sql) return sinBD(res);
  await preparar(); await cargar();
  const yo = await usuarioDeSesion(req);
  try {
    if (req.method === 'GET') {
      if (req.query.id) return res.status(200).json(await verCaso({ yo, id: req.query.id, t: req.query.t }));
      return yo ? res.status(200).json(await casosDe(yo.id)) : res.status(401).json({ error: 'Sin sesión' });
    }
    const b = cuerpo(req) || {}, ip = ipDe(req);
    if (b.accion === 'crear') return res.status(200).json(await crearCaso({ yo, b, ip, ua: String(req.headers['user-agent'] || '') }));
    if (b.accion === 'responder') return res.status(200).json(await responderCaso({ yo, b, ip }));
    if (b.accion === 'cerrar') return res.status(200).json(await cerrarCaso({ yo, b }));
    return res.status(400).json({ error: 'Acción no válida' });
  } catch (e) {
    if (e.status && e.status < 600) return res.status(e.status).json({ error: e.message });
    throw e;
  }
}

// La sesión de Claude que prepara propuestas. Sin cookies: entra con la clave que se crea en el panel
async function soporteClaude(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') return metodoNoPermitido(res, 'GET, POST');
  if (!sql) return sinBD(res);
  await preparar();
  try { return res.status(200).json(await atenderClaude(req, { b: cuerpo(req) || {}, ip: ipDe(req) })); }
  catch (e) { if (e.status && e.status < 600) return res.status(e.status).json({ error: e.message }); throw e; }
}

const pagina = (titulo, texto) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title>
<link rel="stylesheet" href="/css/base.css"><link rel="stylesheet" href="/css/sitio.css"></head><body><main class="ancho legal"><article class="legal-cuerpo">
<p><img src="/img/marca/marca.svg" alt="" width="48" height="48"></p><h1>${titulo}</h1><p>${texto}</p><p><a class="btn" href="/">Volver a Guitar Challenge</a></p></article></main></body></html>`;

async function baja(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const u = String(req.query.u || ''), t = String(req.query.t || '');
  let ok = false;
  try { ok = /^\d+$/.test(u) && t.length === 32 && timingSafeEqual(Buffer.from(firmar('baja:' + u)), Buffer.from(t)); } catch {}
  if (!ok) { res.setHeader('Content-Type', 'text/html; charset=utf-8'); return res.status(400).send(pagina('Enlace no válido', 'Este enlace para dejar de recibir correos no es válido o está incompleto.')); }
  await preparar();
  await sql`UPDATE usuarios SET correos = false WHERE id = ${u}::bigint`;
  if (req.method === 'POST') return res.status(200).json({ ok: true });
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(pagina('Listo', 'Ya no te enviaremos correos masivos. Seguirás recibiendo solo los mensajes de tu cuenta, como la confirmación de un aporte.'));
}

// Tarea diaria: avisos de aportes por vencer, la cola de correos masivos que haya quedado pendiente
// y los casos de soporte que no llegaron al correo del equipo
async function tarea(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const secreto = process.env.CRON_SECRET || '';
  const llega = String(req.headers.authorization || '');
  if (!secreto || llega.length !== secreto.length + 7 || !timingSafeEqual(Buffer.from(llega), Buffer.from(`Bearer ${secreto}`))) return res.status(401).json({ error: 'No autorizado' });
  await preparar(); await cargar();
  const porVencer = await sql`
    SELECT id, usuario_id, plan, hasta FROM aportes
    WHERE estado = 'activo' AND renueva = false AND pasarela <> 'cortesia' AND aviso_vence IS NULL
      AND hasta BETWEEN now() AND now() + interval '3 days'`;
  for (const a of porVencer) {
    await avisar('aporte_por_vencer', a.usuario_id, { plan: ajuste('planes').planes[a.plan]?.nombre || a.plan, hasta: a.hasta, enlace: '/#/aportes' });
    await sql`UPDATE aportes SET aviso_vence = now() WHERE id = ${a.id}`;
  }
  const cola = await procesarLote(null, 300);
  const derivados = await derivarPendientes();
  await sql`DELETE FROM visitas WHERE fecha < now() - interval '400 days'`;
  return res.status(200).json({ ok: true, avisos: porVencer.length, derivados, ...cola });
}

export default async function handler(req, res) {
  const r = String(req.query?.r || '');
  try {
    if (r === 'identidad') return await identidad(req, res);
    if (r === 'doc') return await documento(req, res);
    if (r === 'contenido') return await contenido(req, res);
    if (r === 'v') return await visita(req, res);
    if (r === 'notificaciones') return await notificaciones(req, res);
    if (r === 'soporte') return await soporte(req, res);
    if (r === 'soporte_claude') return await soporteClaude(req, res);
    if (r === 'baja') return await baja(req, res);
    if (r === 'tarea') return await tarea(req, res);
    return res.status(404).json({ error: 'Ruta desconocida' });
  } catch (e) { return fallo(res, `sitio ${r}`, e); }
}
