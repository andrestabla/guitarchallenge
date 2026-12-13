// Canciones completas del cancionero: letra con acordes, de principio a fin, para tocarlas con la guitarra.
// Solo obras tradicionales o de dominio público (letra y música). Nunca una canción protegida: esas se buscan
// en los cancioneros de la red o el estudiante pega su propio cifrado (se queda en su navegador).
// De algunas canciones protegidas el cancionero muestra solo los acordes, sin letra: eso vive en cifrados.js.
//
// Las canciones viven en js/contenido/canciones/<idioma>.js; este archivo las reúne. Para sumar un idioma:
// crea canciones/<código>.js con su lista y agrégala abajo. Candidatas y descartadas (con el motivo): REPERTORIO.md.
//
// Cada canción: { slug, titulo, fuente, idioma, tema, nivel, tono, capo, compas, bpm, patron, ritmo, consejos, cifrado }
// - cifrado: texto que lee js/dsp/cifrado.js. Partes entre corchetes («[Coro]») y el acorde entre corchetes justo antes
//   de la sílaba donde cambia («La cu[C]caracha»). Los compases de la intro van con barras: «| C | G7 | C |».
// - patron y compas: los mismos códigos de los retos (ESQUEMA.md). Si el curso tiene un reto con el mismo título, la página enlaza a esa lección.
// - Comprobar con: node pruebas/probar-cifrado.mjs (cada acorde existe y tiene forma; cada parte tiene letra o acordes).
import { CANCIONES_ES } from './canciones/es.js';
import { CANCIONES_EN } from './canciones/en.js';
import { CANCIONES_FR } from './canciones/fr.js';
import { CANCIONES_PT } from './canciones/pt.js';

export const IDIOMAS = { es: 'Español', en: 'Inglés', pt: 'Portugués', fr: 'Francés' };

// Tema de cada canción (campo `tema`): el índice muestra un botón por cada tema que tenga canciones.
export const TEMAS = { infantil: 'Infantiles y rondas', navidad: 'Navidad', fiesta: 'Celebraciones', espiritual: 'Espirituales', mar: 'Del mar', folclor: 'Folclor y baladas' };

export const CANCIONES = [...CANCIONES_ES, ...CANCIONES_EN, ...CANCIONES_PT, ...CANCIONES_FR];

export const cancionCompleta = slug => CANCIONES.find(c => c.slug === slug) ?? null;
