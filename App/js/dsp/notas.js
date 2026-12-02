// Notas, cuerdas, acordes y escalas. Todo el motor trabaja con números MIDI (La4 = 69 = 440 Hz).
export const midiAFrec = m => 440 * Math.pow(2, (m - 69) / 12);
export const frecAMidi = f => 69 + 12 * Math.log2(f / 440);
export const centsEntre = (f, ref) => 1200 * Math.log2(f / ref);

const NOMBRES = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
const CIFRADO = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const nombreNota = m => NOMBRES[((Math.round(m) % 12) + 12) % 12];
export const cifradoNota = m => CIFRADO[((Math.round(m) % 12) + 12) % 12];

// Cuerdas al aire de la 6.ª a la 1.ª: Mi2 La2 Re3 Sol3 Si3 Mi4
export const AIRE = [40, 45, 50, 55, 59, 64];
export const ORDINAL = ['6.ª', '5.ª', '4.ª', '3.ª', '2.ª', '1.ª'];
// Cuerda 1 (la más delgada) … 6 (la más gruesa), traste 0 = al aire
export const midiDe = (cuerda, traste) => AIRE[6 - cuerda] + traste;

// t: traste por cuerda (6.ª → 1.ª, -1 = no se toca) · d: dedo (0 = al aire, 1 índice … 4 meñique)
// Una cejilla es el dedo 1 repetido en el mismo traste en varias cuerdas.
export const ACORDES = {
  // Mayores y menores abiertos
  C: { es: 'Do', t: [-1, 3, 2, 0, 1, 0], d: [0, 3, 2, 0, 1, 0] },
  D: { es: 'Re', t: [-1, -1, 0, 2, 3, 2], d: [0, 0, 0, 1, 3, 2] },
  E: { es: 'Mi', t: [0, 2, 2, 1, 0, 0], d: [0, 2, 3, 1, 0, 0] },
  G: { es: 'Sol', t: [3, 2, 0, 0, 0, 3], d: [2, 1, 0, 0, 0, 3] },
  A: { es: 'La', t: [-1, 0, 2, 2, 2, 0], d: [0, 0, 1, 2, 3, 0] },
  Am: { es: 'La menor', t: [-1, 0, 2, 2, 1, 0], d: [0, 0, 2, 3, 1, 0] },
  Em: { es: 'Mi menor', t: [0, 2, 2, 0, 0, 0], d: [0, 2, 3, 0, 0, 0] },
  Dm: { es: 'Re menor', t: [-1, -1, 0, 2, 3, 1], d: [0, 0, 0, 2, 3, 1] },
  Fmini: { es: 'Fa (versión corta)', t: [-1, -1, 3, 2, 1, 1], d: [0, 0, 3, 2, 1, 1] },
  // Séptimas
  E7: { es: 'Mi séptima', t: [0, 2, 0, 1, 0, 0], d: [0, 2, 0, 1, 0, 0] },
  A7: { es: 'La séptima', t: [-1, 0, 2, 0, 2, 0], d: [0, 0, 2, 0, 3, 0] },
  D7: { es: 'Re séptima', t: [-1, -1, 0, 2, 1, 2], d: [0, 0, 0, 2, 1, 3] },
  G7: { es: 'Sol séptima', t: [3, 2, 0, 0, 0, 1], d: [3, 2, 0, 0, 0, 1] },
  C7: { es: 'Do séptima', t: [-1, 3, 2, 3, 1, 0], d: [0, 3, 2, 4, 1, 0] },
  B7: { es: 'Si séptima', t: [-1, 2, 1, 2, 0, 2], d: [0, 2, 1, 3, 0, 4] },
  Am7: { es: 'La menor séptima', t: [-1, 0, 2, 0, 1, 0], d: [0, 0, 2, 0, 1, 0] },
  Em7: { es: 'Mi menor séptima', t: [0, 2, 0, 0, 0, 0], d: [0, 2, 0, 0, 0, 0] },
  Dm7: { es: 'Re menor séptima', t: [-1, -1, 0, 2, 1, 1], d: [0, 0, 0, 2, 1, 1] },
  Cmaj7: { es: 'Do séptima mayor', t: [-1, 3, 2, 0, 0, 0], d: [0, 3, 2, 0, 0, 0] },
  Fmaj7: { es: 'Fa séptima mayor', t: [-1, -1, 3, 2, 1, 0], d: [0, 0, 3, 2, 1, 0] },
  Gmaj7: { es: 'Sol séptima mayor', t: [3, 2, 0, 0, 0, 2], d: [3, 2, 0, 0, 0, 1] },
  Dmaj7: { es: 'Re séptima mayor', t: [-1, -1, 0, 2, 2, 2], d: [0, 0, 0, 1, 2, 3] },
  Amaj7: { es: 'La séptima mayor', t: [-1, 0, 2, 1, 2, 0], d: [0, 0, 2, 1, 3, 0] },
  A7sus4: { es: 'La séptima con cuarta', t: [-1, 0, 2, 0, 3, 0], d: [0, 0, 2, 0, 3, 0] },
  // Suspendidos y añadidos
  Asus2: { es: 'La con segunda', t: [-1, 0, 2, 2, 0, 0], d: [0, 0, 1, 2, 0, 0] },
  Asus4: { es: 'La con cuarta', t: [-1, 0, 2, 2, 3, 0], d: [0, 0, 1, 2, 3, 0] },
  Dsus2: { es: 'Re con segunda', t: [-1, -1, 0, 2, 3, 0], d: [0, 0, 0, 1, 3, 0] },
  Dsus4: { es: 'Re con cuarta', t: [-1, -1, 0, 2, 3, 3], d: [0, 0, 0, 1, 3, 4] },
  Esus4: { es: 'Mi con cuarta', t: [0, 2, 2, 2, 0, 0], d: [0, 2, 3, 4, 0, 0] },
  Cadd9: { es: 'Do con novena', t: [-1, 3, 2, 0, 3, 0], d: [0, 2, 1, 0, 3, 0] },
  // Con bajo cambiado
  'C/G': { es: 'Do con bajo en Sol', t: [3, 3, 2, 0, 1, 0], d: [3, 4, 2, 0, 1, 0] },
  'D/F#': { es: 'Re con bajo en Fa♯', t: [2, -1, 0, 2, 3, 2], d: [1, 0, 0, 2, 4, 3] },
  'G/B': { es: 'Sol con bajo en Si', t: [-1, 2, 0, 0, 0, 3], d: [0, 1, 0, 0, 0, 3] },
  'Am/G': { es: 'La menor con bajo en Sol', t: [3, 0, 2, 2, 1, 0], d: [4, 0, 2, 3, 1, 0] },
  // Quintas (power chords)
  E5: { es: 'Mi quinta', t: [0, 2, 2, -1, -1, -1], d: [0, 1, 2, 0, 0, 0] },
  A5: { es: 'La quinta', t: [-1, 0, 2, 2, -1, -1], d: [0, 0, 1, 2, 0, 0] },
  D5: { es: 'Re quinta', t: [-1, -1, 0, 2, 3, -1], d: [0, 0, 0, 1, 2, 0] },
  G5: { es: 'Sol quinta', t: [3, 5, 5, -1, -1, -1], d: [1, 3, 4, 0, 0, 0] },
  C5: { es: 'Do quinta', t: [-1, 3, 5, 5, -1, -1], d: [0, 1, 3, 4, 0, 0] },
  F5: { es: 'Fa quinta', t: [1, 3, 3, -1, -1, -1], d: [1, 3, 4, 0, 0, 0] },
  // Con cejilla
  F: { es: 'Fa', t: [1, 3, 3, 2, 1, 1], d: [1, 3, 4, 2, 1, 1] },
  Fm: { es: 'Fa menor', t: [1, 3, 3, 1, 1, 1], d: [1, 3, 4, 1, 1, 1] },
  'F#m': { es: 'Fa♯ menor', t: [2, 4, 4, 2, 2, 2], d: [1, 3, 4, 1, 1, 1] },
  'F#m7': { es: 'Fa♯ menor séptima', t: [2, 4, 2, 2, 2, 2], d: [1, 3, 1, 1, 1, 1] },
  G_c: { es: 'Sol (con cejilla)', t: [3, 5, 5, 4, 3, 3], d: [1, 3, 4, 2, 1, 1] },
  Gm: { es: 'Sol menor', t: [3, 5, 5, 3, 3, 3], d: [1, 3, 4, 1, 1, 1] },
  Bb: { es: 'Si bemol', t: [-1, 1, 3, 3, 3, 1], d: [0, 1, 2, 3, 4, 1] },
  Eb: { es: 'Mi bemol', t: [-1, 6, 8, 8, 8, 6], d: [0, 1, 2, 3, 4, 1] },
  Ab: { es: 'La bemol', t: [4, 6, 6, 5, 4, 4], d: [1, 3, 4, 2, 1, 1] },
  Db: { es: 'Re bemol', t: [-1, 4, 6, 6, 6, 4], d: [0, 1, 2, 3, 4, 1] },
  'F#': { es: 'Fa♯', t: [2, 4, 4, 3, 2, 2], d: [1, 3, 4, 2, 1, 1] },
  'F#7': { es: 'Fa♯ séptima', t: [2, 4, 2, 3, 2, 2], d: [1, 3, 1, 2, 1, 1] },
  A7_c: { es: 'La séptima con cejilla', t: [5, 7, 5, 6, 5, 5], d: [1, 3, 1, 2, 1, 1] },
  E7_c: { es: 'Mi séptima con cejilla', t: [-1, 7, 9, 7, 9, 7], d: [0, 1, 3, 1, 4, 1] },
  D7_c: { es: 'Re séptima con cejilla', t: [-1, 5, 7, 5, 7, 5], d: [0, 1, 3, 1, 4, 1] },
  B: { es: 'Si', t: [-1, 2, 4, 4, 4, 2], d: [0, 1, 2, 3, 4, 1] },
  Bm: { es: 'Si menor', t: [-1, 2, 4, 4, 3, 2], d: [0, 1, 3, 4, 2, 1] },
  Bm7: { es: 'Si menor séptima', t: [-1, 2, 4, 2, 3, 2], d: [0, 1, 3, 1, 2, 1] },
  Cm: { es: 'Do menor', t: [-1, 3, 5, 5, 4, 3], d: [0, 1, 3, 4, 2, 1] },
  'C#m': { es: 'Do♯ menor', t: [-1, 4, 6, 6, 5, 4], d: [0, 1, 3, 4, 2, 1] },
  Bm7b5: { es: 'Si semidisminuido', t: [-1, 2, 3, 2, 3, -1], d: [0, 1, 3, 2, 4, 0] },
  // Extendidos
  E9: { es: 'Mi novena', t: [0, 2, 0, 1, 0, 2], d: [0, 2, 0, 1, 0, 3] },
  Cmaj9: { es: 'Do séptima mayor con novena', t: [-1, 3, 2, 4, 3, 0], d: [0, 2, 1, 4, 3, 0] },
  Am9: { es: 'La menor novena', t: [-1, 0, 5, 5, 5, 7], d: [0, 0, 1, 1, 1, 3] },
  Dm9: { es: 'Re menor novena', t: [-1, 5, 3, 5, 5, 0], d: [0, 2, 1, 3, 4, 0] },
  G13: { es: 'Sol trecena', t: [3, -1, 3, 4, 5, -1], d: [1, 0, 2, 3, 4, 0] },
  'E7#9': { es: 'Mi séptima con novena aumentada', t: [0, 7, 6, 7, 8, -1], d: [0, 2, 1, 3, 4, 0] }
};
// Nota MIDI de cada cuerda del acorde (null si no se toca), de la 6.ª a la 1.ª
export const notasDeAcorde = k => ACORDES[k].t.map((t, i) => (t < 0 ? null : AIRE[i] + t));
// Clases de altura (0 = Do … 11 = Si) que forman el acorde
export const clasesDeAcorde = k => [...new Set(notasDeAcorde(k).filter(n => n != null).map(n => n % 12))];

