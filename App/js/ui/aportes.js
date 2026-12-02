// Página de aportes (#/aportes, #/aportes/listo) y aviso de lección con aporte (desde la 1.11).
import { h, vaciar, cargador } from './piezas.js';
import { icono } from './iconos.js';
import { bloqueGoogle, otrasFormas } from './entrar.js';
import * as cuenta from '../cuenta.js';
import * as A from '../aportes.js';

const ico = (n, o) => h('span.ico-caja', { html: icono(n, o) });
const ORDEN = ['mes', 'trimestre', 'semestre', 'anual'];
const BASE = { mes: { meses: 1, usd: 5, nombre: 'Mensual' }, trimestre: { meses: 3, usd: 10, nombre: 'Tres meses' },
  semestre: { meses: 6, usd: 18, nombre: 'Seis meses' }, anual: { meses: 12, usd: 30, nombre: 'Un año' } };
// Los planes vienen del servidor (editables en el panel); BASE es solo para pintar antes de que respondan
const planes = () => A.estado().planes || BASE;
const CADA = { mes: 'cada mes', trimestre: 'cada tres meses', semestre: 'cada seis meses', anual: 'cada año' };

const dinero = (n, moneda) => moneda === 'USD'
  ? `${new Intl.NumberFormat('es', { maximumFractionDigits: 2 }).format(n)} USD`
  : new Intl.NumberFormat('es-CO', { style: 'currency', currency: moneda, maximumFractionDigits: 0 }).format(n) + ` ${moneda}`;
const fecha = iso => new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));

function tarjetaPlan(k, elegido, alElegir) {
  const P = planes(), p = P[k], base = (P.mes || BASE.mes).usd, porMes = p.usd / p.meses, ahorro = Math.round((1 - porMes / base) * 100);
  return h('button.plan' + (k === elegido ? '.elegido' : ''), { type: 'button', 'aria-pressed': String(k === elegido), onclick: () => alElegir(k) },
    h('span.plan-nombre', p.nombre),
    h('span.plan-precio', h('b', `${p.usd}`), h('small', ' USD')),
    h('span.plan-mes.mono', p.meses > 1 ? `${new Intl.NumberFormat('es', { minimumFractionDigits: Number.isInteger(porMes) ? 0 : 2, maximumFractionDigits: 2 }).format(porMes)} USD al mes` : 'mes a mes'),
    ahorro > 0 ? h('span.plan-ahorro', `${ahorro} % menos`) : h('span.plan-ahorro.suave', 'el más flexible'));
}

// El bloque que elige plan y pasarela. Se usa en la página de aportes y en la lección con aporte.
function selector() {
  const el = h('div.aporte-selector');
  let plan = 'anual', ocupado = false;
  const pintar = () => {
    const e = A.estado(), u = cuenta.estado().usuario;
    vaciar(el);
    const visibles = ORDEN.filter(k => planes()[k]);
    if (!visibles.includes(plan)) plan = visibles.at(-1) || 'anual';
    el.append(h('div.planes', { role: 'group', 'aria-label': 'Planes de aporte' }, visibles.map(k => tarjetaPlan(k, plan, x => { plan = x; pintar(); }))));
    if (e.acceso?.activo) {
      el.append(estadoActivo(e.acceso));
      return;
    }
    if (!u) {
      el.append(h('div.aporte-paso', h('p', h('b', 'Primero entra a tu cuenta.'), ' Tu aporte queda ligado a tu cuenta y a tu ruta.'), bloqueGoogle({ ancho: 300 }), otrasFormas()));
      return;
    }
    if (!e.cargado) { el.append(cargador('Cargando las formas de pago…')); return; }
    if (!e.pasarelas.length) {
      el.append(h('p.aviso-aporte', 'Las formas de pago se están activando. Mientras tanto, toda la ruta sigue abierta.'));
      return;
    }
    const estadoTxt = h('p.nota', { role: 'status' });
    el.append(h('div.aporte-paso',
      h('p', h('b', `Aporte ${planes()[plan].nombre.toLowerCase()}.`), ' Elige cómo pagar:'),
      h('div.pasarelas', e.pasarelas.map(p => h('button.btn.pasarela', { type: 'button', disabled: ocupado, onclick: async () => {
        ocupado = true; estadoTxt.textContent = `Abriendo ${p.nombre}…`;
        try { await A.iniciar(p.id, plan); }
        catch (err) { ocupado = false; estadoTxt.textContent = err.message || 'No se pudo abrir el pago. Intenta de nuevo.'; }
      } },
        h('span.pasarela-nombre', p.nombre),
        h('span.pasarela-precio.mono', dinero(p.precios[plan], p.moneda)),
        h('span.pasarela-renueva', p.renueva ? `se renueva ${CADA[plan]}; cancelas cuando quieras` : 'pago único por el periodo, sin cobros automáticos')))),
      estadoTxt));
  };
  pintar();
  const q1 = A.alCambiar(() => el.isConnected ? pintar() : q1());
  const q2 = cuenta.alCambiar(() => el.isConnected ? pintar() : q2());
  A.cargar();
  return el;
}

