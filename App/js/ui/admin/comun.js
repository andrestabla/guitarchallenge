// Piezas compartidas del panel de administración.
import { h, vaciar, cargador } from '../piezas.js';
import { icono } from '../iconos.js';
import { pedir } from '../../api.js';

export { h, vaciar, pedir };
// Vacía un elemento y le pone hijos; ignora null, false y aplana listas (Element.append los escribiría como texto)
export const poner = (el, ...hijos) => { vaciar(el); for (const c of hijos.flat(Infinity)) if (c != null && c !== false) el.append(c); return el; };
export const ico = (n, o) => h('span.ico-caja', { html: icono(n, o) });
export const API = r => `/api/admin?r=${r}`;
export const numero = n => new Intl.NumberFormat('es-CO').format(Number(n) || 0);
export const dinero = n => new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 }).format(Number(n) || 0);
export const fecha = v => (v ? new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(v)) : '—');
export const fechaHora = v => (v ? new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(v)) : '—');
export function haceCuanto(v) {
  if (!v) return 'nunca';
  const s = (Date.now() - new Date(v)) / 1000;
  if (s < 3600) return `hace ${Math.max(1, Math.round(s / 60))} min`;
  if (s < 86400) return `hace ${Math.round(s / 3600)} h`;
  if (s < 86400 * 45) return `hace ${Math.round(s / 86400)} d`;
  return fecha(v);
}

export function cabecera(titulo, bajada, ...acciones) {
  return h('header.adm-cab', h('div', h('h1', titulo), bajada ? h('p.bajada', bajada) : null), acciones.length ? h('div.fila', acciones) : null);
}
export const tarjeta = (titulo, ...hijos) => h('section.adm-tarjeta.panel', titulo ? h('h2', titulo) : null, ...hijos);

// Casos de soporte por atender: un solo contador, que el menú del panel muestra y la sección de soporte actualiza
const nCasos = h('span.adm-nav-n', { hidden: true });
export const pendientes = { el: nCasos, poner(c) { nCasos.hidden = !c; nCasos.textContent = c > 99 ? '99+' : String(c || ''); nCasos.setAttribute('aria-label', `${c} por atender`); } };

let n = 0;
// Campo con etiqueta: campo('Nombre', control, 'ayuda')
export function campo(etiqueta, control, ayuda) {
  const id = control.id || (control.id = `adm-c${++n}`);
  return h('div.adm-campo', h('label', { for: id }, etiqueta), control, ayuda ? h('p.adm-ayuda', ayuda) : null);
}
export const entrada = (attrs = {}) => h('input.campo', { type: 'text', ...attrs });
export const area = (attrs = {}) => h('textarea.campo.adm-area', attrs);
export function selector(opciones, valor, attrs = {}) {
  const s = h('select.campo', attrs, opciones.map(([v, t]) => h('option', { value: v }, t)));
  s.value = valor ?? '';
  return s;
}
export function interruptor(etiqueta, marcado, attrs = {}) {
  const c = h('input', { type: 'checkbox', ...attrs });
  c.checked = !!marcado;
  return { el: h('label.adm-switch', c, h('span.adm-switch-pista', { 'aria-hidden': 'true' }), h('span', etiqueta)), control: c };
}
export const estado = () => h('p.adm-estado', { role: 'status' });
export function decir(el, texto, tipo = '') { el.textContent = texto || ''; el.className = 'adm-estado' + (tipo ? ' ' + tipo : ''); }

// Botón que ejecuta una acción asíncrona: se desactiva mientras tanto y muestra el error en «salida»
export function accion(texto, fn, { clase = '', salida, icono: ic, listo } = {}) {
  const b = h('button.btn' + (clase ? '.' + clase.split(' ').join('.') : ''), { type: 'button' }, ic ? ico(ic) : null, texto);
  b.addEventListener('click', async () => {
    if (b.disabled) return;
    b.disabled = true; if (salida) decir(salida, 'Un momento…');
    try { const r = await fn(); if (salida) decir(salida, typeof listo === 'function' ? listo(r) : (listo ?? ''), listo ? 'bien' : ''); }
    catch (e) { if (salida) decir(salida, e.message || 'Algo salió mal', 'mal'); else alert?.(e.message); }
    finally { b.disabled = false; }
  });
  return b;
}

