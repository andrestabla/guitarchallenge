// Figuras de las lecciones: acordes, tablatura, diapasón, ritmo, escala e ilustraciones de la guitarra.
// Todas devuelven un elemento; los SVG usan las variables de color del tema.
import { h, diagramaAcorde } from './piezas.js';
import { ACORDES, leerNotas, midiDe, nombreNota, clasesDeEscala, ESCALAS } from '../dsp/notas.js';
import { repartirTab } from './tab-lineas.js';

const svg = (vb, cuerpo, clase = '', etiqueta = '') => h('div.svgfig' + (clase ? '.' + clase : ''), { html: `<svg viewBox="${vb}" role="img"${etiqueta ? ` aria-label="${etiqueta}"` : ''}>${cuerpo}</svg>` });

export function figura(f) {
  if (f.acorde) return h('div.fig-acordes', fichaAcorde(f.acorde));
  if (f.acordes) return h('div.fig-acordes', f.acordes.map(fichaAcorde));
  if (f.tab) return tablatura(f.tab);
  if (f.diapason) return diapason(f.diapason, f.etiquetas);
  if (f.ritmo) return ritmo(f.ritmo, f.compas);
  if (f.escala) return escala(f.escala);
  if (f.guitarra) return ilustracion(f.guitarra);
  return h('p.nota', 'Figura no disponible.');
}
export function fichaAcorde(k) {
  const a = ACORDES[k];
  return h('div.ficha-acorde', h('div', { html: diagramaAcorde(k) }), h('b', k.replace('_c', '')), h('span', a?.es ?? k));
}

// Tablatura: cuerda 1 arriba. Las notas se separan según su duración y los compases que no caben bajan a otra línea.
// Se vuelve a repartir cuando cambia el ancho. Cada línea es un `div.tab-linea-c`, y las notas llevan data-i con su índice.
const TAB = { escala: 1.27, x0: 34, y0: 16, dy: 16, alto: 110 };   // escala: píxeles por unidad del dibujo
function lineaDeTab(ns, l, anchoU, k, total) {
  const { x0, y0, dy, alto } = TAB, izq = x0 + 10, fin = izq + l.ancho - l.paso / 2;
  let s = '';
  for (let c = 1; c <= 6; c++) s += `<line x1="${x0 - 6}" y1="${y0 + (c - 1) * dy}" x2="${fin}" y2="${y0 + (c - 1) * dy}" class="tab-linea"/>`;
  s += `<text x="10" y="${y0 + 2.5 * dy + 6}" class="tab-clave">TAB</text>`;
  l.barras.forEach(b => { const x = izq + b - l.paso / 2; s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 5 * dy}" class="tab-barra"/>`; });
  l.xs.forEach((dx, j) => {
    const i = l.desde + j, n = ns[i], x = izq + dx;
    if (n.silencio) { s += `<text x="${x}" y="${y0 + 2.5 * dy + 5}" class="tab-silencio">𝄽</text>`; return; }
    (n.juntas || [n]).forEach(p => {
      const y = y0 + (p.cuerda - 1) * dy;
      s += `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="4" class="tab-fondo" data-i="${i}"/><text x="${x}" y="${y + 5}" class="tab-num" data-i="${i}">${p.traste}</text>`;
    });
  });
  const el = svg(`0 0 ${anchoU} ${alto}`, s, 'tab', total > 1 ? `Tablatura, línea ${k + 1} de ${total}` : 'Tablatura');
  el.classList.add('tab-linea-c');
  return el;
}
export function tablatura(txt, o = {}) {
  const ns = leerNotas(txt), caja = h('div.tab-lineas');
  let ultimo = 0;
  const pintar = px => {
    ultimo = px;
    const estados = new Map([...caja.querySelectorAll('.tab-num[data-i]')].map(x => [x.dataset.i, [...x.classList].filter(c => c !== 'tab-num')]));
    const anchoU = px / TAB.escala, lineas = repartirTab(ns, { ancho: Math.max(60, anchoU - TAB.x0 - 12), paso: o.paso ?? 26, compas: o.compas ?? 4 });
    caja.replaceChildren(...lineas.map((l, k) => lineaDeTab(ns, l, anchoU, k, lineas.length)));
    estados.forEach((cs, i) => { if (cs.length) caja.querySelectorAll(`[data-i="${i}"]`).forEach(x => x.classList.add(...cs)); });
  };
  pintar(640);                                              // todavía no está en la página: al entrar se mide y se reparte
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w > 0 && w !== ultimo) requestAnimationFrame(() => pintar(w)); }).observe(caja);
  return caja;
}

