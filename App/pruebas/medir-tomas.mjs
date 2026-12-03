// Repite tomas reales (grabadas en el Lab, «Tomas para calibrar») con el motor y los comprobadores de hoy.
// Uso: node pruebas/medir-tomas.mjs <toma.wav | carpeta> [-v]
// Por cada toma dice qué oyó el motor (golpes, notas firmes) y, por cada reto que corría, qué decide hoy
// el comprobador frente a lo que decidió la app al grabar y a lo que dice quien tocó («bien» o «errores»).
// Sirve para medir falsos rechazos y falsas aprobaciones, y para comparar un cambio del motor o de un umbral
// (o una biblioteca nueva) contra las mismas tomas. Un WAV sin datos de la app solo da el resumen del motor.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { leerWav } from '../js/dsp/wav.js';
import { nombreNota } from '../js/dsp/notas.js';
import { repetirToma } from './tomas.mjs';

const VERBOSO = process.argv.includes('-v');
const rutas = process.argv.slice(2).filter(a => !a.startsWith('-'));
if (!rutas.length) { console.log('Uso: node pruebas/medir-tomas.mjs <toma.wav | carpeta> [-v]'); process.exit(1); }
const archivos = rutas.flatMap(r => statSync(r).isDirectory() ? readdirSync(r).filter(f => /\.wav$/i.test(f)).sort().map(f => join(r, f)) : [r]);

const pct = x => (x == null ? '–' : `${Math.round(x * 100)} %`);
const veredicto = r => (r == null ? 'sin resultado' : r.aprobado ? `aprueba (${r.puas ?? 0} púas, ${pct(r.puntaje)})` : `no aprueba (${pct(r.puntaje)})`);

let total = 0, dudosos = 0;
for (const archivo of archivos) {
  let toma, r;
  try { const b = readFileSync(archivo); toma = leerWav(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); r = repetirToma(toma); }
  catch (e) { console.log(`\n${basename(archivo)}: ${e.message}`); continue; }
  const { meta, sr } = toma, a = r.ajustes;
  console.log(`\n${basename(archivo)} · ${r.segundos.toFixed(1)} s a ${sr} Hz` + (meta?.etiqueta ? ` · quien tocó dice: ${meta.etiqueta}` : ' · sin datos de la app'));
  if (a) console.log(`  motor al grabar: ruido ${a.ruido ? a.ruido.toExponential(2) : 'sin medir'}, umbral de nota ${a.rmsMin.toExponential(2)}, piso de golpes ${a.piso.toExponential(2)}, latencia ${Math.round((a.latencia ?? 0) * 1000)} ms`);
  const n = r.notas.length;
  console.log(`  oyó ${r.golpes} ${r.golpes === 1 ? 'golpe' : 'golpes'} y ${n} ${n === 1 ? 'nota firme' : 'notas firmes'}` + (n ? `: ${r.notas.slice(0, VERBOSO ? 999 : 16).map(x => nombreNota(x.midi)).join(' ')}${!VERBOSO && n > 16 ? ' …' : ''}` : ''));
  for (const x of r.retos) {
    console.log(`  ${x.leccion ? `${x.leccion.id} ${x.leccion.momento}` : 'reto'} · ${x.comprobador} · hoy: ${veredicto(x.hoy)} · al grabar: ${x.comprobador === 'ubicar' ? 'ver el resultado del cuestionario' : veredicto(x.alGrabar)}${x.dudoso ? `  ← ${meta.etiqueta === 'bien' ? 'falso rechazo' : 'falsa aprobación'}` : ''}`);
    if (VERBOSO && x.hoy) console.log('     ', JSON.stringify(x.hoy));
  }
  if (!r.retos.length && meta) console.log('  la toma no tiene retos: grábala mientras haces un reto');
  total += r.retos.length; dudosos += r.retos.filter(x => x.dudoso).length;
}
console.log(`\n${archivos.length} ${archivos.length === 1 ? 'toma' : 'tomas'}, ${total} retos repetidos, ${dudosos} que no coinciden con lo que dice quien tocó.`);