export function tabla(columnas, filas, { vacio = 'No hay datos todavía.', clase = '' } = {}) {
  if (!filas.length) return h('p.nota.adm-vacio', vacio);
  return h('div.adm-tabla-caja', h('table.adm-tabla' + (clase ? '.' + clase : ''),
    h('thead', h('tr', columnas.map(c => h('th', { class: c.num ? 'num' : '' }, c.t)))),
    h('tbody', filas.map(f => {
      const tr = h('tr', columnas.map(c => h('td', { class: c.num ? 'num' : '', 'data-l': c.t }, c.v(f))));
      if (f.__click) { tr.classList.add('clic'); tr.tabIndex = 0; tr.addEventListener('click', f.__click); tr.addEventListener('keydown', e => { if (e.key === 'Enter') f.__click(); }); }
      return tr;
    }))));
}

// Confirmación dentro del diálogo de la app. Devuelve una promesa con true/false.
export function confirmar(titulo, texto, { si = 'Confirmar', peligro = false } = {}) {
  const dlg = document.getElementById('dialogo');
  return new Promise(ok => {
    const cerrar = v => { dlg.close(); ok(v); };
    poner(dlg, h('form', { method: 'dialog', onsubmit: e => e.preventDefault() },
      h('h2', titulo), typeof texto === 'string' ? h('p', texto) : texto,
      h('div.fila.fin', h('button.btn', { type: 'button', onclick: () => cerrar(false) }, 'Cancelar'),
        h('button.btn' + (peligro ? '.peligro' : '.primario'), { type: 'button', onclick: () => cerrar(true) }, si))));
    dlg.addEventListener('cancel', () => ok(false), { once: true });
    dlg.showModal();
  });
}

// Pestañas sencillas: pestanas([['plantillas','Plantillas'], …], actual, alElegir)
export function pestanas(lista, actual, alElegir) {
  return h('div.adm-pestanas', { role: 'tablist' }, lista.map(([k, t]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(k === actual), onclick: () => alElegir(k) }, t)));
}

export function cargando(el, texto = 'Cargando…') { poner(el, cargador(texto)); }
export { cargador };
export function fallo(el, e) { poner(el, h('div.adm-error', h('b', 'No se pudo cargar esta sección.'), h('p', e.message || String(e)))); }

// Formato sencillo de los mensajes y documentos → HTML (mismo criterio que el servidor), para vistas previas
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const segura = u => (/^(https?:\/\/|mailto:|\/|#)/i.test(u.trim()) ? u.trim() : null);
export function formato(texto) {
  const linea = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, x, u) => { const s = segura(u.replace(/&amp;/g, '&')); return s ? `<a href="${esc(s)}">${x}</a>` : x; }).replace(/\n/g, '<br>');
  return String(texto || '').replace(/\r/g, '').split(/\n{2,}/).map(b => b.trim()).filter(Boolean).map(b => {
    let m;
    if ((m = /^\[\[([^|\]]+)\|([^\]]+)\]\]$/.exec(b))) return `<p><a class="btn primario" href="${esc(segura(m[2]) || '#')}">${esc(m[1])}</a></p>`;
    if ((m = /^#{1,3}\s+(.+)$/.exec(b)) && !b.includes('\n')) return `<h2>${linea(m[1])}</h2>`;
    const ls = b.split('\n');
    if (ls.every(l => /^[-*•]\s+/.test(l))) return `<ul>${ls.map(l => `<li>${linea(l.replace(/^[-*•]\s+/, ''))}</li>`).join('')}</ul>`;
    return `<p>${linea(b)}</p>`;
  }).join('');
}