// Mástil horizontal con puntos en las posiciones pedidas
function mastil(desde, hasta, puntos, o = {}) {
  const tr = hasta - desde + 1, x0 = desde === 0 ? 44 : 30, dx = Math.min(70, Math.max(44, 640 / tr)), y0 = 22, dy = 24, W = x0 + tr * dx + 16, H = y0 + 5 * dy + 40;
  let s = `<rect x="${x0}" y="${y0 - 6}" width="${tr * dx}" height="${5 * dy + 12}" rx="4" class="mastil-madera"/>`;
  if (desde === 0) s += `<rect x="${x0 - 6}" y="${y0 - 8}" width="7" height="${5 * dy + 16}" rx="2" class="mastil-cejuela"/>`;
  for (let f = 0; f <= tr; f++) s += `<line x1="${x0 + f * dx}" y1="${y0 - 6}" x2="${x0 + f * dx}" y2="${y0 + 5 * dy + 6}" class="mastil-traste"/>`;
  for (let f = 1; f <= tr; f++) {
    const n = desde + f - (desde === 0 ? 1 : 0), cx = x0 + (f - 0.5) * dx;
    if ([3, 5, 7, 9, 15].includes(n)) s += `<circle cx="${cx}" cy="${y0 + 2.5 * dy}" r="5" class="mastil-incrus"/>`;
    if (n === 12) s += `<circle cx="${cx}" cy="${y0 + 1.5 * dy}" r="5" class="mastil-incrus"/><circle cx="${cx}" cy="${y0 + 3.5 * dy}" r="5" class="mastil-incrus"/>`;
    s += `<text x="${cx}" y="${H - 8}" class="mastil-numero">${n}</text>`;
  }
  for (let c = 1; c <= 6; c++) s += `<line x1="${x0 - (desde === 0 ? 30 : 0)}" y1="${y0 + (c - 1) * dy}" x2="${W - 10}" y2="${y0 + (c - 1) * dy}" class="mastil-cuerda" stroke-width="${0.9 + (c - 1) * 0.35}"/>`;
  for (const p of puntos) {
    const f = p.traste === 0 ? null : p.traste - desde + (desde === 0 ? 0 : 1), y = y0 + (p.cuerda - 1) * dy;
    const cx = p.traste === 0 ? x0 - 20 : x0 + (f - 0.5) * dx;
    s += `<circle cx="${cx}" cy="${y}" r="10.5" class="mastil-punto ${p.clase || ''}"/>`;
    if (p.texto) s += `<text x="${cx}" y="${y + 4.5}" class="mastil-texto ${p.clase || ''}">${p.texto}</text>`;
  }
  return { s, W, H };
}
export function diapason(posiciones, etiquetas) {
  const ps = posiciones.map(t => { const [c, f] = t.split('-').map(Number); return { cuerda: c, traste: f }; });
  const max = Math.max(4, ...ps.map(p => p.traste)), min = Math.min(...ps.map(p => p.traste));
  const desde = max <= 5 || min <= 1 ? 0 : min - 1, hasta = Math.max(desde + 4, max);
  const { s, W, H } = mastil(desde, hasta, ps.map(p => ({ ...p, texto: etiquetas ? nombreNota(midiDe(p.cuerda, p.traste)) : '' })));
  return h('div.desliza', svg(`0 0 ${W} ${H}`, s, 'mastil', 'Diapasón'));
}
export function escala({ tonica, tipo, desde = 0, hasta = 12 }) {
  const clases = clasesDeEscala(tonica, tipo), raiz = clases[0], ps = [];
  for (let c = 1; c <= 6; c++) for (let f = desde; f <= hasta; f++) {
    const pc = midiDe(c, f) % 12;
    if (clases.includes(pc)) ps.push({ cuerda: c, traste: f, clase: pc === raiz ? 'raiz' : '', texto: nombreNota(midiDe(c, f)) });
  }
  const d = desde === 0 ? 0 : desde, { s, W, H } = mastil(d, Math.max(d + 3, hasta), ps);
  return h('figure.fig-escala', h('div.desliza', svg(`0 0 ${W} ${H}`, s, 'mastil', `Escala ${ESCALAS[tipo]?.es}`)),
    h('p.nota', h('span.punto-raiz'), ` Tónica (${nombreNota(raiz)}). Escala ${ESCALAS[tipo]?.es ?? tipo}.`));
}

