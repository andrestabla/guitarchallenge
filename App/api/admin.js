// Administración (solo rol admin; una sola función con rutas por ?r=).
//   GET  ?r=yo                         → { usuario, hayAdmin }            (cualquier sesión: para reclamar el primer admin)
//   POST ?r=reclamar { codigo }        → convierte en admin a la cuenta, solo si aún no hay ninguno (CODIGO_ADMIN)
//   GET  ?r=analitica&dias=30          → tablero
//   GET  ?r=usuarios&q&rol&estado&aporte&pag · GET ?r=usuario&id · POST ?r=usuario { id, accion, … }
//   GET  ?r=ajustes · POST ?r=ajustes { clave, valor } · POST ?r=subir { tipo, datos }
//   GET  ?r=integraciones · POST ?r=integracion { id, campos } · POST ?r=probar { id } · GET ?r=youtube
//   GET  ?r=plantillas · POST ?r=plantilla {…} · POST ?r=plantilla_restaurar { id } · POST ?r=plantilla_borrar { id }
//   POST ?r=vista_previa { asunto, cuerpo } · POST ?r=prueba { asunto, cuerpo } · POST ?r=ia { instruccion, asunto, cuerpo }
//   POST ?r=masivo { asunto, cuerpo, canal, plantilla, segmento, simular } · POST ?r=procesar { lote }
//   GET  ?r=envios&estado&lote&q&pag · GET ?r=lotes
//   GET  ?r=documentos&t · POST ?r=documento { tipo, contenido, vigente, nota, notificar }
//   GET  ?r=bitacora&pag
//   GET  ?r=soporte&q&estado&tipo&prioridad&pag · GET ?r=soporte_caso&id
//   POST ?r=soporte_caso { id, accion: responder { texto, cerrar } | nota { texto } | estado | tipo | prioridad | reenviar { mensaje }
//                                         | pedir_propuesta { indicacion } | descartar_propuesta { propuesta } | borrar }
//   POST ?r=soporte_nuevo { nombre, email, tipo, asunto, mensaje, ruta } → registra un caso que llegó por otro medio
//   POST ?r=soporte_claude { accion: conectar | desconectar | auto { auto } } → conexión con la sesión de Claude que propone
//   GET  ?r=contenido · GET ?r=versiones&clave · POST ?r=leccion { id, nivel, origen, estado, datos, nota }
//   POST ?r=contenido_estado { claves, estado } · POST ?r=contenido_original { clave } · POST ?r=contenido_orden { nivel, ids }
//   POST ?r=nivel { n, datos } · POST ?r=importar { lecciones: [{ id, nivel, origen, datos }] } · POST ?r=version { id }
import { timingSafeEqual } from 'node:crypto';
import { sql, preparar, cuerpo, sinBD, fallo, metodoNoPermitido, anotar } from './_lib/bd.js';
import { usuarioDeSesion, origenValido, ROLES } from './_lib/sesion.js';
import { cargar, ajuste, guardarAjuste, DEFECTOS, PERMISOS, PLAN_CLAVES, INTEGRACIONES, estadoIntegraciones, guardarIntegracion, anotarPrueba, valor, SITIO } from './_lib/ajustes.js';
import { listarPlantillas, plantilla, PLANTILLAS, VARIABLES, renderizar, variables, sustituir, enviarCorreo, cuentaSES, crearLote, procesarLote, destinatarios, correoListo, avisar } from './_lib/correo.js';
import { pedirAWS } from './_lib/aws.js';
import { vigencias, olvidarVigencias } from './_lib/legal.js';
import { prepararAportes, pasarelas } from './_lib/aportes.js';
import { porAtender, listaCasos, detalleCaso, accionCaso, registrarCaso } from './_lib/soporte.js';
import { conexionClaude } from './_lib/soporte-claude.js';
import { limpiarLeccion, limpiarNivel, guardar as guardarContenido, ESTADOS, ID_LECCION } from './_lib/contenido.js';

export const config = { maxDuration: 60 };

