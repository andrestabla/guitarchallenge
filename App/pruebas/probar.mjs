// Pruebas del motor con guitarra sintetizada.  Uso: node pruebas/probar.mjs
import { Motor } from '../js/motor/nucleo.js';
import { yin } from '../js/dsp/yin.js';
import { AIRE, ORDINAL, midiAFrec, centsEntre, notasDeAcorde, nombreNota, leerNotas } from '../js/dsp/notas.js';
import { cuerdaPulsada, azar } from '../js/dsp/sintesis.js';
import { ComprobadorNota } from '../js/comprobadores/nota.js';
import { ComprobadorAcorde } from '../js/comprobadores/acorde.js';
import { ComprobadorCancion } from '../js/comprobadores/cancion.js';
import { ComprobadorMelodia } from '../js/comprobadores/melodia.js';
import { ComprobadorTecnica } from '../js/comprobadores/tecnica.js';
import { ComprobadorCreacion } from '../js/comprobadores/creacion.js';
import { ComprobadorEco } from '../js/comprobadores/eco.js';
import { golpe } from '../js/motor/interprete.js';
import { partitura } from '../js/motor/interprete.js';
import { ComprobadorUbicar } from '../js/comprobadores/ubicar.js';
import { medirRetraso } from '../js/dsp/retraso.js';
import { tocar, rasgueo, alimentar, conApoyos } from './sim.mjs';
import { BIEN, probarReto } from './banco.mjs';
import { consejoLejos } from '../js/ui/afinador.js';
import { escribirWav, leerWav } from '../js/dsp/wav.js';
import { repetirToma } from './tomas.mjs';
import { NIVEL as NIVEL_1 } from '../js/contenido/nivel-1.js';
import { NIVEL as NIVEL_2 } from '../js/contenido/nivel-2.js';
import { NIVEL as NIVEL_4 } from '../js/contenido/nivel-4.js';

let fallas = 0, total = 0;
const ok = (cond, texto) => { total++; if (!cond) fallas++; console.log((cond ? '  ✓ ' : '  ✗ ') + texto); };
const titulo = t => console.log('\n' + t);
const VERBOSO = process.argv.includes('-v');

