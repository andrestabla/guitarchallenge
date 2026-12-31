// Pruebas del lector de cifrados (js/dsp/cifrado.js) y de las canciones completas del cancionero (js/contenido/canciones.js).
// Uso: node pruebas/probar-cifrado.mjs
import { leerCifrado, acordeDeTexto, simplificar, mostrarAcorde, compasesDeHoja, compasesPorLineaDe } from '../js/dsp/cifrado.js';
import { leerAcorde, voicings } from '../js/dsp/voicings.js';
import { CANCIONES, IDIOMAS, TEMAS } from '../js/contenido/canciones.js';
import { readdirSync, readFileSync } from 'node:fs';
import { leerVideo } from '../js/ui/video.js';
import { rejilla } from '../js/motor/interprete.js';
import { casillas } from '../js/ui/figuras.js';
import { CIFRADOS, problemasDeCifrado, textoDeCifrado, seccionesDe, segundos, totalCompases } from '../js/contenido/cifrados.js';

let bien = 0, mal = 0;
const ok = (c, t) => { if (c) { bien++; console.log('  ✓ ' + t); } else { mal++; console.log('  ✗ ' + t); } };
const titulo = t => console.log('\n' + t);
const bloques = r => r.partes.flatMap(p => p.bloques);
const letra = segs => segs.map(s => s.texto).join('');

titulo('1. Acordes encima de la letra');
{
  const r = leerCifrado('[Verso]\nAm            F\nCamino por la orilla del río\nC                  G\nbuscando la canción que perdí');
  const [a, b] = bloques(r);
  ok(r.partes[0].nombre === 'Verso' && a.tipo === 'letra', 'la parte se llama «Verso» y la línea es letra con acordes');
  ok(a.segmentos[0].acorde === 'Am' && a.segmentos[0].texto.startsWith('Camino') && a.segmentos[1].acorde === 'F' && a.segmentos[1].texto.startsWith('orilla'), `Am sobre «Camino», F sobre «orilla»: ${JSON.stringify(a.segmentos)}`);
  ok(letra(b.segmentos) === 'buscando la canción que perdí', 'la letra se conserva entera');
  ok(r.acordes.join(' ') === 'Am F C G', `acordes en orden de aparición: ${r.acordes.join(' ')}`);
}

titulo('2. Acordes entre corchetes (ChordPro)');
{
  const r = leerCifrado('[Coro]\nLa cu[C]caracha, la cucaracha,\nya no puede cami[G7]nar');
  const [a, b] = bloques(r);
  ok(a.segmentos[0].acorde === null && a.segmentos[0].texto === 'La cu' && a.segmentos[1].acorde === 'C' && a.segmentos[1].texto.startsWith('caracha'), 'C cae en «-caracha»');
  ok(b.segmentos.at(-1).acorde === 'G7' && b.segmentos.at(-1).texto === 'nar', 'G7 cae en «-nar»');
  ok(r.partes[0].nombre === 'Coro', '«[Coro]» es una parte, no un acorde');
}

titulo('3. Partes, compases, tablatura y datos');
{
  const r = leerCifrado('Tom: G\nCapo en el traste 2\nAfinación: Mi La Re Sol Si Mi\n\n[Intro] G  D  Em  C\n\nCoro:\n| G | D | Em | C |\n\n[Solo]\ne|-----0---3---|\nB|---1---------|\nG|-0-----------|\n\nESTRIBILLO\nG\nOtra vez (x2)');
  ok(r.tono === 'G' && r.capo === 2 && /Mi La/.test(r.afinacion), `tono, cejilla y afinación: ${r.tono}, ${r.capo}, ${r.afinacion}`);
  ok(r.partes.map(p => p.nombre).join(',') === 'Intro,Coro,Solo,Estribillo', `partes: ${r.partes.map(p => p.nombre).join(', ')}`);
  ok(r.partes[0].bloques[0].tipo === 'acordes' && r.partes[0].bloques[0].fichas.length === 4, 'los acordes detrás de «[Intro]» quedan en la intro');
  ok(r.partes[1].bloques[0].fichas.filter(f => f.barra).length === 5, 'los compases con barras conservan las barras');
  ok(r.partes[2].bloques[0].tipo === 'tab' && r.partes[2].bloques[0].lineas.length === 3, 'tres líneas de tablatura en un bloque');
  ok(letra(r.partes[3].bloques[0].segmentos) === 'Otra vez (x2)', '«(x2)» queda en la letra');
}

