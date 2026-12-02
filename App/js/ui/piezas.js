// Piezas de interfaz compartidas: creación de elementos, púas, diagrama de acorde.
import { ACORDES, ORDINAL, AIRE, nombreNota } from '../dsp/notas.js';
import { icono } from './iconos.js';

// h('div.clase', {onclick, title…}, hijos…)
export function h(sel, attrs, ...hijos) {
  const [tag, ...clases] = sel.split('.');
  const el = document.createElement(tag || 'div');
  if (clases.length) el.className = clases.join(' ');
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { hijos.unshift(attrs); attrs = null; }
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'class') el.className += ' ' + v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of hijos.flat(Infinity)) { if (c == null || c === false) continue; el.append(c instanceof Node ? c : document.createTextNode(String(c))); }
  return el;
}
export const vaciar = el => { while (el.firstChild) el.firstChild.remove(); return el; };

// Loader de la marca: la púa con la cuerda central pulsada, siempre con texto. Por CSS aparece solo si la espera
// pasa de 300 ms (o.ya: sin esa espera); con movimiento reducido se ve la púa quieta. o.grande: 120 px en vez de 56.
export function cargador(texto = 'Cargando…', o = {}) {
  const img = h('img', { src: 'img/loader/pulsada-240.webp', srcset: 'img/loader/pulsada-120.webp 120w, img/loader/pulsada-240.webp 240w',
    sizes: o.grande ? '120px' : '56px', alt: '', width: 120, height: 120, decoding: 'async' });
  return h(`div.cargador${o.grande ? '.grande' : ''}${o.ya ? '.ya' : ''}`, { role: 'status' },
    h('picture', h('source', { media: '(prefers-reduced-motion: reduce)', srcset: 'img/marca/marca.svg' }), img), h('span', texto));
}

const PUA = 'M12 2.2c4.6 0 8.3 1.7 8.3 5.3 0 4.6-4.4 10.7-7 13.6a1.7 1.7 0 0 1-2.6 0c-2.6-2.9-7-9-7-13.6 0-3.6 3.7-5.3 8.3-5.3Z';
export function puas(n, max = 3) {
  const caja = h('span.puas', { role: 'img', 'aria-label': `${n} de ${max} púas` });
  for (let i = 0; i < max; i++) caja.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" class="pua${i < n ? ' llena' : ''}" aria-hidden="true"><path d="${PUA}"/></svg>`);
  return caja;
}

// Diagrama de acorde vertical: 6.ª cuerda a la izquierda.
// k: clave de ACORDES o { es, t: [6.ª…1.ª, -1 = no suena], d: [dedos] }. Si el acorde va más arriba del traste 4,
// dibuja desde su traste más bajo y lo indica al lado. Dedo repetido en el mismo traste = cejilla.
// o.estados: { [cuerda 0–5]: 'actual' | 'ok' | 'otra' | 'apagada' }; o.compacto: sin números de cuerda
export function diagramaAcorde(k, o = {}) {
  const a = typeof k === 'string' ? ACORDES[k] : k, est = o.estados || {};
  const pisados = a.t.filter(t => t > 0), maxT = pisados.length ? Math.max(...pisados) : 0, minT = pisados.length ? Math.min(...pisados) : 1;
  const filas = Math.max(4, maxT > 4 ? maxT - minT + 1 : maxT), base = maxT > 4 ? minT : 1;
  const W = 220, x0 = 38, dx = 30, y0 = 58, dy = Math.min(42, 168 / filas), H = y0 + filas * dy + (o.compacto ? 14 : 34);
  const x = i => x0 + i * dx, dedo = ['', 'var(--d1)', 'var(--d2)', 'var(--d3)', 'var(--d4)'];
  let s = `<svg viewBox="0 0 ${W} ${H}" class="acorde" role="img" aria-label="Diagrama de ${a.es}">`;
  if (base === 1) s += `<rect x="${x0 - 2}" y="${y0 - 7}" width="${5 * dx + 4}" height="7" rx="2" class="cejuela"/>`;
  else { s += `<line x1="${x0}" y1="${y0}" x2="${x(5)}" y2="${y0}" class="traste"/><text x="${x0 - 14}" y="${y0 + dy / 2 + 5}" class="base">${base}</text>`; }
  for (let f = 1; f <= filas; f++) s += `<line x1="${x0}" y1="${y0 + f * dy}" x2="${x(5)}" y2="${y0 + f * dy}" class="traste"/>`;
  // Cejillas: el mismo dedo en el mismo traste en dos o más cuerdas
  const vistos = {};
  a.t.forEach((t, i) => { if (t > 0 && a.d?.[i]) { const c = `${a.d[i]}:${t}`; (vistos[c] ??= []).push(i); } });
  const enCeja = new Set();
  for (const [c, cuerdas] of Object.entries(vistos)) {
    if (cuerdas.length < 2) continue;
    const [d, t] = c.split(':').map(Number), i1 = Math.min(...cuerdas), i2 = Math.max(...cuerdas), cy = y0 + (t - base + 0.5) * dy;
    s += `<rect x="${x(i1) - 12}" y="${cy - 11}" width="${x(i2) - x(i1) + 24}" height="22" rx="11" fill="${dedo[d]}" class="ceja"/>`;
    cuerdas.forEach(i => enCeja.add(i));
  }
  for (let i = 0; i < 6; i++) {
    const cl = a.t[i] < 0 ? 'muda' : est[i] || '';
    s += `<line x1="${x(i)}" y1="${y0}" x2="${x(i)}" y2="${y0 + filas * dy}" class="cuerda ${cl}" stroke-width="${3.2 - i * 0.4}"/>`;
    if (a.t[i] < 0) s += `<text x="${x(i)}" y="${y0 - 18}" class="marca muda">✕</text>`;
    else if (a.t[i] === 0) s += `<circle cx="${x(i)}" cy="${y0 - 23}" r="7" class="aire ${cl}"/>`;
    else {
      const cy = y0 + (a.t[i] - base + 0.5) * dy, d = a.d?.[i] || 0;
      if (!enCeja.has(i)) s += `<circle cx="${x(i)}" cy="${cy}" r="12.5" fill="${dedo[d] || 'var(--tinta)'}" class="punto ${cl}"/>`;
      if (d) s += `<text x="${x(i)}" y="${cy + 5}" class="num">${d}</text>`;
    }
    if (!o.compacto) s += `<text x="${x(i)}" y="${H - 8}" class="ord ${cl}">${6 - i}</text>`;
  }
  return s + '</svg>';
}
export const nombreCuerda = i => `${ORDINAL[i]} cuerda`;
export const notaAlAire = i => nombreNota(AIRE[i]);

// Botón con icono de sonido
export function botonSonido(texto, alPulsar, clase = '') {
  return h('button.btn.suave' + (clase ? '.' + clase : ''), { type: 'button', onclick: alPulsar },
    h('span.ico-caja', { html: icono('sonido') }), texto);
}

// Tarjeta de resultado de un desafío
export function tarjetaResultado({ aprobado, n, titulo, lineas, acciones }) {
  return h('div.resultado' + (aprobado ? '.bien' : '.falta'), { role: 'status' },
    h('div.res-cab', aprobado ? puas(n) : null, h('h3', titulo)),
    h('ul.res-lineas', lineas.filter(Boolean).map(l => h('li', l))),
    h('div.fila', acciones));
}
