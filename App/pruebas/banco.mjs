// Banco de confiabilidad: toca los retos con tiempo y los de notas de las lecciones en condiciones parecidas a las reales
// y cuenta los rechazos a quien toca bien y las aprobaciones a quien toca mal. Tarda varios minutos.
//   node pruebas/banco.mjs            todos los niveles
//   node pruebas/banco.mjs 1          un nivel       · node pruebas/banco.mjs 1.05   una lección
//   node pruebas/banco.mjs 2 parte/de   reparte el trabajo en varios procesos (1/8, 2/8…)
// Condiciones de quien toca bien: se apoya el dedo en la cuerda antes de pulsar, cuenta en voz alta, suena en un cuarto con
// eco, el micrófono es de celular (sin graves) o capta muy poco, y el pulso tiene ±25 ms de variación humana.
import { Motor } from '../js/motor/nucleo.js';
import { ComprobadorAcorde } from '../js/comprobadores/acorde.js';
import { ComprobadorCancion } from '../js/comprobadores/cancion.js';
import { ComprobadorMelodia } from '../js/comprobadores/melodia.js';
import { partitura } from '../js/motor/interprete.js';
import { azar } from '../js/dsp/sintesis.js';
import { tocar, alimentar, conApoyos, conVoz } from './sim.mjs';
import { pathToFileURL } from 'node:url';

const CLASE = { cancion: ComprobadorCancion, pulso: ComprobadorCancion, melodia: ComprobadorMelodia, acorde: ComprobadorAcorde };
export const BIEN = {
  limpio: {}, 'apoya el dedo': { apoyo: 0.12 }, 'apoya fuerte y cuarto con eco': { apoyo: 0.25, sala: 0.35 }, 'cuenta en voz alta': { voz: 0.08 },
  'celular, dedo y voz': { apoyo: 0.1, voz: 0.06, pasaAltos: 150 }, 'micrófono muy bajo': { nivel: 0.06, apoyo: 0.1 }
};
const MAL = { 'media nota de retraso': { tarde: 0.5 }, 'toca sin parar': { relleno: true } };

// Toca un reto con unas condiciones y devuelve el resultado del comprobador
export function probarReto(reto, o = {}, sr = 48000) {
  const r = azar(o.semilla ?? 11), t0 = 1.2, conTiempo = reto.bpm != null && reto.comprobador !== 'acorde';
  const part = partitura(reto), slot = conTiempo ? 60 / reto.bpm / (reto.compas === 6 ? 3 : 2) : 0;   // en 6/8 el pulso tiene tres corcheas
  // Un golpe son varias cuerdas: se mueve entero
  const grupos = [];
  [...part.eventos].sort((a, b) => a.t - b.t).forEach(e => { const g = grupos.at(-1); if (g && e.t - g.t < 0.09) g.ev.push(e); else grupos.push({ t: e.t, ev: [e] }); });
  let ev = [];
  for (const g of grupos) { const d = (r() - 0.5) * 0.05 + (o.tarde ?? 0) * slot; g.t += d + t0; g.ev.forEach(e => ev.push({ ...e, t: e.t + d + t0 })); }
  if (o.relleno) for (let t = t0; t < t0 + part.duracion; t += 0.16) if (!grupos.some(g => Math.abs(g.t - t) < 0.05)) [40, 47, 52, 55].forEach((midi, c) => ev.push({ t: t + c * 0.01, cuerda: c, midi, gan: 0.2 }));
  if (o.nivel) ev = ev.map(e => ({ ...e, gan: (e.gan ?? 0.25) * o.nivel }));
  const dur = part.duracion + t0 + 3, ap = o.apoyo ? conApoyos(ev, grupos, r, o.apoyo * (o.nivel ?? 1)) : null;
  const y = tocar(ap?.eventos ?? ev, sr, dur, { semilla: 7, ruido: 0.002 * (o.nivel ?? 1), sala: o.sala, pasaAltos: o.pasaAltos });
  ap?.sumar(y, sr);
  if (o.voz) conVoz(y, sr, t0, part.duracion, conTiempo ? slot : 0.5, o.voz, r);
  const m = new Motor(sr); m.ataques.piso = o.nivel ? 2e-8 : 2e-7; if (o.nivel) m.rmsMin = 0.0005;
  const ch = new CLASE[reto.comprobador](m, { latencia: 0, ...reto });
  if (reto.comprobador === 'acorde') ch.iniciar(); else ch.iniciar(conTiempo ? Math.round(t0 * sr) : undefined);
  alimentar(m, y);
  if (reto.comprobador === 'melodia' && !conTiempo && !ch.e.terminado) ch.terminar();
  return ch.e.resultado ?? { aprobado: false, racha: ch.e.racha };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const que = process.argv[2] ?? '', [parte, de] = (process.argv[3] ?? '1/1').split('/').map(Number), cuenta = {};
  const lecciones = [];
  for (const n of [1, 2, 3, 4]) lecciones.push(...(await import(`../js/contenido/nivel-${n}.js`)).NIVEL.lecciones);
  const lista = lecciones.filter(l => CLASE[l.reto.comprobador] && (!que || l.id === que || (que.length === 1 && l.id.startsWith(que)))).filter((_, i) => i % de === parte - 1);
  for (const l of lista) {
    const casos = [...Object.entries(BIEN).map(([n, o]) => [n, o, true]), ...(l.reto.bpm && l.reto.comprobador !== 'acorde' ? Object.entries(MAL).map(([n, o]) => [n, o, false]) : [])];
    for (const [nombre, o, espera] of casos) {
      if (o.voz && !l.reto.bpm) continue;                                           // sin pulso, ninguna lección pide contar en voz alta
      if (nombre === 'toca sin parar' && l.reto.comprobador === 'melodia') continue;   // ahí pesa la nota, no los golpes de más
      const r = probarReto(l.reto, o), c = cuenta[nombre] ??= { espera, bien: 0, total: 0 };
      c.total++; if (r.aprobado === espera) c.bien++;
      else console.log(`  ✗ ${l.id} ${l.reto.comprobador} · ${nombre}: ${r.aprobado ? 'aprobó' : 'no aprobó'} ${JSON.stringify(r, (k, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v))}`);
    }
  }
  for (const [n, c] of Object.entries(cuenta)) console.log(`${c.espera ? 'toca bien' : 'toca mal '} · ${n}: ${c.bien} de ${c.total} ${c.espera ? 'aprueban' : 'no aprueban'}`);
}
