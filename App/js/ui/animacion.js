// Animación del movimiento que pide una lección práctica, para «Se muestra» y «Se practica».
// Se dibuja en la app (SVG), sin sonido, y se repite sola como un GIF: el mástil visto por quien toca
// (6.ª cuerda arriba), los dedos de la mano izquierda con su número, y la mano derecha que rasguea con
// la púa o pulsa con p, i, m, a. Abajo, la cuenta del compás con el golpe que va sonando.
// Sale de la demostración de la lección (retoPara(l, 'muestra')) más el parámetro opcional `animacion`
// de la lección (ver ESQUEMA.md). Con «reducir movimiento» no arranca sola: queda quieta y se puede reproducir.
import { h } from './piezas.js';
import { CUENTA, ICONO_GOLPE, CLASE_GOLPE, casillas } from './figuras.js';
import { ACORDES, AIRE, leerNotas } from '../dsp/notas.js';
import { rejilla, bajoAlterno } from '../motor/interprete.js';
import { retoPara } from '../contenido/indice.js';

const PRACTICOS = new Set(['pulso', 'cancion', 'melodia', 'nota', 'acorde', 'tecnica']);
const BARRIDO = 0.12;     // s que tarda la púa en cruzar las cuerdas en un rasgueo
const PULSO_DEDO = 0.16;  // s del gesto de pulsar una cuerda
const LLEGADA = 0.18;     // s en que la mano derecha viaja a la cuerda siguiente
const NOMBRE_TEC = { palm: 'Palm mute', slide: 'Slide', bend: 'Bend', vibrato: 'Vibrato', armonico: 'Armónico' };

// ───────────── De la lección a la línea de tiempo ─────────────

export function animacionDe(l) {
  const a = l.animacion;
  if (a === false || (!a && !PRACTICOS.has(l.reto?.comprobador))) return null;
  const cfg = { ...retoPara(l, 'muestra'), ...(a || {}) };
  const dedos = (cfg.dedos ?? []).map(d => ({ dedo: d[0], cuerda: d.length > 1 ? Number(d.slice(1)) : null }));
  if (cfg.comprobador === 'tecnica' && cfg.tipo && cfg.desde) return lineaTecnica(cfg);
  if (cfg.notas) return lineaNotas(cfg, dedos);
  if (cfg.patron && cfg.bpm) return lineaRitmo(cfg, dedos);
  if (cfg.acordes?.length) return lineaAcordes(cfg.acordes);
  return null;
}

// Ritmo de una canción del cancionero (sin lección): el patrón sobre sus primeros acordes, uno por compás.
// acordes: claves de ACORDES (las desconocidas se ignoran); sin ninguna, rasguea las seis al aire.
// compases: la canción entera, un elemento por compás ('G' o 'G+D7', claves de ACORDES o '?'), para el acompañante.
// patrones: un patrón por compás, si la canción cambia de rasgueo según la parte.
export function animacionDeRitmo({ patron, patrones = null, adelanto = 0, bpm, compas = 4, acordes = [], compases = null }) {
  if (!patron || !bpm) return null;
  if (compases?.length) return lineaRitmo({ patron, patrones, adelanto, bpm, compas, compases, todos: true }, []);
  const ks = acordes.filter(k => ACORDES[k]).slice(0, 4);
  return lineaRitmo({ patron, bpm, compas, compases: ks.length ? ks : 2, acordes: ks.slice(0, 1) }, []);
}

// Cuerdas que suenan en un acorde, de la 6.ª a la 1.ª (sin acorde: las seis al aire)
const cuerdasDe = k => (ACORDES[k] ? ACORDES[k].t.map((t, i) => (t >= 0 ? 6 - i : null)).filter(Boolean) : [6, 5, 4, 3, 2, 1]);
const segundoBajo = k => (ACORDES[k] ? 6 - bajoAlterno(ACORDES[k].t.flatMap((t, cuerda) => (t < 0 ? [] : [{ cuerda, midi: AIRE[cuerda] + t }]))).cuerda : 6);
const nombreAcorde = k => (k ? `${k.replace('_c', '')} · ${ACORDES[k]?.es ?? ''}` : '');
function manoDeAcorde(k) {
  const a = ACORDES[k];
  if (!a) return { dedos: [], aire: [], mudas: [] };
  return {
    dedos: a.t.map((t, i) => (t > 0 ? { cuerda: 6 - i, traste: t, dedo: a.d?.[i] || 0 } : null)).filter(Boolean),
    aire: a.t.map((t, i) => (t === 0 ? 6 - i : null)).filter(Boolean),
    mudas: a.t.map((t, i) => (t < 0 ? 6 - i : null)).filter(Boolean)
  };
}
const celda = (letra, cuenta, icono) => ({ clase: CLASE_GOLPE[letra] || 'nada', icono: icono ?? ICONO_GOLPE[letra] ?? '', cuenta });

