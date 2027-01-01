// Soporte: casos y sugerencias de los usuarios, con o sin cuenta. Cada caso es una conversación.
//
//   De la persona (api/sitio.js):   crearCaso · casosDe · verCaso · responderCaso · cerrarCaso
//   Del equipo (api/admin.js):      registrarCaso · listaCasos · detalleCaso · accionCaso · porAtender
//   De la tarea diaria:             derivarPendientes
//
// Cada mensaje de una persona se deriva por correo al buzón del equipo (ajuste «soporte», editable en el panel). El caso se
// guarda antes de enviar: si el correo falla, el panel lo muestra y la tarea diaria lo reintenta.
// Quien escribe sin cuenta abre su caso con un enlace firmado (#/soporte/<id>/<clave>).
// Al borrar una cuenta se borran sus casos (en cascada).
import { timingSafeEqual } from 'node:crypto';
import { sql, anotar } from './bd.js';
import { ajuste, firmar } from './ajustes.js';
import { avisar, enviarCorreo, notificar, plantilla, renderizar, variables, textoPlano, correoListo } from './correo.js';
import { frenado, anotarIntento } from './claves.js';
import { limpiarCorreo, texto as linea } from './perfil.js';
import { estadoClaude, pedirPropuesta, pedirSiAutomatica, propuestaDe, marcarPropuesta, soltarPedida } from './soporte-claude.js';
import { TIPOS, ESTADOS, PRIORIDADES, MAX_ASUNTO, MAX_MENSAJE, tipoCorto } from '../../js/soporte-opciones.js';

const error = (status, msg) => Object.assign(new Error(msg), { status });
const claves = lista => lista.map(x => x[0]);
const ID = v => (/^\d{1,18}$/.test(String(v ?? '')) ? String(v) : null);

