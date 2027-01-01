// Intérprete: convierte el reto de una lección en una lista de eventos de sonido.
// Lo usan la demostración («se muestra»), el modo de prueba de QA y las pruebas automáticas.
// Evento: { t (s), cuerda (0 = 6.ª … 5 = 1.ª) , midi, gan, apagada?, corta?, palma?, armonico?, curva?, dur?, golpes? }
// corta: el golpe apagado calla todas las cuerdas que sonaban
import { leerNotas, leerCompases, notasDeAcorde, AIRE } from '../dsp/notas.js';

// Medidas de tiempo de un patrón: L letras por compás. En 4/4 son 8 (corcheas) o 16 (semicorcheas), según el largo del patrón
export function medidas(cfg) {
  const compas = cfg.compas ?? 4, L = compas === 4 ? (cfg.patron?.length === 16 ? 16 : 8) : 6;
  const dBar = compas === 6 ? 2 * 60 / cfg.bpm : compas * 60 / cfg.bpm;
  return { compas, L, dBar, dSlot: dBar / L, pulsosPorCompas: compas === 6 ? 2 : compas, pulso: 60 / cfg.bpm, adelanto: cfg.adelanto ?? 0 };
}
// Cuál de los n acordes de un compás suena en la casilla s. adelanto: cuántas casillas antes entra el acorde del medio (síncopa)
export const acordeEn = (m, n, s) => Math.min(n - 1, Math.floor((s + (m.adelanto ?? 0)) / (m.L / n)));
// El patrón del compás i de una parte: el mismo siempre, o una lista con uno por compás, que se repite
export const patronEn = (patron, i) => (Array.isArray(patron) ? patron[i % patron.length] : patron);
const cuerdasDe = k => notasDeAcorde(k).map((midi, cuerda) => (midi == null ? null : { cuerda, midi })).filter(Boolean);

// Un golpe de mano derecha sobre unas notas: [{ midi, cuerda }] de la 6.ª a la 1.ª (la forma no tiene que estar en ACORDES).
// X (golpe apagado): la mano cae sobre las cuerdas, así que calla las que sonaban (corta) y queda solo el chasquido,
// con un pico parejo al de una bajada (gan 0,75, ×3 la cuerda apagada).
// P (punteo): solo las cuerdas 3 y 2 del acorde, con más peso en la 3.ª, para acompañamientos que no rasguean todo el compás.
// A (cuerdas al aire): la mano izquierda se levanta para cambiar de acorde y la subida roza las cuerdas 4, 3 y 2 sin pisar;
// manda la 3.ª. o.aire: las seis cuerdas al aire ya con la cejilla; si es null (la canción se transportó y esas notas no caben), suena como una U.
// 1 a 6: solo esa cuerda del acorde, para los arpegios (calla si el acorde no la toca). L: el bajo del acorde, con la cuerda al aire;
// en una canción transportada suena el bajo pisado.
// Q (segundo bajo): la quinta del acorde, para alternar el bajo del bolero, el vals o la ranchera (ver bajoAlterno).
const GAN_AIRE = { 2: 0.05, 3: 0.22, 4: 0.05 }, GAN_PUNTEO = { 3: 0.15, 4: 0.08 };
// El segundo bajo de un acorde: la quinta. Con el bajo en la 6.ª cuerda está en la 5.ª, dos trastes arriba; con el bajo en
// otra, en el mismo traste de la cuerda de al lado (el dedo del bajo solo cambia de cuerda). Si la nota más grave no es la
// fundamental o el acorde no lleva quinta justa (Em/G, F#m7b5), se repite el bajo.
export const bajoAlterno = c => !c.some(n => (n.midi - c[0].midi) % 12 === 7) || c[0].cuerda > 3 ? c[0]
  : c[0].cuerda ? { ...c[0], midi: c[0].midi - 5, cuerda: c[0].cuerda - 1 } : { ...c[0], midi: c[0].midi + 7, cuerda: 1 };
