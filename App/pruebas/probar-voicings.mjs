// Pruebas de js/dsp/voicings.js: lectura de símbolos, digitaciones, transposición e identificación.
// TMPDIR=/Volumes/EAlgoritmoT/Temporales/tmp node pruebas/probar-voicings.mjs
import { leerAcorde, voicings, buscarVoicings, transponer, identificar, campoArmonico, clavesDe } from '../js/dsp/voicings.js';
import { ACORDES, AIRE, clasesDeAcorde, notasDeAcorde } from '../js/dsp/notas.js';

let bien = 0, mal = 0;
const ok = (cond, texto, detalle = '') => {
  if (cond) { bien++; console.log('  ✓', texto); } else { mal++; console.log('  ✗', texto, detalle); }
};
const forma = t => t.map(f => (f < 0 ? 'x' : f > 9 ? `(${f})` : f)).join('');
const tiene = (lista, txt) => lista.some(v => forma(v.t) === txt);

console.log('\nLectura de símbolos');
const casos = {
  C: ['C', '', 0], Cm: ['Cm', 'm', 0], C7: ['C7', '7', 0], Cmaj7: ['Cmaj7', 'maj7', 0], 'C#m7b5': ['C#m7b5', 'm7b5', 1],
  Bb9: ['Bb9', '9', 10], Dsus4: ['Dsus4', 'sus4', 2], Gadd9: ['Gadd9', 'add9', 7], 'F/A': ['F/A', '', 5], 'Am/G': ['Am/G', 'm', 9],
  E5: ['E5', '5', 4], Cdim: ['Cdim', 'dim', 0], Caug: ['Caug', 'aug', 0], C6: ['C6', '6', 0], Cm6: ['Cm6', 'm6', 0], C13: ['C13', '13', 0],
  'Cm(maj7)': ['Cm(maj7)', 'm(maj7)', 0],
  Do: ['C', '', 0], 'Re menor': ['Dm', 'm', 2], La7: ['A7', '7', 9], 'Sol mayor 7': ['Gmaj7', 'maj7', 7],
  'Fa sostenido menor': ['F#m', 'm', 6], 'Si bemol': ['Bb', '', 10], 'Mi menor séptima': ['Em7', 'm7', 4], Lam: ['Am', 'm', 9],
  'Do con bajo en Sol': ['C/G', '', 0], Fmini: ['F', '', 5], 'C maj7': ['Cmaj7', 'maj7', 0], Faug: ['Faug', 'aug', 5]
};
for (const [txt, [sim, cal, raiz]] of Object.entries(casos)) {
  const a = leerAcorde(txt);
  ok(a && a.simbolo === sim && a.calidad === cal && a.raiz === raiz, `«${txt}» → ${sim}`, a ? `(${a.simbolo}, ${a.calidad}, ${a.raiz})` : '(null)');
}
const cm7 = leerAcorde('Cm7');
ok(cm7.es === 'Do menor séptima' && cm7.intervalos.join(' ') === '1 b3 5 b7' && cm7.clases.join(',') === '0,3,7,10', 'Cm7: nombre, intervalos y clases', JSON.stringify([cm7.es, cm7.intervalos, cm7.clases]));
ok(leerAcorde('F/A').bajo === 9, 'F/A lleva bajo 9');
ok(leerAcorde('xyz') === null && leerAcorde('H7') === null && leerAcorde('') === null, 'Textos que no son acordes → null');
ok(leerAcorde('Bb').notas.map(n => n.cifrado).join(' ') === 'B♭ D F', 'Bb se deletrea B♭ D F', leerAcorde('Bb').notas.map(n => n.cifrado).join(' '));
ok(leerAcorde('Cdim7').notas.map(n => n.latina).join(' ') === 'Do Mi♭ Sol♭ Si𝄫', 'Cdim7 se deletrea Do Mi♭ Sol♭ Si𝄫');

