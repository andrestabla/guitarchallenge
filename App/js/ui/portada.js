// Portada: el mástil con los cuatro niveles como cuerdas y las lecciones como trastes, y la lista del nivel elegido.
import { h, puas } from './piezas.js';
import { NIVELES, LECCIONES } from '../contenido/indice.js';
import { NOMBRE_COMPROBADOR } from './retos/index.js';
import { texto } from './leccion.js';
import * as P from '../progreso.js';
import * as A from '../aportes.js';
import { icono } from './iconos.js';

const METAL = { bronce: ['#6e3f17', '#e9b37c', '#8a5326'], plata: ['#6f788c', '#f4f6fb', '#8b93a6'], oro: ['#7d5a05', '#f8dc7a', '#9b7410'], platino: ['#4f7584', '#e8f8fd', '#6d97a6'] };

// La lección que sigue: la primera que no está superada al 100 %
export const actual = () => LECCIONES.find(l => !P.superada(l.id)) ?? LECCIONES.at(-1);
// Enlace a una lección: a la primera parte que le falta (o a «Se enseña» si está completa o sin empezar)
// (el video está en «Se enseña» y en «Se muestra»)
export const enlace = l => { const k = P.faltan(l.id)[0]; return `#/l/${l.id}/${!k || k === 'video' ? 'ensena' : k}`; };

// El mástil: 4 cuerdas (niveles) × 32 trastes (lecciones)
function mastil() {
  const sigue = actual(), maxL = Math.max(...NIVELES.map(n => n.lecciones.length));
  const W = 1280, H = 300, x0 = 196, x1 = W - 18, dx = (x1 - x0) / maxL, ys = [72, 132, 192, 252];
  let s = '<defs>';
  for (const [k, [a, b, c]] of Object.entries(METAL)) s += `<linearGradient id="m-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  s += '<linearGradient id="madera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a1f"/><stop offset="1" stop-color="#2e1910"/></linearGradient></defs>';
  s += `<path d="M0 30h${x0 - 16}l16 12v236l-16 12H0Z" class="pala"/>`;
  s += `<rect x="${x0}" y="34" width="${x1 - x0}" height="252" rx="6" fill="url(#madera)"/>`;
  s += `<rect x="${x0 - 7}" y="30" width="9" height="260" rx="3" class="cejuela-m"/>`;
  for (let f = 1; f <= maxL; f++) {
    const x = x0 + f * dx;
    s += `<line x1="${x}" y1="36" x2="${x}" y2="284" class="traste-m"/>`;
    const cx = x - dx / 2;
    if ([3, 5, 7, 9, 15, 17, 19, 21, 27, 29].includes(f)) s += `<circle cx="${cx}" cy="162" r="6" class="nacar"/>`;
    if (f === 12 || f === 24) s += `<circle cx="${cx}" cy="102" r="6" class="nacar"/><circle cx="${cx}" cy="222" r="6" class="nacar"/>`;
  }
  NIVELES.forEach((n, i) => {
    const y = ys[i], hechas = n.lecciones.filter(l => P.superada(l.id)).length;
    s += `<text x="16" y="${y - 6}" class="m-nivel">${n.n} · ${n.insignia}</text><text x="16" y="${y + 14}" class="m-cuenta">${hechas} de ${n.lecciones.length}</text>`;
    s += `<rect x="${x0 - 12}" y="${y - 2.5 - i * 0.4}" width="${x1 - x0 + 12}" height="${5 + i * 0.8}" rx="2.5" fill="url(#m-${n.metal})" class="cuerda-m"/>`;
    n.lecciones.forEach((l, j) => {
      const cx = x0 + (j + 0.5) * dx, p = P.superada(l.id), pct = P.porcentaje(l.id), es = l.id === sigue.id;
      const cl = p ? 'hecha' : es ? 'sigue' : 'pendiente';
      const estado = p ? ', superada' : pct ? `, ${pct} % hecho` : '';
      s += `<a href="${enlace(l)}" class="traste-l ${cl}" aria-label="${l.id} ${l.titulo.replace(/"/g, '')}${estado}"><title>${l.id} · ${l.titulo.replace(/</g, '')}${estado ? ' ·' + estado.slice(1) : ''}</title>`;
      s += `<rect x="${cx - dx / 2 + 1}" y="${y - 22}" width="${dx - 2}" height="44" class="zona"/>`;
      if (es) s += `<circle cx="${cx}" cy="${y}" r="15" class="pulso"/>`;
      s += `<circle cx="${cx}" cy="${y}" r="${p ? 9 : es ? 10 : 4.5}" class="incrus"${p ? ` fill="url(#m-${n.metal})"` : ''}/>`;
      if (l.insignia) s += `<path d="M${cx} ${y - 19}l4 6h-8z" class="tope"/>`;
      s += '</a>';
    });
  });
  for (let f = 4; f <= maxL; f += 4) s += `<text x="${x0 + (f - 0.5) * dx}" y="${H - 2}" class="m-num">${f}</text>`;
  return h('div.mastil-mapa', h('div.mastil-desliza', { tabindex: 0, 'aria-label': 'Mapa de lecciones' }, h('div', { html: `<svg viewBox="0 0 ${W} ${H}" class="mapa" role="group">${s}</svg>` })));
}

