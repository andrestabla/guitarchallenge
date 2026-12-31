// Pruebas de cuentas (Google, usuario y contraseña, perfil), sesiones y avance.
//   node --env-file=<archivo con DATABASE_URL> pruebas/probar-cuentas.mjs
// Mejor contra una base local (PGlite) que contra la de producción.
// Firma los ID token con un par de claves RSA generado aquí y se los pasa al manejador mediante
// crearManejadorGoogle({ claves, clientId }); el manejador de producción sigue usando las claves de Google.
// Los usuarios de prueba tienen google_sub «prueba-…» y se borran al terminar (con sus sesiones y su avance).
import { generateKeyPair, exportJWK, SignJWT, createLocalJWKSet } from 'jose';

if (!process.env.GC_DATABASE_URL && !process.env.DATABASE_URL && !process.env.POSTGRES_URL) {
  console.error('Falta DATABASE_URL. Uso: node --env-file=<archivo> pruebas/probar-cuentas.mjs');
  process.exit(2);
}

const CLIENTE = 'prueba-cliente.apps.googleusercontent.com';
const { sql, preparar } = await import('../api/_lib/bd.js');
const { crearManejadorGoogle } = await import('../api/_lib/google.js');
const { hash } = await import('../api/_lib/sesion.js');
const config = (await import('../api/config.js')).default;
const { crearEnlace } = await import('../api/_lib/claves.js');
const auth = (await import('../api/auth/[accion].js')).default;
const accion = a => (req, res) => { req.query = { ...req.query, accion: a }; return auth(req, res); };
const yo = accion('yo'), salir = accion('salir'), googleProduccion = accion('google');
const progreso = (await import('../api/progreso.js')).default;
const admin = (await import('../api/admin.js')).default;
const { BASE, olvidarVigencias } = await import('../api/_lib/legal.js');

// Claves de prueba
const { publicKey, privateKey } = await generateKeyPair('RS256');
const otra = await generateKeyPair('RS256');
const jwk = { ...(await exportJWK(publicKey)), kid: 'prueba-1', alg: 'RS256', use: 'sig' };
const claves = createLocalJWKSet({ keys: [jwk] });
const google = crearManejadorGoogle({ claves, clientId: CLIENTE });

const ahora = () => Math.floor(Date.now() / 1000);
function token(datos = {}, { clave = privateKey, kid = 'prueba-1', aud = CLIENTE, iss = 'https://accounts.google.com', exp = ahora() + 3600, iat = ahora() } = {}) {
  return new SignJWT({ email_verified: true, ...datos })
    .setProtectedHeader({ alg: 'RS256', kid, typ: 'JWT' })
    .setIssuer(iss).setAudience(aud).setIssuedAt(iat).setExpirationTime(exp)
    .sign(clave);
}

// Llama a un manejador con req/res mínimos al estilo de Vercel
async function llamar(manejador, { method = 'GET', headers = {}, body, host = 'www.guitarchallenge.org', https = true, query = {}, ip = '10.0.0.1' } = {}) {
  const cab = {};
  let fin = null;
  const res = {
    statusCode: 200,
    setHeader(k, v) { cab[k.toLowerCase()] = v; return this; },
    getHeader(k) { return cab[k.toLowerCase()]; },
    status(c) { this.statusCode = c; return this; },
    json(o) { fin = { status: this.statusCode, body: o, headers: cab }; return this; },
    send(b) { fin = { status: this.statusCode, body: b, headers: cab }; return this; },
    end() { fin = { status: this.statusCode, body: null, headers: cab }; return this; },
  };
  const req = { method, headers: { host, ...(https ? { 'x-forwarded-proto': 'https' } : {}), ...headers }, body, query: { ...query }, socket: { remoteAddress: ip } };
  await manejador(req, res);
  return fin;
}
const cookieDe = r => (String(r.headers['set-cookie'] || '').match(/^gc_sesion=([^;]*)/) || [])[1] ?? null;
const conCookie = c => ({ cookie: `otra=1; gc_sesion=${c}` });

let ok = 0, mal = 0;
function comprobar(nombre, cond, detalle) {
  if (cond) { ok++; console.log('  ✓', nombre); }
  else { mal++; console.log('  ✗', nombre, detalle !== undefined ? JSON.stringify(detalle) : ''); }
}

const sufijo = Math.random().toString(36).slice(2, 10);
const SUB_A = `prueba-${sufijo}-a`, SUB_B = `prueba-${sufijo}-b`, SUB_C = `prueba-${sufijo}-c`, SUB_E = `prueba-${sufijo}-e`;
const U = `prueba${sufijo}`, CORREO = `${U}@ejemplo.org`;
const ORIGEN = { origin: 'https://www.guitarchallenge.org' };
const pedir = (a, method, body, c, extra = {}) => llamar(accion(a), { method, body, headers: { ...ORIGEN, ...(c ? conCookie(c) : {}), ...(extra.headers || {}) }, ...extra });
const PERFIL = { nombres: 'Carla', apellidos: 'Prueba Díaz', email: CORREO, pais: 'CO', rango_edad: '25-34', genero: 'femenino', nivel_guitarra: 'principiante', intereses: ['rock', 'pop'] };