export function golpeDeNotas(c, letra, t, o = {}) {
  const g = o.gan ?? 1;
  if (letra === 'A' && o.aire === null) letra = 'U';
  if (/[1-6]/.test(letra)) return c.filter(n => n.cuerda === 6 - letra).map(n => ({ t, ...n, gan: (n.cuerda < 3 ? 0.25 : 0.2) * g }));
  switch (letra) {
    case 'A': return (o.aire ?? AIRE.map((midi, cuerda) => ({ midi, cuerda }))).filter(n => GAN_AIRE[n.cuerda]).reverse().map((n, k) => ({ t: t + k * 0.011, ...n, gan: GAN_AIRE[n.cuerda] * g }));
    case 'P': return c.filter(n => GAN_PUNTEO[n.cuerda]).map((n, k) => ({ t: t + k * 0.011, ...n, gan: GAN_PUNTEO[n.cuerda] * g }));
    case 'D': return c.map((n, k) => ({ t: t + k * 0.012, ...n, gan: 0.2 * g }));
    case 'U': return c.slice(-4).reverse().map((n, k) => ({ t: t + k * 0.011, ...n, gan: 0.14 * g }));
    case 'X': return [{ t, apagada: true, corta: true, gan: 0.75 * g }];
    case 'L': return c.length ? [{ t, ...(o.aire === null ? c[0] : { midi: (o.aire ?? AIRE.map(midi => ({ midi })))[c[0].cuerda].midi, cuerda: c[0].cuerda }), gan: 0.22 * g }] : [];
    case 'Q': return c.length ? [{ t, ...bajoAlterno(c), gan: 0.25 * g }] : [];
    case 'B': return c.length ? [{ t, ...c[0], gan: 0.25 * g }] : [];
    case 'R': return c.slice(1).map((n, k) => ({ t: t + k * 0.015, ...n, gan: 0.17 * g }));
    default: return [];
  }
}
// Un golpe de mano derecha sobre un acorde de ACORDES
export const golpe = (acorde, letra, t, o = {}) => golpeDeNotas(cuerdasDe(acorde || 'Em'), letra, t, o);
// Rejilla de una canción o un pulso, en segundos desde el primer tiempo: golpes esperados, huecos (casillas «_», donde
// la mano pasa por el aire) y segmentos de acorde. pesoAcorde: cuánto pesa el sonido del golpe al reconocer el acorde
// (la subida toca solo las cuerdas agudas; el golpe apagado no tiene notas).
// patrones?: un patrón por compás, del mismo largo que `patron` (canciones que cambian de rasgueo según la parte).
// adelanto?: casillas que se adelanta el segundo acorde de un compás (ver acordeEn).
// Una Q que estrena acorde a mitad de compás suena como B: primero va el bajo del acorde nuevo.
// acentos?: por compás, las casillas que suenan más fuerte ([0, 3]); esos golpes salen con fuerte: true.
export function rejilla(cfg) {
  const m = medidas(cfg);
  const barras = Array.isArray(cfg.compases) ? leerCompases(cfg.compases) : Array.from({ length: cfg.compases }, () => [null]);
  const golpes = [], huecos = [], segmentos = [];
  barras.forEach((acs, b) => {
    const t0 = b * m.dBar;
    acs.forEach((k, j) => segmentos.push({ b, acorde: k, desde: t0 + j * m.dBar / acs.length - (j ? m.adelanto * m.dSlot : 0), hasta: t0 + (j + 1) * m.dBar / acs.length - (j + 1 < acs.length ? m.adelanto * m.dSlot : 0) }));
    if (!acs.length) return;
    let antes = acs[0];
    [...(cfg.patrones?.[b] ?? cfg.patron)].forEach((letra, s) => {
      const t = t0 + s * m.dSlot;
      if (letra === '_') { huecos.push({ b, s, t }); return; }
      const acorde = acs[acordeEn(m, acs.length, s)];
      if (letra === 'Q' && (acorde !== antes || !s)) letra = 'B';
      antes = acorde;
      golpes.push({ k: golpes.length, b, s, t, letra, acorde, ...(cfg.acentos?.[b]?.includes(s) ? { fuerte: true } : {}), pesoAcorde: letra === 'U' || letra === 'P' ? 0.5 : letra === 'X' || letra === 'A' ? 0 : 1 });
    });
  });
  return { ...m, barras, golpes, huecos, segmentos, duracion: barras.length * m.dBar };
}