titulo('4. Lo que no es un acorde');
{
  const r = leerCifrado('A la víbora de la mar\nMi corazón\nLa luna\nE');
  const b = bloques(r);
  ok(b.slice(0, 3).every(x => x.tipo === 'texto'), 'una línea de letra que empieza con «A» o con «Mi» no es una línea de acordes');
  ok(b[3].tipo === 'acordes' && b[3].fichas[0].acorde === 'E', 'una línea con solo «E» sí lo es');
  ok(acordeDeTexto('A7(9)') === 'A9' && acordeDeTexto('E7/9') === 'E9' && acordeDeTexto('F#m7(b5)') === 'F#m7b5' && acordeDeTexto('D/F#') === 'D/F#', 'formas escritas raras: A7(9), E7/9, F#m7(b5), D/F#');
  ok(!acordeDeTexto('Hola') && !acordeDeTexto('la') && !acordeDeTexto('x2'), '«Hola», «la» y «x2» no son acordes');
}

titulo('5. Transponer, cejilla y simplificar');
{
  ok(mostrarAcorde('Am', 2) === 'Bm' && mostrarAcorde('C/G', 2) === 'D/A', 'subir dos semitonos: Am → Bm, C/G → D/A');
  ok(mostrarAcorde('F', -1, { bemoles: false }) === 'E' && mostrarAcorde('A', 1, { bemoles: true }) === 'Bb', 'con sostenidos o bemoles según el tono');
  // Formas de Am con cejilla en el 2 (suena Bm); quitar la cejilla: se pisa Bm
  const semis = 0, capo0 = 2, capo = 0;
  ok(mostrarAcorde('Am', semis - (capo - capo0)) === 'Bm', 'sin la cejilla del cifrado, las formas suben lo mismo que la cejilla quitada');
  ok(['G7', 'Am7', 'Cmaj7', 'D/F#', 'Asus4', 'F#m7b5', 'Cadd9'].map(simplificar).join(' ') === 'G Am C D A F#m C', 'simplificar deja la tríada');
}

titulo('5b. Videos de YouTube y Vimeo');
{
  const v = u => JSON.stringify(leerVideo(u));
  ok(v('https://youtu.be/HT38kN7eBAA') === v('https://www.youtube.com/watch?v=HT38kN7eBAA&t=10') && leerVideo('https://youtu.be/HT38kN7eBAA')?.id === 'HT38kN7eBAA', 'YouTube: youtu.be y watch?v= dan el mismo id');
  ok(leerVideo('https://www.youtube.com/shorts/HT38kN7eBAA')?.fuente === 'youtube' && leerVideo('https://vimeo.com/76979871')?.id === '76979871' && leerVideo('https://player.vimeo.com/video/76979871')?.fuente === 'vimeo', 'shorts de YouTube y Vimeo (página y reproductor)');
  ok(!leerVideo('https://lacuerda.net/x') && !leerVideo('') && !leerVideo(null), 'lo que no es video no se incrusta');
}

