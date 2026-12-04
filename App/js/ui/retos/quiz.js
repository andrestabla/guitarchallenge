// Retos «saber» y «oido»: preguntas de opción múltiple, una a la vez, con la explicación al responder.
// Un ítem con `toca` se responde tocando en la guitarra (comprobadores/eco.js): práctica con intentos sin límite,
// reto con dos intentos. Mientras suena el ítem no se escucha, para que el parlante no responda por el estudiante.
// El sonido de cada ítem (también el del ejemplo resuelto) va sin metrónomo: en un reto de oído el clic
// acentuado del 1 delataría el compás y la cuenta de compases. Los «Así suena» de «Se enseña» sí lo llevan.
import { h, vaciar, botonSonido } from '../piezas.js';
import { figura } from '../figuras.js';
import { reproducir, tocar } from '../reproductor.js';
import { puasDe, margenSobre } from '../../comprobadores/comun.js';
import { ComprobadorEco, textoToca } from '../../comprobadores/eco.js';
import { golpe } from '../../motor/interprete.js';
import { leerNotas, nombreNota } from '../../dsp/notas.js';
import { tarjeta, simulada } from './comun.js';

const INTENTOS = 2;

// Lo que toca la aplicación como respuesta en el modo de prueba: bien, o con errores en los ítems impares
function respuestaSim(toca, k, modo) {
  const mal = modo === 'errores' && k % 2 === 1;
  if (toca.acorde) {
    const otro = (toca.entre ?? []).find(a => a !== toca.acorde) ?? 'Em';
    return { eventos: golpe(mal ? otro : toca.acorde, 'D', 0), duracion: 2 };
  }
  const n = leerNotas(toca.nota)[0];
  return { eventos: [{ t: 0, midi: n.midi + (mal ? 1 : 0), cuerda: 6 - n.cuerda, gan: 0.25 }], duracion: 2 };
}