// Golpes cortos (bolero): segundos que suena el golpe k antes de que la mano lo apague, o undefined si se deja sonar.
// corto: parte de la casilla (0.3 a 1); el bajo dura el doble. Un golpe seguido de un hueco, o el último, se deja sonar.
export function duraGolpe({ golpes, dSlot }, k, corto) {
  const g = golpes[k], sig = golpes[k + 1];
  return corto && sig && sig.t - g.t < 1.5 * dSlot ? corto * dSlot * (/[BQL]/.test(g.letra) ? 2 : 1) : undefined;
}

const ARMONICO = { 12: 12, 7: 19, 19: 19, 5: 24, 4: 28, 9: 28 };
export const midiArmonico = (cuerda, traste) => AIRE[6 - cuerda] + (ARMONICO[traste] ?? 12);

// Secuencia de notas con su tiempo (bpm null = 66 ppm para la demostración)
export function notasConTiempo(cfg) {
  const ns = leerNotas(cfg.notas), pulso = 60 / (cfg.bpm || 66), rep = cfg.repeticiones ?? 1, salida = [];
  let t = 0;
  for (let r = 0; r < rep; r++) for (const n of ns) {
    if (!n.silencio) salida.push({ t, midis: (n.juntas || [n]).map(p => p.midi), cuerdas: (n.juntas || [n]).map(p => 6 - p.cuerda), pulsos: n.pulsos });
    t += n.pulsos * pulso;
  }
  return { notas: salida, duracion: t };
}

// Una progresión repetida hasta llenar n compases; «%» se escribe como el acorde que repite
const ciclo = (acs, n) => { const c = leerCompases(acs); return Array.from({ length: n }, (_, b) => c[b % c.length].join('+') || '-'); };
// La pista de acompañamiento de un reto con `progresion`: bajo y acorde, más suave que quien toca encima
export function pista(r, n) {
  const compas = r.compas ?? 4, p = partitura({ comprobador: 'cancion', bpm: r.bpm, compas, patron: compas === 4 ? 'B_R_B_R_' : 'B_R_R_', compases: ciclo(r.progresion, n) });
  return { ...p, eventos: p.eventos.map(e => ({ ...e, gan: e.gan * 0.6 })) };
}

