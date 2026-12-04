// Reto «ubicar»: cada ítem pide tocar en tu guitarra la parte por la que se pregunta, y el micrófono lo comprueba.
// Práctica: intentos sin límite, con pista. Reto: dos intentos por ítem.
import { h, vaciar } from '../piezas.js';
import { figura } from '../figuras.js';
import { tocar } from '../reproductor.js';
import { nombreNota } from '../../dsp/notas.js';
import { ComprobadorUbicar, pasosDe, lugar, nombreCuerda } from '../../comprobadores/ubicar.js';
import { puasDe, margenSobre } from '../../comprobadores/comun.js';
import { tarjeta, botonEmpezar, textoInicio, simulada } from './comun.js';

const INTENTOS = 2;

// Qué toca la aplicación para un ítem (demostración y modo de prueba): bien, con un error (traste o cuerda vecina) o nada
function partituraSim(item, k, modo) {
  const pasos = pasosDe(item), ev = [];
  // con errores: los ítems impares fallan una vez y luego aciertan; uno de cada cuatro falla dos veces
  const intentos = modo !== 'errores' || k % 2 === 0 ? [true] : k % 4 === 3 ? [false, false] : [false, true];
  let t = 0.3;
  for (const p of pasos) {
    const n = p.nota, cuerda = 6 - n.cuerda, ultimo = p === pasos.at(-1);
    for (const bien of ultimo ? intentos : [true]) {
      if (p.tipo === 'gira') { ev.push({ t, midi: n.midi, cuerda, gan: 0.25, dur: 2.6, curva: x => (!bien || x < 0.5 ? 0 : Math.min(1, (x - 0.5) / 0.6) * 0.7) }); t += 2.8; continue; }
      ev.push({ t, midi: bien ? n.midi : n.midi + (p.tipo === 'traste' ? 1 : 5), cuerda, gan: 0.25 }); t += 1.6;
    }
  }
  return { eventos: ev, duracion: t };
}

