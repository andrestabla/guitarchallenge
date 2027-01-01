// Valida los archivos de nivel contra ESQUEMA.md. Uso: node pruebas/validar-contenido.mjs [1 2 3 4]
import { ACORDES, leerNotas, leerCompases, ESCALAS, esTonica, clasesDeEscala } from '../js/dsp/notas.js';
import { FOTOS } from '../js/contenido/fotos.js';
import { animacionDe } from '../js/ui/animacion.js';
import { CIFRADOS, problemasDeCifrado, totalCompases } from '../js/contenido/cifrados.js';

const niveles = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [1, 2, 3, 4];
let errores = 0, avisos = 0;
const mal = (donde, msg) => { errores++; console.log(`  ✗ ${donde}: ${msg}`); };
const ojo = (donde, msg) => { avisos++; console.log(`  · ${donde}: ${msg}`); };
const texto = (v, min = 3) => typeof v === 'string' && v.trim().length >= min;
const num = (v, a, b) => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b;

const BLOQUES = new Set(['h', 'p', 'pasos', 'lista', 'tip', 'fig', 'oir', 'tabla']);
const GUITARRA = new Set(['partes', 'postura', 'mano-izquierda', 'mano-derecha', 'pua', 'cejilla', 'capo']);
const TECNICAS = new Set(['bend', 'vibrato', 'ligado', 'slide', 'palm', 'armonico']);