// Partitura completa de la versión bien tocada de un reto
export function partitura(reto, o = {}) {
  const r = { ...reto, ...(o.ajustes || {}) }, ev = [];
  switch (r.comprobador) {
    case 'cancion': case 'pulso': {
      const rj = rejilla(r);
      rj.golpes.forEach(g => {
        const notas = golpe(g.acorde || r.acorde || 'Em', g.letra, g.t + (o.desvio?.(g) ?? 0)), corto = duraGolpe(rj, g.k, r.corto);
        ev.push(...(corto ? notas.map(e => ({ ...e, corto })) : notas));
      });
      return { eventos: ev, duracion: rj.duracion, conPulso: true };
    }
    case 'melodia': {
      const { notas, duracion } = notasConTiempo(r);
      notas.forEach(n => n.midis.forEach((m, j) => ev.push({ t: n.t, midi: m, cuerda: n.cuerdas[j], gan: 0.25 })));
      return { eventos: ev, duracion, conPulso: true };
    }
    case 'nota': {
      leerNotas(r.notas).filter(n => !n.silencio).forEach((n, k) => ev.push({ t: 0.3 + k * 1.8, midi: n.midi, cuerda: 6 - n.cuerda, gan: 0.25 }));
      return { eventos: ev, duracion: 0.3 + ev.length * 1.8 };
    }
    case 'acorde': {
      let t = 0.4;
      const veces = Math.max(r.acordes.length, r.racha ?? 0);          // la racha pide acordes limpios seguidos
      if (r.rasgueo) {                                                 // un golpe por acorde y la pausa del comprobador (2 s)
        for (let a = 0; a < veces; a++) { ev.push(...golpe(r.acordes[a % r.acordes.length], 'D', t)); t += 2.9; }
        return { eventos: ev, duracion: t };
      }
      for (let a = 0; a < veces; a++) { const k = r.acordes[a % r.acordes.length]; for (const n of cuerdasDe(k)) { ev.push({ t, ...n, gan: 0.25 }); t += 0.75; } t += 2.7; }   // el comprobador hace una pausa de 2,5 s tras cada acorde
      return { eventos: ev, duracion: t };
    }
    case 'tecnica': {
      const [d] = leerNotas(r.desde), h = r.hasta ? leerNotas(r.hasta)[0] : null, semi = h ? h.midi - d.midi : 0, cuerda = 6 - d.cuerda;
      const veces = (r.repeticiones ?? 3) + 1;                     // una de más, por si el último intento no cierra
      const forma = {
        bend: { cada: 2.4, dur: 2.2, curva: t => (t < 0.35 ? 0 : t < 0.6 ? (t - 0.35) / 0.25 * semi : semi) },
        vibrato: { cada: 2.8, dur: 2.5, curva: t => (t < 0.3 ? 0 : 0.22 * Math.sin(2 * Math.PI * 5.5 * (t - 0.3))) },
        ligado: { cada: 1.9, dur: 1.7, curva: t => (t < 0.45 ? 0 : semi), golpes: [0.45] },
        slide: { cada: 1.9, dur: 1.7, curva: t => (t < 0.4 ? 0 : t < 0.55 ? (t - 0.4) / 0.15 * semi : semi) }
      }[r.tipo];
      for (let k = 0; k < veces; k++) {
        if (forma) ev.push({ t: 0.3 + k * forma.cada, midi: d.midi, cuerda, gan: 0.25, curva: forma.curva, dur: forma.dur, golpes: forma.golpes });
        else if (r.tipo === 'palm') ev.push({ t: 0.3 + k * 0.55, midi: d.midi, cuerda, gan: 0.25, palma: true });
        else if (r.tipo === 'armonico') ev.push({ t: 0.3 + k * 2.2, midi: midiArmonico(d.cuerda, d.traste), cuerda, gan: 0.2, armonico: true });
      }
      const ult = ev.at(-1);
      return { eventos: ev, duracion: (ult?.t ?? 0) + (ult?.dur ?? 1.2) };
    }
    case 'creacion': {
      const cfg = { bpm: r.bpm, compas: r.compas ?? 4 }, duracion = r.compases * medidas(cfg).dBar;
      // Con notas, la improvisación o la melodía de ejemplo; si no, la progresión con su rasgueo
      if (r.notas) return { eventos: partitura({ ...cfg, comprobador: 'melodia', notas: r.notas }).eventos.filter(e => e.t < duracion - 0.01), duracion, conPulso: true };
      const acs = r.progresion ?? (r.requisitos?.acordesDe?.length ? r.requisitos.acordesDe : ['G', 'C', 'D', 'Em']);
      return { ...partitura({ ...cfg, comprobador: 'cancion', patron: r.patron ?? (cfg.compas === 4 ? 'D_DU_UDU' : 'D_DUDU'), patrones: r.patrones, compases: ciclo(acs, r.compases) }), conPulso: true };
    }
    default: return { eventos: [], duracion: 0 };
  }
}
