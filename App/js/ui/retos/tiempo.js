// Vistas de los retos con metrónomo: Canción y Pulso (rasgueo a tiempo), Melodía (punteo, escalas, riffs)
// y Creación (grabar, revisar requisitos y autoevaluarse).
import { h, vaciar } from '../piezas.js';
import { ACORDES, leerNotas, leerCompases, nombreNota } from '../../dsp/notas.js';
import { rejilla, notasConTiempo } from '../../motor/interprete.js';
import { ComprobadorCancion } from '../../comprobadores/cancion.js';
import { ComprobadorMelodia } from '../../comprobadores/melodia.js';
import { ComprobadorCreacion } from '../../comprobadores/creacion.js';
import { tablatura } from '../figuras.js';
import { arrancar, tarjeta, botonEmpezar, textoInicio, pct, ms } from './comun.js';

const ICONO = { D: '↓', U: '↑', X: '✕', B: 'B', R: 'R', _: '' };
const CUENTA = { 4: ['1', 'y', '2', 'y', '3', 'y', '4', 'y'], 3: ['1', 'y', '2', 'y', '3', 'y'], 6: ['1', '2', '3', '4', '5', '6'] };

function esqueleto(caja, sonido, momento, cfg, alEmpezar) {
  const vivo = h('div.lectura'), estado = h('p.estado-vivo', { role: 'status', 'aria-live': 'polite' }), final = h('div.final');
  const btn = botonEmpezar(textoInicio(momento), () => alEmpezar());
  const parar = h('button.btn', { type: 'button', hidden: true }, 'Detener');
  const datos = cfg.bpm ? h('div.fila.datos-tiempo', h('span.chip', `${cfg.bpm} ppm`), h('span.chip', cfg.compas === 6 ? '6/8' : `${cfg.compas ?? 4}/4`), cfg.patron ? h('span.chip', cfg.patron.replaceAll('_', '·')) : null, cfg.fuente ? h('span.chip', cfg.fuente) : null) : null;
  const cuenta = h('div.cuenta-atras', { hidden: true });
  caja.append(h('div.reto-vivo', h('div.reto-controles', h('div.fila', btn, parar), datos), h('div.escenario', vivo, cuenta), estado, final));
  return { vivo, estado, final, btn, parar, cuenta };
}
// Cuenta atrás grande mientras t < 0
function pintarCuenta(el, t, m) {
  if (t >= 0 || !m) { el.hidden = true; return; }
  const pulso = m.dBar / m.pulsosPorCompas, n = Math.ceil(-t / pulso);
  el.hidden = false; el.textContent = String(Math.min(m.pulsosPorCompas, n) === 0 ? 1 : m.pulsosPorCompas - n + 1);
}

