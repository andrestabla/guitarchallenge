// Piezas comunes de las vistas de reto: arranque con cuenta atrás, guitarra simulada, tarjeta de resultado.
import { h, puas } from '../piezas.js';
import { partitura, medidas } from '../../motor/interprete.js';
import { tocar } from '../reproductor.js';
import { azar } from '../../dsp/sintesis.js';

// Cómo toca la guitarra simulada cuando la fuente es «sim»: 'bien' | 'errores' | 'no'
export const simulada = { modo: 'bien' };

// Versión con errores de una partitura: golpes tarde, notas equivocadas, golpes que faltan
export function conErrores(part, semilla = Date.now() % 1000) {
  const r = azar(semilla), ev = [];
  const grupos = new Map();
  part.eventos.forEach(e => { const k = Math.round(e.t * 20); (grupos.get(k) || grupos.set(k, []).get(k)).push(e); });
  for (const g of grupos.values()) {
    const x = r();
    if (x < 0.12) continue;                                            // falta
    const tarde = x < 0.3 ? 0.17 : 0, sube = x > 0.82 ? 1 : 0;
    g.forEach(e => ev.push({ ...e, t: e.t + tarde, midi: e.midi != null ? e.midi + sube : e.midi, curva: e.curva && x > 0.6 ? (t => e.curva(t) * 0.45) : e.curva }));
  }
  return { ...part, eventos: ev };
}

// Selector de la guitarra simulada (solo cuando es la fuente)
export function selectorSimulada(sonido) {
  if (sonido.fuente !== 'sim') return null;
  const opciones = [['bien', 'Toca bien'], ['errores', 'Toca con errores'], ['no', 'No toca']];
  const fila = h('div.sim-sel', { role: 'radiogroup', 'aria-label': 'Guitarra simulada' },
    h('span.sobre', 'Guitarra simulada'),
    opciones.map(([v, t]) => h('button.chip' + (simulada.modo === v ? '.vivo' : ''), { type: 'button', role: 'radio', 'aria-checked': String(simulada.modo === v),
      onclick: ev => { simulada.modo = v; fila.querySelectorAll('button').forEach(b => { const si = b === ev.currentTarget; b.classList.toggle('vivo', si); b.setAttribute('aria-checked', String(si)); }); } }, t)));
  return fila;
}

// Arranca un reto con tiempo: cuenta atrás con metrónomo, partitura simulada si toca, y devuelve el cuadro del primer tiempo.
// o: { momento, cfg, conMetronomo, cuenta, alFin }
export async function arrancar(sonido, reto, o = {}) {
  await sonido.preparar();
  const demo = o.momento === 'muestra';
  await sonido.demo(demo);
  const conTiempo = reto.bpm != null && ['cancion', 'pulso', 'melodia', 'creacion'].includes(reto.comprobador);
  const m = conTiempo ? medidas(reto) : null, cuenta = conTiempo ? (reto.cuentaAtras ?? 1) : 0;
  const t0 = sonido.ahora + 0.35 + (m ? cuenta * m.dBar : 0.3);
  let part = null;
  if (demo || (sonido.fuente === 'sim' && simulada.modo !== 'no')) {
    part = partitura(reto);
    if (!demo && simulada.modo === 'errores') part = conErrores(part);
  }
  const vacia = { eventos: [], duracion: m ? (Array.isArray(reto.compases) ? reto.compases.length : reto.compases ?? 0) * m.dBar : 0 };
  if (reto.comprobador === 'melodia' && m) vacia.duracion = partitura(reto).duracion;
  const toque = (part || conTiempo) ? tocar(sonido, part || vacia, t0, { sim: true, metronomo: conTiempo && o.conMetronomo !== false ? reto : null, cuenta }) : null;
  return { cuadro0: Math.round(t0 * sonido.ctx.sampleRate), t0, m, cuenta, latencia: demo ? 0 : sonido.latencia, parar: () => { toque?.parar(); if (demo) sonido.demo(false); } };
}

// Tarjeta de resultado
export function tarjeta({ aprobado, n, titulo, lineas = [], acciones = [], momento }) {
  return h('div.resultado' + (aprobado ? '.bien' : '.falta'), { role: 'status' },
    h('div.res-cab', aprobado && momento === 'valida' ? puas(n) : null, h('h3', titulo)),
    lineas.filter(Boolean).length ? h('ul.res-lineas', lineas.filter(Boolean).map(l => h('li', l))) : null,
    acciones.length ? h('div.fila', acciones) : null);
}
export const pct = x => `${Math.round(x * 100)} %`;
export const ms = s => `${Math.round(Math.abs(s) * 1000)} ms`;

// Botón grande de inicio con estado
export function botonEmpezar(texto, alPulsar) {
  return h('button.btn.primario.grande', { type: 'button', onclick: alPulsar }, h('span.ico', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5L7 4.5Z"/></svg>' }), texto);
}
export const textoInicio = momento => (momento === 'muestra' ? 'Ver la demostración' : momento === 'practica' ? 'Empezar a practicar' : 'Empezar el reto');
