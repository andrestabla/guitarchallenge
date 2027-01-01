// Pruebas del lector de cifrados (js/dsp/cifrado.js) y de las canciones completas del cancionero (js/contenido/canciones.js).
// Uso: node pruebas/probar-cifrado.mjs
import { leerCifrado, acordeDeTexto, simplificar, mostrarAcorde, compasesDeHoja, compasesPorLineaDe } from '../js/dsp/cifrado.js';
import { leerAcorde, voicings, formaEscrita } from '../js/dsp/voicings.js';
import { CANCIONES, IDIOMAS, TEMAS } from '../js/contenido/canciones.js';
import { readdirSync, readFileSync } from 'node:fs';
import { leerVideo } from '../js/ui/video.js';
import { rejilla, golpeDeNotas, medidas, patronEn, duraGolpe } from '../js/motor/interprete.js';
import { casillas } from '../js/ui/figuras.js';
import { golpeConForma, eventosDeVoz } from '../js/ui/reproductor.js';
import { eventosDeMaracas, maracasPorCompas } from '../js/motor/maracas.js';
import { maraca } from '../js/dsp/sintesis.js';
import { eventosDePiano, acordeDeMano, manosMal } from '../js/motor/piano.js';
import { tarareo, canto, leerTimbre, piano } from '../js/dsp/sintesis.js';
import { animacionDeRitmo } from '../js/ui/animacion.js';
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
  ok(!problemasDeCifrado(con({ secciones: [{ ...base.secciones[0], compases: ['Dm', 'Am'] }, ...base.secciones.slice(1)] })).length, 'puede empezar en otro acorde si cierra en el tono');
  falla({ tono: 'G' }, /son el tono/, 'el tono tiene que ser el primer acorde o el último');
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
  // Rasgueo y acentos por sección
  const S = base.secciones, porParte = con({ patron: 'D__U___U', acentos: [0, 3], secciones: [S[0], { ...S[1], patron: 'D__U____' }, { ...S[2], acentos: [0, 7] }, S[3]] }), rs = seccionesDe(porParte);
  ok(!problemasDeCifrado(porParte).length, `una sección puede llevar su patrón y sus acentos: ${problemasDeCifrado(porParte).join('; ') || 'sin problemas'}`);
  ok(rs.map(x => x.patron).join() === 'D__U___U,D__U____,D__U___U,D__U____', 'cada parte toca su patrón, y «igual» hereda el de la sección que repite');
  ok(JSON.stringify(rs.map(x => x.acentos)) === '[[0,3],[],[0,7],[]]', 'los acentos son los de la parte; un patrón propio no hereda los de la canción');
  falla({ secciones: [{ ...S[0], patron: 'D___D__UD_D_D___' }, ...S.slice(1)] }, /mismo largo/, 'el patrón de una sección tiene el largo del de la canción');
  falla({ acentos: [1] }, /acentos/, 'un acento en una casilla sin golpe no pasa');
  falla({ secciones: [{ ...S[0], patron: 'D_______', acentos: [3] }, ...S.slice(1)] }, /acentos en casillas sin golpe/, 'tampoco en una sección');
  // Acompañamiento de piano, por sección
  const manos = { izq: 'R___Q___', der: 'A___1234' }, otra = { izq: '________', der: 'A_______' }, conPiano = con({ piano: manos, secciones: [S[0], { ...S[1], piano: otra }, S[2], S[3]] });
  ok(!problemasDeCifrado(conPiano).length && seccionesDe(conPiano)[1].piano === otra && seccionesDe(conPiano)[0].piano === manos, 'el piano vale para toda la canción y una sección puede llevar el suyo');
  ok(seccionesDe(base)[0].piano === null, 'sin piano, las partes no lo llevan');
  falla({ piano: { izq: 'R___', der: 'A___' } }, /piano/, 'un piano que no cabe en el compás no pasa');
  falla({ piano: { ...manos, melodia: 'C4' } }, /piano/, 'el piano no admite otros campos, como una melodía');
  ok(!problemasDeCifrado(con({ piano: manos, pianoNivel: 0.7 })).length, 'el piano puede llevar su volumen');
  falla({ pianoNivel: 0.7 }, /pianoNivel/, 'un volumen sin piano no pasa');
  ok(manosMal({ izq: '________', der: '________' }, 8) && manosMal({ izq: 'X_______', der: 'A_______' }, 8), 'un piano vacío o con otra letra no pasa');
  const deMidi = (...ms) => ms.map(midi => ({ midi })), Am = deMidi(45, 52, 57, 60, 64), E = deMidi(40, 47, 52, 56, 59, 64), mp = medidas({ bpm: 120, compas: 4, patron: 'D_______' });
  const evp = eventosDePiano([[Am], [Am, E], [Am]], [manos, { izq: 'R___R___', der: 'A___A___' }, null], mp);
  const en = t => evp.filter(e => Math.abs(e.t - t) < 1e-6).map(e => e.midi % 12), dentro = (t, cs) => en(t).length && en(t).every(x => cs.includes(x));
  ok(dentro(0, [9, 0, 4]) && dentro(1, [9, 0, 4]) && dentro(2, [9, 0, 4]) && dentro(3, [4, 8, 11]), 'el piano toca solo notas del acorde que suena, también con dos acordes por compás');
  ok(evp.every(e => e.t < 4 && e.midi >= 29 && e.midi <= 84 && e.piano > 0.1) && Math.min(...evp.filter(e => e.t === 3).map(e => e.midi)) % 12 === 4, 'un compás sin piano calla, y el bajo es el de la guitarra');
  ok(Math.max(...acordeDeMano([4, 8, 11], acordeDeMano([9, 0, 4])).map((n, i) => Math.abs(n - acordeDeMano([9, 0, 4])[i]))) <= 4, 'la mano derecha pasa de un acorde al otro sin saltar');
  const rp = rejilla({ bpm: 120, compas: 4, patron: 'D__U___U', patrones: ['D__U___U', 'D_______'], acentos: [[3], []], compases: ['Am', 'E'] });
  ok(rp.golpes.map(g => g.t).join() === '0,0.75,1.75,2' && rp.golpes.map(g => !!g.fuerte).join() === 'false,true,false,false', 'la rejilla cambia de patrón en su compás y marca el golpe fuerte');
  const nn = [40, 45, 50, 55, 59, 64].map((midi, cuerda) => ({ midi, cuerda }));
  // Cuerdas al aire (A) y formas propias
  const al = golpeDeNotas([{ midi: 48, cuerda: 1 }], 'A', 0), con2 = golpeDeNotas([], 'A', 0, { aire: [40, 45, 50, 55, 59, 64].map((m, cuerda) => ({ midi: m + 2, cuerda })) });
  ok(al.map(n => n.midi).join() === '59,55,50' && al[1].gan > 2 * al[0].gan && con2.map(n => n.midi).join() === '61,57,52', 'la A roza las cuerdas 2, 3 y 4 al aire, manda la 3.ª y sigue a la cejilla');
  ok(golpeDeNotas([{ midi: 48, cuerda: 1 }], 'A', 0, { aire: null })[0].midi === 48, 'en una canción transportada, la A suena como una subida del acorde');
  const pu = golpeDeNotas(nn, 'P', 0);
  ok(pu.map(n => n.cuerda).join() === '3,4' && pu[0].gan > pu[1].gan, 'la P puntea las cuerdas 3 y 2, con más peso en la 3.ª');
  const fe = formaEscrita('320033');
  ok(fe.t.join() === '3,2,0,0,3,3' && fe.d.join() === '2,1,0,0,3,4' && formaEscrita('x32010').t[0] === -1 && !formaEscrita('32003') && !formaEscrita('123456'), 'una forma escrita da trastes y dedos; si no cabe en la mano, no pasa');
  ok(!problemasDeCifrado(con({ formas: { Dm: 'xx0231', Am: ['x02210', 'x02213'] } })).length, 'un cifrado puede decir cómo se pisa un acorde, también por golpe');
  falla({ formas: { G: '320003' } }, /no suena en la canción/, 'la forma de un acorde que no está no pasa');
  falla({ formas: { Am: 'x32010' } }, /notas que no son/, 'la forma principal lleva solo notas del acorde');
  // Arpegios: una cuerda por casilla, patrones por compás y el segundo acorde adelantado
  const una = (x, o) => golpeDeNotas(nn, x, 0, o).map(n => n.cuerda + ':' + n.midi).join();
  ok(una('5') === '1:45' && una('1') === '5:64' && golpeDeNotas(nn.slice(2), '5', 0).length === 0, 'un número toca solo esa cuerda del acorde, y calla si el acorde no la lleva');
  const deC = [48, 52, 55].map((midi, k) => ({ midi, cuerda: k + 1 })), capo2 = [42, 47, 52, 57, 61, 66].map((midi, cuerda) => ({ midi, cuerda }));
  ok(golpeDeNotas(deC, 'L', 0)[0].midi === 45 && golpeDeNotas(deC, 'L', 0, { aire: capo2 })[0].midi === 47 && golpeDeNotas(deC, 'L', 0, { aire: null })[0].midi === 48, 'la L toca el bajo con la cuerda al aire, sigue a la cejilla y, si la canción se transportó, lo pisa');
  const q = (...ms) => golpeDeNotas(ms.map(([cuerda, midi]) => ({ cuerda, midi })), 'Q', 0).map(n => n.cuerda + ':' + n.midi).join();
  ok(q([0, 40], [1, 47], [2, 52], [3, 55]) === '1:47' && q([1, 45], [2, 52], [3, 57], [4, 60]) === '0:40' && q([1, 47], [2, 51], [3, 57], [5, 66]) === '0:42', 'la Q toca la quinta en el bajo: Em en la 5.ª cuerda, Am y B7 en la 6.ª');
  ok(q([0, 43], [1, 47], [2, 52], [3, 55]) === '0:43' && q([0, 42], [2, 52], [3, 57], [4, 60]) === '0:42', 'con otro bajo (Em/G) o sin quinta justa (F#m7b5), la Q repite el bajo');
  ok(rejilla({ bpm: 120, compas: 4, patron: 'BUDUQUQU', compases: ['Em', 'Am+B7'] }).golpes.filter(g => /[BQ]/.test(g.letra)).map(g => g.letra).join('') === 'BQQBBQ', 'si el acorde cambia en la mitad, su primer bajo es el propio');
  const rc = rejilla({ bpm: 120, compas: 4, patron: 'BURU__D_', compases: ['Em'] }), dura = k => duraGolpe(rc, k, 0.6);
  ok(Math.abs(dura(0) - 0.3) < 1e-9 && Math.abs(dura(1) - 0.15) < 1e-9 && dura(3) === undefined && dura(4) === undefined && duraGolpe(rc, 1) === undefined, 'con golpes cortos, el acorde se apaga, el bajo dura el doble y lo que va antes de un hueco se deja sonar');
  ok(!problemasDeCifrado(con({ corto: 0.6 })).length, 'un cifrado puede pedir golpes cortos');
  falla({ corto: 0.1 }, /corto/, 'un golpe de menos de un tercio de casilla no pasa');
  const ma = eventosDeMaracas(maracasPorCompas(['M_m_', ['mM', '__'], ['mM', '__'], null], i => i - 1), 2);
  ok(ma.map(e => e.t).join() === '0,1,2,3' && ma[0].gan > 1.3 * ma[1].gan && ma.every(e => e.maraca >= 0 && e.maraca < 3), 'las maracas reparten el compás entre sus casillas, la M suena más que la m y una lista va por compás');
  const sr48 = 48000, mz = maraca(sr48), pm = mz.reduce((m, v, i) => (Math.abs(v) > Math.abs(mz[m]) ? i : m), 0) / sr48;
  ok(pm > 0.004 && pm < 0.03 && Math.abs(Math.abs(mz[Math.round(pm * sr48)]) - 0.25) < 1e-3 && Math.abs(mz.at(-1)) < 0.005, 'la sacudida sube en unos 12 ms, respeta el volumen y se apaga');
  ok(!problemasDeCifrado(con({ maracas: 'M_mmM_m_M_m_M_m_' })).length, 'un cifrado puede llevar maracas');
  falla({ maracas: 'M_m_M' }, /maracas/, 'unas maracas que no caben en el compás no pasan');
  const PA = '5_43_2_5_341_3L_', ra = ad => rejilla({ bpm: 75, compas: 4, patron: PA, adelanto: ad, compases: ['Am+C'] });
  ok(ra(1).golpes.map(g => g.acorde).join() === 'Am,Am,Am,Am,C,C,C,C,C,C' && ra(0).golpes.filter(g => g.acorde === 'C').length === 5, 'con adelanto, el segundo acorde entra una casilla antes del 3');
  ok(Math.abs(ra(1).segmentos[1].desde - 1.4) < 1e-9 && ra(1).segmentos[0].hasta === ra(1).segmentos[1].desde && ra(1).segmentos[1].hasta === 3.2, 'y el diagrama de la animación cambia en ese momento');
  const pad = eventosDePiano([[Am, E]], [{ izq: 'R______R________', der: '________________' }], medidas({ bpm: 75, compas: 4, patron: PA, adelanto: 1 }));
  ok(pad.length === 2 && pad[1].midi % 12 === 4 && Math.abs(pad[1].t - 1.4) < 1e-9, 'el piano cambia de acorde junto con la guitarra');
  const S16 = base.secciones.map(s => ({ ...s })), dos = ['5_43_2_5_341_3L_', 'D_______________'], porC = con({ patron: PA, adelanto: 1, secciones: [{ ...S16[0], patron: dos }, ...S16.slice(1)] });
  ok(!problemasDeCifrado(porC).length && seccionesDe(porC)[0].patron === dos && patronEn(dos, 3) === dos[1] && patronEn(PA, 3) === PA, `una sección puede llevar un patrón por compás: ${problemasDeCifrado(porC).join('; ') || 'sin problemas'}`);
  falla({ patron: PA, secciones: [{ ...S16[0], patron: [PA, 'D_______'] }, ...S16.slice(1)] }, /mismo largo/, 'todos los patrones de la lista tienen el largo del de la canción');
  ok(!problemasDeCifrado(con({ patron: PA, adelanto: 1, secciones: [{ ...S16[0], patron: dos, acentos: [0, 2] }, ...S16.slice(1)] })).length, 'los acentos de una lista valen si algún compás tiene ese golpe');
  falla({ patron: PA, secciones: [{ ...S16[0], patron: dos, acentos: [1] }, ...S16.slice(1)] }, /acentos en casillas sin golpe/, 'y no pasan si ninguno lo tiene');
  falla({ adelanto: 4 }, /adelanto/, 'un adelanto de medio compás no pasa');
  const aa = animacionDeRitmo({ patron: PA, adelanto: 1, bpm: 75, compases: ['Am+C'] });
  ok(aa.pulsos.map(p => p.dedo + p.cuerda).join() === 'p5,p4,i3,m2,p5,i3,p4,a1,i3,p5' && !aa.vaiven, 'la animación del arpegio usa los dedos p, i, m y a, sin púa');
  const r1 = rejilla({ bpm: 120, compas: 4, patron: 'D_DU_UDU', compases: ['Am', 'E'] });
  ok(r1.golpes.length === 12 && !r1.golpes.some(g => 'fuerte' in g), 'sin patrón por parte, la rejilla es la de siempre');
  ok(golpeConForma(nn, 'U', 0, true)[0].gan > golpeConForma(nn, 'U', 0)[0].gan && golpeConForma(nn, 'D', 0)[0].gan === 0.2, 'el golpe fuerte suena más; los demás, igual que antes');
  const an = animacionDeRitmo({ patron: 'D__U___U', patrones: ['D__U___U', 'D_______', 'D__U___U'], bpm: 120, compases: ['Am', 'E', 'Am'] }).cuenta;
  ok(an.porCompas.length === 3 && an.porCompas[0] === an.porCompas[2] && an.porCompas[1].celdas.filter(x => x.clase !== 'nada').length === 1, 'la animación muestra los golpes de la parte que suena');
}

