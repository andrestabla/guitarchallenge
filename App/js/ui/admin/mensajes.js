// Mensajes: plantillas (correo y app) con la marca, envíos masivos por segmento y reportes de entrega de SES.
import { h, vaciar, poner, ico, pedir, API, cabecera, tarjeta, campo, entrada, area, selector, interruptor, estado, decir, accion, tabla, confirmar, pestanas, numero, fechaHora, cargando, fallo } from './comun.js';

const CANAL = [['ambos', 'App y correo'], ['correo', 'Solo correo'], ['app', 'Solo en la app']];
const CANAL_TXT = Object.fromEntries(CANAL);
const ESTADOS = [['enviado', 'Enviado'], ['entregado', 'Entregado'], ['demorado', 'Demorado'], ['rebotado', 'Rebotado'], ['queja', 'Spam'], ['rechazado', 'Rechazado'], ['fallido', 'Fallido'], ['en_cola', 'En cola'], ['omitido', 'Omitido']];
const ESTADO_TXT = Object.fromEntries(ESTADOS);

// Editor de asunto y cuerpo con barra de formato, variables, redacción con IA y vista previa del correo real
function editor({ asunto = '', cuerpo = '', variables = [], masivo = false } = {}) {
  const a = entrada({ value: asunto, placeholder: 'Asunto', maxlength: 200 });
  const c = area({ rows: 14, placeholder: 'Escribe el mensaje…', spellcheck: 'true' }); c.value = cuerpo;
  const marco = h('iframe.adm-previa', { title: 'Vista previa del correo', sandbox: '' });
  const asuntoPrevio = h('p.adm-previa-asunto');
  const salida = estado();
  const envolver = (antes, despues, relleno) => {
    const i = c.selectionStart, f = c.selectionEnd, sel = c.value.slice(i, f) || relleno;
    c.setRangeText(antes + sel + despues, i, f, 'end'); c.focus(); cambio();
  };
  const insertarLinea = t => { const i = c.selectionStart, pre = c.value.slice(0, i); const sep = !pre || pre.endsWith('\n\n') ? '' : pre.endsWith('\n') ? '\n' : '\n\n'; c.setRangeText(sep + t + '\n\n', i, c.selectionEnd, 'end'); c.focus(); cambio(); };
  const vars = selector([['', 'Insertar variable…'], ...variables.map(([k, t]) => [k, `${t} · {{${k}}}`])], '', { 'aria-label': 'Insertar variable' });
  vars.addEventListener('change', () => { if (vars.value) { c.setRangeText(`{{${vars.value}}}`, c.selectionStart, c.selectionEnd, 'end'); c.focus(); vars.value = ''; cambio(); } });
  const pedido = entrada({ placeholder: 'Ej.: invita a quienes no han vuelto en un mes a retomar la ruta, con tono cálido' });
  let t = 0, n = 0;
  const previa = async () => {
    const yo = ++n;
    try {
      const d = await pedir(API('vista_previa'), { asunto: a.value, cuerpo: c.value, masivo });
      if (yo !== n) return;
      asuntoPrevio.textContent = d.asunto || '(sin asunto)'; marco.srcdoc = d.html;
    } catch (e) { decir(salida, e.message, 'mal'); }
  };
  const cambio = () => { clearTimeout(t); t = setTimeout(previa, 500); el.dispatchEvent(new Event('cambio')); };
  a.addEventListener('input', cambio); c.addEventListener('input', cambio);
  const el = h('div.adm-editor',
    h('div.adm-editor-izq',
      campo('Asunto', a),
      h('div.adm-barra-formato', { role: 'toolbar', 'aria-label': 'Formato' },
        h('button.btn.mini', { type: 'button', onclick: () => envolver('**', '**', 'texto') }, h('b', 'N'), ' Negrita'),
        h('button.btn.mini', { type: 'button', onclick: () => { const u = prompt?.('Dirección del enlace (https://… o /#/ruta)'); if (u) envolver('[', `](${u})`, 'texto del enlace'); } }, 'Enlace'),
        h('button.btn.mini', { type: 'button', onclick: () => insertarLinea('[[Texto del botón|/#/ruta]]') }, 'Botón'),
        h('button.btn.mini', { type: 'button', onclick: () => insertarLinea('## Título') }, 'Título'),
        h('button.btn.mini', { type: 'button', onclick: () => insertarLinea('- Primer punto\n- Segundo punto') }, 'Lista'),
        vars),
      campo('Mensaje', c, 'Párrafos separados por una línea en blanco. El botón va solo en su línea: [[Texto|/#/ruta]].'),
      h('details.adm-ia', h('summary', ico('laboratorio'), 'Redactar con IA'),
        h('p.nota', 'OpenAI escribe un borrador a partir de tu instrucción y del texto actual. Revísalo siempre antes de enviarlo.'),
        campo('¿Qué quieres decir?', pedido),
        h('div.fila', accion('Escribir borrador', async () => {
          const d = await pedir(API('ia'), { instruccion: pedido.value, asunto: a.value, cuerpo: c.value });
          if (d.asunto) a.value = d.asunto; c.value = d.cuerpo; cambio();
        }, { salida, listo: 'Borrador listo. Revísalo y ajústalo.' }))),
      salida),
    h('div.adm-editor-der', h('p.sobre', 'Así se verá el correo'), asuntoPrevio, marco));
  previa();
  return { el, valor: () => ({ asunto: a.value, cuerpo: c.value }), poner: (x, y) => { a.value = x; c.value = y; cambio(); }, salida };
}

