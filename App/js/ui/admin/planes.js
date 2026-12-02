// Planes y aportes: lecciones libres, valor de cada plan en USD y en pesos, planes activos y estado de las pasarelas.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, campo, entrada, interruptor, estado, accion, numero, dinero, cargando, fallo } from './comun.js';

const CLAVES = ['mes', 'trimestre', 'semestre', 'anual'];
const PASARELAS = ['lemonsqueezy', 'paypal', 'mercadopago', 'wompi'];

export default async function seccion() {
  const el = h('div.adm-seccion'), caja = h('div');
  el.append(cabecera('Planes y aportes', 'Cuánto cuesta cada plan, cuántas lecciones son libres y por dónde se puede aportar. Los cambios se ven en la página de aportes en menos de un minuto.'), caja);
  cargando(caja);
  let d, ints;
  try { [d, ints] = await Promise.all([pedir(API('ajustes')), pedir(API('integraciones'))]); } catch (e) { fallo(caja, e); return { el }; }
  const p = d.planes;
  const libres = entrada({ type: 'number', min: 0, max: 30, step: 1, value: p.libres, inputmode: 'numeric' });
  const filas = {};
  const tarjetas = CLAVES.map(k => {
    const x = p.planes[k];
    const nombre = entrada({ value: x.nombre, maxlength: 30 });
    const usd = entrada({ type: 'number', min: 1, max: 1000, step: '0.01', value: x.usd, inputmode: 'decimal' });
    const local = entrada({ type: 'number', min: 1000, step: 500, value: p.locales[k], inputmode: 'numeric' });
    const activo = interruptor('Se ofrece', x.activo);
    const mensual = h('p.adm-plan-mes');
    filas[k] = { nombre, usd, local, activo: activo.control, mensual, meses: x.meses };
    return h('div.adm-plan', { 'data-k': k },
      h('p.sobre', `${x.meses} ${x.meses === 1 ? 'mes' : 'meses'}`),
      campo('Nombre', nombre), campo('Valor en USD', usd, 'Tarjeta internacional y PayPal'), campo('Valor en pesos (COP)', local, 'PSE, Nequi y Mercado Pago'),
      mensual, activo.el);
  });
  const recalcular = () => {
    const base = Number(filas.mes.usd.value) || 0;
    for (const k of CLAVES) {
      const f = filas[k], u = Number(f.usd.value) || 0, m = u / f.meses, ah = base && f.meses > 1 ? Math.round((1 - m / base) * 100) : 0;
      poner(f.mensual, h('b', `USD ${dinero(m)}`), ' al mes', ah > 0 ? h('span.chip.bien', `ahorra ${ah} %`) : null, ' · ', `$${numero(Math.round((Number(f.local.value) || 0) / f.meses))} COP al mes`);
      f.mensual.closest('.adm-plan').classList.toggle('apagado', !f.activo.checked);
    }
  };
  Object.values(filas).forEach(f => [f.usd, f.local, f.activo].forEach(c => c.addEventListener('input', recalcular)));
  recalcular();
  const salida = estado();
  const guardar = async () => {
    const valor = { libres: Number(libres.value), planes: {}, locales: {} };
    for (const k of CLAVES) { const f = filas[k]; valor.planes[k] = { nombre: f.nombre.value, usd: Number(f.usd.value), activo: f.activo.checked }; valor.locales[k] = Number(f.local.value); }
    await pedir(API('ajustes'), { clave: 'planes', valor });
  };
  const pas = PASARELAS.map(id => ints.integraciones[id]).filter(Boolean);
  poner(caja, 
    tarjeta('Lecciones libres',
      h('div.adm-linea', campo('Lecciones que se pueden ver sin aporte', libres, 'De 0 a 30. Cuentan desde la primera lección del nivel 1.')),
      h('p.nota', 'Los textos de la portada y de la página de aportes hablan de «las primeras 10 lecciones». Si cambias este número, avísame para actualizarlos.')),
    tarjeta('Planes', h('div.adm-planes', tarjetas),
      h('p.nota', 'Si cambias un valor en USD, cámbialo también en la pasarela (Lemon Squeezy o PayPal): allá está el precio que se cobra de verdad. Los valores en pesos se cobran tal como quedan aquí.')),
    h('div.fila', accion('Guardar planes', guardar, { clase: 'primario', salida, listo: 'Planes guardados.' }), salida),
    tarjeta('Pasarelas', h('ul.adm-pasarelas', pas.map(i => h('li',
      h('span.adm-punto' + (i.activa ? (i.ok === false ? '.mal' : '.bien') : ''), { 'aria-hidden': 'true' }),
      h('div', h('b', i.nombre), h('span.nota', ` · ${i.proveedor}`), h('br'),
        h('small.nota', i.activa ? (i.ok === false ? `Configurada, pero la última prueba falló: ${i.resultado}` : i.ok ? 'Configurada y probada' : 'Configurada, sin probar') : 'Sin configurar: no aparece en la página de aportes'))))),
      h('p', h('a.btn', { href: '#/admin/integraciones' }, 'Configurar pasarelas'))));
  return { el };
}
