// Banco de confiabilidad: toca todos los retos de las lecciones que se responden con la guitarra (también las preguntas con
// «toca») en condiciones parecidas a las reales, y cuenta los rechazos a quien toca bien y las aprobaciones a quien toca mal.
// De la demostración y la práctica de cada lección comprueba que se pueden completar. Tarda varios minutos.
//   node pruebas/banco.mjs            todos los niveles
//   node pruebas/banco.mjs 1          un nivel       · node pruebas/banco.mjs 1.05   una lección
//   node pruebas/banco.mjs 2 parte/de   reparte el trabajo en varios procesos (1/8, 2/8…)
// Condiciones de quien toca bien: se apoya el dedo en la cuerda antes de pulsar, cuenta en voz alta, suena en un cuarto con
// eco, el micrófono es de celular (sin graves) o capta muy poco, y el pulso tiene ±25 ms de variación humana.
import { Motor } from '../js/motor/nucleo.js';
import { ComprobadorAcorde } from '../js/comprobadores/acorde.js';
import { ComprobadorCancion } from '../js/comprobadores/cancion.js';
import { ComprobadorMelodia } from '../js/comprobadores/melodia.js';
import { ComprobadorNota } from '../js/comprobadores/nota.js';
import { ComprobadorTecnica } from '../js/comprobadores/tecnica.js';
import { ComprobadorCreacion } from '../js/comprobadores/creacion.js';
import { ComprobadorEco } from '../js/comprobadores/eco.js';
import { golpe, partitura } from '../js/motor/interprete.js';
import { azar } from '../js/dsp/sintesis.js';
import { clasesDeEscala, leerNotas } from '../js/dsp/notas.js';
import { retoPara } from '../js/contenido/indice.js';
import { tocar, alimentar, conApoyos, conVoz } from './sim.mjs';
import { pathToFileURL } from 'node:url';

const CLASE = { cancion: ComprobadorCancion, pulso: ComprobadorCancion, melodia: ComprobadorMelodia, acorde: ComprobadorAcorde, nota: ComprobadorNota, tecnica: ComprobadorTecnica, creacion: ComprobadorCreacion };
export const BIEN = {
  limpio: {}, 'apoya el dedo': { apoyo: 0.12 }, 'apoya fuerte y cuarto con eco': { apoyo: 0.25, sala: 0.35 }, 'cuenta en voz alta': { voz: 0.08 },
  'celular, dedo y voz': { apoyo: 0.1, voz: 0.06, pasaAltos: 150 }, 'micrófono muy bajo': { nivel: 0.06, apoyo: 0.1 }
};
const MAL = { 'media nota de retraso': { tarde: 0.5 }, 'toca sin parar': { relleno: true } };
// Errores típicos de los retos sin patrón ni melodía: cada uno cambia los eventos de la versión bien tocada
const cambiar = f => ({ cambiar: f });
const MAL_DE = {
  nota: { 'guitarra desafinada 60 cents': cambiar(ev => ev.map(e => ({ ...e, cents: 60 }))) },
  tecnica: { 'sin la técnica': cambiar((ev, r) => ev.map(e => ({ ...e, curva: undefined, golpes: undefined, palma: false, armonico: false, midi: r.tipo === 'armonico' ? leerNotas(r.desde.replace(/-\d+/, '-0'))[0].midi : e.midi }))) },
  creacion: {
    'solo un acorde, a destiempo': { si: r => !r.requisitos?.escala, ...cambiar((ev, r) => Array.from({ length: r.compases * 5 }, (_, k) => golpe('G', 'D', k * 0.37 * 60 / r.bpm * 2)).flat()) },
    'la mitad de las notas fuera de la escala': { si: r => r.requisitos?.escala, ...cambiar((ev, r) => { const d = new Set(clasesDeEscala(r.requisitos.escala.tonica, r.requisitos.escala.tipo)); return ev.map((e, i) => { let m = e.midi; if (i % 2) while (d.has(m % 12)) m++; return { ...e, midi: m }; }); }) }
  }
};