export function montarQuiz(caja, { cfg, momento, sonido, alResultado }) {
  const items = cfg.comprobador === 'oido' ? cfg.items : cfg.preguntas, total = items.length;
  const minimo = Math.min(total, cfg.minimo ?? Math.ceil(total * 0.8));
  const practica = momento === 'practica';
  let i = 0, aciertos = 0, toque = null, ch = null, respuesta = null;
  const raiz = h('div.quiz');
  const simular = k => {
    if (!ch || sonido.fuente !== 'sim' || simulada.modo === 'no') return;
    respuesta?.parar(); respuesta = tocar(sonido, respuestaSim(items[k].toca, k, simulada.modo), sonido.ahora + 0.8, { sim: true });
  };
  // Con un ítem que se responde tocando, se deja de escuchar mientras suena y se vuelve a escuchar al terminar
  const oir = async son => {
    toque?.parar(); ch?.pausar();
    const k = i;
    toque = await reproducir(sonido, son, () => { if (ch && k === i) { ch.reanudar(0.5); simular(k); } }, { metronomo: false });
  };
  const parar = () => { toque?.parar(); toque = null; respuesta?.parar(); respuesta = null; ch?.detener(); ch = null; };

  if (momento === 'muestra') {
    // Una pregunta resuelta como ejemplo
    const q = items[0];
    raiz.append(h('div.quiz-q.panel',
      h('p.sobre', 'Ejemplo resuelto'), q.suena ? botonSonido('Escuchar', () => oir(q.suena)) : null,
      q.fig ? h('div.quiz-fig', figura(q.fig)) : null, h('h3', q.p),
      q.toca ? h('div.quiz-ops', h('div.op.ok', `Se responde tocando: ${textoToca(q.toca)}`))
        : h('div.quiz-ops', q.op.map((o, k) => h('div.op' + (k === q.ok ? '.ok' : '.apagada'), o))),
      h('p.quiz-por', q.por)));
    caja.append(raiz);
    return parar;
  }

  // Ítem que se responde tocando
  const pintarToca = async (q, avance) => {
    let intentos = 0, listo = false, aviso = 0;
    const oido = h('p.ub-oido', { role: 'status', 'aria-live': 'polite' }, q.suena ? 'Escucha y responde tocando.' : 'Escuchando…');
    const por = h('p.quiz-por', { hidden: true });
    const sig = h('button.btn.primario', { type: 'button', hidden: true, onclick: () => { i++; pintar(); } }, i + 1 < total ? 'Siguiente' : 'Ver resultado');
    const saltar = h('button.btn', { type: 'button', onclick: () => cerrar(false, 'Saltada. ') }, practica ? 'Saltar' : 'No lo sé');
    function cerrar(bien, prefijo) {
      if (listo) return; listo = true; parar();
      if (bien) aciertos++;
      por.hidden = false; por.textContent = `${prefijo}Respuesta: ${textoToca(q.toca)}. ${q.por}`; por.classList.toggle('bien', bien);
      saltar.hidden = true; sig.hidden = false; sig.focus();
      avance.querySelector('.num-tab').textContent = `${aciertos} correctas`;
    }
    raiz.append(avance, h('div.quiz-q.panel', q.suena ? h('div.fila', botonSonido('Escuchar', () => oir(q.suena)), h('span.nota', 'Puedes oírlo las veces que quieras.')) : null,
      q.fig ? h('div.quiz-fig', figura(q.fig)) : null, h('h3', q.p), h('p.nota', q.toca.acorde ? 'Responde rasgueando el acorde en tu guitarra.' : 'Responde tocando la nota en tu guitarra y déjala sonar.'),
      oido, por, h('div.fila.fin', saltar, sig)));
    await sonido.preparar();
    if (listo) return;
    ch = new ComprobadorEco(sonido.motor, q.toca, {
      octava: q.toca.octava ?? cfg.comprobador === 'oido',
      alCambiar: e => { if (!listo && e.frec && performance.now() > aviso) oido.textContent = `Oigo ${nombreNota(69 + 12 * Math.log2(e.frec / 440))}…`; },
      alIntento: r => {
        if (listo) return;
        aviso = performance.now() + 2000;
        if (r.nulo) { oido.textContent = r.texto; return; }
        if (r.ok) { oido.textContent = `${r.texto}.`; return cerrar(true, 'Correcto. '); }
        intentos++;
        if (!practica && intentos >= INTENTOS) { oido.textContent = `${r.texto}.`; return cerrar(false, `${r.texto}. `); }
        oido.textContent = `${r.texto}. ${practica ? 'Inténtalo otra vez.' : 'Te queda un intento.'}`;
        if (practica && intentos >= 2) { por.hidden = false; por.textContent = 'Pista: ' + q.por; por.classList.remove('bien'); }
        // en el modo de prueba de QA, la aplicación usa también el segundo intento
        if (intentos < INTENTOS) { const k = i; setTimeout(() => { if (!listo && k === i) simular(k); }, 1500); }
      } });
    ch.iniciar();
    if (q.suena) oir(q.suena); else simular(i);
  };

  const pintar = () => {
    parar(); vaciar(raiz);
    if (i >= total) return fin();
    const q = items[i];
    if (q.toca) return pintarToca(q, h('div.quiz-avance', h('span', `Pregunta ${i + 1} de ${total}`), h('span.num-tab', `${aciertos} correctas`), h('i', h('b', { style: `width:${(i / total) * 100}%` }))));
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
    raiz.append(tarjeta({ aprobado, n, momento, titulo: aprobado ? `${aciertos} de ${total}: aprobado` : `${aciertos} de ${total}: ${minimo - aciertos === 1 ? 'te falta 1' : `te faltan ${minimo - aciertos}`}`,
      lineas: [`Se necesitan ${minimo} respuestas correctas.`, aprobado ? null : 'Vuelve a leer «Se enseña» y repite.'],
      acciones: [h('button.btn', { type: 'button', onclick: () => { i = 0; aciertos = 0; pintar(); } }, 'Repetir')] }));
    alResultado?.({ aprobado, puas: n, puntaje: aciertos / total });
  };
  pintar();
  caja.append(raiz);
  return parar;
}
