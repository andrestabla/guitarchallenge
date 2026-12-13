// Prueba de ida y vuelta del analizador de cifrados (pruebas/transcribir-cifrado.mjs): toca con la guitarra sintetizada
// una progresión conocida, con ruido y sala, la analiza y compara compás por compás. Uso: node pruebas/probar-transcripcion.mjs
import { transcribir } from './transcribir-cifrado.mjs';
import { tocar } from './sim.mjs';
import { partitura } from '../js/motor/interprete.js';
import { leerAcorde } from '../js/dsp/voicings.js';

let bien = 0, mal = 0;
const ok = (c, t) => { if (c) { bien++; console.log('  ✓ ' + t); } else { mal++; console.log('  ✗ ' + t); } };
const igual = (a, b) => a.split('+').map(x => leerAcorde(x)?.simbolo).join('+') === b.split('+').map(x => leerAcorde(x)?.simbolo).join('+');

// Alinea el resultado con lo tocado (el análisis puede empezar unos compases tarde) y cuenta aciertos
function aciertos(esperado, obtenido) {
  let mejor = { n: 0, d: 0 };
  for (let d = -2; d <= 4; d++) {
    let n = 0;
    obtenido.forEach((c, i) => { const e = esperado[i + d]; if (e && igual(e, c.acorde)) n++; });
    if (n > mejor.n) mejor = { n, d };
  }
  return mejor;
}

// Lo que suena encima en una grabación real: una voz (melodía de la escala con vibrato), el bajo y una batería
function mezclar(y, sr, k, t0) {
  let semilla = 11; const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
  const pulso = 60 / k.bpm, escala = [0, 2, 4, 5, 7, 9, 11], raiz = leerAcorde(k.tono).raiz;
  const tono = (midi, ini, dur, gan, vib = 0) => { const a = Math.round(ini * sr), n = Math.round(dur * sr); for (let i = 0; i < n && a + i < y.length; i++) { const t = i / sr, f = 440 * 2 ** ((midi - 69) / 12) * (1 + vib * Math.sin(2 * Math.PI * 5.5 * t)), env = Math.min(1, t / 0.03, (dur - t) / 0.05); y[a + i] += gan * env * Math.sin(2 * Math.PI * f * t); } };
  k.compases.forEach((c, b) => {
    const ini = t0 + b * 4 * pulso, ac = leerAcorde(c.split('+')[0]);
    tono(36 + ac.raiz, ini, 2 * pulso, 0.12); tono(36 + ac.raiz, ini + 2 * pulso, 2 * pulso, 0.12);   // bajo
    for (let q = 0; q < 8; q++) tono(64 + raiz + escala[Math.floor(azar() * 7)], ini + q * pulso / 2, pulso / 2, 0.07, 0.006);   // voz
    for (let q = 0; q < 4; q++) { const a = Math.round((ini + q * pulso) * sr), n = Math.round(0.08 * sr); for (let i = 0; i < n && a + i < y.length; i++) y[a + i] += (azar() * 2 - 1) * 0.12 * (1 - i / n) * (q % 2 ? 1 : 0.6); }   // batería
  });
}

const casos = [
  { nombre: 'Balada en G, 76 ppm', bpm: 76, compas: 4, patron: 'D_DU_UDU', tono: 'G', compases: 'G G D D G D Em C G D Em C C G D Em C G D D Em Em C C G G D D C G D G'.split(' ') },
  { nombre: 'Bolero en Am con E7, 72 ppm', bpm: 72, compas: 4, patron: 'B_R_B_RR', tono: 'Am', compases: 'Am Am Dm Dm E7 E7 Am Am Dm Dm Am Am E7 E7 Am Am C C G7 G7 C C E7 E7 Am Am Dm E7 Am Am'.split(' ') },
  { nombre: 'Balada en C con voz, bajo y batería encima, 80 ppm', bpm: 80, compas: 4, patron: 'D_DU_UDU', tono: 'C', mezcla: true, compases: 'C C G G Am Am F F C G Am F C G F F Am F C G Am F G G C C'.split(' ') },
  { nombre: 'Rock en D con medio compás, 120 ppm', bpm: 120, compas: 4, patron: 'D_DUDUDU', tono: 'D', compases: 'D D G A D D G A Bm G D A Bm G A A D G+A D G+A D D'.split(' ') }
];
for (const k of casos) {
  console.log(`\n${k.nombre}`);
  const sr = 22050, t0 = 1.0;
  const { eventos, duracion } = partitura({ comprobador: 'cancion', bpm: k.bpm, compas: k.compas, patron: k.patron, compases: k.compases });
  const y = tocar(eventos.map(e => ({ ...e, t: e.t + t0 })), sr, duracion + t0 + 2, { ruido: 0.004, sala: 0.25, semilla: 3 });
  if (k.mezcla) mezclar(y, sr, k, t0);
  const r = transcribir(y, sr, { compas: k.compas });
  ok(Math.abs(r.bpm - k.bpm) <= 3, `tempo: ${r.bpm} ppm (tocado a ${k.bpm})`);
  ok(leerAcorde(r.tono)?.simbolo === leerAcorde(k.tono)?.simbolo, `tono: ${r.tono} (es ${k.tono})`);
  const a = aciertos(k.compases, r.compases);
  ok(a.n >= 0.85 * r.compases.length, `acordes: ${a.n} de ${r.compases.length} compases bien (desfase ${a.d})`);
  if (a.n < r.compases.length) console.log('    obtenido: ' + r.compases.map(c => c.acorde).join(' '));
}
console.log(`\n${bien} de ${bien + mal} comprobaciones pasaron.`);
if (mal) process.exit(1);
