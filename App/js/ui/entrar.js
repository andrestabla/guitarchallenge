// Ingreso con Google: la puerta de la ruta y el botón de cuenta de la barra superior.
import { h, vaciar } from './piezas.js';
import { icono } from './iconos.js';
import * as cuenta from '../cuenta.js';
import * as P from '../progreso.js';
import * as A from '../aportes.js';

const ico = (n, o) => h('span.ico-caja', { html: icono(n, o) });

// Botón oficial de Google dentro de un contenedor, con su mensaje si el ingreso no está disponible.
export function bloqueGoogle({ ancho = 320 } = {}) {
  const caja = h('div.google-caja'), aviso = h('p.google-aviso', { role: 'status' });
  const el = h('div.google', caja, aviso);
  cuenta.iniciar().then(async e => {
    if (!e.configurado) {
      aviso.textContent = e.enLinea
        ? 'El ingreso con Google se está activando. Mientras tanto puedes usar el cancionero, el buscador de acordes y el afinador sin cuenta.'
        : 'No hay conexión con el servidor de cuentas en este momento.';
      return;
    }
    const ok = await cuenta.pintarBotonGoogle(caja, { width: ancho, shape: 'rectangular', text: 'continue_with' });
    if (!ok) aviso.textContent = cuenta.estado().error || 'No se pudo cargar el ingreso con Google.';
  });
  const quitar = cuenta.alCambiar(e => { if (e.error) aviso.textContent = e.error; if (!el.isConnected) quitar(); });
  return el;
}

export function vistaEntrar(destino) {
  const lecc = /^#\/l\//.test(destino);
  const el = h('div.entrar',
    h('section.entrar-banda', h('div.ancho.entrar-rejilla',
      h('div.entrar-txt',
        h('h1', lecc ? 'Esta lección es parte de tu ruta' : 'Tu ruta te está esperando'),
        h('p.bajada', 'La ruta, las lecciones y tu avance se guardan en tu cuenta. Entra con tu Gmail: crear la cuenta no cuesta nada y no hay formularios ni contraseñas nuevas.'),
        h('ul.entrar-lista',
          h('li', ico('gratis'), h('span', h('b', 'Las 10 primeras lecciones son libres. '), 'Después, un aporte desde 2,50 USD al mes sostiene este proyecto sin ánimo de lucro. Sin publicidad.')),
          h('li', ico('cuenta'), h('span', h('b', 'Solo tu nombre, tu correo y tu foto de Google. '), 'Con eso guardamos tus púas e insignias, y las ves en cualquier equipo.')),
          h('li', ico('microfono'), h('span', h('b', 'El micrófono no graba. '), 'El sonido se analiza en tu equipo y nunca sale de él.')))),
      h('div.entrar-tarjeta.panel',
        h('img', { src: 'img/marca/marca.svg', alt: '', width: 56, height: 56 }),
        h('h2', 'Entra con Google'),
        h('p.nota', 'La primera vez se crea tu cuenta. Después, vuelves con un clic.'),
        bloqueGoogle(),
        h('p.nota.entrar-libre', 'Sin cuenta también puedes usar ', h('a', { href: '#/cancionero' }, 'el cancionero'), ', ', h('a', { href: '#/acordes' }, 'el buscador de acordes'), ' y ', h('a', { href: '#/afinador' }, 'el afinador'), '.')))));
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
    h('p', 'Se borran tu nombre, tu correo, tu foto, todo tu avance (púas, lecciones e insignias) y el registro de tus aportes. No se puede deshacer. Si vuelves a entrar con Google, empezarás de cero.'),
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
    h('p.cuenta-quien', h('b', u.nombre || nombre), h('span', u.email)),
    h('a', { href: '#/ruta', role: 'menuitem' }, ico('ruta'), 'Mi ruta'),
    h('a', { href: '#/aportes', role: 'menuitem' }, ico('gratis'), 'Mis aportes'),
    h('button', { type: 'button', role: 'menuitem', onclick: async () => { cerrar(); await cuenta.salir(); location.hash = '#/'; } }, ico('salir'), 'Salir'),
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
  ranura.append(boton, menu);
}