function parrafos(v, max = MAX_MENSAJE) {
  const t = typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').replace(/\n{3,}/g, '\n\n').trim() : '';
  if (!t) throw error(400, 'Escribe el mensaje');
  if (t.length > max) throw error(400, `El mensaje pasa de ${max} caracteres: acórtalo`);
  return t;
}
// Lo que escribe una persona va a un correo con formato: se le quita la posibilidad de crear botones, enlaces disfrazados o variables
const plano = t => String(t ?? '').replace(/\{(?=\{)/g, '{ ').replace(/\[(?=\[)/g, '[ ').replace(/\]\(/g, '] (').replace(/\*(?=\*)/g, '* ');

// Página desde la que escribió. Solo secciones conocidas: las rutas de los enlaces de un solo uso llevan una clave y no se guardan
const RUTA = /^#\/(ruta|nivel|l|cancionero|acordes|afinador|aportes|preguntas|perfil|clases|profesor)(\/[\w./-]{0,80})?$/;
// «Chrome 140 · Android 15», para encontrar las fallas que dependen del navegador
export function equipoDe(ua = '') {
  const v = re => re.exec(ua)?.[1];
  const nav = [[/Edg\w*\/(\d+)/, 'Edge'], [/OPR\/(\d+)/, 'Opera'], [/SamsungBrowser\/(\d+)/, 'Samsung Internet'], [/(?:Firefox|FxiOS)\/(\d+)/, 'Firefox'],
    [/(?:Chrome|CriOS)\/(\d+)/, 'Chrome'], [/Version\/(\d+)[\d.]* (?:Mobile\/\w+ )?Safari/, 'Safari']].find(([re]) => re.test(ua));
  const ios = v(/(?:iPhone )?OS (\d+)[_\d]* like Mac/), android = v(/Android (\d+)/);
  const so = ios ? `${/iPad/.test(ua) ? 'iPad' : 'iPhone'}, iOS ${ios}` : android ? `Android ${android}` : /CrOS/.test(ua) ? 'ChromeOS' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : null;
  return [nav && `${nav[1]} ${v(nav[0])}`, so].filter(Boolean).join(' · ') || null;
}

export const claveCaso = id => firmar('soporte:' + id);
function claveValida(id, t) {
  try { const a = Buffer.from(claveCaso(id)), b = Buffer.from(String(t || '')); return a.length === b.length && timingSafeEqual(a, b); } catch { return false; }
}
// Ruta del caso para quien lo escribió: con cuenta entra con su sesión; sin cuenta, con la clave
const rutaCaso = c => (c.usuario_id ? `/#/soporte/${c.id}` : `/#/soporte/${c.id}/${claveCaso(c.id)}`);

// ---------- Derivar al buzón del equipo ----------
// Envía un mensaje de una persona al correo del equipo y guarda en el mensaje el registro del envío. Nunca lanza.
async function derivar(c, m, primero) {
  try {
    const p = await plantilla('soporte_caso');
    const contexto = [`Tipo: ${tipoCorto(c.tipo)}`, primero ? null : 'Es una respuesta en un caso que ya existía', c.ruta && `Página: ${c.ruta}`, c.equipo && `Equipo: ${c.equipo}`, c.registrado ? 'Registrado desde administración' : c.usuario_id ? 'Con cuenta' : 'Sin cuenta']
      .filter(Boolean).map(x => `- ${x}`).join('\n');
    const r = renderizar(p.asunto, p.cuerpo, variables({ nombre: plano(c.nombre), email: c.email },
      { caso: String(c.id), asunto: plano(c.asunto), tipo: tipoCorto(c.tipo), mensaje: plano(m.texto), contexto, enlace: `/#/admin/soporte/${c.id}` }));
    const e = await enviarCorreo({ para: ajuste('soporte').correo, asunto: primero ? r.asunto : `Re: ${r.asunto}`, html: r.html, texto: r.texto, plantilla: 'soporte_caso', responderA: c.email });
    await sql`UPDATE soporte_mensajes SET envio_id = ${e.id} WHERE id = ${m.id}::bigint`;
    return e.ok;
  } catch (e) { console.error('derivar', c?.id, e); return false; }
}

// Mensajes que no salieron hacia el buzón del equipo en la última semana
export async function derivarPendientes(max = 50) {
  if (!correoListo()) return 0;
  const filas = await sql`
    SELECT m.id, m.texto, m.caso_id, c.usuario_id, c.nombre, c.email, c.tipo, c.asunto, c.ruta, c.equipo, c.registrado,
      NOT EXISTS (SELECT 1 FROM soporte_mensajes a WHERE a.caso_id = m.caso_id AND a.id < m.id) AS primero
    FROM soporte_mensajes m JOIN soporte_casos c ON c.id = m.caso_id LEFT JOIN envios e ON e.id = m.envio_id
    WHERE m.autor = 'usuario' AND m.creado > now() - interval '7 days' AND (e.id IS NULL OR e.estado = 'fallido')
    ORDER BY m.id LIMIT ${max}`;
  let n = 0;
  for (const f of filas) if (await derivar({ ...f, id: f.caso_id }, f, f.primero)) n++;
  return n;
}

// La campana de quienes administran. Sin el nombre ni el texto: el aviso puede durar más que el caso
async function avisarEquipo(c, primero) {
  try {
    await sql`INSERT INTO notificaciones (usuario_id, titulo, cuerpo, enlace, de)
      SELECT id, ${`${primero ? 'Caso nuevo' : 'Respuesta en el caso'} ${c.id}: ${tipoCorto(c.tipo)}`}, '', ${`/#/admin/soporte/${c.id}`}, 'Soporte'
      FROM usuarios WHERE rol = 'admin' AND estado = 'activo'`;
  } catch (e) { console.error('avisarEquipo', e); }
}

// Caso y mensaje en una sola sentencia: no puede quedar un caso vacío. Luego se deriva al buzón
async function guardarCaso(d, mensaje) {
  const [m] = await sql`
    WITH c AS (INSERT INTO soporte_casos (usuario_id, nombre, email, tipo, asunto, ruta, equipo, registrado, nuevo_equipo)
      VALUES (${d.usuario_id}::bigint, ${d.nombre}, ${d.email}, ${d.tipo}, ${d.asunto}, ${d.ruta}, ${d.equipo}, ${d.registrado}::bigint, ${!d.registrado}) RETURNING id)
    INSERT INTO soporte_mensajes (caso_id, autor, texto) SELECT id, 'usuario', ${mensaje} FROM c RETURNING id, caso_id, texto`;
  const c = { ...d, id: String(m.caso_id) };
  await derivar(c, m, true);
  await pedirSiAutomatica(c.id);
  return c;
}
function limpiarAsunto(v) {
  const t = linea(v, MAX_ASUNTO).replace(/[\u0000-\u001f\u007f]/g, '');
  if (t.length < 3) throw error(400, 'Escribe un asunto');
  return t;
}

// ---------- La persona ----------
export async function crearCaso({ yo, b, ip, ua }) {
  if (b.web) throw error(400, 'No pudimos recibir el mensaje. Recarga la página e inténtalo de nuevo.');        // campo trampa: solo lo llenan los robots
  if (b.conCuenta && !yo) throw error(401, 'Tu sesión se cerró. Entra de nuevo para enviar el caso: lo que escribiste queda guardado en esta pestaña.');
  const tipo = claves(TIPOS).find(k => k === b.tipo);
  if (!tipo) throw error(400, 'Elige de qué se trata');
  const nombre = yo ? yo.nombre || yo.email : linea(b.nombre, 100);
  if (!nombre) throw error(400, 'Escribe tu nombre');
  const email = yo && !linea(b.email, 254) ? yo.email : limpiarCorreo(b.email);      // con cuenta, el suyo salvo que escriba otro
  const asunto = limpiarAsunto(b.asunto);
  const mensaje = parrafos(b.mensaje);
  const freno = yo ? `soporte:u:${yo.id}` : `soporte:ip:${ip}`;
  if (await frenado(freno, yo ? 10 : 5, 60)) throw error(429, 'Recibimos varios mensajes tuyos en la última hora. Inténtalo más tarde.');
  await anotarIntento(freno);
  const ruta = typeof b.ruta === 'string' && RUTA.test(b.ruta) ? b.ruta : null;
  const equipo = tipo === 'problema' ? equipoDe(ua) : null;
  const c = await guardarCaso({ usuario_id: yo?.id ?? null, nombre, email, tipo, asunto, ruta, equipo, registrado: null }, mensaje);
  await avisarEquipo(c, true);
  // La confirmación por correo va solo a cuentas con el correo confirmado: así nadie usa el formulario para escribirle a otra persona
  if (yo?.emailVerificado) await avisar('soporte_recibido', yo.id, { caso: c.id, asunto: plano(asunto), mensaje: plano(mensaje), enlace: rutaCaso(c) });
  let clave = null;
  if (!yo) { try { clave = claveCaso(c.id); } catch (e) { console.error('claveCaso', e.message); } }
  return { id: c.id, clave };
}

export async function casosDe(usuarioId) {
  const filas = await sql`SELECT id::text, tipo, asunto, estado, nuevo_usuario AS nuevo, creado, actualizado FROM soporte_casos
    WHERE usuario_id = ${usuarioId}::bigint ORDER BY actualizado DESC LIMIT 100`;
  return { casos: filas };
}

// El caso, si quien lo pide es su dueño o trae la clave del enlace. Responde lo mismo si no existe o no es suyo
async function casoDe({ yo, id, t }) {
  const [c] = ID(id) ? await sql`SELECT * FROM soporte_casos WHERE id = ${ID(id)}::bigint` : [];
  const suyo = c && (c.usuario_id ? yo && String(c.usuario_id) === String(yo.id) : claveValida(c.id, t));
  if (!suyo) throw error(404, 'No encontramos ese caso. Entra con la cuenta que lo envió o abre el enlace que te mandamos por correo.');
  return c;
}
async function vistaCaso(c) {
  const mensajes = await sql`SELECT id::text, autor, texto, creado FROM soporte_mensajes WHERE caso_id = ${c.id}::bigint AND autor <> 'nota' ORDER BY id`;
  return { caso: { id: String(c.id), tipo: c.tipo, asunto: c.asunto, estado: c.estado, creado: c.creado }, mensajes };
}
export async function verCaso(q) {
  const c = await casoDe(q);
  if (c.nuevo_usuario) await sql`UPDATE soporte_casos SET nuevo_usuario = false WHERE id = ${c.id}::bigint`;
  return vistaCaso(c);
}
export async function responderCaso({ yo, b, ip }) {
  const c = await casoDe({ yo, id: b.id, t: b.t });
  const mensaje = parrafos(b.mensaje);
  const freno = yo ? `soporte-r:u:${yo.id}` : `soporte-r:ip:${ip}`;
  if (await frenado(freno, 30, 60)) throw error(429, 'Recibimos varios mensajes tuyos en la última hora. Inténtalo más tarde.');
  await anotarIntento(freno);
  const [m] = await sql`INSERT INTO soporte_mensajes (caso_id, autor, texto) VALUES (${c.id}::bigint, 'usuario', ${mensaje}) RETURNING id, texto`;
  // Una respuesta siempre devuelve el caso al equipo, aunque estuviera cerrado. Si ya lo estaban trabajando, sigue en proceso
  const [n] = await sql`UPDATE soporte_casos SET estado = CASE WHEN estado = 'proceso' THEN 'proceso' ELSE 'abierto' END, cerrado = NULL,
    nuevo_equipo = true, nuevo_usuario = false, actualizado = now() WHERE id = ${c.id}::bigint RETURNING *`;
  await derivar({ ...n, id: String(n.id) }, m, false);
  await avisarEquipo(n, false);
  await pedirSiAutomatica(c.id);
  return vistaCaso(n);
}
export async function cerrarCaso({ yo, b }) {
  const c = await casoDe({ yo, id: b.id, t: b.t });
  const [n] = await sql`UPDATE soporte_casos SET estado = 'cerrado', cerrado = coalesce(cerrado, now()), nuevo_usuario = false, actualizado = now() WHERE id = ${c.id}::bigint RETURNING *`;
  return vistaCaso(n);
}

// ---------- El equipo ----------
export async function porAtender() {
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM soporte_casos WHERE estado IN ('abierto', 'proceso')`;
  return n;
}

// Un caso que llegó por otro medio (un correo, una red social). A la persona no se le envía nada hasta que se le responda
export async function registrarCaso(b, yo) {
  const tipo = claves(TIPOS).find(k => k === b.tipo);
  if (!tipo) throw error(400, 'Elige el tipo de caso');
  const nombre = linea(b.nombre, 100);
  if (!nombre) throw error(400, 'Escribe el nombre de la persona');
  const email = limpiarCorreo(b.email), asunto = limpiarAsunto(b.asunto), mensaje = parrafos(b.mensaje);
  const pagina = linea(b.ruta, 100), ruta = /^\d\.\d{2}$/.test(pagina) ? `#/l/${pagina}` : pagina || null;
  if (ruta && !RUTA.test(ruta)) throw error(400, 'La página debe ser el número de una lección (1.14) o una ruta del sitio (#/cancionero)');
  const c = await guardarCaso({ usuario_id: null, nombre, email, tipo, asunto, ruta, equipo: null, registrado: yo.id }, mensaje);
  await anotar(yo.id, 'soporte.registrar', { caso: c.id });
  return { id: c.id };
}

export async function listaCasos(q) {
  const t = linea(q.q, 80), busca = t ? `%${t.replace(/[%_\\]/g, m => '\\' + m)}%` : null;
  const numero = /^#?\d{1,18}$/.test(t) ? t.replace('#', '') : null;
  const estado = q.estado === 'pendientes' || claves(ESTADOS).includes(q.estado) ? q.estado : null;
  const tipo = claves(TIPOS).includes(q.tipo) ? q.tipo : null, prioridad = claves(PRIORIDADES).includes(q.prioridad) ? q.prioridad : null;
  const pag = Math.max(0, Math.min(1000, Number(q.pag) || 0)), tam = 40;
  const filas = await sql`
    SELECT c.id::text, c.usuario_id::text, c.nombre, c.email, c.tipo, c.asunto, c.estado, c.prioridad, c.nuevo_equipo AS nuevo, c.creado, c.actualizado,
      (SELECT count(*) FROM soporte_mensajes m WHERE m.caso_id = c.id AND m.autor <> 'nota')::int AS mensajes,
      (c.estado <> 'cerrado' AND EXISTS (SELECT 1 FROM soporte_mensajes m LEFT JOIN envios e ON e.id = m.envio_id WHERE m.caso_id = c.id AND m.autor <> 'nota'
        AND (e.id IS NULL OR e.estado IN ('fallido', 'rebotado', 'rechazado')))) AS sin_entregar,
      count(*) OVER ()::int AS total
    FROM soporte_casos c
    WHERE (${estado}::text IS NULL OR c.estado = ${estado} OR (${estado} = 'pendientes' AND c.estado IN ('abierto', 'proceso')))
      AND (${tipo}::text IS NULL OR c.tipo = ${tipo}) AND (${prioridad}::text IS NULL OR c.prioridad = ${prioridad})
      AND (${busca}::text IS NULL OR c.asunto ILIKE ${busca} OR c.nombre ILIKE ${busca} OR c.email ILIKE ${busca} OR c.id = ${numero}::bigint
        OR EXISTS (SELECT 1 FROM soporte_mensajes m WHERE m.caso_id = c.id AND m.texto ILIKE ${busca}))
    ORDER BY (c.estado IN ('abierto', 'proceso')) DESC, CASE c.prioridad WHEN 'alta' THEN 0 WHEN 'normal' THEN 1 ELSE 2 END, c.actualizado DESC
    LIMIT ${tam} OFFSET ${pag * tam}`;
  const conteo = await sql`SELECT estado AS k, count(*)::int AS n FROM soporte_casos GROUP BY estado`;
  return { casos: filas.map(({ total, ...f }) => f), total: filas[0]?.total || 0, pag, tam, conteo: Object.fromEntries(conteo.map(f => [f.k, f.n])),
    correo: ajuste('soporte').correo, correoListo: correoListo(), claude: await estadoClaude() };
}

// cuenta_posible: escribió sin sesión, pero hay una cuenta con ese correo. Puede ser suya; no está comprobado
export async function detalleCaso(id) {
  if (!ID(id)) throw error(400, 'Falta el caso');
  const [c] = await sql`
    SELECT c.id::text, c.usuario_id::text, c.nombre, c.email, c.tipo, c.asunto, c.estado, c.prioridad, c.ruta, c.equipo, c.creado, c.actualizado, c.cerrado, c.registrado IS NOT NULL AS registrado,
      u.estado AS cuenta_estado, CASE WHEN lower(u.email) <> lower(c.email) THEN u.email END AS cuenta_email,
      (SELECT x.id::text FROM usuarios x WHERE c.usuario_id IS NULL AND lower(x.email) = lower(c.email) ORDER BY x.id LIMIT 1) AS cuenta_posible,
      (SELECT count(*) FROM soporte_casos o WHERE o.id <> c.id AND lower(o.email) = lower(c.email))::int AS otros
    FROM soporte_casos c LEFT JOIN usuarios u ON u.id = c.usuario_id WHERE c.id = ${ID(id)}::bigint`;
  if (!c) throw error(404, 'No existe ese caso');
  const mensajes = await sql`
    SELECT m.id::text, m.autor, m.texto, m.creado, u.nombre AS por, e.estado AS envio, e.detalle AS envio_detalle, e.destino
    FROM soporte_mensajes m LEFT JOIN usuarios u ON u.id = m.por LEFT JOIN envios e ON e.id = m.envio_id WHERE m.caso_id = ${c.id}::bigint ORDER BY m.id`;
  await sql`UPDATE soporte_casos SET nuevo_equipo = false WHERE id = ${c.id}::bigint AND nuevo_equipo`;
  const [propuesta, claude, n] = await Promise.all([propuestaDe(c.id), estadoClaude(), porAtender()]);
  return { caso: c, mensajes, propuesta, claude, porAtender: n };
}

// Respuesta del equipo: correo a la persona (las respuestas a ese correo llegan al buzón del equipo) y, si tiene cuenta, aviso en la campana
async function enviarRespuesta(c, m, { aviso = true } = {}) {
  try {
    const p = await plantilla('soporte_respuesta'), enlace = rutaCaso(c);
    const r = renderizar(p.asunto, p.cuerpo, variables({ nombre: plano(c.nombre), email: c.email }, { caso: String(c.id), asunto: plano(c.asunto), tipo: tipoCorto(c.tipo), mensaje: m.texto, enlace }));
    if (aviso && c.usuario_id) await notificar(c.usuario_id, { titulo: r.asunto, cuerpo: textoPlano(m.texto), enlace, de: 'Soporte' });
    const e = await enviarCorreo({ para: c.email, asunto: r.asunto, html: r.html, texto: r.texto, plantilla: 'soporte_respuesta', usuarioId: c.usuario_id, responderA: ajuste('soporte').correo });
    await sql`UPDATE soporte_mensajes SET envio_id = ${e.id} WHERE id = ${m.id}::bigint`;
  } catch (e) { console.error('enviarRespuesta', c.id, e); }
}

export async function accionCaso(b, yo) {
  const id = ID(b.id);
  const [c] = id ? await sql`SELECT * FROM soporte_casos WHERE id = ${id}::bigint` : [];
  if (!c) throw error(404, 'No existe ese caso');
  const elegir = (lista, v, que) => { const k = claves(lista).find(x => x === v); if (!k) throw error(400, `${que} no válido`); return k; };
  switch (b.accion) {
    case 'responder': {
      const texto = parrafos(b.texto, 8000), estado = b.cerrar ? 'cerrado' : 'respondido';
      const [m] = await sql`INSERT INTO soporte_mensajes (caso_id, autor, por, texto) VALUES (${id}::bigint, 'equipo', ${yo.id}::bigint, ${texto}) RETURNING id, texto`;
      await sql`UPDATE soporte_casos SET estado = ${estado}, cerrado = CASE WHEN ${!!b.cerrar}::boolean THEN now() END, nuevo_usuario = true, nuevo_equipo = false, actualizado = now() WHERE id = ${id}::bigint`;
      await marcarPropuesta(id, b.propuesta, 'usada');
      await soltarPedida(id);
      await enviarRespuesta(c, m);
      await anotar(yo.id, 'soporte.responder', { caso: id, ...(b.cerrar ? { cerrado: 'sí' } : {}) }); break;
    }
    case 'nota':
      await sql`INSERT INTO soporte_mensajes (caso_id, autor, por, texto) VALUES (${id}::bigint, 'nota', ${yo.id}::bigint, ${parrafos(b.texto)})`;
      break;
    case 'estado': {
      const estado = elegir(ESTADOS, b.estado, 'Estado');
      if (estado === c.estado) break;
      await sql`UPDATE soporte_casos SET estado = ${estado}, cerrado = CASE WHEN ${estado} = 'cerrado' THEN now() END, actualizado = now() WHERE id = ${id}::bigint`;
      if (estado === 'cerrado') await soltarPedida(id);
      if (estado === 'cerrado' && c.usuario_id) await avisar('soporte_cerrado', c.usuario_id, { caso: id, asunto: plano(c.asunto), enlace: rutaCaso(c), de: 'Soporte' });
      await anotar(yo.id, 'soporte.estado', { caso: id, de: c.estado, a: estado }); break;
    }
    case 'tipo': await sql`UPDATE soporte_casos SET tipo = ${elegir(TIPOS, b.tipo, 'Tipo')} WHERE id = ${id}::bigint`; break;
    case 'prioridad': await sql`UPDATE soporte_casos SET prioridad = ${elegir(PRIORIDADES, b.prioridad, 'Nivel de prioridad')} WHERE id = ${id}::bigint`; break;
    case 'reenviar': {      // un correo que no salió o que rebotó: al buzón del equipo o a la persona, según quién escribió el mensaje
      const [m] = await sql`SELECT id, autor, texto, NOT EXISTS (SELECT 1 FROM soporte_mensajes a WHERE a.caso_id = m.caso_id AND a.id < m.id) AS primero
        FROM soporte_mensajes m WHERE id = ${ID(b.mensaje)}::bigint AND caso_id = ${id}::bigint AND autor <> 'nota'`;
      if (!m) throw error(404, 'No existe ese mensaje');
      if (m.autor === 'equipo') await enviarRespuesta(c, m, { aviso: false }); else await derivar({ ...c, id }, m, m.primero);
      break;
    }
    case 'pedir_propuesta':
      if (!(await estadoClaude()).conectado) throw error(400, 'Primero conecta una sesión de Claude en la sección Soporte');
      await pedirPropuesta(id, { indicacion: b.indicacion, por: yo.id });
      break;
    case 'descartar_propuesta': await marcarPropuesta(id, b.propuesta, 'descartada'); break;
    case 'borrar':
      await sql`DELETE FROM soporte_casos WHERE id = ${id}::bigint`;
      await anotar(yo.id, 'soporte.borrar', { caso: id });
      return { borrado: true, porAtender: await porAtender() };
    default: throw error(400, 'Acción no válida');
  }
  return detalleCaso(id);
}
