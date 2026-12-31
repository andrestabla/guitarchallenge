// Lector de cifrados: convierte el texto de una canción con acordes en partes y líneas que se pueden dibujar,
// transponer y simplificar. Lo usan las canciones completas del cancionero y «Pega tu cifrado».
//
// Entiende los formatos de los cancioneros de la red:
//   - Acordes en una línea y la letra en la de abajo (lo más común en los sitios de cifrados).
//   - Acordes entre corchetes dentro de la letra (ChordPro): «La cu[C]caracha».
//   - Partes: «[Intro]», «[Coro]», «Estribillo:», «CORO», «[Primeira Parte]», «Verse 2». Tras «[Intro]» pueden ir acordes.
//   - Compases con barras: «| C | G7 | C |». Repeticiones: «(x2)».
//   - Tablatura: líneas como «e|---0---3---|».
//   - Datos: «Tono: G», «Tom: G», «Capo en el traste 2», «Cejilla: 3», «Afinación: …».
//
// Resultado: { tono, capo, afinacion, partes: [{ nombre, bloques }], acordes: [símbolos en orden de aparición] }
// bloques: { tipo: 'letra', segmentos: [{ acorde, texto }] } · { tipo: 'acordes', fichas: [{ acorde } | { barra } | { texto }] }
//          { tipo: 'tab', lineas: [...] } · { tipo: 'texto', texto } · { tipo: 'espacio' }
import { leerAcorde, transponer } from './voicings.js';

// ---------- Acordes ----------
// Forma escrita → forma que entiende leerAcorde: A7(9) → A9, E7/9 → E9, Bb(add9) → Badd9, F#m7(b5) → F#m7b5, A♭ → Ab
export function normalizarAcorde(tok) {
  let t = String(tok).trim().replace(/♯/g, '#').replace(/♭/g, 'b').replace(/[*,;.]+$/, '');
  t = t.replace(/7\((\d+)\)/, '$1').replace(/7\/(\d+)$/, '$1').replace(/\(([^)]*)\)/g, '$1');
  return t;
}
const PARECE_ACORDE = /^[A-G](#|b)?[A-Za-z0-9#b+°ø()\/-]*$/;
const cache = new Map();
// Símbolo del acorde si el texto es un acorde; null si no lo es
export function acordeDeTexto(tok) {
  if (cache.has(tok)) return cache.get(tok);
  const t = normalizarAcorde(tok);
  let r = null;
  if (PARECE_ACORDE.test(t)) { const a = leerAcorde(t); r = a ? t : null; }
  cache.set(tok, r);
  return r;
}

// Adornos que pueden ir en una línea de acordes sin ser acordes
const ADORNO = /^(\|+|\|\||-+|\/+|\.+|%|:\|?|\|:|[x×]\d+|\(?[x×]?\d+[x×]?\)?|\d+[x×]|\(|\)|\*|N\.?C\.?|riff|intro:?)$/i;

// ---------- Partes ----------
const PARTES = ['intro', 'introducción', 'introduccion', 'introdução', 'verso', 'estrofa', 'coro', 'estribillo', 'precoro', 'pre-coro', 'pre coro',
  'puente', 'solo', 'interludio', 'instrumental', 'final', 'outro', 'coda', 'refrão', 'refrao', 'refrán', 'primera parte', 'segunda parte',
  'tercera parte', 'primeira parte', 'segunda parte', 'terceira parte', 'parte', 'ponte', 'verse', 'chorus', 'bridge', 'pre-chorus', 'prechorus',
  'riff', 'pasaje', 'pre-refrão', 'repetir', 'repite', 'fin'];
const sinTildes = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const PARTE_RE = new RegExp(`^(${PARTES.map(p => sinTildes(p).replace(/[-\s]/g, '[-\\s]?')).join('|')})(\\s*\\d+|\\s+[ivx]+)?(\\s*\\(?[x×]\\d+\\)?)?$`, 'i');
// «Coro», «CORO:», «Verso 2», «[Primeira Parte]», «{c: Coro}» → nombre bonito; si no es una parte, null
function nombreDeParte(texto) {
  const t = sinTildes(texto.trim().replace(/^\{(c|comment|soc|start_of_chorus)[:\s]*/i, '').replace(/\}$/, '').replace(/:$/, '').trim());
  if (!t || !PARTE_RE.test(t)) return null;
  const limpio = texto.trim().replace(/^\{[a-z_]+[:\s]*/i, '').replace(/\}$/, '').replace(/:$/, '').trim();
  return limpio.charAt(0).toUpperCase() + limpio.slice(1).toLowerCase();
}

// ---------- Líneas ----------
const expandir = l => l.replace(/\t/g, '    ').replace(/\s+$/, '');
// Una línea de solo acordes: devuelve las fichas con su columna, o null
function fichasDeAcordes(linea) {
  const fichas = [];
  const re = /\S+/g;
  let m, hay = false;
  while ((m = re.exec(linea))) {
    const tok = m[0];
    const a = acordeDeTexto(tok) || acordeDeTexto(tok.replace(/^[(|]+|[)|]+$/g, '') || tok);
    if (a && !ADORNO.test(tok)) { fichas.push({ acorde: a, col: m.index }); hay = true; continue; }
    if (ADORNO.test(tok)) { fichas.push(/^\|+:?|:?\|+$/.test(tok) ? { barra: tok, col: m.index } : { texto: tok, col: m.index }); continue; }
    // «G7|» o «|C»: acordes pegados a una barra
    const partes = tok.split('|');
    if (partes.length > 1 && partes.every(p => !p || acordeDeTexto(p))) {
      let col = m.index;
      partes.forEach((p, k) => { if (k) fichas.push({ barra: '|', col: col++ }); if (p) { fichas.push({ acorde: acordeDeTexto(p), col }); hay = true; col += p.length; } });
      continue;
    }
    return null;
  }
  return hay ? fichas : null;
}
const esTab = l => /^\s*[eBGDAEbgda]?\s*[|:]?[-0-9hpbrxs~\/\\|().^* ]{8,}$/.test(l) && (l.match(/-/g) || []).length >= 6;
const tieneCorchetes = l => /\[[^\]]+\]/.test(l);

