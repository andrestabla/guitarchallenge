// Acompañante de una canción completa: un panel flotante que el estudiante activa para que la app toque la canción de
// principio a fin (o desde una parte) con la guitarra sintetizada y el metrónomo. Mientras suena, marca la línea y el
// acorde que van, dice la parte y el acorde que sigue, muestra la animación del rasgueo (js/ui/animacion.js) y lleva la
// página. Los compases salen de compasesDeHoja (js/dsp/cifrado.js). Lo usa la guía de la canción (cancion-guia.js).
import { h } from './piezas.js';
import { tocar, golpeConForma, eventosDeVoz } from './reproductor.js';
import { rejilla, medidas, patronEn, duraGolpe } from '../motor/interprete.js';
import { eventosDePiano } from '../motor/piano.js';
import { eventosDeMaracas, maracasPorCompas } from '../motor/maracas.js';
import { animacion, animacionDeRitmo } from './animacion.js';

// o: { s, hojaEl, compases, partes: [nombre de cada parte], patron, compas,
//      patrones?, acentos?: uno por parte, si la canción cambia de rasgueo (ver cifrados.js); un patrón puede ser una lista, uno por compás,
//      adelanto?: casillas que se adelanta el segundo acorde de un compás,
//      corto?: parte de la casilla que suena cada golpe antes de apagarse (ver duraGolpe),
//      pianos?: { izq, der } o null por parte: acompañamiento de piano (js/motor/piano.js); pianoNivel?: su volumen (1),
//      maracas?: patrón o null por parte (js/motor/maracas.js),
//      voz?: promesa de un tarareo o null (ver eventosDeVoz), semis?: () => semitonos que se transportó,
//      bpm: () => ppm, cambiarBpm: ±n => void, forma: símbolo escrito → forma que se pisa, notas: (forma, orden del golpe en el compás) → [{ midi, cuerda }] (ya con la cejilla),
//      aire?: () => las seis cuerdas al aire con la cejilla, o null si la canción se transportó,
//      clave: forma → clave de ACORDES o null, nombre: forma → texto para mostrar, alAbrir, alCerrar }
// La guitarra es el instrumento principal: con piano casi no baja (solo lo justo para que la suma no pase del tope) y el piano
// queda de fondo, unos 9 dB por debajo (medido con Perfect y Rayando el sol)
// Las maracas, más atrás todavía, unos 18 dB por debajo (en la grabación de Bésame mucho van a unos 14); con ellas todo baja un poco, también para no pasar del tope.
const GUITARRA_CON_PIANO = 0.75, PIANO_DE_FONDO = 0.15, MARACAS_DE_FONDO = 0.22, TODO_CON_MARACAS = 0.9;
export function acompanante(o) {
  const { s, compases } = o;
  let desde = 0, t0 = 0, rep = null, anim = null, raf = 0, sonando = false, clic = true, linea = null, acorde = null, ultimo = -1;

  const parteTxt = h('b.acomp-parte'), acordeTxt = h('span.acomp-acorde'), sigueTxt = h('span.acomp-sigue'), estado = h('span.acomp-estado', { role: 'status' });
  const bpmTxt = h('output.acomp-bpm');
  const cuerpo = h('div.acomp-cuerpo');
  const btnTocar = h('button.btn.primario.mini', { type: 'button', onclick: () => (sonando ? pausar() : empezar(desde)) }, 'Tocar');
  const btnInicio = h('button.btn.mini', { type: 'button', onclick: () => empezar(0), title: 'Desde el principio', 'aria-label': 'Desde el principio' }, '⏮');
  const btnClic = h('button.btn.mini.cif-alterna', { type: 'button', 'aria-pressed': 'true', onclick: () => { clic = !clic; btnClic.setAttribute('aria-pressed', String(clic)); if (sonando) empezar(actual()); } }, 'Clic');
  // Melodía (piano, canto o tarareo): el botón sale solo si hay una voz para la canción (hoy, un archivo local que no se publica)
  let voz = null, conVoz = true;
  const btnVoz = h('button.btn.mini.cif-alterna', { type: 'button', hidden: true, 'aria-pressed': 'true', onclick: () => { conVoz = !conVoz; btnVoz.setAttribute('aria-pressed', String(conVoz)); if (sonando) empezar(actual()); } }, 'Melodía');
  o.voz?.then(v => { if (v?.frases?.length) { voz = v; btnVoz.hidden = false; } });
  // Piano: acompaña con los acordes, si la canción trae su parte
  const hayPiano = !!o.pianos?.some(Boolean); let conPiano = true;
  const btnPiano = h('button.btn.mini.cif-alterna', { type: 'button', hidden: !hayPiano, 'aria-pressed': 'true', onclick: () => { conPiano = !conPiano; btnPiano.setAttribute('aria-pressed', String(conPiano)); if (sonando) empezar(actual()); } }, 'Piano');
  const hayMaracas = !!o.maracas?.some(Boolean); let conMaracas = true;
  const btnMaracas = h('button.btn.mini.cif-alterna', { type: 'button', hidden: !hayMaracas, 'aria-pressed': 'true', onclick: () => { conMaracas = !conMaracas; btnMaracas.setAttribute('aria-pressed', String(conMaracas)); if (sonando) empezar(actual()); } }, 'Maracas');
  const btnVer = h('button.btn.mini.acomp-ver', { type: 'button', 'aria-expanded': 'true', title: 'Ver u ocultar la animación del rasgueo', onclick: () => plegar(!el.classList.contains('plegado')) }, 'Animación');
  const el = h('aside.acomp', { 'aria-label': 'Tocar conmigo: la canción completa', hidden: true },
    h('div.acomp-cab',
      h('div.acomp-donde', parteTxt, h('span.acomp-acordes', acordeTxt, sigueTxt), estado),
      h('button.acomp-cerrar', { type: 'button', 'aria-label': 'Cerrar el acompañante', onclick: () => cerrar() }, '✕')),
    s ? h('div.acomp-controles',
      btnTocar, btnInicio,
      h('span.acomp-tempo', h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Más lento', onclick: () => tempo(-4) }, '−'), bpmTxt,
        h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Más rápido', onclick: () => tempo(4) }, '+')),
      btnClic, btnPiano, btnMaracas, btnVoz, btnVer)
      : h('p.nota', 'Elige con qué vas a sonar (arriba, en la barra) para que la app toque la canción contigo.'),
    cuerpo);
  const plegar = si => { el.classList.toggle('plegado', si); btnVer.setAttribute('aria-expanded', String(!si)); };

  const actual = () => (sonando ? Math.min(compases.length - 1, desde + Math.max(0, Math.floor((s.ahora - t0) / medidas({ bpm: o.bpm(), compas: o.compas }).dBar))) : desde);
  const pintarBpm = () => { bpmTxt.textContent = `${Math.round(o.bpm())} ppm`; };
  function tempo(dl) { const k = actual(); o.cambiarBpm(dl); pintarBpm(); if (sonando) empezar(k); }

  // Compases desde k: fichas con ids propios (f0, f1…) para que un símbolo con «+» no se confunda con dos acordes
  function armar(k) {
    const ids = new Map(), formas = {}, claves = {};
    const id = sim => {
      const f = o.forma(sim);
      if (!ids.has(f)) { const n = 'f' + ids.size; ids.set(f, n); formas[n] = f; claves[n] = o.clave(f) ?? '?'; }
      return ids.get(f);
    };
    const tokens = compases.slice(k).map(c => c.acordes.map(a => (a ? id(a) : '-')).join('+'));
    return { tokens, formas, claves };
  }

  async function empezar(k) {
    if (!s || !compases.length) return;
    parar(false);
    desde = Math.max(0, Math.min(compases.length - 1, k));
    await s.preparar(); s.callar();
    const bpm = o.bpm(), cfg = { bpm, compas: o.compas }, m = medidas({ ...cfg, patron: o.patron, adelanto: o.adelanto });
    const { tokens, formas, claves } = armar(desde);
    const deParte = lista => lista && compases.slice(desde).map(c => lista[c.parte]);
    const inicioDe = compases.map((c, i) => compases.findIndex(x => x.parte === c.parte));   // dónde empieza la parte de cada compás
    const patrones = deParte(o.patrones)?.map((p, i) => patronEn(p, desde + i - inicioDe[desde + i])), acentos = deParte(o.acentos);
    const rj = rejilla({ patron: o.patron, patrones, acentos, adelanto: o.adelanto, compas: o.compas, bpm, compases: tokens.map(t => (t === '-' ? '%' : t)) });
    const primero = [];   // el primer golpe de cada compás, para saber el orden de los demás
    rj.golpes.forEach(g => { primero[g.b] ??= g.k; });
    const aire = o.aire?.();
    const eventos = rj.golpes.flatMap(g => {
      const corto = duraGolpe(rj, g.k, o.corto);
      return golpeConForma(formas[g.acorde] ? o.notas(formas[g.acorde], g.k - primero[g.b]) : [], g.letra, g.t, g.fuerte, aire).map(e => (corto ? { ...e, corto } : e));
    });
    if (hayPiano && conPiano) {
      eventos.forEach(e => { e.gan *= GUITARRA_CON_PIANO; });
      eventos.push(...eventosDePiano(rj.barras.map(b => b.map(x => (formas[x] ? o.notas(formas[x], 0) : []))), deParte(o.pianos), m, PIANO_DE_FONDO * (o.pianoNivel ?? 1)));
    }
    if (hayMaracas && conMaracas) {
      eventos.forEach(e => { e.gan *= TODO_CON_MARACAS; });
      eventos.push(...eventosDeMaracas(maracasPorCompas(deParte(o.maracas), i => desde + i - inicioDe[desde + i]), m.dBar, MARACAS_DE_FONDO));
    }
    // Con voz, la guitarra baja: así se oye el canto y la suma no pasa del tope (medido con Rayando el sol).
    // voz.guitarra: otro nivel, para una canción que rasguea más lleno
    if (voz && conVoz) eventos.forEach(e => { e.gan *= voz.guitarra ?? 0.55; });
    if (voz && conVoz) eventos.push(...eventosDeVoz(voz, desde * m.dBar / m.pulso, m.pulso, o.semis?.() ?? 0));
    t0 = s.ahora + 0.25 + m.dBar;
    rep = tocar(s, { eventos, duracion: rj.duracion }, t0, { ...(clic ? { metronomo: cfg } : {}), cuenta: clic ? 1 : 0, alFin: () => { parar(false); desde = 0; pintar(-1); estado.textContent = 'Fin de la canción.'; } });
    sonando = true; btnTocar.textContent = 'Pausar';
    // La animación sigue el mismo reloj del sonido
    anim?.parar(); cuerpo.replaceChildren();
    const spec = animacionDeRitmo({ patron: o.patron, patrones, adelanto: o.adelanto, bpm, compas: o.compas, compases: tokens.map(t => t.split('+').map(x => claves[x] ?? '?').join('+')) });
    if (spec) { anim = animacion(spec, { reloj: () => s.ahora - t0 }); cuerpo.append(anim.el); }
    const paso = () => {
      if (!sonando) return;
      const t = s.ahora - t0;
      if (t < 0) { estado.textContent = clic ? `Cuenta: ${Array.from({ length: Math.min(m.pulsosPorCompas, Math.floor((t + m.dBar) / (m.dBar / m.pulsosPorCompas)) + 1) }, (_, i) => i + 1).join(' … ')}` : ''; pintar(desde, 0); }
      else { estado.textContent = ''; const b = Math.floor(t / m.dBar), c = compases[desde + b]; if (c) pintar(desde + b, Math.floor((t - b * m.dBar) / (m.dBar / c.acordes.length))); }
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  }

  // Marca la línea y el acorde del compás k (sub: cuál de los acordes del compás), y escribe dónde va
  function pintar(k, sub = 0) {
    const c = compases[k];
    const nuevaLinea = c ? o.hojaEl.querySelector(`[data-pb="${c.parte}-${c.bloque}"]`) : null;
    const otraLinea = nuevaLinea !== linea;
    if (otraLinea) {
      linea?.classList.remove('cif-sonando');
      linea = nuevaLinea;
      if (linea) { linea.classList.add('cif-sonando'); linea.scrollIntoView?.({ block: 'center', behavior: 'smooth' }); }
    }
    const seg = c?.segs[Math.min(sub, c.segs.length - 1)];
    // Un compás sin acorde propio sostiene el anterior: si sigue en la misma línea, queda marcado
    const nuevoAcorde = linea && seg != null ? linea.querySelector(`[data-seg="${seg}"]`) : (otraLinea ? null : acorde);
    if (nuevoAcorde !== acorde) { acorde?.classList.remove('cif-acorde-sonando'); acorde = nuevoAcorde; acorde?.classList.add('cif-acorde-sonando'); }
    const clave = `${k}|${sub}`;
    if (clave === ultimo) return;
    ultimo = clave;
    if (!c) { parteTxt.textContent = o.partes.find(Boolean) || ''; acordeTxt.textContent = ''; sigueTxt.textContent = ''; return; }
    const ahora = c.acordes[Math.min(sub, c.acordes.length - 1)];
    parteTxt.textContent = o.partes[c.parte] || '';
    acordeTxt.textContent = ahora ? o.nombre(o.forma(ahora)) : '';
    // El próximo acorde distinto
    let sig = null;
    for (let i = k, j = sub + 1; i < compases.length && !sig; i++, j = 0)
      for (; j < compases[i].acordes.length; j++) { const a = compases[i].acordes[j]; if (a && o.forma(a) !== o.forma(ahora)) { sig = a; break; } }
    sigueTxt.textContent = sig ? `→ ${o.nombre(o.forma(sig))}` : '';
  }

  function parar(limpiarMarca = true) {
    sonando = false; cancelAnimationFrame(raf);
    try { rep?.parar(); } catch {}
    rep = null; btnTocar.textContent = 'Tocar';
    if (limpiarMarca) { linea?.classList.remove('cif-sonando'); acorde?.classList.remove('cif-acorde-sonando'); linea = acorde = null; ultimo = -1; }
  }
  function pausar() { const k = actual(); parar(false); desde = k; estado.textContent = 'En pausa.'; }

  function abrir(k = 0) {
    el.hidden = false; o.alAbrir?.();
    pintarBpm();
    // En el celular abre plegado, para que se vea la letra; en pantallas anchas, con la animación
    plegar(typeof matchMedia === 'function' && !matchMedia('(min-width: 761px)').matches);
    if (s) empezar(k); else pintar(k);
  }
  function cerrar() { parar(); anim?.parar(); anim = null; cuerpo.replaceChildren(); el.hidden = true; o.alCerrar?.(); }

  return {
    el, abrir, cerrar,
    activo: () => !el.hidden,
    irAParte: p => { const k = compases.findIndex(c => c.parte === p); if (k >= 0) (s ? empezar(k) : pintar(k)); },
    // Tras cambiar el tono, la cejilla o «Simplificar», la hoja se redibuja: se vuelve a marcar y a sonar desde donde iba
    refrescar: () => { if (el.hidden) return; linea = acorde = null; ultimo = -1; if (sonando) empezar(actual()); else pintar(desde); },
    desmontar: () => { parar(); anim?.parar(); el.remove(); }
  };
}
