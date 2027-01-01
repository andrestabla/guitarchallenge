// Reproductor: toca partituras del intérprete, el metrónomo y los ejemplos «Así suena» de las lecciones.
// Programa los sonidos poco a poco (1,5 s por delante) sobre el reloj del AudioContext.
import { cuerdaCurva, cuerdaPalma, armonico, tarareo, canto, piano, maraca } from '../dsp/sintesis.js';
import { midiAFrec, notasDeAcorde, leerNotas } from '../dsp/notas.js';
import { partitura, medidas, golpeDeNotas } from '../motor/interprete.js';

const ADELANTE = 1.5;

// Un solo evento de partitura. sim: true lo manda al bus que escucha el motor.
function sonarEvento(s, e, en, sim) {
  const gan = (e.gan ?? 0.25) / 0.25, sr = s.ctx.sampleRate;
  if (e.apagada) return s.apagada({ en, sim, gan, corta: e.corta });
  // La sacudida llega a su pico a los 12 ms: sale ese poco antes, para que caiga en el tiempo
  if (e.maraca != null) return s.sonar(s.bufer('maraca' + e.maraca, () => maraca(sr, { gan: 0.25 })), { en: en - 0.01, sim, gan });
  if (e.piano) {
    const b = s.bufer(`t${e.midi}:${e.piano}`, () => piano(midiAFrec(e.midi), sr, { gan: 0.25, dur: e.piano }));
    return s.sonar(b, { en, sim, gan });
  }
  if (e.voz) {
    const v = e.voz, datos = v.timbre ? canto(v.f, v.g, v.paso, sr, v.timbre, { gan: 0.25, semis: v.semis, silabas: v.s }) : tarareo(v.f, v.g, v.paso, sr, { gan: 0.25, semis: v.semis }), b = s.ctx.createBuffer(1, datos.length, sr);
    b.copyToChannel(datos, 0);
    return s.sonar(b, { en, sim, gan });
  }
  if (e.curva) {
    const datos = cuerdaCurva(midiAFrec(e.midi), e.curva, sr, { gan: 0.25, dur: e.dur, golpes: e.golpes });
    const b = s.ctx.createBuffer(1, datos.length, sr); b.copyToChannel(datos, 0);
    return s.sonar(b, { en, sim, gan, cuerda: e.cuerda });
  }
  if (e.palma) return s.sonar(s.bufer('p' + e.midi, () => cuerdaPalma(midiAFrec(e.midi), sr, { gan: 0.25 })), { en, sim, gan, cuerda: e.cuerda });
  if (e.armonico) return s.sonar(s.bufer('a' + e.midi, () => armonico(midiAFrec(e.midi), sr, { gan: 0.25 })), { en, sim, gan, cuerda: e.cuerda });
  return s.nota(e.midi, { en, sim, gan, cuerda: e.cuerda, corto: e.corto });
}

// Programador común: lista de tareas { t (s, reloj del contexto), hacer(t) }
function programar(s, tareas, alFin) {
  tareas.sort((a, b) => a.t - b.t);
  let i = 0, vivo = true;
  const paso = () => {
    if (!vivo) return;
    const hasta = s.ahora + ADELANTE;
    while (i < tareas.length && tareas[i].t <= hasta) { const q = tareas[i++]; if (q.t >= s.ahora - 0.02) q.hacer(q.t); }
    if (i >= tareas.length) { clearInterval(reloj); const ult = tareas.at(-1)?.t ?? s.ahora; fin = setTimeout(() => { if (vivo) { vivo = false; alFin?.(); } }, Math.max(0, (ult - s.ahora + 1.2) * 1000)); }
  };
  let fin = 0;
  const reloj = setInterval(paso, 100); paso();
  return { parar() { if (!vivo) return; vivo = false; clearInterval(reloj); clearTimeout(fin); s.callar(); } };
}

// Clics del metrónomo: desde = momento del primer clic; pulsos = cuántos
export function clicsMetronomo(cfg, desde, pulsos) {
  const m = medidas(cfg), porCompas = m.pulsosPorCompas;
  return Array.from({ length: pulsos }, (_, k) => ({ t: desde + k * (m.dBar / porCompas), acento: k % porCompas === 0 }));
}

// Un golpe del patrón con las notas de una forma cualquiera (no hace falta que el acorde esté en ACORDES).
// notas: [{ midi, cuerda }] de la 6.ª a la 1.ª, como las da notasDeForma
// fuerte: el golpe lleva acento; la subida y el punteo, que tocan menos cuerdas y más suave, suben más para igualar a una bajada
// aire: las cuerdas al aire para la letra A (ver golpeDeNotas)
export const golpeConForma = (notas, letra, t, fuerte = false, aire) => golpeDeNotas(notas, letra, t, { aire, ...(fuerte ? { gan: letra === 'U' || letra === 'P' ? 1.6 : 1.15 } : {}) });