console.log('\nDigitaciones (con ACORDES primero)');
const v = k => voicings(k);
ok(forma(v('C')[0].t) === 'x32010', 'C da x32010', forma(v('C')[0].t));
ok(['320003', '320033'].includes(forma(v('G')[0].t)), 'G da 320003 o 320033', forma(v('G')[0].t));
ok(forma(v('F')[0].t) === '133211', 'F con cejilla da 133211', forma(v('F')[0].t));
ok(forma(v('Bm')[0].t) === 'x24432', 'Bm da x24432', forma(v('Bm')[0].t));
ok(v('Fmini')[0].t.join() === ACORDES.Fmini.t.join(), 'Fmini conserva su forma corta primero');
ok(v('A#')[0].t.join() === ACORDES.Bb.t.join(), 'A# usa la forma de Bb de ACORDES');

console.log('\nDigitaciones (solo búsqueda, sin ACORDES)');
const b = k => buscarVoicings(k, 4);
ok(forma(b('C')[0].t) === 'x32010', 'Búsqueda: C da x32010', b('C').map(x => forma(x.t)).join(' '));
ok(['320003', '320033'].includes(forma(b('G')[0].t)), 'Búsqueda: G da 320003 o 320033', b('G').map(x => forma(x.t)).join(' '));
ok(tiene(b('F'), '133211'), 'Búsqueda: F incluye 133211', b('F').map(x => forma(x.t)).join(' '));
ok(tiene(b('Bm'), 'x24432'), 'Búsqueda: Bm incluye x24432', b('Bm').map(x => forma(x.t)).join(' '));
ok(tiene(b('Am'), 'x02210') && tiene(b('Em'), '022000') && tiene(b('D'), 'xx0232'), 'Búsqueda: Am, Em y D abiertos');
const fC = b('C')[0], fF = b('F').find(x => forma(x.t) === '133211');
ok(fC.d.join('') === '032010', 'Dedos de C: 032010', fC.d.join(''));
ok(fF && fF.d.join('') === '134211', 'Dedos de F con cejilla: 134211', fF?.d.join(''));

// Toda forma devuelta cumple las reglas
function valida(simbolo, f) {
  const a = leerAcorde(simbolo), suenan = f.t.map((x, i) => (x < 0 ? null : AIRE[i] + x)).filter(x => x != null);
  const pcs = new Set(suenan.map(m => m % 12)), bajo = a.bajo ?? a.raiz;
  const grave = Math.min(...suenan) % 12;
  const permitidas = new Set([...a.clases, bajo]);
  return grave === bajo && [...pcs].every(p => permitidas.has(p)) && f.d.filter((d, i) => f.t[i] > 0).every(d => d >= 1 && d <= 4);
}
const RAICES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const CALS = ['', 'm', '7', 'maj7', 'm7'];
console.log('\nLas 12 raíces: mayor, menor y séptimas');
const faltan = [], invalidas = [], soloRelajada = [];
for (const r of RAICES) for (const c of CALS) {
  const s = r + c, vs = voicings(s);
  if (!vs.length) faltan.push(s);
  vs.forEach(f => { if (!valida(s, f)) invalidas.push(`${s} ${forma(f.t)}`); });
  if (!buscarVoicings(s, 4).length) soloRelajada.push(s);
}
ok(!faltan.length, `${RAICES.length * CALS.length} acordes con al menos una forma`, faltan.join(' '));
ok(!invalidas.length, 'Todas las formas tienen el bajo correcto, solo notas del acorde y dedos 1–4', invalidas.slice(0, 6).join(' · '));
ok(!soloRelajada.length, 'La búsqueda estricta (silenciadas solo en el grave) encuentra forma para todos', soloRelajada.join(' '));
const otros = ['Cm7b5', 'C#m7b5', 'Bb9', 'Dsus4', 'Gadd9', 'F/A', 'E5', 'Cdim', 'Caug', 'C6', 'Cm6', 'C13', 'Cm(maj7)', 'Esus2', 'A7sus4', 'Cdim7', 'E7#9', 'Am9'];
const sinForma = otros.filter(s => !voicings(s).length);
ok(!sinForma.length, 'Otras calidades también tienen forma', sinForma.join(' '));
console.log('    ejemplos:', ['Cm7b5', 'Bb9', 'C13', 'Cm(maj7)', 'F/A', 'Caug'].map(s => `${s} ${voicings(s, 2).map(f => forma(f.t)).join('/')}`).join(' · '));
ok(voicings('C', 4).length === 4 && new Set(voicings('C', 4).map(f => f.t.join())).size === 4, 'Cuatro formas de C sin duplicados');

