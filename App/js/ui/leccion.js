// Vista de una lección: se enseña, se muestra, se practica, se valida.
import { h, vaciar, puas, botonSonido } from './piezas.js';
import { icono } from './iconos.js';
import { figura } from './figuras.js';
import { reproducir } from './reproductor.js';
import { montarReto, necesitaSonido, NOMBRE_COMPROBADOR } from './retos/index.js';
import { nivel, bloqueDe, siguiente, anterior, retoPara } from '../contenido/indice.js';
import * as P from '../progreso.js';
import { videoDe } from '../sitio.js';

export const MOMENTOS = [['ensena', 'Se enseña'], ['muestra', 'Se muestra'], ['practica', 'Se practica'], ['valida', 'Se valida']];

// Texto con **negrita**, escapado
export function texto(tag, x) {
  const esc = String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return h(tag, { html: esc.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') });
}

export function bloqueEnsena(b, ctx) {
  switch (b.t) {
    case 'h': return h('h2.ens-h', b.x);
    case 'p': return texto('p.ens-p', b.x);
    case 'pasos': return h('ol.ens-pasos', b.x.map(x => texto('li', x)));
    case 'lista': return h('ul.ens-lista', b.x.map(x => texto('li', x)));
    case 'tip': return h('aside.ens-tip', h('b', 'Consejo'), texto('p', b.x));
    case 'fig': return h('figure.ens-fig', figura(b.fig), b.pie ? h('figcaption', b.pie) : null);
    case 'oir': {
      let toque = null;
      const btn = botonSonido(b.etiqueta || 'Así suena', async () => {
        if (toque) { toque.parar(); toque = null; btn.classList.remove('sonando'); return; }
        btn.classList.add('sonando');
        toque = await reproducir(ctx.sonido, b.suena, () => { toque = null; btn.classList.remove('sonando'); });
        ctx.alSalir(() => toque?.parar());
      }, 'oir');
      return h('div.ens-oir', btn);
    }
    case 'img': return /^(https:\/\/|\/img\/)/.test(b.src || '') ? h('figure.ens-fig.ens-img', h('img', { src: b.src, alt: b.alt || '', loading: 'lazy', decoding: 'async' }), b.pie ? h('figcaption', b.pie) : null) : null;
    case 'tabla': return h('div.desliza', h('table.ens-tabla', h('thead', h('tr', b.cab.map(c => h('th', c)))), h('tbody', b.filas.map(f => h('tr', f.map(c => texto('td', c)))))));
    default: return null;
  }
}

function tarjetaVideo(v, lec) {
  if (!v) return null;
  // El video asignado desde el panel (Integraciones → YouTube) manda sobre el del contenido
  const id = videoDe(lec) || (v.url && (/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/.exec(v.url) || [])[1]);
  return h('section.video.panel',
    id ? h('div.video-marco', h('iframe', { src: `https://www.youtube-nocookie.com/embed/${id}`, title: v.titulo, allow: 'accelerometer; encrypted-media; picture-in-picture', allowfullscreen: true, loading: 'lazy' }))
      : h('div.video-pendiente', { html: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="10" width="40" height="28" rx="8"/><path d="M20 18v12l10-6z"/></svg>' }, h('span', 'Video en preparación')),
    h('div.video-txt', h('p.sobre', `Canal de YouTube · ${v.minutos} min`), h('h3', v.titulo), h('ul', v.puntos.map(p => h('li', p)))));
}

export function vistaLeccion(l, momento, ctx) {
  const n = nivel(l.nivel), b = bloqueDe(l), i = MOMENTOS.findIndex(m => m[0] === momento), hecho = P.de(l.id);
  const desmontes = [];
  const c = { ...ctx, alSalir: f => desmontes.push(f) };
  const principal = h('div.lec-principal'), lateral = h('aside.lec-lateral');

  if (momento === 'ensena') {
    principal.append(h('article.ensena', l.ensena.map(x => bloqueEnsena(x, c))));
  } else {
    const cfg = retoPara(l, momento);
    const intro = momento === 'muestra' ? l.muestra?.texto : momento === 'practica' ? l.practica?.texto : l.reto.consigna;
    principal.append(h('div.momento-intro', h('p.sobre', MOMENTOS[i][1]), texto('p.momento-txt', intro || ''),
      momento !== 'muestra' ? h('p.criterio', h('b', momento === 'valida' ? 'Se aprueba con ' : 'En la práctica no hay púas. '), momento === 'valida' ? l.reto.criterio : 'Repite cuanto quieras; cuando te salga seguido, ve al reto.') : null));
    const caja = h('div.reto-caja');
    principal.append(caja);
    if (momento !== 'muestra' && necesitaSonido(cfg.comprobador) && !ctx.sonido.fuente) {
      caja.append(h('div.puerta.panel', h('h3', '¿Con qué vas a sonar?'),
        h('p', 'Para practicar y validar, la aplicación tiene que oír una guitarra: la tuya, con el micrófono, o la guitarra simulada para probar.'),
        h('div.fila', h('button.btn.primario', { type: 'button', onclick: () => ctx.elegirFuente() }, 'Elegir fuente de sonido'))));
    } else {
      desmontes.push(montarReto(caja, { cfg, momento, sonido: ctx.sonido, leccion: l,
        alResultado: r => {
          if (momento !== 'valida' || !r.aprobado) return;
          P.registrar(l.id, r);
          const sig = siguiente(l.id);
          const completo = l.insignia && n.lecciones.every(x => P.de(x.id) || x.id === l.id);
          caja.append(h('div.siguiente.panel' + (l.insignia ? '.insignia-ganada' : ''),
            l.insignia ? h('div', h('p.sobre', completo ? 'Insignia ganada' : 'Reto de insignia superado'), h('h3.serif', n.insignia),
              h('p', completo ? `Completaste las ${n.lecciones.length} lecciones del nivel ${n.n}.` : 'Para la insignia completa te faltan lecciones de este nivel.')) : h('div', h('p.sobre', 'Lección superada'), h('h3', sig ? `Sigue: ${sig.titulo}` : 'Terminaste el recorrido')),
            sig ? h('a.btn.primario', { href: `#/l/${sig.id}/ensena` }, 'Siguiente lección') : h('a.btn.primario', { href: '#/' }, 'Volver al mapa')));
        } }));
    }
  }
  if (momento === 'ensena' || momento === 'muestra') lateral.append(tarjetaVideo(l.video, l.id));
  lateral.append(h('section.errores.panel', h('h3', 'Errores frecuentes'), h('ul', l.errores.map(e => texto('li', e)))));

  const ant = anterior(l.id), sig = siguiente(l.id);
  const el = h('div.vista-leccion', { 'data-metal': n.metal },
    l.oculta ? h('p.lec-oculta', h('b', 'Vista previa'), ' Esta lección está oculta: solo la ve quien administra. ', h('a', { href: `#/admin/contenido/${l.id}` }, 'Editarla')) : null,
    h('header.lec-cabeza',
      h('div.ancho',
        h('nav.migas', { 'aria-label': 'Ubicación' }, h('a', { href: `#/nivel/${n.n}` }, `Nivel ${n.n} · `, h('span.serif', n.insignia)), h('span', '›'), h('span', b?.titulo ?? '')),
        h('div.lec-titulo', h('span.lec-id.num-tab', l.id), h('div', h('h1', l.titulo), texto('p.objetivo', l.objetivo))),
        h('div.fila.lec-datos', h('span.chip', `${l.minutos} min`), h('span.chip', NOMBRE_COMPROBADOR[l.reto.comprobador]), l.insignia ? h('span.chip.vivo', 'Reto de insignia') : null, hecho ? h('span.chip', puas(hecho.puas), 'superada') : null),
        h('nav.momentos', { 'aria-label': 'Momentos de la lección' }, MOMENTOS.map(([k, t], j) => h('a' + (k === momento ? '.aqui' : j < i ? '.visto' : ''), { href: `#/l/${l.id}/${k}`, 'aria-current': k === momento ? 'step' : null }, h('i', { html: icono(k) }), h('span', t)))))),
    h('div.ancho.lec-cuerpo', principal, lateral),
    h('footer.ancho.lec-pie',
      i > 0 ? h('a.btn', { href: `#/l/${l.id}/${MOMENTOS[i - 1][0]}` }, `← ${MOMENTOS[i - 1][1]}`) : ant ? h('a.btn', { href: `#/l/${ant.id}/ensena` }, `← ${ant.id}`) : h('span'),
      i < 3 ? h('a.btn.primario', { href: `#/l/${l.id}/${MOMENTOS[i + 1][0]}` }, `${MOMENTOS[i + 1][1]} →`) : sig ? h('a.btn', { href: `#/l/${sig.id}/ensena` }, `${sig.id} · ${sig.titulo} →`) : h('span')));
  return { el, desmontar: () => desmontes.forEach(f => { try { f?.(); } catch {} }) };
}
export { vaciar };
