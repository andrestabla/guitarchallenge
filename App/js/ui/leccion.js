// Vista de una lección: se enseña, se muestra, se practica, se valida.
import { h, vaciar, puas, botonSonido } from './piezas.js';
import { icono } from './iconos.js';
import { figura } from './figuras.js';
import { animacion, animacionDe } from './animacion.js';
import { reproducir } from './reproductor.js';
import { montarReto, necesitaSonido, NOMBRE_COMPROBADOR } from './retos/index.js';
import { nivel, bloqueDe, siguiente, anterior, retoPara } from '../contenido/indice.js';
import { actividad } from './inactividad.js';
import * as P from '../progreso.js';
import { videoDe } from '../sitio.js';
import { idVideo } from '../progreso-reglas.js';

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

// Avisa cuando el video empieza a sonar, con los mensajes del reproductor de YouTube (enablejsapi=1)
function seguirVideo(iframe, alVer, alSalir) {
  let visto = false, conectado = false, intervalo = 0;
  const mandar = d => { try { iframe.contentWindow?.postMessage(JSON.stringify(d), '*'); } catch {} };
  const escuchar = () => { mandar({ event: 'listening', id: 1, channel: 'widget' }); mandar({ event: 'command', func: 'addEventListener', args: ['onStateChange'], id: 1, channel: 'widget' }); };
  const alMensaje = ev => {
    if (visto || ev.source !== iframe.contentWindow || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(ev.origin)) return;
    if (!conectado) { conectado = true; clearInterval(intervalo); escuchar(); }
    let d; try { d = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data; } catch { return; }
    const estado = d?.event === 'onStateChange' ? d.info : d?.event === 'infoDelivery' ? d.info?.playerState : undefined;
    if (estado === 1 || estado === 0) { visto = true; alVer(); }        // 1: reproduciendo · 0: terminado
  };
  window.addEventListener('message', alMensaje);
  // Como la API oficial: se insiste hasta que el reproductor conteste (tarda en estar listo tras «load»)
  iframe.addEventListener('load', () => {
    clearInterval(intervalo); conectado = false;
    let n = 0; escuchar();
    intervalo = setInterval(() => { if (conectado || ++n > 40) clearInterval(intervalo); else escuchar(); }, 500);
  });
  alSalir(() => { clearInterval(intervalo); window.removeEventListener('message', alMensaje); });
}