function notas(d, v) {
  if (!texto(v, 3)) return mal(d, 'notas vacías');
  try {
    for (const n of leerNotas(v)) {
      if (!num(n.pulsos, 0.125, 16)) mal(d, `pulsos raros en «${v}»`);
      if (n.silencio) continue;
      for (const p of n.juntas || [n]) {
        if (!num(p.cuerda, 1, 6) || !Number.isInteger(p.cuerda)) mal(d, `cuerda inválida en «${v}»`);
        if (!num(p.traste, 0, 15) || !Number.isInteger(p.traste)) mal(d, `traste inválido en «${v}»`);
      }
    }
  } catch (e) { mal(d, `no pude leer «${v}»`); }
}
const acorde = (d, k) => { if (!ACORDES[k]) mal(d, `acorde desconocido «${k}»`); };
function patron(d, p, compas = 4) {
  if (typeof p !== 'string' || !/^[DUX_BR]+$/.test(p)) return mal(d, `patrón inválido «${p}»`);
  const largo = compas === 4 ? 8 : 6;
  if (p.length !== largo) mal(d, `patrón «${p}» debe tener ${largo} letras para ${compas}`);
  if (!/[DUXBR]/.test(p)) mal(d, 'patrón sin golpes');
}
function compases(d, lista) {
  if (!Array.isArray(lista) || !lista.length) return mal(d, 'compases vacíos');
  if (lista[0] === '%') mal(d, 'el primer compás no puede ser %');
  for (const c of leerCompases(lista)) for (const k of c || []) acorde(d, k);
}
function figura(d, f) {
  if (!f || typeof f !== 'object') return mal(d, 'figura vacía');
  if (f.acorde) acorde(d, f.acorde);
  else if (f.acordes) f.acordes.forEach(k => acorde(d, k));
  else if (f.tab) notas(d, f.tab);
  else if (f.diapason) { if (!Array.isArray(f.diapason)) mal(d, 'diapasón debe ser lista'); else notas(d, f.diapason.join(' ')); }
  else if (f.ritmo) patron(d, f.ritmo, f.compas ?? 4);
  else if (f.escala) { if (!esTonica(f.escala.tonica) || !ESCALAS[f.escala.tipo]) mal(d, `escala inválida ${JSON.stringify(f.escala)}`); }
  else if (f.guitarra) { if (!GUITARRA.has(f.guitarra)) mal(d, `figura de guitarra desconocida «${f.guitarra}»`); }
  else mal(d, `figura desconocida ${JSON.stringify(f)}`);
}
function sonido(d, s) {
  if (!s || typeof s !== 'object') return mal(d, 'sonido vacío');
  if (s.ritmo) { patron(d, s.ritmo, s.compas ?? 4); if (s.acorde) acorde(d, s.acorde); }
  else if (s.acorde) acorde(d, s.acorde);
  else if (s.notas) notas(d, s.notas);
  else if (s.progresion) { s.progresion.forEach(k => acorde(d, k)); if (s.patron) patron(d, s.patron, s.compas ?? 4); }
  else if (s.intervalo) notas(d, s.intervalo.join(' '));
  else mal(d, `sonido desconocido ${JSON.stringify(s)}`);
}
function preguntas(d, lista, conSonido) {
  if (!Array.isArray(lista) || lista.length < 5 || lista.length > 10) mal(d, `debe tener 5 a 10 preguntas (tiene ${lista?.length})`);
  (lista || []).forEach((q, i) => {
    const dq = `${d} #${i + 1}`;
    if (!texto(q.p, 5)) mal(dq, 'pregunta vacía');
    if (q.toca) {                                                     // se responde tocando (comprobadores/eco.js)
      if (q.op || q.ok != null) mal(dq, 'un ítem con «toca» no lleva opciones');
      if (q.toca.nota) { notas(dq, q.toca.nota); if (q.toca.nota.trim().includes(' ')) mal(dq, '«toca.nota» es una sola nota'); }
      else if (q.toca.acorde) {
        acorde(dq, q.toca.acorde); (q.toca.entre || []).forEach(k => acorde(dq, k));
        if (!Array.isArray(q.toca.entre) || q.toca.entre.length < 2 || q.toca.entre.length > 4 || !q.toca.entre.includes(q.toca.acorde)) mal(dq, '«toca.entre»: 2 a 4 acordes, con el correcto entre ellos');
      } else mal(dq, '«toca» necesita «nota» o «acorde»');
    } else if (!Array.isArray(q.op) || q.op.length < 2 || q.op.length > 4) mal(dq, 'opciones: 2 a 4');
    else if (!Number.isInteger(q.ok) || q.ok < 0 || q.ok >= q.op.length) mal(dq, 'ok fuera de rango');
    if (!texto(q.por, 5)) mal(dq, 'falta «por»');
    if (q.fig) figura(dq, q.fig);
    if (conSonido) sonido(dq, q.suena);
  });
}
function reto(d, r) {
  if (!r) return mal(d, 'sin reto');
  if (!texto(r.consigna, 10)) mal(d, 'reto sin consigna');
  if (!texto(r.criterio, 10)) mal(d, 'reto sin criterio');
  switch (r.comprobador) {
    case 'saber': preguntas(d, r.preguntas, false); if (!num(r.minimo, 1, r.preguntas?.length ?? 0)) mal(d, 'minimo inválido'); break;
    case 'oido': preguntas(d, r.items, true); if (!num(r.minimo, 1, r.items?.length ?? 0)) mal(d, 'minimo inválido'); break;
    case 'nota': notas(d, r.notas); if (!num(r.tolerancia, 5, 50)) mal(d, 'tolerancia en cents 5 a 50'); if (!num(r.sostenido, 0.3, 3)) mal(d, 'sostenido 0.3 a 3'); if (!['secuencia', 'libre'].includes(r.modo)) mal(d, 'modo secuencia o libre'); break;
    case 'acorde': if (!Array.isArray(r.acordes) || !r.acordes.length) mal(d, 'acordes vacíos'); else r.acordes.forEach(k => acorde(d, k)); if (!num(r.racha, 1, 8)) mal(d, 'racha 1 a 8'); if (r.rasgueo != null && typeof r.rasgueo !== 'boolean') mal(d, 'rasgueo: true o false'); break;
    case 'pulso': if (!num(r.bpm, 30, 200)) mal(d, 'bpm'); patron(d, r.patron, r.compas ?? 4); if (!num(r.compases, 1, 64)) mal(d, 'compases (número)'); if (!num(r.tolerancia, 0.04, 0.2)) mal(d, 'tolerancia'); if (!num(r.umbral, 0.5, 1)) mal(d, 'umbral'); break;
    case 'cancion': if (!num(r.bpm, 30, 200)) mal(d, 'bpm'); patron(d, r.patron, r.compas ?? 4); compases(d, r.compases); if (!num(r.tolerancia, 0.04, 0.2)) mal(d, 'tolerancia'); if (!num(r.umbralRitmo, 0.5, 1)) mal(d, 'umbralRitmo'); if (!num(r.umbralAcordes, 0.3, 1)) mal(d, 'umbralAcordes (fracción)'); break;
    case 'melodia': notas(d, r.notas); if (r.bpm != null && !num(r.bpm, 30, 220)) mal(d, 'bpm'); if (!num(r.umbral, 0.5, 1)) mal(d, 'umbral'); if (r.bpm != null && !num(r.tolerancia, 0.04, 0.25)) mal(d, 'tolerancia'); break;
    case 'tecnica': if (!TECNICAS.has(r.tipo)) mal(d, `técnica desconocida «${r.tipo}»`); notas(d, r.desde); if (['bend', 'ligado', 'slide'].includes(r.tipo)) notas(d, r.hasta); if (!num(r.repeticiones, 1, 10)) mal(d, 'repeticiones'); break;
    case 'creacion': {
      if (!num(r.bpm, 30, 200)) mal(d, 'bpm'); if (!num(r.compases, 2, 64)) mal(d, 'compases (número)');
      const q = r.requisitos || {};
      q.acordesDe?.forEach(k => acorde(d, k));
      if (q.escala && (!esTonica(q.escala.tonica) || !ESCALAS[q.escala.tipo])) mal(d, 'escala inválida');
      if (!Array.isArray(r.lista) || r.lista.length < 3) mal(d, 'lista de autoevaluación (3 o más)');
      break;
    }
    case 'ubicar': {
      const it = r.items;
      if (!Array.isArray(it) || it.length < 4 || it.length > 10) mal(d, `debe tener 4 a 10 ítems (tiene ${it?.length})`);
      (it || []).forEach((q, i) => {
        const dq = `${d} #${i + 1}`;
        if (!texto(q.p, 5)) mal(dq, 'ítem sin enunciado'); if (!texto(q.por, 5)) mal(dq, 'falta «por»');
        notas(dq, q.meta); if (q.ref) notas(dq, q.ref);
        if (q.ref && q.ref.split('-')[0] !== q.meta.split('-')[0]) mal(dq, 'ref y meta deben estar en la misma cuerda');
        if (!q.ref && !q.meta.endsWith('-0')) mal(dq, 'sin ref, la meta va al aire (traste 0)');
        if (q.fig) figura(dq, q.fig);
      });
      if (!num(r.minimo, 1, it?.length ?? 0)) mal(d, 'minimo inválido');
      break;
    }
    case 'senalar': {
      const it = r.items;
      if (!Array.isArray(it) || it.length < 4 || it.length > 12) mal(d, `debe tener 4 a 12 ítems (tiene ${it?.length})`);
      (it || []).forEach((q, i) => {
        const dq = `${d} #${i + 1}`, f = FOTOS[q.foto || r.foto];
        if (!texto(q.p, 5)) mal(dq, 'ítem sin enunciado'); if (!texto(q.por, 5)) mal(dq, 'falta «por»');
        if (!f) return mal(dq, `foto desconocida «${q.foto || r.foto}»`);
        const metas = q.zonas || [q.zona], ids = new Set(f.zonas.flatMap(z => [z.id, z.grupo]).filter(Boolean));
        if (!metas.length || metas.some(m => !ids.has(m))) mal(dq, `zona desconocida en «${q.foto || r.foto}»: ${metas.join(', ')}`);
      });
      if (!num(r.minimo, 1, it?.length ?? 0)) mal(d, 'minimo inválido');
      break;
    }
    default: mal(d, `comprobador desconocido «${r.comprobador}»`);
  }
}