// Rasgueo o patrón de golpes (pulso, canción): la púa sube y baja sin parar; suena donde el patrón lo pide
function lineaRitmo(cfg, dedos) {
  const compases = Array.isArray(cfg.compases) ? (cfg.todos ? cfg.compases : cfg.compases.slice(0, 4)) : Math.min(2, cfg.compases || 2);
  const r = rejilla({ ...cfg, compases }), fijo = cfg.acordes?.[0] ?? null;
  const conDedos = dedos.length > 0 || /[BRLQ1-6]/.test(cfg.patron + (cfg.patrones?.join('') ?? ''));
  const golpes = [], pulsos = [], izq = [], rotulos = [];
  let n = 0;
  for (const g of r.golpes) {
    const k = g.acorde ?? fijo, suenan = cuerdasDe(k), t = g.t;
    if (dedos.length) {
      const d = dedos[n++ % dedos.length], c = d.cuerda ?? (d.dedo === 'p' ? suenan[0] : suenan.at(-1));
      pulsos.push({ t, dedo: d.dedo, cuerda: c });
      golpes.push({ t, dur: 0.45, cuerdas: [{ c, ts: t }] });
    } else if (/[1-6]/.test(g.letra)) {   // arpegio: el pulgar en las cuerdas 6, 5 y 4; i, m y a en la 3, la 2 y la 1
      const c = Number(g.letra);
      if (suenan.includes(c)) { pulsos.push({ t, dedo: c > 3 ? 'p' : 'ami'[c - 1], cuerda: c }); golpes.push({ t, dur: 0.45, cuerdas: [{ c, ts: t }] }); }
    } else if (g.letra === 'B' || g.letra === 'L') {
      pulsos.push({ t, dedo: 'p', cuerda: suenan[0] });
      golpes.push({ t, dur: 0.45, cuerdas: [{ c: suenan[0], ts: t }] });
    } else if (g.letra === 'Q') {   // el segundo bajo está en la cuerda de al lado (si no alterna, en la misma)
      const c = segundoBajo(k);
      pulsos.push({ t, dedo: 'p', cuerda: c });
      golpes.push({ t, dur: 0.45, cuerdas: [{ c, ts: t }] });
    } else if (g.letra === 'R') {
      const cs = [3, 2, 1].filter(c => suenan.includes(c));
      cs.forEach((c, j) => pulsos.push({ t, dedo: 'ima'[j], cuerda: c }));
      golpes.push({ t, dur: 0.45, cuerdas: cs.map(c => ({ c, ts: t })) });
    } else {
      const orden = g.letra === 'A' ? [2, 3, 4] : g.letra === 'P' ? suenan.filter(c => c === 3 || c === 2) : g.letra === 'U' ? suenan.filter(c => c <= 4).reverse() : suenan;
      golpes.push({ t, dur: 0.45, apagado: g.letra === 'X', cuerdas: orden.map((c, j) => ({ c, ts: t + BARRIDO * j / Math.max(1, orden.length - 1) })) });
    }
  }
  for (const s of r.segmentos) {
    const k = s.acorde ?? fijo;
    izq.push({ t: s.desde, mano: manoDeAcorde(k) });
    rotulos.push({ t: s.desde, texto: nombreAcorde(k) });
  }
  let m = 0;
  const filaDe = p => {
    const vistas = casillas(p, r.compas);
    return { en: vistas.map(x => x.s), celdas: vistas.map(({ letra: l, cuenta }) => (dedos.length && l !== '_' ? celda('D', cuenta, `<b>${dedos[m++ % dedos.length].dedo}</b>`) : celda(l, cuenta))) };
  };
  // Con un patrón por compás, la fila de golpes cambia al entrar a la parte nueva (las filas iguales se comparten)
  const filas = new Map(), filaUnica = p => { if (!filas.has(p)) filas.set(p, filaDe(p)); return filas.get(p); };
  const porCompas = cfg.patrones?.map(p => filaUnica(p ?? cfg.patron)) ?? null;
  const trastes = izq.flatMap(x => x.mano.dedos.map(d => d.traste));
  return {
    dur: r.duracion, golpes, pulsos, izq, rotulos, trastes,
    vaiven: conDedos ? null : { dSlot: r.dSlot, L: r.L, patron: cfg.patron, patrones: cfg.patrones ?? null },
    cuenta: { dSlot: r.dSlot, L: r.L, ...filaUnica(cfg.patron), porCompas },
    descripcion: `Animación del patrón ${cfg.patron}${fijo || r.golpes[0]?.acorde ? ` sobre ${(r.golpes[0]?.acorde ?? fijo).replace('_c', '')}` : ''}`
  };
}

