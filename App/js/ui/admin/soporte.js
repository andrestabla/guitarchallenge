// Soporte: los casos y las sugerencias de los usuarios. Lista con filtros y, al abrir uno, la conversación para
// responder, dejar notas internas, cambiar su estado, su tipo o su prioridad, cerrarlo o borrarlo.
import { h, vaciar, poner, ico, pedir, API, cabecera, campo, entrada, area, selector, estado, decir, accion, tabla, confirmar, numero, fecha, fechaHora, haceCuanto, cargando, fallo, pendientes } from './comun.js';
import { hilo, etiquetaEstado } from '../soporte.js';
import { TIPOS, ESTADOS, PRIORIDADES, tipoCorto } from '../../soporte-opciones.js';

const TIPOS_C = TIPOS.map(([k, , corto]) => [k, corto]);
const NO_LLEGO = { fallido: 'no salió', rebotado: 'rebotó', rechazado: 'fue rechazado', queja: 'se marcó como spam' };

// Qué pasó con el correo que llevó cada mensaje
const sinEntregar = m => NO_LLEGO[m.envio] || (!m.envio ? 'no salió' : null);
function entrega(m, reenviar) {
  if (m.autor === 'nota') return null;
  const mal = sinEntregar(m), a = m.destino ? ` a ${m.destino}` : '';
  if (!mal) return h('p.sop-entrega', `Correo${a}: ${m.envio.replace('_', ' ')}`);
  return h('p.sop-entrega.mal', h('span', `El correo${a} ${mal}${m.envio_detalle ? `: ${m.envio_detalle}` : ''}`),
    reenviar(m));
}

async function ficha(id, { alCambiar, alBorrar }) {
  const caja = h('div.adm-ficha');
  cargando(caja);
  const borrador = { respuesta: '', nota: '' };          // lo escrito se conserva aunque otra acción vuelva a pintar la ficha
  const pintar = (d, aviso, tono = 'bien') => {
    const c = d.caso, salida = estado();
    pendientes.poner(d.porAtender);
    const hacer = async (datos, listo) => {
      const r = await pedir(API('soporte_caso'), { id, ...datos });
      if (r.borrado) { pendientes.poner(r.porAtender); alBorrar(); return; }
      if (datos.accion === 'responder') borrador.respuesta = ''; else if (datos.accion === 'nota') borrador.nota = '';
      const m = datos.accion === 'responder' ? r.mensajes.at(-1) : datos.accion === 'reenviar' ? r.mensajes.find(x => x.id === datos.mensaje) : null;
      if (m && sinEntregar(m)) pintar(r, datos.accion === 'responder' ? `La respuesta quedó en el caso${datos.cerrar ? ', ya cerrado' : ''}, pero el correo no salió.` : 'El correo tampoco salió esta vez.', 'mal');
      else pintar(r, listo);
      alCambiar();
    };
    const cambio = (s, clave, listo) => { s.addEventListener('change', () => { decir(salida, 'Un momento…'); hacer({ accion: clave, [clave]: s.value }, listo).catch(e => decir(salida, e.message, 'mal')); }); return s; };
    const est = cambio(selector(ESTADOS, c.estado), 'estado', 'Estado actualizado.');
    const tipo = cambio(selector(TIPOS_C, c.tipo), 'tipo', 'Tipo actualizado.');
    const prio = cambio(selector(PRIORIDADES, c.prioridad), 'prioridad', 'Prioridad actualizada.');
    const respuesta = area({ rows: 6, maxlength: 8000, placeholder: 'Puedes usar **negrita** y [enlaces](https://…).' });
    const nota = area({ rows: 3, maxlength: 4000 });
    respuesta.value = borrador.respuesta; nota.value = borrador.nota;
    respuesta.addEventListener('input', () => { borrador.respuesta = respuesta.value; });
    nota.addEventListener('input', () => { borrador.nota = nota.value; });
    const responder = cerrar => async () => {
      if (!respuesta.value.trim()) { respuesta.focus(); throw new Error('Escribe la respuesta'); }
      await hacer({ accion: 'responder', texto: respuesta.value, cerrar }, cerrar ? 'Respuesta enviada y caso cerrado.' : 'Respuesta enviada.');
    };
    const reenviar = m => h('button.btn.mini', { type: 'button', onclick: async ev => {
      const b = ev.currentTarget; b.disabled = true;
      try { await hacer({ accion: 'reenviar', mensaje: m.id }, 'Correo enviado.'); } catch (e) { b.disabled = false; decir(salida, e.message, 'mal'); }
    } }, 'Enviar de nuevo');
    const cuentaId = c.usuario_id || c.cuenta_posible;
    poner(caja,
      h('div.adm-ficha-cab', h('div', h('h2', c.asunto), h('p.nota', `Caso ${c.id} · ${fecha(c.creado)}`),
        h('div.fila', etiquetaEstado(c.estado), c.prioridad === 'alta' ? h('span.chip.mal', 'Prioridad alta') : null))),
      h('dl.adm-datos',
        h('div', h('dt', 'Quién'), h('dd', c.nombre)), h('div', h('dt', 'Correo'), h('dd', c.email)),
        h('div', h('dt', 'Cuenta'), h('dd', cuentaId ? h('a', { href: `#/admin/usuarios/${cuentaId}` }, c.usuario_id ? 'Ver la cuenta' : 'Hay una con este correo') : 'Sin cuenta', c.cuenta_estado === 'suspendido' ? ' (suspendida)' : '')),
        h('div', h('dt', 'Otros casos suyos'), h('dd', c.otros ? h('button.enlace-btn', { type: 'button', onclick: () => alBorrar(c.email) }, numero(c.otros)) : 'Ninguno')),
        c.ruta ? h('div', h('dt', 'Página'), h('dd', h('a', { href: c.ruta }, c.ruta))) : null,
        c.equipo ? h('div', h('dt', 'Navegador y sistema'), h('dd', c.equipo)) : null),
      hilo(d.mensajes, m => (m.autor === 'usuario' ? c.nombre : m.autor === 'nota' ? `Nota interna · ${m.por || 'Administración'}` : m.por || 'Administración'), m => entrega(m, reenviar)),
      salida,
      h('section.adm-bloque', h('h3', 'Responder'), campo('Respuesta', respuesta, `Le llega por correo${c.usuario_id ? ' y a la campana de la app' : ''}, y queda en el caso.`),
        h('div.fila', accion('Enviar', responder(false), { clase: 'primario', salida, icono: 'correo' }), accion('Enviar y cerrar', responder(true), { salida }))),
      h('section.adm-bloque', h('h3', 'Seguimiento'),
        h('div.adm-rejilla-3', campo('Estado', est), campo('Tipo', tipo), campo('Prioridad', prio)),
        c.estado === 'cerrado' ? accionFila(accion('Abrir de nuevo', () => hacer({ accion: 'estado', estado: 'abierto' }, 'Caso abierto de nuevo.'), { salida }))
          : accionFila(accion('Cerrar sin responder', () => hacer({ accion: 'estado', estado: 'cerrado' }, 'Caso cerrado.'), { salida }))),
      h('section.adm-bloque', h('h3', 'Nota interna'), campo('Nota', nota, 'Solo la ve la administración.'),
        accionFila(accion('Guardar la nota', async () => { if (!nota.value.trim()) { nota.focus(); throw new Error('Escribe la nota'); } await hacer({ accion: 'nota', texto: nota.value }, 'Nota guardada.'); }, { salida }))),
      h('section.adm-bloque.peligro', h('h3', 'Borrar el caso'), h('p.nota', 'Para mensajes basura o si la persona pide borrar sus datos. Se borra toda la conversación.'),
        accionFila(accion('Borrar este caso', async () => { if (await confirmar(`¿Borrar el caso ${c.id}?`, 'Se borra la conversación completa y no se puede deshacer. La copia que llegó por correo no se borra.', { si: 'Borrar', peligro: true })) await hacer({ accion: 'borrar' }); else decir(salida, ''); }, { salida, clase: 'peligro' }))));
    if (aviso) decir(salida, aviso, tono);
  };
  try { pintar(await pedir(`${API('soporte_caso')}&id=${id}`)); } catch (e) { fallo(caja, e); }
  return caja;
}
const accionFila = (...b) => h('div.fila', ...b);

