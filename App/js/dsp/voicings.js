// Acordes por nombre: lectura de símbolos (cifrado americano o nombres en español), digitaciones por búsqueda,
// transposición e identificación a partir de notas. Lo usan el buscador de acordes y el cancionero.
import { ACORDES, AIRE } from './notas.js';

// ---------- Notas y nombres ----------
const LETRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LATINAS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
const PC_LETRA = [0, 2, 4, 5, 7, 9, 11];
const ALT_ASCII = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' };
const ALT_SIGNO = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };
const ALT_PALABRA = { '-2': ' doble bemol', '-1': ' bemol', 0: '', 1: ' sostenido', 2: ' doble sostenido' };
const mod12 = n => ((n % 12) + 12) % 12;

// Ortografía habitual en guitarra cuando no hay otra pista
const COMUN = [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
const COMUN_MENOR = [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [6, -1], [6, 0]];
const SOSTENIDOS = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]];
const BEMOLES = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [4, -1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];

// Una nota deletreada: { letra: 0–6, alt: -2…2 }
const pcDe = n => mod12(PC_LETRA[n.letra] + n.alt);
const cifradoDe = n => LETRAS[n.letra] + ALT_ASCII[n.alt];
const signoDe = n => LETRAS[n.letra] + ALT_SIGNO[n.alt];
const latinaDe = n => LATINAS[n.letra] + ALT_SIGNO[n.alt];
const palabraDe = n => LATINAS[n.letra] + ALT_PALABRA[n.alt];
function deletrear(pc, modo = 'comun', menor = false) {
  const tabla = modo === 'bemoles' ? BEMOLES : modo === 'sostenidos' ? SOSTENIDOS : menor ? COMUN_MENOR : COMUN;
  const [letra, alt] = tabla[mod12(pc)];
  return { letra, alt };
}
// Nota a una distancia de grado y de semitonos desde otra, con la letra que le corresponde
function notaPorGrado(raiz, grado, semis) {
  const letra = (raiz.letra + grado - 1) % 7;
  let alt = mod12(pcDe(raiz) + semis - PC_LETRA[letra]);
  if (alt > 6) alt -= 12;
  return Math.abs(alt) > 2 ? deletrear(pcDe(raiz) + semis) : { letra, alt };
}