// ───────── Canción y Pulso ─────────
export function montarCancion(caja, { cfg, momento, sonido, alResultado }) {
  const rj = rejilla(cfg), conAcordes = Array.isArray(cfg.compases), cuenta = CUENTA[rj.compas] || CUENTA[4];
  let ch = null, arr = null, raf = 0;
  const ui = esqueleto(caja, sonido, momento, cfg, empezar);
  const secciones = new Map((cfg.secciones || []).map(s => [s.desde, s.nombre]));
  const barras = rj.barras.map((acs, b) => {
    const slots = [...cfg.patron].map((l, s) => h('div.slot.' + (l === '_' ? 'vacio' : 'golpe'), h('i', ICONO[l]), h('span', cuenta[s] ?? '')));
    const oido = h('em');
    const el = h('div.barra-c', secciones.has(b) ? h('span.seccion', secciones.get(b)) : null,
      h('div.barra-cab', h('b', acs.length ? acs.map(k => k ?? '').join(' · ') || '' : '—'), oido), h('div.slots', { style: `--n:${rj.L}` }, slots));
    return { el, slots, oido };
  });
  const carril = h('div.carril', barras.map(b => b.el));
  ui.vivo.append(carril);
  const golpeSlot = g => barras[g.b]?.slots[g.s];
  let ultimaBarra = -1;
  const animar = () => {
    if (!arr) return;
    const t = sonido.ahora - arr.t0;
    pintarCuenta(ui.cuenta, t, rj);
    const b = Math.floor(t / rj.dBar), s = Math.floor((t - b * rj.dBar) / rj.dSlot);
    carril.querySelectorAll('.ahora').forEach(x => x.classList.remove('ahora'));
    if (t >= 0 && b < barras.length) {
      barras[b].el.classList.add('ahora'); barras[b].slots[s]?.classList.add('ahora');
      if (b !== ultimaBarra) { ultimaBarra = b; const el = barras[b].el; carril.scrollTo({ top: el.offsetTop - carril.offsetTop - 12, behavior: 'smooth' }); }
    }
    raf = requestAnimationFrame(animar);
  };
  const pintar = e => {
    e.golpes.forEach(g => {
      const el = golpeSlot(g); if (!el) return;
      el.classList.toggle('ok', g.estado === 'ok'); el.classList.toggle('falta', g.estado === 'falta');
      el.classList.toggle('tarde', g.estado === 'falta' && g.error > 0); el.classList.toggle('antes', g.estado === 'falta' && g.error < 0);
      el.classList.toggle('notas', !!g.conNotas);
    });
    e.huecos?.forEach(x => barras[x.b]?.slots[x.s]?.classList.toggle('tocado', x.tocado));
    if (conAcordes) {
      const porBarra = new Map();
      e.segmentos.forEach(sg => { if (sg.ok != null) (porBarra.get(sg.b) || porBarra.set(sg.b, []).get(sg.b)).push(sg); });
      porBarra.forEach((sgs, b) => {
        const bien = sgs.every(s => s.ok), br = barras[b];
        br.el.classList.toggle('bien', bien); br.el.classList.toggle('mal', !bien);
        br.oido.textContent = bien ? 'acorde correcto' : sgs.filter(s => !s.ok).map(s => (s.oido ? `sonó ${s.oido}` : 'sin acorde claro')).join(' · ');
      });
    }
    if (e.terminado && e.resultado) fin(e);
  };
  function fin(e) {
    const r = e.resultado, total = e.golpes.length;
    detener();
    const tarde = e.golpes.filter(g => g.estado === 'falta' && g.error > 0).length, antes = e.golpes.filter(g => g.estado === 'falta' && g.error < 0).length;
    const uR = cfg.umbralRitmo ?? cfg.umbral ?? 0.8;
    const lineas = [
      `Golpes a tiempo: ${r.golpesOk} de ${total} (${pct(r.ritmo)}). Se necesita ${pct(uR)}.`,
      r.totalSubidas && r.subidasOk < r.totalSubidas * uR ? `Subidas oídas: ${r.subidasOk} de ${r.totalSubidas}. Cada subida cuenta como un golpe: rózalas con la púa en las cuerdas agudas, sin detener la mano.` : null,
      r.huecosTocados > r.huecosMax ? `Tocaste ${r.huecosTocados} de los ${r.totalHuecos} huecos (se aceptan hasta ${r.huecosMax}). En los huecos la mano pasa por el aire sin tocar las cuerdas.` : null,
      r.conNotas ? `${r.conNotas} de ${r.totalChasquidos} chasquidos sonaron con notas${r.chasquidosOk < r.totalChasquidos * r.chasquidosMin ? `; al menos la mitad tiene que sonar seca` : ''}. Apaga las cuerdas: afloja la mano izquierda o apoya la palma.` : null,
      conAcordes ? `Acorde correcto en ${r.acordesOk} de ${r.totalAcordes} tramos (${pct(r.acordes)}). Se necesita ${pct(cfg.umbralAcordes ?? 0.75)}.` : null,
      tarde >= total / 2 ? `Casi todos los golpes llegaron tarde. Si usas audífonos inalámbricos, prueba con cable o con el parlante del equipo: así la aplicación mide su retraso con los clics de la cuenta.` : tarde >= 3 && tarde > antes ? `${tarde} golpes llegaron tarde: prepara el cambio de acorde antes del «uno».` : null,
      antes >= 3 && antes > tarde ? `${antes} golpes llegaron antes del pulso: escucha el clic y no te adelantes.` : null,
      r.golpesOk >= 4 && Math.abs(r.sesgo) >= 0.03 ? `En los golpes buenos llegas, en promedio, ${ms(r.sesgo)} ${r.sesgo > 0 ? 'tarde' : 'antes'}.` : null,
      r.extras > r.extrasMax ? (r.ritmo >= (cfg.umbralRitmo ?? cfg.umbral ?? 0.8) && r.acordes >= (conAcordes ? cfg.umbralAcordes ?? 0.75 : 0)
        ? `Los golpes a tiempo alcanzan, pero sonaron ${r.extras} golpes fuera del patrón y se aceptan hasta ${r.extrasMax}: por eso no se aprueba. Toca solo en las flechas y deja que la mano pase por el aire en los huecos.`
        : `Sonaron ${r.extras} golpes fuera del patrón (se aceptan hasta ${r.extrasMax}).`) : null
    ];
    ui.final.replaceChildren(tarjeta({ aprobado: r.aprobado, n: r.puas, momento, titulo: momento === 'muestra' ? 'Así se valida' : r.aprobado ? '¡A tiempo!' : 'Todavía no', lineas,
      acciones: [h('button.btn' + (r.aprobado ? '' : '.primario'), { type: 'button', onclick: empezar }, 'Otra vez')] }));
    if (momento !== 'muestra') alResultado?.(r);
  }
  async function empezar() {
    detener(); ui.final.replaceChildren(); ultimaBarra = -1;
    barras.forEach(b => { b.el.classList.remove('bien', 'mal'); b.oido.textContent = ''; b.slots.forEach(s => s.classList.remove('ok', 'falta', 'tarde', 'antes', 'notas', 'tocado')); });
    carril.scrollTo({ top: 0 });
    arr = await arrancar(sonido, cfg, { momento });
    ch = new ComprobadorCancion(sonido.motor, { ...cfg, latencia: arr.latencia }, pintar); ch.iniciar(arr.cuadro0);
    ui.btn.hidden = true; ui.parar.hidden = false; ui.estado.textContent = conAcordes ? 'Sigue la línea iluminada: el acorde va arriba, el golpe en cada flecha.' : 'Golpea en cada flecha, con el clic.';
    animar();
  }
  function detener() { cancelAnimationFrame(raf); ch?.detener(); ch = null; arr?.parar(); arr = null; ui.cuenta.hidden = true; ui.btn.hidden = false; ui.parar.hidden = true; carril.querySelectorAll('.ahora').forEach(x => x.classList.remove('ahora')); }
  ui.parar.onclick = detener;
  return detener;
}

