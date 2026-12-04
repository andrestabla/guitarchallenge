// Vistas de los retos que escuchan la altura de las notas: Nota (afinar, ubicar notas), Acorde (cuerda por cuerda o rasgueado)
// y Técnica (bend, vibrato, ligado, slide, palm mute, armónicos).
import { h, vaciar, diagramaAcorde } from '../piezas.js';
import { ACORDES, ORDINAL, nombreNota, leerNotas, frecAMidi } from '../../dsp/notas.js';
import { ComprobadorNota } from '../../comprobadores/nota.js';
import { ComprobadorAcorde } from '../../comprobadores/acorde.js';
import { ComprobadorTecnica } from '../../comprobadores/tecnica.js';
import { arrancar, tarjeta, botonEmpezar, textoInicio } from './comun.js';

// Esqueleto común: controles, lectura en vivo, resultado
function esqueleto(caja, sonido, momento, alEmpezar) {
  const vivo = h('div.lectura'), estado = h('p.estado-vivo', { role: 'status', 'aria-live': 'polite' }), final = h('div.final');
  const btn = botonEmpezar(textoInicio(momento), () => alEmpezar());
  const parar = h('button.btn', { type: 'button', hidden: true }, 'Detener');
  caja.append(h('div.reto-vivo', h('div.reto-controles', h('div.fila', btn, parar)), vivo, estado, final));
  return { vivo, estado, final, btn, parar };
}

// ───────── Nota ─────────
export function montarNota(caja, { cfg, momento, sonido, alResultado }) {
  const objetivos = leerNotas(cfg.notas).filter(n => !n.silencio);
  let ch = null, toque = null;
  const ui = esqueleto(caja, sonido, momento, empezar);
  const chips = objetivos.map(n => h('li', h('b', nombreNota(n.midi)), h('span', `${ORDINAL[6 - n.cuerda]} · traste ${n.traste}`)));
  const aguja = h('div.aguja', { html: `<svg viewBox="0 0 300 170" aria-hidden="true">
    <path d="M30 150a120 120 0 0 1 240 0" class="arco"/><path d="M128 33a120 120 0 0 1 44 0" class="arco-ok"/>
    ${[-50, -25, 0, 25, 50].map(c => { const a = (c / 50) * 70 * Math.PI / 180; return `<line x1="${150 + Math.sin(a) * 112}" y1="${150 - Math.cos(a) * 112}" x2="${150 + Math.sin(a) * 124}" y2="${150 - Math.cos(a) * 124}" class="marca-g"/>`; }).join('')}
    <line x1="150" y1="150" x2="150" y2="44" class="aguja-l"/><circle cx="150" cy="150" r="8" class="eje"/></svg>` });
  const lectura = h('div.afinador', h('div.af-nota', h('b', '–'), h('span', '')), aguja, h('div.sostener', h('i')));
  ui.vivo.append(h('ol.objetivos', chips), lectura);
  const pintar = e => {
    chips.forEach((c, k) => { c.classList.toggle('hecha', !!e.hechas[k]); c.classList.toggle('ahora', k === e.idx && !e.terminado); });
    const n = objetivos[e.idx];
    lectura.querySelector('.af-nota b').textContent = nombreNota(n.midi);
    lectura.querySelector('.af-nota span').textContent = e.cents == null ? (e.lejos ? `Suena ${e.lejos}: lejos` : 'Toca la nota') : `${e.cents > 0 ? '+' : ''}${Math.round(e.cents)} cents`;
    const ang = e.cents == null ? 0 : Math.max(-70, Math.min(70, e.cents / 50 * 70));
    aguja.querySelector('.aguja-l').setAttribute('transform', `rotate(${ang} 150 150)`);
    aguja.classList.toggle('en-punto', e.cents != null && Math.abs(e.cents) <= cfg.tolerancia);
    lectura.querySelector('.sostener i').style.width = `${e.sosten * 100}%`;
    ui.estado.textContent = e.terminado ? '' : e.cents == null ? `Toca ${nombreNota(n.midi)} en la ${ORDINAL[6 - n.cuerda]} cuerda${n.traste ? `, traste ${n.traste}` : ', al aire'}.`
      : Math.abs(e.cents) <= cfg.tolerancia ? 'Bien: mantenla sonando.' : e.cents < 0 ? 'Está baja: sube la afinación (aprieta la clavija).' : 'Está alta: baja la afinación.';
    if (e.terminado && e.resultado) fin(e.resultado);
  };
  function fin(r) {
    detener();
    ui.final.replaceChildren(tarjeta({ aprobado: true, n: r.puas, momento, titulo: momento === 'muestra' ? 'Así se valida' : 'Todas las notas, afinadas',
      lineas: [`La más desviada quedó a ${Math.round(r.peor)} cents.`, `Tiempo: ${Math.round(r.tiempo)} s.`],
      acciones: [h('button.btn', { type: 'button', onclick: empezar }, 'Repetir')] }));
    if (momento !== 'muestra') alResultado?.(r);
  }
  async function empezar() {
    detener(); ui.final.replaceChildren();
    const a = await arrancar(sonido, cfg, { momento }); toque = a;
    ch = new ComprobadorNota(sonido.motor, { tolerancia: 20, sostenido: 1, ...cfg }, pintar); ch.iniciar();
    ui.btn.hidden = true; ui.parar.hidden = false;
  }
  function detener() { ch?.detener(); ch = null; toque?.parar(); toque = null; ui.btn.hidden = false; ui.parar.hidden = true; }
  ui.parar.onclick = detener;
  return detener;
}