// Patrón de rasgueo con flechas y la cuenta
export const CUENTA = { 4: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'], 3: ['1', 'y', '2', 'y', '3', 'y'], 6: ['1', '2', '3', '4', '5', '6'] };
// Casillas que se dibujan: [{ s, letra, cuenta }]. Con 16 letras (semicorcheas) se ven las corcheas y, entre ellas, solo las
// semicorcheas que suenan, con su cuenta: «1 e y a»
export function casillas(patron, compas = 4) {
  if (patron.length !== 16) return [...patron].map((letra, s) => ({ s, letra, cuenta: (CUENTA[compas] || CUENTA[4])[s] ?? '' }));
  return [...patron].map((letra, s) => ({ s, letra, cuenta: s % 2 ? (s % 4 === 1 ? 'e' : 'a') : CUENTA[4][s / 2] })).filter(x => x.s % 2 === 0 || x.letra !== '_');
}
export function ritmo(patron, compas) {
  compas = compas ?? (patron.length >= 8 ? 4 : 3);
  return h('div.fig-ritmo', { role: 'img', 'aria-label': `Patrón ${patron}` }, casillas(patron, compas).map(({ letra: l, cuenta }) => h('div.golpe-r.' + (CLASE_GOLPE[l] || 'nada'),
    h('i', { html: ICONO_GOLPE[l] || '' }), h('span', cuenta))));
}
export const CLASE_GOLPE = { D: 'abajo', U: 'arriba', A: 'arriba', P: 'resto', X: 'apagado', B: 'bajo', R: 'resto', L: 'bajo', Q: 'bajo', 1: 'resto', 2: 'resto', 3: 'resto', 4: 'bajo', 5: 'bajo', 6: 'bajo', _: 'nada' };
const flecha = abajo => `<svg viewBox="0 0 24 40" aria-hidden="true"><path d="${abajo ? 'M12 3v28M4 24l8 10 8-10' : 'M12 37V9M4 16l8-10 8 10'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ICONO_GOLPE = { D: flecha(true), U: flecha(false), A: '<svg viewBox="0 0 24 40" aria-hidden="true"><path d="M12 24V5M5 12l7-8 7 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="33" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>', X: '<svg viewBox="0 0 24 40" aria-hidden="true"><path d="M5 12l14 16M19 12L5 28" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>', B: '<b>B</b>', R: '<b>R</b>', P: '<b>3·2</b>', L: '<b>○</b>', Q: '<b>B2</b>', ...Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => [n, `<b>${n}</b>`])), _: '' };

// Fotografías de banco (Magnific, licencias en el registro de medios). Sin rostros.
const FOTOS = {
  postura: { alto: 794, alt: 'Persona sentada con la guitarra apoyada en la pierna derecha', puntos: ['La guitarra descansa en la pierna derecha', 'Espalda recta, hombros sueltos', 'El mástil apunta un poco hacia arriba', 'Los dos pies firmes en el piso'] },
  'mano-izquierda': { alto: 798, alt: 'Mano izquierda pisando un acorde en el diapasón', puntos: ['Pisa con la punta del dedo, justo detrás del traste', 'Dedos: 1 índice, 2 medio, 3 anular, 4 meñique', 'El pulgar se apoya detrás del mástil'] },
  'mano-derecha': { alto: 822, alt: 'Mano derecha tocando las cuerdas junto a la boca de la guitarra', puntos: ['p pulgar: cuerdas 6, 5 y 4', 'i índice, m medio, a anular: cuerdas delgadas', 'La muñeca quieta; se mueven los dedos'] },
  pua: { alto: 800, alt: 'Mano derecha sosteniendo una púa amarilla sobre las cuerdas', puntos: ['La púa entre la yema del pulgar y el costado del índice', 'Asoma solo la punta, unos 3 mm', 'Firme pero sin apretar'] },
  cejilla: { alto: 800, alt: 'Dedo índice haciendo cejilla sobre las seis cuerdas', puntos: ['El índice estirado pisa las seis cuerdas', 'Pegado al traste, apoyando el costado del dedo', 'El pulgar empuja desde atrás'] },
  capo: { alto: 800, alt: 'Mano colocando un capo en el primer traste', puntos: ['El capo va justo detrás del traste, recto', 'Cada traste sube el tono medio tono', 'Las formas de los acordes no cambian'] }
};

// Ilustraciones de la guitarra (sin rostros)
export function ilustracion(tipo) {
  const ft = FOTOS[tipo];
  if (ft) return h('figure.foto-ilus', h('img', { src: `img/lecciones/${tipo}.webp`, alt: ft.alt, loading: 'lazy', width: 1200, height: ft.alto }),
    h('ul', ft.puntos.map(t => h('li', t))));
  const f = ILUS[tipo];
  return f ? svg(f.vb, f.s, 'ilus', f.alt) : h('p.nota', 'Ilustración no disponible.');
}
const cuerdasH = (x1, x2, y0, dy) => Array.from({ length: 6 }, (_, i) => `<line x1="${x1}" y1="${y0 + i * dy}" x2="${x2}" y2="${y0 + i * dy}" class="il-cuerda" stroke-width="${0.9 + (5 - i) * 0.3}"/>`).join('');
const etiqueta = (x, y, tx, ty, t, ancla = 'start') => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" class="il-guia"/><circle cx="${x}" cy="${y}" r="3.5" class="il-punto"/><text x="${tx + (ancla === 'end' ? -6 : ancla === 'middle' ? 0 : 6)}" y="${ty + 5}" text-anchor="${ancla}" class="il-texto">${t}</text>`;
const ILUS = {
  partes: { vb: '0 0 760 300', alt: 'Partes de la guitarra', s: `
    <path d="M520 150c0-64 34-104 96-104 40 0 60 22 76 44 12 18 30 20 44 20v80c-14 0-32 2-44 20-16 22-36 44-76 44-62 0-96-40-96-104Z" class="il-cuerpo" transform="translate(-60 0)"/>
    <rect x="130" y="128" width="340" height="44" rx="6" class="il-mastil"/>
    ${[160, 200, 236, 270, 302, 332, 360, 386, 410].map(x => `<line x1="${x}" y1="128" x2="${x}" y2="172" class="il-traste"/>`).join('')}
    <circle cx="265" cy="150" r="5" class="il-incrus"/><circle cx="332" cy="150" r="5" class="il-incrus"/><circle cx="386" cy="150" r="5" class="il-incrus"/>
    <path d="M40 120h86l8 8v44l-8 8H40c-10 0-16-8-16-18v-24c0-10 6-18 16-18Z" class="il-pala"/>
    ${[48, 76, 104].map(x => `<circle cx="${x}" cy="112" r="9" class="il-clavija"/><circle cx="${x}" cy="188" r="9" class="il-clavija"/>`).join('')}
    <rect x="128" y="124" width="7" height="52" rx="2" class="il-cejuela"/>
    <circle cx="560" cy="150" r="38" class="il-boca"/><rect x="636" y="130" width="18" height="40" rx="4" class="il-puente"/>
    ${cuerdasH(130, 650, 132, 7.2)}
    ${etiqueta(60, 112, 40, 40, 'Clavijas', 'start')}
    ${etiqueta(80, 150, 110, 250, 'Pala', 'middle')}
    ${etiqueta(131, 128, 150, 70, 'Cejuela')}
    ${etiqueta(300, 172, 300, 250, 'Trastes', 'middle')}
    ${etiqueta(400, 140, 410, 70, 'Mástil y diapasón')}
    ${etiqueta(560, 188, 560, 270, 'Boca', 'middle')}
    ${etiqueta(645, 130, 650, 40, 'Puente')}
    ${etiqueta(610, 218, 700, 270, 'Caja', 'end')}` }
};
