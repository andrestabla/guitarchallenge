// Propuestas de Claude para los casos de soporte: qué corregir y qué responder. Claude propone; una persona decide y envía.
//
//   Del panel (api/admin.js, api/_lib/soporte.js):  estadoClaude · conexionClaude · pedirPropuesta · pedirSiAutomatica · propuestaDe
//                                                   marcarPropuesta · soltarPedida
//   De la sesión de Claude Code (api/sitio.js):     atenderClaude, con la clave de la conexión (Authorization: Bearer gcs_…)
//
// La sesión usa herramientas/soporte-claude.mjs. Su clave solo sirve para leer los casos con una propuesta pedida y dejar
// esa propuesta: no envía respuestas, no cierra casos y no da acceso al panel. En la base solo queda su SHA-256.
// De la persona salen únicamente su primer nombre y la conversación, sin las notas internas y con los correos y teléfonos tapados.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { sql, anotar } from './bd.js';
import { frenado, anotarIntento } from './claves.js';
import { SITUACIONES, tipoCorto } from '../../js/soporte-opciones.js';

const error = (status, msg) => Object.assign(new Error(msg), { status });
const ID = v => (/^\d{1,18}$/.test(String(v ?? '')) ? String(v) : null);
const sha = t => createHash('sha256').update(t).digest('hex');
const limpio = v => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim() : '');
function parrafo(v, max, que) {
  const t = limpio(v);
  if (t.length > max) throw error(400, `${que}: pasa de ${max} caracteres`);
  return t || null;
}

// ---------- Conexión ----------
// Dos filas de «ajustes»: soporte_claude { hash, fin, creada, auto } y soporte_claude_visto { t } (la última vez que la sesión preguntó).
// Se leen de la base, sin la caché de ajustes: una clave quitada deja de servir de inmediato.
const EN_LINEA = 25 * 60_000;          // la sesión pregunta cada 10 minutos
const leer = async clave => (await sql`SELECT valor FROM ajustes WHERE clave = ${clave}`)[0]?.valor || null;
const guardar = (clave, v, por = null) => sql`INSERT INTO ajustes (clave, valor, por) VALUES (${clave}, ${JSON.stringify(v)}::jsonb, ${por}::bigint)
  ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor, por = EXCLUDED.por, actualizado = now()`;

export async function estadoClaude() {
  const [c, v] = await Promise.all([leer('soporte_claude'), leer('soporte_claude_visto')]);
  return { conectado: !!c?.hash, fin: c?.fin || null, creada: c?.creada || null, auto: !!c?.auto, visto: c?.hash && v?.t || null, enLinea: !!c?.hash && !!v?.t && Date.now() - new Date(v.t) < EN_LINEA };
}

export async function conexionClaude(b, yo) {
  const c = await leer('soporte_claude');
  if (b.accion === 'conectar') {
    const clave = 'gcs_' + randomBytes(32).toString('base64url');
    await sql`DELETE FROM ajustes WHERE clave = 'soporte_claude_visto'`;
    await guardar('soporte_claude', { hash: sha(clave), fin: clave.slice(-4), creada: new Date().toISOString(), auto: !!c?.auto }, yo.id);
    await anotar(yo.id, 'soporte.claude_conectar');
    return { ...(await estadoClaude()), clave };          // se muestra una sola vez
  }
  if (b.accion === 'desconectar') {
    await sql`DELETE FROM ajustes WHERE clave IN ('soporte_claude', 'soporte_claude_visto')`;
    await anotar(yo.id, 'soporte.claude_desconectar');
    return estadoClaude();
  }
  if (b.accion === 'auto') {
    if (!c?.hash) throw error(400, 'Primero conecta una sesión de Claude');
    await guardar('soporte_claude', { ...c, auto: !!b.auto }, yo.id);
    await anotar(yo.id, 'soporte.claude_auto', { a: b.auto ? 'sí' : 'no' });
    return estadoClaude();
  }
  throw error(400, 'Acción no válida');
}