// ───────── Acorde ─────────
const MENSAJE_ACORDE = {
  ok: u => `Bien: sonó ${u.nombre}.`,
  otra: u => `Sonó ${u.nombre ?? 'otra nota'} en la ${ORDINAL[u.cuerda]} cuerda. Revisa qué dedo la pisa.`,
  apagada: u => `La ${ORDINAL[u.cuerda]} cuerda no sonó clara: pisa más cerca del traste y arquea los dedos.`,
  rapido: () => 'Más despacio: una cuerda a la vez, dejando que cada una suene.',
  'acorde-limpio': u => `¡${ACORDES[u.acorde]?.es ?? u.acorde} limpio!`,
  'acorde-repetir': () => 'Hubo una cuerda con problemas: repite el acorde desde la primera cuerda que suena.',
  'rasgueo-sucio': u => 'Revisa: ' + u.problemas.map(c => c.estado === 'sobra' ? `sonó la ${ORDINAL[c.cuerda]}, que lleva X` : c.estado === 'otra' ? `la ${ORDINAL[c.cuerda]} sonó ${nombreNota(c.sono)} (otro traste)` : `la ${ORDINAL[c.cuerda]} no sonó`).join('; ') + '. Arma el acorde otra vez y rasguea.',
  'rapido-rasgueo': () => 'Deja sonar el acorde un momento antes del siguiente golpe.'
};
const estadoCuerda = c => (c.estado === 'sobra' ? 'otra' : c.estado);
export function montarAcorde(caja, { cfg, momento, sonido, alResultado }) {
  let ch = null, toque = null;
  const ui = esqueleto(caja, sonido, momento, empezar);
  const diag = h('div.diag-vivo'), nombre = h('h3'), racha = h('div.racha'), lista = h('div.fila.acordes-reto', cfg.acordes.map(k => h('span.chip', k)));
  ui.vivo.append(h('div.acorde-vivo', diag, h('div', nombre, racha, lista)));
  let volver = 0;
  const pintarDiag = (k, cuerdas = [], i = -1) => {
    const est = {}; cuerdas.forEach((c, j) => { est[c.cuerda] = j === i ? 'actual' : c.estado === 'pendiente' ? '' : estadoCuerda(c); });
    diag.innerHTML = diagramaAcorde(k, { estados: est }); nombre.textContent = ACORDES[k]?.es ?? k;
  };
  pintarDiag(cfg.acordes[0]);
  const pintar = e => {
    clearTimeout(volver);
    const u0 = e.ultimo;
    if (cfg.rasgueo && u0 && (u0.estado === 'rasgueo-sucio' || u0.estado === 'acorde-limpio') && e.anterior) {
      // el resultado del rasgueo se ve un momento sobre el acorde tocado; después, el acorde que sigue
      pintarDiag(u0.acorde, e.anterior);
      volver = setTimeout(() => pintarDiag(e.acorde), 1800);
    } else pintarDiag(e.acorde, e.cuerdas, cfg.rasgueo ? -1 : e.i);
    racha.replaceChildren(h('span', 'Acordes limpios seguidos'), h('b.num-tab', `${e.racha} de ${e.meta}`), h('i', h('b', { style: `width:${Math.min(1, e.racha / e.meta) * 100}%` })));
    const u = e.ultimo;
    ui.estado.textContent = u ? MENSAJE_ACORDE[u.estado]?.(u) ?? '' : cfg.rasgueo ? `Arma ${ACORDES[e.acorde]?.es ?? e.acorde} y rasguéalo una vez, de la 6.ª a la 1.ª.` : `Toca la ${ORDINAL[e.cuerdas[e.i]?.cuerda ?? 0]} cuerda.`;
    if (e.terminado && e.resultado) fin(e.resultado);
  };
  function fin(r) {
    detener();
    ui.final.replaceChildren(tarjeta({ aprobado: true, n: r.puas, momento, titulo: momento === 'muestra' ? 'Así se valida' : 'Acordes limpios',
      lineas: [r.fallos ? `Repetiste ${r.fallos} ${r.fallos === 1 ? 'acorde' : 'acordes'} por alguna cuerda sucia.` : 'Sin un solo error.'],
      acciones: [h('button.btn', { type: 'button', onclick: empezar }, 'Repetir')] }));
    if (momento !== 'muestra') alResultado?.(r);
  }
  async function empezar() {
    detener(); ui.final.replaceChildren();
    toque = await arrancar(sonido, cfg, { momento });
    ch = new ComprobadorAcorde(sonido.motor, { ...cfg, racha: momento === 'muestra' ? Math.min(2, cfg.racha ?? 4) : cfg.racha }, pintar); ch.iniciar();
    ui.btn.hidden = true; ui.parar.hidden = false;
  }
  function detener() { clearTimeout(volver); ch?.detener(); ch = null; toque?.parar(); toque = null; ui.btn.hidden = false; ui.parar.hidden = true; }
  ui.parar.onclick = detener;
  return detener;
}

