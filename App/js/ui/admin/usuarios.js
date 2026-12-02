// Usuarios: búsqueda, roles, suspensión, acceso de cortesía, mensajes, notas y borrado.
import { h, vaciar, poner, ico, pedir, API, cabecera, tarjeta, campo, entrada, area, selector, interruptor, estado, decir, accion, tabla, confirmar, numero, fecha, fechaHora, haceCuanto, cargando, fallo } from './comun.js';
import { LECCIONES, NIVELES } from '../../contenido/indice.js';

const ROL = { estudiante: 'Estudiante', profesor: 'Profesor', admin: 'Administración' };
const PLAN = { mes: 'Mensual', trimestre: 'Tres meses', semestre: 'Seis meses', anual: 'Un año' };
const PASARELA = { lemonsqueezy: 'Lemon Squeezy', paypal: 'PayPal', mercadopago: 'Mercado Pago', wompi: 'Wompi', cortesia: 'Cortesía' };
const ESTADO_AP = { activo: 'activo', cancelado: 'sin renovación', revocado: 'revocado', vencido: 'vencido', pausado: 'pausado' };

const avatar = u => (u.foto ? h('img.adm-avatar', { src: u.foto, alt: '', width: 32, height: 32, referrerpolicy: 'no-referrer', loading: 'lazy' }) : h('span.adm-avatar.inicial', (u.nombre || u.email || '?').slice(0, 1).toUpperCase()));

function aporteTxt(u) {
  if (!u.plan) return h('span.nota', 'Sin aporte');
  return h('span', h('b', u.pasarela === 'cortesia' ? 'Cortesía' : PLAN[u.plan] || u.plan), h('br'), h('small.nota', u.hasta ? `hasta ${fecha(u.hasta)}` : 'vigente'));
}

// Tira de la ruta: una celda por lección, rellena según las púas
function tiraRuta(avance) {
  const por = Object.fromEntries(avance.map(a => [a.leccion, a.puas]));
  return h('div.adm-tira', NIVELES.map(n => h('div.adm-tira-nivel', h('span', `Nivel ${n.n}`),
    h('div.adm-tira-celdas', n.lecciones.map(l => h('i', { class: por[l.id] ? `p${por[l.id]}` : '', title: `${l.id} · ${l.titulo}${por[l.id] ? ` · ${por[l.id]} púas` : ''}` }))))));
}