// ---------- Plantillas ----------
async function plantillas(caja) {
  cargando(caja);
  let d;
  try { d = await pedir(API('plantillas')); } catch (e) { fallo(caja, e); return; }
  let actual = d.plantillas[0]?.id || null;
  const lista = h('ul.adm-plantillas'), zona = h('div.adm-plantilla');
  const pintarLista = () => poner(lista, ...d.plantillas.map(p => h('li', h('button', { type: 'button', 'aria-current': String(p.id === actual), onclick: () => { actual = p.id; pintarLista(); abrir(); } },
    h('b', p.nombre), h('span.nota', p.cuando || 'Plantilla propia'),
    h('span.fila', h('span.chip', CANAL_TXT[p.canal]), !p.activa ? h('span.chip.mal', 'Desactivada') : null, p.editada && p.sistema ? h('span.chip', 'Editada') : null)))),
    h('li', h('button.adm-nueva', { type: 'button', onclick: () => { actual = null; pintarLista(); abrir(); } }, ico('mas'), 'Nueva plantilla')));
  const abrir = () => {
    const p = d.plantillas.find(x => x.id === actual) || { id: '', nombre: '', asunto: '', cuerpo: 'Hola, {{primer_nombre}}:\n\n', canal: 'ambos', activa: true, sistema: false };
    const nombre = entrada({ value: p.nombre, disabled: p.sistema }), canal = selector(CANAL, p.canal), activa = interruptor('Activa: se envía cuando corresponde', p.activa);
    const ed = editor({ asunto: p.asunto, cuerpo: p.cuerpo, variables: d.variables });
    const salida = ed.salida;
    const guardar = async () => {
      const r = await pedir(API('plantilla'), { id: p.id || undefined, nombre: nombre.value, ...ed.valor(), canal: canal.value, activa: activa.control.checked });
      d.plantillas = r.plantillas; actual = r.id; pintarLista();
    };
    poner(zona, 
      h('div.adm-linea', campo('Nombre', nombre), campo('Por dónde', canal)), activa.el,
      p.sistema ? h('p.nota', h('b', 'Se envía: '), p.cuando.toLowerCase(), '.') : null,
      ed.el,
      h('div.fila',
        accion('Guardar', guardar, { clase: 'primario', salida, listo: 'Plantilla guardada.' }),
        accion('Enviarme una prueba', async () => { const r = await pedir(API('prueba'), { id: p.id, ...ed.valor() }); return r; }, { salida, listo: r => `Enviada a ${r.para}.`, icono: 'correo' }),
        p.sistema && p.editada ? accion('Volver al texto original', async () => { if (!(await confirmar('¿Volver al texto original?', 'Se pierden tus cambios en esta plantilla.'))) return; d.plantillas = (await pedir(API('plantilla_restaurar'), { id: p.id })).plantillas; pintarLista(); abrir(); }, { salida }) : null,
        !p.sistema && p.id ? accion('Borrar', async () => { if (!(await confirmar('¿Borrar esta plantilla?', 'No se puede deshacer.', { si: 'Borrar', peligro: true }))) return; d.plantillas = (await pedir(API('plantilla_borrar'), { id: p.id })).plantillas; actual = d.plantillas[0]?.id; pintarLista(); abrir(); }, { salida, clase: 'peligro' }) : null));
  };
  poner(caja, 
    d.correoListo ? null : h('p.adm-aviso', 'El correo saliente no está configurado: los mensajes solo llegarán dentro de la app. ', h('a', { href: '#/admin/integraciones' }, 'Configurar el correo')),
    h('div.adm-plantillas-caja', lista, zona));
  pintarLista(); abrir();
}

