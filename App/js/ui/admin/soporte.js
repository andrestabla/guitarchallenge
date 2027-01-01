// Soporte: los casos y las sugerencias de los usuarios. Lista con filtros y, al abrir uno, la conversación para
// responder, dejar notas internas, cambiar su estado, su tipo o su prioridad, cerrarlo o borrarlo.
// Una sesión de Claude Code conectada puede proponer la corrección y la respuesta de un caso: aquí se pide, se revisa y se usa.
import { h, vaciar, poner, ico, pedir, API, cabecera, campo, entrada, area, selector, estado, decir, accion, tabla, confirmar, numero, fecha, fechaHora, haceCuanto, cargando, fallo, pendientes } from './comun.js';
import { hilo, etiquetaEstado } from '../soporte.js';
import { TIPOS, ESTADOS, PRIORIDADES, SITUACIONES, MAX_ASUNTO, MAX_MENSAJE, tipoCorto } from '../../soporte-opciones.js';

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

// Propuesta de Claude: qué pasa, qué corregir y un borrador de respuesta. No se envía nada hasta que alguien pulse «Enviar»
function propuestaClaude(d, { borrador, salida, hacer, usar }) {
  const p = d.propuesta, cl = d.claude, caja = h('div.sop-propuesta');
  const pista = area({ rows: 2, maxlength: 1000, placeholder: 'Opcional. Por ejemplo: «ya está corregido, solo responde».' });
  pista.value = borrador.indicacion; pista.addEventListener('input', () => { borrador.indicacion = pista.value; });
  const pedirla = texto => [campo('Indicación para Claude', pista), accionFila(accion(texto, () => hacer({ accion: 'pedir_propuesta', indicacion: pista.value }, 'Propuesta pedida.'), { salida }))];
  const descartar = texto => accion(texto, () => hacer({ accion: 'descartar_propuesta', propuesta: p.id }, 'Listo.'), { salida });
  const parte = (t, x) => (x ? [h('h4', t), h('p.sop-msj-txt.tal-cual', x)] : null);
  if (p?.estado === 'pedida') poner(caja,
    h('p', { role: 'status' }, `Pedida ${haceCuanto(p.creada)}. `, !cl.conectado ? 'No hay ninguna sesión de Claude conectada: la petición queda en espera.'
      : cl.enLinea ? 'La sesión de Claude revisa cada 10 minutos. Cuando esté lista, aparece aquí y en la campana.'
        : 'La sesión de Claude no está escuchando ahora: la petición queda en espera hasta que la abras.'),
    p.indicacion ? h('p.nota', `Indicación: ${p.indicacion}`) : null, accionFila(descartar('Cancelar la petición')));
  else if (p?.estado === 'lista') poner(caja,
    p.vieja ? h('p.adm-aviso', 'La persona volvió a escribir después de esta propuesta. Pide otra antes de usarla.') : null,
    h('p', h('span.chip', SITUACIONES.find(s => s[0] === p.situacion)?.[1] || p.situacion), ' ', h('span.nota', `Claude · ${fechaHora(p.lista)}`)),
    parte('Qué pasa', p.diagnostico), parte('Corrección', p.correccion), parte('Respuesta propuesta', p.respuesta),
    accionFila(h('button.btn.primario', { type: 'button', onclick: () => usar(p) }, 'Usar esta respuesta'), descartar('Descartar')),
    p.situacion === 'pendiente' ? h('p.nota', 'Para que Claude haga la corrección, pídesela en la sesión de Claude Code.') : null,
    h('details', h('summary', 'Pedir otra propuesta'), h('div.sop-propuesta', pedirla('Pedir otra'))));
  else if (cl.conectado) poner(caja, p?.estado === 'usada' ? h('p.nota', 'La última propuesta ya se usó en una respuesta.') : null, pedirla('Pedir propuesta'));
  else poner(caja, h('p.nota', 'Conecta una sesión de Claude Code, arriba de la lista de casos, para que proponga la corrección y la respuesta.'));
  return caja;
}