// A qué correo se derivan los casos, y si el correo está funcionando
function buzon(d) {
  const caja = h('div.sop-buzon'), salida = estado();
  const ver = () => poner(caja, h('span', 'Cada caso se deriva a ', h('b', d.correo), '.'), h('button.btn.mini', { type: 'button', onclick: editar }, 'Cambiar'), salida);
  const editar = () => {
    const c = entrada({ type: 'email', value: d.correo, 'aria-label': 'Correo que recibe los casos' });
    poner(caja, c, accion('Guardar', async () => { const r = await pedir(API('ajustes'), { clave: 'soporte', valor: { correo: c.value } }); d.correo = r.valor.correo; ver(); decir(salida, 'Guardado.', 'bien'); }, { clase: 'mini primario', salida }),
      h('button.btn.mini', { type: 'button', onclick: () => { decir(salida, ''); ver(); } }, 'Cancelar'), salida);
    c.focus();
  };
  ver();
  return h('div', d.correoListo ? null : h('p.adm-aviso', 'El correo saliente no está configurado: los casos quedan aquí, pero no se derivan ni les llega tu respuesta por correo. ', h('a', { href: '#/admin/integraciones' }, 'Configurar el correo')), caja);
}

export default async function seccion({ resto }) {
  const el = h('div.adm-seccion');
  const q = entrada({ type: 'search', placeholder: 'Buscar por número, asunto, persona o texto', 'aria-label': 'Buscar' });
  const est = selector([['pendientes', 'Por atender'], ['', 'Todos los estados'], ...ESTADOS], 'pendientes', { 'aria-label': 'Estado' });
  const tipo = selector([['', 'Todos los tipos'], ...TIPOS_C], '', { 'aria-label': 'Tipo' });
  const prio = selector([['', 'Cualquier prioridad'], ...PRIORIDADES], '', { 'aria-label': 'Prioridad' });
  const arriba = h('div'), resumen = h('div.adm-chips'), lista = h('div'), pie = h('div.fila.adm-pag');
  const cajon = h('aside.adm-cajon.sop-cajon', { hidden: true, tabindex: -1, 'aria-label': 'Detalle del caso' });
  let pag = 0, t = 0, n = 0, abierto = null, conBuzon = false;
  el.append(cabecera('Soporte', 'Casos y sugerencias de los usuarios. Abre uno para leer la conversación, responder o cerrarlo.'),
    arriba, h('div.adm-filtros', q, est, tipo, prio), resumen, lista, pie, cajon);
  const cerrarCajon = () => { cajon.hidden = true; vaciar(cajon); abierto = null; history.replaceState(null, '', '#/admin/soporte'); };
  const abrir = async id => {
    abierto = id; cajon.hidden = false;
    history.replaceState(null, '', `#/admin/soporte/${id}`);
    const contenido = await ficha(id, { alCambiar: cargar,
      alBorrar: email => { cerrarCajon(); if (email) { q.value = email; est.value = ''; pag = 0; } cargar(); } });
    if (abierto !== id) return;
    poner(cajon, h('button.btn.mini.adm-cajon-cerrar', { type: 'button', onclick: cerrarCajon }, ico('cerrar'), 'Cerrar'), contenido);
    cajon.scrollTop = 0; cajon.focus({ preventScroll: true });
    cargar();          // abrirlo lo marca como leído
  };
  const cargar = async () => {
    const yo = ++n, p = new URLSearchParams({ q: q.value, estado: est.value, tipo: tipo.value, prioridad: prio.value, pag });
    let d;
    try { d = await pedir(`${API('soporte')}&${p}`); } catch (e) { if (yo === n) fallo(lista, e); return; }
    if (yo !== n) return;
    if (!conBuzon) { poner(arriba, buzon(d)); conBuzon = true; }
    const k = d.conteo, total = Object.values(k).reduce((s, x) => s + x, 0);
    pendientes.poner((k.abierto || 0) + (k.proceso || 0));
    poner(resumen, ESTADOS.map(([c, t]) => h('button.chip', { type: 'button', 'aria-pressed': String(est.value === c), onclick: () => { est.value = est.value === c ? 'pendientes' : c; pag = 0; cargar(); } }, `${t}: ${numero(k[c])}`)));
    poner(lista, tabla([
      { t: 'Caso', v: c => h('span', c.nuevo ? h('i.sop-sin-leer', { role: 'img', 'aria-label': 'Sin leer' }) : null, h('b', c.asunto), h('br'), h('small.nota', `${c.id} · ${tipoCorto(c.tipo)} · ${c.mensajes === 1 ? '1 mensaje' : `${c.mensajes} mensajes`}`)) },
      { t: 'Quién', v: c => h('span', c.nombre, h('br'), h('small.nota', c.email)) },
      { t: 'Estado', v: c => h('span.fila', etiquetaEstado(c.estado), c.prioridad === 'alta' ? h('span.chip.mal', 'Alta') : null, c.sin_entregar ? h('span.chip.mal', { title: 'Algún correo de este caso no salió. Ábrelo para enviarlo de nuevo.' }, 'Correo sin entregar') : null) },
      { t: 'Último cambio', v: c => h('span', { title: fechaHora(c.actualizado) }, haceCuanto(c.actualizado)) },
    ], d.casos.map(c => ({ ...c, __click: () => abrir(c.id) })), { clase: 'casos', vacio: !total ? 'Todavía no ha llegado ningún caso.' : est.value === 'pendientes' && !q.value && !tipo.value && !prio.value ? 'No hay casos por atender.' : 'Ningún caso coincide con los filtros.' }));
    const paginas = Math.ceil(d.total / d.tam);
    poner(pie, h('span.nota', d.total === 1 ? '1 caso' : `${numero(d.total)} casos`), paginas > 1 ? [
      h('button.btn.mini', { type: 'button', disabled: pag === 0, onclick: () => { pag--; cargar(); } }, 'Anteriores'),
      h('span.nota', `Página ${pag + 1} de ${paginas}`),
      h('button.btn.mini', { type: 'button', disabled: pag + 1 >= paginas, onclick: () => { pag++; cargar(); } }, 'Siguientes')] : null);
  };
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { pag = 0; cargar(); }, 300); });
  [est, tipo, prio].forEach(s => s.addEventListener('change', () => { pag = 0; cargar(); }));
  const tecla = e => { if (e.key === 'Escape' && abierto && !document.getElementById('dialogo').open) cerrarCajon(); };
  document.addEventListener('keydown', tecla);
  const m = /^\/(\d+)$/.exec(resto || '');
  if (m) abrir(m[1]); else cargar();
  return { el, desmontar: () => document.removeEventListener('keydown', tecla) };
}