// Notas sueltas (melodía, notas, afinación): el dedo pisa y la mano derecha pulsa esa cuerda
function lineaNotas(cfg, dedos) {
  const pulso = 60 / (cfg.bpm || 66), ns = leerNotas(cfg.notas);
  const pis = ns.flatMap(x => (x.silencio ? [] : x.juntas || [x])).map(p => p.traste).filter(t => t > 0);
  const base = Math.max(0, ...pis) <= 4 ? 1 : Math.min(...pis);
  const dedoDe = t => Math.max(1, Math.min(4, t - base + 1));
  const golpes = [], pulsos = [], izq = [], inicios = [];
  let t = 0, n = 0, entero = true;
  for (const x of ns) {
    if (n >= 12 || (t >= 10 && n >= 4)) { entero = false; break; }   // un fragmento basta: lo demás se mueve igual
    if (!x.silencio) {
      const ps = x.juntas || [x], d = dedos.length ? dedos[n % dedos.length].dedo : 'pua';
      izq.push({ t, mano: { dedos: ps.filter(p => p.traste > 0).map(p => ({ cuerda: p.cuerda, traste: p.traste, dedo: dedoDe(p.traste) })), aire: ps.filter(p => p.traste === 0).map(p => p.cuerda), mudas: [] } });
      ps.forEach(p => pulsos.push({ t, dedo: d, cuerda: p.cuerda }));
      golpes.push({ t, dur: Math.min(1.2, Math.max(0.35, x.pulsos * pulso * 0.9)), cuerdas: ps.map(p => ({ c: p.cuerda, ts: t })) });
      inicios.push({ t, d });
      n++;
    }
    t += x.pulsos * pulso;
  }
  // Con tempo propio y notas en corcheas o negras, la cuenta del primer compás acompaña la animación
  let cuenta = null;
  const dSlot = pulso / 2, enRejilla = inicios.every(x => Math.abs(x.t / dSlot - Math.round(x.t / dSlot)) < 1e-6);
  if (cfg.bpm && enRejilla) {
    const etiquetas = CUENTA[4], celdas = etiquetas.map((c, i) => {
      const x = inicios.find(y => Math.round(y.t / dSlot) === i);
      return x ? celda('D', c, x.d === 'pua' ? undefined : `<b>${x.d}</b>`) : celda('_', c);
    });
    cuenta = { dSlot, L: 8, celdas };
  }
  return {
    dur: t + (cfg.bpm && entero ? 0 : 0.8), golpes, pulsos, izq, rotulos: [], cuenta, vaiven: null,
    trastes: pis, descripcion: 'Animación de las notas: qué dedo pisa y qué cuerda suena'
  };
}