// ───────── Melodía ─────────
export function montarMelodia(caja, { cfg, momento, sonido, alResultado }) {
  const rep = cfg.repeticiones ?? 1, texto = Array(rep).fill(cfg.notas).join(' ');
  const ns = leerNotas(texto), indices = ns.map((n, i) => (n.silencio ? null : i)).filter(i => i != null);
  const conTiempo = cfg.bpm != null;
  let ch = null, arr = null, raf = 0;
  const ui = esqueleto(caja, sonido, momento, cfg, empezar);
  const tab = tablatura(texto, { paso: 30 });
  const marca = (k, clase) => tab.querySelectorAll(`[data-i="${indices[k]}"]`).forEach(x => { x.classList.remove('ok', 'destiempo', 'otra', 'falta', 'actual'); if (clase) x.classList.add(clase); });
  // La tab sigue a la nota: cuando la melodía pasa a otra línea, esa línea sube, y debajo se ve la que viene
  const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  let lineaVista = null;
  const seguir = k => {
    const l = tab.querySelector(`[data-i="${indices[k]}"]`)?.closest('.tab-linea-c');
    if (!l || l === lineaVista) return;
    lineaVista = l;
    const hasta = l.nextElementSibling ?? l;
    if (l.offsetTop < tab.scrollTop || hasta.offsetTop + hasta.offsetHeight > tab.scrollTop + tab.clientHeight) tab.scrollTo({ top: l.offsetTop, behavior: suave });
  };
  ui.vivo.append(h('div.melodia-vivo', cfg.titulo ? h('p.sobre', cfg.titulo) : null, tab, h('div.fila.leyenda', h('span.l-ok', 'a tiempo'), conTiempo ? h('span.l-destiempo', 'a destiempo') : null, h('span.l-otra', 'otra nota'), conTiempo ? h('span.l-falta', 'no sonó') : null)));
  const { notas } = notasConTiempo(cfg);
  const animar = () => {
    if (!arr) return;
    const t = sonido.ahora - arr.t0;
    pintarCuenta(ui.cuenta, t, arr.m);
    if (!conTiempo) return;                                // a tu ritmo: la luz no corre con el reloj; espera a la nota (ver `pintar`)
    const k = notas.findIndex((n, j) => t >= n.t - 0.05 && (j === notas.length - 1 || t < notas[j + 1].t - 0.05));
    tab.querySelectorAll('.actual').forEach(x => x.classList.remove('actual'));
    if (k >= 0) seguir(k);
    if (k >= 0 && ch && ch.e.notas[k]?.estado === 'pendiente') tab.querySelectorAll(`[data-i="${indices[k]}"]`).forEach(x => x.classList.add('actual'));
    raf = requestAnimationFrame(animar);
  };
  const pintar = e => {
    e.notas.forEach((n, k) => marca(k, n.estado === 'pendiente' ? (!conTiempo && k === e.i ? 'actual' : null) : n.estado));
    if (!conTiempo && !e.terminado) seguir(e.i);
    const u = e.ultimo;
    ui.estado.textContent = !u ? (conTiempo ? 'Toca cada nota cuando llegue la luz.' : 'Toca la nota marcada; avanza cuando suene bien.')
      : u.estado === 'ok' ? 'Bien.' : u.estado === 'destiempo' ? 'Nota correcta, fuera de tiempo.' : u.estado === 'apagada' ? 'No sonó clara: pisa firme, cerca del traste.' : `Sonó ${u.nombre ?? 'otra nota'}.`;
    if (e.terminado && e.resultado) fin(e.resultado);
  };
  function fin(r) {
    detener();
    ui.final.replaceChildren(tarjeta({ aprobado: r.aprobado, n: r.puas, momento, titulo: momento === 'muestra' ? 'Así se valida' : r.aprobado ? '¡Melodía lograda!' : 'Todavía no',
      lineas: [`Notas bien: ${r.ok} de ${r.total}${r.conTiempo ? ` · a destiempo: ${r.destiempo}` : ''} · otra nota: ${r.otras}${r.conTiempo ? ` · no sonaron: ${r.faltan}` : ''}.`,
        `Puntaje ${pct(r.puntaje)}. Se necesita ${pct(cfg.umbral ?? 0.85)}.`,
        !r.conTiempo && r.repetidas ? `Repetiste ${r.repetidas} notas: cuentan solo las que salen al primer intento.` : null,
        r.conTiempo && r.ok >= 4 && Math.abs(r.sesgo) >= 0.03 ? `Llegas, en promedio, ${ms(r.sesgo)} ${r.sesgo > 0 ? 'tarde' : 'antes'}.` : null],
      acciones: [h('button.btn' + (r.aprobado ? '' : '.primario'), { type: 'button', onclick: empezar }, 'Otra vez')] }));
    if (momento !== 'muestra') alResultado?.(r);
  }
  async function empezar() {
    detener(); ui.final.replaceChildren();
    indices.forEach((_, k) => marca(k, null));
    lineaVista = null; tab.scrollTo({ top: 0 }); ui.vivo.scrollIntoView({ block: 'nearest', behavior: suave });
    arr = await arrancar(sonido, cfg, { momento });
    ch = new ComprobadorMelodia(sonido.motor, { ...cfg, latencia: arr.latencia }, pintar); ch.iniciar(arr.cuadro0);
    ui.btn.hidden = true; ui.parar.hidden = !conTiempo && false; ui.parar.hidden = false;
    if (!conTiempo) ui.parar.textContent = 'Terminar';
    animar();
  }
  function detener() {
    cancelAnimationFrame(raf);
    if (ch && !conTiempo && !ch.e.terminado && ch.e.i > 0) { const c = ch; ch = null; c.terminar(); }
    ch?.detener(); ch = null; arr?.parar(); arr = null; ui.cuenta.hidden = true; ui.btn.hidden = false; ui.parar.hidden = true;
  }
  ui.parar.onclick = detener;
  return () => { cancelAnimationFrame(raf); ch?.detener(); ch = null; arr?.parar(); arr = null; };
}

