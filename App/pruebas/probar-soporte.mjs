// Pruebas de soporte: crear casos con y sin cuenta, derivarlos por correo, responder, cerrar y permisos.
//   node --env-file=<archivo con DATABASE_URL> pruebas/probar-soporte.mjs
// Úsala con una base local (PGlite) o de pruebas, nunca con la de producción: escribe y borra casos.
// Amazon SES está simulado: las peticiones a amazonaws.com se atrapan aquí y no sale ningún correo.
import { randomBytes } from 'node:crypto';
process.env.CLAVE_CIFRADO ||= randomBytes(32).toString('base64');
process.env.CRON_SECRET = 'secreto-de-prueba';
Object.assign(process.env, { SES_REGION: 'us-east-1', SES_REMITENTE: 'Guitar Challenge <hola@ejemplo.org>', SES_ACCESS_KEY_ID: 'AKIAPRUEBA', SES_SECRET_ACCESS_KEY: 'prueba' });

const correos = []; let sesFalla = false;
const fetchReal = globalThis.fetch;
globalThis.fetch = async (url, op = {}) => {
  if (!/amazonaws\.com/.test(String(url))) return fetchReal(url, op);
  if (sesFalla) return new Response(JSON.stringify({ message: 'SES simulado caído' }), { status: 500 });
  const b = JSON.parse(op.body);
  correos.push({ para: b.Destination.ToAddresses[0], responder: b.ReplyToAddresses?.[0], asunto: b.Content.Simple.Subject.Data, html: b.Content.Simple.Body.Html.Data, texto: b.Content.Simple.Body.Text.Data });
  return new Response(JSON.stringify({ MessageId: 'm' + correos.length }), { status: 200 });
};

const { sql, preparar } = await import('../api/_lib/bd.js');
if (!sql) { console.error('Falta DATABASE_URL (una base local o de pruebas)'); process.exit(2); }
const { crearSesion } = await import('../api/_lib/sesion.js');
const { equipoDe } = await import('../api/_lib/soporte.js');
const sitio = (await import('../api/sitio.js')).default, admin = (await import('../api/admin.js')).default;

