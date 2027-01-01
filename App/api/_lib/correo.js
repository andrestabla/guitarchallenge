// Mensajes: plantillas con la marca, correo por Amazon SES y notificaciones dentro de la app.
//
//   avisar(plantilla, usuarioId, vars)   mensaje automático (bienvenida, aporte confirmado…): app y/o correo según la plantilla
//   enviarCorreo({ para, asunto, cuerpo, … })   un correo suelto, con registro en «envios»
//   crearLote / procesarLote             envíos masivos en cola, en tandas
//   renderizar(asunto, cuerpo, vars)      → { asunto, html, texto }   para vista previa y envío
//
// El cuerpo de las plantillas usa un formato sencillo:
//   párrafos separados por una línea en blanco · **negrita** · [texto](https://…) · «- » al inicio para listas
//   «## Título» · [[Texto del botón|/#/ruta]] en su propia línea · variables {{nombre}}, {{primer_nombre}}…
import { sql } from './bd.js';
import { pedirAWS } from './aws.js';
import { cargar, valor, ajuste, SITIO, firmar } from './ajustes.js';

// ---------- Plantillas del sistema ----------
export const VARIABLES = [
  ['nombre', 'Nombre completo'], ['primer_nombre', 'Primer nombre'], ['correo', 'Correo'], ['sitio', 'Nombre del sitio'],
  ['libres', 'Lecciones libres'], ['plan', 'Plan del aporte'], ['hasta', 'Fecha de vigencia'], ['enlace', 'Enlace principal'],
  ['clase', 'Nombre de la clase'], ['profesor', 'Nombre del profesor'], ['mensaje', 'Texto del mensaje'], ['usuario', 'Usuario'],
  ['caso', 'Número del caso de soporte'], ['asunto', 'Asunto del caso'], ['tipo', 'Tipo de caso'], ['contexto', 'Datos del caso'],
];
export const PLANTILLAS = {
  bienvenida: { nombre: 'Bienvenida', canal: 'ambos', cuando: 'Al crear la cuenta',
    asunto: 'Tu ruta en {{sitio}} ya está lista',
    cuerpo: `Hola, {{primer_nombre}}:

Ya tienes tu cuenta. Tu avance, tus púas y tus insignias se guardan en ella y te acompañan en cualquier equipo.

Las primeras {{libres}} lecciones son libres. Empieza por afinar la guitarra y por la primera lección: en menos de diez minutos estarás tocando.

[[Empezar mi ruta|/#/ruta]]

Si en algún momento tienes una pregunta, escríbenos en [Soporte](/#/soporte).` },
  aporte_confirmado: { nombre: 'Aporte confirmado', canal: 'ambos', cuando: 'Cuando una pasarela confirma un aporte',
    asunto: 'Gracias por tu aporte, {{primer_nombre}}',
    cuerpo: `Hola, {{primer_nombre}}:

Recibimos tu aporte **{{plan}}**. Ya tienes toda la ruta abierta, vigente hasta el **{{hasta}}**.

Tu aporte paga servidores, la grabación de los videos y las lecciones nuevas de este proyecto sin ánimo de lucro.

[[Seguir mi ruta|/#/ruta]]` },
  aporte_cancelado: { nombre: 'Renovación cancelada', canal: 'ambos', cuando: 'Cuando alguien cancela la renovación',
    asunto: 'Cancelaste la renovación de tu aporte',
    cuerpo: `Hola, {{primer_nombre}}:

Cancelaste la renovación de tu aporte. No se te cobrará de nuevo y conservas toda la ruta hasta el **{{hasta}}**.

Si fue un error, puedes volver a aportar cuando quieras.

[[Ver aportes|/#/aportes]]` },
  aporte_por_vencer: { nombre: 'Aporte por vencer', canal: 'ambos', cuando: 'Tres días antes de vencer un aporte que no se renueva solo',
    asunto: 'Tu aporte vence el {{hasta}}',
    cuerpo: `Hola, {{primer_nombre}}:

Tu aporte **{{plan}}** vence el **{{hasta}}** y no se renueva solo. Para seguir con la ruta completa después de esa fecha, haz un nuevo aporte.

[[Renovar mi aporte|/#/aportes]]` },
  mensaje_profesor: { nombre: 'Mensaje de un profesor', canal: 'ambos', cuando: 'Cuando un profesor escribe a su clase',
    asunto: '{{profesor}} escribió a {{clase}}',
    cuerpo: `Hola, {{primer_nombre}}:

{{profesor}} te escribió desde la clase **{{clase}}**:

{{mensaje}}

[[Ir a mi ruta|/#/ruta]]` },
  documento_actualizado: { nombre: 'Política actualizada', canal: 'app', cuando: 'Al publicar una nueva versión de la política o las condiciones',
    asunto: 'Actualizamos {{mensaje}}',
    cuerpo: `Publicamos una nueva versión de {{mensaje}}, vigente desde el {{hasta}}.

[[Leer los cambios|{{enlace}}]]` },
  prueba: { nombre: 'Correo de prueba', canal: 'correo', cuando: 'Al probar la integración de correo',
    asunto: 'Correo de prueba de {{sitio}}',
    cuerpo: `Hola, {{primer_nombre}}:

Si lees esto, el correo saliente de **{{sitio}}** funciona: dominio verificado, firma DKIM y remitente propio.

[[Abrir el panel|/#/admin/integraciones]]` },
  verificar_correo: { nombre: 'Confirmar el correo', canal: 'correo', cuando: 'Al crear una cuenta con usuario y contraseña (siempre se envía)',
    asunto: 'Confirma tu correo en {{sitio}}',
    cuerpo: `Hola, {{primer_nombre}}:

Creaste tu cuenta en {{sitio}} con el usuario **{{usuario}}**. Confirma que este correo es tuyo: así podrás recuperar tu contraseña si la olvidas.

[[Confirmar mi correo|{{enlace}}]]

El enlace vale 48 horas. Si no fuiste tú, ignora este correo.` },
  recuperar_clave: { nombre: 'Recuperar la contraseña', canal: 'correo', cuando: 'Cuando alguien pide recuperar su contraseña (siempre se envía)',
    asunto: 'Elige una contraseña nueva para {{sitio}}',
    cuerpo: `Hola, {{primer_nombre}}:

Pediste recuperar el acceso a tu cuenta (usuario **{{usuario}}**). Elige una contraseña nueva con este botón:

[[Elegir mi contraseña|{{enlace}}]]

El enlace vale una hora y sirve una sola vez. Si no lo pediste, ignora este correo: tu contraseña no cambia.` },
  correo_nuevo: { nombre: 'Confirmar el correo nuevo', canal: 'correo', cuando: 'Cuando alguien cambia el correo de su perfil (siempre se envía)',
    asunto: 'Confirma tu correo nuevo en {{sitio}}',
    cuerpo: `Hola, {{primer_nombre}}:

Pediste usar este correo en tu cuenta de {{sitio}}. Confírmalo con este botón; hasta entonces seguimos usando el anterior.

[[Confirmar este correo|{{enlace}}]]

El enlace vale 48 horas. Si no fuiste tú, ignora este correo.` },
  soporte_caso: { nombre: 'Soporte: caso para el equipo', canal: 'correo', cuando: 'Cuando alguien envía un caso o responde en él; llega al correo del equipo (siempre se envía)',
    asunto: '[Caso {{caso}}] {{tipo}}: {{asunto}}',
    cuerpo: `**{{nombre}}** ({{correo}}) escribió a soporte:

{{mensaje}}

{{contexto}}

[[Abrir el caso en el panel|{{enlace}}]]

Responde desde el panel para que la respuesta quede en el caso. Si respondes a este correo, le llega a la persona pero no queda registrada.` },
  soporte_recibido: { nombre: 'Soporte: caso recibido', canal: 'correo', cuando: 'Cuando alguien con cuenta envía un caso',
    asunto: 'Recibimos tu caso {{caso}}: {{asunto}}',
    cuerpo: `Hola, {{primer_nombre}}:

Recibimos tu mensaje y ya lo tiene el equipo. Te avisaremos por correo y en la app cuando te respondamos.

[[Ver mi caso|{{enlace}}]]

Esto fue lo que nos escribiste:

{{mensaje}}` },
  soporte_respuesta: { nombre: 'Soporte: respuesta del equipo', canal: 'ambos', cuando: 'Cuando el equipo responde un caso (siempre se envía)',
    asunto: 'Respuesta a tu caso {{caso}}: {{asunto}}',
    cuerpo: `Hola, {{primer_nombre}}:

{{mensaje}}

[[Ver el caso y responder|{{enlace}}]]` },
  soporte_cerrado: { nombre: 'Soporte: caso cerrado', canal: 'app', cuando: 'Cuando el equipo cierra un caso sin escribir una respuesta',
    asunto: 'Cerramos tu caso {{caso}}: {{asunto}}',
    cuerpo: `Si todavía necesitas ayuda, responde en el caso y lo abrimos de nuevo.` },
};