// ───────── Creación ─────────
export function montarCreacion(caja, { cfg, momento, sonido, alResultado }) {
  let ch = null, arr = null, raf = 0, grabacion = null, voz = null;
  const req = cfg.requisitos || {};
  const ui = esqueleto(caja, sonido, momento, cfg, empezar);
  const acordes = cfg.progresion && req.escala ? leerCompases(cfg.progresion) : null;
  const reqs = [
    req.acordesDe?.length ? `Acordes disponibles: ${req.acordesDe.join(' ')}` : null,
    req.minAcordes ? `Usa al menos ${req.minAcordes} acordes distintos` : null,
    req.escala ? `Notas de la escala ${req.escala.tonica} ${req.escala.tipo.replace('-', ' ')}${req.enEscala ? ` (${pct(req.enEscala)} dentro)` : ''}` : null,
    req.ritmoMin ? `Golpes a tiempo: ${pct(req.ritmoMin)}` : null,
    `Graba ${cfg.compases} compases a ${cfg.bpm} ppm`
  ].filter(Boolean);
  const barras = Array.from({ length: cfg.compases }, (_, b) => h('div.cr-barra', h('span', b + 1), acordes ? h('b', acordes[b % acordes.length].join(' ')) : null, h('em')));
  // La pista, si el reto se toca sobre una progresión: con parlante, el micrófono oiría la pista además de la guitarra
  const conPista = acordes && momento !== 'muestra' ? h('input', { type: 'checkbox' }) : null;
  ui.vivo.append(h('div.creacion-vivo', h('ul.requisitos', reqs.map(r => h('li', r))), h('div.cr-barras', barras),
    conPista ? h('label.check', conPista, h('span', 'Oír la pista mientras toco. ', h('small', 'Solo con audífonos: con parlante, el micrófono la oiría junto a tu guitarra.'))) : null));
  const animar = () => {
    if (!arr) return;
    const t = sonido.ahora - arr.t0;
    pintarCuenta(ui.cuenta, t, arr.m);
    const b = Math.floor(t / arr.m.dBar);
    barras.forEach((x, i) => { x.classList.toggle('ahora', i === b); x.classList.toggle('pasada', i < b); });
    raf = requestAnimationFrame(animar);
  };
  const pintar = e => {
    e.compases.forEach((c, b) => { barras[b].querySelector('em').textContent = c.oido ?? (c.ataques ? '·' : ''); });
    if (e.terminado && e.resultado) fin(e.resultado);
  };
  function fin(r) {
    grabacion = ch?.grabacion(); detener(false);
    const marcas = (cfg.lista || []).map(t => h('label.check', h('input', { type: 'checkbox', onchange: revisar }), h('span', t)));
    const enviar = h('button.btn.primario', { type: 'button', disabled: !!marcas.length || !r.aprobado, onclick: () => { alResultado?.(r); enviar.disabled = true; enviar.textContent = 'Guardado'; } }, 'Guardar mi creación');
    function revisar() { enviar.disabled = !r.aprobado || marcas.some(m => !m.querySelector('input').checked); }
    const escuchar = grabacion?.length ? h('button.btn', { type: 'button', onclick: () => { voz?.stop?.(); const b = sonido.ctx.createBuffer(1, grabacion.length, sonido.ctx.sampleRate); b.copyToChannel(grabacion, 0); voz = sonido.sonar(b, { gan: 1 }); } }, 'Escuchar mi toma') : null;
    ui.final.replaceChildren(tarjeta({ aprobado: r.aprobado, n: r.puas, momento,
      titulo: momento === 'muestra' ? 'Así se revisa una creación' : r.aprobado ? 'Requisitos cumplidos' : 'Falta algún requisito',
      lineas: r.chequeos.map(c => `${c.ok ? '✓' : '✗'} ${c.texto}: ${c.clave === 'acordes' ? `${(c.detalle || []).length} distintos (${(c.detalle || []).join(' ') || 'ninguno claro'})` : pct(Math.min(c.valor, 1))}`),
      acciones: [escuchar, h('button.btn', { type: 'button', onclick: empezar }, 'Grabar otra toma')] }),
      momento === 'muestra' || !marcas.length ? h('span') : h('div.autoevaluacion.panel', h('h3', 'Antes de guardar, revisa tu creación'), h('p.nota', 'Esto lo decides tú: marca solo lo que de verdad cumple tu toma.'), marcas, h('div.fila.fin', enviar)));
    if (momento !== 'muestra' && !marcas.length && r.aprobado) alResultado?.(r);
  }
  async function empezar() {
    detener(); ui.final.replaceChildren(); barras.forEach(x => { x.classList.remove('ahora', 'pasada'); x.querySelector('em').textContent = ''; });
    arr = await arrancar(sonido, { ...cfg, comprobador: 'creacion' }, { momento, pista: conPista?.checked });
    ch = new ComprobadorCreacion(sonido.motor, { ...cfg, latencia: arr.latencia }, pintar); ch.iniciar(arr.cuadro0);
    ui.btn.hidden = true; ui.parar.hidden = false; ui.estado.textContent = 'Grabando con el metrónomo. Toca tu idea de principio a fin.';
    animar();
  }
  function detener(todo = true) { cancelAnimationFrame(raf); if (todo) ch?.detener(); ch = null; arr?.parar(); arr = null; ui.cuenta.hidden = true; ui.btn.hidden = false; ui.parar.hidden = true; ui.estado.textContent = ''; }
  ui.parar.onclick = () => detener();
  return () => { detener(); voz?.stop?.(); };
}
export { nombreNota, ACORDES, vaciar };