for (const sr of process.argv.includes('--rapido') ? [48000] : [48000, 44100]) {
  console.log(`\n══════ ${sr} Hz ══════`);

  titulo('1. Altura de una cuerda suelta (YIN)');
  for (const pasaAltos of [0, 150]) {
    let peor = 0;
    AIRE.forEach(m => [-30, -10, 0, 12, 25].forEach(c => {
      const y = tocar([{ t: 0, cuerda: 0, midi: m, cents: c }], sr, 1, { pasaAltos });
      const p = yin(y.subarray(Math.round(0.3 * sr), Math.round(0.3 * sr) + 4096), sr);
      const err = p.frec ? Math.abs(centsEntre(p.frec, midiAFrec(m)) - c) : 999;
      peor = Math.max(peor, err);
    }));
    ok(peor < 3, `error máximo ${peor.toFixed(2)} cents en 30 casos` + (pasaAltos ? ' (micrófono sin graves)' : ''));
  }

  titulo('2. Comprobador Nota: afinar las seis cuerdas');
  {
    const afinada = [3, -4, 2, -6, 5, -2];
    const correr = (cents, pasaAltos = 0) => {
      const m = new Motor(sr), ch = new ComprobadorNota(m, { objetivos: AIRE, tolerancia: 15, sostenido: 1, modo: 'secuencia' });
      ch.iniciar();
      alimentar(m, tocar(AIRE.map((midi, i) => ({ t: 0.4 + i * 2.2, cuerda: i, midi, cents: cents[i] })), sr, 14, { pasaAltos }));
      return ch.e;
    };
    let e = correr(afinada);
    ok(e.terminado && e.resultado?.aprobado, `seis cuerdas afinadas → aprueba (${e.resultado?.puas} púas, peor ${e.resultado?.peor.toFixed(1)} cents)`);
    e = correr(afinada, 150);
    ok(e.terminado && e.resultado?.aprobado, 'igual con micrófono sin graves → aprueba');
    e = correr([3, -4, -30, -6, 5, -2]);
    ok(!e.terminado && e.idx === 2, `4.ª cuerda 30 cents baja → se queda esperando en la ${ORDINAL[e.idx]}`);
    e = correr([3, -4, 2, 22, 5, -2]);
    ok(!e.terminado && e.idx === 3, `3.ª cuerda 22 cents alta → se queda esperando en la ${ORDINAL[e.idx]}`);
  }

  titulo('3. Comprobador Acorde: cuerda por cuerda');
  {
    // Construye la interpretación de varios acordes seguidos. alterar(acordeN, cuerda) → evento distinto o varios
    const interpretar = (acordes, alterar, paso = 0.7) => {
      alterar = alterar || (() => null);
      const ev = []; let t = 0.6;
      acordes.forEach((k, n) => {
        notasDeAcorde(k).forEach((midi, cuerda) => {
          if (midi == null) return;
          const alt = alterar(n, cuerda, midi);
          if (alt) { ev.push({ t, cuerda, ...alt }); t += paso; }
          ev.push({ t, cuerda, midi }); t += paso;
        });
        t += -paso + 0.37 + 2.5 + 0.5;
      });
      return { ev, dur: t + 1 };
    };
    const correr = (acordes, alterar, o = {}) => {
      const m = new Motor(sr), reg = [];
      const ch = new ComprobadorAcorde(m, { acordes: ['Em', 'Am'], racha: 4, pausa: 2.5 }, e => { if (e.ultimo && e.ultimo !== reg.at(-1)) reg.push(e.ultimo); });
      ch.iniciar();
      const { ev, dur } = interpretar(acordes, alterar, o.paso);
      alimentar(m, tocar(ev, sr, dur, o));
      return { e: ch.e, reg };
    };
    let r = correr(['Em', 'Am', 'Em', 'Am']);
    if (VERBOSO) r.reg.forEach(u => u.medida && console.log('     ', u.estado, nombreNota(u.sono), 'energía', u.medida.energia.toFixed(4), 'pureza', u.medida.pureza.toFixed(2), 'puntaje', u.medida.puntaje.toFixed(3), '2.º', u.medida.segundo.toFixed(3)));
    ok(r.e.terminado && r.e.resultado?.puas === 3, `Mi menor y La menor limpios dos veces → aprueba con ${r.e.resultado?.puas} púas`);
    r = correr(['Em', 'Am', 'Em', 'Am'], null, { pasaAltos: 150 });
    ok(r.e.terminado && r.e.resultado?.puas === 3, 'igual con micrófono sin graves → aprueba');
    r = correr(['Em', 'Am', 'Em', 'Am'], null, { ruido: 0.01 });
    ok(r.e.terminado && r.e.resultado?.aprobado, 'igual con ruido de fondo cinco veces mayor → aprueba');
    r = correr(['Em', 'Am', 'Em', 'Am'], null, { paso: 0.45 });
    if (VERBOSO) r.reg.forEach(u => console.log('     rápido:', u.estado, u.cuerda ?? '', u.sono != null ? nombreNota(u.sono) : '', u.medida ? 'energía ' + u.medida.energia.toFixed(4) + ' pureza ' + u.medida.pureza.toFixed(2) : ''));
    ok(r.e.terminado && r.e.resultado?.aprobado, 'igual tocando más rápido (una cuerda cada 0,45 s) → aprueba');
    r = correr(['Em'], (n, cuerda) => (cuerda === 2 ? { midi: 50 } : null));        // 4.ª al aire: olvidó el dedo 3
    const otra = r.reg.find(u => u.estado === 'otra');
    ok(otra && otra.sono === 50 && r.reg.some(u => u.estado === 'acorde-repetir'), `4.ª cuerda sin pisar → la marca como otra nota (oyó ${otra ? nombreNota(otra.sono) : '—'}) y pide repetir el acorde`);
    r = correr(['Em'], (n, cuerda) => (cuerda === 1 ? { apagada: true } : null));
    ok(r.reg.some(u => u.estado === 'apagada' && u.cuerda === 1), '5.ª cuerda apagada → la marca como apagada');
    r = correr(['Em', 'Em', 'Am', 'Em', 'Am'], (n, cuerda) => (n === 0 && cuerda === 3 ? { midi: 56 } : null));
    ok(r.e.terminado && r.e.resultado?.puas === 2, `un acorde con error y luego cuatro limpios → aprueba con ${r.e.resultado?.puas} púas`);
  }

  titulo('4. Ataques: golpes de rasgueo y clic del metrónomo');
  {
    const contar = (ev, dur, o) => { const m = new Motor(sr), at = []; m.on('ataque', a => at.push(a.cuadro / sr)); alimentar(m, tocar(ev, sr, dur, o)); return at; };
    const tiempos = Array.from({ length: 16 }, (_, k) => 1 + k), acordes = k => (Math.floor(k / 4) % 2 ? 'Am' : 'Em');
    const clics = Array.from({ length: 18 }, (_, k) => ({ t: k, clic: true }));
    let at = contar(tiempos.flatMap((t, k) => rasgueo(t, acordes(k))), 18);
    let peor = Math.max(...tiempos.map(t => Math.min(...at.map(a => Math.abs(a - t)))));
    ok(at.length === 16 && peor < 0.015, `16 rasgueos → ${at.length} ataques, error máximo ${(peor * 1000).toFixed(1)} ms`);
    at = contar(clics, 18);
    ok(at.length === 0, `solo metrónomo, sin guitarra → ${at.length} ataques`);
    at = contar([...clics, ...tiempos.flatMap((t, k) => rasgueo(t + 0.03, acordes(k)))], 18);
    ok(at.length === 16, `rasgueos con el metrónomo sonando en el parlante → ${at.length} ataques`);
    const corcheas = Array.from({ length: 32 }, (_, k) => 1 + k * 30 / 76);
    at = contar(corcheas.flatMap((t, k) => rasgueo(t, 'Em', { arriba: k % 2 === 1, gan: k % 2 ? 0.14 : 0.2 })), 15);
    console.log(`  · informativo: corcheas abajo-arriba a 76 pulsos/min → ${at.length} de 32 ataques (lo usará el nivel Plata)`);
    // Golpe apagado del sintetizador: calla las cuerdas que sonaban y suena a la par de una bajada
    const { eventos } = partitura({ comprobador: 'pulso', bpm: 80, compas: 4, patron: 'D_X_____', compases: 1, acorde: 'G' });
    const y = tocar(eventos.map(x => ({ ...x, t: x.t + 0.5 })), sr, 2, { ruido: 0 });
    const pico = (a, b) => { let m = 0; for (let i = Math.round(a * sr); i < Math.round(b * sr); i++) m = Math.max(m, Math.abs(y[i])); return m; };
    const rms = (a, b) => { let q = 0, n = 0; for (let i = Math.round(a * sr); i < Math.round(b * sr); i++) { q += y[i] * y[i]; n++; } return Math.sqrt(q / n); };
    const db = v => 20 * Math.log10(v), tX = 0.5 + 2 * 0.375;   // el X cae en la 3.ª corchea
    const caida = db(rms(tX + 0.07, tX + 0.15) / rms(tX - 0.06, tX - 0.01)), dif = db(pico(tX, tX + 0.05) / pico(0.5, 0.56));
    ok(caida < -30 && Math.abs(dif) <= 4, `X después de un Sol: el acorde cae ${caida.toFixed(0)} dB y el chasquido queda a ${dif.toFixed(1)} dB del pico de la bajada`);
  }

  titulo('5. Comprobador Canción: reto 1.7 (negras, Em y Am)');
  {
    const compases = ['Em', 'Am', 'Em', 'Am', 'Em', 'Am', 'Em', 'Am'], bpm = 60, t0 = 1.5;
    const correr = (estudiante, o = {}) => {
      const rand = azar(o.semilla ?? 3), ev = [];
      for (let k = 0; k < 32; k++) {
        const g = estudiante(k, rand);
        if (g) ev.push(...rasgueo(t0 + k * 60 / bpm + g.desvio, g.acorde));
      }
      if (o.clics) for (let k = -4; k < 32; k++) ev.push({ t: t0 + k * 60 / bpm, clic: true });
      const m = new Motor(sr), ch = new ComprobadorCancion(m, { bpm, compas: 4, patron: 'D_D_D_D_', compases, tolerancia: 0.1, latencia: 0, umbralRitmo: 0.8, umbralAcordes: 0.75 });
      ch.iniciar(Math.round(t0 * sr));
      alimentar(m, tocar(ev, sr, t0 + 34, o));
      return ch.e;
    };
    const bien = (k, rand) => ({ desvio: (rand() - 0.5) * 0.08, acorde: compases[k >> 2] });
    const r = e => e.resultado, fmt = e => `ritmo ${Math.round(r(e).ritmo * 100)} %, acordes ${r(e).acordesOk}/${r(e).totalAcordes}, sobran ${r(e).extras}`;
    let e = correr(bien);
    if (VERBOSO) e.segmentos.forEach(s => console.log('     compás', s.b + 1, s.acorde, '→', s.oido, 'parecido', s.parecido?.toFixed(2)));
    ok(r(e).aprobado && r(e).acordesOk === 8, `estudiante a tiempo (±40 ms) → aprueba: ${fmt(e)}, ${r(e).puas} púas`);
    e = correr(bien, { clics: true, pasaAltos: 150 });
    ok(r(e).aprobado && r(e).acordesOk === 8, `igual, con metrónomo en el parlante y micrófono sin graves → aprueba: ${fmt(e)}`);
    e = correr(bien, { ruido: 0.01 });
    ok(r(e).aprobado, `igual con más ruido de fondo → aprueba: ${fmt(e)}`);
    e = correr((k, rand) => ({ desvio: 0.18 + (rand() - 0.5) * 0.04, acorde: compases[k >> 2] }));
    ok(!r(e).aprobado && r(e).ritmo < 0.5, `estudiante que llega 180 ms tarde → no aprueba: ${fmt(e)}`);
    e = correr((k, rand) => ({ desvio: (rand() - 0.5) * 0.08, acorde: 'Em' }));
    ok(!r(e).aprobado && r(e).acordesOk === 4, `a tiempo pero siempre en Mi menor → no aprueba: ${fmt(e)}`);
    e = correr((k, rand) => (k % 4 === 3 ? null : bien(k, rand)));
    ok(!r(e).aprobado && Math.abs(r(e).ritmo - 0.75) < 0.01, `se salta el cuarto golpe de cada compás → no aprueba: ${fmt(e)}`);
    e = correr((k, rand) => (k >= 8 && k < 12 ? { desvio: 0.2, acorde: compases[k >> 2] } : bien(k, rand)));
    ok(r(e).aprobado && r(e).puas === 1, `un compás entero tarde, el resto bien → aprueba justo: ${fmt(e)}, ${r(e).puas} púa`);
    e = correr(() => null, { clics: true });
    ok(!r(e).aprobado && r(e).ritmo === 0, `nadie toca y solo suena el metrónomo → no aprueba: ${fmt(e)}`);
  }

  // Toca la partitura de un reto (tal como la genera la app) y la pasa por su comprobador
  const desplazar = (ev, t0) => ev.map(x => ({ ...x, t: x.t + t0 }));
  // o.toca: patrón que toca el estudiante, si no es el del reto (un error de rasgueo)
  const correrReto = (Clase, reto, o = {}) => {
    const t0 = 1.2, rand = azar(o.semilla ?? 5);
    const p = partitura(o.toca ? { ...reto, patron: o.toca } : reto, { desvio: o.desvio ? () => o.desvio(rand) : null });
    let ev = desplazar(p.eventos, t0);
    if (o.cambiar) ev = o.cambiar(ev);
    const m = new Motor(sr), ch = new Clase(m, { latencia: 0, ...reto });
    ch.iniciar(Math.round(t0 * sr));
    alimentar(m, tocar(ev, sr, t0 + p.duracion + 2.5, o));
    return ch.e;
  };

  titulo('6. Canción en tiempo real: patrones, compases de 3/4 y 6/8, pulso');
  {
    const r = e => e.resultado, fmt = e => `ritmo ${Math.round(r(e).ritmo * 100)} %, acordes ${r(e).acordesOk}/${r(e).totalAcordes}, sobran ${r(e).extras}`;
    const temblor = rand => (rand() - 0.5) * 0.05;
    const casos = [
      ['4/4, D_DU_UDU a 80 ppm, G C D G', { comprobador: 'cancion', bpm: 80, compas: 4, patron: 'D_DU_UDU', compases: ['G', 'C', 'D', 'G', 'Em', 'C', 'D', 'G'], tolerancia: 0.09, umbralRitmo: 0.8, umbralAcordes: 0.75 }],
      ['3/4 vals, D_DUDU a 90 ppm', { comprobador: 'cancion', bpm: 90, compas: 3, patron: 'D_DUDU', compases: ['C', 'G', 'G', 'C', 'F', 'C', 'G', 'C'], tolerancia: 0.09, umbralRitmo: 0.8, umbralAcordes: 0.75 }],
      ['6/8, D_UD_U a 50 ppm, Am Em', { comprobador: 'cancion', bpm: 50, compas: 6, patron: 'D_UD_U', compases: ['Am', 'Em', 'Am', 'Em', 'Dm', 'Am', 'E', 'Am'], tolerancia: 0.09, umbralRitmo: 0.8, umbralAcordes: 0.75 }],
      ['bajo y acorde B_R_B_R_ a 70 ppm', { comprobador: 'cancion', bpm: 70, compas: 4, patron: 'B_R_B_R_', compases: ['C', 'Am', 'Dm', 'G7'], tolerancia: 0.09, umbralRitmo: 0.8, umbralAcordes: 0.75 }],
      ['cambio a medio compás G+D', { comprobador: 'cancion', bpm: 72, compas: 4, patron: 'D_D_D_D_', compases: ['G', 'C', 'G+D', 'G'], tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75 }]
    ];
    for (const [nombre, reto] of casos) {
      const e = correrReto(ComprobadorCancion, reto, { desvio: temblor });
      if (VERBOSO) e.segmentos.forEach(s => console.log('     ', s.acorde, '→', s.oido, s.parecido?.toFixed(2)));
      ok(r(e).aprobado, `${nombre} → aprueba: ${fmt(e)}, ${r(e).puas} púas`);
    }
    const [, retoG] = casos[0];
    let e = correrReto(ComprobadorCancion, { ...retoG, compases: ['G', 'C', 'D', 'G', 'Em', 'C', 'D', 'G'] }, { cambiar: ev => ev.map(x => (x.midi != null ? { ...x, midi: x.midi + 2 } : x)) });
    ok(!r(e).aprobado && r(e).acordes < 0.5, `mismo ritmo pero todo un tono arriba → no aprueba: ${fmt(e)}`);
    const pulso = { comprobador: 'pulso', bpm: 90, compas: 4, patron: 'D_DU_UDU', compases: 4, tolerancia: 0.1, umbral: 0.8 };
    e = correrReto(ComprobadorCancion, pulso, { desvio: temblor });
    ok(r(e).aprobado && !r(e).conAcordes, `pulso D_DU_UDU a 90 ppm (solo ritmo) → aprueba: ritmo ${Math.round(r(e).ritmo * 100)} %`);
    e = correrReto(ComprobadorCancion, pulso, { desvio: rand => 0.15 + (rand() - 0.5) * 0.03 });
    ok(!r(e).aprobado, `pulso 150 ms tarde → no aprueba: ritmo ${Math.round(r(e).ritmo * 100)} %`);
    // Reto 1.05: pulgar en la 6.ª e índice en la 3.ª, dos sonidos por clic. Un segundo ataque pegado a cada golpe
    // (pulsación doble, o el clic del parlante que entra al micrófono) no es un golpe de más.
    const r105 = { comprobador: 'pulso', bpm: 50, compas: 4, patron: 'DDDDDDDD', compases: 4, tolerancia: 0.12, umbral: 0.75 };
    const dedos = ev => ev.map((x, k) => (x.midi != null ? { ...x, midi: k % 2 ? 55 : 40, cuerda: k % 2 ? 3 : 0 } : x));
    e = correrReto(ComprobadorCancion, r105, { cambiar: ev => { const d = dedos(ev.filter(x => x.midi != null).filter((x, k, a) => a.findIndex(y => Math.abs(y.t - x.t) < 0.05) === k)); return [...d, ...d.filter((x, k) => k % 2 === 0).map(x => ({ ...x, t: x.t + 0.1, cuerda: 1, gan: 0.1 }))]; } });
    ok(r(e).aprobado && r(e).extras === 0, `1.05 con un segundo ataque a 100 ms en cada pulgar → aprueba: ritmo ${Math.round(r(e).ritmo * 100)} %, sobran ${r(e).extras}`);
    e = correrReto(ComprobadorCancion, r105, { cambiar: () => Array.from({ length: 120 }, (_, k) => ({ t: 0.9 + k * 0.15, cuerda: k % 6, midi: 40 + (k % 6) * 5, gan: 0.15 })) });
    ok(!r(e).aprobado && r(e).extras > r(e).extrasMax, `1.05 rasgueando sin parar cada 0,15 s → no aprueba: ritmo ${Math.round(r(e).ritmo * 100)} %, sobran ${r(e).extras} (se aceptan ${r(e).extrasMax})`);
  }

  titulo('6b. Rasgueos del nivel 2: subidas, huecos y golpe apagado (retos 2.01 a 2.05)');
  {
    const r = e => e.resultado;
    const fmt = e => `ritmo ${Math.round(r(e).ritmo * 100)} %, subidas ${r(e).subidasOk}/${r(e).totalSubidas}, huecos tocados ${r(e).huecosTocados} (se aceptan ${r(e).huecosMax})` + (r(e).totalChasquidos ? `, chasquidos secos ${r(e).chasquidosOk}/${r(e).totalChasquidos}` : '');
    const reto = id => NIVEL_2.lecciones.find(l => l.id === id).reto;
    const temblor = rand => (rand() - 0.5) * 0.05;
    // El error de hueco de cada lección: tocar donde la mano pasa por el aire, una vez en cada compás
    const enElHueco = { '2.01': 'DUDUD_DU', '2.02': 'D_DUDUDU', '2.03': 'DUDUDUD_', '2.04': 'D_XUDUXU', '2.05': 'DUDUD_DU' };
    for (const id of ['2.01', '2.02', '2.03', '2.04', '2.05']) {
      const rt = reto(id);
      let e = correrReto(ComprobadorCancion, rt, { desvio: temblor });
      ok(r(e).aprobado && r(e).huecosTocados <= r(e).huecosMax, `${id} ${rt.patron} tocado bien → aprueba: ${fmt(e)}`);
      e = correrReto(ComprobadorCancion, rt, { desvio: temblor, toca: rt.patron.replaceAll('U', '_') });
      ok(!r(e).aprobado && r(e).subidasOk <= r(e).totalSubidas * 0.1, `${id} solo con las bajadas → no aprueba: ${fmt(e)}`);
      e = correrReto(ComprobadorCancion, rt, { desvio: temblor, toca: enElHueco[id] });
      ok(!r(e).aprobado && r(e).huecosTocados > r(e).huecosMax, `${id} tocando en el hueco (${enElHueco[id]}) → no aprueba: ${fmt(e)}`);
    }
    let e = correrReto(ComprobadorCancion, reto('2.04'), { desvio: temblor, toca: 'D_DU_UDU' });
    ok(!r(e).aprobado && r(e).conNotas >= 6, `2.04 con el comodín liso (golpes con notas en lugar de chasquidos) → no aprueba: ${fmt(e)}`);
    e = correrReto(ComprobadorCancion, reto('2.04'), { desvio: temblor, pasaAltos: 150, sala: 0.3 });
    ok(r(e).aprobado && r(e).chasquidosOk === r(e).totalChasquidos, `2.04 bien, con micrófono de celular y eco de cuarto → aprueba: ${fmt(e)}`);
  }

  titulo('7. Comprobador Melodía: escalas, arpegios y riffs');
  {
    const r = e => e.resultado, fmt = e => `${r(e).ok} bien, ${r(e).destiempo} a destiempo, ${r(e).otras} otras, ${r(e).faltan} faltan de ${r(e).total}`;
    const escalaDo = { comprobador: 'melodia', notas: '5-3/1 5-5/1 4-2/1 4-3/1 4-5/1 3-2/1 3-4/1 3-5/1', bpm: 80, tolerancia: 0.1, umbral: 0.85 };
    let e = correrReto(ComprobadorMelodia, escalaDo, { desvio: null });
    ok(r(e).aprobado && r(e).ok === 8, `escala de Do mayor a 80 ppm → aprueba: ${fmt(e)}, ${r(e).puas} púas`);
    e = correrReto(ComprobadorMelodia, escalaDo, { cambiar: ev => ev.map((x, k) => (k === 3 ? { ...x, midi: x.midi + 1 } : x)) });
    ok(r(e).otras === 1 && r(e).ok === 7, `una nota equivocada (Fa#) → la marca: ${fmt(e)}`);
    e = correrReto(ComprobadorMelodia, escalaDo, { cambiar: ev => ev.map(x => ({ ...x, t: x.t + 0.22 })) });
    ok(!r(e).aprobado, `toda la escala 220 ms tarde → no aprueba: ${fmt(e)}`);
    const arpegio = { comprobador: 'melodia', notas: '5-3/1 4-2/1 3-0/1 2-1/1 1-0/1 2-1/1 3-0/1 4-2/1', bpm: 70, tolerancia: 0.1, umbral: 0.85 };
    e = correrReto(ComprobadorMelodia, arpegio);
    ok(r(e).aprobado, `arpegio de Do (las notas siguen sonando) a 70 ppm → aprueba: ${fmt(e)}`);
    const riff = { comprobador: 'melodia', notas: '6-0/0.5 6-3/0.5 6-5/1 6-0/0.5 6-3/0.5 6-6/0.5 6-5/1 r/0.5', bpm: 90, tolerancia: 0.08, umbral: 0.85, repeticiones: 2 };
    e = correrReto(ComprobadorMelodia, riff);
    ok(r(e).aprobado, `riff en la 6.ª cuerda, corcheas a 90 ppm, dos vueltas → aprueba: ${fmt(e)}`);
    const libre = { comprobador: 'melodia', notas: '1-0 1-1 1-3 2-0 2-1 2-3', bpm: null, umbral: 0.85 };
    e = correrReto(ComprobadorMelodia, libre);
    ok(r(e).aprobado && r(e).ok === 6, `a tu ritmo (sin metrónomo), seis notas → aprueba: ${fmt(e)}`);
    e = correrReto(ComprobadorMelodia, libre, { cambiar: ev => ev.map((x, k) => (k === 2 ? { ...x, midi: x.midi + 1 } : x)) });
    ok(e.terminado && e.resultado.otras === 1 && e.resultado.ok === e.notas.length - 1, `melodía sin metrónomo con una nota mal y sin parar → retoma y solo cuenta esa: ${fmt(e)}`);
    e = correrReto(ComprobadorMelodia, libre, { cambiar: ev => ev.map(x => ({ ...x, midi: x.midi + 1 })) });
    ok(!r(e)?.aprobado && !e.notas.some(n => n.estado === 'ok'), `melodía sin metrónomo, toda un semitono arriba → no avanza: nota ${e.i + 1} de ${e.notas.length}`);
  }

  titulo('8. Comprobador Técnica: bend, vibrato, ligado, slide, palm mute, armónico');
  {
    const fmt = e => `${e.exitos} de ${e.intentos} intentos` + (e.ultimo && !e.ultimo.ok ? ` (último: ${e.ultimo.motivo})` : '');
    const casos = [
      ['bend de un tono en la 3.ª cuerda', { tipo: 'bend', desde: '3-7', hasta: '3-9' }],
      ['vibrato en la 2.ª cuerda', { tipo: 'vibrato', desde: '2-8' }],
      ['hammer-on 3-5 → 3-7', { tipo: 'ligado', desde: '3-5', hasta: '3-7' }],
      ['pull-off 2-8 → 2-5', { tipo: 'ligado', desde: '2-8', hasta: '2-5' }],
      ['slide 4-5 → 4-9', { tipo: 'slide', desde: '4-5', hasta: '4-9' }],
      ['palm mute en la 6.ª al aire', { tipo: 'palm', desde: '6-0' }],
      ['armónico en el traste 12 de la 3.ª', { tipo: 'armonico', desde: '3-12' }],
      ['armónico en el traste 7 de la 4.ª', { tipo: 'armonico', desde: '4-7' }]
    ];
    for (const [nombre, t] of casos) {
      const e = correrReto(ComprobadorTecnica, { comprobador: 'tecnica', repeticiones: 3, ...t });
      ok(e.terminado && e.resultado?.aprobado, `${nombre} → aprueba: ${fmt(e)}`);
    }
    let e = correrReto(ComprobadorTecnica, { comprobador: 'tecnica', tipo: 'bend', desde: '3-7', hasta: '3-9', repeticiones: 3 }, { cambiar: ev => ev.map(x => ({ ...x, curva: tt => (tt < 0.35 ? 0 : tt < 0.6 ? (tt - 0.35) / 0.25 : 1) })) });
    ok(!e.terminado && e.ultimo?.motivo === 'corto', `bend que solo sube medio tono → no cuenta: ${fmt(e)}`);
    e = correrReto(ComprobadorTecnica, { comprobador: 'tecnica', tipo: 'vibrato', desde: '2-8', repeticiones: 3 }, { cambiar: ev => ev.map(x => ({ ...x, curva: () => 0 })) });
    ok(!e.terminado && e.ultimo?.motivo === 'poco', `nota quieta sin vibrato → no cuenta: ${fmt(e)}`);
    e = correrReto(ComprobadorTecnica, { comprobador: 'tecnica', tipo: 'palm', desde: '6-0', repeticiones: 3 }, { cambiar: ev => ev.map(x => ({ ...x, palma: false })) });
    ok(!e.terminado && e.exitos === 0, `nota abierta en lugar de palm mute → no cuenta: ${fmt(e)}`);
    e = correrReto(ComprobadorTecnica, { comprobador: 'tecnica', tipo: 'armonico', desde: '3-12', repeticiones: 3 }, { cambiar: ev => ev.map(x => ({ ...x, armonico: false, midi: 55 })) });
    ok(!e.terminado && e.exitos === 0, `cuerda al aire en vez del armónico → no cuenta: ${fmt(e)}`);
    // Al volver a empezar, la nota de llegada anterior sigue sonando un instante: no es un slide al revés
    const slide = { comprobador: 'tecnica', tipo: 'slide', desde: '4-5', hasta: '4-7', repeticiones: 3 };
    e = correrReto(ComprobadorTecnica, slide, { cambiar: ev => ev.flatMap(x => [{ t: x.t - 0.15, midi: 57, cuerda: 2, gan: 0.12 }, x]) });
    ok(e.terminado && e.exitos === e.intentos, `slide con un resto de la nota anterior → cuenta: ${fmt(e)}`);
    e = correrReto(ComprobadorTecnica, slide, { cambiar: ev => ev.map(x => ({ ...x, curva: tt => (tt < 0.4 ? 2 : tt < 0.55 ? 2 - (tt - 0.4) / 0.15 * 2 : 0) })) });
    ok(!e.terminado && e.exitos === 0 && e.ultimo?.motivo === 'orden', `slide al revés → no cuenta: ${fmt(e)}`);
  }

  titulo('9. Comprobadores Nota (notas del diapasón) y Creación');
  {
    const m = new Motor(sr), ch = new ComprobadorNota(m, { notas: '6-3 5-3 4-5', tolerancia: 20, sostenido: 0.8 });
    ch.iniciar();
    alimentar(m, tocar([43, 48, 55].map((midi, i) => ({ t: 0.4 + i * 1.8, cuerda: i, midi })), sr, 6.5));
    ok(ch.e.terminado && ch.e.resultado?.aprobado, `Sol, Do y Sol en el diapasón → aprueba (${ch.e.resultado?.puas} púas)`);

    const r = e => e.resultado, fmt = e => r(e).chequeos.map(c => `${c.clave} ${Math.round(c.valor * 100)} %`).join(', ');
    const crea = { comprobador: 'creacion', bpm: 80, compas: 4, compases: 8, requisitos: { acordesDe: ['G', 'C', 'D', 'Em'], minAcordes: 3, ritmoMin: 0.7 } };
    let e = correrReto(ComprobadorCreacion, crea, { desvio: rand => (rand() - 0.5) * 0.04 });
    ok(r(e).aprobado && r(e).segundos > 20, `progresión propia con 4 acordes → aprueba: ${fmt(e)}, acordes oídos ${r(e).acordes.join(' ')}`);
    e = correrReto(ComprobadorCreacion, crea, { cambiar: ev => ev.filter(x => x.t < 1.2 + 6) });
    ok(!r(e).aprobado, `deja de tocar a la mitad → no aprueba: ${fmt(e)}`);
    const impro = { comprobador: 'creacion', bpm: 80, compas: 4, compases: 4, requisitos: { escala: { tonica: 'A', tipo: 'pentatonica-menor' }, enEscala: 0.8 } };
    const notasPenta = [45, 48, 50, 52, 55, 57, 60, 62, 60, 57, 55, 52, 50, 48, 45, 48];
    e = correrReto(ComprobadorCreacion, impro, { cambiar: () => notasPenta.map((midi, k) => ({ t: 1.2 + k * 0.75, midi, cuerda: k % 3, gan: 0.25 })) });
    ok(r(e).aprobado, `improvisación en La pentatónica menor → aprueba: ${fmt(e)}`);
    e = correrReto(ComprobadorCreacion, impro, { cambiar: () => notasPenta.map((midi, k) => ({ t: 1.2 + k * 0.75, midi: midi + (k % 2), cuerda: k % 3, gan: 0.25 })) });
    ok(!r(e).aprobado, `la mitad de las notas fuera de la escala → no aprueba: ${fmt(e)}`);
    e = correrReto(ComprobadorCreacion, impro, { cambiar: () => [57, 60, 62, 64].map((midi, b) => ({ t: 1.2 + b * 3 - 0.03, midi, cuerda: b, gan: 0.25 })) });
    ok(r(e).chequeos[0].valor === 1, `una nota por compás, 30 ms antes del tiempo 1 → cuenta en su compás: ${fmt(e)}`);
  }

  titulo('12. Comprobador Acorde: rasgueado');
  {
    // Rasgueos de 6.ª a 1.ª cada 2,9 s; alterar(n, cuerda, midi) → 'quitar' | otro midi | null
    const correr = (acordes, alterar = () => null, o = {}) => {
      const m = new Motor(sr), reg = [], ev = [];
      const ch = new ComprobadorAcorde(m, { acordes: [...new Set(acordes)], racha: o.racha ?? 3, rasgueo: true }, e => { if (e.ultimo && e.ultimo !== reg.at(-1)) reg.push(e.ultimo); });
      ch.iniciar();
      acordes.forEach((k, n) => golpe(k, 'D', 0.8 + n * 2.9).forEach(x => { const a = alterar(n, x.cuerda, x.midi); if (a !== 'quitar') ev.push(a != null ? { ...x, midi: a } : x); }));
      (o.extra ?? []).forEach(x => ev.push(x));
      alimentar(m, tocar(ev, sr, 1.5 + acordes.length * 2.9, o));
      return { e: ch.e, reg };
    };
    const sucios = r => r.reg.filter(u => u.estado === 'rasgueo-sucio');
    const describir = r => sucios(r).map(u => u.problemas.map(c => `${ORDINAL[c.cuerda]} ${c.estado}`).join(', ')).join(' | ') || 'ninguno';
    for (const [k, cond] of [['Em', {}], ['Am', {}], ['G', {}], ['C', { ruido: 0.01 }], ['D', { sala: 0.35 }], ['E', { pasaAltos: 150 }]]) {
      const r = correr([k, k, k], undefined, cond);
      ok(r.e.terminado && r.e.resultado?.puas === 3, `${k} rasgueado limpio tres veces${Object.keys(cond).length ? ' (' + JSON.stringify(cond) + ')' : ''} → aprueba con ${r.e.resultado?.puas} púas (problemas: ${describir(r)})`);
    }
    let r = correr(['Em', 'Em', 'Em', 'Em'], (n, c) => (n === 0 && c === 3 ? 'quitar' : null));
    ok(sucios(r)[0]?.problemas.some(c => c.cuerda === 3 && c.estado === 'apagada') && r.e.resultado?.puas === 2, `Em con la 3.ª apagada en el primer golpe → la marca y aprueba después con 2 púas (${describir(r)})`);
    r = correr(['Am', 'Am', 'Am', 'Am'], () => null, { extra: [{ t: 0.8, cuerda: 0, midi: 40, gan: 0.2 }] });
    ok(sucios(r)[0]?.problemas.some(c => c.cuerda === 0 && c.estado === 'sobra'), `Am con la 6.ª (X) sonando → «sonó la 6.ª, que lleva X» (${describir(r)})`);
    r = correr(['C', 'C', 'C', 'C'], (n, c, m) => (n === 0 && c === 4 ? m - 1 : null));
    ok(sucios(r)[0]?.problemas.some(c => c.cuerda === 4 && c.estado === 'otra'), `C con la 2.ª al aire (sin el dedo 1) → la marca como otro traste (${describir(r)})`);
    // varias cuerdas apagadas a la vez: la mayoría de las comprobables no suena (la referencia no puede salir solo de ellas)
    r = correr(['Em', 'Em', 'Em', 'Em'], (n, c) => (n === 0 && c <= 2 ? 'quitar' : null));
    ok(sucios(r)[0]?.problemas.some(c => c.cuerda <= 2 && c.estado === 'apagada') && r.e.resultado?.puas === 2, `Em sin la 6.ª, la 5.ª ni la 4.ª en el primer golpe → no cuenta y marca una apagada (${describir(r)})`);
    r = correr(['Am', 'Am', 'Am', 'Am'], (n, c) => (n === 0 && (c === 1 || c === 2) ? 'quitar' : null));
    ok(sucios(r)[0]?.problemas.some(c => (c.cuerda === 1 || c.cuerda === 2) && c.estado === 'apagada'), `Am sin la 5.ª ni la 4.ª en el primer golpe → no cuenta y marca una apagada (${describir(r)})`);
    r = correr(['G', 'G', 'G'], (n, c) => (c === 2 ? 'quitar' : null));
    ok(!r.e.terminado && r.e.racha === 0, `G con la 4.ª siempre apagada → no aprueba (${describir(r)})`);
  }

  titulo('13. Comprobador Canción: un acorde ajeno no cuenta');
  {
    const compases = ['Em', 'Am', 'Em', 'Am'], bpm = 60, t0 = 1.5;
    const correr = cambio => {
      const ev = [];
      for (let k = 0; k < 16; k++) ev.push(...rasgueo(t0 + k * 60 / bpm, cambio(compases[k >> 2], k >> 2)));
      const m = new Motor(sr), ch = new ComprobadorCancion(m, { bpm, compas: 4, patron: 'D_D_D_D_', compases, tolerancia: 0.1, latencia: 0, umbralRitmo: 0.8, umbralAcordes: 0.75 });
      ch.iniciar(Math.round(t0 * sr));
      alimentar(m, tocar(ev, sr, t0 + 18));
      return ch.e;
    };
    let e = correr(k => k);
    ok(e.resultado.aprobado && e.resultado.acordesOk === 4, `Em y Am bien → ${e.resultado.acordesOk}/4 compases`);
    e = correr((k, b) => (b === 0 || b === 2 ? 'G' : k));
    ok(e.resultado.acordesOk === 2 && !e.resultado.aprobado && e.segmentos[0].oido === 'G', `Sol donde va Mi menor → se oye Sol y no cuenta: ${e.resultado.acordesOk}/4, oyó ${e.segmentos.map(s => s.oido).join(' ')}`);
    e = correr((k, b) => (b === 1 ? 'C' : k));
    ok(e.resultado.acordesOk === 3 && e.segmentos[1].oido === 'C', `Do donde va La menor → no cuenta: oyó ${e.segmentos.map(s => s.oido).join(' ')}`);
  }

  titulo('14. Responder tocando (ítems con «toca»)');
  {
    // ev: lo que toca el estudiante, desde el segundo 0,8; o.parlante: el sonido del ítem antes, con la escucha en pausa
    const correr = (toca, ev, o = {}) => {
      const m = new Motor(sr), resp = [];
      const ch = new ComprobadorEco(m, toca, { octava: o.octava, alIntento: r => resp.push(r) });
      ch.iniciar();
      let todo = ev.map(x => ({ ...x, t: x.t + 0.8 }));
      if (o.parlante) {                                  // suena el ítem (la respuesta correcta) mientras la escucha está en pausa
        ch.pausar();
        todo = [...o.parlante.map(x => ({ ...x, t: x.t + 0.3 })), ...ev.map(x => ({ ...x, t: x.t + 3.5 }))];
        m.en(Math.round(2.6 * sr), () => ch.reanudar(0.3));
      }
      alimentar(m, tocar(todo, sr, 6.5, o));
      return resp;
    };
    const nota = (txt, d = 0) => { const n = leerNotas(txt)[0]; return [{ t: 0, midi: n.midi + d, cuerda: 6 - n.cuerda, gan: 0.25 }]; };
    let r = correr({ nota: '5-2' }, nota('5-2'));
    ok(r[0]?.ok && !r[0].nulo, `toca Si (5.ª, traste 2) → correcto (${r[0]?.texto})`);
    r = correr({ nota: '5-2' }, nota('5-2', 1));
    ok(r[0] && !r[0].ok && !r[0].nulo, `toca el traste 3 en lugar del 2 → incorrecto (${r[0]?.texto})`);
    r = correr({ nota: '5-2' }, nota('2-0'));
    ok(r[0] && !r[0].ok, `Si una octava arriba, en un ítem de lectura → incorrecto (${r[0]?.texto})`);
    r = correr({ nota: '5-2' }, nota('2-0'), { octava: true });
    ok(r[0]?.ok, `Si una octava arriba, en un ítem de oído → correcto (${r[0]?.texto})`);
    r = correr({ nota: '1-3' }, [], { parlante: nota('1-3') });
    ok(r.length === 0, `el parlante toca la respuesta mientras la escucha está en pausa → no responde por el estudiante (${r.length} respuestas)`);
    r = correr({ nota: '1-3' }, nota('1-3'), { parlante: nota('1-0') });
    ok(r.length === 1 && r[0].ok, `después del sonido del ítem, el estudiante toca Sol → correcto (${r.map(x => x.texto).join(', ')})`);
    r = correr({ acorde: 'E', entre: ['E', 'Em'] }, golpe('E', 'D', 0));
    ok(r[0]?.ok, `rasguea Mi mayor cuando suena Mi mayor → correcto (${r[0]?.texto})`);
    r = correr({ acorde: 'E', entre: ['E', 'Em'] }, golpe('Em', 'D', 0));
    ok(r[0] && !r[0].ok && !r[0].nulo, `rasguea Mi menor → incorrecto (${r[0]?.texto})`);
    r = correr({ acorde: 'Am', entre: ['Am', 'C', 'Em'] }, golpe('Am', 'D', 0), { pasaAltos: 150, sala: 0.3 });
    ok(r[0]?.ok, `La menor entre Am, C y Em, con micrófono sin graves y cuarto con eco → correcto (${r[0]?.texto})`);
  }

  titulo('15. Condiciones duras: cuarto con eco, ruido y micrófono de celular a la vez');
  {
    const duro = { sala: 0.4, ruido: 0.008, pasaAltos: 150 };
    const m = new Motor(sr), ch = new ComprobadorNota(m, { objetivos: AIRE, tolerancia: 15, sostenido: 1, modo: 'secuencia' });
    ch.iniciar();
    alimentar(m, tocar(AIRE.map((midi, i) => ({ t: 0.4 + i * 2.2, cuerda: i, midi, cents: [3, -4, 2, -6, 5, -2][i] })), sr, 14, duro));
    ok(ch.e.terminado && ch.e.resultado?.aprobado, `afinar las seis cuerdas → aprueba (peor ${ch.e.resultado?.peor?.toFixed(1)} cents)`);
    const e = correrReto(ComprobadorCancion, { comprobador: 'cancion', bpm: 70, compas: 4, patron: 'D_D_D_D_', compases: ['G', 'C', 'G', 'D', 'G', 'C', 'D', 'G'], tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75 }, { ...duro, desvio: rand => (rand() - 0.5) * 0.06 });
    ok(e.resultado?.aprobado, `canción con G, C y D → aprueba: ritmo ${Math.round(e.resultado.ritmo * 100)} %, acordes ${e.resultado.acordesOk}/${e.resultado.totalAcordes}`);
  }

  titulo('16. Lo que pasa con una mano de verdad: apoyar el dedo, contar en voz alta, micrófonos que captan poco');
  {
    // La 1.05 rechazaba a quien tocaba bien: cada roce del dedo al apoyarse contaba como un golpe de más
    const reto = NIVEL_1.lecciones.find(l => l.id === '1.05').reto;
    for (const [nombre, o] of Object.entries(BIEN)) {
      const r = probarReto(reto, o, sr);
      ok(r.aprobado && r.extras <= 2, `1.05, ${nombre} → aprueba (${r.aciertos ?? Math.round(r.ritmo * r.total)} a tiempo, ${r.extras} de más)`);
    }
    const r = probarReto(reto, { relleno: true }, sr);
    ok(!r.aprobado && r.extras > 8, `1.05, rasguear sin parar → sigue sin aprobar (${r.extras} golpes de más)`);
    ok(!probarReto(reto, { tarde: 0.5 }, sr).aprobado, '1.05, todo a destiempo → sigue sin aprobar');
    // C y C/G tienen las mismas notas: antes el segundo siempre se contaba mal
    const bajo = probarReto({ comprobador: 'cancion', bpm: 76, compas: 4, patron: 'B_R_B_RU', compases: ['C', 'C/G', 'G', 'G/B'], tolerancia: 0.1 }, {}, sr);
    const maj = NIVEL_4.lecciones.find(l => l.id === '4.27').reto, celular = probarReto(maj, { pasaAltos: 150 }, sr);
    ok(celular.acordesOk >= celular.totalAcordes - 1, `4.27 con micrófono de celular: Do no se confunde con Cmaj7 (${celular.acordesOk} de ${celular.totalAcordes})`);
    ok(bajo.acordesOk === 4, `acordes con otro bajo (C/G, G/B) → cuentan (${bajo.acordesOk} de 4)`);

    const roce = (t, cuerda, midi) => conApoyos([], [{ t: t + 0.18, ev: [{ t: t + 0.18, cuerda, midi, gan: 0.25 }] }], azar(3), 0.25);
    const suena = [{ t: 0.2, cuerda: 2, midi: 50, gan: 0.25 }];            // una cuerda que todavía suena de antes
    const con = (ev, ruidos, dur) => { const y = tocar(ev, sr, dur); ruidos.forEach(x => x.sumar(y, sr)); return y; };
    {
      const m = new Motor(sr), resp = [], ch = new ComprobadorEco(m, { nota: '5-2' }, { alIntento: x => resp.push(x) });
      m.en(0.7 * sr, () => ch.iniciar());
      alimentar(m, con(suena, [roce(0.8, 1, 47)], 2.5));
      ok(resp.length === 0, 'responder tocando: apoyar el dedo no cuenta como respuesta');
    }
    {
      const m = new Motor(sr), resp = [], ch = new ComprobadorUbicar(m, { meta: '1-0' }, { alIntento: x => resp.push(x) });
      m.en(0.7 * sr, () => ch.iniciar());
      alimentar(m, con(suena, [roce(0.8, 5, 64)], 2.5));
      ok(resp.length === 0, 'ubicar: apoyar el dedo no cuenta como respuesta');
    }
  }

  titulo('17. Retraso del equipo, medido con los clics de la cuenta');
  {
    const medir = (lat, gan, n = 4, extra = [], sala) => {
      const clics = Array.from({ length: n }, (_, k) => 0.5 + k), fin = 0.5 + n - 0.25;
      const y = tocar([...clics.map((t, k) => ({ t: t + lat, clic: true, gan: (k ? 0.28 : 0.5) * gan })), ...extra], sr, fin + 0.01, { ruido: 0.002, sala });
      return medirRetraso(y.subarray(0, Math.round(fin * sr)), sr, clics.map(t => t * sr));
    };
    const ms = x => (x == null ? 'sin medida' : `${Math.round(x * 1000)} ms`);
    const guitarra = [...rasgueo(1.3, 'Em'), ...rasgueo(2.1, 'G')];
    for (const lat of [0.03, 0.18]) {
      let x = medir(lat, 0.2); ok(Math.abs(x - lat) < 0.01, `retraso de ${lat * 1000} ms → mide ${ms(x)}`);
      x = medir(lat, 0.2, 4, guitarra, 0.3); ok(Math.abs(x - lat) < 0.01, `igual con eco y la guitarra sonando encima → mide ${ms(x)}`);
    }
    ok(medir(0.1, 0) === null && medir(0.1, 0, 4, guitarra) === null, 'con audífonos (el clic no se oye) no inventa una medida, ni con la guitarra sonando');
  }
}
titulo('10. Afinador: qué hacer cuando la cuerda suena lejos de su nota');
{
  const baja = consejoLejos(37.02, 40, 0);         // C♯2 en la 6.ª (E2), como en la captura
  ok(/muy baja/.test(baja) && /Tensa la 6\.ª cuerda/.test(baja) && /unos 3 trastes por debajo de E/.test(baja) && !/Fíjala/.test(baja), `C♯ en la 6.ª fija → «${baja}»`);
  const alta = consejoLejos(47.1, 45, 1, true);    // B2 en la 5.ª (A2), modo automático
  ok(/muy alta/.test(alta) && /Afloja la 5\.ª cuerda/.test(alta) && /unos 2 trastes por encima de A/.test(alta) && /Fíjala abajo/.test(alta), `B en la 5.ª, automático → «${alta}»`);
  ok(/unos 2 trastes por debajo de E\. Tensa la 1\.ª cuerda/.test(consejoLejos(62.4, 64, 5)), '1,6 semitonos abajo en la 1.ª se redondea a 2 trastes');
  const octava = consejoLejos(52.1, 40, 0);
  ok(/armónico/.test(octava) && !/Afloja/.test(octava), `una octava arriba es un armónico, no se manda aflojar → «${octava}»`);
}