const error = (status, msg) => Object.assign(new Error(msg), { status });
const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const ID = v => (/^\d{1,18}$/.test(String(v ?? '')) ? String(v) : null);
const HEX = /^#[0-9a-f]{6}$/i;
const CORREO = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const httpsOVacio = v => { const s = texto(v, 500); return !s || /^https:\/\/[^\s"<>]+$/.test(s) ? s : null; };

// ---------- Analítica ----------
async function analitica(q) {
  const dias = [7, 30, 90, 365].includes(Number(q.dias)) ? Number(q.dias) : 30;
  const zona = 'America/Bogota';
  const serie = await sql`
    WITH d AS (SELECT generate_series((now() AT TIME ZONE ${zona})::date - ${dias - 1}::int, (now() AT TIME ZONE ${zona})::date, interval '1 day')::date AS dia),
    v AS (SELECT (fecha AT TIME ZONE ${zona})::date AS dia, count(*)::int AS vistas, count(DISTINCT visitante)::int AS visitantes
          FROM visitas WHERE fecha > now() - make_interval(days => ${dias + 1}::int) GROUP BY 1),
    c AS (SELECT (creado AT TIME ZONE ${zona})::date AS dia, count(*)::int AS n FROM usuarios WHERE creado > now() - make_interval(days => ${dias + 1}::int) GROUP BY 1),
    s AS (SELECT (superada_en AT TIME ZONE ${zona})::date AS dia, count(*)::int AS n FROM avance WHERE superada_en > now() - make_interval(days => ${dias + 1}::int) GROUP BY 1),
    p AS (SELECT (creado AT TIME ZONE ${zona})::date AS dia, count(*)::int AS n FROM aportes WHERE pasarela <> 'cortesia' AND creado > now() - make_interval(days => ${dias + 1}::int) GROUP BY 1)
    SELECT to_char(d.dia, 'YYYY-MM-DD') AS dia, coalesce(v.vistas, 0) AS vistas, coalesce(v.visitantes, 0) AS visitantes,
           coalesce(c.n, 0) AS cuentas, coalesce(s.n, 0) AS superadas, coalesce(p.n, 0) AS aportes
    FROM d LEFT JOIN v USING (dia) LEFT JOIN c USING (dia) LEFT JOIN s USING (dia) LEFT JOIN p USING (dia) ORDER BY d.dia`;
  const per = `${dias} days`, per2 = `${dias * 2} days`;
  const [t] = await sql`SELECT
    (SELECT count(*) FROM visitas WHERE fecha > now() - ${per}::interval)::int AS vistas,
    (SELECT count(*) FROM visitas WHERE fecha <= now() - ${per}::interval AND fecha > now() - ${per2}::interval)::int AS vistas_ant,
    (SELECT count(DISTINCT visitante) FROM visitas WHERE fecha > now() - ${per}::interval)::int AS visitantes,
    (SELECT count(DISTINCT visitante) FROM visitas WHERE fecha <= now() - ${per}::interval AND fecha > now() - ${per2}::interval)::int AS visitantes_ant,
    (SELECT count(*) FROM usuarios WHERE creado > now() - ${per}::interval)::int AS cuentas,
    (SELECT count(*) FROM usuarios WHERE creado <= now() - ${per}::interval AND creado > now() - ${per2}::interval)::int AS cuentas_ant,
    (SELECT count(DISTINCT usuario_id) FROM avance WHERE actualizado > now() - ${per}::interval)::int AS activos,
    (SELECT count(DISTINCT usuario_id) FROM avance WHERE actualizado <= now() - ${per}::interval AND actualizado > now() - ${per2}::interval)::int AS activos_ant,
    (SELECT count(*) FROM avance WHERE superada_en > now() - ${per}::interval)::int AS superadas,
    (SELECT count(*) FROM avance WHERE superada_en <= now() - ${per}::interval AND superada_en > now() - ${per2}::interval)::int AS superadas_ant,
    (SELECT count(*) FROM usuarios)::int AS cuentas_total`;
  const nuevos = await sql`SELECT plan, creado > now() - ${per}::interval AS actual FROM aportes WHERE pasarela <> 'cortesia' AND creado > now() - ${per2}::interval`;
  const planes = ajuste('planes').planes, usd = k => Number(planes[k]?.usd) || 0;
  t.aportes = nuevos.filter(a => a.actual).length; t.aportes_ant = nuevos.filter(a => !a.actual).length;
  t.ingresos = nuevos.filter(a => a.actual).reduce((s, a) => s + usd(a.plan), 0); t.ingresos_ant = nuevos.filter(a => !a.actual).reduce((s, a) => s + usd(a.plan), 0);
  const [rutas, referentes, dispositivos, paises] = await Promise.all([
    sql`SELECT ruta AS k, count(*)::int AS n, count(DISTINCT visitante)::int AS u FROM visitas WHERE fecha > now() - ${per}::interval GROUP BY ruta ORDER BY n DESC LIMIT 12`,
    sql`SELECT coalesce(referente, 'directo') AS k, count(DISTINCT visitante)::int AS n FROM visitas WHERE fecha > now() - ${per}::interval GROUP BY 1 ORDER BY n DESC LIMIT 8`,
    sql`SELECT coalesce(dispositivo, 'otro') AS k, count(DISTINCT visitante)::int AS n FROM visitas WHERE fecha > now() - ${per}::interval GROUP BY 1 ORDER BY n DESC`,
    sql`SELECT coalesce(pais, '—') AS k, count(DISTINCT visitante)::int AS n FROM visitas WHERE fecha > now() - ${per}::interval GROUP BY 1 ORDER BY n DESC LIMIT 8`]);
  const libres = ajuste('planes').libres, ultimaLibre = `1.${String(Math.max(1, libres)).padStart(2, '0')}`;
  const [embudo] = await sql`SELECT
    (SELECT count(*) FROM usuarios)::int AS cuentas,
    (SELECT count(DISTINCT usuario_id) FROM avance)::int AS empezaron,
    (SELECT count(DISTINCT usuario_id) FROM avance WHERE leccion = ${ultimaLibre} AND superada_en IS NOT NULL)::int AS libres,
    (SELECT count(DISTINCT usuario_id) FROM aportes WHERE pasarela <> 'cortesia')::int AS aportaron,
    (SELECT count(DISTINCT usuario_id) FROM aportes WHERE pasarela <> 'cortesia' AND estado IN ('activo','cancelado') AND (hasta IS NULL OR hasta > now()))::int AS vigentes`;
  const lecciones = await sql`SELECT leccion AS k, count(*)::int AS n, round(avg(puas)::numeric, 2)::float AS puas FROM avance WHERE superada_en IS NOT NULL GROUP BY leccion`;
  const vigentes = await sql`SELECT plan, pasarela, count(*)::int AS n FROM aportes WHERE estado IN ('activo','cancelado') AND (hasta IS NULL OR hasta > now()) GROUP BY 1, 2`;
  const roles = await sql`SELECT rol AS k, count(*)::int AS n FROM usuarios GROUP BY rol`;
  const correo = await sql`SELECT estado AS k, count(*)::int AS n FROM envios WHERE creado > now() - ${per}::interval GROUP BY estado`;
  return { dias, serie, totales: t, rutas, referentes, dispositivos, paises, embudo: { ...embudo, ultimaLibre }, lecciones, vigentes, roles, correo };
}

// ---------- Usuarios ----------
async function listaUsuarios(q) {
  const busca = texto(q.q, 80) ? `%${texto(q.q, 80).replace(/[%_\\]/g, m => '\\' + m)}%` : null;
  const rol = ROLES.includes(q.rol) ? q.rol : null, estado = ['activo', 'suspendido'].includes(q.estado) ? q.estado : null;
  const aporte = ['con', 'sin', 'cortesia'].includes(q.aporte) ? q.aporte : null;
  const pag = Math.max(0, Math.min(1000, Number(q.pag) || 0)), tam = 40;
  const filas = await sql`
    SELECT u.id, u.nombre, u.email, u.foto, u.rol, u.estado, u.correos, u.creado, u.ultimo_ingreso,
      coalesce(av.n, 0)::int AS lecciones, coalesce(av.puas, 0)::int AS puas, av.ultima AS actividad,
      ap.plan, ap.pasarela, ap.hasta, count(*) OVER ()::int AS total
    FROM usuarios u
    LEFT JOIN LATERAL (SELECT count(*) FILTER (WHERE superada_en IS NOT NULL) AS n, sum(puas) FILTER (WHERE superada_en IS NOT NULL) AS puas, max(actualizado) AS ultima FROM avance a WHERE a.usuario_id = u.id) av ON true
    LEFT JOIN LATERAL (SELECT plan, pasarela, hasta FROM aportes p WHERE p.usuario_id = u.id AND p.estado IN ('activo','cancelado')
                       AND (p.hasta IS NULL OR p.hasta > now()) ORDER BY p.hasta DESC NULLS FIRST LIMIT 1) ap ON true
    WHERE (${busca}::text IS NULL OR u.nombre ILIKE ${busca} OR u.email ILIKE ${busca})
      AND (${rol}::text IS NULL OR u.rol = ${rol}) AND (${estado}::text IS NULL OR u.estado = ${estado})
      AND (${aporte}::text IS NULL OR (${aporte} = 'con' AND ap.plan IS NOT NULL AND ap.pasarela <> 'cortesia')
           OR (${aporte} = 'cortesia' AND ap.pasarela = 'cortesia') OR (${aporte} = 'sin' AND ap.plan IS NULL))
    ORDER BY u.creado DESC LIMIT ${tam} OFFSET ${pag * tam}`;
  const conteo = await sql`SELECT rol, estado, count(*)::int AS n FROM usuarios GROUP BY rol, estado`;
  return { usuarios: filas.map(f => ({ ...f, id: String(f.id), total: undefined })), total: filas[0]?.total || 0, pag, tam, conteo };
}

async function detalleUsuario(id) {
  const [u] = await sql`SELECT id, nombre, email, foto, rol, estado, correos, notas, creado, ultimo_ingreso FROM usuarios WHERE id = ${id}::bigint`;
  if (!u) throw error(404, 'No existe esa cuenta');
  const [avance, aportes, clases, envios, ensena] = await Promise.all([
    sql`SELECT leccion, puas, puntaje, to_char(fecha, 'YYYY-MM-DD') AS fecha FROM avance WHERE usuario_id = ${id}::bigint AND superada_en IS NOT NULL ORDER BY leccion`,
    sql`SELECT id, pasarela, plan, estado, hasta, renueva, creado FROM aportes WHERE usuario_id = ${id}::bigint ORDER BY creado DESC`,
    sql`SELECT c.id, c.nombre, p.nombre AS profesor FROM clase_miembros m JOIN clases c ON c.id = m.clase_id JOIN usuarios p ON p.id = c.profesor_id WHERE m.usuario_id = ${id}::bigint`,
    sql`SELECT id, asunto, estado, detalle, creado FROM envios WHERE usuario_id = ${id}::bigint ORDER BY creado DESC LIMIT 15`,
    sql`SELECT c.id, c.nombre, (SELECT count(*) FROM clase_miembros m WHERE m.clase_id = c.id)::int AS n FROM clases c WHERE c.profesor_id = ${id}::bigint`]);
  return { usuario: { ...u, id: String(u.id) }, avance, aportes: aportes.map(a => ({ ...a, id: String(a.id) })), clases, envios, ensena };
}

async function accionUsuario(b, yo) {
  const id = ID(b.id);
  if (!id) throw error(400, 'Falta la cuenta');
  const [u] = await sql`SELECT id, rol, estado, email FROM usuarios WHERE id = ${id}::bigint`;
  if (!u) throw error(404, 'No existe esa cuenta');
  const esYo = String(u.id) === String(yo.id);
  const admins = async () => (await sql`SELECT count(*)::int AS n FROM usuarios WHERE rol = 'admin' AND estado = 'activo'`)[0].n;
  switch (b.accion) {
    case 'rol': {
      if (!ROLES.includes(b.rol)) throw error(400, 'Rol no válido');
      if (u.rol === 'admin' && b.rol !== 'admin' && (await admins()) <= 1) throw error(400, 'Debe quedar al menos una cuenta de administración');
      await sql`UPDATE usuarios SET rol = ${b.rol} WHERE id = ${id}::bigint`;
      await anotar(yo.id, 'usuario.rol', { id, de: u.rol, a: b.rol }); break;
    }
    case 'estado': {
      if (!['activo', 'suspendido'].includes(b.estado)) throw error(400, 'Estado no válido');
      if (esYo) throw error(400, 'No puedes suspender tu propia cuenta');
      await sql`UPDATE usuarios SET estado = ${b.estado} WHERE id = ${id}::bigint`;
      if (b.estado === 'suspendido') await sql`DELETE FROM sesiones WHERE usuario_id = ${id}::bigint`;
      await anotar(yo.id, 'usuario.estado', { id, a: b.estado }); break;
    }
    case 'correos': await sql`UPDATE usuarios SET correos = ${!!b.correos} WHERE id = ${id}::bigint`; await anotar(yo.id, 'usuario.correos', { id, a: !!b.correos }); break;
    case 'notas': await sql`UPDATE usuarios SET notas = ${texto(b.notas, 2000) || null} WHERE id = ${id}::bigint`; break;
    case 'sesiones': await sql`DELETE FROM sesiones WHERE usuario_id = ${id}::bigint`; await anotar(yo.id, 'usuario.sesiones', { id }); break;
    case 'cortesia': {
      const plan = PLAN_CLAVES.includes(b.plan) ? b.plan : 'anual';
      const hasta = /^\d{4}-\d{2}-\d{2}$/.test(String(b.hasta || '')) ? new Date(`${b.hasta}T23:59:59-05:00`) : null;
      if (!hasta || Number.isNaN(+hasta) || hasta < new Date()) throw error(400, 'Elige una fecha futura');
      await sql`INSERT INTO aportes (usuario_id, pasarela, externo, plan, estado, hasta, renueva, gestion)
                VALUES (${id}::bigint, 'cortesia', ${'cortesia-' + Date.now()}, ${plan}, 'activo', ${hasta.toISOString()}, false, null)`;
      await anotar(yo.id, 'usuario.cortesia', { id, plan, hasta: b.hasta, nota: texto(b.nota, 200) || null });
      if (b.avisar) await avisar('aporte_confirmado', id, { plan: ajuste('planes').planes[plan]?.nombre || plan, hasta, enlace: '/#/ruta' });
      break;
    }
    case 'quitar_aporte': {
      const ap = ID(b.aporte);
      await sql`UPDATE aportes SET estado = 'revocado', actualizado = now() WHERE id = ${ap}::bigint AND usuario_id = ${id}::bigint AND pasarela = 'cortesia'`;
      await anotar(yo.id, 'usuario.quitar_cortesia', { id, aporte: ap }); break;
    }
    case 'mensaje': {
      const asunto = texto(b.asunto, 160), cuerpoTxt = texto(b.cuerpo, 8000), canal = ['app', 'correo', 'ambos'].includes(b.canal) ? b.canal : 'app';
      if (!asunto || !cuerpoTxt) throw error(400, 'Escribe el asunto y el mensaje');
      const r = await crearLote({ asunto, cuerpo: cuerpoTxt, canal, segmento: { ids: [id] }, por: yo.id, de: 'Administración' });
      if (r.correos) await procesarLote(r.lote, 5);
      await anotar(yo.id, 'usuario.mensaje', { id, canal, asunto }); break;
    }
    case 'borrar': {
      if (esYo) throw error(400, 'Para borrar tu propia cuenta usa el menú de tu cuenta');
      if (u.rol === 'admin' && (await admins()) <= 1) throw error(400, 'Debe quedar al menos una cuenta de administración');
      await sql`DELETE FROM usuarios WHERE id = ${id}::bigint`;
      await anotar(yo.id, 'usuario.borrar', { id }); return { borrado: true };
    }
    default: throw error(400, 'Acción no válida');
  }
  return detalleUsuario(id);
}

// ---------- Ajustes ----------
function validarAjuste(clave, v) {
  if (!v || typeof v !== 'object') throw error(400, 'Valor no válido');
  if (clave === 'identidad') {
    const c = v.colores || {};
    for (const k of ['acento', 'campo', 'apoyo', 'tinta']) if (!HEX.test(c[k] || '')) throw error(400, `Color no válido: ${k}`);
    const logo = v.logo ? String(v.logo) : null;
    if (logo && !/^https:\/\/[^\s"<>]+$/.test(logo) && !/^data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(logo)) throw error(400, 'Logo no válido');
    if (logo && logo.length > 420_000) throw error(400, 'El logo pesa demasiado (máximo 300 KB)');
    const contacto = texto(v.contacto, 120);
    if (contacto && !CORREO.test(contacto)) throw error(400, 'El correo de contacto no es válido');
    const redes = {};
    for (const k of ['youtube', 'instagram', 'tiktok', 'facebook']) { const u = httpsOVacio(v.redes?.[k]); if (u === null) throw error(400, `Enlace no válido: ${k}`); redes[k] = u; }
    const enlace = texto(v.aviso?.enlace, 300);
    if (enlace && !/^(#\/|\/|https:\/\/)[^\s"<>]*$/.test(enlace)) throw error(400, 'El enlace del aviso no es válido');
    return { nombre: texto(v.nombre, 60) || DEFECTOS.identidad.nombre, lema: texto(v.lema, 90), colores: { acento: c.acento, campo: c.campo, apoyo: c.apoyo, tinta: c.tinta },
      logo, contacto, pie: texto(v.pie, 300), redes, aviso: { activo: !!v.aviso?.activo, texto: texto(v.aviso?.texto, 220), enlace } };
  }
  if (clave === 'planes') {
    const libres = Math.round(Number(v.libres));
    if (!(libres >= 0 && libres <= 30)) throw error(400, 'Las lecciones libres van de 0 a 30');
    const planes = {}, locales = {};
    for (const k of PLAN_CLAVES) {
      const p = v.planes?.[k] || {}, usd = Math.round(Number(p.usd) * 100) / 100, loc = Math.round(Number(v.locales?.[k]));
      if (!(usd >= 1 && usd <= 1000)) throw error(400, `Valor en USD no válido en ${DEFECTOS.planes.planes[k].nombre}`);
      if (!(loc >= 1000 && loc <= 10_000_000)) throw error(400, `Valor local no válido en ${DEFECTOS.planes.planes[k].nombre}`);
      planes[k] = { nombre: texto(p.nombre, 30) || DEFECTOS.planes.planes[k].nombre, usd, meses: DEFECTOS.planes.planes[k].meses, activo: p.activo !== false };
      locales[k] = loc;
    }
    if (!Object.values(planes).some(p => p.activo)) throw error(400, 'Deja al menos un plan activo');
    return { libres, planes, locales };
  }
  if (clave === 'permisos') {
    const out = {};
    for (const [rol, lista] of Object.entries(PERMISOS)) out[rol] = Object.fromEntries(lista.map(([k]) => [k, !!v[rol]?.[k]]));
    return out;
  }
  if (clave === 'videos') {
    const out = {};
    for (const [k, u] of Object.entries(v)) {
      if (!/^[1-4]\.\d{2}$/.test(k)) continue;
      const s = texto(u, 200), idv = (/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(s) || [])[1] || (/^[\w-]{11}$/.test(s) ? s : null);
      if (idv) out[k] = idv;
    }
    return out;
  }
  if (clave === 'soporte') {
    const correo = texto(v.correo, 120).toLowerCase();
    if (!CORREO.test(correo)) throw error(400, 'Escribe un correo válido para recibir los casos');
    return { correo };
  }
  throw error(400, 'Ajuste desconocido');
}

async function subir(b) {
  const tipo = String(b.tipo || ''), datos = String(b.datos || '');
  if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(tipo)) throw error(400, 'Sube una imagen PNG, JPG, WebP o SVG');
  const buf = Buffer.from(datos, 'base64');
  if (!buf.length || buf.length > 2_000_000) throw error(400, 'La imagen debe pesar menos de 2 MB');
  if (valor('S3_BUCKET') && valor('S3_ACCESS_KEY_ID') && valor('S3_SECRET_ACCESS_KEY')) {
    const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg' }[tipo];
    const carpeta = b.carpeta === 'contenido' ? 'contenido' : 'identidad';
    const clave = `${carpeta}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const r = await s3('PUT', clave, buf, tipo);
    if (!r.ok) throw error(502, `S3 respondió ${r.status}`);
    return { url: urlS3(clave), almacen: 's3' };
  }
  if (buf.length > 300_000) throw error(400, 'Sin S3 configurado, la imagen debe pesar menos de 300 KB');
  return { url: `data:${tipo};base64,${buf.toString('base64')}`, almacen: 'base' };
}
const urlS3 = clave => (valor('S3_URL_PUBLICA') ? valor('S3_URL_PUBLICA').replace(/\/+$/, '') : `https://${valor('S3_BUCKET')}.s3.${valor('S3_REGION')}.amazonaws.com`) + '/' + clave;
function s3(metodo, clave, cuerpoBuf = '', tipo) {
  const region = valor('S3_REGION') || 'us-east-1';
  return pedirAWS({ metodo, url: `https://${valor('S3_BUCKET')}.s3.${region}.amazonaws.com/${clave}`, region, servicio: 's3',
    claves: { id: valor('S3_ACCESS_KEY_ID'), secreto: valor('S3_SECRET_ACCESS_KEY') }, cuerpo: cuerpoBuf, cabeceras: tipo ? { 'content-type': tipo } : {} });
}

// ---------- Contenido de la ruta ----------
const CLAVE_L = id => `l:${id}`;
async function filasContenido() {
  return sql`SELECT clave, nivel, origen, estado, orden, datos, por, actualizado,
    (SELECT nombre FROM usuarios u WHERE u.id = c.por) AS quien,
    (SELECT count(*) FROM contenido_versiones v WHERE v.clave = c.clave)::int AS versiones
    FROM contenido c ORDER BY nivel, orden NULLS LAST, clave`;
}
async function guardarLeccion(b, yo) {
  const id = texto(b.id, 8), nivel = Number(b.nivel), origen = b.origen === 'nueva' ? 'nueva' : 'base';
  if (!ID_LECCION.test(id) || Number(id.split('.')[0]) !== nivel) throw error(400, 'El código de la lección no es válido');
  const estado = ESTADOS.includes(b.estado) ? b.estado : 'publicada';
  const datos = limpiarLeccion(b.datos);
  const [previa] = await sql`SELECT origen, orden FROM contenido WHERE clave = ${CLAVE_L(id)}`;
  if (origen === 'nueva' && b.crear && previa) throw error(409, `Ya existe una lección ${id}. Recarga la lista.`);
  let orden = Number.isFinite(Number(b.orden)) && b.orden !== null && b.orden !== '' ? Number(b.orden) : previa?.orden ?? null;
  if (orden == null && origen === 'nueva') orden = 10_000 + Number(id.split('.')[1]);
  await guardarContenido(CLAVE_L(id), { nivel, origen: previa?.origen || origen, estado, orden, datos, nota: texto(b.nota, 200) || null }, yo.id);
  await anotar(yo.id, 'contenido.guardar', { leccion: id, estado });
  return { id };
}
async function estadoContenido(b, yo) {
  const estado = String(b.estado || ''), claves = (Array.isArray(b.claves) ? b.claves : []).map(c => texto(c, 12)).filter(c => /^l:[1-4]\.\d{2,3}$/.test(c));
  if (!ESTADOS.includes(estado) || !claves.length) throw error(400, 'Faltan las lecciones o el estado');
  // Las de la base que aún no tienen fila se crean sin datos: siguen usando el texto del código
  for (const c of claves) {
    const nivel = Number(c.slice(2).split('.')[0]);
    await sql`INSERT INTO contenido (clave, nivel, origen, estado, por) VALUES (${c}, ${nivel}, 'base', ${estado}, ${yo.id})
      ON CONFLICT (clave) DO UPDATE SET estado = ${estado}, por = ${yo.id}, actualizado = now()`;
    await sql`INSERT INTO contenido_versiones (clave, estado, datos, nota, por) SELECT clave, estado, datos, ${'Cambio de estado: ' + estado}, ${yo.id} FROM contenido WHERE clave = ${c}`;
  }
  await anotar(yo.id, 'contenido.estado', { lecciones: claves.map(c => c.slice(2)), estado });
}
async function originalContenido(b, yo) {
  const clave = texto(b.clave, 12);
  const [f] = await sql`SELECT origen, estado FROM contenido WHERE clave = ${clave}`;
  if (!f) return;
  if (f.origen === 'nueva' && f.estado !== 'eliminada') throw error(400, 'Una lección nueva se elimina primero; después se puede borrar del todo');
  await sql`DELETE FROM contenido WHERE clave = ${clave}`;
  await sql`INSERT INTO contenido_versiones (clave, estado, datos, nota, por) VALUES (${clave}, null, null, ${f.origen === 'nueva' ? 'Borrada del todo' : 'Vuelve al original'}, ${yo.id})`;
  await anotar(yo.id, 'contenido.original', { clave, borrada: f.origen === 'nueva' });
}
async function ordenContenido(b, yo) {
  const nivel = Number(b.nivel), ids = (Array.isArray(b.ids) ? b.ids : []).map(String).filter(x => ID_LECCION.test(x) && Number(x.split('.')[0]) === nivel);
  if (!(nivel >= 1 && nivel <= 4) || !ids.length || ids.length > 200) throw error(400, 'Falta el orden de las lecciones');
  for (const [i, id] of ids.entries()) {
    await sql`INSERT INTO contenido (clave, nivel, origen, estado, orden, por) VALUES (${CLAVE_L(id)}, ${nivel}, 'base', 'publicada', ${i + 1}, ${yo.id})
      ON CONFLICT (clave) DO UPDATE SET orden = ${i + 1}, por = ${yo.id}, actualizado = now()`;
  }
  await anotar(yo.id, 'contenido.orden', { nivel });
}
async function guardarNivel(b, yo) {
  const n = Number(b.n);
  if (!(n >= 1 && n <= 4)) throw error(400, 'Nivel desconocido');
  const datos = limpiarNivel(b.datos);
  await guardarContenido(`n:${n}`, { nivel: n, origen: 'base', estado: 'publicada', datos, nota: 'Datos del nivel' }, yo.id);
  await anotar(yo.id, 'contenido.nivel', { nivel: n });
}
async function importarContenido(b, yo) {
  const lista = Array.isArray(b.lecciones) ? b.lecciones : [];
  if (!lista.length || lista.length > 200) throw error(400, 'El archivo no trae lecciones (máximo 200 por vez)');
  // Se valida todo antes de guardar nada
  const listas = lista.map((x, i) => {
    const id = texto(x?.id, 8), nivel = Number(x?.nivel);
    if (!ID_LECCION.test(id) || Number(id.split('.')[0]) !== nivel) throw error(400, `Lección ${i + 1}: el código «${id}» no es válido`);
    try { return { id, nivel, origen: x.origen === 'nueva' ? 'nueva' : 'base', estado: ESTADOS.includes(x.estado) ? x.estado : 'oculta', datos: limpiarLeccion(x.datos) }; }
    catch (e) { throw error(400, `Lección ${id}: ${e.message}`); }
  });
  for (const x of listas) {
    const [previa] = await sql`SELECT origen, orden FROM contenido WHERE clave = ${CLAVE_L(x.id)}`;
    const orden = previa?.orden ?? (x.origen === 'nueva' ? 10_000 + Number(x.id.split('.')[1]) : null);
    await guardarContenido(CLAVE_L(x.id), { nivel: x.nivel, origen: previa?.origen || x.origen, estado: x.estado, orden, datos: x.datos, nota: 'Importada' }, yo.id);
  }
  await anotar(yo.id, 'contenido.importar', { lecciones: listas.map(x => x.id) });
  return { n: listas.length };
}
async function volverAVersion(b, yo) {
  const id = ID(b.id);
  const [v] = id ? await sql`SELECT clave, estado, datos FROM contenido_versiones WHERE id = ${id}::bigint` : [];
  if (!v || !v.datos) throw error(400, 'Esa versión no se puede recuperar');
  const [f] = await sql`SELECT nivel, origen, estado FROM contenido WHERE clave = ${v.clave}`;
  const nivel = f?.nivel ?? Number(v.clave.slice(2).split('.')[0]);
  await guardarContenido(v.clave, { nivel, origen: f?.origen || 'base', estado: ESTADOS.includes(b.estado) && b.estado !== 'eliminada' ? b.estado : !f || f.estado === 'eliminada' ? 'oculta' : f.estado, datos: v.datos, nota: `Recuperada la versión ${id}` }, yo.id);
  await anotar(yo.id, 'contenido.version', { clave: v.clave, version: id });
}

// ---------- Integraciones: probar conexión ----------
const mapa = v => Object.fromEntries(String(v || '').split(',').map(p => p.split('=').map(x => x.trim())).filter(p => p[0] && p[1]));
async function jsonDe(r) { const d = await r.json().catch(() => ({})); if (!r.ok) throw error(502, d.error?.message || d.message || d.error_description || `respondió ${r.status}`); return d; }
async function probar(id, yo) {
  if (!INTEGRACIONES[id]) throw error(400, 'Integración desconocida');
  if (!estadoIntegraciones()[id].activa) throw error(400, 'Faltan datos obligatorios');
  const t = { signal: AbortSignal.timeout(12000) };
  switch (id) {
    case 'correo': {
      const c = await cuentaSES();
      const p = await plantilla('prueba'), r = renderizar(p.asunto, p.cuerpo, variables(yo));
      const e = await enviarCorreo({ para: yo.email, asunto: r.asunto, html: r.html, texto: r.texto, plantilla: 'prueba', usuarioId: yo.id });
      if (!e.ok) throw error(502, `La cuenta responde, pero el envío falló: ${e.error}`);
      return `${c.ProductionAccessEnabled ? 'Cuenta en producción' : 'Cuenta en modo de pruebas (sandbox): solo envía a correos verificados'} · cupo ${Number(c.SendQuota?.Max24HourSend || 0).toLocaleString('es-CO')} por día · enviamos una prueba a ${yo.email}.`;
    }
    case 'openai': {
      const d = await jsonDe(await fetch('https://api.openai.com/v1/models', { ...t, headers: { authorization: `Bearer ${valor('OPENAI_API_KEY')}` } }));
      const ids = (d.data || []).map(m => m.id), mod = valor('OPENAI_MODELO');
      return `Conexión correcta · ${ids.length} modelos disponibles${mod ? (ids.includes(mod) ? ` · «${mod}» disponible` : ` · ojo: «${mod}» no aparece en la lista`) : ''}.`;
    }
    case 's3': {
      const clave = `prueba/gc-${Date.now()}.txt`;
      const r = await s3('PUT', clave, Buffer.from('Guitar Challenge'), 'text/plain');
      if (!r.ok) throw error(502, `No se pudo escribir en el bucket (S3 respondió ${r.status})`);
      await s3('DELETE', clave);
      return `Escritura y borrado correctos en ${valor('S3_BUCKET')}.`;
    }
    case 'youtube': {
      const c = await canalYouTube();
      return `Canal «${c.snippet.title}» · ${Number(c.statistics?.videoCount || 0)} videos · ${Number(c.statistics?.subscriberCount || 0).toLocaleString('es-CO')} suscriptores.`;
    }
    case 'lemonsqueezy': {
      const m = mapa(valor('LEMONSQUEEZY_ENLACES')), malos = PLAN_CLAVES.filter(k => !/^https:\/\/[\w-]+\.lemonsqueezy\.com\/(checkout\/)?buy\//.test(m[k] || ''));
      if (malos.length) throw error(400, `Revisa el enlace de: ${malos.join(', ')}`);
      return 'Los cuatro enlaces de compra tienen el formato correcto. El secreto de avisos se comprueba con el primer aviso firmado.';
    }
    case 'paypal': {
      const api = valor('PAYPAL_ENTORNO') === 'sandbox' ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';
      const tok = await jsonDe(await fetch(`${api}/v1/oauth2/token`, { ...t, method: 'POST', body: 'grant_type=client_credentials',
        headers: { authorization: 'Basic ' + Buffer.from(`${valor('PAYPAL_CLIENT_ID')}:${valor('PAYPAL_CLIENT_SECRET')}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' } }));
      const planes = mapa(valor('PAYPAL_PLANES')), estados = [];
      for (const k of PLAN_CLAVES) {
        if (!planes[k]) { estados.push(`${k}: falta`); continue; }
        const r = await fetch(`${api}/v1/billing/plans/${encodeURIComponent(planes[k])}`, { ...t, headers: { authorization: `Bearer ${tok.access_token}` } });
        const d = await r.json().catch(() => ({}));
        estados.push(`${k}: ${r.ok ? (d.status === 'ACTIVE' ? 'activo' : String(d.status || '?').toLowerCase()) : 'no existe'}`);
      }
      return `Credenciales correctas (${valor('PAYPAL_ENTORNO') === 'sandbox' ? 'sandbox' : 'producción'}) · ${estados.join(' · ')}.`;
    }
    case 'mercadopago': {
      const d = await jsonDe(await fetch('https://api.mercadopago.com/users/me', { ...t, headers: { authorization: `Bearer ${valor('MP_ACCESS_TOKEN')}` } }));
      return `Cuenta ${d.nickname || d.id} (${d.site_id || 'sin país'})${valor('MP_ACCESS_TOKEN').startsWith('TEST-') ? ' · token de pruebas' : ''}.`;
    }
    case 'wompi': {
      const pub = valor('WOMPI_LLAVE_PUBLICA'), api = pub.startsWith('pub_test_') ? 'https://sandbox.wompi.co/v1' : 'https://production.wompi.co/v1';
      const d = await jsonDe(await fetch(`${api}/merchants/${encodeURIComponent(pub)}`, t));
      return `Comercio «${d.data?.name || '?'}»${pub.startsWith('pub_test_') ? ' · llaves de pruebas' : ''}.`;
    }
  }
}
async function canalYouTube() {
  const k = valor('YOUTUBE_API_KEY'), c = valor('YOUTUBE_CANAL');
  const u = new URL('https://www.googleapis.com/youtube/v3/channels');
  u.searchParams.set('part', 'snippet,statistics,contentDetails'); u.searchParams.set('key', k);
  if (c.startsWith('@')) u.searchParams.set('forHandle', c); else u.searchParams.set('id', c);
  const d = await jsonDe(await fetch(u, { signal: AbortSignal.timeout(12000) }));
  if (!d.items?.length) throw error(404, 'No encontré ese canal');
  return d.items[0];
}
async function videosYouTube() {
  const c = await canalYouTube(), lista = c.contentDetails?.relatedPlaylists?.uploads;
  const u = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
  u.searchParams.set('part', 'snippet,contentDetails'); u.searchParams.set('maxResults', '50'); u.searchParams.set('playlistId', lista); u.searchParams.set('key', valor('YOUTUBE_API_KEY'));
  const d = await jsonDe(await fetch(u, { signal: AbortSignal.timeout(12000) }));
  return { canal: c.snippet.title, videos: (d.items || []).map(i => ({ id: i.contentDetails.videoId, titulo: i.snippet.title, fecha: i.contentDetails.videoPublishedAt || i.snippet.publishedAt, miniatura: i.snippet.thumbnails?.medium?.url || i.snippet.thumbnails?.default?.url || null })) };
}

// ---------- Redacción con IA (OpenAI) ----------
async function redactar(b) {
  if (!valor('OPENAI_API_KEY')) throw error(400, 'Configura OpenAI en Integraciones');
  const instruccion = texto(b.instruccion, 1500);
  if (!instruccion) throw error(400, 'Escribe qué quieres que redacte');
  const sistema = `Redactas mensajes para Guitar Challenge, un proyecto sin ánimo de lucro para aprender guitarra a tu ritmo.
Escribe en español de Colombia, con tú, cercano y claro, sin exclamaciones de más ni emojis. Frases cortas.
Formato del cuerpo: párrafos separados por una línea en blanco; **negrita**; [texto](https://…); listas con «- »; un botón como [[Texto|/#/ruta]] en su propia línea.
Variables disponibles (déjalas tal cual): ${VARIABLES.map(([k]) => `{{${k}}}`).join(', ')}. Empieza con «Hola, {{primer_nombre}}:» si es un correo personal.
Responde solo un objeto JSON {"asunto": "...", "cuerpo": "..."}; asunto de menos de 70 caracteres.`;
  const r = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', signal: AbortSignal.timeout(45000),
    headers: { authorization: `Bearer ${valor('OPENAI_API_KEY')}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model: valor('OPENAI_MODELO') || 'gpt-4o-mini', response_format: { type: 'json_object' }, temperature: 0.6,
      messages: [{ role: 'system', content: sistema }, { role: 'user', content: `${instruccion}\n\nBorrador actual (puede estar vacío):\nAsunto: ${texto(b.asunto, 200)}\nCuerpo:\n${texto(b.cuerpo, 6000)}` }] }) });
  const d = await jsonDe(r);
  let out = {};
  try { out = JSON.parse(d.choices?.[0]?.message?.content || '{}'); } catch {}
  if (!out.cuerpo) throw error(502, 'La respuesta de OpenAI no trajo un borrador');
  return { asunto: texto(out.asunto, 160), cuerpo: texto(out.cuerpo, 8000) };
}

// ---------- Plantillas ----------
async function guardarPlantilla(b) {
  const nombre = texto(b.nombre, 80), asunto = texto(b.asunto, 200), cuerpoTxt = texto(b.cuerpo, 12000);
  const canal = ['app', 'correo', 'ambos'].includes(b.canal) ? b.canal : 'ambos';
  if (!nombre || !asunto || !cuerpoTxt) throw error(400, 'Faltan el nombre, el asunto o el cuerpo');
  let id = texto(b.id, 60);
  if (!id) id = nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40) + '_' + Math.random().toString(36).slice(2, 6);
  if (!/^[a-z0-9_]{2,60}$/.test(id)) throw error(400, 'Identificador no válido');
  await sql`INSERT INTO plantillas (id, nombre, asunto, cuerpo, canal, activa, sistema) VALUES (${id}, ${nombre}, ${asunto}, ${cuerpoTxt}, ${canal}, ${b.activa !== false}, ${!!PLANTILLAS[id]})
            ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, asunto = EXCLUDED.asunto, cuerpo = EXCLUDED.cuerpo, canal = EXCLUDED.canal, activa = EXCLUDED.activa, actualizado = now()`;
  return id;
}

// ---------- Envíos ----------
async function listaEnvios(q) {
  const estado = texto(q.estado, 20) || null, lote = ID(q.lote), pag = Math.max(0, Number(q.pag) || 0), tam = 50;
  const busca = texto(q.q, 80) ? `%${texto(q.q, 80).replace(/[%_\\]/g, m => '\\' + m)}%` : null;
  const filas = await sql`
    SELECT e.id, e.destino, e.asunto, e.estado, e.detalle, e.plantilla, e.lote_id, e.creado, e.actualizado, count(*) OVER ()::int AS total
    FROM envios e WHERE (${estado}::text IS NULL OR e.estado = ${estado}) AND (${lote}::bigint IS NULL OR e.lote_id = ${lote}::bigint)
      AND (${busca}::text IS NULL OR e.destino ILIKE ${busca} OR e.asunto ILIKE ${busca})
    ORDER BY e.creado DESC, e.id DESC LIMIT ${tam} OFFSET ${pag * tam}`;
  const resumen = await sql`SELECT estado AS k, count(*)::int AS n FROM envios WHERE (${lote}::bigint IS NULL OR lote_id = ${lote}::bigint) AND creado > now() - interval '90 days' GROUP BY estado`;
  return { envios: filas.map(f => ({ ...f, id: String(f.id), total: undefined })), total: filas[0]?.total || 0, pag, tam, resumen };
}
async function listaLotes() {
  return sql`SELECT l.id::text, l.asunto, l.canal, l.total, l.creado, l.segmento, u.nombre AS por,
      (SELECT json_object_agg(estado, n) FROM (SELECT estado, count(*)::int AS n FROM envios e WHERE e.lote_id = l.id GROUP BY estado) x) AS estados
    FROM lotes l LEFT JOIN usuarios u ON u.id = l.por ORDER BY l.creado DESC LIMIT 40`;
}

// ---------- Documentos legales ----------
async function guardarDocumento(b, yo) {
  const tipo = ['privacidad', 'condiciones'].includes(b.tipo) ? b.tipo : null;
  const contenido = texto(b.contenido, 80000), vigente = /^\d{4}-\d{2}-\d{2}$/.test(String(b.vigente || '')) ? b.vigente : null;
  if (!tipo || contenido.length < 200 || !vigente) throw error(400, 'Faltan el texto (mínimo 200 caracteres) o la fecha de vigencia');
  await sql`INSERT INTO documentos (tipo, contenido, vigente, nota, por) VALUES (${tipo}, ${contenido}, ${vigente}, ${texto(b.nota, 300) || null}, ${yo.id})`;
  await anotar(yo.id, 'documento.publicar', { tipo, vigente });
  olvidarVigencias();            // desde su fecha de vigencia, cada cuenta debe aceptar la versión nueva
  let avisados = 0;
  if (b.notificar) {
    const p = await plantilla('documento_actualizado');
    if (p?.activa) {
      const vars = { mensaje: tipo === 'privacidad' ? 'la política de privacidad' : 'las condiciones del servicio', hasta: new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(vigente)), enlace: `/${tipo}` };
      const r = await crearLote({ asunto: sustituir(p.asunto, vars), cuerpo: p.cuerpo.replace(/\{\{\s*(mensaje|hasta|enlace)\s*\}\}/g, (m, k) => vars[k]), canal: p.canal, plantilla: 'documento_actualizado', por: yo.id, de: 'Guitar Challenge' });
      avisados = r.app || r.correos;
    }
  }
  return { ok: true, avisados };
}

// Reporte de aceptaciones: quién aceptó qué versión de cada documento, y quién tiene pendiente la vigente
async function reporteAceptaciones(q) {
  olvidarVigencias();
  const v = await vigencias();
  const filtro = ['al-dia', 'pendiente'].includes(q.f) ? q.f : null;
  const busca = texto(q.q, 80) ? `%${texto(q.q, 80).replace(/[%_\\]/g, m => '\\' + m)}%` : null;
  const pag = Math.max(0, Math.min(1000, Number(q.pag) || 0)), tam = q.todo ? 5000 : 50;
  const filas = await sql`
    SELECT * FROM (
      SELECT u.id::text, u.nombre, u.email, u.rol, u.creado, u.ultimo_ingreso,
        p.version AS p_version, p.creado AS p_fecha, p.origen AS p_origen, c.version AS c_version, c.creado AS c_fecha, c.origen AS c_origen,
        (coalesce(p.vigente >= ${v.privacidad}::date, false) AND coalesce(c.vigente >= ${v.condiciones}::date, false)) AS al_dia
      FROM usuarios u
      LEFT JOIN LATERAL (SELECT vigente, to_char(vigente, 'YYYY-MM-DD') AS version, creado, origen FROM aceptaciones a
                         WHERE a.usuario_id = u.id AND a.tipo = 'privacidad' ORDER BY vigente DESC, creado DESC LIMIT 1) p ON true
      LEFT JOIN LATERAL (SELECT vigente, to_char(vigente, 'YYYY-MM-DD') AS version, creado, origen FROM aceptaciones a
                         WHERE a.usuario_id = u.id AND a.tipo = 'condiciones' ORDER BY vigente DESC, creado DESC LIMIT 1) c ON true
      WHERE u.estado = 'activo' AND (${busca}::text IS NULL OR u.nombre ILIKE ${busca} OR u.email ILIKE ${busca})
    ) x
    WHERE (${filtro}::text IS NULL OR x.al_dia = (${filtro} = 'al-dia'))
    ORDER BY x.al_dia, x.creado DESC
    LIMIT ${tam} OFFSET ${pag * tam}`;
  const [{ cuentas, al_dia }] = await sql`
    SELECT count(*)::int AS cuentas, count(*) FILTER (WHERE
      EXISTS (SELECT 1 FROM aceptaciones a WHERE a.usuario_id = u.id AND a.tipo = 'privacidad' AND a.vigente >= ${v.privacidad}::date) AND
      EXISTS (SELECT 1 FROM aceptaciones a WHERE a.usuario_id = u.id AND a.tipo = 'condiciones' AND a.vigente >= ${v.condiciones}::date))::int AS al_dia
    FROM usuarios u WHERE u.estado = 'activo'`;
  const porVersion = await sql`SELECT tipo, to_char(vigente, 'YYYY-MM-DD') AS version, count(DISTINCT usuario_id)::int AS cuentas,
      min(creado) AS primera, max(creado) AS ultima FROM aceptaciones GROUP BY tipo, vigente ORDER BY tipo, vigente DESC`;
  const recientes = await sql`SELECT a.tipo, to_char(a.vigente, 'YYYY-MM-DD') AS version, a.origen, a.creado, u.nombre, u.email
    FROM aceptaciones a JOIN usuarios u ON u.id = a.usuario_id ORDER BY a.creado DESC, a.id DESC LIMIT 30`;
  return { vigentes: v, cuentas, alDia: al_dia, pendientes: cuentas - al_dia, filas, pag, tam, hayMas: filas.length === tam,
    porVersion, recientes };
}

// ---------- Rutas ----------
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
    if (r === 'yo') {
      const [{ n }] = await sql`SELECT count(*)::int AS n FROM usuarios WHERE rol = 'admin'`;
      return res.status(200).json({ usuario: yo, hayAdmin: n > 0, codigoConfigurado: !!process.env.CODIGO_ADMIN, ...(yo.rol === 'admin' ? { porAtender: await porAtender() } : {}) });
    }
    if (r === 'reclamar' && req.method === 'POST') {
      const [{ n }] = await sql`SELECT count(*)::int AS n FROM usuarios WHERE rol = 'admin'`;
      const codigo = process.env.CODIGO_ADMIN || '', dado = texto(b.codigo, 60).toUpperCase();
      if (n > 0) return res.status(409).json({ error: 'Ya hay una cuenta de administración. Pídele que te dé el rol.' });
      if (!codigo || dado.length !== codigo.length || !timingSafeEqual(Buffer.from(dado), Buffer.from(codigo.toUpperCase()))) {
        await anotar(yo.id, 'admin.reclamar_fallido'); return res.status(403).json({ error: 'El código no es correcto' });
      }
      await sql`UPDATE usuarios SET rol = 'admin' WHERE id = ${yo.id}::bigint`;
      await anotar(yo.id, 'admin.reclamar');
      return res.status(200).json({ ok: true });
    }
    if (yo.rol !== 'admin') return res.status(403).json({ error: 'Necesitas el rol de administración' });
    const ok = d => res.status(200).json(d);
    if (req.method === 'GET') switch (r) {
      case 'analitica': await prepararAportes(); return ok(await analitica(q));
      case 'usuarios': return ok(await listaUsuarios(q));
      case 'usuario': { const id = ID(q.id); if (!id) throw error(400, 'Falta la cuenta'); return ok(await detalleUsuario(id)); }
      case 'ajustes': await prepararAportes(); return ok({ identidad: ajuste('identidad'), planes: ajuste('planes'), permisos: ajuste('permisos'), videos: ajuste('videos'), catalogoPermisos: PERMISOS, pasarelas: pasarelas().map(p => ({ id: p.id, nombre: p.nombre, moneda: p.moneda })) });
      case 'integraciones': return ok({ integraciones: estadoIntegraciones(), cifrado: Buffer.from(process.env.CLAVE_CIFRADO || '', 'base64').length === 32,
        avisos: Object.fromEntries(['lemonsqueezy', 'paypal', 'mercadopago', 'wompi'].map(p => [p, `${SITIO()}/api/aportes/aviso?pasarela=${p}`])) });
      case 'youtube': return ok(await videosYouTube());
      case 'plantillas': return ok({ plantillas: await listarPlantillas(), variables: VARIABLES, correoListo: correoListo() });
      case 'envios': return ok(await listaEnvios(q));
      case 'lotes': return ok({ lotes: await listaLotes() });
      case 'documentos': {
        const tipo = ['privacidad', 'condiciones'].includes(q.t) ? q.t : 'privacidad';
        const versiones = await sql`SELECT d.id::text, to_char(d.vigente, 'YYYY-MM-DD') AS vigente, d.nota, d.creado, u.nombre AS por, d.contenido FROM documentos d LEFT JOIN usuarios u ON u.id = d.por WHERE d.tipo = ${tipo} ORDER BY d.creado DESC LIMIT 30`;
        return ok({ tipo, versiones });
      }
      case 'aceptaciones': return ok(await reporteAceptaciones(q));
      case 'soporte': return ok(await listaCasos(q));
      case 'soporte_caso': return ok(await detalleCaso(q.id));
      case 'contenido': return ok({ filas: await filasContenido() });
      case 'versiones': return ok({ versiones: await sql`SELECT v.id, v.estado, v.nota, v.creado, v.datos IS NOT NULL AS con_datos, u.nombre AS quien
        FROM contenido_versiones v LEFT JOIN usuarios u ON u.id = v.por WHERE v.clave = ${texto(q.clave, 12)} ORDER BY v.creado DESC LIMIT 40` });
      case 'bitacora': {
        const pag = Math.max(0, Number(q.pag) || 0);
        return ok({ eventos: await sql`SELECT b.id::text, b.accion, b.detalle, b.fecha, u.nombre, u.email FROM bitacora b LEFT JOIN usuarios u ON u.id = b.usuario_id ORDER BY b.fecha DESC LIMIT 60 OFFSET ${pag * 60}` });
      }
    }
    if (req.method === 'POST') switch (r) {
      case 'usuario': return ok(await accionUsuario(b, yo));
      case 'soporte_caso': return ok(await accionCaso(b, yo));
      case 'soporte_nuevo': return ok(await registrarCaso(b, yo));
      case 'soporte_claude': return ok(await conexionClaude(b, yo));
      case 'ajustes': {
        const clave = String(b.clave || ''), val = validarAjuste(clave, b.valor);
        await guardarAjuste(clave, val, yo.id); await anotar(yo.id, `ajustes.${clave}`);
        return ok({ ok: true, valor: ajuste(clave) });
      }
      case 'subir': return ok(await subir(b));
      case 'integracion': {
        if (!b.campos || typeof b.campos !== 'object') throw error(400, 'Faltan los campos');
        await guardarIntegracion(String(b.id || ''), b.campos);
        await anotar(yo.id, 'integracion.guardar', { id: b.id, campos: Object.keys(b.campos) });
        return ok({ integraciones: estadoIntegraciones() });
      }
      case 'probar': {
        const id = String(b.id || '');
        try { const msg = await probar(id, yo); await anotarPrueba(id, true, msg); }
        catch (e) { if (e.status === 400 && /desconocida/.test(e.message)) throw e; await anotarPrueba(id, false, e.message); }
        return ok({ integraciones: estadoIntegraciones() });
      }
      case 'plantilla': { const id = await guardarPlantilla(b); await anotar(yo.id, 'plantilla.guardar', { id }); return ok({ id, plantillas: await listarPlantillas() }); }
      case 'plantilla_restaurar': { await sql`DELETE FROM plantillas WHERE id = ${texto(b.id, 60)} AND ${!!PLANTILLAS[texto(b.id, 60)]}`; return ok({ plantillas: await listarPlantillas() }); }
      case 'plantilla_borrar': { if (PLANTILLAS[b.id]) throw error(400, 'Las plantillas del sistema no se borran: desactívalas'); await sql`DELETE FROM plantillas WHERE id = ${texto(b.id, 60)}`; await anotar(yo.id, 'plantilla.borrar', { id: b.id }); return ok({ plantillas: await listarPlantillas() }); }
      case 'vista_previa': { const x = renderizar(texto(b.asunto, 200), texto(b.cuerpo, 12000), variables(yo, { plan: 'Un año', hasta: new Date(Date.now() + 365 * 864e5), clase: 'Guitarra los sábados', profesor: 'Laura Gómez', mensaje: 'Esta semana practiquen el rasgueo de la lección 1.08.', caso: '12', asunto: 'El reto no oye mi guitarra', tipo: 'Problema técnico', contexto: '- Tipo: Problema técnico\n- Página: #/l/1.05/valida\n- Con cuenta' }), { baja: b.masivo ? `${SITIO()}/api/sitio?r=baja` : null }); return ok({ asunto: x.asunto, html: x.html }); }
      case 'prueba': {
        const x = renderizar(texto(b.asunto, 200), texto(b.cuerpo, 12000), variables(yo, { plan: 'Un año', hasta: new Date(Date.now() + 365 * 864e5), clase: 'Clase de prueba', profesor: yo.nombre, mensaje: 'Mensaje de ejemplo.', caso: '12', asunto: 'El reto no oye mi guitarra', tipo: 'Problema técnico', contexto: '- Tipo: Problema técnico\n- Página: #/l/1.05/valida\n- Con cuenta' }));
        const e = await enviarCorreo({ para: yo.email, asunto: `[Prueba] ${x.asunto}`, html: x.html, texto: x.texto, plantilla: texto(b.id, 60) || 'prueba', usuarioId: yo.id });
        if (!e.ok) throw error(502, e.error);
        return ok({ ok: true, para: yo.email });
      }
      case 'ia': return ok(await redactar(b));
      case 'masivo': {
        const asunto = texto(b.asunto, 200), cuerpoTxt = texto(b.cuerpo, 12000), canal = ['app', 'correo', 'ambos'].includes(b.canal) ? b.canal : 'ambos';
        const seg = b.segmento && typeof b.segmento === 'object' ? b.segmento : {};
        if (b.simular) {
          const [todos, conCorreo] = await Promise.all([destinatarios(seg), destinatarios(seg, { soloCorreo: true })]);
          return ok({ app: canal === 'correo' ? 0 : todos.length, correos: canal === 'app' ? 0 : conCorreo.length, sinCorreo: todos.length - conCorreo.length });
        }
        if (!asunto || !cuerpoTxt) throw error(400, 'Escribe el asunto y el mensaje');
        if (canal !== 'app' && !correoListo()) throw error(400, 'El correo saliente no está configurado');
        const r2 = await crearLote({ asunto, cuerpo: cuerpoTxt, canal, plantilla: texto(b.plantilla, 60) || null, segmento: seg, por: yo.id, de: 'Guitar Challenge' });
        await anotar(yo.id, 'mensajes.masivo', { lote: r2.lote, canal, app: r2.app, correos: r2.correos });
        const p = r2.correos ? await procesarLote(r2.lote, 40) : { quedan: 0 };
        return ok({ ...r2, quedan: p.quedan });
      }
      case 'procesar': { const lote = ID(b.lote); if (!lote) throw error(400, 'Falta el lote'); return ok(await procesarLote(lote, 80)); }
      case 'documento': return ok(await guardarDocumento(b, yo));
      case 'leccion': { const r = await guardarLeccion(b, yo); return ok({ ...r, filas: await filasContenido() }); }
      case 'contenido_estado': await estadoContenido(b, yo); return ok({ filas: await filasContenido() });
      case 'contenido_original': await originalContenido(b, yo); return ok({ filas: await filasContenido() });
      case 'contenido_orden': await ordenContenido(b, yo); return ok({ filas: await filasContenido() });
      case 'nivel': await guardarNivel(b, yo); return ok({ filas: await filasContenido() });
      case 'importar': { const r = await importarContenido(b, yo); return ok({ ...r, filas: await filasContenido() }); }
      case 'version': await volverAVersion(b, yo); return ok({ filas: await filasContenido() });
    }
    return res.status(404).json({ error: 'Ruta desconocida' });
  } catch (e) {
    if (e.status && e.status < 600) return res.status(e.status).json({ error: e.message });
    return fallo(res, `admin ${r}`, e);
  }
}
