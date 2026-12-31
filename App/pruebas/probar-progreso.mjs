// Pruebas del guardado del avance en el navegador (js/progreso.js y js/cuenta.js), con un servidor y un navegador de mentira.
// No necesita base de datos. Cada «pestaña» es una copia aparte de los módulos que comparte el localStorage con las demás.
//   node pruebas/probar-progreso.mjs
import { register } from 'node:module';
import * as R from '../js/progreso-reglas.js';
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(e, c, sig) {
  const r = await sig(e, c), p = /[?]pestana=\\d+/.exec(c.parentURL || '');
  return p && r.url.startsWith('file:') && !r.url.includes('?') ? { ...r, url: r.url + p[0] } : r;
}`));

let fallas = 0, total = 0;
const ok = (cond, texto, dato) => { total++; if (!cond) fallas++; console.log((cond ? '  ✓ ' : '  ✗ ') + texto + (cond || dato === undefined ? '' : ' ' + JSON.stringify(dato))); };
const esperar = ms => new Promise(r => setTimeout(r, ms));

// ── Navegador ──
let disco = new Map(), n = 0, eventos = new EventTarget(), epoca = 0;
// Al empezar cada caso se cierran las pestañas del anterior: sus temporizadores y sus avisos ya no corren
const reloj = globalThis.setTimeout;
globalThis.setTimeout = (f, ms) => { const e = epoca; return reloj(() => { if (e === epoca) f(); }, ms); };
globalThis.localStorage = { getItem: k => disco.get(k) ?? null, setItem: (k, v) => { disco.set(k, String(v)); }, removeItem: k => { disco.delete(k); } };
globalThis.window = { addEventListener: (...a) => eventos.addEventListener(...a), removeEventListener: (...a) => eventos.removeEventListener(...a) };
globalThis.location = { hostname: 'guitarchallenge.org', origin: 'https://guitarchallenge.org', hash: '', search: '' };
globalThis.document = { visibilityState: 'visible', addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, documentElement: { style: { setProperty() {} }, dataset: {} } };

// ── Servidor ──
const srv = { vivo: true, sesion: 'u1', cuentas: {}, libres: null, estado: 200, demora: 0, envios: 0 };
const resp = (status, d) => ({ ok: status < 400, status, headers: { get: () => 'application/json' }, json: async () => d });
globalThis.fetch = async (url, o = {}) => {
  if (srv.demora) await esperar(srv.demora);
  if (!srv.vivo) throw new TypeError('Failed to fetch');
  const ruta = String(url).split('?')[0];
  if (ruta === '/api/config') return resp(200, { googleClientId: 'x' });
  if (ruta === '/api/auth/yo') return srv.sesion ? resp(200, { usuario: { id: srv.sesion } }) : resp(401, {});
  if (ruta === '/api/auth/salir') { srv.sesion = null; return resp(200, { ok: true }); }
  if (ruta !== '/api/progreso') return resp(200, {});
  if (!srv.sesion) return resp(401, {});
  const mia = srv.cuentas[srv.sesion] ??= {};
  if ((o.method ?? 'GET') === 'GET') return resp(200, { lecciones: structuredClone(mia) });
  srv.envios++;
  if (srv.estado !== 200) return resp(srv.estado, { error: 'x' });
  const rechazadas = [];
  for (const [id, d] of Object.entries(JSON.parse(o.body).lecciones)) { if (srv.libres && !srv.libres.includes(id)) rechazadas.push(id); else mia[id] = R.fusionar(mia[id], d); }
  return resp(200, { ok: true, rechazadas });
};
const abrir = async (esperarListo = true) => {
  const q = `?pestana=${++n}`, P = await import(`../js/progreso.js${q}`), C = await import(`../js/cuenta.js${q}`);
  const listo = P.sincronizar(); if (esperarListo) await listo;
  return { P, C };
};
const limpio = () => { epoca++; eventos = new EventTarget(); disco = new Map(); Object.assign(srv, { vivo: true, sesion: 'u1', cuentas: {}, libres: null, estado: 200, demora: 0, envios: 0 }); };
const enCuenta = (id, u = 'u1') => srv.cuentas[u]?.[id];

console.log('\nLo normal');
{
  limpio(); const { P } = await abrir();
  P.marcarPaso('1.05', 'ensena'); P.registrar('1.05', { puas: 2, puntaje: 0.81 });
  ok(P.estadoGuardado() === 'guardando', 'al aprobar dice que está guardando');
  await esperar(600);
  ok(enCuenta('1.05')?.puas === 2 && enCuenta('1.05').pasos.ensena, 'el reto aprobado y la parte vista llegan a la cuenta', enCuenta('1.05'));
  ok(P.estadoGuardado() === 'guardado' && !disco.has('gc-progreso-pendiente'), 'y dice que quedó guardado');
  disco = new Map(); const otro = await abrir();
  ok(otro.P.de('1.05')?.puas === 2, 'en otro equipo, al entrar, aparece');
}
console.log('\nSin conexión');
{
  limpio(); const { P } = await abrir();
  srv.vivo = false; P.registrar('1.06', { puas: 3, puntaje: 1 }); await esperar(600);
  ok(P.estadoGuardado() === 'pendiente' && P.de('1.06')?.puas === 3, 'sin conexión queda en el equipo y lo dice');
  const otra = await abrir(); srv.vivo = true;                      // recargó sin conexión: la sesión no se pudo comprobar
  ok(otra.P.de('1.06')?.puas === 3 && otra.P.estadoGuardado() === 'pendiente', 'al recargar sin conexión sigue ahí', otra.P.estadoGuardado());
  eventos.dispatchEvent(new Event('online')); await esperar(900);
  ok(enCuenta('1.06')?.puas === 3, 'al volver la conexión se envía solo, sin recargar', srv.cuentas);
  ok(otra.P.estadoGuardado() === 'guardado' && otra.C.estado().usuario?.id === 'u1', 'y la página que abrió sin servidor recupera la sesión', otra.P.estadoGuardado());
}
console.log('\nEl servidor falla al abrir y se recupera');
{
  limpio(); srv.cuentas.u1 = { '1.01': R.normalizar({ puas: 3 }) }; srv.vivo = false;
  const { P } = await abrir(); ok(!P.usuario(), 'sin respuesta no hay sesión todavía');
  srv.vivo = true; await esperar(3600);
  ok(P.usuario() && P.de('1.01')?.puas === 3, 'a los pocos segundos vuelve a preguntar y trae el avance');
}
console.log('\nEl servidor rechaza o se cae a mitad');
for (const codigo of [500, 403, 400, 429]) {
  limpio(); const { P } = await abrir();
  srv.estado = codigo; P.registrar('1.07', { puas: 1 }); await esperar(600);
  const enCola = disco.get('gc-progreso-pendiente');
  srv.estado = 200; const otra = await abrir();
  ok(enCola?.includes('1.07') && enCuenta('1.07')?.puas === 1 && otra.P.estadoGuardado() === 'guardado', `con ${codigo} no se descarta: se guarda en la siguiente visita`);
}
console.log('\nLecciones con aporte');
{
  limpio(); const { P } = await abrir(); srv.libres = ['1.05'];
  P.registrar('2.10', { puas: 2 }); P.registrar('1.05', { puas: 1 }); await esperar(600);
  ok(enCuenta('1.05') && !enCuenta('2.10') && P.estadoGuardado() === 'retenido', 'lo que el servidor no acepta no se da por guardado', P.estadoGuardado());
  const antes = srv.envios; await esperar(1500); ok(srv.envios === antes, 'y no insiste en bucle');
  srv.libres = null; P.reofrecer(); await esperar(400);
  ok(enCuenta('2.10')?.puas === 2 && P.estadoGuardado() === 'guardado', 'al renovar el aporte se envía');
}
console.log('\nDos pestañas');
{
  limpio(); const a = await abrir(), b = await abrir();
  srv.vivo = false;
  a.P.registrar('1.02', { puas: 2 }); b.P.registrar('1.03', { puas: 3 }); await esperar(600);
  const guardado = JSON.parse(disco.get('gc-progreso')), cola = disco.get('gc-progreso-pendiente');
  ok(guardado['1.02'] && guardado['1.03'] && cola.includes('1.02') && cola.includes('1.03'), 'ninguna pisa lo de la otra', { guardado: Object.keys(guardado), cola });
  srv.vivo = true; await abrir();
  ok(enCuenta('1.02') && enCuenta('1.03'), 'y las dos marcas llegan a la cuenta');
}
console.log('\nCerrar la sesión');
{
  limpio(); const { P, C } = await abrir();
  P.registrar('1.08', { puas: 2 }); await C.salir();
  ok(enCuenta('1.08')?.puas === 2, 'salir justo después de aprobar espera a que se guarde');
  ok(!P.de('1.08') && !disco.has('gc-progreso-pendiente'), 'y la copia de la cuenta no queda en el navegador');
  srv.sesion = 'u2'; const otra = await abrir();
  ok(!otra.P.de('1.08') && !enCuenta('1.08', 'u2'), 'otra cuenta en el mismo equipo no la ve');
}
{
  limpio(); const { P, C } = await abrir();
  srv.estado = 500; P.registrar('1.09', { puas: 3 }); await C.salir(); srv.estado = 200;
  srv.sesion = 'u2'; await abrir(); ok(!enCuenta('1.09', 'u2'), 'si no se alcanzó a guardar, no pasa a otra cuenta');
  srv.sesion = 'u1'; await abrir(); ok(enCuenta('1.09')?.puas === 3, 'y vuelve cuando entra su dueño');
}
{
  limpio(); const { P } = await abrir();
  srv.sesion = null; P.registrar('1.04', { puas: 2 }); await esperar(700);
  srv.sesion = 'u1'; await abrir(); ok(enCuenta('1.04')?.puas === 2, 'un reto aprobado con la sesión vencida se guarda al volver a entrar');
}
{
  limpio(); const a = await abrir(), b = await abrir();
  srv.estado = 500; b.P.registrar('1.03', { puas: 2 }); await esperar(600); await a.C.salir(); srv.estado = 200;
  epoca++; eventos = new EventTarget();                             // las dos pestañas se cierran
  srv.sesion = 'u1'; await abrir(); ok(enCuenta('1.03')?.puas === 2, 'lo que otra pestaña no alcanzó a enviar tampoco se pierde al salir');
}
console.log('\nCambios mientras se envía');
{
  limpio(); const { P } = await abrir(); srv.demora = 300;
  P.registrar('1.10', { puas: 1, puntaje: 0.7 }); await esperar(500); P.registrar('1.10', { puas: 3, puntaje: 1 }); await esperar(1600);
  ok(enCuenta('1.10')?.puas === 3, 'la mejor marca, lograda durante el envío anterior, también llega', enCuenta('1.10'));
}

console.log(`\n${total - fallas} de ${total} comprobaciones pasaron.`);
process.exit(fallas ? 1 : 0);