// Letra con acordes encima → segmentos { acorde, texto }
function juntar(fichas, letra) {
  const acs = fichas.filter(f => f.acorde);
  const segs = [];
  if (!acs.length) return [{ acorde: null, texto: letra }];
  if (acs[0].col > 0) segs.push({ acorde: null, texto: letra.slice(0, acs[0].col) });
  acs.forEach((f, k) => segs.push({ acorde: f.acorde, texto: letra.slice(f.col, acs[k + 1]?.col ?? Infinity) }));
  return segs.filter((s, k) => s.acorde || s.texto);
}
// Letra con acordes entre corchetes (ChordPro) → segmentos; null si un corchete no es un acorde
function segmentosChordPro(linea) {
  const segs = [];
  let ultimo = 0, acorde = null;
  const re = /\[([^\]]+)\]/g;
  let m;
  while ((m = re.exec(linea))) {
    const a = acordeDeTexto(m[1].trim());
    if (!a) return null;
    const texto = linea.slice(ultimo, m.index);
    if (texto || acorde) segs.push({ acorde, texto });
    acorde = a; ultimo = m.index + m[0].length;
  }
  segs.push({ acorde, texto: linea.slice(ultimo) });
  return segs.filter(s => s.acorde || s.texto);
}

// ---------- Lector ----------
export function leerCifrado(texto) {
  const lineas = String(texto ?? '').replace(/\r\n?/g, '\n').split('\n').map(expandir);
  const res = { tono: null, capo: 0, afinacion: null, partes: [], acordes: [] };
  let parte = null;
  const nuevaParte = nombre => { parte = { nombre, bloques: [] }; res.partes.push(parte); return parte; };
  const meter = b => { (parte || nuevaParte('')).bloques.push(b); };
  const vistos = new Set();
  const anotar = segsOFichas => segsOFichas.forEach(s => { if (s.acorde && !vistos.has(s.acorde)) { vistos.add(s.acorde); res.acordes.push(s.acorde); } });

  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i], t = l.trim();
    if (!t) { if (parte?.bloques.length && parte.bloques.at(-1).tipo !== 'espacio') meter({ tipo: 'espacio' }); continue; }
    // Datos de la canción
    let m;
    if ((m = /^(tono|tom|tonalidad|tonalidade|key)\s*[:=]\s*(\S+)/i.exec(t)) && acordeDeTexto(m[2])) { res.tono = acordeDeTexto(m[2]); continue; }
    if ((m = /^(capo|cejilla|capotraste|cejuela)\b[^0-9]*(\d{1,2})/i.exec(t))) { res.capo = Math.min(11, Number(m[2])); continue; }
    if ((m = /^(afinaci[oó]n|afina[cç][aã]o|tuning)\s*[:=]\s*(.+)$/i.exec(t))) { res.afinacion = m[2].trim(); continue; }
    // Parte entre corchetes, con acordes opcionales detrás: «[Intro] G D Em C»
    if ((m = /^\[([^\]]+)\]\s*(.*)$/.exec(t)) && !acordeDeTexto(m[1].trim())) {
      const nombre = nombreDeParte(m[1]) || m[1].trim();
      nuevaParte(nombre);
      if (m[2]) { const f = fichasDeAcordes(m[2]); if (f) { meter({ tipo: 'acordes', fichas: f }); anotar(f); } else meter({ tipo: 'texto', texto: m[2] }); }
      continue;
    }
    // Parte sin corchetes: «Coro:», «ESTRIBILLO», «Verso 2», con acordes opcionales detrás de los dos puntos
    if ((m = /^([^:]{2,30}):\s*(.*)$/.exec(t)) && nombreDeParte(m[1])) {
      nuevaParte(nombreDeParte(m[1]));
      if (m[2]) { const f = fichasDeAcordes(m[2]); if (f) { meter({ tipo: 'acordes', fichas: f }); anotar(f); } else meter({ tipo: 'texto', texto: m[2] }); }
      continue;
    }
    if (nombreDeParte(t) && !fichasDeAcordes(t)) { nuevaParte(nombreDeParte(t)); continue; }
    // Tablatura: líneas seguidas
    if (esTab(l)) {
      const tab = [l];
      while (i + 1 < lineas.length && esTab(lineas[i + 1])) tab.push(lineas[++i]);
      meter({ tipo: 'tab', lineas: tab });
      continue;
    }
    // Acordes entre corchetes dentro de la letra
    if (tieneCorchetes(l)) {
      const segs = segmentosChordPro(t);
      if (segs) { meter(segs.every(s => !s.texto.trim()) ? { tipo: 'acordes', fichas: segs.map(s => ({ acorde: s.acorde })) } : { tipo: 'letra', segmentos: segs }); anotar(segs); continue; }
    }
    // Línea de acordes: con la letra debajo o sola
    const f = fichasDeAcordes(l);
    if (f) {
      const sig = lineas[i + 1];
      if (sig != null && sig.trim() && !fichasDeAcordes(sig) && !esTab(sig) && !nombreDeParte(sig.trim()) && !/^\[[^\]]+\]/.test(sig.trim()) && !(tieneCorchetes(sig) && segmentosChordPro(sig.trim()))) {
        const segs = juntar(f, sig);
        meter({ tipo: 'letra', segmentos: segs }); anotar(segs); i++;
      } else { meter({ tipo: 'acordes', fichas: f }); anotar(f); }
      continue;
    }
    meter({ tipo: 'texto', texto: t });
  }
  // Sin espacios sobrantes al final de cada parte, y sin partes vacías sin nombre
  for (const p of res.partes) while (p.bloques.at(-1)?.tipo === 'espacio') p.bloques.pop();
  res.partes = res.partes.filter(p => p.bloques.length || p.nombre);
  return res;
}