async function ficha(id, alCambiar) {
  const caja = h('div.adm-ficha');
  cargando(caja);
  const pintar = d => {
    const u = d.usuario, salida = estado();
    const hoy = new Date(), en30 = new Date(hoy.getTime() + 30 * 864e5).toISOString().slice(0, 10);
    const rol = selector(Object.entries(ROL), u.rol);
    const planC = selector(Object.entries(PLAN), 'anual'), hastaC = entrada({ type: 'date', value: en30, min: hoy.toISOString().slice(0, 10) });
    const avisarC = interruptor('Avisarle por correo y en la app', true);
    const correos = interruptor('Recibe correos masivos', u.correos);
    correos.control.addEventListener('change', async () => { try { pintar(await pedir(API('usuario'), { id, accion: 'correos', correos: correos.control.checked })); } catch (e) { decir(salida, e.message, 'mal'); } });
    const notas = area({ rows: 3, placeholder: 'Notas internas: nadie más que la administración las ve.' }); notas.value = u.notas || '';
    const asunto = entrada({ placeholder: 'Asunto' }), cuerpo = area({ rows: 4, placeholder: 'Mensaje. Puedes usar **negrita** y [enlaces](https://…).' });
    const canal = selector([['app', 'Solo en la app'], ['correo', 'Solo por correo'], ['ambos', 'App y correo']], 'ambos');
    const hacer = async (datos, ok) => { const r = await pedir(API('usuario'), { id, ...datos }); if (r.borrado) { alCambiar(true); return; } pintar(r); alCambiar(); decir(caja.querySelector('.adm-estado') || salida, ok, 'bien'); };
    const lecciones = d.avance.length, puas = d.avance.reduce((s, a) => s + a.puas, 0);
    poner(caja, 
      h('div.adm-ficha-cab', avatar(u), h('div', h('h2', u.nombre || u.email), h('p.nota', u.email),
        h('div.fila', h('span.chip', ROL[u.rol]), u.estado === 'suspendido' ? h('span.chip.mal', 'Suspendida') : null, !u.correos ? h('span.chip', 'Sin correos masivos') : null))),
      salida,
      h('dl.adm-datos',
        h('div', h('dt', 'Cuenta creada'), h('dd', fecha(u.creado))), h('div', h('dt', 'Último ingreso'), h('dd', haceCuanto(u.ultimo_ingreso))),
        h('div', h('dt', 'Lecciones superadas'), h('dd', `${lecciones} de ${LECCIONES.length}`)), h('div', h('dt', 'Púas'), h('dd', numero(puas)))),
      tiraRuta(d.avance),
      h('section.adm-bloque', h('h3', 'Rol y estado'),
        h('div.adm-linea', campo('Rol', rol), accion('Cambiar rol', () => hacer({ accion: 'rol', rol: rol.value }, 'Rol actualizado.'), { salida })),
        correos.el,
        h('div.fila',
          u.estado === 'activo'
            ? accion('Suspender la cuenta', async () => { if (await confirmar('¿Suspender esta cuenta?', 'La persona sale de todas sus sesiones y no podrá entrar hasta que la reactives. Su avance se conserva.', { si: 'Suspender', peligro: true })) await hacer({ accion: 'estado', estado: 'suspendido' }, 'Cuenta suspendida.'); }, { salida })
            : accion('Reactivar la cuenta', () => hacer({ accion: 'estado', estado: 'activo' }, 'Cuenta reactivada.'), { salida, clase: 'primario' }),
          accion('Cerrar sus sesiones', () => hacer({ accion: 'sesiones' }, 'Sesiones cerradas en todos sus equipos.'), { salida }))),
      h('section.adm-bloque', h('h3', 'Aportes y acceso'),
        d.aportes.length ? tabla([
          { t: 'Pasarela', v: a => PASARELA[a.pasarela] || a.pasarela }, { t: 'Plan', v: a => PLAN[a.plan] || a.plan },
          { t: 'Estado', v: a => ESTADO_AP[a.estado] || a.estado }, { t: 'Vigencia', v: a => (a.hasta ? fecha(a.hasta) : '—') },
          { t: '', v: a => (a.pasarela === 'cortesia' && a.estado === 'activo' ? h('button.btn.mini', { type: 'button', onclick: async () => { if (await confirmar('¿Quitar el acceso de cortesía?', 'La persona vuelve a necesitar un aporte desde la primera lección con aporte.', { si: 'Quitar', peligro: true })) await hacer({ accion: 'quitar_aporte', aporte: a.id }, 'Acceso quitado.'); } }, 'Quitar') : '') }], d.aportes) : h('p.nota', 'No ha hecho ningún aporte.'),
        h('p.nota', 'Un acceso de cortesía abre toda la ruta sin pago, hasta la fecha que elijas: para becas, profesores invitados o reemplazar un cobro fallido.'),
        h('div.adm-linea', campo('Plan', planC), campo('Hasta', hastaC), accion('Dar acceso de cortesía', () => hacer({ accion: 'cortesia', plan: planC.value, hasta: hastaC.value, avisar: avisarC.control.checked }, 'Acceso de cortesía activo.'), { salida, clase: 'primario' })),
        avisarC.el),
      h('section.adm-bloque', h('h3', 'Escribirle'),
        campo('Asunto', asunto), campo('Mensaje', cuerpo), h('div.adm-linea', campo('Por dónde', canal),
          accion('Enviar', async () => { await hacer({ accion: 'mensaje', asunto: asunto.value, cuerpo: cuerpo.value, canal: canal.value }, 'Mensaje enviado.'); asunto.value = ''; cuerpo.value = ''; }, { salida, clase: 'primario', icono: 'correo' }))),
      d.clases.length || d.ensena.length ? h('section.adm-bloque', h('h3', 'Clases'),
        d.ensena.length ? h('p', 'Enseña en: ', d.ensena.map((c, i) => [i ? ', ' : '', h('a', { href: `#/profesor/clase/${c.id}` }, c.nombre), ` (${c.n})`])) : null,
        d.clases.length ? h('p', 'Estudia en: ', d.clases.map((c, i) => [i ? ', ' : '', `${c.nombre} · ${c.profesor}`])) : null) : null,
      h('section.adm-bloque', h('h3', 'Últimos correos'), tabla([{ t: 'Asunto', v: e => e.asunto }, { t: 'Estado', v: e => h('span.adm-env.' + e.estado, e.estado.replace('_', ' ')) }, { t: 'Fecha', v: e => fechaHora(e.creado) }], d.envios, { vacio: 'No le hemos enviado correos.' })),
      h('section.adm-bloque', h('h3', 'Notas internas'), notas, h('div.fila', accion('Guardar notas', () => hacer({ accion: 'notas', notas: notas.value }, 'Notas guardadas.'), { salida }))),
      h('section.adm-bloque.peligro', h('h3', 'Borrar la cuenta'), h('p.nota', 'Borra la cuenta, su avance, sus notificaciones y el registro de sus aportes. Una suscripción activa en la pasarela no se cancela sola.'),
        accion('Borrar esta cuenta', async () => { if (await confirmar(`¿Borrar la cuenta de ${u.nombre || u.email}?`, 'No se puede deshacer.', { si: 'Borrar para siempre', peligro: true })) await hacer({ accion: 'borrar' }, ''); }, { salida, clase: 'peligro' })));
  };
  try { pintar(await pedir(`${API('usuario')}&id=${id}`)); } catch (e) { fallo(caja, e); }
  return caja;
}