// ---------- Enviar a un grupo ----------
async function enviar(caja) {
  cargando(caja);
  let d, clases = [];
  try { [d, clases] = await Promise.all([pedir(API('plantillas')), pedir('/api/profesor?r=clases').then(x => x.clases).catch(() => [])]); } catch (e) { fallo(caja, e); return; }
  const desde = selector([['', 'Empezar en blanco'], ...d.plantillas.map(p => [p.id, p.nombre])], '');
  const ed = editor({ asunto: '', cuerpo: 'Hola, {{primer_nombre}}:\n\n', variables: d.variables, masivo: true });
  desde.addEventListener('change', () => { const p = d.plantillas.find(x => x.id === desde.value); if (p) ed.poner(p.asunto, p.cuerpo); });
  const canal = selector(CANAL, 'ambos');
  const rol = selector([['', 'Todos'], ['estudiante', 'Estudiantes'], ['profesor', 'Profesores'], ['admin', 'Administración']], '');
  const aporte = selector([['', 'Con y sin aporte'], ['con', 'Con aporte vigente'], ['sin', 'Sin aporte vigente']], '');
  const activos = selector([['', 'Cualquier actividad'], ['7', 'Activos en los últimos 7 días'], ['30', 'Activos en los últimos 30 días'], ['90', 'Activos en los últimos 90 días']], '');
  const clase = selector([['', 'Todas las clases'], ...clases.map(c => [c.id, `${c.nombre} · ${c.profesor}`])], '');
  const cuenta = h('p.adm-cuenta', { role: 'status' }), salida = estado(), progreso = h('div.adm-progreso', { hidden: true }, h('i'));
  const seg = () => ({ rol: rol.value, aporte: aporte.value, activos: activos.value, clase: clase.value });
  let t = 0;
  const contar = async () => {
    try {
      const r = await pedir(API('masivo'), { simular: true, canal: canal.value, segmento: seg() });
      poner(cuenta, h('b', numero(Math.max(r.app, r.correos))), ' personas', canal.value !== 'app' ? ` · ${numero(r.correos)} correos` : '', canal.value !== 'app' && r.sinCorreo ? ` (${numero(r.sinCorreo)} pidieron no recibir correos masivos)` : '', canal.value !== 'correo' ? ` · ${numero(r.app)} avisos en la app` : '');
    } catch (e) { cuenta.textContent = e.message; }
  };
  [canal, rol, aporte, activos, clase].forEach(s => s.addEventListener('change', () => { clearTimeout(t); t = setTimeout(contar, 200); }));
  const mandar = async () => {
    const v = ed.valor();
    if (!v.asunto.trim() || !v.cuerpo.trim()) throw new Error('Escribe el asunto y el mensaje');
    if (!(await confirmar('¿Enviar este mensaje?', h('p', 'Va a: ', cuenta.textContent, '. Los correos no se pueden retirar después de enviados.'), { si: 'Enviar ahora' }))) return '';
    let r = await pedir(API('masivo'), { ...v, canal: canal.value, segmento: seg(), plantilla: desde.value || null });
    const total = r.correos;
    progreso.hidden = !total;
    while (r.quedan > 0) {
      progreso.firstChild.style.width = `${((total - r.quedan) / total) * 100}%`;
      decir(salida, `Enviando correos: ${numero(total - r.quedan)} de ${numero(total)}…`);
      r = { ...r, ...(await pedir(API('procesar'), { lote: r.lote })) };
    }
    progreso.firstChild.style.width = '100%';
    return `Listo: ${numero(r.app)} avisos en la app y ${numero(total)} correos. Sigue las entregas en Reportes.`;
  };
  poner(caja, 
    d.correoListo ? null : h('p.adm-aviso', 'El correo saliente no está configurado: por ahora solo puedes enviar avisos en la app.'),
    h('div.adm-envio',
      tarjeta('A quién', campo('Rol', rol), campo('Aporte', aporte), campo('Actividad', activos), clases.length ? campo('Clase', clase) : null, campo('Por dónde', canal), cuenta,
        h('p.nota', 'Los correos masivos llevan el enlace para darse de baja. Quien lo usa sigue recibiendo los mensajes de su cuenta, como la confirmación de un aporte.')),
      tarjeta('Qué', campo('Empezar desde una plantilla', desde), ed.el,
        h('div.fila', accion('Enviar', mandar, { clase: 'primario', salida, icono: 'correo', listo: r => r })), progreso, salida)));
  contar();
}