console.log('\nTransposición');
ok(transponer('C', 2) === 'D', 'C +2 → D', transponer('C', 2));
ok(transponer('Am', 2) === 'Bm', 'Am +2 → Bm', transponer('Am', 2));
ok(transponer('F#m', 1, true) === 'Gm', 'F#m +1 con bemoles → Gm', transponer('F#m', 1, true));
ok(transponer('C', 1, true) === 'Db' && transponer('C', 1, false) === 'C#', 'C +1 → Db (bemoles) o C# (sostenidos)');
ok(transponer('G+D', 2) === 'A+E' && transponer('%', 3) === '%', 'Medios compases y % se respetan');
ok(transponer('Am/G', -2, true) === 'Gm/F', 'Am/G −2 → Gm/F', transponer('Am/G', -2, true));

console.log('\nIdentificación');
ok(identificar([0, 4, 7])?.simbolo === 'C', 'identificar [0,4,7] → C', identificar([0, 4, 7])?.simbolo);
ok(identificar([9, 0, 4], 9)?.simbolo === 'Am', 'identificar [9,0,4] con bajo La → Am');
ok(identificar([0, 4, 7], 7)?.simbolo === 'C/G', 'identificar [0,4,7] con bajo Sol → C/G');
ok(identificar([7, 11, 2, 5], 7)?.simbolo === 'G7', 'identificar G B D F → G7');
ok(identificar([0, 4])?.simbolo == null, 'Dos notas sin quinta → sin nombre');
const malIdent = [];
for (const k of Object.keys(ACORDES)) {
  const a = leerAcorde(k), ns = notasDeAcorde(k).filter(x => x != null), bajo = Math.min(...ns) % 12;
  const id = identificar(clasesDeAcorde(k), bajo);
  if (!id || new Set(id.clases).size === 0 || !(id.raiz === a.raiz || id.bajo === bajo || id.raiz === bajo)) malIdent.push(`${k}→${id?.simbolo}`);
}
ok(!malIdent.length, `Cada forma de ACORDES (${Object.keys(ACORDES).length}) se identifica con un nombre coherente`, malIdent.join(' '));

console.log('\nCampo armónico');
ok(campoArmonico('C', 'mayor').map(g => g.acorde.simbolo).join(' ') === 'C Dm Em F G Am Bdim', 'Do mayor: C Dm Em F G Am Bdim');
ok(campoArmonico('F', 'mayor').map(g => g.acorde.simbolo).join(' ') === 'F Gm Am Bb C Dm Edim', 'Fa mayor: F Gm Am Bb C Dm Edim');
ok(campoArmonico('A', 'menor').map(g => g.acorde.simbolo).join(' ') === 'Am Bdim C Dm Em F G', 'La menor: Am Bdim C Dm Em F G');
ok(clavesDe('G').join() === 'G,G_c', 'Claves de G en ACORDES: G y G_c', clavesDe('G').join());

console.log('\nRendimiento');
const t0 = performance.now();
for (const r of RAICES) for (const c of ['', 'm', '7', 'maj7', 'm7', 'sus4', 'add9', 'dim']) buscarVoicings(r + c, 4);
const ms = performance.now() - t0;
ok(ms < 4000, `96 búsquedas en ${Math.round(ms)} ms`);

console.log(`\n${bien} bien, ${mal} mal`);
process.exit(mal ? 1 : 0);