titulo('5c. Compases para «Tocar conmigo»');
{
  const r = leerCifrado('[Intro]\n| C | C G | F |\n\n[Verso]\n[C]Uno dos tres cuatro cinco seis [G]siete ocho\nNueve diez once doce\n(x2)\n\n[Coro]\nG  Am  F');
  const cs = compasesDeHoja(r, { porLinea: 2 });
  const ver = c => c.acordes.join('+');
  ok(cs.slice(0, 3).map(ver).join(' ') === 'C C+G F' && cs[1].segs.length === 2, `con barras, un compás por celda: ${cs.slice(0, 3).map(ver).join(' ')}`);
  ok(ver(cs[3]) === 'C' && ver(cs[4]) === 'G' && cs[3].parte === 1 && cs[3].segs[0] === 0, `una línea de letra dura dos compases y cada acorde cae en el suyo: ${ver(cs[3])} | ${ver(cs[4])}`);
  ok(ver(cs[5]) === 'G' && ver(cs[6]) === 'G' && cs[5].segs[0] === null, 'una línea sin acordes sostiene el último acorde, sin marcar ninguno');
  ok(cs.filter(c => c.parte === 1).length === 4, '«(x2)» no suma compases');
  ok(cs.slice(7).map(ver).join(' ') === 'G Am F' && cs[7].parte === 2, `sin barras, un compás por acorde: ${cs.slice(7).map(ver).join(' ')}`);
  ok(compasesDeHoja(r, { porLinea: 4 }).filter(c => c.parte === 1).length === 8, 'compasesPorLinea alarga cada línea de letra');
  ok(compasesPorLineaDe(3) === 4 && compasesPorLineaDe(4) === 2 && compasesPorLineaDe(4, 1) === 1, 'por omisión: 4 compases por línea en 3/4 y 2 en 4/4; el dato de la canción manda');
}

titulo('5d. «%» y repeticiones en líneas con barras');
{
  const cs = compasesDeHoja(leerCifrado('[Intro]\n| G | % | D | % |\n\n[Verso]\n| G | D Em | (x3)\n\n[Coro]\nC G (x2)'));
  const ver = c => c.acordes.join('+');
  ok(cs.slice(0, 4).map(ver).join(' ') === 'G G D D' && cs[1].segs[0] === 3, `«%» repite el compás anterior y marca su casilla: ${cs.slice(0, 4).map(ver).join(' ')}`);
  ok(cs.filter(c => c.parte === 1).map(ver).join(' ') === 'G D+Em G D+Em G D+Em', `«(x3)» al final de una línea con barras la toca tres veces: ${cs.filter(c => c.parte === 1).map(ver).join(' ')}`);
  ok(cs.filter(c => c.parte === 2).length === 2, 'sin barras, «(x2)» sigue sin sumar compases');
}