// ---------- Reportes ----------
async function reportes(caja) {
  cargando(caja);
  let lotes;
  try { ({ lotes } = await pedir(API('lotes'))); } catch (e) { fallo(caja, e); return; }
  const filtroEstado = selector([['', 'Todos los estados'], ...ESTADOS], ''), q = entrada({ type: 'search', placeholder: 'Buscar correo o asunto' });
  let lote = null, pag = 0, t = 0;
  const loteTxt = h('p.nota'), resumen = h('div.adm-estados'), lista = h('div'), pie = h('div.fila.adm-pag');
  const barra = est => {
    const tot = Object.values(est || {}).reduce((s, n) => s + n, 0) || 1;
    return h('span.adm-barra-estados', ESTADOS.filter(([k]) => est?.[k]).map(([k, t2]) => h('i.' + k, { style: `width:${(est[k] / tot) * 100}%`, title: `${t2}: ${est[k]}` })));
  };
  const cargar = async () => {
    const p = new URLSearchParams({ estado: filtroEstado.value, q: q.value, pag, ...(lote ? { lote } : {}) });
    let d;
    try { d = await pedir(`${API('envios')}&${p}`); } catch (e) { fallo(lista, e); return; }
    const tot = d.resumen.reduce((s, x) => s + x.n, 0), de = k => d.resumen.find(x => x.k === k)?.n || 0;
    const pct = k => (tot ? `${Math.round((de(k) / tot) * 1000) / 10} %` : '—');
    poner(resumen, 
      h('div.adm-cifra', h('span.adm-cifra-t', 'Correos (90 días)'), h('b', numero(tot))),
      h('div.adm-cifra', h('span.adm-cifra-t', 'Entregados'), h('b', pct('entregado')), h('span.adm-cifra-nota', numero(de('entregado')))),
      h('div.adm-cifra', h('span.adm-cifra-t', 'Rebotados'), h('b', pct('rebotado')), h('span.adm-cifra-nota', 'conviene menos de 2 %')),
      h('div.adm-cifra', h('span.adm-cifra-t', 'Marcados como spam'), h('b', pct('queja')), h('span.adm-cifra-nota', 'conviene menos de 0,1 %')),
      h('div.adm-cifra', h('span.adm-cifra-t', 'Fallidos o rechazados'), h('b', numero(de('fallido') + de('rechazado')))));
    poner(loteTxt, ...(lote ? ['Mostrando un envío masivo. ', h('button.btn.mini', { type: 'button', onclick: () => { lote = null; pag = 0; cargar(); } }, 'Ver todos los correos')] : []));
    poner(lista, tabla([
      { t: 'Para', v: e => e.destino }, { t: 'Asunto', v: e => e.asunto },
      { t: 'Estado', v: e => h('span', h('span.adm-env.' + e.estado, ESTADO_TXT[e.estado] || e.estado), e.detalle ? [h('br'), h('small.nota', e.detalle)] : null) },
      { t: 'Enviado', v: e => fechaHora(e.creado) }], d.envios, { vacio: 'No hay correos con ese filtro.' }));
    const paginas = Math.ceil(d.total / d.tam);
    poner(pie, h('span.nota', `${numero(d.total)} correos`), paginas > 1 ? [
      h('button.btn.mini', { type: 'button', disabled: pag === 0, onclick: () => { pag--; cargar(); } }, 'Anteriores'), h('span.nota', `Página ${pag + 1} de ${paginas}`),
      h('button.btn.mini', { type: 'button', disabled: pag + 1 >= paginas, onclick: () => { pag++; cargar(); } }, 'Siguientes')] : null);
  };
  filtroEstado.addEventListener('change', () => { pag = 0; cargar(); });
  q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { pag = 0; cargar(); }, 300); });
  poner(caja, 
    resumen,
    tarjeta('Envíos masivos', tabla([
      { t: 'Asunto', v: l => h('span', h('b', l.asunto), h('br'), h('small.nota', `${CANAL_TXT[l.canal]} · ${l.por || '—'}`)) },
      { t: 'Correos', v: l => numero(l.total), num: true },
      { t: 'Entregas', v: l => barra(l.estados) },
      { t: 'Fecha', v: l => fechaHora(l.creado) }],
      lotes.map(l => ({ ...l, __click: () => { lote = l.id; pag = 0; cargar(); lista.scrollIntoView({ behavior: 'smooth', block: 'start' }); } })), { vacio: 'Todavía no hay envíos masivos.' }),
      h('p.adm-leyenda', ESTADOS.slice(0, 7).map(([k, t2]) => h('span', h('i.' + k), t2)))),
    tarjeta('Cada correo', h('div.adm-filtros', filtroEstado, q), loteTxt, lista, pie));
  cargar();
}

export default async function seccion({ resto }) {
  const el = h('div.adm-seccion');
  const actual = ['plantillas', 'enviar', 'reportes'].includes((resto || '').slice(1)) ? resto.slice(1) : 'plantillas';
  const caja = h('div');
  el.append(cabecera('Mensajes', 'Plantillas con la marca del sitio para correo y para la campana de la app, envíos a grupos y el reporte de cada entrega.'),
    pestanas([['plantillas', 'Plantillas'], ['enviar', 'Enviar a un grupo'], ['reportes', 'Reportes de envío']], actual, k => { location.hash = `#/admin/mensajes/${k}`; }), caja);
  ({ plantillas, enviar, reportes })[actual](caja);
  return { el };
}