// Plantillas de seguridad: se envían aunque estén desactivadas o la persona haya pedido no recibir correos
export const SEGURIDAD = ['verificar_correo', 'recuperar_clave', 'correo_nuevo', 'soporte_caso', 'soporte_respuesta'];
export async function correoDirecto(id, usuario, para, extra = {}) {
  try {
    await cargar();
    const p = await plantilla(id);
    const r = renderizar(p.asunto, p.cuerpo, variables(usuario, { usuario: usuario.usuario || usuario.email, ...extra }));
    return await enviarCorreo({ para, asunto: r.asunto, html: r.html, texto: r.texto, plantilla: id, usuarioId: usuario.id });
  } catch (e) { console.error('correoDirecto', id, e); return { ok: false, error: e.message }; }
}

export async function plantilla(id) {
  const [f] = await sql`SELECT * FROM plantillas WHERE id = ${id}`;
  const base = PLANTILLAS[id];
  if (!f && !base) return null;
  return { id, sistema: !!base, cuando: base?.cuando || null, activa: f ? f.activa : true,
    nombre: f?.nombre || base.nombre, asunto: f?.asunto || base.asunto, cuerpo: f?.cuerpo || base.cuerpo, canal: f?.canal || base.canal,
    editada: !!f, actualizado: f?.actualizado || null };
}
export async function listarPlantillas() {
  const filas = await sql`SELECT * FROM plantillas ORDER BY nombre`;
  const por = Object.fromEntries(filas.map(f => [f.id, f]));
  const sis = await Promise.all(Object.keys(PLANTILLAS).map(plantilla));
  const propias = filas.filter(f => !PLANTILLAS[f.id]).map(f => ({ id: f.id, sistema: false, cuando: null, activa: f.activa, nombre: f.nombre, asunto: f.asunto, cuerpo: f.cuerpo, canal: f.canal, editada: true, actualizado: f.actualizado }));
  return [...sis, ...propias].map(p => ({ ...p, editada: !!por[p.id] }));
}