// Acordes cuerda por cuerda: los dedos llegan uno a uno y luego suena cada cuerda, de la más grave a la más aguda
function lineaAcordes(acordes) {
  const golpes = [], pulsos = [], izq = [], rotulos = [];
  let t = 0;
  for (const k of acordes.slice(0, 4)) {
    const m = manoDeAcorde(k), orden = [...new Set(m.dedos.map(d => d.dedo))].sort((a, b) => (a || 9) - (b || 9));
    rotulos.push({ t, texto: nombreAcorde(k) });
    izq.push({ t, mano: { dedos: [], aire: [], mudas: [] } });
    t += 0.3;
    orden.forEach((d, j) => izq.push({ t: t + j * 0.4, mano: { dedos: m.dedos.filter(x => orden.indexOf(x.dedo) <= j), aire: [], mudas: [] } }));
    t += orden.length * 0.4;
    izq.push({ t, mano: m });
    t += 0.3;
    for (const c of cuerdasDe(k)) {
      pulsos.push({ t, dedo: 'pua', cuerda: c });
      golpes.push({ t, dur: 1.2, cuerdas: [{ c, ts: t }] });
      t += 0.38;
    }
    t += 0.9;
  }
  return {
    dur: t, golpes, pulsos, izq, rotulos, cuenta: null, vaiven: null,
    trastes: izq.flatMap(x => x.mano.dedos.map(d => d.traste)),
    descripcion: `Animación: cómo se arma ${acordes.slice(0, 4).map(k => k.replace('_c', '')).join(', ')} y cómo suena cuerda por cuerda`
  };
}

// Técnicas de la mano izquierda (y el palm mute): dos repeticiones por vuelta
function lineaTecnica(cfg) {
  const lee = s => { const [c, f] = String(s).split('-').map(Number); return { c, f }; };
  const a = lee(cfg.desde), b = cfg.hasta ? lee(cfg.hasta) : null, tipo = cfg.tipo;
  const golpes = [], pulsos = [], izq = [], CICLO = 1.8;
  const quieto = (f, dedo) => ({ dedos: f > 0 ? [{ cuerda: a.c, traste: f, dedo }] : [], aire: f === 0 ? [a.c] : [], mudas: [] });
  let rotulo = NOMBRE_TEC[tipo] ?? tipo;
  for (let r = 0; r < 2; r++) {
    const t0 = r * CICLO, ataque = t0 + 0.3;
    pulsos.push({ t: ataque, dedo: 'pua', cuerda: a.c });
    if (tipo === 'palm') {
      izq.push({ t: t0, mano: quieto(a.f, 1) });
      golpes.push({ t: ataque, dur: 0.14, cuerdas: [{ c: a.c, ts: ataque }] });
      pulsos.push({ t: t0 + 0.9, dedo: 'pua', cuerda: a.c });
      golpes.push({ t: t0 + 0.9, dur: 0.14, cuerdas: [{ c: a.c, ts: t0 + 0.9 }] });
    } else if (tipo === 'ligado' && b) {
      const baja = a.f > b.f, bajo = Math.min(a.f, b.f), alto = Math.max(a.f, b.f), dAlto = Math.min(4, alto - bajo + 1);
      rotulo = baja ? 'Pull-off' : 'Hammer-on';
      const ambos = { dedos: [{ cuerda: a.c, traste: bajo, dedo: 1 }, { cuerda: a.c, traste: alto, dedo: dAlto }], aire: [], mudas: [] };
      const solo = { dedos: [{ cuerda: a.c, traste: bajo, dedo: 1 }], aire: [], mudas: [] };
      izq.push({ t: t0, mano: baja ? ambos : solo }, { t: t0 + 0.8, mano: baja ? solo : ambos });
      golpes.push({ t: ataque, dur: 0.45, cuerdas: [{ c: a.c, ts: ataque }] }, { t: t0 + 0.8, dur: 0.6, cuerdas: [{ c: a.c, ts: t0 + 0.8 }] });
    } else {
      // slide, bend, vibrato y armónico: un solo ataque y el dedo se mueve mientras la cuerda suena
      const dedo = tipo === 'bend' ? 3 : tipo === 'vibrato' ? 2 : 1;
      izq.push({ t: t0, mano: { ...quieto(a.f, dedo), mov: { tipo, desde: a.f, hasta: b?.f ?? a.f, c: a.c, dedo, t0 } } });
      golpes.push({ t: ataque, dur: tipo === 'armonico' ? 1.2 : 1.25, cuerdas: [{ c: a.c, ts: ataque }] });
    }
  }
  return {
    dur: 2 * CICLO, golpes, pulsos, izq, rotulos: [{ t: 0, texto: `${rotulo} · ${cfg.desde}${cfg.hasta ? ' → ' + cfg.hasta : ''}` }],
    cuenta: null, vaiven: null, palma: tipo === 'palm', trastes: [a.f, b?.f ?? a.f].filter(f => f > 0),
    descripcion: `Animación de la técnica: ${rotulo}`
  };
}