function tarjetaVideo(v, lec, c) {
  if (!v) return null;
  // El video asignado desde el panel (Integraciones → YouTube) manda sobre el del contenido
  const id = videoDe(lec) || idVideo(v.url);          // misma regla que P.tieneVideo
  let marco = null;
  if (id) {
    const iframe = h('iframe', { src: `https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&origin=${encodeURIComponent(location.origin)}`, title: v.titulo, allow: 'accelerometer; encrypted-media; picture-in-picture', allowfullscreen: true, loading: 'lazy' });
    if (c.registrar) seguirVideo(iframe, () => P.marcarPaso(lec, 'video'), c.alSalir);
    marco = h('div.video-marco', iframe);
  }
  // Si la lección tiene video, verlo es parte de superarla: se dice aquí y se marca al reproducirlo
  const estado = id && c.registrar ? h('p.video-estado') : null;
  if (estado) {
    const pintar = () => { const v = P.parteHecha(lec, 'video'); estado.classList.toggle('hecho', v); estado.textContent = v ? 'Video visto ✓' : 'Ver el video cuenta para superar la lección.'; };
    pintar(); c.alSalir(P.alCambiar((_, x) => { if (x == null || x === lec) pintar(); }));
  }
  return h('section.video.panel',
    id ? marco
      : h('div.video-pendiente', { html: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="10" width="40" height="28" rx="8"/><path d="M20 18v12l10-6z"/></svg>' }, h('span', 'Video en preparación')),
    h('div.video-txt', h('p.sobre', `Canal de YouTube · ${v.minutos} min`), estado, h('h3', v.titulo), h('ul', v.puntos.map(p => h('li', p)))));
}

// Dónde está guardado el avance, dicho y al día: si algo no llegó a la cuenta, el estudiante lo ve aquí
const GUARDADO = {
  guardado: ['Guardado en tu cuenta', 'Tu avance está en tu cuenta: lo ves en cualquier equipo.'],
  guardando: ['Guardando…', 'Enviando tu avance a tu cuenta.'],
  pendiente: ['Sin conexión: guardado en este equipo', 'Tu avance está en este navegador y se envía solo a tu cuenta cuando vuelva la conexión. No borres los datos del navegador.'],
  retenido: ['Guardado solo en este equipo', 'Para guardar en tu cuenta el avance de las lecciones con aporte hace falta un aporte vigente. Al renovarlo se envía solo.'],
  local: ['Guardado solo en este navegador', 'Entra a tu cuenta para no perder tu avance.']
};
function avisoGuardado(alSalir) {
  const el = h('span.guardado', { role: 'status' });
  const pintar = s => { const t = GUARDADO[s]; el.hidden = !t; if (t) { el.dataset.s = s; el.textContent = t[0]; el.title = t[1]; } };
  pintar(P.estadoGuardado()); alSalir(P.alGuardar(pintar));
  return el;
}

const NOMBRE_PARTE = { ...Object.fromEntries(MOMENTOS), video: 'Ver el video' };
const MOMENTO_DE = k => (k === 'video' ? 'ensena' : k);      // el video está en «Se enseña» (y en «Se muestra»)

// Tras aprobar el reto: lección superada (con las cuatro partes) o lo que falta para superarla
function panelSiguiente(l, n, alSalir) {
  const sig = siguiente(l.id), faltan = P.faltan(l.id);
  if (faltan.length) {
    return h('div.siguiente.panel',
      h('div', h('p.sobre', 'Reto aprobado'), h('h3', 'Para superar la lección te falta:'),
        h('div.fila.faltan', faltan.map(k => h('a.btn', { href: `#/l/${l.id}/${MOMENTO_DE(k)}` }, NOMBRE_PARTE[k])))),
      h('p.nota', 'La lección cuenta como superada cuando completes todas sus partes.'), avisoGuardado(alSalir));
  }
  const completo = l.insignia && n.lecciones.every(x => P.superada(x.id));
  return h('div.siguiente.panel' + (l.insignia ? '.insignia-ganada' : ''),
    l.insignia ? h('div', h('p.sobre', completo ? 'Insignia ganada' : 'Reto de insignia superado'), h('h3.serif', n.insignia),
      h('p', completo ? `Completaste las ${n.lecciones.length} lecciones del nivel ${n.n}.` : 'Para la insignia completa te faltan lecciones de este nivel.')) : h('div', h('p.sobre', 'Lección superada'), h('h3', sig ? `Sigue: ${sig.titulo}` : 'Terminaste el recorrido')),
    avisoGuardado(alSalir),
    sig ? h('a.btn.primario', { href: `#/l/${sig.id}/ensena` }, 'Siguiente lección') : h('a.btn.primario', { href: '#/' }, 'Volver al mapa'));
}

export function vistaLeccion(l, momento, ctx) {
  const n = nivel(l.nivel), b = bloqueDe(l), i = MOMENTOS.findIndex(m => m[0] === momento);
  const desmontes = [];
  // El avance se registra en las lecciones publicadas (no en la vista previa de una oculta)
  const c = { ...ctx, alSalir: f => desmontes.push(f), registrar: !l.oculta };
  const principal = h('div.lec-principal'), lateral = h('aside.lec-lateral');
  // Abrir «Se enseña» o «Se muestra» las da por hechas; «Se practica» pide un intento y «Se valida», aprobar el reto
  if (c.registrar && (momento === 'ensena' || momento === 'muestra')) P.marcarPaso(l.id, momento);

  if (momento === 'ensena') {
    principal.append(h('article.ensena', l.ensena.map(x => bloqueEnsena(x, c))));
  } else {
    const cfg = retoPara(l, momento);
    const intro = momento === 'muestra' ? l.muestra?.texto : momento === 'practica' ? l.practica?.texto : l.reto.consigna;
    principal.append(h('div.momento-intro', h('p.sobre', MOMENTOS[i][1]), texto('p.momento-txt', intro || ''),
      momento !== 'muestra' ? h('p.criterio', h('b', momento === 'valida' ? 'Se aprueba con ' : 'En la práctica no hay púas. '), momento === 'valida' ? l.reto.criterio : 'Repite cuanto quieras; cuando te salga seguido, ve al reto.') : null));
    // En las lecciones prácticas, una animación muestra el movimiento que se pide (sin sonido, se repite sola)
    const spec = momento !== 'valida' ? animacionDe(l) : null;
    if (spec) { const a = animacion(spec); principal.append(a.el); desmontes.push(a.parar); }
    const caja = h('div.reto-caja');
    principal.append(caja);
    if (momento !== 'muestra' && necesitaSonido(cfg) && !ctx.sonido.fuente) {
      caja.append(h('div.puerta.panel', h('h3', '¿Con qué vas a sonar?'),
        h('p', 'Para practicar y validar, la aplicación tiene que oír una guitarra: la tuya, con el micrófono.'),
        h('div.fila', h('button.btn.primario', { type: 'button', onclick: () => ctx.elegirFuente() }, 'Elegir fuente de sonido'))));
    } else {
      // Un intento de práctica: cualquier toque dentro del reto (empezar, responder, tocar la foto)
      if (c.registrar && momento === 'practica') caja.addEventListener('click', () => P.marcarPaso(l.id, 'practica'));
      ctx.sonido.marcar?.({ tipo: 'leccion', id: l.id, momento });     // solo queda si hay una toma de calibración en curso
      desmontes.push(montarReto(caja, { cfg, momento, sonido: ctx.sonido, leccion: l,
        alResultado: r => {
          ctx.sonido.marcar?.({ tipo: 'resultado', id: l.id, momento, aprobado: r.aprobado, puas: r.puas, puntaje: r.puntaje });
          if (!c.registrar) return;
          actividad();
          if (momento === 'practica') { P.registrarPractica(l.id, r); return; }
          if (momento !== 'valida' || !r.aprobado) return;
          P.registrar(l.id, r);
          caja.querySelector(':scope > .siguiente')?.remove();
          caja.append(panelSiguiente(l, n, c.alSalir));
        } }));
    }
  }
  if (momento === 'ensena' || momento === 'muestra') lateral.append(tarjetaVideo(l.video, l.id, c));
  lateral.append(h('section.errores.panel', h('h3', 'Errores frecuentes'), h('ul', l.errores.map(e => texto('li', e)))));

  // Estado de la lección y barra de momentos: se repintan cuando cambia el progreso (práctica, reto, video)
  const estadoChip = h('span.lec-estado');
  const nav = h('nav.momentos', { 'aria-label': 'Momentos de la lección' });
  const pintarEstado = () => {
    const m = P.de(l.id), sup = P.superada(l.id), pct = P.porcentaje(l.id);
    estadoChip.replaceChildren(sup ? h('span.chip', puas(m.puas), 'superada') : pct ? h('span.chip', { title: `Te falta: ${P.faltan(l.id).map(k => NOMBRE_PARTE[k]).join(', ')}` }, `${pct} % de la lección`) : '');
    nav.replaceChildren(...MOMENTOS.map(([k, t]) => {
      const hecha = P.parteHecha(l.id, k);
      return h('a' + (k === momento ? '.aqui' : '') + (hecha ? '.hecho' : ''), { href: `#/l/${l.id}/${k}`, 'aria-current': k === momento ? 'step' : null, title: hecha ? `${t}: hecho` : null },
        h('i', { html: icono(k) }), h('span', t), hecha ? h('span.visualmente-oculto', ' (hecho)') : null);
    }));
  };
  pintarEstado();
  desmontes.push(P.alCambiar((_, id) => { if (id == null || id === l.id) pintarEstado(); }));

  const ant = anterior(l.id), sig = siguiente(l.id);
  const el = h('div.vista-leccion', { 'data-metal': n.metal },
    l.oculta ? h('p.lec-oculta', h('b', 'Vista previa'), ' Esta lección está oculta: solo la ve quien administra. ', h('a', { href: `#/admin/contenido/${l.id}` }, 'Editarla')) : null,
    h('header.lec-cabeza',
      h('div.ancho',
        h('nav.migas', { 'aria-label': 'Ubicación' }, h('a', { href: `#/nivel/${n.n}` }, `Nivel ${n.n} · `, h('span.serif', n.insignia)), h('span', '›'), h('span', b?.titulo ?? '')),
        h('div.lec-titulo', h('span.lec-id.num-tab', l.id), h('div', h('h1', l.titulo), texto('p.objetivo', l.objetivo))),
        h('div.fila.lec-datos', h('span.chip', `${l.minutos} min`), h('span.chip', NOMBRE_COMPROBADOR[l.reto.comprobador]), l.insignia ? h('span.chip.vivo', 'Reto de insignia') : null, estadoChip, c.registrar ? avisoGuardado(c.alSalir) : null),
        nav)),
    h('div.ancho.lec-cuerpo', principal, lateral),
    h('footer.ancho.lec-pie',
      i > 0 ? h('a.btn', { href: `#/l/${l.id}/${MOMENTOS[i - 1][0]}` }, `← ${MOMENTOS[i - 1][1]}`) : ant ? h('a.btn', { href: `#/l/${ant.id}/ensena` }, `← ${ant.id}`) : h('span'),
      i < 3 ? h('a.btn.primario', { href: `#/l/${l.id}/${MOMENTOS[i + 1][0]}` }, `${MOMENTOS[i + 1][1]} →`) : sig ? h('a.btn', { href: `#/l/${sig.id}/ensena` }, `${sig.id} · ${sig.titulo} →`) : h('span')),
    h('p.ancho.nota.sop-leccion', '¿Algo no funciona o está mal en esta lección? ', h('a', { href: '#/soporte' }, 'Cuéntanos')));
  return { el, desmontar: () => desmontes.forEach(f => { try { f?.(); } catch {} }) };
}
export { vaciar };