// ---------- Formato y marca ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function urlSegura(u, base) {
  u = String(u).trim().replace(/&amp;/g, '&');
  if (/^https?:\/\//i.test(u)) return u;
  if (/^mailto:/i.test(u)) return u;
  if (u.startsWith('/')) return base + u;
  if (u.startsWith('#')) return base + '/' + u;
  return null;
}
// Formato sencillo → HTML. e: estilos en línea por etiqueta (para correo) o nada (para la web)
export function formato(texto, { base = SITIO(), e = {}, boton } = {}) {
  const st = t => (e[t] ? ` style="${e[t]}"` : '');
  const enLinea = t => esc(t)
    .replace(/\*\*(.+?)\*\*/g, `<strong${st('strong')}>$1</strong>`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, u) => { const s = urlSegura(u, base); return s ? `<a href="${esc(s)}"${st('a')}>${txt}</a>` : txt; })
    .replace(/\n/g, '<br>');
  return String(texto || '').replace(/\r/g, '').split(/\n{2,}/).map(b => b.trim()).filter(Boolean).map(b => {
    let m;
    if ((m = /^\[\[([^|\]]+)\|([^\]]+)\]\]$/.exec(b))) {
      const u = urlSegura(m[2], base);
      if (!u) return `<p${st('p')}>${esc(m[1])}</p>`;
      return boton ? boton(esc(m[1]), esc(u)) : `<p><a class="btn primario" href="${esc(u)}">${esc(m[1])}</a></p>`;
    }
    if ((m = /^#{1,3}\s+(.+)$/.exec(b)) && !b.includes('\n')) return `<h2${st('h2')}>${enLinea(m[1])}</h2>`;
    const lineas = b.split('\n');
    if (lineas.every(l => /^[-*•]\s+/.test(l))) return `<ul${st('ul')}>${lineas.map(l => `<li${st('li')}>${enLinea(l.replace(/^[-*•]\s+/, ''))}</li>`).join('')}</ul>`;
    return `<p${st('p')}>${enLinea(b)}</p>`;
  }).join('\n');
}
export function textoPlano(texto, base = SITIO()) {
  return String(texto || '').replace(/\r/g, '')
    .replace(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/gm, (m, t, u) => `${t}: ${urlSegura(u, base) || ''}`)
    .replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `${t} (${urlSegura(u, base) || ''})`)
    .replace(/^#{1,3}\s+/gm, '').trim();
}