// La mano izquierda en un instante (las técnicas mueven el dedo mientras la cuerda suena)
function manoEn(m, τ) {
  const v = m.mov;
  if (!v) return m;
  const rel = τ - v.t0, p = x => Math.max(0, Math.min(1, x));
  const d = { cuerda: v.c, traste: v.desde, dedo: v.dedo };
  if (v.tipo === 'slide') d.traste = v.desde + (v.hasta - v.desde) * suave(p((rel - 0.7) / 0.35));
  if (v.tipo === 'bend') d.dy = -0.85 * suave(p((rel - 0.65) / 0.3)) * (rel < 1.55 ? 1 : 1 - p((rel - 1.55) / 0.2));
  if (v.tipo === 'vibrato' && rel > 0.6) d.dy = Math.sin((rel - 0.6) * 2 * Math.PI * 5.5) * 0.18;
  if (v.tipo === 'armonico') { d.armonico = true; if (rel > 0.5) return { dedos: [], aire: [], mudas: [] }; }
  return { dedos: [d], aire: [], mudas: [] };
}

// ───────────── Dibujo ─────────────

const suave = x => x * x * (3 - 2 * x);
const lerp = (a, b, p) => a + (b - a) * p;
function ultimo(lista, τ) {
  let x = null;
  for (const e of lista) { if (e.t <= τ) x = e; else break; }
  return x ?? lista.at(-1) ?? null;      // antes del primero sigue lo último de la vuelta anterior
}

function geometria(trastes) {
  const max = Math.max(0, ...trastes), min = Math.min(99, ...trastes.filter(t => t > 0));
  const cejuela = max <= 5, base = cejuela ? 1 : Math.max(1, min - 1), hasta = cejuela ? Math.max(4, max) : Math.max(base + 4, max + 1);
  const nFr = hasta - base + 1, x0 = cejuela ? 52 : 36, dx = Math.min(62, 310 / nFr), xN = x0 + nFr * dx;
  const xB = xN + 80, W = xB + 104, y = c => 22 + (6 - c) * 19, H = y(1) + 36;
  return {
    cejuela, base, hasta, nFr, x0, dx, xN, xB, W, H, y,
    x: f => x0 + (f - base + 0.5) * dx,           // centro de la casilla del traste f (admite fracciones)
    alambre: f => x0 + (f - base + 1) * dx,       // el traste metálico que cierra la casilla f
    xAire: x0 - 18, r: Math.min(10.5, dx * 0.36)
  };
}

function fijo(g, palma) {
  const { x0, dx, nFr, base, xN, xB, W, H, y, cejuela } = g, arriba = y(6) - 10, alto = y(1) - y(6) + 20, medio = (y(6) + y(1)) / 2;
  let s = `<circle cx="${xB}" cy="${medio}" r="58" class="an-boca"/>`;
  s += `<rect x="${x0}" y="${arriba}" width="${nFr * dx}" height="${alto}" rx="3" class="mastil-madera"/>`;
  if (cejuela) s += `<rect x="${x0 - 6}" y="${arriba - 2}" width="7" height="${alto + 4}" rx="2" class="mastil-cejuela"/>`;
  for (let k = cejuela ? 1 : 0; k <= nFr; k++) s += `<line x1="${x0 + k * dx}" y1="${arriba}" x2="${x0 + k * dx}" y2="${arriba + alto}" class="mastil-traste"/>`;
  for (let k = 0; k < nFr; k++) {
    const f = base + k, cx = x0 + (k + 0.5) * dx;
    if ([3, 5, 7, 9, 15].includes(f)) s += `<circle cx="${cx}" cy="${medio}" r="4.5" class="mastil-incrus"/>`;
    if (f === 12) s += `<circle cx="${cx}" cy="${(y(5) + y(4)) / 2}" r="4.5" class="mastil-incrus"/><circle cx="${cx}" cy="${(y(3) + y(2)) / 2}" r="4.5" class="mastil-incrus"/>`;
    s += `<text x="${cx}" y="${H - 6}" class="an-num">${f}</text>`;
  }
  s += `<rect x="${W - 40}" y="${arriba - 4}" width="9" height="${alto + 8}" rx="3" class="an-puente"/>`;
  for (let c = 6; c >= 1; c--) s += `<text x="12" y="${y(c) + 4}" class="an-ord">${c}</text>`;
  for (let c = 6; c >= 1; c--) s += `<line x1="${cejuela ? x0 : 22}" y1="${y(c)}" x2="${W - 36}" y2="${y(c)}" class="an-cuerda" data-c="${c}" stroke-width="${0.9 + (c - 1) * 0.35}"/>`;
  if (palma) s += `<rect x="${W - 74}" y="${arriba - 8}" width="40" height="${alto + 16}" rx="14" class="an-palma"/><text x="${W - 54}" y="${arriba - 14}" class="an-num">palma</text>`;
  return s;
}