// ───────── Técnica ─────────
const NOMBRE_TEC = { bend: 'Bend', vibrato: 'Vibrato', ligado: 'Ligado', slide: 'Slide', palm: 'Palm mute', armonico: 'Armónico' };
const MOTIVO = {
  empieza: u => `Empezaste en otra nota (${u.cents > 0 ? '+' : ''}${u.cents} cents). Revisa el traste de salida.`,
  corto: u => `El bend no llegó: faltaron ${u.cents} cents. Empuja con dos o tres dedos juntos.`,
  largo: u => `Te pasaste ${u.cents} cents. Empuja menos.`,
  sostener: () => 'Llegaste, pero no sostuviste la nota arriba. Mantenla un momento.',
  'corto-tiempo': () => 'La nota duró muy poco. Déjala sonar más.',
  poco: u => `Vibrato muy pequeño (${u.cents} cents). Mueve más la cuerda.`,
  mucho: u => `Vibrato demasiado ancho (${u.cents} cents). Muévela menos.`,
  velocidad: u => `Velocidad de ${u.hz?.toFixed(1)} oscilaciones por segundo: busca entre 4 y 7.`,
  llega: () => 'La segunda nota no sonó clara. Golpea o arrastra con más decisión.',
  orden: () => 'Las notas salieron en el orden contrario.',
  salto: () => 'Saltaste de nota: en el slide el dedo se desliza sin levantarse.',
  suena: () => 'La nota siguió sonando: apoya el borde de la palma sobre las cuerdas, junto al puente.',
  pisada: () => 'Sonó la nota pisada: toca la cuerda apenas, justo encima del traste, sin hundirla.',
  otra: () => 'Sonó otra nota.'
};
export function montarTecnica(caja, { cfg, momento, sonido, alResultado }) {
  let ch = null, toque = null, raf = 0;
  const ui = esqueleto(caja, sonido, momento, empezar);
  const lienzo = h('canvas.pista-altura', { width: 900, height: 260, 'aria-label': 'Altura de la nota en el tiempo' });
  const cuenta = h('div.contador');
  ui.vivo.append(h('div.tecnica-vivo', h('div.tec-cab', h('b', NOMBRE_TEC[cfg.tipo]), h('span', `${cfg.desde}${cfg.hasta ? ' → ' + cfg.hasta : ''}`)), lienzo, cuenta));
  let ult = null;
  const dibujar = () => {
    const e = ch?.e, c = lienzo.getContext('2d'), W = lienzo.width, H = lienzo.height, css = getComputedStyle(lienzo);
    c.clearRect(0, 0, W, H);
    const base = e?.base ?? 60, meta = e?.meta ?? base, lo = Math.min(base, meta) - 2.5, hi = Math.max(base, meta) + 2.5, y = m => H - 20 - (m - lo) / (hi - lo) * (H - 40);
    c.font = '600 22px Montserrat, sans-serif'; c.lineWidth = 2;
    [[base, 'Sale'], meta !== base ? [meta, 'Llega'] : null].filter(Boolean).forEach(([m, t]) => {
      c.strokeStyle = css.getPropertyValue('--linea-2'); c.setLineDash([8, 8]); c.beginPath(); c.moveTo(0, y(m)); c.lineTo(W, y(m)); c.stroke(); c.setLineDash([]);
      c.fillStyle = css.getPropertyValue('--tinta-2'); c.fillText(`${t} · ${nombreNota(m)}`, 12, y(m) - 8);
    });
    if (e?.pista.length) {
      const tFin = e.pista.at(-1).t, x = t => W - (tFin - t) / 4 * W;
      c.strokeStyle = css.getPropertyValue('--vivo'); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath();
      let pluma = false;
      for (const p of e.pista) { if (p.midi == null || p.midi < lo - 3 || p.midi > hi + 3) { pluma = false; continue; } const X = x(p.t), Y = y(p.midi); if (!pluma) { c.moveTo(X, Y); pluma = true; } else c.lineTo(X, Y); }
      c.stroke();
    }
    raf = requestAnimationFrame(dibujar);
  };
  const pintar = e => {
    cuenta.replaceChildren(h('span', 'Intentos buenos'), h('b.num-tab', `${e.exitos} de ${e.meta_n}`), h('span.nota', e.intentos ? `${e.intentos} ${e.intentos === 1 ? 'intento' : 'intentos'}` : ''));
    if (e.ultimo !== ult) { ult = e.ultimo; ui.estado.textContent = ult ? (ult.ok ? '¡Bien hecho! Otra vez.' : MOTIVO[ult.motivo]?.(ult) ?? '') : ''; ui.estado.classList.toggle('bien', !!ult?.ok); }
    if (e.terminado && e.resultado) fin(e.resultado);
  };
  function fin(r) {
    detener();
    ui.final.replaceChildren(tarjeta({ aprobado: true, n: r.puas, momento, titulo: momento === 'muestra' ? 'Así se valida' : `${NOMBRE_TEC[cfg.tipo]} logrado`,
      lineas: [`${r.exitos} buenos en ${r.intentos} intentos.`], acciones: [h('button.btn', { type: 'button', onclick: empezar }, 'Repetir')] }));
    if (momento !== 'muestra') alResultado?.(r);
  }
  async function empezar() {
    detener(); ui.final.replaceChildren(); ult = null;
    toque = await arrancar(sonido, cfg, { momento });
    ch = new ComprobadorTecnica(sonido.motor, cfg, pintar); ch.iniciar();
    ui.btn.hidden = true; ui.parar.hidden = false; dibujar();
  }
  function detener() { cancelAnimationFrame(raf); ch?.detener(); toque?.parar(); toque = null; ui.btn.hidden = false; ui.parar.hidden = true; }
  ui.parar.onclick = () => { detener(); ch = null; };
  return () => { detener(); ch = null; };
}
export { frecAMidi };