const fechaLarga = v => { try { return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' }).format(new Date(v)); } catch { return String(v || ''); } };
export function variables(usuario = {}, extra = {}) {
  const id = ajuste('identidad');
  const nombre = usuario.nombre || (usuario.email || usuario.correo || '').split('@')[0] || '';
  return { nombre, primer_nombre: nombre.split(' ')[0] || nombre, correo: usuario.email || '', sitio: id.nombre,
    libres: String(ajuste('planes').libres), enlace: SITIO(), ...extra, ...(extra.hasta ? { hasta: fechaLarga(extra.hasta) } : {}) };
}
export const sustituir = (t, vars) => String(t || '').replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vars[k] ?? ''));

// Correo HTML con la marca (colores, logo y pie del ajuste «identidad»)
export function renderizar(asunto, cuerpo, vars = {}, { baja } = {}) {
  const id = ajuste('identidad'), c = id.colores, base = SITIO();
  const a = sustituir(asunto, vars), t = sustituir(cuerpo, vars);
  const logo = /^https:\/\//.test(id.logo || '') ? id.logo : `${base}/img/marca/marca-correo.png`;
  const fuente = "font-family:Arial,Helvetica,sans-serif;";
  const contenido = formato(t, { base, e: {
    p: `margin:0 0 16px;${fuente}font-size:16px;line-height:1.6;color:${c.tinta};`,
    h2: `margin:8px 0 12px;font-family:'Arial Narrow',Arial,sans-serif;font-size:24px;line-height:1.15;font-weight:800;color:${c.tinta};`,
    ul: 'margin:0 0 16px;padding-left:22px;', li: `margin:0 0 6px;${fuente}font-size:16px;line-height:1.55;color:${c.tinta};`,
    a: `color:${c.apoyo};text-decoration:underline;`, strong: 'font-weight:700;',
  }, boton: (txt, u) => `<table role="presentation" cellspacing="0" cellpadding="0" style="margin:6px 0 20px;"><tr><td style="background:${c.acento};border-radius:6px;">`
      + `<a href="${u}" style="display:inline-block;padding:13px 24px;${fuente}font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:6px;">${txt}</a></td></tr></table>` });
  const previa = esc(textoPlano(t, base).replace(/\s+/g, ' ').slice(0, 110));
  const redes = Object.entries(id.redes || {}).filter(([, u]) => /^https:\/\//.test(u || '')).map(([k, u]) => `<a href="${esc(u)}" style="color:#6b625c;">${k[0].toUpperCase() + k.slice(1)}</a>`).join(' · ');
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(a)}</title></head>
<body style="margin:0;padding:0;background:#edf6f1;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${previa}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#edf6f1;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border:1.5px solid ${c.tinta};border-radius:6px;border-collapse:separate;">
<tr><td style="background:${c.campo};padding:18px 28px;border-bottom:4px solid ${c.acento};border-radius:5px 5px 0 0;">
<table role="presentation" cellspacing="0" cellpadding="0"><tr><td style="padding-right:12px;"><img src="${esc(logo)}" width="40" height="40" alt="" style="display:block;border:0;"></td>
<td style="font-family:'Arial Narrow',Arial,sans-serif;font-size:22px;font-weight:800;color:${c.tinta};letter-spacing:-.01em;">${esc(id.nombre)}<br><span style="${fuente}font-size:13px;font-weight:400;color:${c.tinta};">${esc(id.lema)}</span></td></tr></table>
</td></tr>
<tr><td style="padding:30px 28px 14px;">${contenido}</td></tr>
<tr><td style="padding:18px 28px 24px;border-top:1px solid #d4e3db;${fuente}font-size:13px;line-height:1.55;color:#6b625c;">
${esc(id.pie)}${id.contacto ? `<br>Escríbenos: <a href="mailto:${esc(id.contacto)}" style="color:#6b625c;">${esc(id.contacto)}</a>` : ''}${redes ? `<br>${redes}` : ''}
<br><a href="${base}" style="color:#6b625c;">${esc(base.replace(/^https?:\/\//, ''))}</a> · <a href="${base}/privacidad" style="color:#6b625c;">Privacidad</a>${baja ? ` · <a href="${esc(baja)}" style="color:#6b625c;">No quiero recibir estos correos</a>` : ''}
</td></tr></table></td></tr></table></body></html>`;
  const texto = `${textoPlano(t, base)}\n\n—\n${id.pie}\n${base}${baja ? `\nNo quiero recibir estos correos: ${baja}` : ''}`;
  return { asunto: a, html, texto, cuerpoTexto: textoPlano(t, base) };
}

export const enlaceBaja = usuarioId => `${SITIO()}/api/sitio?r=baja&u=${usuarioId}&t=${firmar('baja:' + usuarioId)}`;

// ---------- SES ----------
export const correoListo = () => !!(valor('SES_ACCESS_KEY_ID') && valor('SES_SECRET_ACCESS_KEY') && valor('SES_REMITENTE') && valor('SES_REGION'));
const claves = () => ({ id: valor('SES_ACCESS_KEY_ID'), secreto: valor('SES_SECRET_ACCESS_KEY') });
async function ses(ruta, metodo = 'GET', cuerpo) {
  const region = valor('SES_REGION') || 'us-east-1';
  const r = await pedirAWS({ metodo, url: `https://email.${region}.amazonaws.com${ruta}`, region, servicio: 'ses', claves: claves(),
    cuerpo: cuerpo ? JSON.stringify(cuerpo) : '', cabeceras: cuerpo ? { 'content-type': 'application/json' } : {} });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.message || d.Message || `SES respondió ${r.status}`), { status: 502 });
  return d;
}
export const cuentaSES = () => ses('/v2/email/account');