const COLOR_DEDO = ['var(--tinta)', 'var(--d1)', 'var(--d2)', 'var(--d3)', 'var(--d4)'];
function dibujarIzq(g, m) {
  if (!m) return '';
  let s = '';
  const grupos = {};
  for (const d of m.dedos) if (d.dedo) (grupos[`${d.dedo}:${d.traste}`] ??= []).push(d);
  const enCeja = new Set();
  for (const ds of Object.values(grupos)) {
    if (ds.length < 2) continue;
    const ys = ds.map(d => g.y(d.cuerda)), cx = g.x(ds[0].traste);
    s += `<rect x="${cx - g.r}" y="${Math.min(...ys) - g.r}" width="${2 * g.r}" height="${Math.max(...ys) - Math.min(...ys) + 2 * g.r}" rx="${g.r}" fill="${COLOR_DEDO[ds[0].dedo]}" class="an-ceja"/>`;
    s += `<text x="${cx}" y="${Math.min(...ys) + 4.5}" class="num">${ds[0].dedo}</text>`;
    ds.forEach(d => enCeja.add(d));
  }
  for (const d of m.dedos) {
    if (enCeja.has(d)) continue;
    const cy = g.y(d.cuerda) + (d.dy ?? 0) * 19;
    if (d.armonico) { s += `<circle cx="${g.alambre(d.traste)}" cy="${cy}" r="${g.r}" class="an-armonico"/>`; continue; }
    const cx = g.x(d.traste);
    s += `<circle cx="${cx}" cy="${cy}" r="${g.r}" fill="${COLOR_DEDO[d.dedo] || COLOR_DEDO[0]}" class="an-punto"/>`;
    if (d.dedo) s += `<text x="${cx}" y="${cy + 4.5}" class="num">${d.dedo}</text>`;
  }
  for (const c of m.aire) s += `<circle cx="${g.xAire}" cy="${g.y(c)}" r="6" class="aire"/>`;
  for (const c of m.mudas) s += `<text x="${g.xAire}" y="${g.y(c) + 4.5}" class="muda">✕</text>`;
  return s;
}

const PUA = 'M0,-11 C8,-11 11,-5 7,3 L0,12 L-7,3 C-11,-5 -8,-11 0,-11Z';
// Letra del patrón en la casilla s, contada desde el comienzo (la misma vuelta siempre, o un patrón por compás)
// La A (cuerdas al aire) y la P (punteo) se mueven como una subida
const letraEn = ({ patron, patrones, L }, s) => { const x = (patrones?.[Math.floor(s / L)] ?? patron)[((s % L) + L) % L] ?? '_'; return x === 'A' || x === 'P' ? 'U' : x; };
const DESFASE = { pua: 0, p: -24, i: 0, m: 9, a: 18 };

