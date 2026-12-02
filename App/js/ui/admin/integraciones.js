// Integraciones: correo (SES), OpenAI, S3, YouTube y pasarelas de pago. Los secretos se guardan cifrados y nunca vuelven completos.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, campo, entrada, selector, estado, decir, accion, fechaHora, cargando, cargador, fallo, ico, haceCuanto } from './comun.js';
import { NIVELES } from '../../contenido/indice.js';

const PLANES = [['mes', 'Mensual'], ['trimestre', 'Tres meses'], ['semestre', 'Seis meses'], ['anual', 'Un año']];
const ORIGEN = { panel: 'Guardado en el panel', entorno: 'Variable de entorno de Vercel', defecto: 'Valor por omisión' };
const mapa = v => Object.fromEntries(String(v || '').split(',').map(p => p.split('=').map(x => x.trim())).filter(p => p[0] && p[1]));
const copiar = async (t, b) => { try { await navigator.clipboard.writeText(t); const o = b.textContent; b.textContent = 'Copiado'; setTimeout(() => { b.textContent = o; }, 1400); } catch {} };

function tarjetaIntegracion(i, extra, alGuardar) {
  const salida = estado(), controles = {};
  const filas = i.campos.map(c => {
    let control, leer;
    if (c.tipo === 'planes') {
      const m = mapa(c.valor), xs = PLANES.map(([k, t]) => [k, entrada({ value: m[k] || '', placeholder: t, 'aria-label': `${c.t}: ${t}` })]);
      control = h('div.adm-por-plan', xs.map(([k, x]) => h('label', h('span.nota', PLANES.find(p => p[0] === k)[1]), x)));
      leer = () => xs.map(([k, x]) => (x.value.trim() ? `${k}=${x.value.trim()}` : '')).filter(Boolean).join(',');
    } else if (c.tipo === 'opciones') {
      control = selector(c.opciones, c.valor); leer = () => control.value;
    } else if (c.secreto) {
      control = entrada({ type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: c.valor ? `${c.valor} · escribe para cambiarlo` : 'Pega aquí el valor' });
      leer = () => control.value;
    } else {
      control = entrada({ value: c.valor, placeholder: c.def || '', spellcheck: 'false' }); leer = () => control.value;
    }
    controles[c.k] = leer;
    const origen = c.origen ? h('span.adm-origen.' + c.origen, ORIGEN[c.origen]) : (c.req ? h('span.adm-origen.falta', 'Falta') : null);
    const borrar = c.origen === 'panel' ? h('button.btn.mini', { type: 'button', title: 'Quitar el valor guardado en el panel', onclick: async () => {
      try { decir(salida, 'Un momento…'); const r = await pedir(API('integracion'), { id: i.id, campos: { [c.k]: null } }); alGuardar(r.integraciones); } catch (e) { decir(salida, e.message, 'mal'); }
    } }, 'Quitar') : null;
    return h('div.adm-campo-int', campo(h('span', c.t, c.req ? h('span.nota', ' · obligatorio') : null), control, c.ayuda), h('div.fila.adm-origen-fila', origen, borrar));
  });
  const guardar = async () => {
    const campos = {};
    for (const c of i.campos) { const v = controles[c.k](); if (c.secreto && !v) continue; campos[c.k] = v; }
    const r = await pedir(API('integracion'), { id: i.id, campos });
    alGuardar(r.integraciones);
  };
  const probar = async () => { const r = await pedir(API('probar'), { id: i.id }); alGuardar(r.integraciones); };
  const resultado = i.probado ? h('p.adm-prueba' + (i.ok ? '.bien' : '.mal'), ico(i.ok ? 'check' : 'cerrar'), h('span', i.resultado, h('small.nota', ` · ${haceCuanto(i.probado)}`))) : null;
  return h('section.adm-tarjeta.panel.adm-int', { id: `int-${i.id}` },
    h('header.adm-int-cab', h('div', h('h2', i.nombre), h('p.nota', i.proveedor)),
      h('span.chip' + (i.activa ? (i.ok === false ? '.mal' : '.bien') : ''), i.activa ? (i.ok === false ? 'Con errores' : i.ok ? 'Funcionando' : 'Configurada') : 'Sin configurar')),
    resultado, ...filas, extra || null,
    h('div.fila', accion('Guardar', guardar, { clase: 'primario', salida, listo: 'Guardado.' }),
      accion('Probar conexión', probar, { salida, icono: 'enchufe', listo: '' })), salida);
}