function estadoActivo(a) {
  if (a.equipo) return h('div.aporte-activo', ico('check'), h('div', h('p', h('b', 'Tienes toda la ruta abierta.'), ' Como parte del equipo de Guitar Challenge no necesitas aportar.')));
  if (a.pasarela === 'cortesia') return h('div.aporte-activo', ico('check'), h('div', h('p', h('b', 'Tienes acceso de cortesía.'), ' Toda la ruta está abierta para ti.'), a.hasta ? h('p.nota', `Vigente hasta el ${fecha(a.hasta)}.`) : null));
  return h('div.aporte-activo',
    ico('check'),
    h('div',
      h('p', h('b', 'Tu aporte está activo.'), ' Tienes toda la ruta abierta.'),
      h('p.nota', a.hasta ? (a.renueva ? `Se renueva el ${fecha(a.hasta)}.` : `Vigente hasta el ${fecha(a.hasta)}. No se renueva sola.`) : 'Vigente.'),
      a.gestion ? h('p.nota', h('a', { href: a.gestion, target: '_blank', rel: 'noopener noreferrer' }, 'Administrar o cancelar la renovación'), ' (se abre la pasarela)') : null));
}

const QUE_INCLUYE = [
  ['gratis', 'Gratis, sin aporte', 'Las 10 primeras lecciones con sus retos, el cancionero, el buscador de acordes y el afinador.'],
  ['ruta', 'Con tu aporte', 'Las 128 lecciones de los cuatro niveles, sus retos, tus púas e insignias, y lo que vayamos sumando.'],
  ['insignia', 'Sin ánimo de lucro', 'Rico Producciones no reparte ganancias: los aportes pagan servidores, grabación de videos y nuevas lecciones.'],
];

export function vistaAportes(resto = '') {
  const listo = resto === '/listo';
  const cab = h('div');
  const pintarCab = () => {
    const activo = A.estado().acceso?.activo;
    vaciar(cab).append(...(listo
      ? (activo
        ? [h('h1', 'Gracias por tu aporte'), h('p.bajada', 'Ya tienes toda la ruta abierta. Sigue donde ibas.'), h('a.btn.primario.grande', { href: '#/ruta' }, ico('ruta'), 'Ir a mi ruta')]
        : [h('h1', 'Estamos confirmando tu pago'), h('p.bajada', 'A veces la pasarela tarda uno o dos minutos en avisarnos. Esta página se actualiza sola; también puedes revisar ahora.'),
          h('button.btn.grande', { type: 'button', onclick: () => A.cargar(true) }, 'Revisar de nuevo')])
      : [h('h1', 'Tu aporte mantiene viva la ruta'),
        h('p.bajada', 'Guitar Challenge es un proyecto sin ánimo de lucro de Rico Producciones. Empiezas gratis; desde la lección 1.11 la ruta sigue con un aporte pequeño que paga lo que cuesta mantenerla.')]));
  };
  pintarCab();
  const el = h('div.aportes',
    h('section.entrar-banda', h('div.ancho.aportes-cab', cab)),
    h('section.ancho.aportes-cuerpo',
      h('h2', 'Elige tu aporte'),
      selector(),
      h('ul.aportes-incluye', QUE_INCLUYE.map(([i, t, d]) => h('li', ico(i, { clase: 'l' }), h('h3', t), h('p', d)))),
      h('p.nota.aportes-legal', 'Los planes en dólares se cobran en USD; Mercado Pago y Wompi cobran en pesos al valor indicado. Puedes cancelar la renovación cuando quieras desde la pasarela y conservas el acceso hasta el final del periodo pagado. Más detalles en las ', h('a', { href: '/condiciones' }, 'condiciones del servicio'), '.')));
  const quitar = A.alCambiar(() => { if (el.isConnected) pintarCab(); });
  let t = 0;
  if (listo && !A.estado().acceso?.activo) {
    let n = 0;
    t = setInterval(() => { if (!el.isConnected || ++n > 12 || A.estado().acceso?.activo) { clearInterval(t); return; } A.cargar(true); }, 5000);
  }
  return { el, desmontar: () => { quitar(); clearInterval(t); } };
}

// Lo que se ve al abrir una lección de la 1.11 en adelante sin aporte
export function vistaConAporte(l) {
  const el = h('div.aportes',
    h('section.entrar-banda', h('div.ancho.aportes-cab', h('div',
      h('p.firma', `Lección ${l.id}`),
      h('h1', `«${l.titulo}» es parte de la ruta con aporte`),
      h('p.bajada', 'Las 10 primeras lecciones son libres. Desde aquí la ruta sigue con un aporte, desde 2,50 USD al mes, que sostiene este proyecto sin ánimo de lucro. Tu avance se queda guardado.'),
      h('div.fila', h('a.btn', { href: '#/ruta' }, ico('izquierda'), 'Volver a mi ruta'))))),
    h('section.ancho.aportes-cuerpo', h('h2', 'Elige tu aporte'), selector()));
  return { el };
}