// o.reloj: () => segundos de un reloj externo (el acompañante); entonces la animación no lleva tiempo propio ni se repite
export function animacion(spec, o = {}) {
  const g = geometria(spec.trastes.length ? spec.trastes : [0]);
  const manos = [...new Set([...(spec.vaiven ? ['pua'] : []), ...spec.pulsos.map(p => p.dedo)])];
  const capaManos = manos.map(m => (m === 'pua' ? `<g class="an-mano an-pua" data-m="pua"><path d="${PUA}"/></g>`
    : `<g class="an-mano an-dedo-d" data-m="${m}"><circle r="10.5"/><text y="4.5">${m}</text></g>`)).join('');
  const lienzo = h('div.an-lienzo', { html: `<svg viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="${spec.descripcion}">${fijo(g, spec.palma)}<g class="an-izq"></g><g class="an-der">${capaManos}</g></svg>` });
  const svg = lienzo.firstElementChild, gIzq = svg.querySelector('.an-izq');
  const cuerdas = Object.fromEntries([...svg.querySelectorAll('.an-cuerda')].map(el => [el.dataset.c, el]));
  const marcas = Object.fromEntries([...svg.querySelectorAll('.an-mano')].map(el => [el.dataset.m, el]));
  const porMano = Object.fromEntries(manos.map(m => [m, spec.pulsos.filter(p => p.dedo === m)]));
  const casillasDe = f => f.celdas.map(c => h('div.golpe-r.' + c.clase, h('i', { html: c.icono }), h('span', c.cuenta)));
  let filaPuesta = spec.cuenta?.porCompas?.[0] ?? spec.cuenta;
  const fila = spec.cuenta ? h('div.fig-ritmo.an-cuenta', { 'aria-hidden': 'true' }, casillasDe(filaPuesta)) : null;
  const rotulo = h('span.chip.an-acorde');

  let claveIzq = null;
  const pintar = τ => {
    // Mano izquierda: solo se redibuja cuando cambia (o en cada cuadro si el dedo se está moviendo)
    const iz = ultimo(spec.izq, τ), clave = iz ? (iz.mano.mov ? `m${Math.round(τ * 40)}` : iz.t) : -1;
    if (clave !== claveIzq) { claveIzq = clave; gIzq.innerHTML = dibujarIzq(g, iz ? manoEn(iz.mano, τ) : null); }
    // Cuerdas que suenan (o que se apagan con un chasquido)
    const estado = {};
    for (const x of spec.golpes) {
      if (τ < x.t || τ > x.t + BARRIDO + x.dur) continue;
      for (const c of x.cuerdas) if (τ >= c.ts && τ < c.ts + (x.apagado ? 0.12 : x.dur)) estado[c.c] = x.apagado ? 'muda' : 'suena';
    }
    for (const c in cuerdas) cuerdas[c].setAttribute('class', 'an-cuerda' + (estado[c] ? ' ' + estado[c] : ''));
    // Mano derecha
    const enSemis = spec.vaiven?.L === 16 && letraEn(spec.vaiven, Math.floor(τ / spec.vaiven.dSlot)) === '_';
    if (enSemis) {
      // Semicorcheas: entre golpes la púa no va y viene; espera donde quedó o vuelve por el aire a donde empieza el siguiente
      const { dSlot } = spec.vaiven, x = τ / dSlot, s = Math.floor(x), letra = k => letraEn(spec.vaiven, k);
      let a = s, z = s; while (letra(a) === '_') a--; while (letra(z) === '_') z++;
      const yA = g.y(6) - 16, yB = g.y(1) + 16, de = letra(a) === 'U' ? yA : yB, hasta = letra(z) === 'U' ? yB : yA;
      const p = suave((x - a - 1) / (z - a - 1)), vuelve = de !== hasta;
      mover(marcas.pua, g.xB + (vuelve ? 34 * Math.sin(Math.PI * p) : 0), lerp(de, hasta, p), vuelve);
    } else if (spec.vaiven) {
      const { dSlot } = spec.vaiven, s = Math.floor(τ / dSlot), letra = letraEn(spec.vaiven, s);
      const p = suave(Math.min(1, (τ - s * dSlot) / Math.min(BARRIDO * 1.6, dSlot * 0.8))), abajo = letra === '_' ? s % 2 === 0 : letra !== 'U';
      const yA = g.y(6) - 16, yB = g.y(1) + 16, aire = letra === '_';
      mover(marcas.pua, g.xB + (aire ? 34 * Math.sin(Math.PI * p) : 0), abajo ? lerp(yA, yB, p) : lerp(yB, yA, p), aire);
    } else {
      for (const m of manos) {
        const ev = porMano[m];
        if (!ev.length) continue;
        let i = -1;
        for (let k = 0; k < ev.length; k++) if (ev[k].t <= τ) i = k;
        const act = ev[i] ?? ev.at(-1), sig = ev[i + 1] ?? { ...ev[0], t: ev[0].t + spec.dur };
        let y = g.y(act.cuerda);
        const falta = sig.t - τ;
        if (falta < LLEGADA && sig.cuerda !== act.cuerda) y = lerp(y, g.y(sig.cuerda), suave(1 - falta / LLEGADA));
        const rel = i < 0 ? 99 : τ - act.t;
        if (rel < PULSO_DEDO) y += Math.sin(Math.PI * rel / PULSO_DEDO) * 8 * (m === 'pua' || m === 'p' ? 1 : -1);
        mover(marcas[m], g.xB + (DESFASE[m] ?? 0), y, false);
      }
    }
    if (fila) {
      const total = Math.floor(τ / spec.cuenta.dSlot), s = total % spec.cuenta.L, va = spec.cuenta.porCompas?.[Math.floor(total / spec.cuenta.L)] ?? spec.cuenta;
      if (va !== filaPuesta && va.celdas !== filaPuesta.celdas) { filaPuesta = va; fila.replaceChildren(...casillasDe(va)); }
      const en = va.en, i = en ? en.findLastIndex(x => x <= s) : s;
      [...fila.children].forEach((el, k) => el.classList.toggle('aqui', k === i));
    }
    const r = spec.rotulos.length ? ultimo(spec.rotulos, τ).texto : '';
    if (rotulo.textContent !== r) rotulo.textContent = r;
  };
  const mover = (el, x, y, aire) => { el?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); el?.classList.toggle('aire', aire); };

  // Reloj: se repite sin fin; se detiene fuera de la pantalla, en pausa o al salir de la vista
  const quieta = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tiempo = Math.max(0, (spec.golpes[0]?.t ?? 0) + 0.05), velocidad = 1, andando = !quieta, visible = true, raf = 0, previo = 0;
  const cuadro = ahora => {
    raf = 0;
    if (o.reloj) tiempo = Math.max(0, Math.min(spec.dur - 0.001, o.reloj() ?? 0));
    else if (previo) tiempo = (tiempo + (ahora - previo) / 1000 * velocidad) % spec.dur;
    previo = ahora;
    pintar(tiempo);
    if (andando && visible) raf = requestAnimationFrame(cuadro);
  };
  const seguir = () => { if (!raf && andando && visible) { previo = 0; raf = requestAnimationFrame(cuadro); } };
  const detener = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  const btnPausa = h('button.btn.mini', { type: 'button', onclick: () => { andando = !andando; btnPausa.textContent = andando ? 'Pausar' : 'Reproducir'; andando ? seguir() : detener(); } }, andando ? 'Pausar' : 'Reproducir');
  const btnLento = h('button.btn.mini', { type: 'button', 'aria-pressed': 'false', onclick: () => { velocidad = velocidad === 1 ? 0.5 : 1; btnLento.setAttribute('aria-pressed', String(velocidad < 1)); } }, 'Más lento');

  const partes = ['Así la ves al tocar: la 6.ª cuerda arriba.'];
  if (spec.izq.some(x => x.mano.dedos.length || x.mano.mov)) partes.push('Los números son los dedos de la mano izquierda.');
  if (manos.some(m => m !== 'pua')) partes.push('p, i, m y a son pulgar, índice, medio y anular de la mano derecha.');
  if (spec.vaiven && /_/.test(spec.vaiven.patron + (spec.vaiven.patrones?.join('') ?? ''))) partes.push(spec.vaiven.L === 16 ? 'Entre golpes, la púa vuelve por fuera de las cuerdas o espera al siguiente.' : 'La púa no se detiene: cuando pasa por fuera de las cuerdas, no suena.');
  const el = h('figure.animacion',
    h('div.an-cab', h('h3', 'Así se mueve'), rotulo, o.reloj ? null : h('div.fila', btnLento, btnPausa)),
    lienzo, fila, h('figcaption.an-pie', partes.join(' ')));

  pintar(tiempo);
  const obs = typeof IntersectionObserver === 'function' ? new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); visible ? seguir() : detener(); }) : null;
  obs?.observe(el);
  seguir();
  return { el, parar: () => { andando = false; detener(); obs?.disconnect(); } };
}