// Las frases de un tarareo que suenan desde el pulso `desde`, como eventos. voz: { paso: valores por pulso, frases: [{ t (pulso), f, g, s? (sílabas) }], timbre? }
// (ver tarareo y canto en js/dsp/sintesis.js: con timbre, canta). Una frase empezada se recorta. pulso: segundos; semis: cuánto se transportó la canción.
// Con notas: [{ t, d (pulsos), m (midi), g (0 a 1) }] la melodía va al piano, una octava arriba de la voz y con la de abajo suave.
export function eventosDeVoz(voz, desde, pulso, semis = 0, gan = voz.notas ? 0.25 : voz.timbre ? 0.5 : 0.3) {
  if (voz.notas) return voz.notas.filter(n => n.t >= desde - 0.1).flatMap(n => {
    const t = Math.max(0, (n.t - desde) * pulso), dur = Math.ceil((n.d * pulso + 0.14) * 20) / 20, a = gan * (0.55 + 0.6 * n.g);
    return [{ t, midi: n.m + 12 + semis, gan: a, piano: dur }, { t, midi: n.m + semis, gan: a * 0.35, piano: dur }];
  });
  return voz.frases.flatMap(fr => {
    const quita = Math.max(0, Math.ceil((desde - fr.t) * voz.paso)), f = fr.f.slice(quita), g = fr.g.slice(quita);
    return f.length < 3 ? [] : [{ t: Math.max(0, (fr.t + quita / voz.paso - desde) * pulso), gan, voz: { f, g, paso: pulso / voz.paso, semis, ...(voz.timbre ? { timbre: voz.timbre, s: [0, ...(fr.s ?? []).map(i => i - quita).filter(i => i > 0)] } : {}) } }];
  });
}

// Toca una partitura que empieza en t0. o: { sim, metronomo: cfg de tiempo, cuenta: compases de cuenta atrás }
export function tocar(s, part, t0, o = {}) {
  const tareas = part.eventos.map(e => ({ t: t0 + e.t, hacer: en => sonarEvento(s, e, en, o.sim) }));
  if (o.metronomo) {
    const m = medidas(o.metronomo), cuenta = o.cuenta ?? 0, n = Math.round((part.duracion / m.dBar + cuenta) * m.pulsosPorCompas);
    clicsMetronomo(o.metronomo, t0 - cuenta * m.dBar, n).forEach(c => tareas.push({ t: c.t, hacer: en => s.clic(en, c.acento) }));
  }
  return programar(s, tareas, o.alFin);
}
// Solo metrónomo durante un número de compases
export function metronomo(s, cfg, desde, compases, alFin) {
  const m = medidas(cfg);
  return programar(s, clicsMetronomo(cfg, desde, Math.round(compases * m.pulsosPorCompas)).map(c => ({ t: c.t, hacer: en => s.clic(en, c.acento) })), alFin);
}

// Convierte un SONIDO de las lecciones en una partitura
export function partituraDeSonido(son) {
  if (son.acorde && !son.ritmo) {
    const ev = notasDeAcorde(son.acorde).map((midi, cuerda) => (midi == null ? null : { midi, cuerda })).filter(Boolean)
      .map((n, k) => ({ t: k * 0.045, ...n, gan: 0.2 }));
    return { eventos: ev, duracion: 2.5 };
  }
  if (son.intervalo) {
    const [a, b] = son.intervalo.map(x => leerNotas(x)[0]);
    return { eventos: [{ t: 0, midi: a.midi, cuerda: 6 - a.cuerda, gan: 0.25 }, { t: 1, midi: b.midi, cuerda: 6 - b.cuerda, gan: 0.25 },
      { t: 2.2, midi: a.midi, cuerda: 6 - a.cuerda, gan: 0.22 }, { t: 2.2, midi: b.midi, cuerda: a.cuerda === b.cuerda ? null : 6 - b.cuerda, gan: 0.22 }], duracion: 4 };
  }
  if (son.notas) return partitura({ comprobador: 'melodia', notas: son.notas, bpm: son.bpm ?? 70 });
  const patron = son.patron || son.ritmo || 'D_D_D_D_';
  const compas = son.compas ?? (patron.length === 8 ? 4 : 3);
  const compases = son.progresion || Array.from({ length: son.compases ?? 2 }, () => son.acorde || 'Em');
  return partitura({ comprobador: 'cancion', bpm: son.bpm ?? 80, compas, patron, compases, corto: son.corto });
}
export function tiempoDeSonido(son) {
  const patron = son.patron || son.ritmo;
  if (!patron || son.notas) return null;
  return { bpm: son.bpm ?? 80, compas: son.compas ?? (patron.length === 8 ? 4 : 3) };
}
// Reproduce un SONIDO. Devuelve { parar }
// Con ritmo o patrón suena el metrónomo debajo (1 acentuado), salvo con o.metronomo === false:
// los ítems de los retos de oído lo apagan para que el clic no dé la respuesta (compás, 1, compases).
export async function reproducir(s, son, alFin, o = {}) {
  await s.preparar();
  const part = partituraDeSonido(son), tiempo = o.metronomo === false ? null : tiempoDeSonido(son);
  return tocar(s, part, s.ahora + 0.15, { metronomo: tiempo, alFin });
}