function listaNivel(n) {
  const sigue = actual();
  return h('div.lista-nivel', n.bloques.map(b => {
    const ls = n.lecciones.filter(l => l.bloque === b.id);
    if (!ls.length) return null;
    return h('section.bloque', h('h3', b.titulo, h('span', `${ls.filter(l => P.superada(l.id)).length}/${ls.length}`)),
      h('ol', ls.map(l => {
        const p = P.superada(l.id) ? P.de(l.id) : null, pct = P.porcentaje(l.id), cerrada = !A.puedeVer(l.id);
        return h('li', h('a.fila-l' + (p ? '.hecha' : '') + (l.id === sigue.id ? '.sigue' : '') + (cerrada ? '.con-aporte' : ''), { href: enlace(l) },
          h('span.id.num-tab', l.id), h('span.tit', l.titulo, l.insignia ? h('em', 'Insignia') : null), h('span.comp', NOMBRE_COMPROBADOR[l.reto.comprobador]),
          h('span.min.num-tab', `${l.minutos} min`), p ? puas(p.puas) : cerrada ? h('span.estado.aporte', { title: 'Con aporte' }, h('span', { html: icono('candado') }), 'Aporte')
            : h('span.estado', { title: pct ? `${P.partes(l.id).length - P.faltan(l.id).length} de ${P.partes(l.id).length} partes hechas` : null }, pct ? `${pct} %` : l.id === sigue.id ? 'Sigue' : '')));
      })));
  }));
}

// Una línea bajo el mástil: cuántas lecciones libres quedan y cómo seguir. No aparece con aporte activo.
function avisoAporte() {
  const e = A.estado();
  if (!e.cargado || e.acceso?.activo || A.puedeVer('1.11')) return null;
  const libresHechas = LECCIONES.filter(l => A.esLibre(l.id) && P.superada(l.id)).length;
  return h('div.ancho.aviso-ruta',
    h('p', h('b', libresHechas >= A.estado().libres ? 'Terminaste el tramo libre.' : `Llevas ${libresHechas} de ${A.estado().libres} lecciones libres.`),
      ' Desde la 1.11 la ruta sigue con un aporte desde 2,50 USD al mes. Es un proyecto sin ánimo de lucro: tu aporte paga lo que cuesta mantenerlo.'),
    h('a.btn', { href: '#/aportes' }, 'Ver aportes'));
}