async function mandarSES({ para, asunto, html, texto, plantilla, baja, responderA }) {
  const responder = responderA || valor('SES_RESPONDER_A');
  const cuerpo = {
    FromEmailAddress: valor('SES_REMITENTE'),
    Destination: { ToAddresses: [para] },
    ...(responder ? { ReplyToAddresses: [responder] } : {}),
    Content: { Simple: {
      Subject: { Data: asunto, Charset: 'UTF-8' },
      Body: { Html: { Data: html, Charset: 'UTF-8' }, Text: { Data: texto, Charset: 'UTF-8' } },
      ...(baja ? { Headers: [{ Name: 'List-Unsubscribe', Value: `<${baja}>` }, { Name: 'List-Unsubscribe-Post', Value: 'List-Unsubscribe=One-Click' }] } : {}),
    } },
    ...(valor('SES_CONFIG_SET') ? { ConfigurationSetName: valor('SES_CONFIG_SET') } : {}),
    EmailTags: [{ Name: 'plantilla', Value: String(plantilla || 'suelto').replace(/[^\w-]/g, '_').slice(0, 60) }],
  };
  try { return (await ses('/v2/email/outbound-emails', 'POST', cuerpo)).MessageId; }
  catch (e) {
    if (baja && /header/i.test(e.message)) { delete cuerpo.Content.Simple.Headers; return (await ses('/v2/email/outbound-emails', 'POST', cuerpo)).MessageId; }
    throw e;
  }
}

