// Reto «señalar»: una foto real y la pregunta; se responde tocando en la pantalla la parte que se pide.
// Muestra: explorar la foto (toca cualquier parte y aparece su nombre). Práctica: intentos sin límite, pista al segundo error.
// Reto: un toque por pregunta; se marca la respuesta correcta.
import { h, vaciar } from '../piezas.js';
import { puasDe, margenSobre } from '../../comprobadores/comun.js';
import { FOTOS, zonaEn, acierta, metasDe, fotoDe } from '../../contenido/fotos.js';
import { tarjeta } from './comun.js';

const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}) => { const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); return el; };
const ANGOSTA = 560;            // por debajo de este ancho, la foto horizontal se muestra de pie
const conMayuscula = s => s[0].toUpperCase() + s.slice(1);

function forma(f, clase) {
  if (f.r) return svgEl('rect', { x: f.r[0], y: f.r[1], width: f.r[2], height: f.r[3], rx: 6, class: clase });
  if (f.c) return svgEl('circle', { cx: f.c[0], cy: f.c[1], r: f.c[2], class: clase });
  return svgEl('polygon', { points: f.p.join(' '), class: clase });
}

// Foto tocable. alTocar(zona | null, {x, y}). Devuelve { el, marcar(zona, clase), punto(x, y, clase), limpiar() }
function fotoTocable(foto, ancho, alTocar) {
  const de_pie = foto.girar && ancho < ANGOSTA;
  const W = foto.ancho, H = foto.alto;
  const svg = svgEl('svg', { viewBox: de_pie ? `0 0 ${H} ${W}` : `0 0 ${W} ${H}`, class: 'sn-svg' + (de_pie ? ' de-pie' : ''), role: 'img', 'aria-label': foto.alt });
  const g = svgEl('g', de_pie ? { transform: `translate(${H} 0) rotate(90)` } : {});
  const capa = svgEl('g', { class: 'sn-capa' });
  g.append(svgEl('image', { href: foto.src, width: W, height: H }), capa);
  svg.append(g);
  svg.addEventListener('click', ev => {
    const m = g.getScreenCTM(); if (!m) return;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    alTocar(zonaEn(foto, p.x, p.y), p);
  });
  const caja = h('div.sn-foto', svg);
  return {
    el: caja,
    marcar(z, clase) { const gz = svgEl('g', { class: `sn-zona ${clase}` }); z.formas.forEach(f => gz.append(forma(f))); capa.append(gz); return gz; },
    punto(p, clase) { capa.append(svgEl('circle', { cx: p.x, cy: p.y, r: Math.max(W, H) / 90, class: `sn-punto ${clase}` })); },
    limpiar() { vaciar(capa); }
  };
}

// Alternativa sin pantalla táctil ni ratón: la lista de partes de la foto
function lista(foto, alElegir) {
  return h('details.sn-lista', h('summary', '¿No puedes tocar la foto? Elige de una lista'),
    h('div.sn-ops', foto.zonas.map(z => h('button.btn.mini', { type: 'button', onclick: () => alElegir(z) }, conMayuscula(z.nombre)))));
}