titulo('11. Tomas de calibración: WAV con datos de la app, ida y vuelta');
{
  const sr = 48000, t0 = 1.5;
  const reto = { comprobador: 'cancion', bpm: 80, compas: 4, patron: 'D_DU_UDU', compases: ['G', 'C', 'D', 'G'], tolerancia: 0.09, umbralRitmo: 0.8, umbralAcordes: 0.75, latencia: 0 };
  const toma = (etiqueta, sube) => {
    const p = partitura(reto), ev = p.eventos.map(e => ({ ...e, t: e.t + t0, midi: e.midi != null ? e.midi + sube : e.midi }));
    const y = tocar(ev, sr, t0 + p.duracion + 1);
    const meta = { version: 1, etiqueta, sr, marcas: [
      { tipo: 'motor', cuadro: 0, rmsMin: 0.002, ruido: 0, piso: 2e-7, latencia: 0 },
      { tipo: 'leccion', cuadro: 0, id: '1.15', momento: 'valida' },
      { tipo: 'reto', cuadro: Math.round(0.5 * sr), comprobador: 'cancion', cfg: reto, cuadro0: Math.round(t0 * sr) },
      { tipo: 'resultado', cuadro: y.length, id: '1.15', momento: 'valida', aprobado: etiqueta === 'bien', puas: 3, puntaje: 1 }] };
    const leida = leerWav(escribirWav(y, sr, meta));
    return { leida, r: repetirToma(leida) };
  };
  const bien = toma('bien', 0), mal = toma('errores', 2);
  ok(bien.leida.sr === sr && bien.leida.meta.marcas.length === 4 && bien.leida.meta.etiqueta === 'bien', 'el WAV guarda el audio y los datos de la toma');
  ok(bien.r.retos.length === 1 && bien.r.retos[0].hoy?.aprobado && !bien.r.retos[0].dudoso && bien.r.retos[0].leccion?.id === '1.15', `toma «bien» repetida → aprueba (${bien.r.golpes} golpes)`);
  ok(mal.r.retos[0].hoy && !mal.r.retos[0].hoy.aprobado && !mal.r.retos[0].dudoso, 'toma «errores» (todo un tono arriba) repetida → no aprueba');
}

console.log(`\n${total - fallas} de ${total} comprobaciones pasaron.`);
process.exit(fallas ? 1 : 0);