// Envía un correo ya renderizado y deja el registro. responderA: quién recibe las respuestas (por omisión, SES_RESPONDER_A).
// Devuelve { ok, id, error }
export async function enviarCorreo({ para, asunto, html, texto, plantilla = null, usuarioId = null, loteId = null, envioId = null, baja = null, responderA = null }) {
  await cargar();
  let id = envioId;
  if (!id) [{ id }] = await sql`INSERT INTO envios (lote_id, plantilla, usuario_id, destino, asunto) VALUES (${loteId}, ${plantilla}, ${usuarioId}, ${para}, ${asunto}) RETURNING id`;
  if (!correoListo()) {
    await sql`UPDATE envios SET estado = 'fallido', detalle = 'El correo saliente no está configurado', actualizado = now() WHERE id = ${id}`;
    return { ok: false, id, error: 'El correo saliente no está configurado' };
  }
  try {
    const mensaje = await mandarSES({ para, asunto, html, texto, plantilla, baja, responderA });
    await sql`UPDATE envios SET estado = 'enviado', mensaje_id = ${mensaje}, asunto = ${asunto}, actualizado = now() WHERE id = ${id}`;
    return { ok: true, id, mensaje };
  } catch (e) {
    await sql`UPDATE envios SET estado = 'fallido', detalle = ${String(e.message).slice(0, 300)}, actualizado = now() WHERE id = ${id}`;
    return { ok: false, id, error: e.message };
  }
}

// ---------- Notificaciones dentro de la app ----------
export async function notificar(usuarioId, { titulo, cuerpo = '', enlace = null, de = null }) {
  await sql`INSERT INTO notificaciones (usuario_id, titulo, cuerpo, enlace, de) VALUES (${usuarioId}::bigint, ${String(titulo).slice(0, 200)}, ${String(cuerpo).slice(0, 2000)}, ${enlace}, ${de})`;
}
const enlaceApp = e => (typeof e === 'string' && /^(#\/|\/)/.test(e) ? e : null);

// Mensaje automático. Nunca lanza: un fallo de correo no debe romper un pago ni un ingreso.
export async function avisar(id, usuarioId, extra = {}) {
  try {
    await cargar();
    const p = await plantilla(id);
    if (!p || !p.activa) return;
    const [u] = await sql`SELECT id, nombre, email, estado FROM usuarios WHERE id = ${usuarioId}::bigint`;
    if (!u || u.estado !== 'activo') return;
    const vars = variables(u, extra);
    const r = renderizar(p.asunto, p.cuerpo, vars);
    if (p.canal === 'app' || p.canal === 'ambos') await notificar(u.id, { titulo: r.asunto, cuerpo: r.cuerpoTexto, enlace: enlaceApp(extra.enlace) || enlaceApp(/\[\[[^|]+\|([^\]]+)\]\]/.exec(p.cuerpo)?.[1]), de: extra.de || null });
    if (p.canal === 'correo' || p.canal === 'ambos') await enviarCorreo({ para: u.email, asunto: r.asunto, html: r.html, texto: r.texto, plantilla: id, usuarioId: u.id });
  } catch (e) { console.error('avisar', id, e); }
}

// ---------- Envíos masivos ----------
// segmento: { rol, aporte: 'con'|'sin'|'', activos: días, clase: id, ids: [..] } · solo cuentas activas;
// el correo masivo respeta a quien pidió no recibir correos (usuarios.correos = false)
export async function destinatarios(seg = {}, { soloCorreo = false } = {}) {
  const rol = ['estudiante', 'profesor', 'admin'].includes(seg.rol) ? seg.rol : null;
  const aporte = ['con', 'sin'].includes(seg.aporte) ? seg.aporte : null;
  const dias = Number(seg.activos) > 0 ? Math.min(365, Number(seg.activos)) : null;
  const clase = /^\d+$/.test(String(seg.clase || '')) ? String(seg.clase) : null;
  const ids = Array.isArray(seg.ids) ? seg.ids.filter(x => /^\d+$/.test(String(x))).map(String).slice(0, 5000) : null;
  return sql`
    SELECT u.id, u.nombre, u.email FROM usuarios u
    WHERE u.estado = 'activo'
      AND (${soloCorreo}::boolean = false OR u.correos)
      AND (${rol}::text IS NULL OR u.rol = ${rol})
      AND (${ids}::bigint[] IS NULL OR u.id = ANY(${ids}::bigint[]))
      AND (${clase}::bigint IS NULL OR EXISTS (SELECT 1 FROM clase_miembros m WHERE m.clase_id = ${clase}::bigint AND m.usuario_id = u.id))
      AND (${dias}::int IS NULL OR u.ultimo_ingreso > now() - make_interval(days => ${dias ?? 0}::int)
           OR EXISTS (SELECT 1 FROM avance a WHERE a.usuario_id = u.id AND a.actualizado > now() - make_interval(days => ${dias ?? 0}::int)))
      AND (${aporte}::text IS NULL OR (${aporte} = 'con') = EXISTS (
            SELECT 1 FROM aportes p WHERE p.usuario_id = u.id AND p.estado IN ('activo','cancelado') AND (p.hasta IS NULL OR p.hasta > now())))
    ORDER BY u.id`;
}

export async function crearLote({ asunto, cuerpo, canal, plantilla = null, segmento = {}, por, de = null }) {
  await cargar();
  const conCorreo = canal === 'correo' || canal === 'ambos', conApp = canal === 'app' || canal === 'ambos';
  const todos = await destinatarios(segmento);
  const conCorreos = conCorreo ? await destinatarios(segmento, { soloCorreo: true }) : [];
  const [lote] = await sql`INSERT INTO lotes (asunto, plantilla, segmento, cuerpo, canal, total, por)
    VALUES (${asunto}, ${plantilla}, ${JSON.stringify(segmento)}::jsonb, ${cuerpo}, ${canal}, ${conCorreos.length}, ${por}) RETURNING id`;
  if (conApp && todos.length) {
    const r = renderizar(asunto, cuerpo, variables({}));
    const enlace = enlaceApp(/\[\[[^|]+\|([^\]]+)\]\]/.exec(cuerpo)?.[1]);
    // El cuerpo en la app se personaliza solo con las variables comunes; el nombre va en el saludo del correo
    await sql`INSERT INTO notificaciones (usuario_id, titulo, cuerpo, enlace, de)
      SELECT x, ${r.asunto.slice(0, 200)}, ${r.cuerpoTexto.slice(0, 2000)}, ${enlace}, ${de} FROM unnest(${todos.map(u => String(u.id))}::bigint[]) AS x`;
  }
  if (conCorreos.length) {
    await sql`INSERT INTO envios (lote_id, plantilla, usuario_id, destino, asunto)
      SELECT ${lote.id}, ${plantilla}, x.id, x.email, ${asunto} FROM unnest(${conCorreos.map(u => String(u.id))}::bigint[], ${conCorreos.map(u => u.email)}::text[]) AS x(id, email)`;
  }
  return { lote: String(lote.id), app: conApp ? todos.length : 0, correos: conCorreos.length };
}

