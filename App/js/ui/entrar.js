// Ingreso (Google o usuario y contraseña): la puerta de la ruta y el botón de cuenta de la barra superior.
import { h, vaciar } from './piezas.js';
import { icono } from './iconos.js';
import * as cuenta from '../cuenta.js';
import * as P from '../progreso.js';
import * as A from '../aportes.js';
import { notis } from '../sitio.js';
import { tarjetaIngreso } from './acceso.js';

const ico = (n, o) => h('span.ico-caja', { html: icono(n, o) });

// Botón oficial de Google dentro de un contenedor, con su mensaje si el ingreso no está disponible.
export function bloqueGoogle({ ancho = 320 } = {}) {
  const caja = h('div.google-caja'), aviso = h('p.google-aviso', { role: 'status' });
  const el = h('div.google', caja, aviso);
  cuenta.iniciar().then(async e => {
    if (!e.configurado) {
      aviso.textContent = e.enLinea
        ? 'El ingreso con Google no está disponible en este momento.'
        : 'No hay conexión con el servidor de cuentas en este momento.';
      return;
    }
    const ok = await cuenta.pintarBotonGoogle(caja, { width: ancho, shape: 'rectangular', text: 'continue_with' });
    if (!ok) aviso.textContent = cuenta.estado().error || 'No se pudo cargar el ingreso con Google.';
  });
  const quitar = cuenta.alCambiar(e => { if (e.error) aviso.textContent = e.error; if (!el.isConnected) quitar(); });
  return el;
}

// Debajo del botón de Google, para quien prefiere usuario y contraseña
export const otrasFormas = () => h('p.nota.otras-formas', '¿Sin Google? ', h('a', { href: '#/crear-cuenta' }, 'Crea tu cuenta con tu correo'), ' o ', h('a', { href: '#/entrar' }, 'entra con tu usuario'), '.');

export function vistaEntrar(destino) {
  const lecc = /^#\/l\//.test(destino);
  const el = h('div.entrar',
    h('section.entrar-banda', h('div.ancho.entrar-rejilla',
      h('div.entrar-txt',
        h('h1', lecc ? 'Esta lección es parte de tu ruta' : 'Tu ruta te está esperando'),
        h('p.bajada', 'La ruta, las lecciones y tu avance se guardan en tu cuenta. Entra con Google en un clic, o con tu usuario y tu contraseña. Crear la cuenta no cuesta nada.'),
        h('ul.entrar-lista',
          h('li', ico('gratis'), h('span', h('b', 'Las 10 primeras lecciones son libres. '), 'Después, un aporte desde 2,50 USD al mes sostiene este proyecto sin ánimo de lucro. Sin publicidad.')),
          h('li', ico('cuenta'), h('span', h('b', 'Tu perfil, a tu medida. '), 'Nombre, país, edad, nivel e intereses para adaptar la ruta. La foto es opcional. No vendemos ni compartimos tus datos.')),
          h('li', ico('microfono'), h('span', h('b', 'El micrófono no graba. '), 'El sonido se analiza en tu equipo y nunca sale de él.'))),
        h('p.nota.entrar-libre', 'Sin cuenta también puedes usar ', h('a', { href: '#/cancionero' }, 'el cancionero'), ', ', h('a', { href: '#/acordes' }, 'el buscador de acordes'), ' y ', h('a', { href: '#/afinador' }, 'el afinador'), '.')),
      tarjetaIngreso(bloqueGoogle))));
  return { el };
}

// Confirmación para borrar la cuenta, dentro del diálogo de la app
function confirmarBorrado() {
  const dlg = document.getElementById('dialogo');
  const estado = h('p.dlg-estado', { role: 'status' });
  const borrar = h('button.btn.peligro', { type: 'button', onclick: async () => {
    borrar.disabled = true; estado.textContent = 'Borrando tu cuenta…';
    const ok = await cuenta.borrarCuenta();
    if (!ok) { borrar.disabled = false; estado.textContent = 'No se pudo borrar la cuenta. Inténtalo de nuevo en un momento.'; return; }
    P.borrar(); dlg.close(); location.hash = '#/';
  } }, 'Sí, borrar mi cuenta');
  vaciar(dlg).append(h('form', { method: 'dialog' },
    h('h2', '¿Borrar tu cuenta?'),
    h('p', 'Se borran tu perfil (nombre, correo, foto y demás datos), todo tu avance (púas, lecciones e insignias) y el registro de tus aportes. No se puede deshacer. Si vuelves a crear una cuenta, empezarás de cero.'),
    A.estado().acceso?.activo && A.estado().acceso.renueva
      ? h('p.aviso-aporte', h('b', 'Tu aporte se renueva solo. '), 'Borrar la cuenta no cancela la renovación: cancélala primero ',
        A.estado().acceso.gestion ? h('a', { href: A.estado().acceso.gestion, target: '_blank', rel: 'noopener noreferrer' }, 'en la pasarela') : 'en la pasarela donde pagaste', '.')
      : null,
    estado, h('div.fila.fin', h('button.btn', { value: 'cancelar' }, 'Cancelar'), borrar)));
  dlg.showModal();
}