for (const n of niveles) {
  let N;
  try { ({ NIVEL: N } = await import(`../js/contenido/nivel-${n}.js`)); } catch (e) { console.log(`Nivel ${n}: no se pudo cargar (${e.message})`); errores++; continue; }
  console.log(`Nivel ${n} · ${N.insignia} · ${N.lecciones?.length ?? 0} lecciones`);
  if (N.n !== n) mal('nivel', 'n no coincide');
  for (const k of ['insignia', 'lema', 'descripcion']) if (!texto(N[k])) mal('nivel', `falta ${k}`);
  const bloques = new Set((N.bloques || []).map(b => b.id));
  if (bloques.size < 5) mal('nivel', 'pocos bloques');
  const L = N.lecciones || [];
  if (L.length < 26 || L.length > 34) mal('nivel', `debe tener 26 a 34 lecciones (tiene ${L.length})`);
  const usados = new Set(), comp = {};
  L.forEach((l, i) => {
    const d = l.id || `#${i + 1}`;
    const esperado = `${n}.${String(i + 1).padStart(2, '0')}`;
    if (l.id !== esperado) mal(d, `id debería ser ${esperado}`);
    if (!bloques.has(l.bloque)) mal(d, `bloque desconocido «${l.bloque}»`); else usados.add(l.bloque);
    if (!texto(l.titulo)) mal(d, 'sin título');
    if (!texto(l.objetivo, 15)) mal(d, 'sin objetivo');
    if (!num(l.minutos, 5, 60)) mal(d, 'minutos 5 a 60');
    if (!Array.isArray(l.ensena) || l.ensena.length < 3) mal(d, 'ensena: 3 bloques o más');
    (l.ensena || []).forEach((b, j) => {
      const db = `${d} ensena[${j}]`;
      if (!BLOQUES.has(b.t)) return mal(db, `tipo desconocido «${b.t}»`);
      if (['h', 'p', 'tip'].includes(b.t) && !texto(b.x)) mal(db, 'texto vacío');
      if (['pasos', 'lista'].includes(b.t) && (!Array.isArray(b.x) || b.x.length < 2)) mal(db, 'lista corta');
      if (b.t === 'fig') figura(db, b.fig);
      if (b.t === 'oir') sonido(db, b.suena);
      if (b.t === 'tabla' && (!Array.isArray(b.cab) || !Array.isArray(b.filas))) mal(db, 'tabla mal formada');
    });
    if (l.muestra && typeof l.muestra !== 'object') mal(d, 'muestra');
    if (l.reto?.comprobador === 'creacion') {                            // la demostración tiene que durar lo que el reto y cumplir lo que pide
      const m = l.muestra || {}, r = l.reto, esc = r.requisitos?.escala;
      if (Array.isArray(m.compases) && m.compases.length !== r.compases) mal(d, `muestra.compases: ${m.compases.length} acordes para ${r.compases} compases`);
      if (m.patrones && m.patrones.length !== r.compases) mal(d, `muestra.patrones: ${m.patrones.length} para ${r.compases} compases`);
      if (esc && !m.notas) mal(d, 'muestra.notas: un reto con escala necesita una melodía de ejemplo');
      if (m.notas) {
        const ns = leerNotas(m.notas), pulsos = ns.reduce((x, n) => x + n.pulsos, 0), dentro = esc ? new Set(clasesDeEscala(esc.tonica, esc.tipo)) : null;
        if (Math.abs(pulsos - r.compases * (r.compas ?? 4)) > 0.02) mal(d, `muestra.notas: ${pulsos} pulsos para ${r.compases} compases`);
        if (dentro && ns.filter(n => !n.silencio).flatMap(n => n.juntas || [n]).some(n => !dentro.has(n.midi % 12))) mal(d, 'muestra.notas: hay notas fuera de la escala');
      }
    }
    if (!l.practica || !texto(l.practica.texto)) mal(d, 'practica sin texto');
    // Animación del movimiento: false la quita; un objeto solo puede cambiar lo que se dibuja
    if (l.animacion != null && l.animacion !== false) {
      const a = l.animacion, permitidas = new Set(['dedos', 'notas', 'patron', 'bpm', 'compas', 'compases', 'acordes']);
      if (typeof a !== 'object') mal(d, 'animacion: false o un objeto');
      else {
        Object.keys(a).filter(k => !permitidas.has(k)).forEach(k => mal(d, `animacion: clave desconocida «${k}»`));
        if (a.dedos != null && (!Array.isArray(a.dedos) || !a.dedos.length || a.dedos.some(x => !/^[pima][1-6]?$/.test(x)))) mal(d, "animacion.dedos: lista como ['p6', 'i3'] (dedo p, i, m o a y cuerda opcional)");
      }
    }
    try { animacionDe(l); } catch (e) { mal(d, `la animación no se puede armar: ${e.message}`); }
    reto(d, l.reto);
    // Práctica con preguntas propias: obligatoria en los cuestionarios, válidas y distintas de las del reto.
    // En «oido» una pregunta se repite si coinciden el enunciado y el sonido; en los demás, el enunciado.
    const lista = { saber: 'preguntas', oido: 'items', senalar: 'items' }[l.reto?.comprobador];
    if (lista) {
      const propias = l.practica?.ajustes?.[lista];
      if (!propias) { if (lista === 'preguntas' || l.reto.comprobador === 'oido') mal(`${d} práctica`, `sin ${lista} propias: repetiría las del reto`); }
      else {
        reto(`${d} práctica`, { ...l.reto, ...l.practica.ajustes });
        const clave = q => l.reto.comprobador === 'oido' ? q.p + JSON.stringify(q.suena) : q.p;
        const del_reto = new Set((l.reto[lista] || []).map(clave));
        propias.filter(q => del_reto.has(clave(q))).forEach(q => mal(`${d} práctica`, `pregunta repetida en el reto: «${q.p}»`));
        const sonidos = new Set((l.reto[lista] || []).filter(q => q.suena).map(q => JSON.stringify(q.suena)));
        if (l.reto.comprobador === 'oido') propias.filter(q => sonidos.has(JSON.stringify(q.suena))).forEach(q => ojo(`${d} práctica`, `sonido igual a uno del reto: «${q.p}»`));
      }
    }
    comp[l.reto?.comprobador] = (comp[l.reto?.comprobador] || 0) + 1;
    if (!Array.isArray(l.errores) || l.errores.length < 2) mal(d, 'errores: 2 o más');
    const v = l.video;
    if (!v || !texto(v.titulo) || !num(v.minutos, 1, 10) || !Array.isArray(v.puntos) || v.puntos.length < 3) mal(d, 'video incompleto');
    if (JSON.stringify(l).match(/\bletra\b.*canci/i)) ojo(d, 'menciona letra de canción, revisar');
  });
  const ins = L.filter(l => l.insignia);
  if (ins.length !== 1 || L.at(-1) !== ins[0]) mal('nivel', 'debe haber un solo reto de insignia y ser la última lección');
  for (const b of bloques) if (!usados.has(b)) ojo('nivel', `bloque sin lecciones: ${b}`);
  console.log(`  comprobadores: ${Object.entries(comp).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  // Prioridad del curso: que el reto se resuelva tocando. Cuenta los que se tocan del todo y los mixtos
  const itemsDe = r => r.preguntas ?? r.items ?? [];
  const tocan = L.filter(l => !['saber', 'oido', 'senalar'].includes(l.reto.comprobador) || itemsDe(l.reto).every(q => q.toca)).length;
  const mixtos = L.filter(l => ['saber', 'oido'].includes(l.reto.comprobador) && itemsDe(l.reto).some(q => q.toca) && !itemsDe(l.reto).every(q => q.toca)).length;
  console.log(`  se resuelven tocando: ${tocan} de ${L.length} retos${mixtos ? ` y ${mixtos} en parte` : ''}`);
}
// Cifrados de canciones comerciales (js/contenido/cifrados.js): sin letra, con video oficial. Las reglas viven en cifrados.js
if (!process.argv.slice(2).length) {
  const publicados = CIFRADOS.filter(c => !c.borrador).length;
  console.log(`\nCifrados comerciales · ${CIFRADOS.length} (${publicados} publicados, ${CIFRADOS.length - publicados} en borrador)`);
  const vistos = new Set();
  for (const c of CIFRADOS) {
    problemasDeCifrado(c, vistos).forEach(m => mal(`cifrado ${c.slug}`, m));
    vistos.add(c.slug);
    console.log(`  ${c.titulo} · ${c.artista}: ${c.secciones.length} secciones, ${totalCompases(c)} compases${c.borrador ? ' (borrador)' : ''}`);
  }
}
console.log(errores ? `\n${errores} errores, ${avisos} avisos.` : `\nSin errores. ${avisos} avisos.`);
process.exit(errores ? 1 : 0);
