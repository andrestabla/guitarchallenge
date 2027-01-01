// Guía de una canción completa: la letra con sus acordes de principio a fin, para tocarla con la guitarra.
// La usan las canciones completas (js/contenido/canciones.js) y los cifrados que pega el estudiante.
// Herramientas: transponer, cejilla (con sugerencia), simplificar, tamaño de letra, desplazamiento automático,
// metrónomo, partes de la canción, diagramas que suenan al tocarlos, el ritmo animado (la animación de las lecciones,
// js/ui/animacion.js) y el video de la canción (js/ui/video.js), que no carga nada externo hasta que se toca.
// «Tocar conmigo» abre el acompañante flotante (js/ui/acompanante.js), que toca la canción entera y marca lo que suena:
// cada línea lleva data-pb="parte-bloque" y cada acorde data-seg para que el acompañante los encuentre.
// «Mis cifrados» se guardan solo en este navegador (localStorage): no se publican ni se envían.
// Los cifrados comerciales (js/contenido/cifrados.js, d.comercial) usan la misma guía sin letra: solo líneas de acordes
// por secciones, el aviso de derechos con el enlace al video oficial y, si hay dato, el minuto del video donde empieza
// cada parte (un botón que lo carga desde ahí).
// Si el estudiante pega un enlace (en el buscador o en el cuadro del cifrado), se le explica que la app no abre otras
// páginas: abre la canción, la copia y la pega. Del enlace solo se leen el sitio, el artista y la canción.
import { h, vaciar, diagramaAcorde, botonSonido } from './piezas.js';
import { casillas } from './figuras.js';
import { ACORDES } from '../dsp/notas.js';
import { leerAcorde, voicings, transponer, clavesDe, notasDeForma, formaEscrita } from '../dsp/voicings.js';
import { leerCifrado, mostrarAcorde, conBemoles, compasesDeHoja, compasesPorLineaDe } from '../dsp/cifrado.js';
import { metronomo, reproducir } from './reproductor.js';
import { animacion, animacionDeRitmo } from './animacion.js';
import { videoCancion, leerVideo, enlaceVideo } from './video.js';
import { acompanante } from './acompanante.js';
import { rutaAcorde, bonito } from './buscador.js';

const compasTxt = c => (c === 6 ? '6/8' : `${c}/4`);

