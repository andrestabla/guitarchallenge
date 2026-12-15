// Cierre de sesión por inactividad. Tras 1 hora sin que el usuario toque, haga clic, escriba o desplace la página
// (en ninguna pestaña del sitio: la última actividad se comparte por localStorage), la app cierra la sesión y un
// aviso pide volver a entrar. El avance que faltaba enviar no se pierde (js/progreso.js lo aparta y lo envía al volver).
// Mientras hay actividad, la app se lo cuenta al servidor como mucho cada 5 minutos (GET /api/auth/yo), y el servidor
// rechaza por su lado las sesiones sin peticiones en 65 minutos (api/_lib/sesion.js): así también se cierran las de
// una pestaña cerrada o un equipo apagado. Cuando eso pasa, /api/auth/yo responde motivo 'inactividad' y sale el mismo aviso.
//
// Tocar también es actividad: cada ronda terminada la cuenta la lección (quien practica con la guitarra no toca la pantalla).
//
//   vigilarInactividad()   se llama una vez, al arrancar la app
//   actividad()            anota que el usuario está aquí
import * as cuenta from '../cuenta.js';
import { h, vaciar } from './piezas.js';

export const LIMITE_MS = 60 * 60 * 1000;
const CLAVE = 'gc-actividad', AVISO_SERVIDOR_MS = 5 * 60 * 1000, GUARDAR_MS = 15 * 1000, REVISION_MS = 30 * 1000;
const EVENTOS = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];

const leer = () => { try { return Number(localStorage.getItem(CLAVE)) || 0; } catch { return 0; } };
const escribir = t => { try { localStorage.setItem(CLAVE, String(t)); } catch {} };

let guardado = 0, avisoServidor = Date.now(), cerrando = false, mostrado = false;

export function actividad() {
  const t = Date.now();
  if (t - guardado < GUARDAR_MS) return;
  guardado = t; escribir(t);
  if (cuenta.estado().usuario && t - avisoServidor > AVISO_SERVIDOR_MS) { avisoServidor = t; cuenta.refrescar(); }
}

async function revisar() {
  if (cerrando || !cuenta.estado().usuario) return;
  const ultima = leer();
  if (!ultima || Date.now() - ultima < LIMITE_MS) return;
  cerrando = true;
  try { await cuenta.cerrarPorInactividad(); } finally { cerrando = false; }
}

function aviso() {
  const dlg = document.getElementById('dialogo');
  if (!dlg || mostrado) return;
  mostrado = true;
  if (dlg.open) dlg.close();
  const entrar = h('a.btn.primario', { href: '#/entrar', onclick: () => dlg.close() }, 'Iniciar sesión');
  vaciar(dlg).append(h('form', { method: 'dialog' },
    h('h2', 'Tu sesión se cerró'),
    h('p', 'Pasó una hora sin actividad y, para cuidar tu cuenta, cerramos la sesión. Inicia sesión de nuevo para seguir: tu avance está guardado.'),
    h('div.fila.fin', h('button.btn', { value: 'cerrar' }, 'Ahora no'), entrar)));
  dlg.addEventListener('close', () => { mostrado = false; }, { once: true });
  dlg.showModal();
  entrar.focus();
  cuenta.olvidarCierre();     // el aviso ya salió: no se repite al volver a entrar
}

export function vigilarInactividad() {
  // La última actividad de una visita anterior se lee antes de contar esta: si pasó más de una hora, se cierra
  const previa = leer();
  const alListo = e => {
    if (!e.listo) return;
    if (e.usuario && previa && Date.now() - previa >= LIMITE_MS) revisar();
    else { guardado = 0; actividad(); }
    quitar();
  };
  const quitar = cuenta.alCambiar(alListo);
  alListo(cuenta.estado());
  for (const ev of EVENTOS) window.addEventListener(ev, actividad, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') revisar(); });
  window.addEventListener('focus', revisar);
  setInterval(revisar, REVISION_MS);
  // Al entrar se empieza a contar desde cero; si la sesión se cerró por inactividad, se avisa
  let antes = cuenta.estado().usuario?.id ?? null;
  cuenta.alCambiar(e => {
    const ahora = e.usuario?.id ?? null;
    if (ahora && ahora !== antes) { guardado = 0; avisoServidor = Date.now(); actividad(); }
    antes = ahora;
    if (e.cierre === 'inactividad') aviso();
  });
  if (cuenta.estado().cierre === 'inactividad') aviso();
}