try {
  await preparar();
  await sql`DELETE FROM usuarios WHERE google_sub LIKE 'prueba-%'`;     // restos de ejecuciones anteriores

  console.log('Configuración');
  const antes = process.env.GOOGLE_CLIENT_ID;
  delete process.env.GOOGLE_CLIENT_ID;
  let r = await llamar(config);
  comprobar('sin GOOGLE_CLIENT_ID → googleClientId null', r.status === 200 && r.body.googleClientId === null, r);
  process.env.GOOGLE_CLIENT_ID = CLIENTE;
  r = await llamar(config);
  comprobar('con GOOGLE_CLIENT_ID → lo devuelve', r.status === 200 && r.body.googleClientId === CLIENTE, r);

  console.log('Ingreso con Google');
  r = await llamar(google, { method: 'POST', body: { credential: await token({ sub: SUB_A, email: 'Ana.Prueba@gmail.com', name: 'Ana Prueba', picture: 'https://lh3.googleusercontent.com/a/prueba' }) } });
  const cookieA = cookieDe(r);
  comprobar('token válido → 200 y usuario', r.status === 200 && r.body.usuario?.nombre === 'Ana Prueba' && r.body.usuario.email === 'ana.prueba@gmail.com' && r.body.usuario.foto?.startsWith('https://') && typeof r.body.usuario.id === 'string', r);
  comprobar('cookie gc_sesion HttpOnly, Secure, SameSite=Lax, Path=/, 60 días', /HttpOnly/.test(r.headers['set-cookie']) && /Secure/.test(r.headers['set-cookie']) && /SameSite=Lax/.test(r.headers['set-cookie']) && /Path=\//.test(r.headers['set-cookie']) && /Max-Age=5184000/.test(r.headers['set-cookie']) && /^[A-Za-z0-9_-]{43}$/.test(cookieA || ''), r.headers['set-cookie']);
  const idA = r.body.usuario?.id;
  const [ses] = await sql`SELECT token_hash, expira > now() + interval '59 days' AS largo FROM sesiones WHERE usuario_id = ${idA}::bigint`;
  comprobar('en la BD solo está el SHA-256 del token', ses && ses.token_hash === hash(cookieA) && ses.token_hash !== cookieA && ses.largo, ses);

  r = await llamar(google, { method: 'POST', body: { credential: await token({ sub: SUB_A, email: 'ana.prueba@gmail.com', name: 'Ana P.' }, { iss: 'accounts.google.com' }) } });
  comprobar('segundo ingreso (iss sin https) → misma cuenta, datos actualizados', r.status === 200 && r.body.usuario.id === idA && r.body.usuario.nombre === 'Ana P.' && r.body.usuario.foto === null, r.body);
  const cookieA2 = cookieDe(r);
  const [{ n: nUsuarios }] = await sql`SELECT count(*)::int AS n FROM usuarios WHERE google_sub = ${SUB_A}`;
  comprobar('no se duplica el usuario', nUsuarios === 1, nUsuarios);

  r = await llamar(google, { method: 'POST', host: 'localhost:5173', https: false, headers: { origin: 'http://localhost:5173' }, body: { credential: await token({ sub: SUB_B, email: 'beto.prueba@gmail.com', name: 'Beto' }) } });
  const cookieB = cookieDe(r), idB = r.body.usuario?.id;
  comprobar('en http://localhost la cookie no lleva Secure', r.status === 200 && !/Secure/.test(r.headers['set-cookie']), r.headers['set-cookie']);

  console.log('Rechazos');
  const rechazo = async (nombre, cred, esperado = 401, extra = {}) => {
    const rr = await llamar(google, { method: 'POST', body: { credential: cred }, ...extra });
    comprobar(nombre, rr.status === esperado && !rr.headers['set-cookie'], { status: rr.status, body: rr.body });
  };
  await rechazo('aud equivocado → 401', await token({ sub: SUB_A, email: 'a@gmail.com' }, { aud: 'otro-cliente.apps.googleusercontent.com' }));
  await rechazo('token caducado → 401', await token({ sub: SUB_A, email: 'a@gmail.com' }, { iat: ahora() - 7200, exp: ahora() - 3600 }));
  await rechazo('email_verified false → 401', await token({ sub: SUB_A, email: 'a@gmail.com', email_verified: false }));
  await rechazo('sin email_verified → 401', await token({ sub: SUB_A, email: 'a@gmail.com', email_verified: undefined }));
  await rechazo('emisor ajeno → 401', await token({ sub: SUB_A, email: 'a@gmail.com' }, { iss: 'https://evil.example.com' }));
  await rechazo('firmado con otra clave → 401', await token({ sub: SUB_A, email: 'a@gmail.com' }, { clave: otra.privateKey }));
  await rechazo('firma alterada → 401', (await token({ sub: SUB_A, email: 'a@gmail.com' })).slice(0, -4) + 'AAAA');
  await rechazo('sin credencial → 400', '', 400);
  await rechazo('Origin de otro sitio → 403', await token({ sub: SUB_A, email: 'a@gmail.com' }), 403, { headers: { origin: 'https://evil.example.com' } });
  r = await llamar(google, { method: 'GET' });
  comprobar('GET → 405', r.status === 405, r);
  const manejadorSinId = crearManejadorGoogle({ claves });
  delete process.env.GOOGLE_CLIENT_ID;
  r = await llamar(manejadorSinId, { method: 'POST', body: { credential: await token({ sub: SUB_A, email: 'a@gmail.com' }) } });
  comprobar('sin GOOGLE_CLIENT_ID → 503', r.status === 503, r);
  process.env.GOOGLE_CLIENT_ID = CLIENTE;
  r = await llamar(googleProduccion, { method: 'POST', body: { credential: await token({ sub: SUB_A, email: 'a@gmail.com' }) } });
  comprobar('el manejador de producción (claves de Google) rechaza un token firmado aquí', r.status === 401 && !r.headers['set-cookie'], r);

  console.log('Sesión');
  r = await llamar(yo);
  comprobar('/yo sin cookie → 401 { usuario: null }', r.status === 401 && r.body.usuario === null, r);
  r = await llamar(yo, { headers: conCookie(cookieA) });
  comprobar('/yo con cookie → usuario', r.status === 200 && r.body.usuario?.id === idA, r);
  comprobar('/yo con sesión recién creada → no la renueva (sin Set-Cookie)', !r.headers['set-cookie'], r.headers['set-cookie']);
  await sql`UPDATE sesiones SET expira = now() + interval '3 days' WHERE token_hash = ${hash(cookieA)}`;
  r = await llamar(yo, { headers: conCookie(cookieA) });
  const [renovada] = await sql`SELECT expira > now() + interval '59 days' AS larga FROM sesiones WHERE token_hash = ${hash(cookieA)}`;
  comprobar('/yo con sesión de hace días → la renueva 60 días (BD y cookie, mismo token)', r.status === 200 && renovada?.larga && cookieDe(r) === cookieA && /Max-Age=5184000/.test(r.headers['set-cookie']), { set: r.headers['set-cookie'], renovada });
  r = await llamar(yo, { headers: conCookie('x'.repeat(43)) });
  comprobar('/yo con cookie inventada → 401', r.status === 401, r);
  r = await llamar(yo, { headers: conCookie(cookieA2) });
  comprobar('/yo con actividad reciente → usuario', r.status === 200 && r.body.usuario?.id === idA, r);
  await sql`UPDATE sesiones SET actividad = now() - interval '66 minutes' WHERE token_hash = ${hash(cookieA2)}`;
  r = await llamar(progreso, { headers: conCookie(cookieA2) });
  comprobar('progreso con sesión inactiva más de 65 min → 401', r.status === 401, r);
  r = await llamar(yo, { headers: conCookie(cookieA2) });
  comprobar('/yo con sesión inactiva → 401 motivo «inactividad» y cookie borrada', r.status === 401 && r.body.motivo === 'inactividad' && /Max-Age=0/.test(r.headers['set-cookie'] || ''), r);
  r = await llamar(yo, { headers: conCookie(cookieA2) });
  comprobar('el aviso de inactividad sale una sola vez', r.status === 401 && r.body.motivo === null, r);
  await sql`UPDATE sesiones SET expira = now() - interval '1 minute' WHERE token_hash = ${hash(cookieA2)}`;
  r = await llamar(yo, { headers: conCookie(cookieA2) });
  comprobar('/yo con sesión caducada → 401', r.status === 401, r);

  console.log('Progreso');
  r = await llamar(progreso);
  comprobar('GET sin sesión → 401', r.status === 401, r);
  r = await llamar(progreso, { method: 'POST', body: { leccion: '1.01', puas: 3, puntaje: 1 } });
  comprobar('POST sin sesión → 401', r.status === 401, r);
  r = await llamar(progreso, { headers: conCookie(cookieA) });
  comprobar('GET de cuenta nueva → vacío', r.status === 200 && Object.keys(r.body.lecciones).length === 0, r.body);

  const post = (c, body, headers = {}) => llamar(progreso, { method: 'POST', headers: { ...conCookie(c), ...headers }, body });
  const leerA = async () => (await llamar(progreso, { headers: conCookie(cookieA) })).body.lecciones;
  r = await post(cookieA, { leccion: '1.01', puas: 2, puntaje: 0.7, fecha: '2026-11-01' });
  comprobar('POST marca → ok', r.status === 200 && r.body.ok, r);
  await post(cookieA, { leccion: '1.01', puas: 1, puntaje: 1, fecha: '2026-11-02' });
  let l = await leerA();
  comprobar('menos púas no baja la marca', l['1.01']?.puas === 2 && l['1.01'].puntaje === 0.7 && l['1.01'].fecha === '2026-11-01', l);
  await post(cookieA, { leccion: '1.01', puas: 2, puntaje: 0.5 });
  l = await leerA();
  comprobar('mismas púas y menor puntaje no cambia', l['1.01']?.puntaje === 0.7, l);
  await post(cookieA, { leccion: '1.01', puas: 2, puntaje: 0.9, fecha: '2026-11-03' });
  l = await leerA();
  comprobar('mismas púas y mayor puntaje sí cambia', l['1.01']?.puntaje === 0.9 && l['1.01'].fecha === '2026-11-03', l);
  await post(cookieA, { leccion: '1.01', puas: 3, puntaje: 0.6, fecha: '2026-11-04' });
  l = await leerA();
  comprobar('más púas sube la marca', l['1.01']?.puas === 3 && l['1.01'].puntaje === 0.6, l);
  r = await post(cookieA, { leccion: '9.99', puas: 3 });
  comprobar('lección no válida → 400', r.status === 400, r);
  r = await post(cookieA, { leccion: '1.02', puas: 4 });
  comprobar('púas fuera de rango → 400', r.status === 400, r);
  r = await post(cookieA, { leccion: '1.02', puas: 2 }, { origin: 'https://evil.example.com' });
  comprobar('POST con Origin ajeno → 403', r.status === 403, r);

  console.log('Unión en bloque');
  r = await post(cookieA, { lecciones: {
    '1.01': { puas: 2, puntaje: 1, fecha: '2026-10-01' },       // peor que la del servidor
    '1.02': { puas: 1, puntaje: 0.4, fecha: '2026-10-02' },
    '2.05': { puas: 3, puntaje: 0.95, fecha: '2026-10-03' },
    '7.00': { puas: 3 },                                         // no válida: se ignora
    '1.03': { puas: 'x' },                                       // no válida: se ignora
  } });
  comprobar('bloque → ok con 3 aceptadas', r.status === 200 && r.body.aceptadas === 3, r.body);
  l = await leerA();
  comprobar('bloque conserva la mejor marca', l['1.01']?.puas === 3 && l['1.02']?.puas === 1 && l['2.05']?.puntaje === 0.95 && !l['7.00'] && !l['1.03'] && Object.keys(l).length === 3, l);
  r = await post(cookieA, { lecciones: { '1.02': { puas: 3, puntaje: 0.8 }, '2.05': { puas: 2, puntaje: 1 } } });
  l = await leerA();
  comprobar('bloque sube una y respeta la otra', l['1.02']?.puas === 3 && l['2.05']?.puas === 3, l);
  const grande = {};
  for (let i = 0; i < 201; i++) grande[`${1 + (i % 4)}.${String(i).padStart(2, '0').slice(-2)}x${i}`] = { puas: 1 };
  r = await post(cookieA, { lecciones: grande });
  comprobar('más de 200 entradas → 400', r.status === 400, r.body);
  const doscientas = {};
  for (let n = 1; n <= 4; n++) for (let k = 0; k < 50; k++) doscientas[`${n}.${String(k).padStart(2, '0')}`] = { puas: 1, puntaje: 0.1 };
  r = await post(cookieA, { lecciones: doscientas });
  comprobar('200 entradas → ok', r.status === 200 && r.body.aceptadas === 200, r.body);
  l = await leerA();
  comprobar('tras 200 entradas no se pierde ninguna mejor marca', Object.keys(l).length === 200 && l['1.01'].puas === 3 && l['1.02'].puas === 3 && l['2.05'].puas === 3, Object.keys(l).length);
  r = await post(cookieA, { lecciones: [] });
  comprobar('lecciones como lista → 400', r.status === 400, r);

  console.log('Aislamiento');
  r = await llamar(progreso, { host: 'localhost:5173', https: false, headers: conCookie(cookieB) });
  comprobar('otra cuenta no ve el avance ajeno', r.status === 200 && Object.keys(r.body.lecciones).length === 0, r.body);

  console.log('Partes de la lección y superada al 100 %');
  // Con lecciones que todavía no tienen video (3.06 y 3.07): al publicarlo, verlo pasa a ser parte y hay que cambiar de lección aquí
  const postB = body => post(cookieB, body);
  const leerB = async () => (await llamar(progreso, { headers: conCookie(cookieB) })).body.lecciones;
  const filaB = async lec => (await sql`SELECT puas, pasos, intentos, practica, superada_en FROM avance WHERE usuario_id = ${idB}::bigint AND leccion = ${lec}`)[0];
  r = await postB({ leccion: '3.06', pasos: { ensena: '2026-11-20' } });
  l = await leerB();
  comprobar('abrir «Se enseña» se guarda sin púas', r.status === 200 && l['3.06']?.pasos?.ensena === '2026-11-20' && l['3.06'].puas === null && l['3.06'].superada === false, l['3.06']);
  await postB({ leccion: '3.06', pasos: { muestra: '2026-11-20', practica: '2026-11-21' }, intentos: 2, practica: 0.5 });
  l = await leerB();
  comprobar('las partes se suman y la práctica sin validar no supera', l['3.06']?.pasos?.ensena && l['3.06'].pasos.muestra && l['3.06'].pasos.practica && l['3.06'].intentos === 2 && l['3.06'].superada === false, l['3.06']);
  comprobar('sin superada_en en la base', (await filaB('3.06')).superada_en === null, await filaB('3.06'));
  await postB({ leccion: '3.06', intentos: 1, practica: 0.3 });
  l = await leerB();
  comprobar('práctica: se quedan el máximo de intentos y el mejor puntaje', l['3.06']?.intentos === 2 && l['3.06'].practica === 0.5, l['3.06']);
  await postB({ leccion: '3.06', puas: 2, puntaje: 0.8, fecha: '2026-11-22' });
  l = await leerB();
  comprobar('con las cuatro partes (sin video en la lección) → superada', l['3.06']?.superada === true && l['3.06'].puas === 2, l['3.06']);
  const sup = (await filaB('3.06')).superada_en;
  comprobar('superada_en queda fijada', !!sup, sup);
  await postB({ leccion: '3.06', puas: 3, puntaje: 1 });
  comprobar('mejorar la marca no cambia superada_en', String((await filaB('3.06')).superada_en) === String(sup) && (await filaB('3.06')).puas === 3, await filaB('3.06'));
  await postB({ leccion: '3.07', puas: 3, puntaje: 1 });
  l = await leerB();
  comprobar('aprobar el reto sin las otras partes no supera', l['3.07']?.puas === 3 && l['3.07'].superada === false, l['3.07']);
  await postB({ lecciones: { '3.07': { pasos: { ensena: '2026-11-25', muestra: '2026-11-25' } } } });
  comprobar('falta la práctica → sigue sin superar', (await leerB())['3.07']?.superada === false, (await leerB())['3.07']);
  await postB({ lecciones: { '3.07': { pasos: { practica: '2026-11-26' } } } });
  comprobar('con la práctica → superada', (await leerB())['3.07']?.superada === true, (await leerB())['3.07']);
  await postB({ leccion: '3.06', pasos: { ensena: '2026-01-01', video: '2026-11-23' } });
  l = await leerB();
  comprobar('una parte ya hecha conserva su fecha; el video se suma', l['3.06']?.pasos?.ensena === '2026-11-20' && l['3.06'].pasos.video === '2026-11-23', l['3.06']?.pasos);
  const [{ act: act1 }] = await sql`SELECT actualizado::text AS act FROM avance WHERE usuario_id = ${idB}::bigint AND leccion = '3.06'`;
  await postB({ lecciones: { '3.06': (await leerB())['3.06'] } });
  const [{ act: act2 }] = await sql`SELECT actualizado::text AS act FROM avance WHERE usuario_id = ${idB}::bigint AND leccion = '3.06'`;
  comprobar('reenviar lo mismo no toca «actualizado»', act1 === act2, { act1, act2 });
  r = await postB({ leccion: '1.101', pasos: { ensena: '2026-11-27' } });
  comprobar('lección nueva del panel (1.101) → se guarda', r.status === 200 && (await leerB())['1.101']?.pasos?.ensena === '2026-11-27', r.body);
  r = await postB({ leccion: '3.06', pasos: { otra: '2026-11-27' } });
  comprobar('paso desconocido → 400', r.status === 400, r);


  console.log('Video: cuenta en las lecciones que lo tienen');
  r = await postB({ leccion: '1.04', pasos: { ensena: '2026-11-29', muestra: '2026-11-29', practica: '2026-11-29' }, puas: 2, puntaje: 0.9 });
  comprobar('1.04 tiene video: con las cuatro partes y sin verlo no se supera', (await leerB())['1.04']?.superada === false && (await filaB('1.04')).superada_en === null, (await leerB())['1.04']);
  await postB({ leccion: '1.04', pasos: { video: '2026-11-29' } });
  comprobar('1.04 con el video visto → superada', (await leerB())['1.04']?.superada === true && !!(await filaB('1.04')).superada_en, (await leerB())['1.04']);
  const { guardarAjuste, olvidar } = await import('../api/_lib/ajustes.js');
  const [videosAntes] = await sql`SELECT valor FROM ajustes WHERE clave = 'videos'`;
  try {
    await guardarAjuste('videos', { ...(videosAntes?.valor || {}), '3.07': 'abcdefghijk' });
    olvidar();
    l = await leerB();
    comprobar('video asignado en el panel a una lección ya superada → deja de estar superada', l['3.07']?.superada === false && (await filaB('3.07')).superada_en === null, l['3.07']);
    await postB({ leccion: '3.07', pasos: { video: '2026-11-30' } });
    comprobar('y al ver ese video vuelve a estar superada', (await leerB())['3.07']?.superada === true, (await leerB())['3.07']);
  } finally {
    if (videosAntes) await guardarAjuste('videos', videosAntes.valor); else await sql`DELETE FROM ajustes WHERE clave = 'videos'`;
    olvidar();
  }

  console.log('Lecciones con aporte');
  const pasarelaAntes = [process.env.WOMPI_LLAVE_PUBLICA, process.env.WOMPI_SECRETO_INTEGRIDAD];
  process.env.WOMPI_LLAVE_PUBLICA = 'pub_prueba'; process.env.WOMPI_SECRETO_INTEGRIDAD = 'secreto_prueba';
  try {
    r = await postB({ lecciones: { '2.10': { pasos: { ensena: '2026-11-28' } }, '1.08': { pasos: { ensena: '2026-11-28' } } } });
    l = await leerB();
    comprobar('sin aporte: la lección libre se guarda y la de pago no, y la respuesta lo dice', r.body.aceptadas === 1 && l['1.08'] && !l['2.10'] && r.body.rechazadas.join() === '2.10', { r: r.body, l: Object.keys(l) });
    await sql`INSERT INTO aportes (usuario_id, pasarela, externo, plan, estado, hasta) VALUES (${idB}::bigint, 'cortesia', ${'prueba-' + sufijo}, 'anual', 'activo', now() + interval '30 days')`;
    r = await postB({ lecciones: { '4.20': { pasos: { ensena: '2026-11-28', muestra: '2026-11-28', practica: '2026-11-28' }, puas: 1, puntaje: 0.6 } } });
    l = await leerB();
    comprobar('con aporte: una lección de pago fuera de orden se guarda y se supera', r.body.aceptadas === 1 && l['4.20']?.superada === true, l['4.20']);
  } finally {
    if (pasarelaAntes[0] === undefined) delete process.env.WOMPI_LLAVE_PUBLICA; else process.env.WOMPI_LLAVE_PUBLICA = pasarelaAntes[0];
    if (pasarelaAntes[1] === undefined) delete process.env.WOMPI_SECRETO_INTEGRIDAD; else process.env.WOMPI_SECRETO_INTEGRIDAD = pasarelaAntes[1];
  }

  console.log('Salir');
  r = await llamar(salir, { method: 'POST', headers: { ...conCookie(cookieA), origin: 'https://evil.example.com' } });
  comprobar('salir con Origin ajeno → 403', r.status === 403, r);
  r = await llamar(salir, { method: 'POST', headers: { ...conCookie(cookieA), origin: 'https://www.guitarchallenge.org' } });
  comprobar('salir → ok y cookie borrada', r.status === 200 && /^gc_sesion=;/.test(r.headers['set-cookie']) && /Max-Age=0/.test(r.headers['set-cookie']), r);
  const [{ n: nSes }] = await sql`SELECT count(*)::int AS n FROM sesiones WHERE token_hash = ${hash(cookieA)}`;
  comprobar('la sesión ya no está en la BD', nSes === 0, nSes);
  r = await llamar(yo, { headers: conCookie(cookieA) });
  comprobar('/yo con la cookie vieja → 401', r.status === 401, r);
  r = await llamar(progreso, { headers: conCookie(cookieA) });
  comprobar('progreso con la cookie vieja → 401', r.status === 401, r);
  r = await llamar(salir, { method: 'POST' });
  comprobar('salir sin sesión → ok', r.status === 200, r);

  console.log('Crear cuenta con usuario y contraseña');
  const reg = { nombres: 'Carla', apellidos: 'Prueba', email: CORREO.toUpperCase(), usuario: U, clave: 'cuerdas de nylon 7', acepto: true };
  r = await pedir('registro', 'POST', { ...reg, acepto: false });
  comprobar('sin aceptar condiciones → 400', r.status === 400, r.body);
  r = await pedir('registro', 'POST', { ...reg, clave: 'corta' });
  comprobar('contraseña corta → 400', r.status === 400, r.body);
  r = await pedir('registro', 'POST', { ...reg, clave: U + '123' });
  comprobar('contraseña con el usuario → 400', r.status === 400, r.body);
  r = await pedir('registro', 'POST', { ...reg, usuario: 'Ñandú!' });
  comprobar('usuario no válido → 400', r.status === 400, r.body);
  r = await pedir('registro', 'POST', reg, null, { headers: { origin: 'https://evil.example.com' } });
  comprobar('registro con Origin ajeno → 403', r.status === 403, r.body);
  r = await pedir('registro', 'POST', reg);
  const cookieC = cookieDe(r), idC = r.body.usuario?.id;
  comprobar('registro → 200, sesión y perfil incompleto', r.status === 200 && !!cookieC && r.body.usuario.usuario === U && r.body.usuario.email === CORREO && r.body.usuario.perfilCompleto === false && r.body.usuario.emailVerificado === false && r.body.usuario.conClave === true, r.body);
  const [fc] = await sql`SELECT clave_hash FROM usuarios WHERE id = ${idC}::bigint`;
  comprobar('la contraseña se guarda cifrada (scrypt)', /^scrypt\$16384\$8\$1\$[\w-]{22}\$[\w-]{86}$/.test(fc.clave_hash) && !fc.clave_hash.includes('nylon'), fc.clave_hash);
  const [env] = await sql`SELECT count(*)::int AS n FROM envios WHERE usuario_id = ${idC}::bigint AND plantilla = 'verificar_correo'`;
  comprobar('se intentó enviar el correo de confirmación', env.n === 1, env);
  r = await pedir('registro', 'POST', { ...reg, email: 'otra' + CORREO });
  comprobar('usuario repetido → 409', r.status === 409, r.body);
  r = await pedir('registro', 'POST', { ...reg, usuario: U + 'x' });
  comprobar('correo repetido → 409', r.status === 409, r.body);

  console.log('Entrar con contraseña');
  r = await pedir('entrar', 'POST', { usuario: U.toUpperCase(), clave: 'cuerdas de nylon 7' });
  comprobar('usuario (sin importar mayúsculas) + clave → 200', r.status === 200 && r.body.usuario?.id === idC && !!cookieDe(r), r.body);
  r = await pedir('entrar', 'POST', { usuario: CORREO, clave: 'cuerdas de nylon 7' });
  comprobar('correo + clave → 200', r.status === 200 && r.body.usuario?.id === idC, r.body);
  r = await pedir('entrar', 'POST', { usuario: U, clave: 'otra cosa 123' });
  comprobar('clave equivocada → 401 genérico', r.status === 401 && r.body.error === 'Usuario o contraseña incorrectos', r.body);
  r = await pedir('entrar', 'POST', { usuario: 'nadie' + U, clave: 'otra cosa 123' });
  comprobar('usuario inexistente → el mismo 401', r.status === 401 && r.body.error === 'Usuario o contraseña incorrectos', r.body);
  for (let i = 0; i < 8; i++) await pedir('entrar', 'POST', { usuario: U, clave: 'mala ' + i }, null, { ip: '10.0.0.9' });
  r = await pedir('entrar', 'POST', { usuario: U, clave: 'cuerdas de nylon 7' }, null, { ip: '10.0.0.9' });
  comprobar('tras 8 fallos el usuario queda frenado (429), aun con la clave buena', r.status === 429, r.body);
  r = await pedir('entrar', 'POST', { usuario: 'ana.prueba@gmail.com', clave: 'cualquier clave 1' });
  comprobar('una cuenta solo-Google no entra con contraseña', r.status === 401, r.body);

  console.log('Recuperar y restablecer');
  r = await pedir('recuperar', 'POST', { usuario: 'nadie-' + U });
  comprobar('recuperar con usuario inexistente → 200 igual', r.status === 200 && r.body.ok === true, r.body);
  r = await pedir('recuperar', 'POST', { usuario: CORREO });
  const [enl] = await sql`SELECT count(*)::int AS n FROM enlaces WHERE usuario_id = ${idC}::bigint AND tipo = 'clave'`;
  comprobar('recuperar con correo → 200 y enlace creado', r.status === 200 && enl.n === 1, { r: r.body, enl });
  const tk = await crearEnlace(idC, 'clave', { minutos: 60 });
  const [{ n: nEnl }] = await sql`SELECT count(*)::int AS n FROM enlaces WHERE usuario_id = ${idC}::bigint AND tipo = 'clave'`;
  comprobar('un enlace nuevo reemplaza al anterior', nEnl === 1, nEnl);
  r = await pedir('restablecer', 'POST', { token: tk, clave: 'corta' });
  comprobar('restablecer con clave corta → 400 y el enlace sigue valiendo', r.status === 400, r.body);
  r = await pedir('restablecer', 'POST', { token: tk, clave: 'trastes de plata 9' });
  const cookieC2 = cookieDe(r);
  comprobar('restablecer → 200, sesión nueva y correo verificado', r.status === 200 && !!cookieC2 && r.body.usuario.emailVerificado === true, r.body);
  r = await llamar(yo, { headers: conCookie(cookieC) });
  comprobar('las sesiones viejas se cierran', r.status === 401, r.status);
  r = await pedir('restablecer', 'POST', { token: tk, clave: 'otra clave larga 1' });
  comprobar('el enlace sirve una sola vez', r.status === 400, r.body);
  r = await pedir('entrar', 'POST', { usuario: U, clave: 'trastes de plata 9' }, null, { ip: '10.0.0.2' });
  comprobar('entra con la clave nueva (y el freno se limpió)', r.status === 200, r.body);
  const tkV = await crearEnlace(idC, 'clave', { minutos: 60 });
  await sql`UPDATE enlaces SET expira = now() - interval '1 minute' WHERE usuario_id = ${idC}::bigint AND tipo = 'clave'`;
  r = await pedir('restablecer', 'POST', { token: tkV, clave: 'trastes de plata 10' });
  comprobar('enlace vencido → 400', r.status === 400, r.body);
  r = await pedir('restablecer', 'POST', { token: 'x'.repeat(43), clave: 'trastes de plata 10' });
  comprobar('token inventado → 400', r.status === 400, r.body);

  console.log('Perfil');
  r = await pedir('perfil', 'GET', undefined, cookieC2);
  comprobar('leer perfil → nombres separados y vacío lo demás', r.status === 200 && r.body.perfil.nombres === 'Carla' && r.body.perfil.pais === '' && r.body.perfil.perfilCompleto === false, r.body);
  r = await pedir('perfil', 'POST', { ...PERFIL, pais: 'XX' }, cookieC2);
  comprobar('país no válido → 400', r.status === 400, r.body);
  r = await pedir('perfil', 'POST', { ...PERFIL, intereses: ['inventado'] }, cookieC2);
  comprobar('sin intereses válidos → 400', r.status === 400, r.body);
  r = await pedir('perfil', 'POST', { ...PERFIL, genero: '' }, cookieC2);
  comprobar('sin género → 400', r.status === 400, r.body);
  r = await pedir('perfil', 'POST', PERFIL, cookieC2);
  comprobar('perfil completo → 200 y usuario con perfilCompleto', r.status === 200 && r.body.usuario?.perfilCompleto === true && r.body.usuario.nombre === 'Carla Prueba Díaz' && r.body.perfil.intereses.join() === 'rock,pop', r.body);
  r = await pedir('perfil', 'POST', { ...PERFIL, email: 'nuevo-' + CORREO }, cookieC2);
  comprobar('cambiar el correo sin correo saliente → 502 y no cambia', r.status === 502, r.body);
  const [{ email: emailC }] = await sql`SELECT email FROM usuarios WHERE id = ${idC}::bigint`;
  comprobar('el correo sigue siendo el confirmado', emailC === CORREO, emailC);
  r = await pedir('perfil', 'POST', PERFIL);
  comprobar('perfil sin sesión → 401', r.status === 401, r.body);

  console.log('Confirmar correo nuevo');
  const tkC = await crearEnlace(idC, 'correo', { dato: 'nuevo-' + CORREO, minutos: 60 });
  r = await pedir('verificar', 'POST', { token: tkC });
  comprobar('verificar enlace de correo → cambia el correo', r.status === 200 && r.body.tipo === 'correo' && r.body.email === 'nuevo-' + CORREO, r.body);
  r = await pedir('verificar', 'POST', { token: tkC });
  comprobar('el enlace de correo sirve una sola vez', r.status === 400, r.body);

  console.log('Contraseña desde el perfil');
  r = await pedir('clave', 'POST', { actual: 'mala', nueva: 'otra clave larga 2' }, cookieC2);
  comprobar('clave actual equivocada → 400', r.status === 400, r.body);
  r = await pedir('clave', 'POST', { actual: 'trastes de plata 9', nueva: 'otra clave larga 2' }, cookieC2);
  const cookieC3 = cookieDe(r);
  comprobar('cambiar clave → 200 y sesión renovada', r.status === 200 && !!cookieC3 && cookieC3 !== cookieC2, r.body);

  console.log('Foto');
  const jpg = 'data:image/jpeg;base64,' + Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]).toString('base64');
  r = await pedir('foto', 'POST', { datos: 'data:image/jpeg;base64,' + Buffer.from('<svg/>').toString('base64') }, cookieC3);
  comprobar('archivo que no es imagen → 400', r.status === 400, r.body);
  r = await pedir('foto', 'POST', { datos: jpg }, cookieC3);
  const urlFoto = r.body.usuario?.foto || '';
  comprobar('subir foto → 200 y dirección propia', r.status === 200 && urlFoto.startsWith(`/api/auth/foto?u=${idC}&v=`) && r.body.perfil.fotoPropia === true, r.body);
  r = await llamar(accion('foto'), { query: { u: idC }, headers: conCookie(cookieC3) });
  comprobar('ver la foto con sesión → bytes JPEG', r.status === 200 && Buffer.isBuffer(r.body) && r.body[0] === 0xff && r.headers['content-type'] === 'image/jpeg', r.status);
  r = await llamar(accion('foto'), { query: { u: idC } });
  comprobar('ver la foto sin sesión → 401', r.status === 401, r.status);
  r = await pedir('foto', 'DELETE', undefined, cookieC3);
  comprobar('quitar foto → 200 y sin foto', r.status === 200 && r.body.usuario.foto === null, r.body);

  console.log('Políticas: aceptación y versiones');
  const acept = async id => sql`SELECT tipo, origen, to_char(vigente, 'YYYY-MM-DD') AS v FROM aceptaciones WHERE usuario_id = ${id}::bigint ORDER BY id`;
  let ac = await acept(idC);
  comprobar('el registro guarda la aceptación de las dos políticas', ac.length === 2 && ac.every(a => a.origen === 'registro' && a.v === BASE.privacidad), ac);
  r = await llamar(yo, { headers: conCookie(cookieC3) });
  comprobar('/yo de quien se registró → politicasAlDia', r.status === 200 && r.body.usuario?.politicasAlDia === true, r.body);
  r = await llamar(google, { method: 'POST', body: { credential: await token({ sub: SUB_E, email: 'eva.prueba@gmail.com', name: 'Eva Prueba' }) } });
  const cookieE = cookieDe(r), idE = r.body.usuario?.id;
  comprobar('quien entra por primera vez con Google no ha aceptado', r.status === 200 && r.body.usuario?.politicasAlDia === false, r.body);
  r = await pedir('perfil', 'GET', undefined, cookieE);
  comprobar('leer perfil trae el estado de las políticas', r.status === 200 && r.body.perfil?.politicas?.alDia === false && r.body.perfil.politicas.privacidad === null && r.body.perfil.politicas.vigentes?.condiciones === BASE.condiciones, r.body);
  const PERFIL_E = { ...PERFIL, nombres: 'Eva', email: 'eva.prueba@gmail.com' };
  r = await pedir('perfil', 'POST', PERFIL_E, cookieE);
  comprobar('completar perfil sin aceptar las políticas → 400', r.status === 400 && /acepta/.test(r.body.error || ''), r.body);
  comprobar('y no se guarda el perfil', (await sql`SELECT perfil_completo FROM usuarios WHERE id = ${idE}::bigint`)[0]?.perfil_completo !== true);
  r = await pedir('perfil', 'POST', { ...PERFIL_E, acepto: true }, cookieE);
  comprobar('completar perfil aceptando → 200 y politicasAlDia', r.status === 200 && r.body.usuario?.perfilCompleto === true && r.body.usuario.politicasAlDia === true, r.body);
  ac = await acept(idE);
  comprobar('se registra la aceptación del primer ingreso', ac.length === 2 && ac.every(a => a.origen === 'primer-ingreso'), ac);
  r = await pedir('perfil', 'POST', { ...PERFIL_E, nombres: 'Eva M.' }, cookieE);
  comprobar('ya al día: editar el perfil no pide aceptar otra vez', r.status === 200 && (await acept(idE)).length === 2, r.body);

  // Una versión nueva de la política publicada desde el panel y ya vigente (BASE se corre un día atrás para poder probarlo hoy)
  const baseAntes = { ...BASE };
  BASE.privacidad = BASE.condiciones = (await sql`SELECT to_char(current_date - 1, 'YYYY-MM-DD') AS d`)[0].d;
  await sql`UPDATE aceptaciones SET vigente = ${BASE.privacidad}::date WHERE usuario_id IN (${idC}::bigint, ${idE}::bigint)`;
  const [doc] = await sql`INSERT INTO documentos (tipo, contenido, vigente, nota) VALUES ('privacidad', '<h1>Prueba</h1>', current_date, 'prueba') RETURNING id`;
  olvidarVigencias();
  try {
    r = await llamar(yo, { headers: conCookie(cookieE) });
    comprobar('versión nueva vigente → politicasAlDia false', r.status === 200 && r.body.usuario?.politicasAlDia === false, r.body);
    r = await pedir('aceptar', 'POST', {}, cookieE);
    comprobar('aceptar sin marcar la casilla → 400', r.status === 400, r.body);
    r = await pedir('aceptar', 'GET', undefined, cookieE);
    comprobar('aceptar por GET → 405', r.status === 405, r.status);
    r = await pedir('aceptar', 'POST', { acepto: true });
    comprobar('aceptar sin sesión → 401', r.status === 401, r.status);
    r = await pedir('aceptar', 'POST', { acepto: true }, cookieE, { headers: { origin: 'https://evil.example.com' } });
    comprobar('aceptar con Origin ajeno → 403', r.status === 403, r.status);
    r = await pedir('aceptar', 'POST', { acepto: true }, cookieE);
    comprobar('aceptar la versión nueva → 200 y al día', r.status === 200 && r.body.usuario?.politicasAlDia === true && r.body.politicas?.alDia === true && r.body.politicas.privacidad?.origen === 'actualizacion', r.body);

    console.log('Reporte de aceptaciones (panel)');
    r = await llamar(admin, { query: { r: 'aceptaciones' }, headers: conCookie(cookieE) });
    comprobar('el reporte es solo para admin', r.status === 403 || r.status === 401, r.status);
    await sql`UPDATE usuarios SET rol = 'admin' WHERE id = ${idE}::bigint`;
    r = await llamar(admin, { query: { r: 'aceptaciones', q: 'prueba' }, headers: conCookie(cookieE) });
    const fe = r.body.filas?.find(f => String(f.id) === String(idE)), fcx = r.body.filas?.find(f => String(f.id) === String(idC));
    comprobar('reporte → Eva al día y Carla pendiente', r.status === 200 && fe?.al_dia === true && fe.p_origen === 'actualizacion' && fcx?.al_dia === false && r.body.vigentes?.privacidad > BASE.privacidad, r.body);
    r = await llamar(admin, { query: { r: 'aceptaciones', q: 'prueba', f: 'pendiente' }, headers: conCookie(cookieE) });
    comprobar('filtro pendientes', r.status === 200 && r.body.filas.every(f => !f.al_dia) && r.body.filas.some(f => String(f.id) === String(idC)), r.body);
  } finally {
    await sql`DELETE FROM documentos WHERE id = ${doc.id}`;
    Object.assign(BASE, baseAntes);
    olvidarVigencias();
  }
  await sql`DELETE FROM usuarios WHERE id = ${idE}::bigint`;

  console.log('Google y una cuenta con contraseña del mismo correo');
  r = await pedir('registro', 'POST', { nombres: 'Dana', apellidos: 'Prueba', email: 'dana.' + CORREO, usuario: U + 'd', clave: 'clave de dana 77', acepto: true }, null, { ip: '10.0.0.3' });
  const cookieD = cookieDe(r), idD = r.body.usuario?.id;
  r = await llamar(google, { method: 'POST', body: { credential: await token({ sub: SUB_C, email: 'dana.' + CORREO, name: 'Dana G' }) } });
  comprobar('Google se liga a la cuenta sin confirmar del mismo correo', r.status === 200 && r.body.usuario?.id === idD && r.body.usuario.conGoogle === true && r.body.usuario.emailVerificado === true, r.body);
  const [fd] = await sql`SELECT clave_hash FROM usuarios WHERE id = ${idD}::bigint`;
  comprobar('y anula la contraseña puesta por quien no probó el correo', fd.clave_hash === null, fd);
  r = await llamar(yo, { headers: conCookie(cookieD) });
  comprobar('y cierra las sesiones abiertas con esa contraseña', r.status === 401, r.status);

  await sql`DELETE FROM usuarios WHERE id IN (${idC}::bigint, ${idD}::bigint)`;
  if (antes === undefined) delete process.env.GOOGLE_CLIENT_ID; else process.env.GOOGLE_CLIENT_ID = antes;
} catch (e) {
  mal++;
  console.error('Error inesperado:', e);
} finally {
  await sql`DELETE FROM usuarios WHERE google_sub LIKE 'prueba-%' OR usuario LIKE 'prueba%'`;
  await sql`DELETE FROM intentos WHERE clave LIKE '%prueba%' OR clave LIKE '%10.0.0.%'`;
  const [{ u }] = await sql`SELECT count(*)::int AS u FROM usuarios WHERE google_sub LIKE 'prueba-%'`;
  const [{ s }] = await sql`SELECT count(*)::int AS s FROM sesiones s LEFT JOIN usuarios u ON u.id = s.usuario_id WHERE u.id IS NULL`;
  const [{ a }] = await sql`SELECT count(*)::int AS a FROM avance v LEFT JOIN usuarios u ON u.id = v.usuario_id WHERE u.id IS NULL`;
  comprobar('limpieza: sin usuarios, sesiones ni avance de prueba', u === 0 && s === 0 && a === 0, { u, s, a });
}

console.log(`\n${ok} correctas, ${mal} fallidas`);
process.exit(mal ? 1 : 0);