titulo('6. Canciones completas');
{
  const ABIERTOS = new Set(['C', 'D', 'E', 'G', 'A', 'Am', 'Em', 'Dm']);   // los ocho acordes abiertos del nivel 1
  // Cada canción vive en canciones/<idioma>.js: slug → idioma del archivo
  const dir = new URL('../js/contenido/canciones/', import.meta.url);
  const enArchivo = new Map(readdirSync(dir).filter(f => f.endsWith('.js'))
    .flatMap(f => [...readFileSync(new URL(f, dir), 'utf8').matchAll(/slug: '([^']+)'/g)].map(m => [m[1], f.slice(0, -3)])));
  ok(readdirSync(dir).filter(f => f.endsWith('.js')).every(f => IDIOMAS[f.slice(0, -3)]), 'cada archivo de canciones/ es un idioma de IDIOMAS');
  const slugs = new Set();
  for (const c of CANCIONES) {
    const r = leerCifrado(c.cifrado);
    const sinForma = r.acordes.filter(a => { const x = leerAcorde(a); return !x || !voicings(x, 1).length; });
    const lineas = bloques(r).filter(b => b.tipo === 'letra');
    const largo = { 3: 6, 4: 8, 6: 6 }[c.compas];
    const problemas = [
      slugs.has(c.slug) && 'dirección repetida',
      !/^[a-z0-9-]+$/.test(c.slug) && 'dirección con caracteres raros',
      sinForma.length && `acordes sin forma: ${sinForma.join(' ')}`,
      lineas.length < 4 && 'menos de cuatro líneas de letra',
      r.partes.some(p => !p.nombre) && 'texto fuera de una parte con nombre',
      c.patron && c.patron.length !== largo && `patrón de ${c.patron.length} golpes en ${c.compas}/4`,
      !c.fuente && 'sin fuente',
      c.video && !leerVideo(c.video) && `video que no es de YouTube ni de Vimeo: ${c.video}`,
      c.compasesPorLinea != null && ![1, 2, 3, 4, 6, 8].includes(c.compasesPorLinea) && `compasesPorLinea raro: ${c.compasesPorLinea}`,
      compasesDeHoja(r, { porLinea: compasesPorLineaDe(c.compas, c.compasesPorLinea) }).length < 8 && 'menos de 8 compases para «Tocar conmigo»',
      !IDIOMAS[c.idioma] && `idioma sin nombre en IDIOMAS: ${c.idioma}`,
      !TEMAS[c.tema] && `tema que no está en TEMAS: ${c.tema}`,
      !enArchivo.get(c.slug) ? 'no está en js/contenido/canciones/' : enArchivo.get(c.slug) !== c.idioma && `está en canciones/${enArchivo.get(c.slug)}.js y es «${c.idioma}»`,
      !(c.consejos?.length >= 2) && 'menos de dos consejos',
      ![1, 2, 3, 4].includes(c.nivel) && 'sin nivel',
      c.nivel === 1 && r.acordes.some(a => !ABIERTOS.has(a)) && `nivel 1 con acordes que no son los ocho abiertos: ${r.acordes.filter(a => !ABIERTOS.has(a)).join(' ')}`,
      !c.tono || !leerAcorde(c.tono) ? 'sin tono' : null,
      r.acordes[0] && c.tono && leerAcorde(r.acordes[0])?.raiz !== leerAcorde(c.tono)?.raiz && `el primer acorde (${r.acordes[0]}) no es el tono (${c.tono})`
    ].filter(Boolean);
    slugs.add(c.slug);
    ok(!problemas.length, `${c.titulo}: ${r.partes.length} partes, ${lineas.length} líneas, acordes ${r.acordes.join(' ')}${problemas.length ? ' — ' + problemas.join('; ') : ''}`);
  }
}

titulo('7. Cifrados de canciones comerciales (sin letra)');
{
  const vistos = new Set();
  for (const c of CIFRADOS) {
    const pr = problemasDeCifrado(c, vistos);
    vistos.add(c.slug);
    ok(!pr.length, `${c.titulo}${c.borrador ? ' (borrador)' : ''}: ${c.secciones.length} secciones, ${totalCompases(c)} compases${pr.length ? ' — ' + pr.join('; ') : ''}`);
  }
  // Un cifrado mínimo que cumple, y variaciones que no
  const base = { slug: 'prueba', titulo: 'Prueba', artista: 'Artista', autores: 'Autora (1990)', genero: 'bolero', idioma: 'es', nivel: 1, tono: 'Am', capo: 0,
    compas: 4, bpm: 70, patron: 'B_R_B_R_', video: 'https://youtu.be/HT38kN7eBAA', transcrito: '2026-12', revisado: '2026-12-20', consejos: ['Uno sobre la guitarra.', 'Otro sobre el cambio.'],
    secciones: [{ nombre: 'Intro', inicio: '0:00', compases: ['Am', '%'] }, { nombre: 'Verso 1', inicio: '0:08', compases: ['Am', 'Dm', 'E', 'Am'], veces: 2 }, { nombre: 'Coro', inicio: '0:40', compases: ['Dm', 'Am', 'E+Am', 'Am'] }, { nombre: 'Verso 2', igual: 'Verso 1' }] };
  const con = cambio => ({ ...base, ...cambio });
  ok(!problemasDeCifrado(base).length, `un cifrado bien hecho no tiene problemas: ${problemasDeCifrado(base).join('; ') || 'ninguno'}`);
  ok(textoDeCifrado(base).split('\n')[4] === '| Am | Dm | E | Am | (x2)' && textoDeCifrado(base).includes('| Dm | Am | E Am | Am |'), 'el texto generado: una línea con «(x2)» y el medio compás en una casilla');
  ok(seccionesDe(base)[3].veces === 2 && seccionesDe(base)[3].compases.join(' ') === 'Am Dm E Am', '«igual» copia los compases y las veces de la sección');
  ok(totalCompases(base) === 2 + 8 + 4 + 8 && segundos('1:05') === 65 && segundos('65') === null, 'compases totales con repeticiones; inicios en m:ss');
  const falla = (cambio, quePide, texto) => ok(problemasDeCifrado(con(cambio)).some(m => quePide.test(m)), texto);
  falla({ cifrado: '[Verso]\n[Am]Una letra' }, /no llevan letra/, 'un campo de letra no se acepta');
  falla({ secciones: [...base.secciones, { nombre: 'Primera línea del coro', compases: ['Am'] }] }, /nombre que no es una parte/, 'el nombre de una sección no puede ser texto de la canción');
  falla({ consejos: ['Canta «una frase» suave.', 'Otro.'] }, /comillas/, 'los consejos no citan la canción');
  falla({ secciones: [{ nombre: 'Intro', compases: ['Am', 'Xm7'] }, ...base.secciones.slice(1)] }, /acorde sin forma/, 'un acorde que no existe no pasa');
  falla({ video: '' }, /video oficial/, 'sin video oficial no pasa');
  falla({ letraEn: 'https://ejemplo.com/letra' }, /licencia/, '«Ver la letra» solo enlaza a un sitio con licencia');
  ok(!problemasDeCifrado(con({ letraEn: 'https://www.musixmatch.com/lyrics/Artista/Cancion' })).length, 'con la página de Musixmatch pasa');
  falla({ revisado: undefined }, /sin revisión de oído/, 'no se publica sin la fecha de la revisión de oído');
  ok(!problemasDeCifrado(con({ revisado: undefined, borrador: true })).length, 'en borrador puede faltar la revisión');
  falla({ secciones: [{ nombre: 'Intro', inicio: '0:30', compases: ['Am'] }, { nombre: 'Coro', inicio: '0:10', compases: ['Dm', 'Am', 'E', 'Am'] }, { nombre: 'Final', compases: ['Am', 'E', 'Am', '%'] }] }, /inicio no va después/, 'los minutos del video van en orden');
  falla({ nivel: 1, secciones: [{ nombre: 'Intro', compases: ['Am', 'F'] }, ...base.secciones.slice(1)] }, /nivel 1/, 'nivel 1 solo con los ocho abiertos');
  falla({ secciones: [{ nombre: 'Intro', compases: ['%', 'Am'] }, ...base.secciones.slice(1)] }, /primer compás/, '«%» no abre una sección');
  // Patrón en semicorcheas: 16 letras en 4/4
  const P16 = 'D___D__UD_D_D___', r16 = rejilla({ bpm: 120, compas: 4, patron: P16, compases: ['Em+C'] });
  ok(!problemasDeCifrado(con({ patron: P16 })).length, 'el patrón puede ir en semicorcheas (16 golpes en 4/4)');
  falla({ patron: 'D_DU' }, /patrón que no cabe/, 'un patrón de otro largo no pasa');
  ok(r16.dBar === 2 && r16.golpes.map(g => g.t).join() === '0,0.5,0.875,1,1.25,1.5', 'cada semicorchea cae en su tiempo y el compás dura lo mismo');
  ok(r16.golpes.map(g => g.acorde).join() === 'Em,Em,Em,C,C,C', 'la subida antes del 3 toca todavía el primer acorde');
  ok(casillas(P16, 4).map(x => x.cuenta).join('') === '1y2ya3y4y', 'se dibujan las corcheas y solo las semicorcheas que suenan');
  ok(casillas('D_DU_UDU', 4).length === 8 && casillas('D_DUDU', 3).length === 6, 'los patrones en corcheas se dibujan igual que antes');
}

console.log(`\n${bien} de ${bien + mal} comprobaciones pasaron.`);
if (mal) process.exit(1);
