// Figuras de las lecciones: acordes, tablatura, diapasón, ritmo, escala e ilustraciones de la guitarra.
// Todas devuelven un elemento; los SVG usan las variables de color del tema.
import { h, diagramaAcorde } from './piezas.js';
import { ACORDES, leerNotas, midiDe, nombreNota, clasesDeEscala, ESCALAS } from '../dsp/notas.js';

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

// Tablatura: cuerda 1 arriba. Las notas se separan según su duración.
export function tablatura(txt, o = {}) {
  const ns = leerNotas(txt), paso = o.paso ?? 26, x0 = 34, y0 = 16, dy = 16;
  const ancho = Math.max(240, x0 + 14 + ns.reduce((s, n) => s + Math.max(1, n.pulsos * 1.6) * paso, 0));
  let s = '', x = x0 + 10;
  for (let c = 1; c <= 6; c++) s += `<line x1="${x0 - 6}" y1="${y0 + (c - 1) * dy}" x2="${ancho - 4}" y2="${y0 + (c - 1) * dy}" class="tab-linea"/>`;
  s += `<text x="10" y="${y0 + 2.5 * dy + 6}" class="tab-clave">TAB</text>`;
  const pulsosPorCompas = o.compas ?? 4; let acum = 0;
  ns.forEach((n, i) => {
    if (!n.silencio) (n.juntas || [n]).forEach(p => {
      const y = y0 + (p.cuerda - 1) * dy;
      s += `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="4" class="tab-fondo" data-i="${i}"/><text x="${x}" y="${y + 5}" class="tab-num" data-i="${i}">${p.traste}</text>`;
    });
    else s += `<text x="${x}" y="${y0 + 2.5 * dy + 5}" class="tab-silencio">𝄽</text>`;
    acum += n.pulsos; x += Math.max(1, n.pulsos * 1.6) * paso;
    if (Math.abs(acum % pulsosPorCompas) < 1e-6 && i < ns.length - 1) s += `<line x1="${x - paso / 2}" y1="${y0}" x2="${x - paso / 2}" y2="${y0 + 5 * dy}" class="tab-barra"/>`;
  });
  return h('div.desliza', svg(`0 0 ${ancho} ${y0 + 5 * dy + 14}`, s, 'tab', 'Tablatura'));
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
const CUENTA = { 4: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'], 3: ['1', 'y', '2', 'y', '3', 'y'], 6: ['1', '2', '3', '4', '5', '6'] };
export function ritmo(patron, compas) {
  compas = compas ?? (patron.length === 8 ? 4 : 3);
  const cuenta = CUENTA[compas] || CUENTA[4];
  return h('div.fig-ritmo', { role: 'img', 'aria-label': `Patrón ${patron}` }, [...patron].map((l, i) => h('div.golpe-r.' + ({ D: 'abajo', U: 'arriba', X: 'apagado', B: 'bajo', R: 'resto', _: 'nada' }[l] || 'nada'),
    h('i', { html: ICONO_GOLPE[l] || '' }), h('span', cuenta[i] ?? ''))));
}
const flecha = abajo => `<svg viewBox="0 0 24 40" aria-hidden="true"><path d="${abajo ? 'M12 3v28M4 24l8 10 8-10' : 'M12 37V9M4 16l8-10 8 10'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICONO_GOLPE = { D: flecha(true), U: flecha(false), X: '<svg viewBox="0 0 24 40" aria-hidden="true"><path d="M5 12l14 16M19 12L5 28" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>', B: '<b>B</b>', R: '<b>R</b>', _: '' };

// Ilustraciones de la guitarra (sin rostros)
export function ilustracion(tipo) {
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
    ${etiqueta(700, 210, 720, 270, 'Caja', 'end')}` },
  postura: { vb: '0 0 520 340', alt: 'Postura sentada con la guitarra', s: `
    <rect x="80" y="250" width="200" height="16" rx="6" class="il-silla"/><rect x="96" y="266" width="10" height="64" class="il-silla"/><rect x="254" y="266" width="10" height="64" class="il-silla"/>
    <path d="M120 40c30-8 64-6 84 4l10 160c-30 14-70 16-100 6Z" class="il-torso"/>
    <path d="M118 210c60-8 120-6 170 6l6 30c-60 8-120 8-176 2Z" class="il-pierna"/><path d="M288 216l8 100h-26l-10-96Z" class="il-pierna"/>
    <g transform="rotate(-38 250 200)"><path d="M200 200c0-40 22-64 60-64 26 0 38 14 48 28 8 12 20 13 28 13v46c-8 0-20 1-28 13-10 14-22 28-48 28-38 0-60-24-60-64Z" class="il-cuerpo" transform="translate(-40 0)"/>
    <rect x="280" y="187" width="210" height="26" rx="5" class="il-mastil"/><circle cx="210" cy="200" r="20" class="il-boca"/></g>
    <path d="M206 92c30 30 46 60 50 88" class="il-brazo"/>
    <path d="M150 300a60 60 0 0 1 60 -60" class="il-guia"/>
    <text x="330" y="70" class="il-texto">Mástil hacia arriba, cerca de 45°</text>
    <text x="300" y="300" class="il-texto">Pie firme en el piso</text>
    <text x="20" y="30" class="il-texto">Espalda recta, hombros sueltos</text>
    <text x="250" y="150" class="il-texto">Antebrazo sobre el aro</text>` },
  'mano-izquierda': { vb: '0 0 560 260', alt: 'Dedos de la mano izquierda sobre el diapasón', s: `
    <rect x="30" y="60" width="500" height="130" rx="6" class="il-mastil"/>
    ${[30, 150, 270, 390, 510].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="190" class="il-traste"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<line x1="20" y1="${72 + i * 21}" x2="540" y2="${72 + i * 21}" class="il-cuerda" stroke-width="${0.9 + i * 0.35}"/>`).join('')}
    ${[[130, 93, 1], [250, 114, 2], [370, 135, 3], [490, 156, 4]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="15" class="il-dedo d${n}"/><text x="${x}" y="${y + 5}" class="il-num">${n}</text>`).join('')}
    <text x="30" y="40" class="il-texto">Pisa justo detrás del traste, con la punta del dedo</text>
    <text x="30" y="226" class="il-texto">1 índice · 2 medio · 3 anular · 4 meñique. El pulgar va detrás del mástil.</text>` },
  'mano-derecha': { vb: '0 0 560 260', alt: 'Mano derecha: dedos p i m a y dirección del rasgueo', s: `
    ${cuerdasH(40, 520, 70, 24)}
    ${[['p', 136, 'd1'], ['i', 166, 'd2'], ['m', 190, 'd3'], ['a', 214, 'd4']].map(([l, y, c], k) => `<circle cx="${180 + k * 70}" cy="${y - 34 + (k === 0 ? 0 : 0)}" r="15" class="il-dedo ${c}"/><text x="${180 + k * 70}" y="${y - 29}" class="il-num">${l}</text>`).join('')}
    <path d="M470 40v150M458 176l12 16 12-16" class="il-flecha"/><path d="M510 200V54M498 68l12-16 12 16" class="il-flecha suave"/>
    <text x="40" y="238" class="il-texto">p pulgar (cuerdas 6, 5 y 4) · i índice · m medio · a anular</text>
    <text x="412" y="226" class="il-texto">abajo · arriba</text>` },
  pua: { vb: '0 0 520 260', alt: 'Cómo tomar la púa', s: `
    <path d="M150 60c50 0 86 18 86 56 0 48-46 112-72 142a18 18 0 0 1-28 0c-26-30-72-94-72-142 0-38 36-56 86-56Z" class="il-pua" transform="translate(-20 -20) scale(.9)"/>
    <ellipse cx="128" cy="110" rx="70" ry="38" class="il-dedo-pulgar"/>
    <path d="M150 210l180-150" class="il-guia"/>
    <text x="250" y="80" class="il-texto">Pulgar plano sobre la púa</text>
    <text x="250" y="120" class="il-texto">Índice curvo por debajo</text>
    <text x="250" y="160" class="il-texto">Asoma solo la punta: unos 3 mm</text>
    <text x="250" y="200" class="il-texto">Firme pero sin apretar</text>` },
  cejilla: { vb: '0 0 560 240', alt: 'Cejilla del dedo índice', s: `
    <rect x="30" y="50" width="500" height="130" rx="6" class="il-mastil"/>
    ${[30, 150, 270, 390, 510].map(x => `<line x1="${x}" y1="50" x2="${x}" y2="180" class="il-traste"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<line x1="20" y1="${62 + i * 21}" x2="540" y2="${62 + i * 21}" class="il-cuerda" stroke-width="${0.9 + i * 0.35}"/>`).join('')}
    <rect x="124" y="50" width="22" height="130" rx="11" class="il-dedo d1"/>
    ${[[250, 83, 3], [250, 104, 4], [370, 125, 2]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="13" class="il-dedo d${n}"/><text x="${x}" y="${y + 5}" class="il-num">${n}</text>`).join('')}
    <text x="30" y="30" class="il-texto">El índice estirado pisa las seis cuerdas, pegado al traste</text>
    <text x="30" y="214" class="il-texto">Apoya el lado del dedo, no la yema. El pulgar empuja desde atrás.</text>` },
  capo: { vb: '0 0 560 220', alt: 'Capo en el traste 2', s: `
    <rect x="30" y="50" width="500" height="120" rx="6" class="il-mastil"/>
    ${[30, 140, 250, 360, 470].map(x => `<line x1="${x}" y1="50" x2="${x}" y2="170" class="il-traste"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<line x1="20" y1="${60 + i * 20}" x2="540" y2="${60 + i * 20}" class="il-cuerda" stroke-width="${0.9 + i * 0.35}"/>`).join('')}
    <rect x="228" y="36" width="18" height="148" rx="7" class="il-capo"/><rect x="222" y="26" width="30" height="16" rx="5" class="il-capo"/>
    <text x="30" y="24" class="il-texto">Capo en el traste 2: todo suena un tono más agudo</text>
    <text x="30" y="204" class="il-texto">Ponlo justo detrás del traste, recto. Las formas de los acordes no cambian.</text>` }
};