// ---------- Propuestas ----------
// Cada petición es una fila y la vigente es la última del caso. Estados: pedida → lista → usada | descartada
export async function pedirPropuesta(caso, { indicacion, por = null } = {}) {
  await sql`INSERT INTO soporte_propuestas (caso_id, indicacion, pidio) VALUES (${caso}::bigint, ${parrafo(indicacion, 1000, 'La indicación')}, ${por}::bigint)`;
}
// En cada mensaje nuevo de una persona, si la administración lo activó. Nunca lanza: el caso ya quedó guardado
export async function pedirSiAutomatica(caso) {
  try { const c = await leer('soporte_claude'); if (c?.hash && c.auto) await pedirPropuesta(caso); } catch (e) { console.error('pedirSiAutomatica', e); }
}

// vieja: la persona escribió después de lo último que Claude leyó
export async function propuestaDe(caso) {
  const [p] = await sql`
    SELECT p.id::text, p.estado, p.indicacion, p.situacion, p.diagnostico, p.correccion, p.respuesta, p.creada, p.lista,
      (p.estado = 'lista' AND EXISTS (SELECT 1 FROM soporte_mensajes m WHERE m.caso_id = p.caso_id AND m.autor = 'usuario' AND m.id > p.hasta)) AS vieja
    FROM soporte_propuestas p WHERE p.caso_id = ${caso}::bigint ORDER BY p.id DESC LIMIT 1`;
  return p || null;
}
export const marcarPropuesta = (caso, id, estado) => (ID(id)
  ? sql`UPDATE soporte_propuestas SET estado = ${estado} WHERE id = ${ID(id)}::bigint AND caso_id = ${caso}::bigint AND estado IN ('pedida', 'lista')` : null);

// Ya se respondió o se cerró: la petición que seguía en espera no hace falta
export const soltarPedida = caso => sql`UPDATE soporte_propuestas SET estado = 'descartada' WHERE caso_id = ${caso}::bigint AND estado = 'pedida'`;

// ---------- La sesión de Claude ----------
const tapar = t => String(t ?? '').replace(/[^\s@<>()[\]]+@[^\s@<>()[\]]+\.[a-z]{2,}/gi, '[correo]').replace(/\+?\d[\d\s().-]{7,}\d/g, x => (x.replace(/\D/g, '').length >= 9 ? '[número]' : x));

async function autorizar(req, ip) {
  const clave = /^Bearer (gcs_[\w-]{43})$/.exec(String(req.headers.authorization || ''))?.[1], freno = `soporte-claude:${ip}`;
  if (await frenado(freno, 10, 60)) throw error(429, 'Demasiados intentos con una clave que no es válida');
  const c = clave ? await leer('soporte_claude') : null;
  if (!c?.hash || !timingSafeEqual(Buffer.from(sha(clave)), Buffer.from(c.hash))) { await anotarIntento(freno); throw error(401, 'La clave de la conexión no es válida o se quitó'); }
  await guardar('soporte_claude_visto', { t: new Date().toISOString() });
}

// Casos cuya última petición sigue sin propuesta
async function cola() {
  const filas = await sql`
    SELECT p.id::text AS propuesta, c.id::text AS caso, c.tipo, c.asunto, c.prioridad, p.creada AS pedida
    FROM soporte_propuestas p JOIN soporte_casos c ON c.id = p.caso_id
    WHERE p.estado = 'pedida' AND NOT EXISTS (SELECT 1 FROM soporte_propuestas x WHERE x.caso_id = p.caso_id AND x.id > p.id)
    ORDER BY CASE c.prioridad WHEN 'alta' THEN 0 WHEN 'normal' THEN 1 ELSE 2 END, p.id LIMIT 20`;
  return { cola: filas.map(f => ({ ...f, tipo: tipoCorto(f.tipo), asunto: tapar(f.asunto) })) };
}