// Asignación de videos de YouTube a las lecciones
async function videos(caja) {
  const salida = estado();
  let lista, asignados;
  try { [lista, asignados] = await Promise.all([pedir(API('youtube')), pedir(API('ajustes')).then(d => d.videos || {})]); }
  catch (e) { poner(caja, h('p.nota', `No se pudieron traer los videos del canal: ${e.message}`)); return; }
  const lecciones = NIVELES.flatMap(n => n.lecciones.map(l => [l.id, `${l.id} · ${l.titulo}`]));
  const opciones = [['', 'Sin video propio (se usa el de la lección)'], ...lista.videos.map(v => [v.id, v.titulo])];
  const sels = {};
  const filas = lecciones.map(([id, t]) => {
    const s = selector(opciones, asignados[id] || '', { 'aria-label': `Video de la lección ${t}` });
    if (asignados[id] && !lista.videos.some(v => v.id === asignados[id])) s.append(h('option', { value: asignados[id] }, `Otro video (${asignados[id]})`)), (s.value = asignados[id]);
    sels[id] = s;
    return h('tr', h('td', t), h('td', s));
  });
  const filtro = entrada({ type: 'search', placeholder: 'Filtrar lecciones' });
  filtro.addEventListener('input', () => { const q = filtro.value.toLowerCase(); filas.forEach(f => { f.hidden = q && !f.textContent.toLowerCase().includes(q); }); });
  poner(caja, 
    h('p.nota', `Canal «${lista.canal}» · ${lista.videos.length} videos recientes. Cada lección puede mostrar un video del canal en lugar del video de referencia.`),
    filtro,
    h('div.adm-tabla-caja.adm-alto', h('table.adm-tabla', h('thead', h('tr', h('th', 'Lección'), h('th', 'Video'))), h('tbody', filas))),
    h('div.fila', accion('Guardar videos', async () => {
      const valor = Object.fromEntries(Object.entries(sels).filter(([, s]) => s.value).map(([k, s]) => [k, s.value]));
      await pedir(API('ajustes'), { clave: 'videos', valor });
      return Object.keys(valor).length;
    }, { clase: 'primario', salida, listo: n => `Guardado: ${n} lecciones con video propio.` })), salida);
}

export default async function seccion() {
  const el = h('div.adm-seccion'), caja = h('div');
  el.append(cabecera('Integraciones', 'Las cuentas externas que usa el sitio. Lo que guardes aquí tiene prioridad sobre las variables de entorno de Vercel.'), caja);
  cargando(caja);
  let d;
  try { d = await pedir(API('integraciones')); } catch (e) { fallo(caja, e); return { el }; }
  const pintar = ints => {
    d.integraciones = ints;
    const grupos = {};
    for (const i of Object.values(ints)) (grupos[i.grupo] ??= []).push(i);
    const abiertos = new Set([...caja.querySelectorAll('details[open]')].map(x => x.dataset.id));
    poner(caja, 
      d.cifrado ? null : h('p.adm-aviso', 'Falta la clave de cifrado (CLAVE_CIFRADO) en el servidor: no se pueden guardar secretos desde el panel.'),
      h('nav.adm-indice', Object.values(ints).map(i => h('a', { href: `#int-${i.id}`, onclick: e => { e.preventDefault(); caja.querySelector(`#int-${i.id}`)?.scrollIntoView({ behavior: 'smooth' }); } },
        h('span.adm-punto' + (i.activa ? (i.ok === false ? '.mal' : '.bien') : ''), { 'aria-hidden': 'true' }), i.nombre))),
      ...Object.entries(grupos).map(([g, xs]) => h('div.adm-grupo', h('h2.adm-grupo-t', g), h('div.adm-rejilla-int', xs.map(i => {
        let extra = null;
        if (d.avisos[i.id]) {
          const b = h('button.btn.mini', { type: 'button' }, ico('copiar'), 'Copiar');
          b.onclick = () => copiar(d.avisos[i.id], b);
          extra = h('div.adm-webhook', h('p.sobre', 'Dirección de avisos (webhook)'), h('div.fila', h('code', d.avisos[i.id]), b),
            h('p.adm-ayuda', 'Pégala en la configuración de avisos de la pasarela para que los aportes se confirmen solos.'));
        }
        if (i.id === 'youtube' && i.activa) {
          const zona = h('div');
          const det = h('details.adm-videos', { 'data-id': 'videos', open: abiertos.has('videos') }, h('summary', 'Asignar videos del canal a las lecciones'), zona);
          det.addEventListener('toggle', () => { if (det.open && !zona.childElementCount) { zona.append(cargador('Cargando videos…')); videos(zona); } });
          if (det.open) videos(zona);
          extra = det;
        }
        if (i.id === 'correo') extra = h('p.nota', 'Dominio guitarchallenge.org verificado en SES con DKIM y MAIL FROM propio. Las entregas, rebotes y quejas llegan a los reportes de Mensajes.');
        return tarjetaIntegracion(i, extra, pintar);
      })))));
  };
  pintar(d.integraciones);
  return { el };
}