// ---------- Cambios de acorde ----------
// Versión sencilla de un acorde: la tríada mayor o menor de su raíz (sin séptimas, novenas, sus ni bajo cambiado)
export function simplificar(simbolo) {
  const a = leerAcorde(simbolo);
  if (!a) return simbolo;
  const raiz = transponer(simbolo, 0).match(/^[A-G](#|b)?/)?.[0];
  if (!raiz) return simbolo;
  if (/dim|°/.test(a.calidad)) return raiz + 'dim';
  return raiz + (a.menor ? 'm' : '');
}
// Acorde que se muestra: transpuesto n semitonos y, si se pide, simplificado
export function mostrarAcorde(simbolo, n = 0, o = {}) {
  let s = n ? transponer(simbolo, n, o.bemoles) : simbolo;
  if (o.simple) s = simplificar(s);
  return s;
}
// ¿Conviene escribir con bemoles al transponer? Según la tonalidad de llegada (primer acorde o tono)
export function conBemoles(referencia, n) {
  const a = leerAcorde(transponer(referencia, n));
  if (!a) return undefined;
  return (a.menor ? [2, 7, 0, 5, 10, 3] : [5, 10, 3, 8, 1]).includes(((a.raiz % 12) + 12) % 12);
}

// ---------- Tiempo: la hoja como compases, para tocarla de principio a fin ----------
// La letra no dice cuánto dura cada verso: cada línea de letra dura `porLinea` compases y sus acordes caen en el
// compás más cercano a la sílaba donde están (dos en el mismo compás lo parten en mitades). Las líneas de solo acordes
// valen un compás por acorde, o un compás por casilla si llevan barras «| C | G7 |»; con barras, «%» repite el compás
// anterior y una repetición al final de la línea («| C | G | (x2)») la hace sonar esas veces. Una línea sin acorde sigue con el
// que venía sonando. Las tablaturas, las notas («(x2)») y los espacios no suman tiempo.
// Devuelve [{ acordes: [símbolo…], segs: [índice del segmento o ficha…], parte, bloque }], un elemento por compás.
export function compasesDeHoja(hoja, { porLinea = 2 } = {}) {
  const salida = [];
  let actual = hoja.acordes[0] ?? null;
  const B = Math.max(1, Math.round(porLinea));
  const sinAcorde = (parte, bloque) => { for (let b = 0; b < B; b++) salida.push({ acordes: [actual], segs: [null], parte, bloque }); };
  hoja.partes.forEach((pt, parte) => {
    const cantada = pt.bloques.some(b => b.tipo === 'letra');
    pt.bloques.forEach((b, bloque) => {
      if (b.tipo === 'letra') {
        const total = Math.max(1, b.segmentos.reduce((n, s) => n + s.texto.length, 0));
        const caja = Array.from({ length: B }, () => ({ acordes: [], segs: [] }));
        let pos = 0;
        b.segmentos.forEach((s, i) => {
          if (s.acorde) { const k = Math.min(B - 1, Math.round(pos / total * B)); caja[k].acordes.push(s.acorde); caja[k].segs.push(i); }
          pos += s.texto.length;
        });
        for (const c of caja) {
          if (!c.acordes.length) { c.acordes.push(actual); c.segs.push(null); }
          actual = c.acordes.at(-1);
          salida.push({ ...c, parte, bloque });
        }
      } else if (b.tipo === 'acordes') {
        const conBarras = b.fichas.some(f => f.barra);
        let celda = null;
        const cerrar = () => { if (celda?.acordes.length) { salida.push({ ...celda, parte, bloque }); actual = celda.acordes.at(-1); } celda = null; };
        const desde = salida.length;
        b.fichas.forEach((f, i) => {
          if (f.barra) { cerrar(); return; }
          // «| G | % |»: la casilla con «%» repite el compás anterior
          if (conBarras && f.texto === '%' && !celda && actual) { celda = { acordes: [actual], segs: [i] }; return; }
          if (!f.acorde) return;
          if (!conBarras) { salida.push({ acordes: [f.acorde], segs: [i], parte, bloque }); actual = f.acorde; return; }
          (celda ??= { acordes: [], segs: [] }).acordes.push(f.acorde); celda.segs.push(i);
        });
        cerrar();
        // «| G | D | (x2)»: una línea con barras y una repetición al final suena esas veces
        const rep = conBarras ? b.fichas.map(f => /^\(?\s*[x×]\s*(\d)\s*\)?$|^\(?(\d)\s*[x×]\)?$/i.exec(f.texto || '')).find(Boolean) : null;
        const veces = rep ? Math.min(8, Number(rep[1] || rep[2])) : 1;
        const vuelta = salida.slice(desde);
        for (let v = 1; v < veces; v++) salida.push(...vuelta.map(c => ({ ...c })));
      } else if (b.tipo === 'texto' && cantada && actual && !/^\(?\s*(x\s*\d+|\d+\s*x|bis)\s*\)?$/i.test(b.texto.trim()) && b.texto.trim().length > 2) {
        sinAcorde(parte, bloque);
      }
    });
  });
  return salida;
}

// Compases que dura una línea de letra si la canción no lo dice: en 3/4 los versos suelen ocupar 4 compases; en 4/4, 2
export const compasesPorLineaDe = (compas, dato) => dato ?? (compas === 3 ? 4 : 2);