// Escalas: intervalos desde la tónica
export const ESCALAS = {
  mayor: { es: 'mayor', i: [0, 2, 4, 5, 7, 9, 11] },
  menor: { es: 'menor natural', i: [0, 2, 3, 5, 7, 8, 10] },
  'menor-armonica': { es: 'menor armónica', i: [0, 2, 3, 5, 7, 8, 11] },
  'pentatonica-mayor': { es: 'pentatónica mayor', i: [0, 2, 4, 7, 9] },
  'pentatonica-menor': { es: 'pentatónica menor', i: [0, 3, 5, 7, 10] },
  blues: { es: 'de blues', i: [0, 3, 5, 6, 7, 10] },
  dorica: { es: 'dórica', i: [0, 2, 3, 5, 7, 9, 10] },
  mixolidia: { es: 'mixolidia', i: [0, 2, 4, 5, 7, 9, 10] }
};
const TONICA = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
export const clasesDeEscala = (tonica, tipo) => ESCALAS[tipo].i.map(x => (TONICA[tonica] + x) % 12);
export const esTonica = t => t in TONICA;

// Notas escritas como «cuerda-traste/pulsos»: '1-0/1 1-1/1 2-3/2 r/1'. r = silencio. Pulsos por defecto: 1.
// Varias notas a la vez (díada o acorde): '6-0+4-2/1'.
export function leerNotas(txt) {
  return String(txt).trim().split(/\s+/).filter(Boolean).map(tok => {
    const [cuerpo, dur] = tok.split('/');
    const pulsos = dur == null ? 1 : Number(dur);
    if (cuerpo === 'r') return { silencio: true, pulsos };
    const partes = cuerpo.split('+').map(p => { const [c, t] = p.split('-').map(Number); return { cuerda: c, traste: t, midi: midiDe(c, t) }; });
    return { ...partes[0], juntas: partes.length > 1 ? partes : null, pulsos };
  });
}
// Un compás de canción: 'Em', 'G+D' (medio compás cada uno), '%' (repite el anterior), '-' (silencio)
export function leerCompases(lista) {
  const salida = []; let previo = null;
  for (const c of lista) {
    if (c === '%') { salida.push(previo); continue; }
    const v = c === '-' ? [] : c.split('+');
    salida.push(v); previo = v;
  }
  return salida;
}