// ---------- Calidades ----------
// s: semitonos de cada intervalo · g: grado (para deletrear)
const INTERVALO = {
  1: [0, 1], b2: [1, 2], 2: [2, 2], b3: [3, 3], 3: [4, 3], 4: [5, 4], b5: [6, 5], 5: [7, 5], '#5': [8, 5],
  6: [9, 6], bb7: [9, 7], b7: [10, 7], 7: [11, 7], b9: [1, 9], 9: [2, 9], '#9': [3, 9], 11: [5, 11], 13: [9, 13]
};
// Orden = preferencia al identificar. op: intervalos que la digitación puede omitir además de la quinta justa.
export const CALIDADES = [
  { k: '', es: 'mayor', i: ['1', '3', '5'] },
  { k: 'm', es: 'menor', i: ['1', 'b3', '5'], menor: true },
  { k: '7', es: 'séptima', i: ['1', '3', '5', 'b7'] },
  { k: 'm7', es: 'menor séptima', i: ['1', 'b3', '5', 'b7'], menor: true },
  { k: 'maj7', es: 'séptima mayor', i: ['1', '3', '5', '7'] },
  { k: '5', es: 'quinta', i: ['1', '5'] },
  { k: 'sus4', es: 'con cuarta', i: ['1', '4', '5'] },
  { k: 'sus2', es: 'con segunda', i: ['1', '2', '5'] },
  { k: 'dim', es: 'disminuido', i: ['1', 'b3', 'b5'], menor: true },
  { k: 'aug', es: 'aumentado', i: ['1', '3', '#5'] },
  { k: 'm7b5', es: 'semidisminuido', i: ['1', 'b3', 'b5', 'b7'], menor: true },
  { k: 'dim7', es: 'disminuido con séptima', i: ['1', 'b3', 'b5', 'bb7'], menor: true },
  { k: '6', es: 'sexta', i: ['1', '3', '5', '6'] },
  { k: 'm6', es: 'menor sexta', i: ['1', 'b3', '5', '6'], menor: true },
  { k: '7sus4', es: 'séptima con cuarta', i: ['1', '4', '5', 'b7'] },
  { k: 'add9', es: 'con novena añadida', i: ['1', '3', '5', '9'] },
  { k: 'madd9', es: 'menor con novena añadida', i: ['1', 'b3', '5', '9'], menor: true },
  { k: '9', es: 'novena', i: ['1', '3', '5', 'b7', '9'] },
  { k: 'm9', es: 'menor novena', i: ['1', 'b3', '5', 'b7', '9'], menor: true },
  { k: 'maj9', es: 'séptima mayor con novena', i: ['1', '3', '5', '7', '9'] },
  { k: '69', es: 'sexta y novena', i: ['1', '3', '5', '6', '9'] },
  { k: '11', es: 'oncena', i: ['1', '5', 'b7', '9', '11'], op: ['9'] },
  { k: 'm11', es: 'menor oncena', i: ['1', 'b3', '5', 'b7', '9', '11'], op: ['9'], menor: true },
  { k: '13', es: 'trecena', i: ['1', '3', '5', 'b7', '9', '13'], op: ['9'] },
  { k: '7#9', es: 'séptima con novena aumentada', i: ['1', '3', '5', 'b7', '#9'] },
  { k: '7b9', es: 'séptima con novena menor', i: ['1', '3', '5', 'b7', 'b9'] },
  { k: 'aug7', es: 'aumentado con séptima', i: ['1', '3', '#5', 'b7'] },
  { k: 'm(maj7)', es: 'menor con séptima mayor', i: ['1', 'b3', '5', '7'], menor: true }
];
const POR_CLAVE = new Map(CALIDADES.map(c => [c.k, c]));
// Sufijos aceptados (sin espacios ni paréntesis) → calidad
const ALIAS = {
  '': '', M: '', maj: '', mayor: '',
  m: 'm', min: 'm', mi: 'm', '-': 'm',
  7: '7', dom7: '7', dom: '7',
  m7: 'm7', min7: 'm7', mi7: 'm7', '-7': 'm7',
  maj7: 'maj7', M7: 'maj7', Maj7: 'maj7', ma7: 'maj7', j7: 'maj7', 'Δ': 'maj7', 'Δ7': 'maj7', '7M': 'maj7',
  5: '5',
  sus4: 'sus4', sus: 'sus4', 4: 'sus4',
  sus2: 'sus2', 2: 'sus2',
  dim: 'dim', '°': 'dim', o: 'dim', mb5: 'dim',
  aug: 'aug', '+': 'aug', '+5': 'aug', '#5': 'aug',
  m7b5: 'm7b5', 'ø': 'm7b5', 'ø7': 'm7b5', 'm7-5': 'm7b5', '-7b5': 'm7b5', min7b5: 'm7b5',
  dim7: 'dim7', '°7': 'dim7', o7: 'dim7',
  6: '6', M6: '6', maj6: '6',
  m6: 'm6', min6: 'm6', '-6': 'm6',
  '7sus4': '7sus4', '7sus': '7sus4', sus7: '7sus4',
  add9: 'add9', add2: 'add9',
  madd9: 'madd9', madd2: 'madd9',
  9: '9', dom9: '9',
  m9: 'm9', min9: 'm9', '-9': 'm9',
  maj9: 'maj9', M9: 'maj9', 'Δ9': 'maj9',
  69: '69', '6add9': '69',
  11: '11', m11: 'm11', min11: 'm11',
  13: '13', dom13: '13',
  '7#9': '7#9', '7b9': '7b9',
  aug7: 'aug7', '+7': 'aug7', '7#5': 'aug7', '7+5': 'aug7',
  mmaj7: 'm(maj7)', mM7: 'm(maj7)', 'mΔ7': 'm(maj7)', 'mΔ': 'm(maj7)', minmaj7: 'm(maj7)', '-Δ7': 'm(maj7)', 'mMaj7': 'm(maj7)'
};
// Palabras en español → sufijo. Se aplican en orden sobre el texto sin tildes.
const PALABRAS = [
  [/menor (con )?(septima|7) mayor/g, 'mmaj7'],
  [/semi ?disminuid[oa]/g, 'm7b5'],
  [/(septima|7) mayor|mayor (septima|7|siete)/g, 'maj7'],
  [/disminuid[oa] (con )?(septima|7)|(septima|7) disminuida/g, 'dim7'],
  [/menor (septima|7|siete)/g, 'm7'],
  [/menor (sexta|6)/g, 'm6'],
  [/menor (novena|9)/g, 'm9'],
  [/menor (con )?(novena|9) anadida|menor con (novena|9)/g, 'madd9'],
  [/(septima|7) con cuarta/g, '7sus4'],
  [/(septima|7) con novena aumentada/g, '7#9'],
  [/(septima|7) con novena menor/g, '7b9'],
  [/sexta y novena/g, '69'],
  [/con (novena|9)( anadida)?|novena anadida/g, 'add9'],
  [/septima|siete/g, '7'], [/novena/g, '9'], [/oncena/g, '11'], [/trecena/g, '13'], [/sexta/g, '6'], [/quinta/g, '5'],
  [/con cuarta|cuarta suspendida/g, 'sus4'], [/con segunda|segunda suspendida/g, 'sus2'],
  [/disminuid[oa]/g, 'dim'], [/aumentad[oa]/g, 'aug'],
  [/menor/g, 'm'], [/mayor/g, '']
];
const sinTildes = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