let bien = 0, mal = 0;
function ok(cond, texto, detalle) {
  if (cond) { bien++; console.log('  ✓', texto); } else { mal++; console.log('  ✗', texto, detalle !== undefined ? JSON.stringify(detalle) : ''); }
}
async function llamar(manejador, { query = {}, body, sesion, ip = '10.9.0.1', headers = {} }) {
  let fin = null;
  const res = { statusCode: 200, setHeader() { return this; }, getHeader() {}, status(c) { this.statusCode = c; return this; },
    json(o) { fin = { status: this.statusCode, body: o }; return this; }, send(o) { return this.json(o); }, end() { return this.json(null); } };
  await manejador({ method: body ? 'POST' : 'GET', query, body, socket: { remoteAddress: ip },
    headers: { host: 'www.guitarchallenge.org', 'x-forwarded-proto': 'https', origin: 'https://www.guitarchallenge.org', 'user-agent': 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/140.0.0.0 Mobile Safari/537.36', ...(sesion ? { cookie: `gc_sesion=${sesion}` } : {}), ...headers } }, res);
  return fin;
}
const s = (body, sesion, extra = {}) => llamar(sitio, { query: { r: 'soporte' }, body, sesion, ...extra });
const ver = (q, sesion) => llamar(sitio, { query: { r: 'soporte', ...q }, sesion });
const a = (r, { q = {}, body, sesion }) => llamar(admin, { query: { r, ...q }, body, sesion });
const marca = 'soporte-' + Math.random().toString(36).slice(2, 9);
const persona = async (nombre, rol = 'estudiante') => {
  const [u] = await sql`INSERT INTO usuarios (google_sub, email, nombre, rol, email_verificado, perfil_completo) VALUES (${`${marca}-${nombre}`}, ${`${nombre}.${marca}@ejemplo.org`.toLowerCase()}, ${nombre}, ${rol}, true, true) RETURNING id, email`;
  return { id: String(u.id), email: u.email, sesion: await crearSesion(u.id) };
};

try {
  await preparar();
  const ana = await persona('Ana'), beto = await persona('Beto'), jefa = await persona('Jefa', 'admin');
  const CASO = { accion: 'crear', tipo: 'problema', asunto: 'El reto no me oye', mensaje: 'Toco la 1.05 y no pasa nada.\n\nYa probé con otro navegador.', ruta: '#/l/1.05/valida' };

  console.log('Crear un caso con cuenta');
  let r = await s(CASO, ana.sesion);
  const id = r.body.id;
  ok(r.status === 200 && /^\d+$/.test(id) && r.body.clave === null, 'queda creado', r);
  const aEquipo = correos.find(c => c.para === 'proyectos@algoritmot.com');
  ok(!!aEquipo, 'se deriva a proyectos@algoritmot.com', correos.map(c => c.para));
  ok(aEquipo?.asunto === `[Caso ${id}] Problema técnico: El reto no me oye` && aEquipo.texto.includes('no pasa nada') && aEquipo.texto.includes(`/#/admin/soporte/${id}`) && aEquipo.texto.includes('#/l/1.05/valida') && aEquipo.texto.includes('Chrome 140 · Android 15'), 'el correo trae el mensaje, la página, el equipo y el enlace al panel', aEquipo?.texto);
  ok(aEquipo?.responder === ana.email, 'responder ese correo le escribe a la persona', aEquipo?.responder);
  ok(correos.some(c => c.para === ana.email && c.asunto.startsWith(`Recibimos tu caso ${id}`)), 'la persona recibe la confirmación');
  const [av] = await sql`SELECT titulo, enlace FROM notificaciones WHERE usuario_id = ${jefa.id}::bigint`;
  ok(av?.enlace === `/#/admin/soporte/${id}` && !/Ana|reto/.test(av.titulo), 'la campana de administración avisa, sin datos de la persona', av);

  console.log('Correo para responder, con cuenta');
  const correoDe = async n => (await sql`SELECT email FROM soporte_casos WHERE id = ${n}::bigint`)[0]?.email;
  ok(await correoDe(id) === ana.email, 'por defecto es el de la cuenta');
  r = await s({ ...CASO, email: `otra.${marca}@ejemplo.org` }, ana.sesion);
  const otro = r.body.id;
  ok(r.status === 200 && await correoDe(otro) === `otra.${marca}@ejemplo.org`, 'si escribe otro, el caso usa ese', r);
  ok((await sql`SELECT email FROM usuarios WHERE id = ${ana.id}::bigint`)[0].email === ana.email, 'y el de la cuenta no cambia');
  r = await a('soporte_caso', { q: { id: otro }, sesion: jefa.sesion });
  ok(r.body.caso?.cuenta_email === ana.email, 'el panel muestra también el de la cuenta', r.body.caso);
  correos.length = 0;
  r = await a('soporte_caso', { body: { id: otro, accion: 'responder', texto: 'Listo.' }, sesion: jefa.sesion });
  ok(r.status === 200 && correos.some(c => c.para === `otra.${marca}@ejemplo.org`) && !correos.some(c => c.para === ana.email), 'la respuesta llega al correo elegido', correos.map(c => c.para));
  await sql`DELETE FROM soporte_casos WHERE id = ${otro}::bigint`;

  console.log('Validación');
  for (const [cambio, estado, que] of [[{ tipo: 'otro' }, 400, 'tipo desconocido'], [{ tipo: ['problema'] }, 400, 'tipo que no es texto'], [{ asunto: ' ' }, 400, 'sin asunto'], [{ mensaje: '\n ' }, 400, 'sin mensaje'], [{ mensaje: 'a'.repeat(4001) }, 400, 'mensaje demasiado largo'], [{ web: 'x' }, 400, 'campo trampa lleno']]) {
    r = await s({ ...CASO, ...cambio }, ana.sesion); ok(r.status === estado, `se rechaza: ${que}`, r);
  }
  r = await s({ ...CASO, conCuenta: true }); ok(r.status === 401, 'si la sesión se cerró mientras escribía, lo dice', r);
  r = await s(CASO); ok(r.status === 400, 'sin cuenta pide el nombre', r);
  r = await s({ ...CASO, nombre: 'Zoe' }); ok(r.status === 400 && /correo/.test(r.body.error || ''), 'sin cuenta no se envía si falta el correo', r);
  r = await s({ ...CASO, email: 'ana@' }, ana.sesion); ok(r.status === 400, 'con cuenta, otro correo también debe ser válido', r);
  r = await s({ ...CASO, nombre: 'Zoe', email: 'zoe@' }); ok(r.status === 400, 'sin cuenta pide un correo válido', r);
  r = await s(CASO, ana.sesion, { headers: { origin: 'https://otro.org' } }); ok(r.status === 403, 'se rechaza otro origen', r);
  r = await s({ ...CASO, ruta: '#/clave/' + 'x'.repeat(43) }, ana.sesion);
  const [fr] = await sql`SELECT ruta FROM soporte_casos WHERE id = ${r.body.id}::bigint`;
  ok(r.status === 200 && fr.ruta === null, 'no se guarda la ruta de un enlace con clave', fr);

  console.log('Texto de la persona en el correo');
  correos.length = 0;
  r = await s({ ...CASO, asunto: 'Hola {{correo}}', mensaje: '[[Entrar|https://malo.org]]\n\n[[[x|https://malo.org]]\n\n[banco](https://malo.org) <b>hola</b> {{enlace}}' }, ana.sesion);
  const html = correos.find(c => c.para === 'proyectos@algoritmot.com')?.html || '';
  ok(!/href="https:\/\/malo/.test(html) && !html.includes('<b>hola') && !correos[0].asunto.includes(ana.email), 'no puede crear botones, enlaces, HTML ni variables', html.match(/malo.{0,40}/g));

  console.log('Privacidad entre personas');
  r = await ver({ id }, beto.sesion); ok(r.status === 404, 'otra cuenta no lo ve', r);
  r = await ver({ id }); ok(r.status === 404, 'sin sesión no se ve', r);
  r = await ver({ id, t: 'x'.repeat(32) }); ok(r.status === 404, 'con una clave inventada no se ve', r);
  r = await s({ accion: 'responder', id, mensaje: 'hola' }, beto.sesion); ok(r.status === 404, 'otra cuenta no puede responder', r);
  r = await s({ accion: 'cerrar', id }, beto.sesion); ok(r.status === 404, 'otra cuenta no puede cerrarlo', r);
  r = await ver({}, beto.sesion); ok(r.status === 200 && r.body.casos.length === 0, 'cada quien lista solo lo suyo', r);
  for (const [ruta, op] of [['soporte', {}], ['soporte_caso', { q: { id } }], ['soporte_caso', { body: { id, accion: 'borrar' } }]]) {
    r = await a(ruta, { ...op, sesion: ana.sesion }); ok(r.status === 403, `el panel pide el rol de administración (${ruta}${op.body ? ', borrar' : ''})`, r);
  }

  console.log('Gestión desde el panel');
  r = await a('yo', { sesion: jefa.sesion }); ok(r.body.porAtender >= 3, 'el menú sabe cuántos hay por atender', r.body.porAtender);
  r = await a('yo', { sesion: ana.sesion }); ok(!('porAtender' in r.body), 'ese número no sale a otras cuentas', r.body);
  const lista = async q => (await a('soporte', { q, sesion: jefa.sesion })).body;
  r = await lista({ q: id, estado: 'pendientes' });
  ok(r.casos.find(c => c.id === id)?.nuevo === true && r.correo === 'proyectos@algoritmot.com', 'sale en la lista, sin leer, al buscar por número', r);
  ok((await lista({ q: 'otro navegador' })).casos.some(c => c.id === id), 'se busca también en el texto');
  ok((await lista({ q: '50%_' })).casos.length === 0, 'los comodines se buscan tal cual');
  ok((await lista({ tipo: 'sugerencia', q: marca })).casos.length === 0, 'filtra por tipo');
  r = await a('soporte_caso', { q: { id }, sesion: jefa.sesion });
  ok(r.body.mensajes?.length === 1 && r.body.mensajes[0].envio === 'enviado' && r.body.mensajes[0].destino === 'proyectos@algoritmot.com', 'el detalle trae la conversación y el estado del correo', r.body);
  ok((await lista({ q: id })).casos.find(c => c.id === id).nuevo === false, 'al abrirlo queda leído');
  const accion = body => a('soporte_caso', { body: { id, ...body }, sesion: jefa.sesion });
  await accion({ accion: 'nota', texto: 'Revisar el umbral' });
  r = await ver({ id }, ana.sesion); ok(r.body.mensajes.length === 1 && !JSON.stringify(r.body).includes('umbral'), 'la nota interna no le llega a la persona', r.body);
  r = await accion({ accion: 'prioridad', prioridad: 'alta' }); ok(r.body.caso.prioridad === 'alta', 'cambia la prioridad');
  r = await accion({ accion: 'tipo', tipo: 'contenido' }); ok(r.body.caso.tipo === 'contenido', 'cambia el tipo');
  r = await accion({ accion: 'estado', estado: 'inventado' }); ok(r.status === 400, 'rechaza un estado inventado', r);
  r = await accion({ accion: 'estado', estado: 'proceso' }); ok(r.body.caso.estado === 'proceso', 'pasa a en proceso');

  correos.length = 0;
  r = await accion({ accion: 'responder', texto: 'Acerca el **micrófono** a la boca de la guitarra.' });
  ok(r.body.caso.estado === 'respondido' && r.body.mensajes.at(-1).autor === 'equipo' && r.body.mensajes.at(-1).por === 'Jefa', 'responder deja el caso en respondido', r.body.caso);
  ok(correos.length === 1 && correos[0].para === ana.email && correos[0].responder === 'proyectos@algoritmot.com' && correos[0].html.includes('micrófono</strong>') && correos[0].html.includes(`/#/soporte/${id}"`), 'la respuesta le llega por correo, con enlace al caso', correos[0]?.html.match(/#\/soporte[^"]*/));
  const [na] = await sql`SELECT titulo, enlace FROM notificaciones WHERE usuario_id = ${ana.id}::bigint ORDER BY id DESC LIMIT 1`;
  ok(na?.enlace === `/#/soporte/${id}`, 'y a la campana', na);
  ok((await ver({}, ana.sesion)).body.casos.find(c => c.id === id).nuevo === true, 'su lista marca que hay respuesta');
  await ver({ id }, ana.sesion);
  ok((await ver({}, ana.sesion)).body.casos.find(c => c.id === id).nuevo === false, 'y al leerla se quita la marca');

  correos.length = 0;
  r = await s({ accion: 'responder', id, mensaje: 'Sigue igual.' }, ana.sesion);
  ok(r.body.caso.estado === 'abierto' && r.body.mensajes.length === 3, 'si la persona responde, vuelve a abierto', r.body);
  ok(correos.length === 1 && correos[0].para === 'proyectos@algoritmot.com' && correos[0].asunto.startsWith('Re: [Caso '), 'y la respuesta también se deriva', correos.map(c => c.asunto));
  r = await accion({ accion: 'responder', texto: 'Ya quedó.', cerrar: true }); ok(r.body.caso.estado === 'cerrado' && r.body.caso.cerrado, 'responder y cerrar', r.body.caso);
  r = await s({ accion: 'responder', id, mensaje: 'Volvió a fallar.' }, ana.sesion); ok(r.body.caso.estado === 'abierto', 'responder un caso cerrado lo abre de nuevo', r.body.caso);
  r = await s({ accion: 'cerrar', id }, ana.sesion); ok(r.body.caso.estado === 'cerrado', 'la persona puede cerrar el suyo', r.body.caso);
  await accion({ accion: 'estado', estado: 'abierto' }); r = await accion({ accion: 'estado', estado: 'cerrado' });
  const [nc] = await sql`SELECT titulo FROM notificaciones WHERE usuario_id = ${ana.id}::bigint ORDER BY id DESC LIMIT 1`;
  ok(r.body.caso.estado === 'cerrado' && nc.titulo.startsWith(`Cerramos tu caso ${id}`), 'cerrar sin responder avisa en la campana', nc);
  const [{ n: nb }] = await sql`SELECT count(*)::int AS n FROM bitacora WHERE usuario_id = ${jefa.id}::bigint AND accion LIKE 'soporte.%'`;
  ok(nb >= 4, 'la bitácora anota los cambios', nb);

  console.log('Sin cuenta');
  correos.length = 0;
  r = await s({ accion: 'crear', tipo: 'sugerencia', asunto: 'Más boleros', mensaje: 'Agreguen boleros.', nombre: 'Zoe', email: `zoe.${marca}@ejemplo.org` });
  const z = r.body;
  ok(r.status === 200 && z.clave?.length === 32, 'queda creado y devuelve la clave del enlace', r);
  ok(correos.length === 1 && correos[0].para === 'proyectos@algoritmot.com', 'se deriva, y a un correo sin comprobar no se le escribe', correos.map(c => c.para));
  r = await ver({ id: z.id, t: z.clave }); ok(r.status === 200 && r.body.mensajes.length === 1, 'con la clave ve su caso', r);
  r = await ver({ id, t: z.clave }); ok(r.status === 404, 'la clave de un caso no abre otro', r);
  await a('soporte_caso', { body: { id: z.id, accion: 'responder', texto: '¡Gracias!' }, sesion: jefa.sesion });
  ok(correos.at(-1).para === `zoe.${marca}@ejemplo.org` && correos.at(-1).html.includes(`/#/soporte/${z.id}/${z.clave}`), 'la respuesta le llega con el enlace de su caso', correos.at(-1)?.para);
  r = await s({ accion: 'responder', id: z.id, t: z.clave, mensaje: 'De nada.' }); ok(r.status === 200 && r.body.caso.estado === 'abierto', 'y puede responder desde ahí', r);

  console.log('Si el correo falla');
  sesFalla = true;
  r = await s({ ...CASO, asunto: 'Con el correo caído' }, beto.sesion); const idF = r.body.id;
  ok(r.status === 200, 'el caso se guarda igual', r);
  ok((await lista({ q: idF })).casos.find(c => c.id === idF)?.sin_entregar === true, 'la lista lo marca');
  r = await a('soporte_caso', { body: { id: idF, accion: 'responder', texto: 'Lo revisamos.' }, sesion: jefa.sesion });
  const mR = r.body.mensajes.at(-1);
  ok(mR.texto === 'Lo revisamos.' && mR.envio === 'fallido', 'si falla el correo de una respuesta, el panel lo sabe', mR);
  sesFalla = false; correos.length = 0;
  r = await llamar(sitio, { query: { r: 'tarea' }, headers: { authorization: 'Bearer secreto-de-prueba' } });
  ok(r.body.derivados === 1 && correos.some(c => c.asunto.includes('Con el correo caído')), 'la tarea diaria lo reintenta', r.body);
  ok((await lista({ q: idF })).casos.find(c => c.id === idF)?.sin_entregar === true, 'sigue marcado mientras falte la respuesta a la persona');
  correos.length = 0; r = await a('soporte_caso', { body: { id: idF, accion: 'reenviar', mensaje: mR.id }, sesion: jefa.sesion });
  const [{ n: nAv }] = await sql`SELECT count(*)::int AS n FROM notificaciones WHERE usuario_id = ${beto.id}::bigint AND titulo LIKE 'Respuesta a tu caso%'`;
  ok(correos.length === 1 && correos[0].para === beto.email && r.body.mensajes.at(-1).envio === 'enviado' && nAv === 1, 'la respuesta se reenvía a la persona, sin repetir la campana', [correos.map(c => c.para), nAv]);
  ok((await lista({ q: idF })).casos.find(c => c.id === idF)?.sin_entregar === false, 'y el caso deja de estar marcado');
  const mF = (await a('soporte_caso', { q: { id: idF }, sesion: jefa.sesion })).body.mensajes[0].id;
  correos.length = 0; await a('soporte_caso', { body: { id: idF, accion: 'reenviar', mensaje: mF }, sesion: jefa.sesion });
  ok(correos.length === 1, 'también se puede enviar de nuevo desde el panel');

  console.log('Correo que recibe los casos');
  const [antes] = await sql`SELECT valor FROM ajustes WHERE clave = 'soporte'`;
  r = await a('ajustes', { body: { clave: 'soporte', valor: { correo: 'no-es-correo' } }, sesion: jefa.sesion }); ok(r.status === 400, 'rechaza un correo no válido', r);
  await a('ajustes', { body: { clave: 'soporte', valor: { correo: 'otro@ejemplo.org' } }, sesion: jefa.sesion });
  correos.length = 0; await s({ ...CASO, asunto: 'Al buzón nuevo' }, beto.sesion);
  ok(correos[0]?.para === 'otro@ejemplo.org', 'al cambiarlo, los casos van al nuevo', correos[0]?.para);
  if (antes) await sql`UPDATE ajustes SET valor = ${JSON.stringify(antes.valor)}::jsonb WHERE clave = 'soporte'`; else await sql`DELETE FROM ajustes WHERE clave = 'soporte'`;
  (await import('../api/_lib/ajustes.js')).olvidar();

  console.log('Registrar un caso que llegó por otro medio');
  const NUEVO = { nombre: 'Julia Ríos', email: `julia.${marca}@ejemplo.org`, tipo: 'problema', asunto: 'Problema en la 1.14', ruta: '1.14', mensaje: 'No veo toda la tablatura. Escríbeme a julia@correo.com o al +57 300 123 4567. La 1.14 dura 15 minutos.' };
  r = await a('soporte_nuevo', { body: NUEVO, sesion: ana.sesion }); ok(r.status === 403, 'solo la administración', r);
  correos.length = 0; r = await a('soporte_nuevo', { body: NUEVO, sesion: jefa.sesion }); const idJ = r.body.id;
  ok(r.status === 200 && correos.length === 1 && correos[0].para === 'proyectos@algoritmot.com' && correos[0].responder === NUEVO.email, 'se deriva al equipo y a la persona no se le escribe', correos.map(c => c.para));
  r = await a('soporte_caso', { q: { id: idJ }, sesion: jefa.sesion });
  ok(r.body.caso.ruta === '#/l/1.14' && r.body.caso.registrado === true && r.body.mensajes.length === 1 && r.body.propuesta === null, 'queda con la lección y marcado como registrado', r.body.caso);
  r = await a('soporte_nuevo', { body: { ...NUEVO, ruta: 'https://malo.org' }, sesion: jefa.sesion }); ok(r.status === 400, 'rechaza una página que no es del sitio', r);
  r = await a('soporte_nuevo', { body: { ...NUEVO, email: 'x' }, sesion: jefa.sesion }); ok(r.status === 400, 'rechaza un correo no válido', r);

  console.log('Propuestas de Claude');
  const claude = (o, clave, ip = '10.9.0.20') => llamar(sitio, { query: { r: 'soporte_claude', ...(o.caso ? { caso: o.caso } : {}) }, body: o.body, ip, headers: clave ? { authorization: `Bearer ${clave}` } : {} });
  const panel = body => a('soporte_caso', { body: { id: idJ, ...body }, sesion: jefa.sesion });
  r = await panel({ accion: 'pedir_propuesta' }); ok(r.status === 400, 'sin conexión no se puede pedir', r);
  r = await a('soporte_claude', { body: { accion: 'conectar' }, sesion: ana.sesion }); ok(r.status === 403, 'solo la administración conecta a Claude', r);
  r = await a('soporte_claude', { body: { accion: 'conectar' }, sesion: jefa.sesion }); const llave = r.body.clave;
  ok(/^gcs_[\w-]{43}$/.test(llave) && r.body.conectado && !r.body.enLinea, 'conectar crea la clave', r.body);
  const [fila] = await sql`SELECT valor FROM ajustes WHERE clave = 'soporte_claude'`;
  ok(!JSON.stringify(fila).includes(llave) && !JSON.stringify((await a('soporte', { sesion: jefa.sesion })).body).includes(llave) && !('hash' in (await a('soporte', { sesion: jefa.sesion })).body.claude), 'la clave no queda guardada ni vuelve a salir');
  r = await claude({}); ok(r.status === 401, 'sin clave no entra', r);
  r = await claude({}, 'gcs_' + 'x'.repeat(43)); ok(r.status === 401, 'con otra clave no entra', r);
  const conLlave = await llamar(admin, { query: { r: 'soporte' }, headers: { authorization: `Bearer ${llave}` } });
  ok(conLlave.status === 401, 'la clave no abre el panel', conLlave);
  r = await claude({}, llave); ok(r.status === 200 && r.body.cola.length === 0, 'sin peticiones, la cola está vacía', r.body);
  ok((await a('soporte', { sesion: jefa.sesion })).body.claude.enLinea === true, 'el panel sabe que la sesión está escuchando');
  r = await claude({ caso: idJ }, llave); ok(r.status === 404, 'no puede leer un caso sin propuesta pedida', r);
  await panel({ accion: 'nota', texto: 'Nota privada del equipo' });
  r = await panel({ accion: 'pedir_propuesta', indicacion: 'Mira el último cambio' }); ok(r.body.propuesta?.estado === 'pedida', 'se pide desde el caso', r.body.propuesta);
  r = await claude({}, llave); ok(r.body.cola.length === 1 && r.body.cola[0].caso === idJ, 'aparece en la cola', r.body);
  r = await claude({ caso: idJ }, llave); const plano = JSON.stringify(r.body);
  ok(r.body.indicacion === 'Mira el último cambio' && r.body.caso.nombre === 'Julia' && r.body.caso.ruta === '#/l/1.14' && plano.includes('La 1.14 dura 15 minutos'), 'lee la conversación y la indicación', r.body);
  ok(!/Ríos|@|300 123|privada/.test(plano), 'sin apellido, correo, teléfono ni notas internas', plano);
  const PROP = { propuesta: r.body.propuesta, hasta: r.body.hasta, situacion: 'hecha', diagnostico: 'La tablatura iba en una línea.', correccion: 'Ya baja de línea.', respuesta: 'Hola, Julia: ya está corregido.' };
  r = await claude({ body: { ...PROP, situacion: 'otra' } }, llave); ok(r.status === 400, 'rechaza una situación desconocida', r);
  r = await claude({ body: { ...PROP, respuesta: ' ' } }, llave); ok(r.status === 400, 'rechaza una propuesta sin respuesta', r);
  correos.length = 0; r = await claude({ body: PROP }, llave);
  r = await a('soporte_caso', { q: { id: idJ }, sesion: jefa.sesion });
  ok(r.body.propuesta.estado === 'lista' && r.body.propuesta.respuesta === PROP.respuesta && r.body.propuesta.vieja === false, 'la propuesta llega al panel', r.body.propuesta);
  ok(correos.length === 0 && r.body.caso.estado === 'abierto' && r.body.mensajes.filter(m => m.autor === 'equipo').length === 0, 'y no se envía ni cambia el caso');
  const avisos = async () => (await sql`SELECT count(*)::int AS n FROM notificaciones WHERE usuario_id = ${jefa.id}::bigint AND titulo = ${`Claude dejó una propuesta en el caso ${idJ}`}`)[0].n;
  ok(await avisos() === 1, 'la campana avisa a quien la pidió');
  await claude({ body: { ...PROP, diagnostico: 'Corregida.' } }, llave); ok(await avisos() === 1, 'mejorarla no repite el aviso');
  const paraJulia = { accion: 'responder', id: idJ, t: (await import('../api/_lib/soporte.js')).claveCaso(idJ), mensaje: 'Otra cosa más.' };
  await s(paraJulia); r = await a('soporte_caso', { q: { id: idJ }, sesion: jefa.sesion }); ok(r.body.propuesta.vieja === true, 'si la persona escribe después, avisa que quedó vieja', r.body.propuesta);
  await panel({ accion: 'pedir_propuesta' }); r = await claude({ body: PROP }, llave); ok(r.status === 409, 'no acepta una propuesta reemplazada por otra petición', r);
  r = await panel({ accion: 'responder', texto: 'Hola.' }); ok(r.body.propuesta.estado === 'descartada', 'responder suelta la petición en espera', r.body.propuesta);
  await panel({ accion: 'pedir_propuesta' }); r = await claude({ caso: idJ }, llave);
  await claude({ body: { ...PROP, propuesta: r.body.propuesta, hasta: r.body.hasta } }, llave);
  r = await panel({ accion: 'responder', texto: 'Hola, Julia.', propuesta: r.body.propuesta }); ok(r.body.propuesta.estado === 'usada' && r.body.mensajes.at(-1).texto === 'Hola, Julia.', 'al enviarla queda como usada', r.body.propuesta);
  await a('soporte_claude', { body: { accion: 'auto', auto: true }, sesion: jefa.sesion });
  r = await s({ ...CASO, asunto: 'Con propuesta automática' }, beto.sesion); const idA = r.body.id;
  r = await claude({}, llave); ok(r.body.cola.some(c => c.caso === idA), 'con la opción activa, cada caso nuevo entra solo a la cola', r.body);
  await a('soporte_caso', { body: { id: idA, accion: 'estado', estado: 'cerrado' }, sesion: jefa.sesion });
  r = await claude({}, llave); ok(r.body.cola.length === 0, 'cerrar el caso la saca de la cola', r.body);
  await a('soporte_claude', { body: { accion: 'desconectar' }, sesion: jefa.sesion });
  r = await claude({}, llave); ok(r.status === 401, 'al desconectar, la clave deja de servir de inmediato', r);
  for (let i = 0; i < 11; i++) r = await claude({}, 'gcs_' + 'y'.repeat(43), '10.9.0.77');
  ok(r.status === 429, 'los intentos con claves falsas se frenan', r);

  console.log('Freno y borrado');
  let ultimo; for (let i = 0; i < 6; i++) ultimo = await s({ accion: 'crear', tipo: 'pregunta', asunto: 'Repetido', mensaje: 'x', nombre: 'Robot', email: `robot.${marca}@ejemplo.org` }, null, { ip: '10.9.0.66' });
  ok(ultimo.status === 429, 'más de 5 casos por hora desde una conexión sin cuenta se frenan', ultimo);
  r = await a('soporte_caso', { body: { id: z.id, accion: 'borrar' }, sesion: jefa.sesion });
  const [{ n: nm }] = await sql`SELECT count(*)::int AS n FROM soporte_mensajes WHERE caso_id = ${z.id}::bigint`;
  ok(r.body.borrado && nm === 0, 'borrar un caso borra su conversación', r);
  await sql`DELETE FROM usuarios WHERE id = ${ana.id}::bigint`;
  const [{ n: na2 }] = await sql`SELECT count(*)::int AS n FROM soporte_casos WHERE email = ${ana.email}`;
  ok(na2 === 0, 'borrar la cuenta borra sus casos', na2);

  console.log('Navegador y sistema');
  for (const [ua, e] of [['Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1', 'Safari 18 · iPhone, iOS 18'],
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15', 'Safari 18 · macOS'],
    ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0', 'Edge 140 · Windows'],
    ['Mozilla/5.0 (X11; Linux x86_64; rv:142.0) Gecko/20100101 Firefox/142.0', 'Firefox 142 · Linux'], ['', null]]) ok(equipoDe(ua) === e, String(e), equipoDe(ua));
} catch (e) { mal++; console.error('Error inesperado:', e); }
finally {
  await sql`DELETE FROM ajustes WHERE clave IN ('soporte_claude', 'soporte_claude_visto')`;
  await sql`DELETE FROM soporte_casos WHERE email LIKE ${`%${marca}%`}`;
  await sql`DELETE FROM usuarios WHERE google_sub LIKE ${`${marca}-%`}`;
  await sql`DELETE FROM intentos WHERE clave LIKE '%10.9.0.%'`;
}
console.log(`\n${bien} correctas, ${mal} fallidas`);
process.exit(mal ? 1 : 0);
