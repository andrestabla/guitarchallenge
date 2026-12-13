// Comprueba que el video de cada canción del cancionero (y el oficial de cada cifrado comercial) existe, es público y se deja incrustar.
// Usa el oEmbed de YouTube y de Vimeo (sin clave): 200 = sirve; 401/403 = el dueño no deja incrustarlo; 404 = no existe o es privado.
// Necesita red, por eso va aparte de probar-cifrado.mjs. Uso: node pruebas/probar-videos.mjs [slug…]
import { CANCIONES as COMPLETAS } from '../js/contenido/canciones.js';
import { CIFRADOS } from '../js/contenido/cifrados.js';
import { leerVideo } from '../js/ui/video.js';

const CANCIONES = [...COMPLETAS, ...CIFRADOS];
const pedidos = process.argv.slice(2);
const lista = CANCIONES.filter(c => c.video && (!pedidos.length || pedidos.includes(c.slug)));
const sinVideo = CANCIONES.filter(c => !c.video).length;
let bien = 0, mal = 0;

async function revisar(c) {
  const v = leerVideo(c.video);
  if (!v) return `no es de YouTube ni de Vimeo (${c.video})`;
  const url = v.fuente === 'youtube'
    ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + v.id)}`
    : `https://vimeo.com/api/oembed.json?url=${encodeURIComponent('https://vimeo.com/' + v.id)}`;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'guitarchallenge-pruebas' } });
    if (r.ok) return null;
    return { 401: 'no deja incrustarlo', 403: 'no deja incrustarlo', 404: 'no existe o es privado' }[r.status] || `respuesta ${r.status}`;
  } catch (e) { return `sin respuesta (${e.message})`; }
}

for (let i = 0; i < lista.length; i += 8) {
  const tanda = lista.slice(i, i + 8);
  const res = await Promise.all(tanda.map(revisar));
  tanda.forEach((c, k) => { if (res[k]) { mal++; console.log(`  ✗ ${c.slug}: ${res[k]}`); } else bien++; });
}
console.log(`\n${bien} de ${lista.length} videos sirven. ${sinVideo} canciones todavía sin video.`);
if (mal) process.exit(1);