// Tarareo de «Tocar conmigo»: una escala inventada (la melodía de una canción protegida no entra al repositorio)
{
  const voz = { paso: 24, frases: [{ t: 4, f: Array(48).fill(6900), g: Array(48).fill(80) }, { t: 8, f: Array(24).fill(7100), g: Array(24).fill(80) }] };
  const todo = eventosDeVoz(voz, 0, 0.5), medio = eventosDeVoz(voz, 5, 0.5), fin = eventosDeVoz(voz, 8, 0.5, 2);
  ok(todo.length === 2 && todo[0].t === 2 && todo[1].t === 4, 'el tarareo entra en su pulso');
  ok(medio.length === 2 && medio[0].t === 0 && medio[0].voz.f.length === 24, 'si se empieza a mitad de una frase, suena lo que falta');
  ok(fin.length === 1 && fin[0].voz.semis === 2, 'las frases que ya pasaron no suenan, y el tono sigue al transporte');
  const sr = 44100, y = tarareo(Array(24).fill(6900), Array(24).fill(80), 1 / 24, sr), fuerza = q => { let a = 0, b = 0; for (let i = 8000; i < 38000; i++) { a += y[i] * Math.cos(6.2831853 * q * i / sr); b += y[i] * Math.sin(6.2831853 * q * i / sr); } return Math.hypot(a, b); };
  ok(y.length === sr && y.every(Number.isFinite) && Math.max(...y.subarray(0, 20000)) < 1, 'el tarareo dura lo pedido y no satura');
  ok(fuerza(440) > 20 * fuerza(415) && fuerza(440) > 20 * fuerza(466), 'el tarareo suena en la nota escrita');
  // Canto con un timbre inventado: tres granos que son un pulso que se apaga
  const largo = 600, q = new Int16Array(largo * 3); for (let i = 0; i < q.length; i++) q[i] = 20000 * Math.exp(-(i % largo) / 60) * Math.cos((i % largo) * 0.1);
  const timbre = leerTimbre({ sr, largo, datos: Buffer.from(q.buffer).toString('base64') });
  ok(timbre.granos.length === 3 && timbre.granos[0].length === largo, 'el timbre se lee entero');
  for (const s2 of [44100, 48000]) {
    const z = canto(Array(24).fill(6900), Array(24).fill(80), 1 / 24, s2, timbre, { silabas: [0, 12] }), F = h => { let a = 0, b = 0; for (let i = 8000; i < 20000; i++) { a += z[i] * Math.cos(6.2831853 * h * i / s2); b += z[i] * Math.sin(6.2831853 * h * i / s2); } return Math.hypot(a, b); };
    ok(z.every(Number.isFinite) && z.length > s2 && F(440) > 5 * F(415) && F(440) > 5 * F(466), `el canto suena en la nota escrita a ${s2} Hz`);
  }
  // Piano: una nota inventada
  const pi = piano(440, sr, { dur: 1 }), Fp = h => { let a = 0, b = 0; for (let i = 4000; i < 34000; i++) { a += pi[i] * Math.cos(6.2831853 * h * i / sr); b += pi[i] * Math.sin(6.2831853 * h * i / sr); } return Math.hypot(a, b); };
  ok(pi.length === sr && pi.every(Number.isFinite) && Math.max(...pi) < 1 && Math.abs(pi.at(-1)) < 1e-3, 'la nota de piano dura lo pedido, no satura y termina sin chasquido');
  ok(Fp(440) > 10 * Fp(415) && Fp(440) > 10 * Fp(466), 'el piano suena en la nota escrita');
  const enPiano = eventosDeVoz({ ...voz, notas: [{ t: 4, d: 1, m: 60, g: 0.8 }, { t: 6, d: 1, m: 62, g: 0.8 }] }, 5, 0.5, 2);
  ok(enPiano.length === 2 && enPiano[0].t === 0.5 && enPiano[0].midi === 76 && enPiano[1].midi === 64, 'con notas, la melodía va al piano en dos octavas y sigue el transporte');
  const con = eventosDeVoz({ ...voz, timbre, frases: [{ ...voz.frases[0], s: [0, 20, 30] }] }, 5, 0.5)[0].voz;
  ok(con.s.join() === '0,6' && !('s' in todo[0].voz), 'al empezar a mitad de frase, las sílabas se corren con ella');
}

console.log(`\n${bien} de ${bien + mal} comprobaciones pasaron.`);
if (mal) process.exit(1);
