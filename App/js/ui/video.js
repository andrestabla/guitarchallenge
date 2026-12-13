// Video de una canción del cancionero (YouTube o Vimeo), como en Cifra Club, pero sin rastreo hasta que se pide:
// la página no carga nada de YouTube ni de Vimeo (ni la miniatura) hasta que el estudiante toca «Ver el video».
// Entonces se incrusta youtube-nocookie.com o Vimeo con dnt=1. La dirección se guarda tal cual en el campo `video`
// de la canción (js/contenido/canciones/<idioma>.js) o del cifrado pegado.
import { h } from './piezas.js';
import { idVideo } from '../progreso-reglas.js';

const NOMBRE = { youtube: 'YouTube', vimeo: 'Vimeo' };

// { fuente: 'youtube' | 'vimeo', id } de una dirección de YouTube (watch, youtu.be, embed, shorts) o de Vimeo; si no, null
export function leerVideo(url) {
  const yt = /youtu\.?be/.test(String(url || '')) ? idVideo(url) : null;
  if (yt) return { fuente: 'youtube', id: yt };
  const vm = /vimeo\.com\/(?:video\/|channels\/[\w-]+\/)?(\d{6,12})/.exec(String(url || ''));
  return vm ? { fuente: 'vimeo', id: vm[1] } : null;
}

// desde: segundo donde empieza (los cifrados comerciales llevan el minuto de cada parte)
const incrustar = (v, desde = 0) => (v.fuente === 'youtube'
  ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1${desde ? `&start=${desde}` : ''}`
  : `https://player.vimeo.com/video/${v.id}?autoplay=1&dnt=1${desde ? `#t=${desde}s` : ''}`);
const enlace = v => (v.fuente === 'youtube' ? `https://www.youtube.com/watch?v=${v.id}` : `https://vimeo.com/${v.id}`);
// Dirección pública del video (para enlazarlo sin incrustarlo); null si no es de YouTube ni de Vimeo
export const enlaceVideo = url => { const v = leerVideo(url); return v ? enlace(v) : null; };

// Bloque del video. url: la dirección guardada; titulo: el de la canción. Devuelve null si la dirección no sirve.
// El bloque tiene ir(segundos): carga el video (si no estaba) desde ese segundo y lo trae a la vista.
export function videoCancion(url, titulo) {
  const v = leerVideo(url);
  if (!v) return null;
  const marco = h('div.vid-marco');
  const cargar = (desde = 0) => {
    marco.replaceChildren(h('iframe', { src: incrustar(v, desde), title: `Video de «${titulo}» en ${NOMBRE[v.fuente]}`,
      allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }));
  };
  marco.append(h('button.vid-portada', { type: 'button', onclick: () => cargar(0), 'aria-label': `Ver el video de «${titulo}» en ${NOMBRE[v.fuente]}` },
    h('span.vid-play', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>' }),
    h('span.vid-texto', h('b', 'Ver el video'), h('span', `${NOMBRE[v.fuente]} · se carga al tocar`))));
  const fig = h('figure.vid-cancion', marco,
    h('figcaption.nota', `Al reproducirlo, ${NOMBRE[v.fuente]} recibe tu visita. `, h('a', { href: enlace(v), target: '_blank', rel: 'noopener' }, `Abrir en ${NOMBRE[v.fuente]}`)));
  fig.ir = segundos => { cargar(Math.max(0, Math.round(segundos || 0))); fig.scrollIntoView?.({ block: 'center', behavior: 'smooth' }); };
  return fig;
}
