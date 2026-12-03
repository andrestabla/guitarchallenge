// Retos «saber» y «oido»: preguntas de opción múltiple, una a la vez, con la explicación al responder.
// El sonido de cada ítem (también el del ejemplo resuelto) va sin metrónomo: en un reto de oído el clic
// acentuado del 1 delataría el compás y la cuenta de compases. Los «Así suena» de «Se enseña» sí lo llevan.
import { h, vaciar, botonSonido } from '../piezas.js';
import { figura } from '../figuras.js';
import { reproducir } from '../reproductor.js';
import { puasDe, margenSobre } from '../../comprobadores/comun.js';
import { tarjeta } from './comun.js';

export function montarQuiz(caja, { cfg, momento, sonido, alResultado }) {
  const items = cfg.comprobador === 'oido' ? cfg.items : cfg.preguntas, total = items.length;
  const minimo = Math.min(total, cfg.minimo ?? Math.ceil(total * 0.8));
  let i = 0, aciertos = 0, toque = null;
  const raiz = h('div.quiz');
  const oir = async son => { toque?.parar(); toque = await reproducir(sonido, son, null, { metronomo: false }); };

  if (momento === 'muestra') {
    // Una pregunta resuelta como ejemplo
    const q = items[0];
    raiz.append(h('div.quiz-q.panel',
      h('p.sobre', 'Ejemplo resuelto'), q.suena ? botonSonido('Escuchar', () => oir(q.suena)) : null,
      q.fig ? h('div.quiz-fig', figura(q.fig)) : null, h('h3', q.p),
      h('div.quiz-ops', q.op.map((o, k) => h('div.op' + (k === q.ok ? '.ok' : '.apagada'), o))),
      h('p.quiz-por', q.por)));
    caja.append(raiz);
    return () => toque?.parar();
  }

  const pintar = () => {
    vaciar(raiz);
    if (i >= total) return fin();
    const q = items[i];
    let respondida = false;
    const ops = h('div.quiz-ops');
    const por = h('p.quiz-por', { hidden: true });
    const sig = h('button.btn.primario', { type: 'button', hidden: true, onclick: () => { i++; pintar(); } }, i + 1 < total ? 'Siguiente' : 'Ver resultado');
    q.op.forEach((o, k) => ops.append(h('button.op', { type: 'button', onclick: ev => {
      if (respondida) return; respondida = true;
      const bien = k === q.ok; if (bien) aciertos++;
      ev.currentTarget.classList.add(bien ? 'ok' : 'mal');
      ops.children[q.ok].classList.add('ok');
      [...ops.children].forEach(b => { b.disabled = true; });
      por.hidden = false; por.textContent = (bien ? 'Correcto. ' : 'No. ') + q.por; por.classList.toggle('bien', bien);
      sig.hidden = false; sig.focus();
    } }, o)));
    raiz.append(
      h('div.quiz-avance', h('span', `Pregunta ${i + 1} de ${total}`), h('span.num-tab', `${aciertos} correctas`), h('i', h('b', { style: `width:${(i / total) * 100}%` }))),
      h('div.quiz-q.panel', q.suena ? h('div.fila', botonSonido('Escuchar', () => oir(q.suena)), h('span.nota', 'Puedes oírlo las veces que quieras.')) : null,
        q.fig ? h('div.quiz-fig', figura(q.fig)) : null, h('h3', q.p), ops, por, h('div.fila.fin', sig)));
    if (q.suena) oir(q.suena);
  };
  const fin = () => {
    const aprobado = aciertos >= minimo, n = puasDe(aprobado, margenSobre(aciertos / total, minimo / total));
    raiz.append(tarjeta({ aprobado, n, momento, titulo: aprobado ? `${aciertos} de ${total}: aprobado` : `${aciertos} de ${total}: te faltan ${minimo - aciertos}`,
      lineas: [`Se necesitan ${minimo} respuestas correctas.`, aprobado ? null : 'Vuelve a leer «Se enseña» y repite.'],
      acciones: [h('button.btn', { type: 'button', onclick: () => { i = 0; aciertos = 0; pintar(); } }, 'Repetir')] }));
    alResultado?.({ aprobado, puas: n, puntaje: aciertos / total });
  };
  pintar();
  caja.append(raiz);
  return () => toque?.parar();
}