// ---------- Mis cifrados (solo en este navegador) ----------
const CLAVE = 'gc-cifrados', MAX = 60, MAX_TEXTO = 30000;
export function misCifrados() {
  try { const v = JSON.parse(localStorage.getItem(CLAVE) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
function guardarTodos(lista) { try { localStorage.setItem(CLAVE, JSON.stringify(lista.slice(0, MAX))); return true; } catch { return false; } }
export const miCifrado = id => misCifrados().find(c => c.id === id) ?? null;
export function guardarCifrado({ id, titulo, artista, video, texto }) {
  const lista = misCifrados(), ahora = Date.now();
  const c = { id: id || ahora.toString(36) + Math.random().toString(36).slice(2, 6), titulo: titulo.slice(0, 120), artista: (artista || '').slice(0, 120), video: (video || '').slice(0, 300), texto: texto.slice(0, MAX_TEXTO), editado: ahora };
  const i = lista.findIndex(x => x.id === c.id);
  if (i >= 0) lista.splice(i, 1);
  lista.unshift(c);
  return guardarTodos(lista) ? c : null;
}
export function borrarCifrado(id) { guardarTodos(misCifrados().filter(c => c.id !== id)); }

// ---------- Un enlace pegado en lugar de la canción ----------
// La app no abre otras páginas: la letra de una canción nunca pasa por Guitar Challenge. De la dirección solo saca
// el sitio y, cuando se puede, el artista y la canción, para que el estudiante la abra, la copie y la pegue.
const SITIOS = [
  [/(^|\.)cifraclub\.com(\.br)?$/, '', p => p.slice(0, 2)],
  [/(^|\.)lacuerda\.net$/, '', p => p.slice(0, 2).map((s, i) => (i ? s.replace(/\.s?html?$/, '').replace(/-\d+$/, '') : s))],
  [/(^|\.)ultimate-guitar\.com$/, 'Ultimate Guitar', p => (p[0] === 'tab' ? p.slice(1, 3) : p.slice(0, 2))
    .map((s, i) => (i ? s.replace(/-(chords|tabs?|ukulele|bass|power)(-\d+)?$/, '').replace(/-\d+$/, '') : s))]
];
const nombreDe = s => { try { s = decodeURIComponent(s || ''); } catch {} return s.replace(/[-_]+/g, ' ').trim().replace(/(^|\s)\p{L}/gu, m => m.toUpperCase()); };
// { url, sitio, artista, titulo, video } si el texto es solo una dirección web; null si es otra cosa
export function enlacePegado(texto) {
  const t = String(texto || '').trim();
  if (!/^(https?:\/\/|www\.)\S+$/i.test(t)) return null;
  let u; try { u = new URL(/^https?:/i.test(t) ? t : 'https://' + t); } catch { return null; }
  if (leerVideo(u.href)) return { url: u.href, sitio: /vimeo/.test(u.hostname) ? 'Vimeo' : 'YouTube', artista: '', titulo: '', video: true };
  const host = u.hostname.replace(/^www\./, ''), s = SITIOS.find(([re]) => re.test(host));
  const p = u.pathname.split('/').filter(Boolean), [a, c] = s && p.length >= 2 ? s[2](p) : [];
  return { url: u.href, sitio: s ? s[1] : host, artista: c ? nombreDe(a) : '', titulo: c ? nombreDe(c) : '', video: false };
}
// Lo que se pegó en el buscador del cancionero viaja a «Pega tu cifrado» (en memoria: no se guarda en ningún lado)
let enlacePendiente = null;
export const pegarDesdeEnlace = e => { enlacePendiente = e || null; };
// El aviso para un enlace: qué hacer con él y el botón para abrirlo en otra pestaña
export function avisoEnlace(e, { conPegar = false, alPegar } = {}) {
  if (e.video) return h('div.can-enlace', { role: 'status' },
    h('p', h('b', `Eso es el enlace de un video de ${e.sitio}.`), ' Para tocar una canción, pega su cifrado; el video va en su propio campo y suena junto a la guía.'),
    conPegar ? h('div.fila', h('a.btn.primario', { href: '#/cancionero/pegar', onclick: alPegar }, 'Pega tu cifrado con este video')) : null);
  const cual = e.titulo ? `«${e.titulo}»${e.artista ? ` de ${e.artista}` : ''}` : 'la canción';
  return h('div.can-enlace', { role: 'status' },
    h('p', h('b', `Eso es un enlace${e.sitio ? ` de ${e.sitio}` : ''}, no la canción.`), ' La app no abre otras páginas: ',
      `abre ${cual}, selecciona la canción completa con sus acordes, cópiala y pégala ${conPegar ? 'en «Pega tu cifrado»' : 'aquí, en el cuadro del cifrado'}.`),
    h('div.fila',
      h('a.btn', { href: e.url, target: '_blank', rel: 'noopener noreferrer' }, `Abrir en ${e.sitio || 'otra pestaña'}`, h('span.ico-caja', { 'aria-hidden': 'true' }, ' ↗'))));
}

// Preferencias de lectura (tamaño y velocidad), las mismas para todas las canciones
const PREF = 'gc-cancion-pref';
const leerPref = () => { try { return { tam: 1, vel: 4, ...JSON.parse(localStorage.getItem(PREF) || '{}') }; } catch { return { tam: 1, vel: 4 }; } };
const guardarPref = p => { try { localStorage.setItem(PREF, JSON.stringify(p)); } catch {} };

// ---------- Patrón de rasgueo ----------
const ICONO = {
  D: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 3v34M4 28l8 10 8-10"/></svg>',
  U: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 41V7M4 16l8-10 8 10"/></svg>',
  A: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 27V7M4 16l8-10 8 10"/><circle cx="12" cy="37" r="4.5"/></svg>',
  R: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 13v24M5 29l7 9 7-9"/></svg>'
};
const NOMBRE_GOLPE = { D: 'abajo', U: 'arriba', A: 'arriba con las cuerdas al aire', X: 'golpe apagado', B: 'bajo del acorde', R: 'resto del acorde', P: 'cuerdas 3 y 2', L: 'bajo al aire', Q: 'segundo bajo', ...Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => [n, `cuerda ${n}`])), _: 'la mano pasa sin tocar' };
export const LEYENDA = [['D', '↓', 'abajo'], ['U', '↑', 'arriba'], ['A', '↑○', 'arriba con las cuerdas al aire'], ['P', '3·2', 'puntea las cuerdas 3 y 2'], ['X', '✕', 'golpe apagado'], ['B', 'B', 'bajo del acorde'], ['R', 'R', 'resto del acorde'], ['123456', '1 a 6', 'solo esa cuerda del acorde'], ['L', '○', 'el bajo, con la cuerda al aire'], ['Q', 'B2', 'segundo bajo: la quinta del acorde']];
export function patronDibujo(patron, compas) {
  const ver = casillas(patron, compas);
  return h('ol.can-patron', { 'aria-label': 'Patrón de rasgueo: ' + [...patron].map(x => NOMBRE_GOLPE[x] || x).join(', ') },
    ver.map(({ letra: x, s: k, cuenta }) => h('li.can-golpe' + (x === '_' ? '.nada' : '') + (k % (compas === 6 ? 3 : patron.length === 16 ? 4 : 2) === 0 ? '.tiempo' : ''), { 'aria-hidden': 'true' },
      h('span.can-golpe-ico', ICONO[x] ? { html: ICONO[x] } : null, { X: '✕', B: 'B', Q: 'B2', P: '3·2', L: '○', _: '·' }[x] ?? (/[1-6]/.test(x) ? x : null)),
      x === 'R' ? h('span.can-golpe-letra', 'R') : null,
      h('span.can-golpe-cuenta', cuenta))));
}

// ---------- Página ----------
// d: { titulo, fuente, tono?, capo?, compas?, bpm?, patron?, ritmo?, consejos?, texto, nivel?, idioma?,
//      propia?: { id } (mi cifrado), curso?: { slug, id } (pieza del curso con el mismo título),
//      ritmos?: [{ patron, acentos, piano, maracas } por parte] (si la canción cambia de rasgueo según la parte; patron puede ser una lista, uno por compás),
//      adelanto?: casillas que se adelanta el segundo acorde de un compás,
//      corto?: parte de la casilla que suena cada golpe antes de que la mano lo apague (bolero),
//      formas?: { G: '320033', C: ['x32010', 'x32030'] } (cómo se pisa un acorde en esta canción; en lista, una por golpe del compás),
//      voz?: promesa del tarareo de la canción, o de null si no hay,
//      comercial?: { autores, genero, transcrito, inicios: [segundos o null por parte] } (cifrado comercial, sin letra) }
export function paginaGuia(ctx, d) {
  const s = ctx?.sonido;
  const hoja = leerCifrado(d.texto);
  // Lo escrito son las formas que se pisan con la cejilla del cifrado (capo0); lo que suena está capo0 semitonos más arriba
  const capo0 = d.capo ?? hoja.capo ?? 0;
  const tono0 = d.tono || hoja.acordes[0] || hoja.tono || null;   // forma de referencia para nombrar el tono
  const pref = leerPref();
  let semis = 0, capo = capo0, simple = false, tam = pref.tam, vel = pref.vel;
  let desplazando = false, raf = 0, ultimoT = 0, resto = 0, metro = null, ritmoDemo = null;
  const limpiar = [];
  let acomp = null, vista = null;
  const botonAcomp = clase => h('button.btn.primario' + clase, { type: 'button', onclick: () => acomp?.abrir(0) }, 'Tocar conmigo');

  // Acorde que se ve: la forma que se pisa con la cejilla puesta. Acorde que suena: la forma más la cejilla
  const desplaz = () => semis - (capo - capo0);
  const forma = sim => mostrarAcorde(sim, desplaz(), { simple, bemoles: tono0 ? conBemoles(tono0, desplaz()) : undefined });
  const suena = sim => mostrarAcorde(sim, semis + capo0, { simple, bemoles: tono0 ? conBemoles(tono0, semis + capo0) : undefined });
  const memoForma = new Map();
  // La forma propia de la canción vale mientras no se transporte ni se mueva la cejilla: después, la del buscador
  const formaPropia = (sim, golpe = 0) => { const fs = desplaz() === 0 && d.formas?.[sim]; return fs ? formaEscrita([].concat(fs).at(Math.min(golpe, [].concat(fs).length - 1))) : null; };
  const dibujoDe = (sim, golpe) => {
    const propia = formaPropia(sim, golpe);
    if (propia) return propia;
    if (memoForma.has(sim)) return memoForma.get(sim);
    const a = leerAcorde(sim), f = a ? voicings(a, 1)[0] ?? null : null;
    memoForma.set(sim, f);
    return f;
  };
  async function oirAcorde(sim) {
    const f = dibujoDe(sim);
    if (!s || !f) return;
    await s.preparar(); s.callar();
    s.rasgueoMidis(notasDeForma(f).map(n => ({ ...n, midi: n.midi + capo })), { separa: 0.03 });
    marcarDiagrama(sim);
  }

  // Video (se arma antes de la hoja: los botones de minuto de cada parte lo usan)
  const video = d.video ? videoCancion(d.video, d.titulo) : null;

  // ----- Hoja -----
  const hojaEl = h('div.cif-hoja', { style: `--cif-tam:${tam}` });
  const partesEls = [];
  function botonAcorde(sim, seg) {
    const f = forma(sim), a = leerAcorde(f);
    return h('button.cif-acorde', { type: 'button', 'data-acorde': f, 'data-seg': seg, 'aria-label': `Acorde ${a?.es || f}${s ? ', tócalo para oírlo' : ''}`, onclick: () => oirAcorde(f) }, bonito(f));
  }
  function linea(b, pb) {
    const p = h('p.cif-linea' + (b.segmentos.some(x => x.acorde) ? '.con-acordes' : ''), { 'data-pb': pb });
    for (const [i, sg] of b.segmentos.entries()) {
      if (!sg.acorde) { p.append(sg.texto); continue; }
      const f = forma(sg.acorde);
      // Bajo el acorde va la primera palabra (o el espacio sobre el que cae); el resto sigue como texto normal
      const m = /^(\s+|\S*)/.exec(sg.texto)[0], resto = sg.texto.slice(m.length);
      // Si el texto bajo el acorde es más corto que el acorde, se abre espacio para que no se pisen
      const corto = sg.texto.length <= f.length + 1;
      p.append(h('span.cif-anc', corto ? { style: `min-width:calc(${f.length}ch + .9em)` } : null, botonAcorde(sg.acorde, i), m || ' '), resto);
    }
    return p;
  }
  function pintarHoja() {
    vaciar(hojaEl); partesEls.length = 0;
    hoja.partes.forEach((pt, k) => {
      const ini = d.comercial?.inicios?.[k];
      const nombre = pt.nombre ? h('h3.cif-parte-nombre', pt.nombre) : null;
      const sec = h('section.cif-parte', { 'aria-label': pt.nombre || `Parte ${k + 1}` },
        ini != null && video ? h('div.cif-parte-cab', nombre, botonMinuto(ini, pt.nombre)) : nombre);
      for (const [j, b] of pt.bloques.entries()) {
        const pb = `${k}-${j}`;   // lo usa el acompañante para marcar lo que suena
        if (b.tipo === 'letra') sec.append(linea(b, pb));
        else if (b.tipo === 'acordes') sec.append(h('p.cif-solo-acordes', { 'data-pb': pb }, b.fichas.map((f, i) => f.acorde ? botonAcorde(f.acorde, i)
          : f.barra ? h('span.cif-barra', { 'aria-hidden': 'true' }, '|')
          : f.texto === '%' ? h('span.cif-nota.cif-repite', { 'data-seg': i, title: 'Repite el compás anterior', 'aria-label': 'repite el compás anterior' }, '%')
          : h('span.cif-nota', f.texto))));
        else if (b.tipo === 'tab') sec.append(h('pre.cif-tab', { tabindex: 0, 'aria-label': 'Tablatura' }, b.lineas.join('\n')));
        else if (b.tipo === 'texto') sec.append(h('p.cif-texto', { 'data-pb': pb }, b.texto));
        else sec.append(h('div.cif-espacio', { 'aria-hidden': 'true' }));
      }
      partesEls.push(sec); hojaEl.append(sec);
    });
  }

  // Minuto del video oficial donde empieza una parte (cifrados comerciales)
  const mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  function botonMinuto(t, nombre) {
    return h('button.cif-minuto', { type: 'button', 'aria-label': `Ver ${nombre || 'esta parte'} en el video oficial, desde ${mmss(t)}`, title: 'Ver en el video desde aquí', onclick: () => video?.ir(t) },
      h('span', { 'aria-hidden': 'true' }, '▶ '), mmss(t));
  }

  // ----- Partes (estructura) -----
  const estructura = h('ol.cif-estructura', { 'aria-label': 'Partes de la canción' });
  function pintarEstructura() {
    vaciar(estructura);
    hoja.partes.forEach((pt, k) => { if (pt.nombre) estructura.append(h('li', h('button.cif-ir', { type: 'button', onclick: () => (acomp?.activo() ? acomp.irAParte(k) : partesEls[k]?.scrollIntoView({ block: 'start', behavior: 'smooth' })) }, pt.nombre,
      d.comercial?.inicios?.[k] != null ? h('small.cif-ir-min', mmss(d.comercial.inicios[k])) : null))); });
    estructura.hidden = !estructura.children.length;
  }

  // ----- Diagramas -----
  const diagramas = h('ul.can-diagramas.cif-diagramas');
  function pintarDiagramas() {
    vaciar(diagramas);
    const vistos = new Set();
    for (const sim of hoja.acordes) {
      const f = forma(sim);
      if (vistos.has(f)) continue;
      vistos.add(f);
      const dib = dibujoDe(f), a = leerAcorde(f);
      diagramas.append(h('li.can-diag', { 'data-acorde': f },
        dib ? h('button.can-diag-boton', { type: 'button', 'aria-label': `Oír ${a?.es || f}`, title: 'Oír', html: diagramaAcorde({ ...dib, es: a?.es || f }, { compacto: true }), disabled: !s, onclick: () => oirAcorde(f) })
          : h('p.nota', 'Sin diagrama'),
        h('a.can-diag-nombre', { href: rutaAcorde(f) }, bonito(f))));
    }
  }
  function marcarDiagrama(f) {
    diagramas.querySelectorAll('.can-diag.marcado').forEach(x => x.classList.remove('marcado'));
    const li = [...diagramas.children].find(x => x.dataset.acorde === f);
    if (li) { li.classList.add('marcado'); li.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); }
  }

  // ----- Barra de herramientas -----
  const tonoTxt = h('output.cif-valor');
  const capoSel = h('select.campo.cif-capo', { 'aria-label': 'Cejilla (capo)', onchange: e => { capo = Number(e.target.value); repintar(); } },
    Array.from({ length: 10 }, (_, n) => h('option', { value: n }, n ? `Traste ${n}` : 'Sin cejilla')));
  const btnSimple = h('button.btn.mini.cif-alterna', { type: 'button', 'aria-pressed': 'false', onclick: () => { simple = !simple; repintar(); } }, 'Simplificar');
  const sugerencia = h('p.cif-sugerencia', { 'aria-live': 'polite' });
  const abiertas = new Set(Object.keys(ACORDES).filter(k => !/_c$/.test(k) && ACORDES[k].t.includes(0) && Math.max(...ACORDES[k].t) <= 3));
  const esAbierta = sim => { const a = leerAcorde(sim); return !!a && clavesDe(a).some(k => abiertas.has(k)); };
  function sugerirCapo() {
    const unicos = [...new Set(hoja.acordes.map(suena))];
    const abiertosCon = n => unicos.filter(x => esAbierta(transponer(x, -n))).length;
    const ahora = abiertosCon(capo);
    let mejor = capo, puntos = ahora;
    for (let n = 0; n <= 7; n++) { const p = abiertosCon(n); if (p > puntos) { puntos = p; mejor = n; } }
    // Solo vale la pena si ahorra de verdad: dos acordes abiertos más, o si hoy la mayoría no son abiertos
    return puntos - ahora >= 2 || (ahora < unicos.length / 2 && puntos > ahora) ? mejor : capo;
  }
  function pintarHerramientas() {
    const nota = tono0 ? suena(tono0) : null;
    tonoTxt.textContent = (semis ? `${semis > 0 ? '+' : '−'}${Math.abs(semis)}` : 'Original') + (nota ? ` · suena en ${bonito(nota)}` : '');
    btnMenos.disabled = semis <= -6; btnMas.disabled = semis >= 6;
    capoSel.value = String(capo);
    btnSimple.setAttribute('aria-pressed', String(simple));
    const sug = sugerirCapo();
    vaciar(sugerencia);
    if (sug !== capo) sugerencia.append(`Más fácil con cejilla en el traste ${sug}, con acordes abiertos. `, h('button.btn.mini', { type: 'button', onclick: () => { capo = sug; repintar(); } }, 'Usar'));
    else if (capo) sugerencia.append(`Pon la cejilla en el traste ${capo}: pisas las formas que ves y suena en el tono de arriba.`);
  }
  const btnMenos = h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Bajar un semitono', onclick: () => { semis--; repintar(); } }, '−');
  const btnMas = h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Subir un semitono', onclick: () => { semis++; repintar(); } }, '+');
  function repintar() { memoForma.clear(); pintarHerramientas(); pintarHoja(); pintarDiagramas(); pintarRitmo(); acomp?.refrescar(); }

  // Tamaño de la letra
  const cambiarTam = d => { tam = Math.max(0.8, Math.min(1.8, Math.round((tam + d) * 10) / 10)); hojaEl.style.setProperty('--cif-tam', tam); guardarPref({ tam, vel }); };

  // Desplazamiento automático
  const velTxt = h('output.cif-valor.corto');
  const btnDesplazar = h('button.btn.primario.cif-desplazar', { type: 'button', 'aria-pressed': 'false', onclick: () => (desplazando ? pararDesplazar() : desplazar()) }, 'Desplazar');
  // En el teléfono, un botón flotante para pausar o seguir sin volver arriba
  const btnFlotante = h('button.btn.primario.cif-flotante', { type: 'button', 'aria-pressed': 'false', onclick: () => (desplazando ? pararDesplazar() : desplazar()) }, 'Desplazar');
  const marcarDesplazar = on => [btnDesplazar, btnFlotante].forEach(b => { b.textContent = on ? 'Pausar' : 'Desplazar'; b.setAttribute('aria-pressed', String(on)); });
  const pintarVel = () => { velTxt.textContent = String(vel); };
  const cambiarVel = d => { vel = Math.max(1, Math.min(10, vel + d)); pintarVel(); guardarPref({ tam, vel }); };
  function desplazar() {
    desplazando = true; ultimoT = 0; resto = 0;
    marcarDesplazar(true);
    const paso = t => {
      if (!desplazando) return;
      if (ultimoT) {
        resto += (t - ultimoT) / 1000 * (4 + vel * 5);
        const px = Math.floor(resto);
        if (px) { resto -= px; window.scrollBy(0, px); }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) return pararDesplazar();
      }
      ultimoT = t; raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  }
  function pararDesplazar() { desplazando = false; cancelAnimationFrame(raf); marcarDesplazar(false); }
  limpiar.push(pararDesplazar);
  pintarVel();

  // Metrónomo
  const compas = d.compas ?? 4;
  let bpm = d.bpm ?? 80;
  const bpmTxt = h('output.cif-valor.corto');
  const btnMetro = h('button.btn.mini.cif-alterna', { type: 'button', 'aria-pressed': 'false', disabled: !s, onclick: () => (metro ? pararMetro() : sonarMetro()) }, 'Metrónomo');
  async function sonarMetro() {
    if (!s) return;
    await s.preparar(); s.callar();
    metro = metronomo(s, { bpm, compas }, s.ahora + 0.15, 400, () => pararMetro());
    btnMetro.setAttribute('aria-pressed', 'true');
  }
  function pararMetro() { try { metro?.parar(); } catch {} metro = null; btnMetro.setAttribute('aria-pressed', 'false'); }
  const pintarBpm = () => { bpmTxt.textContent = `${Math.round(bpm)} ppm`; };
  const cambiarBpm = dl => { bpm = Math.max(30, Math.min(200, bpm + dl)); pintarBpm(); if (metro) { pararMetro(); sonarMetro(); } };
  limpiar.push(pararMetro);
  pintarBpm();

  const ancho = typeof matchMedia === 'function' && matchMedia('(min-width: 761px)').matches;
  const sinLetra = !!d.comercial, tamTxt = sinLetra ? 'Tamaño' : 'Letra';
  const mas = h('details.cif-mas', ancho ? { open: true } : null, h('summary', `${tamTxt}, desplazamiento y metrónomo`));
  const barra = h('div.cif-barra-herr', { role: 'toolbar', 'aria-label': 'Herramientas de la canción' },
    h('div.cif-grupo', h('span.cif-etiqueta', 'Tono'), btnMenos, tonoTxt, btnMas),
    h('label.cif-grupo', h('span.cif-etiqueta', 'Cejilla'), capoSel),
    h('div.cif-grupo', btnSimple),
    h('div.cif-grupo', botonAcomp('.mini')),
    mas);
  // En el teléfono, lo que no se usa a cada rato queda plegado
  mas.append(h('div.cif-mas-grupos',
    h('div.cif-grupo', { 'aria-label': sinLetra ? 'Tamaño del cifrado' : 'Tamaño de la letra' }, h('span.cif-etiqueta', tamTxt),
      h('button.btn.mini.can-paso', { type: 'button', 'aria-label': sinLetra ? 'Cifrado más pequeño' : 'Letra más pequeña', onclick: () => cambiarTam(-0.1) }, 'A−'),
      h('button.btn.mini.can-paso', { type: 'button', 'aria-label': sinLetra ? 'Cifrado más grande' : 'Letra más grande', onclick: () => cambiarTam(0.1) }, 'A+')),
    h('div.cif-grupo', btnDesplazar,
      h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Más lento', onclick: () => cambiarVel(-1) }, '−'), velTxt,
      h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Más rápido', onclick: () => cambiarVel(1) }, '+')),
    h('div.cif-grupo', btnMetro,
      h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Metrónomo más lento', onclick: () => cambiarBpm(-4) }, '−'), bpmTxt,
      h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Metrónomo más rápido', onclick: () => cambiarBpm(4) }, '+'))));

  // ----- Ritmo -----
  async function oirRitmo() {
    if (!s || !d.patron) return;
    try { ritmoDemo?.parar(); } catch {}
    const primero = leerAcorde(forma(hoja.acordes[0] || 'G'));
    const clave = (primero && clavesDe(primero).find(k => ACORDES[k])) || 'G';
    ritmoDemo = await reproducir(s, { ritmo: d.patron, compas, acorde: clave, bpm, compases: 2, corto: d.corto });
  }
  limpiar.push(() => { try { ritmoDemo?.parar(); } catch {} });

  // La misma animación de las lecciones: el patrón sobre los primeros acordes de la canción, con las formas que se pisan
  const claveDe = f => { const a = leerAcorde(f); return a ? clavesDe(a).find(k => ACORDES[k]) : null; };
  const ritmoCaja = h('div.cif-animacion');
  let anim = null;
  function pintarRitmo() {
    anim?.parar(); anim = null; vaciar(ritmoCaja);
    if (!d.patron || !d.bpm) return;
    const ks = [...new Set(hoja.acordes.map(x => claveDe(forma(x))).filter(Boolean))].slice(0, 4);
    const spec = animacionDeRitmo({ patron: d.patron, bpm: d.bpm, compas, acordes: ks });
    if (spec) { anim = animacion(spec); ritmoCaja.append(anim.el); }
  }
  limpiar.push(() => anim?.parar());

  const porCompas = ps => (ps.length === 1 ? patronDibujo(ps[0], compas) : [...new Set(ps)].filter(p => /[^_]/.test(p)).map(p => {   // un compás que solo deja sonar no se dibuja
    const ks = ps.flatMap((x, i) => (x === p ? [i + 1] : []));
    return [h('p.cif-compases', `${ks.length > 1 ? 'Compases' : 'Compás'} ${new Intl.ListFormat('es').format(ks.map(String))}`), patronDibujo(p, compas)];
  }));

  // Partes con otro rasgueo: un dibujo por patrón, con los nombres de las partes que lo llevan («Coro, Puente»). Si la parte
  // cambia de patrón en cada compás, un dibujo por cada uno, con sus compases.
  function otrosRitmos() {
    // «Verso 1» y «Verso 2» se leen «Verso» si llevan el mismo ritmo; si no, cada una va con su número
    const grupos = new Map(), base = i => (hoja.partes[i]?.nombre || '').replace(/ \d+$/, '');
    const nombre = i => (d.ritmos.every((r, j) => base(j) !== base(i) || String(r.patron) === String(d.ritmos[i].patron)) ? base(i) : hoja.partes[i].nombre);
    d.ritmos?.forEach((r, i) => { if (String(r.patron) !== d.patron) grupos.set(String(r.patron), (grupos.get(String(r.patron)) ?? new Set()).add(nombre(i))); });
    if (!grupos.size) return null;
    return h('div.cif-otros-ritmos', [...grupos].map(([patron, partes]) => h('div.cif-otro-ritmo', h('h3', `En ${new Intl.ListFormat('es').format([...partes])}`), porCompas(patron.split(',')))));
  }

  // ----- Tocar conmigo: el acompañante flotante, que toca la canción entera parte por parte -----
  const patronAcomp = d.patron || (compas === 3 ? 'D_DUDU' : 'D_DU_UDU');
  acomp = acompanante({
    s, hojaEl, compas, patron: patronAcomp, patrones: d.ritmos?.map(r => r.patron), acentos: d.ritmos?.map(r => r.acentos), pianos: d.ritmos?.map(r => r.piano), pianoNivel: d.pianoNivel, maracas: d.ritmos?.map(r => r.maracas), adelanto: d.adelanto, corto: d.corto,
    compases: compasesDeHoja(hoja, { porLinea: compasesPorLineaDe(compas, d.compasesPorLinea) }),
    partes: hoja.partes.map(pt => pt.nombre),
    bpm: () => bpm, cambiarBpm,
    forma, nombre: bonito, clave: claveDe,
    voz: d.voz, semis: () => semis,
    aire: () => (desplaz() === 0 ? notasDeForma({ t: [0, 0, 0, 0, 0, 0] }).map(n => ({ ...n, midi: n.midi + capo })) : null),
    notas: (f, golpe) => { const v = dibujoDe(f, golpe); return v ? notasDeForma(v).map(n => ({ ...n, midi: n.midi + capo })) : []; },
    alAbrir: () => { pararDesplazar(); pararMetro(); try { ritmoDemo?.parar(); } catch {} vista?.classList.add('con-acomp'); },
    alCerrar: () => vista?.classList.remove('con-acomp')
  });
  limpiar.push(() => acomp.desmontar());

  // Aviso de los cifrados comerciales: quién transcribió, que la letra no se publica y de quién es la obra
  function avisoDerechos() {
    const url = enlaceVideo(d.video), mes = /^(\d{4})-(\d{2})$/.exec(d.comercial.transcrito || '');
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    return h('aside.cif-derechos', { 'aria-label': 'Derechos de la canción' },
      h('p', h('b', 'Cifrado del equipo de Guitar Challenge, revisado de oído'), mes ? ` (${MESES[Number(mes[2]) - 1]} de ${mes[1]})` : '', '. ',
        d.comercial.letraEn ? 'Aquí no se publica la letra: el botón la abre en Musixmatch, que tiene licencia para mostrarla. ' : 'Aquí no se publica la letra: escúchala en el video oficial. ',
        `«${d.titulo}» es obra de ${d.comercial.autores || d.fuente}; todos los derechos son de sus autores.`),
      h('p.cif-derechos-enlaces',
        d.comercial.letraEn ? h('a.btn.mini', { href: d.comercial.letraEn, target: '_blank', rel: 'noopener noreferrer' }, 'Ver la letra', h('span.bus-oculto', ' en Musixmatch (abre en otra pestaña)'), h('span', { 'aria-hidden': 'true' }, ' ↗')) : null,
        url ? h('a', { href: url, target: '_blank', rel: 'noopener' }, 'Ver el video oficial', h('span.bus-oculto', ' (abre en otra pestaña)')) : null));
  }

  // ----- Armado -----
  pintarHerramientas(); pintarHoja(); pintarEstructura(); pintarDiagramas(); pintarRitmo();
  const sinAcordes = !hoja.acordes.length;
  const datos = h('ul.can-datos',
    tono0 ? h('li', capo0 ? `Suena en ${bonito(mostrarAcorde(tono0, capo0))} · formas de ${bonito(tono0)}` : `Tono ${bonito(tono0)}`) : null,
    h('li', capo0 ? `Cejilla en el traste ${capo0}` : 'Sin cejilla'),
    d.compas ? h('li', `Compás ${compasTxt(d.compas)}`) : null,
    d.bpm ? h('li', `${Math.round(d.bpm)} ppm`) : null,
    hoja.afinacion ? h('li', `Afinación: ${hoja.afinacion}`) : null,
    h('li', `${new Set(hoja.acordes).size} acordes`));

  const cabecera = h('section.bus-banda.bus-cabecera.can-cabecera.can-cab-cancion' + (d.nivel ? `.metal-${['bronce', 'plata', 'oro', 'platino'][d.nivel - 1]}` : '.metal-bronce'), { 'aria-labelledby': 'cif-titulo' },
    h('div.ancho',
      h('a.can-volver', { href: '#/cancionero' }, '← Cancionero'),
      h('p.bus-antetitulo', d.propia ? 'Mi cifrado · guardado solo en este navegador'
        : d.comercial ? `Cifrado sin letra${d.comercial.genero ? ` · ${d.comercial.genero}` : ''}${d.nivel ? ` · para el nivel ${d.nivel}` : ''}`
        : `Canción completa con letra${d.nivel ? ` · para el nivel ${d.nivel}` : ''}`),
      h('h1', { id: 'cif-titulo' }, d.titulo),
      d.fuente ? h('p.can-fuente', d.fuente) : null,
      datos,
      d.comercial ? avisoDerechos() : null,
      h('div.fila.can-cab-acciones',
        d.curso ? h('a.btn.primario', { href: `#/l/${d.curso.id}/valida` }, 'Valídala con mi guitarra') : null,
        d.curso ? h('a.btn', { href: `#/cancionero/${d.curso.slug}` }, 'Ensáyala compás por compás') : null,
        d.propia ? h('a.btn', { href: `#/cancionero/pegar/${d.propia.id}` }, 'Editar') : null,
        d.propia ? h('button.btn.suave', { type: 'button', onclick: () => { if (confirm(`¿Borrar «${d.titulo}» de tus cifrados? No se puede deshacer.`)) { borrarCifrado(d.propia.id); location.hash = '#/cancionero'; } } }, 'Borrar') : null)));

  // Video: arriba de la columna derecha en escritorio; en el celular, antes del ritmo (la columna queda al final)
  const ranuraLado = h('div.cif-ranura-video'), ranuraArriba = h('div.cif-ranura-video');
  if (video) {
    const mq = typeof matchMedia === 'function' ? matchMedia('(min-width: 761px)') : null;
    const ubicar = () => (mq?.matches ?? true ? ranuraLado : ranuraArriba).append(video);
    ubicar(); mq?.addEventListener('change', ubicar);
    limpiar.push(() => mq?.removeEventListener('change', ubicar));
  }
  const lado = h('aside.can-lado.cif-lado',
    video ? ranuraLado : null,
    h('div.can-bloque', h('h2.can-h2', 'Acordes'), h('p.nota', s ? `Toca un acorde, en ${d.comercial ? 'el cifrado' : 'la letra'} o aquí, para oírlo.` : 'Elige con qué vas a sonar para oír los acordes.'), diagramas),
    d.consejos?.length ? h('div.can-bloque', h('h2.can-h2', 'Consejos'), h('ul.cif-consejos', d.consejos.map(c => h('li', c)))) : null);

  const cuerpo = h('section.bus-banda.can-cuerpo',
    h('div.ancho',
      barra, sugerencia,
      h('div.can-rejilla.cif-rejilla',
        h('div.can-principal',
          video ? ranuraArriba : null,
          d.patron ? h('section.cif-ritmo-bloque', { 'aria-labelledby': 'cif-ritmo-t' },
            h('div.cif-ritmo-cab', h('h2.can-h2', { id: 'cif-ritmo-t' }, 'Ritmo'), h('div.fila', s ? botonSonido('Oír el ritmo', oirRitmo) : null, botonAcomp('.mini'))),
            h('p.nota.cif-acomp-nota', '«Tocar conmigo» abre un acompañante flotante: toca la canción entera, parte por parte, marca la línea y el acorde que van y lleva la página.'),
            d.ritmo ? h('p.cif-ritmo', d.ritmo) : null,
            ritmoCaja, otrosRitmos(),
            h('ul.can-leyenda', LEYENDA.filter(([letras]) => [...letras].some(x => (d.patron + (d.ritmos?.map(r => r.patron).join('') ?? '')).includes(x))).map(([, sim, t]) => h('li', h('b', sim), ' ', t)))) : null,
          estructura,
          sinAcordes ? h('p.cif-aviso', 'No encontré acordes en este texto. Revisa que los acordes estén en su propia línea, encima de la letra, o entre corchetes: [Am].') : null,
          hojaEl,
          h('p.cif-fin', 'Fin de la canción.')),
        lado),
      btnFlotante));

  vista = h('div.bus-vista.can-vista.cif-vista' + (d.comercial ? '.cif-comercial' : ''), cabecera, cuerpo, acomp.el);
  return { el: vista, desmontar: () => limpiar.forEach(f => { try { f(); } catch {} }) };
}

// ---------- Pegar un cifrado ----------
export function vistaPegar(id) {
  const previo = id ? miCifrado(id) : null;
  // Si llega desde el buscador con un enlace, ya trae la canción, el artista o el video que se pueden leer de él
  const desde = previo ? null : enlacePendiente;
  enlacePendiente = null;
  const titulo = h('input.campo', { id: 'cif-titulo-campo', required: true, maxlength: 120, value: previo?.titulo || desde?.titulo || '', autocomplete: 'off' });
  const artista = h('input.campo', { id: 'cif-artista-campo', maxlength: 120, value: previo?.artista || desde?.artista || '', autocomplete: 'off' });
  const video = h('input.campo', { id: 'cif-video-campo', type: 'url', maxlength: 300, value: previo?.video || (desde?.video ? desde.url : ''), autocomplete: 'off', placeholder: 'https://youtu.be/…' });
  const texto = h('textarea.campo.cif-pegado', { id: 'cif-texto-campo', rows: 18, spellcheck: 'false', required: true, maxlength: MAX_TEXTO,
    placeholder: '[Intro] G D Em C\n\n[Verso]\nG              D\nLa letra va debajo de sus acordes\nEm             C\ntal como la copias del cancionero' });
  texto.value = previo?.texto || '';
  const aviso = h('p.cif-aviso-form', { role: 'status', 'aria-live': 'polite' });
  // Un enlace (pegado aquí o traído del buscador) se explica en su propio recuadro, encima del cuadro del cifrado
  const guiaEnlace = h('div.cif-guia-enlace');
  let enlaceVisto = '';
  const pintarEnlace = e => {
    const clave = e ? e.url : '';
    if (clave === enlaceVisto) return;
    enlaceVisto = clave;
    vaciar(guiaEnlace);
    if (e) guiaEnlace.append(avisoEnlace(e));
  };
  if (desde && !desde.video) pintarEnlace(desde);
  const resumen = () => {
    const e = enlacePegado(texto.value);
    if (e) {
      pintarEnlace(e);
      if (!e.video) {
        if (!titulo.value.trim() && e.titulo) titulo.value = e.titulo;
        if (!artista.value.trim() && e.artista) artista.value = e.artista;
      } else if (!video.value.trim()) video.value = e.url;
      aviso.textContent = '';
      return;
    }
    if (texto.value.trim() || !desde || desde.video) pintarEnlace(null);
    const r = leerCifrado(texto.value), n = r.acordes.length;
    aviso.textContent = !texto.value.trim() ? '' : n ? `Encontré ${n} acorde${n > 1 ? 's' : ''}${r.partes.filter(p => p.nombre).length ? ` y ${r.partes.filter(p => p.nombre).length} partes` : ''}${r.tono ? `, en tono de ${bonito(r.tono)}` : ''}${r.capo ? `, con cejilla en el traste ${r.capo}` : ''}.` : 'Todavía no encuentro acordes: deben ir en su propia línea, encima de la letra, o entre corchetes como [Am].';
    if (!titulo.value.trim()) titulo.placeholder = texto.value.trim().split('\n')[0].slice(0, 80) || 'Nombre de la canción';
  };
  texto.addEventListener('input', resumen);
  const enviar = e => {
    e.preventDefault();
    if (enlacePegado(texto.value)) { resumen(); texto.focus(); return; }
    const r = leerCifrado(texto.value);
    if (!r.acordes.length) { resumen(); texto.focus(); return; }
    const t = titulo.value.trim() || texto.value.trim().split('\n')[0].slice(0, 80) || 'Mi canción';
    const v = video.value.trim();
    if (v && !leerVideo(v)) { aviso.textContent = 'Esa dirección de video no es de YouTube ni de Vimeo. Déjala vacía o pega el enlace del video.'; video.focus(); return; }
    const c = guardarCifrado({ id: previo?.id, titulo: t, artista: artista.value.trim(), video: v, texto: texto.value });
    if (!c) { aviso.textContent = 'No pude guardarlo en este navegador (¿navegación privada o sin espacio?).'; return; }
    location.hash = '#/cancionero/mio/' + c.id;
  };
  resumen();
  return h('div.bus-vista.can-vista',
    h('section.bus-banda.bus-cabecera.can-cabecera', h('div.ancho',
      h('a.can-volver', { href: '#/cancionero' }, '← Cancionero'),
      h('h1', previo ? 'Editar mi cifrado' : 'Pega tu cifrado'),
      h('p.bus-lema', 'Copia una canción con sus acordes de tu cuaderno o de otra página y pégala aquí. La app la convierte en guía: transponer, cejilla, diagramas que suenan, metrónomo y desplazamiento automático.'))),
    h('section.bus-banda', h('div.ancho',
      h('form.cif-form', { onsubmit: enviar },
        h('div.cif-form-fila',
          h('label', { for: 'cif-titulo-campo' }, h('span', 'Canción'), titulo),
          h('label', { for: 'cif-artista-campo' }, h('span', 'Artista (opcional)'), artista),
          h('label', { for: 'cif-video-campo' }, h('span', 'Video en YouTube o Vimeo (opcional)'), video)),
        guiaEnlace,
        h('label', { for: 'cif-texto-campo' }, h('span', 'Cifrado'), texto),
        aviso,
        h('p.nota.cif-privado', 'Se guarda solo en este navegador: no se publica ni se envía a Guitar Challenge. Si borras los datos del navegador, se borra también.'),
        h('div.fila', h('button.btn.primario', { type: 'submit' }, previo ? 'Guardar cambios' : 'Ver como guía'), h('a.btn', { href: '#/cancionero' }, 'Cancelar'))))));
}