export default async function seccion({ resto }) {
  const el = h('div.adm-seccion');
  const q = entrada({ type: 'search', placeholder: 'Buscar por nombre o correo', 'aria-label': 'Buscar' });
  const rol = selector([['', 'Todos los roles'], ...Object.entries(ROL)], '', { 'aria-label': 'Rol' });
  const est = selector([['', 'Activas y suspendidas'], ['activo', 'Activas'], ['suspendido', 'Suspendidas']], '', { 'aria-label': 'Estado' });
  const ap = selector([['', 'Con y sin aporte'], ['con', 'Con aporte'], ['cortesia', 'Con cortesía'], ['sin', 'Sin aporte']], '', { 'aria-label': 'Aporte' });
  const resumen = h('div.adm-chips'), lista = h('div'), pie = h('div.fila.adm-pag');
  const cajon = h('aside.adm-cajon', { hidden: true, 'aria-label': 'Detalle de la cuenta' });
  let pag = 0, t = 0, abierto = null;
  el.append(cabecera('Usuarios', 'Todas las cuentas. Abre una para cambiar su rol, darle acceso de cortesía, escribirle o suspenderla.'),
    h('div.adm-filtros', q, rol, est, ap), resumen, lista, pie, cajon);
  const cerrarCajon = () => { cajon.hidden = true; abierto = null; history.replaceState(null, '', '#/admin/usuarios'); };
  const abrir = async id => {
    abierto = id; cajon.hidden = false;
    history.replaceState(null, '', `#/admin/usuarios/${id}`);
    poner(cajon, h('button.btn.mini.adm-cajon-cerrar', { type: 'button', onclick: cerrarCajon }, ico('cerrar'), 'Cerrar'), await ficha(id, borrada => { if (borrada) cerrarCajon(); cargar(); }));
  };
  const cargar = async () => {
    const p = new URLSearchParams({ q: q.value, rol: rol.value, estado: est.value, aporte: ap.value, pag });
    let d;
    try { d = await pedir(`${API('usuarios')}&${p}`); } catch (e) { fallo(lista, e); return; }
    const c = (k, v) => d.conteo.filter(x => x[k] === v).reduce((s, x) => s + x.n, 0);
    poner(resumen, h('span.chip', `${numero(c('rol', 'estudiante'))} estudiantes`), h('span.chip', `${numero(c('rol', 'profesor'))} profesores`), h('span.chip', `${numero(c('rol', 'admin'))} en administración`), c('estado', 'suspendido') ? h('span.chip.mal', `${numero(c('estado', 'suspendido'))} suspendidas`) : null);
    poner(lista, tabla([
      { t: 'Cuenta', v: u => h('span.adm-persona', avatar(u), h('span', h('b', u.nombre || '—'), h('br'), h('small.nota', u.email))) },
      { t: 'Rol', v: u => h('span', ROL[u.rol], u.estado === 'suspendido' ? [h('br'), h('small.mal', 'suspendida')] : null) },
      { t: 'Avance', v: u => h('span', `${u.lecciones} lecciones`, h('br'), h('small.nota', `${u.puas} púas`)), num: true },
      { t: 'Aporte', v: aporteTxt },
      { t: 'Actividad', v: u => haceCuanto(u.actividad || u.ultimo_ingreso) },
      { t: 'Creada', v: u => fecha(u.creado) },
    ], d.usuarios.map(u => ({ ...u, __click: () => abrir(u.id) })), { vacio: 'Ninguna cuenta coincide con la búsqueda.', clase: 'usuarios' }));
    const paginas = Math.ceil(d.total / d.tam);
    poner(pie, h('span.nota', `${numero(d.total)} cuentas`), paginas > 1 ? [
      h('button.btn.mini', { type: 'button', disabled: pag === 0, onclick: () => { pag--; cargar(); } }, 'Anteriores'),
      h('span.nota', `Página ${pag + 1} de ${paginas}`),
      h('button.btn.mini', { type: 'button', disabled: pag + 1 >= paginas, onclick: () => { pag++; cargar(); } }, 'Siguientes')] : null);
  };
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { pag = 0; cargar(); }, 300); });
  [rol, est, ap].forEach(s => s.addEventListener('change', () => { pag = 0; cargar(); }));
  const tecla = e => { if (e.key === 'Escape' && abierto) cerrarCajon(); };
  document.addEventListener('keydown', tecla);
  cargar();
  const m = /^\/(\d+)$/.exec(resto || '');
  if (m) abrir(m[1]);
  void tarjeta;
  return { el, desmontar: () => document.removeEventListener('keydown', tecla) };
}