// ---------- Lectura de símbolos ----------
// Raíz al comienzo del texto: «C#», «Bb», «Do», «Fa sostenido», «Si bemol», «Mib». Devuelve { nota, resto } o null.
function leerRaiz(txt, latina) {
  let s = txt, letra;
  if (latina) {
    const m = /^(do|re|mi|fa|sol|la|si)/i.exec(sinTildes(s));
    if (!m) return null;
    letra = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'].indexOf(m[1].toLowerCase());
    s = s.slice(m[1].length);
  } else {
    const m = /^[A-Ga-g]/.exec(s);
    if (!m) return null;
    letra = LETRAS.indexOf(m[0].toUpperCase());
    s = s.slice(1);
  }
  let alt = 0;
  const a = latina ? /^\s*(sostenido|bemol|#|♯|b|♭)/i.exec(s) : /^(##|#|♯|bb|b|♭)/.exec(s);
  if (a) {
    const v = a[1].toLowerCase();
    alt = v === '##' ? 2 : v === 'bb' ? -2 : /sostenido|#|♯/.test(v) ? 1 : -1;
    s = s.slice(a[0].length);
  }
  return { nota: { letra, alt }, resto: s };
}
function leerSufijo(resto) {
  let s = sinTildes(resto).replace(/\s+/g, ' ').trim();
  for (const [re, por] of PALABRAS) s = s.replace(new RegExp(re.source, 'gi'), por);
  s = s.replace(/[\s()]/g, '');
  if (s in ALIAS) return ALIAS[s];
  const bajo = s.toLowerCase();
  if (bajo !== 'm' && bajo in ALIAS && !/^m/.test(s)) return ALIAS[bajo];
  return null;
}
function leerCon(txt, latina) {
  const r = leerRaiz(txt, latina);
  if (!r) return null;
  let resto = r.resto.replace(/6\/9/g, '69'), bajoTxt = null;
  const conBajo = /\s*con bajo en\s+/i.exec(sinTildes(resto));
  if (conBajo) { bajoTxt = resto.slice(conBajo.index + conBajo[0].length); resto = resto.slice(0, conBajo.index); }
  else { const k = resto.lastIndexOf('/'); if (k >= 0) { bajoTxt = resto.slice(k + 1); resto = resto.slice(0, k); } }
  const calidad = leerSufijo(resto);
  if (calidad == null) return null;
  let bajo = null;
  if (bajoTxt != null) {
    const b = leerRaiz(bajoTxt.trim(), /^(do|re|mi|fa|sol|la|si)/i.test(sinTildes(bajoTxt.trim()))) || leerRaiz(bajoTxt.trim(), false);
    if (!b || b.resto.trim()) return null;
    bajo = b.nota;
  }
  return armar(r.nota, calidad, bajo);
}
// Objeto completo de un acorde a partir de su raíz deletreada, la calidad y el bajo
function armar(raizN, calidad, bajoN) {
  const q = POR_CLAVE.get(calidad), raiz = pcDe(raizN);
  const bajo = bajoN && pcDe(bajoN) !== raiz ? pcDe(bajoN) : null;
  const simbolo = cifradoDe(raizN) + q.k + (bajo != null ? '/' + cifradoDe(bajoN) : '');
  const es = palabraDe(raizN) + ' ' + q.es + (bajo != null ? ' con bajo en ' + palabraDe(bajoN) : '');
  const notas = q.i.map(x => ({ intervalo: x, ...notaPorGrado(raizN, INTERVALO[x][1] > 7 ? INTERVALO[x][1] - 7 : INTERVALO[x][1], INTERVALO[x][0]) }));
  const a = {
    raiz, calidad, simbolo, es,
    clases: [...new Set(q.i.map(x => mod12(raiz + INTERVALO[x][0])))],
    intervalos: [...q.i],
    raizNota: { cifrado: signoDe(raizN), latina: latinaDe(raizN) },
    notas: notas.map(n => ({ intervalo: n.intervalo, pc: pcDe(n), cifrado: signoDe(n), latina: latinaDe(n) })),
    bemoles: raizN.alt < 0 || (bajoN?.alt ?? 0) < 0,
    menor: !!q.menor
  };
  if (bajo != null) { a.bajo = bajo; a.bajoNota = { cifrado: signoDe(bajoN), latina: latinaDe(bajoN) }; }
  const claves = clavesDe(a);
  if (claves.length) a.clave = claves[0];
  return a;
}

// Claves especiales de ACORDES que son otra forma del mismo acorde
const ESPECIAL = /^(.+?)(_c|mini)$/;
export function leerAcorde(texto) {
  if (texto == null) return null;
  if (typeof texto === 'object') return texto.simbolo ? texto : null;
  let t = String(texto).trim().replace(/\s+/g, ' ').replace(/^acorde( de)? /i, '');
  if (!t) return null;
  const esp = ESPECIAL.exec(t);
  if (esp && ACORDES[t]) { const a = leerAcorde(esp[1]); if (a) { a.clave = t; return a; } }
  const latina = /^(do|re|mi|fa|sol|la|si)/i.test(sinTildes(t));
  return (latina && leerCon(t, true)) || leerCon(t, false);
}

// ---------- Índice de ACORDES por acorde ----------
let indice = null;
const llave = a => `${a.raiz}|${a.calidad}|${a.bajo ?? ''}`;
function construirIndice() {
  indice = new Map();
  for (const k of Object.keys(ACORDES)) {
    const esp = ESPECIAL.exec(k), base = esp ? esp[1] : k;
    const r = /^(do|re|mi|fa|sol|la|si)/i.test(base) ? null : leerConSinIndice(base);
    if (!r) continue;
    const l = `${r.raiz}|${r.calidad}|${r.bajo ?? ''}`;
    if (!indice.has(l)) indice.set(l, []);
    indice.get(l).push(k);
  }
  for (const lista of indice.values()) lista.sort((a, b) => ESPECIAL.test(a) - ESPECIAL.test(b));   // la forma principal primero
}
// Versión mínima para armar el índice sin recursión
function leerConSinIndice(t) {
  const r = leerRaiz(t, false);
  if (!r) return null;
  let resto = r.resto, bajo = null;
  const k = resto.lastIndexOf('/');
  if (k >= 0) { const b = leerRaiz(resto.slice(k + 1), false); if (!b) return null; bajo = pcDe(b.nota); resto = resto.slice(0, k); }
  const calidad = leerSufijo(resto);
  if (calidad == null) return null;
  const raiz = pcDe(r.nota);
  return { raiz, calidad, bajo: bajo != null && bajo !== raiz ? bajo : null };
}
// Claves de ACORDES que corresponden a un acorde (la escrita primero)
export function clavesDe(a) {
  if (!indice) construirIndice();
  if (typeof a === 'string') { const tal = ACORDES[a] ? [a] : []; const p = leerAcorde(a); return p ? [...new Set([...tal, ...clavesDe(p)])] : tal; }
  return [...(indice.get(llave(a)) || [])];
}

// ---------- Transposición ----------
export function transponer(simbolo, semitonos = 0, preferirBemoles) {
  if (typeof simbolo !== 'string') simbolo = simbolo?.simbolo ?? '';
  if (simbolo.includes('+')) return simbolo.split('+').map(p => transponer(p, semitonos, preferirBemoles)).join('+');
  const a = leerAcorde(simbolo);
  if (!a) return simbolo;
  const modo = preferirBemoles === true ? 'bemoles' : preferirBemoles === false ? 'sostenidos' : 'comun';
  const raizN = deletrear(a.raiz + semitonos, modo, a.menor);
  const bajoN = a.bajo != null ? deletrear(a.bajo + semitonos, modo) : null;
  return cifradoDe(raizN) + a.calidad + (bajoN ? '/' + cifradoDe(bajoN) : '');
}

// ---------- Identificación ----------
// clases: clases de altura que suenan · bajo: clase de la nota más grave (opcional)
export function identificar(clases, bajo) {
  const set = new Set([...clases].map(mod12));
  if (set.size < 2) return null;
  const hallados = [];
  for (const raiz of set) {
    CALIDADES.forEach((q, orden) => {
      const req = q.i.map(x => mod12(raiz + INTERVALO[x][0]));
      if (![...set].every(c => req.includes(c))) return;
      const omitibles = new Set([...(q.i.length >= 4 ? ['5'] : []), ...(q.op || [])]);
      const faltan = q.i.filter(x => !set.has(mod12(raiz + INTERVALO[x][0])));
      if (faltan.some(x => !omitibles.has(x))) return;
      let p = orden + faltan.length * 6;
      if (bajo != null && mod12(bajo) !== raiz) p += 40;
      hallados.push({ raiz, q, p });
    });
  }
  if (!hallados.length) return null;
  hallados.sort((a, b) => a.p - b.p);
  const nombre = x => {
    const r = deletrear(x.raiz, 'comun', x.q.menor);
    const conBajo = bajo != null && mod12(bajo) !== x.raiz ? '/' + cifradoDe(deletrear(bajo)) : '';
    return cifradoDe(r) + x.q.k + conBajo;
  };
  const a = leerAcorde(nombre(hallados[0]));
  a.alternativas = [...new Set(hallados.slice(1, 4).map(nombre))];
  return a;
}

// ---------- Digitaciones ----------
const sonando = t => t.map((f, i) => (f < 0 ? null : { midi: AIRE[i] + f, cuerda: i })).filter(Boolean);
export const notasDeForma = f => sonando(f.t);
const baseDe = t => { const p = t.filter(x => x > 0); const max = p.length ? Math.max(...p) : 0; return max > 4 ? Math.min(...p) : 1; };

// Dedos para una forma: cejilla = dedo 1 si hace falta, el resto por orden de traste. null si no cabe en 4 dedos.
function dedos(t) {
  const pis = t.map((f, i) => ({ f, i })).filter(x => x.f > 0);
  const d = t.map(() => 0);
  if (!pis.length) return { d, n: 0, cejilla: false };
  const min = Math.min(...pis.map(x => x.f)), enMin = pis.filter(x => x.f === min);
  let cejilla = false;
  if (pis.length > 4 && enMin.length >= 2) {
    const i1 = enMin[0].i, i2 = enMin.at(-1).i;
    cejilla = t.slice(i1, i2 + 1).every(f => f >= min);
    if (!cejilla) return null;
  } else if (pis.length > 4) return null;
  const resto = cejilla ? pis.filter(x => x.f !== min) : pis;
  if (cejilla) enMin.forEach(x => { d[x.i] = 1; });
  [...resto].sort((a, b) => a.f - b.f || a.i - b.i).forEach((x, k) => { d[x.i] = k + (cejilla ? 2 : 1); });
  const n = (cejilla ? 1 : 0) + resto.length;
  return n > 4 ? null : { d, n, cejilla };
}

// Una forma escrita de la 6.ª a la 1.ª («320033», «x32010»), con sus dedos. null si no es una forma o no cabe en la mano.
export function formaEscrita(texto) {
  if (!/^[x0-9]{6}$/.test(texto || '')) return null;
  const t = [...texto].map(c => (c === 'x' ? -1 : Number(c))), mano = dedos(t);
  return mano && { t, d: mano.d, base: baseDe(t) };
}

// Busca digitaciones sin mirar ACORDES. o.relajado: también admite silenciar cuerdas agudas.
export function buscarVoicings(acorde, max = 4, o = {}) {
  const a = leerAcorde(acorde);
  if (!a) return [];
  const q = POR_CLAVE.get(a.calidad), potencia = a.calidad === '5';
  const bajoPc = a.bajo ?? a.raiz, permitidas = new Set([...a.clases, bajoPc]);
  const omitibles = new Set([...(q.i.length >= 4 ? ['5'] : []), ...(q.op || [])]);
  const requeridas = new Set([bajoPc, ...q.i.filter(x => !omitibles.has(x)).map(x => mod12(a.raiz + INTERVALO[x][0]))]);
  const contigua = potencia || o.relajado, minSuenan = potencia ? 3 : 4;
  const vistos = new Set(), salida = [];

  for (let s = 1; s <= 12; s++) {
    const opciones = AIRE.map(aire => {
      const op = [-1];
      if (permitidas.has(mod12(aire))) op.push(0);
      for (let f = s; f <= s + 3; f++) if (permitidas.has(mod12(aire + f))) op.push(f);
      return op;
    });
    const t = [];
    const recorrer = (i, empezo, termino) => {
      if (i === 6) return evaluar([...t]);
      for (const f of opciones[i]) {
        if (f < 0 && empezo && !contigua) continue;          // estricto: después de la primera cuerda que suena no se silencia
        if (f >= 0 && termino) continue;                     // contigua: un solo bloque de cuerdas que suenan
        t.push(f);
        recorrer(i + 1, empezo || f >= 0, termino || (empezo && f < 0));
        t.pop();
      }
    };
    recorrer(0, false, false);
  }

  function evaluar(t) {
    const clave = t.join(',');
    if (vistos.has(clave)) return;
    vistos.add(clave);
    const ns = sonando(t);
    if (ns.length < minSuenan) return;
    if (!o.relajado && !potencia && t[5] < 0) return;
    const grave = ns.reduce((m, n) => (n.midi < m.midi ? n : m));
    if (mod12(grave.midi) !== bajoPc) return;
    const pcs = new Set(ns.map(n => mod12(n.midi)));
    for (const r of requeridas) if (!pcs.has(r)) return;
    const df = dedos(t);
    if (!df) return;
    const pis = t.filter(f => f > 0), aire = t.filter(f => f === 0).length;
    const media = pis.length ? pis.reduce((x, y) => x + y, 0) / pis.length : 0;
    const minF = pis.length ? Math.min(...pis) : 0, maxF = pis.length ? Math.max(...pis) : 0;
    // Trastes bajos, cuerdas al aire cerca de la cejuela, más cuerdas sonando, menos dedos y menos estiramiento.
    // Las cuerdas al aire junto a trastes altos son raras: restan. Una cejilla completa sin cuerdas al aire suma.
    let p = (potencia ? -5 * Math.abs(ns.length - 3) : 10 * ns.length) + (maxF <= 4 ? 6 : -4) * aire - 4 * df.n - 4 * media - 2 * (maxF - minF);
    if (df.cejilla && !aire) p += 8;
    if (o.relajado) p -= 8;
    salida.push({ t, d: df.d, p, base: baseDe(t), minF });
  }

  salida.sort((x, y) => y.p - x.p);
  // Variedad: primero formas que no sean casi iguales a otra ya elegida
  const elegidas = [], parecidas = [];
  for (const v of salida) {
    const casi = elegidas.some(e => e.base === v.base && e.t.filter((f, i) => f !== v.t[i]).length <= 1);
    (casi ? parecidas : elegidas).push(v);
    if (elegidas.length >= max) break;
  }
  for (const v of parecidas) { if (elegidas.length >= max) break; elegidas.push(v); }
  return elegidas.slice(0, max).map(v => ({ t: v.t, d: v.d, es: a.es, base: v.base }));
}

const memoria = new Map();
// Digitaciones de un acorde: primero las de ACORDES, luego las de la búsqueda (estricta y, si faltan, relajada)
export function voicings(acorde, max = 4) {
  const a = leerAcorde(acorde);
  if (!a) return [];
  const id = `${a.clave || ''}:${a.simbolo}:${max}`;
  if (memoria.has(id)) return memoria.get(id).map(v => ({ ...v, t: [...v.t], d: [...v.d] }));
  const salida = [], vistas = new Set();
  const poner = v => { const k = v.t.join(','); if (vistas.has(k) || salida.length >= max) return; vistas.add(k); salida.push(v); };
  const claves = [...new Set([...(a.clave ? [a.clave] : []), ...clavesDe(a)])];
  for (const k of claves) poner({ t: [...ACORDES[k].t], d: [...ACORDES[k].d], es: a.es, base: baseDe(ACORDES[k].t), clave: k });
  for (const v of buscarVoicings(a, max + 2)) poner(v);
  if (salida.length < max) for (const v of buscarVoicings(a, max + 2, { relajado: true })) poner(v);
  memoria.set(id, salida);
  return salida.map(v => ({ ...v, t: [...v.t], d: [...v.d] }));
}

// ---------- Tonalidades ----------
const GRADOS_MAYOR = [['I', ''], ['ii', 'm'], ['iii', 'm'], ['IV', ''], ['V', ''], ['vi', 'm'], ['vii°', 'dim']];
const GRADOS_MENOR = [['i', 'm'], ['ii°', 'dim'], ['III', ''], ['iv', 'm'], ['v', 'm'], ['VI', ''], ['VII', '']];
const SEPT_MAYOR = [['Imaj7', 'maj7'], ['iim7', 'm7'], ['iiim7', 'm7'], ['IVmaj7', 'maj7'], ['V7', '7'], ['vim7', 'm7'], ['viiø', 'm7b5']];
const SEPT_MENOR = [['im7', 'm7'], ['iiø', 'm7b5'], ['IIImaj7', 'maj7'], ['ivm7', 'm7'], ['vm7', 'm7'], ['VImaj7', 'maj7'], ['VII7', '7']];
const PASOS = { mayor: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10] };
// Campo armónico: tonica = símbolo de la tónica ('G', 'Bb', 'F#'); modo 'mayor' | 'menor'
export function campoArmonico(tonica, modo = 'mayor', septimas = false) {
  const r = leerRaiz(String(tonica), /^(do|re|mi|fa|sol|la|si)/i.test(sinTildes(String(tonica)))) || leerRaiz(String(tonica), false);
  if (!r) return [];
  const grados = modo === 'menor' ? (septimas ? SEPT_MENOR : GRADOS_MENOR) : (septimas ? SEPT_MAYOR : GRADOS_MAYOR);
  return grados.map(([grado, calidad], k) => {
    const n = notaPorGrado(r.nota, k + 1, PASOS[modo === 'menor' ? 'menor' : 'mayor'][k]);
    return { grado, acorde: armar(n, calidad, null) };
  });
}
export const nombreTonalidad = (tonica, modo) => {
  const a = leerAcorde(tonica);
  return a ? `${a.raizNota.latina} ${modo === 'menor' ? 'menor' : 'mayor'}` : tonica;
};
// Ortografía común de una clase de altura ('Eb', 'F#'…)
export const cifradoComun = (pc, menor = false) => cifradoDe(deletrear(pc, 'comun', menor));