export function montarSenalar(caja, { cfg, momento, alResultado }) {
  const items = cfg.items, total = items.length;
  const minimo = Math.min(total, cfg.minimo ?? Math.ceil(total * 0.8));
  const practica = momento === 'practica';
  const raiz = h('div.quiz.senalar');
  const ancho = () => caja.clientWidth || raiz.clientWidth || 800;
  let i = 0, aciertos = 0;

  if (momento === 'muestra') {
    // Explorar: cada foto del reto, con el nombre y la función de la parte tocada
    const ids = [...new Set(items.map(q => q.foto || cfg.foto))];
    let actual = ids[0];
    const zona = h('div.sn-explora.sn-barra', { role: 'status', 'aria-live': 'polite' }, h('p.sn-dice', 'Toca cualquier parte de la foto.'));
    const marco = h('div');
    const pintarFoto = () => {
      vaciar(marco);
      const f = FOTOS[actual];
      const ft = fotoTocable(f, ancho(), z => mostrar(z));
      const mostrar = z => { ft.limpiar(); vaciar(zona);
        if (!z) return zona.append(h('p.sn-dice', 'Ahí no hay ninguna parte. Toca sobre la guitarra.'));
        ft.marcar(z, 'ok'); zona.append(h('p.sn-dice', h('b', conMayuscula(z.nombre))), h('p', z.info)); };
      marco.append(ft.el, lista(f, mostrar));
    };
    raiz.append(h('div.quiz-q.panel', h('p.sobre', 'Explora la foto'),
      ids.length > 1 ? h('div.fila.sn-pestanas', ids.map(id => h('button.btn.mini', { type: 'button', 'aria-pressed': String(id === actual), onclick: ev => {
        actual = id; ev.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === ev.currentTarget))); vaciar(zona); zona.append(h('p.sn-dice', 'Toca cualquier parte de la foto.')); pintarFoto();
      } }, FOTOS[id].titulo || id))) : null,
      marco, zona));
    caja.append(raiz);
    requestAnimationFrame(pintarFoto);
    return () => {};
  }

  const pintar = () => {
    vaciar(raiz);
    if (i >= total) return fin();
    const q = items[i], foto = fotoDe(q, cfg);
    let errores = 0, listo = false;
    const dice = h('p.sn-dice', { role: 'status', 'aria-live': 'polite' }, practica ? 'Toca la foto. Puedes intentarlo las veces que quieras.' : 'Toca la foto. Tienes un solo toque.');
    const por = h('p.quiz-por', { hidden: true });
    const sig = h('button.btn.primario', { type: 'button', hidden: true, onclick: () => { i++; pintar(); } }, i + 1 < total ? 'Siguiente' : 'Ver resultado');
    const mostrarla = h('button.btn', { type: 'button', hidden: !practica, onclick: () => cerrar(false, null) }, 'Muéstramela');
    const avance = h('div.quiz-avance', h('span', `${practica ? 'Ejercicio' : 'Pregunta'} ${i + 1} de ${total}`), h('span.num-tab', `${aciertos} correctas`), h('i', h('b', { style: `width:${(i / total) * 100}%` })));
    const correctas = foto.zonas.filter(z => metasDe(q).includes(z.id));

    function cerrar(bien, z) {
      listo = true;
      if (bien) aciertos++;
      if (!bien) correctas.forEach(c => ft.marcar(c, 'ok'));
      dice.textContent = bien ? `Correcto: ${z.nombre}.` : z ? `Tocaste ${z.nombre}. La respuesta está marcada en verde.` : 'La respuesta está marcada en verde.';
      dice.className = 'sn-dice ' + (bien ? 'bien' : 'mal');
      por.hidden = false; por.textContent = q.por; por.classList.toggle('bien', bien);
      mostrarla.hidden = true; sig.hidden = false; sig.focus({ preventScroll: true });
      avance.querySelector('.num-tab').textContent = `${aciertos} correctas`;
      dice.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    const responder = (z, p) => {
      if (listo) return;
      if (!z) { dice.textContent = 'Ahí no hay ninguna parte. Toca sobre la foto.'; dice.className = 'sn-dice'; return; }
      ft.limpiar();
      const bien = acierta(q, z);
      ft.marcar(z, bien ? 'ok' : 'mal'); if (p) ft.punto(p, bien ? 'ok' : 'mal');
      if (bien || !practica) return cerrar(bien, z);
      errores++;
      dice.textContent = `Eso es ${z.nombre}. Busca otra vez.`; dice.className = 'sn-dice mal';
      if (errores >= 2) { por.hidden = false; por.textContent = 'Pista: ' + q.por; por.classList.remove('bien'); }
    };
    const ft = fotoTocable(foto, ancho(), responder);
    raiz.append(avance, h('div.quiz-q.panel', h('h3', q.p), ft.el, h('div.sn-barra', h('p.sn-q', q.p), dice), por, lista(foto, z => responder(z, null)), h('div.fila.fin', mostrarla, sig)));
  };

  const fin = () => {
    const aprobado = aciertos >= minimo, n = puasDe(aprobado, margenSobre(aciertos / total, minimo / total));
    raiz.append(tarjeta({ aprobado, n, momento,
      titulo: practica ? `${aciertos} de ${total} encontradas` : aprobado ? `${aciertos} de ${total}: aprobado` : `${aciertos} de ${total}: ${minimo - aciertos === 1 ? 'te falta 1' : `te faltan ${minimo - aciertos}`}`,
      lineas: [practica ? 'En el reto las preguntas son otras: te piden la parte por lo que hace o por dónde está.' : `Se necesitan ${minimo} respuestas correctas.`,
        !practica && !aprobado ? 'Vuelve a «Se enseña» y a «Se practica», y repite.' : null],
      acciones: [h('button.btn', { type: 'button', onclick: () => { i = 0; aciertos = 0; pintar(); } }, 'Repetir')] }));
    alResultado?.({ aprobado, puas: n, puntaje: aciertos / total });
  };
  caja.append(raiz);
  requestAnimationFrame(pintar);           // con la caja ya en la página, para saber su ancho
  return () => {};
}