// Toca un reto con unas condiciones y devuelve el resultado del comprobador
export function probarReto(reto, o = {}, sr = 48000) {
  const r = azar(o.semilla ?? 11), t0 = 1.2, conTiempo = reto.bpm != null && reto.comprobador !== 'acorde';
  const part = partitura(reto);
  if (o.cambiar) part.eventos = o.cambiar(part.eventos, reto);
  const slot = conTiempo ? 60 / reto.bpm / (reto.compas === 6 ? 3 : 2) : 0;   // en 6/8 el pulso tiene tres corcheas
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

// Una pregunta que se responde tocando. o.mal: toca otra cosa (un semitono arriba, u otro acorde de la lista)
export function probarEco(toca, octava, o = {}, sr = 48000) {
  const r = azar(o.semilla ?? 11), t0 = 1.2, n = toca.nota ? leerNotas(toca.nota)[0] : null;
  let ev = n ? [{ t: t0, cuerda: 6 - n.cuerda, midi: n.midi + (o.mal ? 1 : 0), gan: 0.25 }]
    : golpe(o.mal ? toca.entre.find(a => a !== toca.acorde) : toca.acorde, 'D', t0);
  if (o.nivel) ev = ev.map(e => ({ ...e, gan: (e.gan ?? 0.25) * o.nivel }));
  const ap = o.apoyo ? conApoyos(ev, [{ t: t0, ev }], r, o.apoyo * (o.nivel ?? 1)) : null;
  const y = tocar(ap?.eventos ?? ev, sr, 4, { semilla: 7, ruido: 0.002 * (o.nivel ?? 1), sala: o.sala, pasaAltos: o.pasaAltos });
  ap?.sumar(y, sr);
  const m = new Motor(sr); m.ataques.piso = o.nivel ? 2e-8 : 2e-7; if (o.nivel) m.rmsMin = 0.0005;
  const dichos = [], ch = new ComprobadorEco(m, toca, { octava: toca.octava ?? octava, alIntento: x => dichos.push(x) });
  ch.iniciar(0.5 * sr); alimentar(m, y);
  const primero = dichos.find(x => !x.nulo);
  return { aprobado: !!primero?.ok, dicho: dichos.map(x => x.texto).join(' / ') || 'nada' };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const que = process.argv[2] ?? '', [parte, de] = (process.argv[3] ?? '1/1').split('/').map(Number), cuenta = {};
  const lecciones = [];
  for (const n of [1, 2, 3, 4]) lecciones.push(...(await import(`../js/contenido/nivel-${n}.js`)).NIVEL.lecciones);
  const conToca = l => ['valida', 'practica'].flatMap(momento => { const c = retoPara(l, momento); return (c.preguntas ?? c.items ?? []).map((q, k) => ({ q, k, momento, octava: c.comprobador === 'oido' })); }).filter(x => x.q.toca);
  const lista = lecciones.filter(l => (CLASE[l.reto.comprobador] || conToca(l).length) && (!que || l.id === que || (que.length === 1 && l.id.startsWith(que)))).filter((_, i) => i % de === parte - 1);
  const anotar = (nombre, espera, r, quien) => {
    const c = cuenta[nombre] ??= { espera, bien: 0, total: 0 };
    c.total++; if (r.aprobado === espera) c.bien++;
    else console.log(`  ✗ ${quien} · ${nombre}: ${r.aprobado ? 'aprobó' : 'no aprobó'} ${JSON.stringify(r, (k, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v))}`);
  };
  for (const l of lista) {
    const tipo = l.reto.comprobador, conPulso = l.reto.bpm && tipo !== 'acorde';
    if (!CLASE[tipo]) {
      for (const { q, k, momento, octava } of conToca(l)) {
        const quien = `${l.id} ${tipo} ${momento} ítem ${k + 1}`;
        for (const [nombre, o] of Object.entries(BIEN)) if (!o.voz) anotar(nombre, true, probarEco(q.toca, octava, o), quien);
        anotar('responde otra cosa', false, probarEco(q.toca, octava, { mal: true }), quien);
      }
      continue;
    }
    const malos = { ...(conPulso && tipo !== 'creacion' ? MAL : {}), ...MAL_DE[tipo] };
    for (const [nombre, o, espera] of [...Object.entries(BIEN).map(([n, o]) => [n, o, true]), ...Object.entries(malos).map(([n, o]) => [n, o, false])]) {
      if (o.voz && !l.reto.bpm) continue;                                           // sin pulso, ninguna lección pide contar en voz alta
      if (o.si && !o.si(l.reto)) continue;
      if (nombre === 'toca sin parar' && tipo === 'melodia') continue;               // ahí pesa la nota, no los golpes de más
      anotar(nombre, espera, probarReto(l.reto, o), `${l.id} ${tipo}`);
    }
    for (const momento of ['muestra', 'practica']) anotar(momento === 'muestra' ? 'la demostración' : 'la práctica', true, probarReto(retoPara(l, momento)), `${l.id} ${tipo}`);
  }
  for (const [n, c] of Object.entries(cuenta)) console.log(`${c.espera ? 'toca bien' : 'toca mal '} · ${n}: ${c.bien} de ${c.total} ${c.espera ? 'aprueban' : 'no aprueban'}`);
}