async function ficha(id, { alCambiar, alBorrar }) {
  const caja = h('div.adm-ficha');
  cargando(caja);
  const borrador = { respuesta: '', nota: '', indicacion: '', propuesta: null };          // lo escrito se conserva aunque otra acción vuelva a pintar la ficha
  const pintar = (d, aviso, tono = 'bien') => {
    const c = d.caso, salida = estado();
    pendientes.poner(d.porAtender);
    const hacer = async (datos, listo) => {
      const r = await pedir(API('soporte_caso'), { id, ...datos });
      if (r.borrado) { pendientes.poner(r.porAtender); alBorrar(); return; }
      if (datos.accion === 'responder') { borrador.respuesta = ''; borrador.propuesta = null; } else if (datos.accion === 'pedir_propuesta') borrador.indicacion = ''; else if (datos.accion === 'nota') borrador.nota = '';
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
      await hacer({ accion: 'responder', texto: respuesta.value, cerrar, propuesta: borrador.propuesta }, cerrar ? 'Respuesta enviada y caso cerrado.' : 'Respuesta enviada.');
    };
    const reenviar = m => h('button.btn.mini', { type: 'button', onclick: async ev => {
      const b = ev.currentTarget; b.disabled = true;
      try { await hacer({ accion: 'reenviar', mensaje: m.id }, 'Correo enviado.'); } catch (e) { b.disabled = false; decir(salida, e.message, 'mal'); }
    } }, 'Enviar de nuevo');
    const usar = async p => {
      if (respuesta.value.trim() && respuesta.value !== p.respuesta && !await confirmar('¿Reemplazar lo que escribiste?', 'La respuesta de Claude ocupa el lugar de tu borrador.', { si: 'Reemplazar' })) return;
      respuesta.value = borrador.respuesta = p.respuesta; borrador.propuesta = p.id;
      decir(salida, 'La respuesta está en el cuadro: revísala y envíala.', 'bien');
      respuesta.scrollIntoView({ block: 'center' }); respuesta.focus({ preventScroll: true });
    };
    const claude = h('div'), opciones = { borrador, salida, hacer, usar };
    poner(claude, propuestaClaude(d, opciones));
    if (d.propuesta?.estado === 'pedida') esperarPropuesta(id, d.propuesta.id, claude, opciones);
    const cuentaId = c.usuario_id || c.cuenta_posible;
    poner(caja,
      h('div.adm-ficha-cab', h('div', h('h2', c.asunto), h('p.nota', `Caso ${c.id} · ${fecha(c.creado)}`),
        h('div.fila', etiquetaEstado(c.estado), c.prioridad === 'alta' ? h('span.chip.mal', 'Prioridad alta') : null))),
      h('dl.adm-datos',
        h('div', h('dt', 'Quién'), h('dd', c.nombre)), h('div', h('dt', 'Correo'), h('dd', c.email, c.cuenta_email ? [h('br'), h('small.nota', `Pidió la respuesta aquí. El de su cuenta es ${c.cuenta_email}`)] : null)),
        h('div', h('dt', 'Cuenta'), h('dd', cuentaId ? h('a', { href: `#/admin/usuarios/${cuentaId}` }, c.usuario_id ? 'Ver la cuenta' : 'Hay una con este correo') : c.registrado ? 'Sin cuenta: lo registró la administración' : 'Sin cuenta', c.cuenta_estado === 'suspendido' ? ' (suspendida)' : '')),
        h('div', h('dt', 'Otros casos suyos'), h('dd', c.otros ? h('button.enlace-btn', { type: 'button', onclick: () => alBorrar(c.email) }, numero(c.otros)) : 'Ninguno')),
        c.ruta ? h('div', h('dt', 'Página'), h('dd', h('a', { href: c.ruta }, c.ruta))) : null,
        c.equipo ? h('div', h('dt', 'Navegador y sistema'), h('dd', c.equipo)) : null),
      hilo(d.mensajes, m => (m.autor === 'usuario' ? c.nombre : m.autor === 'nota' ? `Nota interna · ${m.por || 'Administración'}` : m.por || 'Administración'), m => entrega(m, reenviar)),
      h('section.adm-bloque', h('h3', 'Propuesta de Claude'), claude),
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

// Mientras la ficha siga abierta, pregunta si la propuesta ya llegó. Solo cambia ese bloque: lo que se esté escribiendo no se toca
async function esperarPropuesta(id, propuesta, bloque, opciones) {
  for (;;) {
    await new Promise(ok => setTimeout(ok, 30_000));
    if (!bloque.isConnected) return;
    if (document.hidden) continue;
    try {
      const d = await pedir(`${API('soporte_caso')}&id=${id}`);
      if (d.propuesta?.id === propuesta && d.propuesta.estado === 'pedida') continue;
      if (bloque.isConnected) poner(bloque, propuestaClaude(d, opciones));
      return;
    } catch { /* sin red: lo intenta en la siguiente vuelta */ }
  }
}

// Registrar un caso que llegó por otro medio
function formularioNuevo(alCrear) {
  const salida = estado(), nombre = entrada({ maxlength: 100 }), correo = entrada({ type: 'email', maxlength: 254 });
  const tipo = selector(TIPOS_C, 'problema'), asunto = entrada({ maxlength: MAX_ASUNTO }), pagina = entrada({ maxlength: 100, placeholder: '1.14' }), mensaje = area({ rows: 10, maxlength: MAX_MENSAJE });
  return h('div.adm-ficha', h('h2', 'Registrar un caso'),
    h('p.nota', 'Para mensajes que llegaron por otro medio, como un correo. Se deriva al correo del equipo, igual que los demás. A la persona no se le envía nada hasta que le respondas.'),
    campo('Nombre de la persona', nombre), campo('Su correo', correo, 'Ahí le llegará la respuesta.'),
    campo('Tipo', tipo), campo('Lección o página', pagina, 'Opcional. El número de la lección o una ruta del sitio, como #/cancionero.'),
    campo('Asunto', asunto), campo('Mensaje', mensaje), salida,
    accionFila(accion('Registrar', async () => {
      alCrear((await pedir(API('soporte_nuevo'), { nombre: nombre.value, email: correo.value, tipo: tipo.value, asunto: asunto.value, ruta: pagina.value, mensaje: mensaje.value })).id);
    }, { clase: 'primario', salida })));
}

// La conexión con la sesión de Claude Code que prepara las propuestas
function conexion(d) {
  const caja = h('div.sop-buzon.sop-conexion'), salida = estado();
  const hacer = async b => { const r = await pedir(API('soporte_claude'), b); d.claude = r; ver(r.clave); return r; };
  const conectar = t => accion(t, async () => {
    if (d.claude.conectado && !await confirmar('¿Crear otra clave?', 'La sesión conectada ahora deja de tener acceso.', { si: 'Crear otra' })) return null;
    return hacer({ accion: 'conectar' });
  }, { clase: 'mini', salida, listo: r => (r ? 'Clave creada.' : '') });
  const ver = clave => {
    const c = d.claude;
    if (!c.conectado) return poner(caja, h('span', 'Claude puede proponer la corrección y la respuesta de cada caso. Tú decides qué se envía.'), conectar('Conectar Claude'), salida);
    const auto = h('input', { type: 'checkbox' }); auto.checked = c.auto;
    auto.addEventListener('change', () => hacer({ accion: 'auto', auto: auto.checked }).then(r => decir(salida, r.auto ? 'Se pedirá una propuesta en cada mensaje nuevo.' : 'Las propuestas se piden desde cada caso.', 'bien')).catch(e => { auto.checked = !auto.checked; decir(salida, e.message, 'mal'); }));
    poner(caja,
      clave ? h('div.sop-clave', h('p', h('b', 'Copia la clave ahora: no se vuelve a mostrar.')), h('div.fila', h('code', clave),
        accion('Copiar', () => navigator.clipboard.writeText(clave), { clase: 'mini', salida, listo: 'Clave copiada.' })),
        h('p.nota', 'En la Terminal, dentro de App, corre ', h('code', 'node herramientas/soporte-claude.mjs conectar'), ' y pégala. No la pegues en un chat.')) : null,
      h('span', `Claude conectado (clave …${c.fin}). `, c.visto ? `Revisó los casos ${haceCuanto(c.visto)}${c.enLinea ? '' : ': ahora no está escuchando'}.` : 'Todavía no ha revisado los casos.'),
      h('label.casilla', auto, h('span', 'Pedir propuesta en cada mensaje nuevo')), conectar('Cambiar la clave'),
      accion('Desconectar', async () => (await confirmar('¿Desconectar a Claude?', 'La clave deja de servir. Las propuestas que ya llegaron se conservan.', { si: 'Desconectar' }) ? hacer({ accion: 'desconectar' }) : null), { clase: 'mini', salida, listo: r => (r ? 'Claude ya no tiene acceso.' : '') }), salida);
  };
  ver();
  return caja;
}

// A qué correo se derivan los casos, y si el correo está funcionando
function buzon(d) {
  const caja = h('div.sop-buzon'), salida = estado();
  const ver = () => poner(caja, h('span', 'Cada caso se deriva a ', h('b', d.correo), '.'), h('button.btn.mini', { type: 'button', onclick: editar }, 'Cambiar'), salida);
  const editar = () => {
    const c = entrada({ type: 'email', value: d.correo, 'aria-label': 'Correo que recibe los casos' });
    poner(caja, c, accion('Guardar', async () => { const r = await pedir(API('ajustes'), { clave: 'soporte', valor: { correo: c.value } }); d.correo = r.valor.correo; ver(); }, { clase: 'mini primario', salida, listo: 'Guardado.' }),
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
  el.append(cabecera('Soporte', 'Casos y sugerencias de los usuarios. Abre uno para leer la conversación, responder o cerrarlo.', h('button.btn', { type: 'button', onclick: () => nuevo() }, 'Registrar un caso')),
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
  const nuevo = () => {
    abierto = 'nuevo'; cajon.hidden = false;
    poner(cajon, h('button.btn.mini.adm-cajon-cerrar', { type: 'button', onclick: cerrarCajon }, ico('cerrar'), 'Cerrar'), formularioNuevo(abrir));
    cajon.scrollTop = 0; cajon.focus({ preventScroll: true });
  };
  const cargar = async () => {
    const yo = ++n, p = new URLSearchParams({ q: q.value, estado: est.value, tipo: tipo.value, prioridad: prio.value, pag });
    let d;
    try { d = await pedir(`${API('soporte')}&${p}`); } catch (e) { if (yo === n) fallo(lista, e); return; }
    if (yo !== n) return;
    if (!conBuzon) { poner(arriba, buzon(d), conexion(d)); conBuzon = true; }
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