export function vistaPortada(nSel, ctx) {
  const sigue = actual(), nivelSel = NIVELES[(nSel || NIVELES.find(n => n.lecciones.some(l => l.id === sigue.id))?.n || 1) - 1];
  const hechas = LECCIONES.filter(l => P.superada(l.id)).length, totalPuas = LECCIONES.reduce((s, l) => s + (P.superada(l.id) ? P.de(l.id).puas : 0), 0);
  const insignias = NIVELES.filter(n => n.lecciones.every(l => P.superada(l.id))).length;
  const el = h('div.portada',
    h('section.heroe',
      h('div.ancho.heroe-rejilla',
        h('div.heroe-txt',
          h('h1', 'Tu ruta, de principiante a creativo'),
          h('p.bajada', `${LECCIONES.length} lecciones en cuatro niveles. Cada una se enseña, se muestra, se practica y se valida: la aplicación escucha tu guitarra y te dice qué sonó bien.`),
          h('div.fila', h('a.btn.primario.grande', { href: enlace(sigue) }, hechas || P.de(sigue.id) ? `Continuar: ${sigue.id}` : 'Empezar por la 1.01'), h('a.btn.claro', { href: '#/cancionero' }, 'Abrir el cancionero'))),
        h('dl.cifras',
          h('div', h('dt', 'Lecciones superadas'), h('dd.num-tab', `${hechas}`, h('small', ` / ${LECCIONES.length}`))),
          h('div', h('dt', 'Púas ganadas'), h('dd.num-tab', `${totalPuas}`, h('small', ` / ${LECCIONES.length * 3}`))),
          h('div', h('dt', 'Insignias'), h('dd.num-tab', `${insignias}`, h('small', ' / 4'))))),
      h('div.ancho', mastil()),
      h('div.ancho.sigue-linea', h('span.pulso-mini'), h('span', 'Sigue: '), h('a', { href: enlace(sigue) }, `${sigue.id} · ${sigue.titulo}`), h('span.nota-clara', ` · ${NIVELES[sigue.nivel - 1].insignia}`)),
      avisoAporte()),
    h('section.niveles.ancho', { id: 'niveles' },
      h('div.pestanas', { role: 'tablist' }, NIVELES.map(n => {
        const hechasN = n.lecciones.filter(l => P.superada(l.id)).length;
        return h('a.pestana' + (n === nivelSel ? '.activa' : ''), { href: `#/nivel/${n.n}`, role: 'tab', 'aria-selected': String(n === nivelSel), 'data-metal': n.metal },
          h('i.metal'), h('span.sobre', `Nivel ${n.n}`), h('b.serif', n.insignia), h('span.lema', n.lema), h('span.avance', h('i', { style: `width:${hechasN / n.lecciones.length * 100}%` })));
      })),
      h('div.nivel-detalle', { 'data-metal': nivelSel.metal },
        h('div.nivel-intro', h('h2', nivelSel.lema), texto('p', nivelSel.descripcion), h('div.fila', h('span.chip', `${nivelSel.lecciones.length} lecciones`), h('span.chip', `unas ${nivelSel.semanas} semanas`), h('span.chip', `${Math.round(nivelSel.lecciones.reduce((s, l) => s + l.minutos, 0) / 60)} horas`))),
        listaNivel(nivelSel))),
    h('section.ciclo', h('div.ancho',
      h('h2', 'Cómo funciona cada lección'),
      h('ol.ciclo-pasos',
        h('li', h('b', '1'), h('h3', 'Se enseña'), h('p', 'Qué es, por qué importa y cómo se hace, con figuras y ejemplos que puedes escuchar.')),
        h('li', h('b', '2'), h('h3', 'Se muestra'), h('p', 'La aplicación toca el ejemplo y lo pasa por el mismo comprobador que usarás tú.')),
        h('li', h('b', '3'), h('h3', 'Se practica'), h('p', 'Más lento y sin presión. Ves en vivo cada golpe, cada nota y cada acorde.')),
        h('li', h('b', '4'), h('h3', 'Se valida'), h('p', 'El reto. La aplicación escucha tu guitarra por el micrófono y te da de 1 a 3 púas.'))),
      h('p.nota', 'El sonido se analiza en tu equipo: no se graba ni se envía. Cada lección tiene además un video corto en el canal de YouTube.'))),
    h('section.herramientas.ancho',
      h('a.herr', { href: '#/acordes' }, h('b', 'Buscador de acordes'), h('span', 'Cualquier acorde, con sus formas en el mástil, cómo suena y de qué notas está hecho.')),
      h('a.herr', { href: '#/cancionero' }, h('b', 'Cancionero'), h('span', 'Las canciones del curso con su cifrado, transpositor, cejilla y modo para tocar con metrónomo.')),
      h('a.herr', { href: '#/afinador' }, h('b', 'Afinador'), h('span', 'Afina las seis cuerdas con el micrófono, en estándar o en afinaciones abiertas.'))));
  return { el };
}