// Envía la siguiente tanda de un lote (o de todos, si lote es null). Devuelve cuántos quedan.
export async function procesarLote(loteId = null, max = 60) {
  await cargar();
  const pendientes = await sql`
    SELECT e.id, e.destino, e.usuario_id, e.plantilla, l.asunto, l.cuerpo, u.nombre, u.email, u.correos FROM envios e
    JOIN lotes l ON l.id = e.lote_id LEFT JOIN usuarios u ON u.id = e.usuario_id
    WHERE e.estado = 'en_cola' AND (${loteId}::bigint IS NULL OR e.lote_id = ${loteId}::bigint)
    ORDER BY e.id LIMIT ${max}`;
  let i = 0;
  const trabajador = async () => {
    while (i < pendientes.length) {
      const f = pendientes[i++];
      if (f.usuario_id && f.correos === false) { await sql`UPDATE envios SET estado = 'omitido', detalle = 'Pidió no recibir correos', actualizado = now() WHERE id = ${f.id}`; continue; }
      const baja = f.usuario_id ? enlaceBaja(f.usuario_id) : null;
      const r = renderizar(f.asunto, f.cuerpo, variables({ nombre: f.nombre, email: f.email || f.destino }), { baja });
      await enviarCorreo({ para: f.destino, asunto: r.asunto, html: r.html, texto: r.texto, plantilla: f.plantilla || 'masivo', envioId: f.id, baja });
    }
  };
  await Promise.all(Array.from({ length: 6 }, trabajador));      // SES permite 14 por segundo
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM envios WHERE estado = 'en_cola' AND (${loteId}::bigint IS NULL OR lote_id = ${loteId}::bigint)`;
  return { enviados: pendientes.length, quedan: n };
}
