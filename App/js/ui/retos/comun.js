// Piezas comunes de las vistas de reto: arranque con cuenta atrás, modo de prueba, tarjeta de resultado.
import { h, puas } from '../piezas.js';
import { icono } from '../iconos.js';
import { partitura, medidas, pista } from '../../motor/interprete.js';
import { tocar, clicsMetronomo } from '../reproductor.js';
import { azar } from '../../dsp/sintesis.js';

// Modo de prueba (solo QA, desde la consola con gc.qa; no está en la interfaz): cómo toca la aplicación
// los retos cuando la fuente es «sim»: 'bien' | 'errores' | 'no', y en los retos de rasgueo (canción y pulso) los
// errores típicos: 'sin-subidas' (solo las bajadas), 'huecos' (toca donde la mano pasa por el aire) y 'liso' (X con notas)
export const simulada = { modo: 'bien' };
const RASGUEO = {
  'sin-subidas': p => p.replaceAll('U', '_'),
  huecos: p => [...p].map((l, s) => (l === '_' ? (s % 2 ? 'U' : 'D') : l)).join(''),
  liso: p => p.replaceAll('X', 'D')
};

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

// Arranca un reto con tiempo: cuenta atrás con metrónomo, la partitura si toca la aplicación (demostración o modo de prueba), y devuelve el cuadro del primer tiempo
// y la latencia (número, o función que la mide con la cuenta atrás: ver conLatencia en comprobadores/comun.js).
// o: { momento, conMetronomo, pista } · pista: suena la progresión del reto de fondo (fuera de lo que oye el comprobador). En la demostración suena siempre.
export async function arrancar(sonido, reto, o = {}) {
  await sonido.preparar();
  await sonido.revivirMicrofono?.().catch(() => {});
  const demo = o.momento === 'muestra';
  await sonido.demo(demo);
  const conTiempo = reto.bpm != null && ['cancion', 'pulso', 'melodia', 'creacion'].includes(reto.comprobador);
  const m = conTiempo ? medidas(reto) : null, cuenta = conTiempo ? (reto.cuentaAtras ?? 1) : 0;
  const t0 = sonido.ahora + 0.35 + (m ? cuenta * m.dBar : 0.3);
  let part = null;
  if (demo || (sonido.fuente === 'sim' && simulada.modo !== 'no')) {
    const variar = !demo && RASGUEO[simulada.modo] && reto.patron && ['cancion', 'pulso'].includes(reto.comprobador) ? RASGUEO[simulada.modo] : null;
    part = partitura(variar ? { ...reto, patron: variar(reto.patron) } : reto);
    if (!demo && simulada.modo === 'errores') part = conErrores(part);
  }
  const vacia = { eventos: [], duracion: m ? (Array.isArray(reto.compases) ? reto.compases.length : reto.compases ?? 0) * m.dBar : 0 };
  if (reto.comprobador === 'melodia' && m) vacia.duracion = partitura(reto).duracion;
  const toque = (part || conTiempo) ? tocar(sonido, part || vacia, t0, { sim: true, metronomo: conTiempo && o.conMetronomo !== false ? reto : null, cuenta }) : null;
  const fondo = m && reto.progresion && (demo ? reto.comprobador === 'melodia' || reto.requisitos?.escala : o.pista)
    ? tocar(sonido, pista(reto, Math.ceil((part ?? vacia).duracion / m.dBar - 0.01)), t0) : null;
  // Con micrófono y metrónomo, la latencia se mide con los clics de la cuenta atrás, justo antes de empezar (es una función)
  const sr = sonido.ctx.sampleRate, clics = conTiempo && cuenta && !demo && o.conMetronomo !== false && sonido.fuente === 'mic'
    ? clicsMetronomo(reto, t0 - cuenta * m.dBar, Math.round(cuenta * m.pulsosPorCompas)).map(c => Math.round(c.t * sr)) : null;
  return { cuadro0: Math.round(t0 * sr), t0, m, cuenta, latencia: demo ? 0 : clics ? () => sonido.latenciaConClics(clics) : sonido.latencia, parar: () => { toque?.parar(); fondo?.parar(); if (demo) sonido.demo(false); } };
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
  return h('button.btn.primario.grande', { type: 'button', onclick: alPulsar }, h('span.ico-caja', { html: icono('muestra') }), texto);
}
export const textoInicio = momento => (momento === 'muestra' ? 'Ver la demostración' : momento === 'practica' ? 'Empezar a practicar' : 'Empezar el reto');