export function montarUbicar(caja, { cfg, momento, sonido, alResultado }) {
  const items = cfg.items, total = items.length;
  const minimo = Math.min(total, cfg.minimo ?? Math.ceil(total * 0.8));
  const practica = momento === 'practica';
  let i = 0, aciertos = 0, ch = null, toque = null, empezado = false;
  const raiz = h('div.quiz.ubicar');

  const parar = () => { ch?.detener(); ch = null; toque?.parar(); toque = null; };

  if (momento === 'muestra') {
    const q = items[0], pasos = pasosDe(q);
    const oir = async () => { parar(); await sonido.preparar(); toque = tocar(sonido, partituraSim(q, 0, 'bien'), sonido.ahora + 0.2, {}); };
    raiz.append(h('div.quiz-q.panel', h('p.sobre', 'Ejemplo resuelto'), q.fig ? h('div.quiz-fig', figura(q.fig)) : null, h('h3', q.p),
      h('ol.ub-pasos', pasos.map(p => h('li.hecho', textoPaso(p, true)))),
      h('div.fila', h('button.btn', { type: 'button', onclick: oir }, 'Escuchar cómo suena')),
      h('p.quiz-por', q.por)));
    caja.append(raiz);
    return parar;
  }

  function textoPaso(p, revelar) {
    if (p.tipo === 'gira') return revelar ? 'Mientras suena, gira un poco su clavija: la nota cambia. Después regrésala.' : 'Mientras suena, gira la parte que afina esa cuerda.';
    if (p.ref) return `Toca ${lugar(p.nota)}.`;
    if (p.tipo === 'traste') return revelar ? `Pisa el traste ${p.nota.traste} de ${nombreCuerda(p.nota.cuerda)} y tócala.` : 'Ahora pisa donde se pide y toca esa cuerda.';
    return revelar ? `Toca ${nombreCuerda(p.nota.cuerda)} al aire.` : 'Toca la cuerda que se pide, al aire.';
  }

  const pintar = async () => {
    parar(); vaciar(raiz);
    if (i >= total) return fin();
    const q = items[i], pasos = pasosDe(q);
    let intentos = 0, listo = false, aviso = 0;          // aviso: hasta cuándo se deja leer el último mensaje
    const lis = pasos.map(p => h('li', textoPaso(p, false)));
    const oido = h('p.ub-oido', { role: 'status', 'aria-live': 'polite' }, 'Escuchando…');
    const por = h('p.quiz-por', { hidden: true });
    const sig = h('button.btn.primario', { type: 'button', hidden: true, onclick: () => { i++; pintar(); } }, i + 1 < total ? 'Siguiente' : 'Ver resultado');
    const saltar = h('button.btn', { type: 'button', onclick: () => cerrarItem(false, 'Saltada. ') }, practica ? 'Saltar' : 'No la encuentro');
    const marcar = k => lis.forEach((li, j) => { li.classList.toggle('hecho', j < k); li.classList.toggle('ahora', j === k); });
    marcar(0);
    function cerrarItem(bien, prefijo) {
      if (listo) return; listo = true; parar();
      if (bien) aciertos++;
      lis.forEach((li, j) => { li.textContent = textoPaso(pasos[j], true); });
      marcar(pasos.length);
      por.hidden = false; por.textContent = prefijo + q.por; por.classList.toggle('bien', bien);
      saltar.hidden = true; sig.hidden = false; sig.focus();
      avance.querySelector('.num-tab').textContent = `${aciertos} correctas`;
    }
    const avance = h('div.quiz-avance', h('span', `${practica ? 'Ejercicio' : 'Reto'} ${i + 1} de ${total}`), h('span.num-tab', `${aciertos} correctas`), h('i', h('b', { style: `width:${(i / total) * 100}%` })));
    raiz.append(avance, h('div.quiz-q.panel', q.fig ? h('div.quiz-fig', figura(q.fig)) : null, h('h3', q.p),
      h('ol.ub-pasos', lis), oido, por, h('div.fila.fin', saltar, sig)));

    await sonido.preparar();
    ch = new ComprobadorUbicar(sonido.motor, q, {
      alCambiar: e => { if (!listo && e.frec && !e.terminado && performance.now() > aviso) oido.textContent = `Oigo ${nombreNota(69 + 12 * Math.log2(e.frec / 440))}…`; },
      alIntento: r => {
        if (listo) return;
        aviso = performance.now() + 2000;
        if (r.ok) {
          if (r.parcial) { marcar(r.paso + 1); oido.textContent = `${r.texto}. Sigue.`; return; }
          oido.textContent = `${r.texto}.`; return cerrarItem(true, 'Correcto. ');
        }
        intentos++;
        if (!practica && intentos >= INTENTOS) { oido.textContent = r.texto; return cerrarItem(false, `${r.texto} `); }
        oido.textContent = `${r.texto} ${practica ? 'Inténtalo otra vez.' : 'Te queda un intento.'}`;
        if (practica && intentos >= 2) { por.hidden = false; por.textContent = 'Pista: ' + q.por; por.classList.remove('bien'); }
      } });
    ch.iniciar();
    if (sonido.fuente === 'sim' && simulada.modo !== 'no') toque = tocar(sonido, partituraSim(q, i, simulada.modo), sonido.ahora + 0.4, { sim: true });
  };

  const fin = () => {
    const aprobado = aciertos >= minimo, n = puasDe(aprobado, margenSobre(aciertos / total, minimo / total));
    raiz.append(tarjeta({ aprobado, n, momento,
      titulo: practica ? `${aciertos} de ${total} encontradas` : aprobado ? `${aciertos} de ${total}: aprobado` : `${aciertos} de ${total}: ${minimo - aciertos === 1 ? 'te falta 1' : `te faltan ${minimo - aciertos}`}`,
      lineas: [practica ? 'Cuando las encuentres sin pistas, ve al reto: allí las preguntas son otras.' : `Se necesitan ${minimo} partes encontradas.`,
        !practica && !aprobado ? 'Vuelve a «Se practica» y repite.' : null],
      acciones: [h('button.btn', { type: 'button', onclick: () => { i = 0; aciertos = 0; pintar(); } }, 'Repetir')] }));
    alResultado?.({ aprobado, puas: n, puntaje: aciertos / total });     // en la práctica cuenta como ronda terminada
  };

  // Arranque: el primer ítem empieza a escuchar al pulsar
  const inicio = h('div.reto-vivo', h('div.reto-controles', h('div.fila', botonEmpezar(textoInicio(momento), () => { if (empezado) return; empezado = true; inicio.remove(); pintar(); }))),
    h('p.nota', 'Ten la guitarra puesta. No hace falta que esté afinada: la cuerda se reconoce por cómo suena y el traste se mide contra la cuerda al aire.'));
  caja.append(inicio, raiz);
  return parar;
}