// Botón de cuenta de la barra superior
let menuAbierto = null;
export function pintarCuenta(ranura, e) {
  vaciar(ranura);
  if (!e.listo) return;
  if (!e.usuario) {
    ranura.append(h('a.btn.mini.primario.entrar-btn', { href: '#/entrar' }, ico('entrar'), h('span', 'Entrar')));
    return;
  }
  const u = e.usuario, nombre = (u.nombre || u.email || '').split(' ')[0];
  const avatar = u.foto ? h('img', { src: u.foto, alt: '', width: 28, height: 28, referrerpolicy: 'no-referrer' }) : h('span.inicial', nombre.slice(0, 1).toUpperCase());
  const menu = h('div.cuenta-menu', { hidden: true, role: 'menu' },
    h('p.cuenta-quien', h('b', u.nombre || nombre), h('span', u.email), u.rol !== 'estudiante' ? h('span.chip.cuenta-rol', u.rol === 'admin' ? 'Administración' : 'Profesor') : null),
    h('a', { href: '#/ruta', role: 'menuitem' }, ico('ruta'), 'Mi ruta'),
    h('a', { href: '#/perfil', role: 'menuitem' }, ico('cuenta'), 'Mi perfil'),
    h('a', { href: '#/aportes', role: 'menuitem' }, ico('gratis'), 'Mis aportes'),
    u.rol === 'admin' || u.rol === 'profesor' ? h('a', { href: '#/profesor', role: 'menuitem' }, ico('clases'), 'Mis clases')
      : h('a', { href: '#/clases', role: 'menuitem' }, ico('clases'), 'Mis clases'),
    u.rol === 'admin' ? h('a.cuenta-admin', { href: '#/admin', role: 'menuitem' }, ico('panel'), 'Administración') : null,
    // Salir: cierra la sesión en el servidor y recarga el sitio desde cero, para que no quede nada de la cuenta en memoria
    h('button', { type: 'button', role: 'menuitem', onclick: async ev => {
      const b = ev.currentTarget; b.disabled = true; b.lastChild.textContent = 'Saliendo…';
      await cuenta.salir(); location.replace('/');
    } }, ico('salir'), h('span', 'Salir')),
    h('button.cuenta-borrar', { type: 'button', role: 'menuitem', onclick: () => { cerrar(); confirmarBorrado(); } }, ico('cerrar'), 'Borrar mi cuenta'));
  const boton = h('button.cuenta-btn', { type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false', title: u.email }, avatar, h('span.solo-ancho', nombre));
  const cerrar = () => { menu.hidden = true; boton.setAttribute('aria-expanded', 'false'); document.removeEventListener('click', fuera); };
  const fuera = ev => { if (!ranura.contains(ev.target)) cerrar(); };
  boton.addEventListener('click', () => {
    const abrir = menu.hidden; menuAbierto?.(); if (!abrir) return;
    menu.hidden = false; boton.setAttribute('aria-expanded', 'true'); menuAbierto = cerrar;
    setTimeout(() => document.addEventListener('click', fuera));
  });
  menu.addEventListener('click', ev => { if (ev.target.closest('a')) cerrar(); });
  ranura.append(campana(), boton, menu);
}

// Campana de notificaciones
let quitarCampana = null;
function campana() {
  quitarCampana?.();
  const contador = h('span.campana-n', { hidden: true });
  const lista = h('div.campana-lista');
  const panel = h('div.campana-panel', { hidden: true, role: 'dialog', 'aria-label': 'Notificaciones' },
    h('div.campana-cab', h('b', 'Notificaciones'), h('button.btn.mini.suave', { type: 'button', onclick: () => notis.leer('todas') }, 'Marcar todo como leído')), lista);
  const boton = h('button.btn-tema.campana-btn', { type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-label': 'Notificaciones', title: 'Notificaciones' }, ico('campana'), contador);
  const fecha = d => { const s = (Date.now() - new Date(d)) / 1000; return s < 3600 ? `hace ${Math.max(1, Math.round(s / 60))} min` : s < 86400 ? `hace ${Math.round(s / 3600)} h` : new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' }).format(new Date(d)); };
  const pintar = e => {
    contador.hidden = !e.sinLeer; contador.textContent = e.sinLeer > 9 ? '9+' : String(e.sinLeer);
    boton.setAttribute('aria-label', e.sinLeer ? `Notificaciones, ${e.sinLeer} sin leer` : 'Notificaciones');
    vaciar(lista).append(...(e.lista.length ? e.lista.map(n => {
      const enlace = n.enlace ? n.enlace.replace(/^\/(?=#)/, '') : null;
      return h(enlace ? 'a.campana-item' : 'div.campana-item', { href: enlace, class: n.leida ? '' : 'nueva', onclick: () => { if (!n.leida) notis.leer([n.id]); if (enlace) cerrar(); } },
        h('b', n.titulo), n.cuerpo ? h('span.campana-txt', n.cuerpo.length > 220 ? n.cuerpo.slice(0, 220) + '…' : n.cuerpo) : null,
        h('span.campana-meta', [n.de, fecha(n.creada)].filter(Boolean).join(' · ')));
    }) : [h('p.nota.campana-vacia', 'No tienes notificaciones. Aquí verás los mensajes de tus profesores y de Guitar Challenge.')]));
  };
  const cerrar = () => { panel.hidden = true; boton.setAttribute('aria-expanded', 'false'); document.removeEventListener('click', fuera); };
  const fuera = ev => { if (!panel.contains(ev.target) && !boton.contains(ev.target)) cerrar(); };
  boton.addEventListener('click', () => {
    if (!panel.hidden) return cerrar();
    menuAbierto?.(); panel.hidden = false; boton.setAttribute('aria-expanded', 'true'); notis.cargar();
    setTimeout(() => document.addEventListener('click', fuera));
  });
  pintar(notis.estado());
  quitarCampana = notis.alCambiar(pintar);
  return h('span.campana', boton, panel);
}