async function casoParaClaude(id) {
  const [c] = ID(id) ? await sql`SELECT id::text, nombre, tipo, asunto, estado, ruta, equipo, usuario_id IS NOT NULL AS con_cuenta, creado FROM soporte_casos WHERE id = ${ID(id)}::bigint` : [];
  const pedidas = c ? await sql`SELECT id::text, estado, indicacion, situacion, diagnostico, correccion, respuesta FROM soporte_propuestas WHERE caso_id = ${c.id}::bigint ORDER BY id DESC LIMIT 2` : [];
  if (!['pedida', 'lista'].includes(pedidas[0]?.estado)) throw error(404, 'Ese caso no tiene una propuesta pedida');
  const mensajes = await sql`SELECT id::text, autor, texto, creado FROM soporte_mensajes WHERE caso_id = ${c.id}::bigint AND autor <> 'nota' ORDER BY id`;
  const { nombre, ...datos } = c;
  return { caso: { ...datos, tipo: tipoCorto(c.tipo), asunto: tapar(c.asunto), nombre: tapar(nombre.split(/\s+/)[0]) },
    mensajes: mensajes.map(m => ({ ...m, texto: tapar(m.texto) })),
    propuesta: pedidas[0].id, indicacion: pedidas[0].indicacion, anterior: pedidas[0].estado === 'lista' ? pedidas[0] : pedidas[1]?.respuesta ? pedidas[1] : null, hasta: mensajes.at(-1)?.id };
}

async function recibir(b) {
  const id = ID(b.propuesta), hasta = ID(b.hasta);
  if (!id || !hasta) throw error(400, 'Faltan la propuesta o el último mensaje leído (hasta)');
  const situacion = SITUACIONES.find(x => x[0] === b.situacion)?.[0];
  if (!situacion) throw error(400, `La situación debe ser: ${SITUACIONES.map(x => x[0]).join(', ')}`);
  const diagnostico = parrafo(b.diagnostico, 4000, 'El diagnóstico'), correccion = parrafo(b.correccion, 6000, 'La corrección'), respuesta = parrafo(b.respuesta, 8000, 'La respuesta');
  if (!diagnostico || !respuesta) throw error(400, 'Faltan el diagnóstico o la respuesta');
  const [antes] = await sql`SELECT estado FROM soporte_propuestas WHERE id = ${id}::bigint`;
  const [p] = await sql`
    UPDATE soporte_propuestas p SET estado = 'lista', situacion = ${situacion}, diagnostico = ${diagnostico}, correccion = ${correccion}, respuesta = ${respuesta}, hasta = ${hasta}::bigint, lista = now()
    WHERE id = ${id}::bigint AND estado IN ('pedida', 'lista') AND NOT EXISTS (SELECT 1 FROM soporte_propuestas x WHERE x.caso_id = p.caso_id AND x.id > p.id)
    RETURNING caso_id::text AS caso, pidio`;
  if (!p) throw error(409, 'Esa propuesta ya no está vigente: se usó, se descartó o se pidió otra');
  // Campana para quien la pidió o, si fue automática, para toda la administración
  if (antes?.estado === 'pedida') await sql`INSERT INTO notificaciones (usuario_id, titulo, cuerpo, enlace, de)
    SELECT id, ${`Claude dejó una propuesta en el caso ${p.caso}`}, '', ${`/#/admin/soporte/${p.caso}`}, 'Soporte' FROM usuarios
    WHERE rol = 'admin' AND estado = 'activo' AND (${p.pidio}::bigint IS NULL OR id = ${p.pidio}::bigint)`;
  return { ok: true, caso: p.caso };
}

export async function atenderClaude(req, { b, ip }) {
  await autorizar(req, ip);
  if (req.method === 'POST') return recibir(b);
  return req.query.caso ? casoParaClaude(req.query.caso) : cola();
}
