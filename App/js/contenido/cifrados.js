// Cifrados de canciones comerciales: solo los acordes por secciones, sin letra, con el video oficial.
// Para las canciones con derechos que piden los estudiantes (rock en español, baladas, boleros…). Modelo tipo Chordify:
// la progresión de acordes, cuántos compases dura cada uno, el ritmo y el minuto del video oficial donde empieza cada parte.
// La página es la misma guía de las canciones completas (js/ui/cancion-guia.js: transponer, cejilla, simplificar,
// ritmo animado, «Tocar conmigo»), con un aviso de derechos. Dirección: #/cancionero/cifrado/<slug>, así la analítica
// propia (tabla visitas, una fila por ruta) cuenta cada cifrado por separado y se sabe cuáles vale la pena licenciar.
//
// Reglas que no se rompen (las comprueba problemasDeCifrado, que usan validar-contenido.mjs y probar-cifrado.mjs):
// - Nada de letra: ni versos, ni primeras palabras, ni la melodía, ni tablaturas. Los únicos textos libres son
//   ritmo y consejos, y hablan de la guitarra («el cambio de G a Em del coro»), nunca citan la canción.
// - Los acordes los saca el equipo: la skill transcribir-cifrados-gc analiza un audio que el usuario tiene legalmente
//   (compra, CD, su grabación; pruebas/transcribir-cifrado.mjs) y alguien revisa el borrador de oído contra el video
//   oficial. No se copian de ningún sitio de cifrados, y nunca se descarga ni se analiza el audio de
//   YouTube ni de otro streaming (sus términos lo prohíben). Sin `revisado` (la fecha de esa escucha) no se publica.
// - video: el oficial del artista o de su sello, en YouTube o Vimeo.
// - letraEn (opcional): la página de la canción en un sitio con licencia para mostrar letras (Musixmatch). Es solo un enlace.
// - patron y acentos valen para toda la canción; una sección puede llevar los suyos (patron, acentos) si su rasgueo es otro.
//   Un patrón puede ser una lista, uno por compás, que se repite: los arpegios que cambian con cada acorde.
// - adelanto (opcional): casillas que se adelanta el segundo acorde de un compás ('Am+C'), si la canción lo sincopa.
// - corto (opcional, 0.3 a 1): golpes que la mano apaga, como en el bolero; es la parte de la casilla que suena cada acorde.
// - formas (opcional): cómo se pisa un acorde en esta canción ('320033', de la 6.ª a la 1.ª). Es una forma de acorde, no una tablatura.
// - piano (opcional): { izq, der }, un acompañamiento propio hecho con los acordes (js/motor/piano.js). Nunca la melodía. Una
//   sección puede llevar el suyo. maracas (opcional): 'M_mmM_m_M_m_M_m_' (js/motor/maracas.js), igual por sección. pianoNivel (1 si falta): su volumen, para que no tape una guitarra que toca poco.
// Formato completo: ESQUEMA.md, «Cifrados de canciones comerciales».
import { leerAcorde, voicings, formaEscrita, notasDeForma } from '../dsp/voicings.js';
import { leerCifrado, compasesDeHoja } from '../dsp/cifrado.js';
import { manosMal } from '../motor/piano.js';
import { maracasMal } from '../motor/maracas.js';

// Género de cada cifrado (campo `genero`): la portada muestra un botón por cada género que tenga cifrados
export const GENEROS = { 'rock-es': 'Rock en español', balada: 'Balada', bolero: 'Bolero', 'pop-latino': 'Pop latino', vallenato: 'Vallenato', trova: 'Trova y canción de autor' };

// Nombres de parte que se aceptan, con un número opcional: «Verso 2», «Coro», «Pre-coro»
export const PARTES_CIFRADO = ['Intro', 'Verso', 'Pre-coro', 'Coro', 'Puente', 'Solo', 'Interludio', 'Instrumental', 'Final'];

export const CIFRADOS = [
  // Ejemplo del formato, sin canción real: una progresión genérica I–V–vi–IV (libre) y un video del curso.
  // Es borrador, así que solo se ve en localhost (o con localStorage gc-borradores = 1). Sirve de plantilla.
  {
    slug: 'ejemplo-del-formato', borrador: true,
    titulo: 'Ejemplo del formato', artista: 'Guitar Challenge', autores: 'Guitar Challenge (2026)',
    genero: 'balada', idioma: 'es', nivel: 1,
    tono: 'G', capo: 0, compas: 4, bpm: 76, patron: 'D_DU_UDU',
    ritmo: 'Balada tranquila: el patrón clásico, con la bajada del 1 un poco más fuerte.',
    video: 'https://youtu.be/HT38kN7eBAA', transcrito: '2026-12',
    consejos: ['El cambio difícil es de D a Em: deja el dedo 3 cerca de la 2.ª cuerda.', 'En el puente cada acorde dura dos compases: aprovecha para respirar.'],
    secciones: [
      { nombre: 'Intro', inicio: '0:00', compases: ['G', '%', 'D', '%'] },
      { nombre: 'Verso 1', inicio: '0:09', compases: ['G', 'D', 'Em', 'C'], veces: 2 },
      { nombre: 'Coro', inicio: '0:34', compases: ['C', 'G', 'D', 'Em', 'C', 'G', 'D', 'D'] },
      { nombre: 'Verso 2', inicio: '0:59', igual: 'Verso 1' },
      { nombre: 'Coro', inicio: '1:24', igual: 'Coro' },
      { nombre: 'Puente', inicio: '1:49', compases: ['Em', '%', 'C', '%', 'G', '%', 'D', '%'] },
      { nombre: 'Final', inicio: '2:14', compases: ['C', 'G', 'D', 'G'] }
    ]
  },
  // Transcrito del audio comprado por el usuario (Grandes Éxitos, 3:43). Suena en Em: con cejilla en el 7, Am Em Dm E.
  // Todas las vueltas son el mismo ciclo de 8 compases; solo el Final cambia. El usuario confirmó
  // de oído el rasgueo, el Final, los minutos y los nombres de las secciones. Sigue en borrador hasta la revisión del abogado.
  {
    slug: 'lamento-boliviano',
    titulo: 'Lamento boliviano', artista: 'Enanitos Verdes', autores: 'Natalio Faingold y Raúl Federico Gómez',
    genero: 'rock-es', idioma: 'es', nivel: 1,
    tono: 'Am', capo: 7, compas: 4, bpm: 123, patron: 'D_XU_UXU',
    ritmo: 'Balada rock a 123 ppm: bajada en el 1, chasquido en el 2 y en el 4, y las subidas ligeras entre ellos.',
    video: 'https://youtu.be/hReAuaAuJOE', letraEn: 'https://www.musixmatch.com/lyrics/Los-Enanitos-Verdes/Lamento-Boliviano',
    transcrito: '2026-12', revisado: '2026-12-31',
    consejos: [
      'Toda la canción es una vuelta de ocho compases, menos el Final: Am, Em, Dm, y al cierre un compás de Am y uno de E.',
      'Para el chasquido, baja con la púa y apoya a la vez el canto de la mano: suena seco y corta el acorde.',
      'El cambio que más se escapa es el de Am a E al final de la vuelta: es la misma forma de la mano, una cuerda más hacia las graves.',
      'Con la cejilla en el traste 7 todos los acordes son abiertos. Sin cejilla son Em, Bm, Am y B, y dos llevan cejilla con el dedo.',
      'En el Final los acordes duran menos. Si ya tocas el F, ponlo en la segunda mitad del cuarto compás, antes del Dm.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:00', compases: ['Am', '%', 'Em', '%', 'Dm', '%', 'Am', 'E'] },
      { nombre: 'Verso 1', inicio: '0:15', igual: 'Intro', veces: 2 },
      { nombre: 'Pre-coro', inicio: '0:46', igual: 'Intro' },
      { nombre: 'Coro', inicio: '1:02', igual: 'Intro', veces: 2 },
      { nombre: 'Verso 2', inicio: '1:33', igual: 'Intro', veces: 2 },
      { nombre: 'Pre-coro', inicio: '2:04', igual: 'Intro' },
      { nombre: 'Coro', inicio: '2:20', igual: 'Intro', veces: 4 },
      { nombre: 'Final', inicio: '3:22', compases: ['Am+G', 'Em', 'Am+G', 'Em', 'Dm', 'Em', 'Am+G', 'E', 'E', '%'] }
    ]
  },
  // Transcrito del audio comprado por el usuario (Canción Animal, 3:32; el video oficial dura 3:31). Suena en Bm: con
  // cejilla en el 7, Em C G D. Los primeros 96 compases son la misma vuelta de dos; solo el Final cambia. Los nombres de
  // las secciones salen de comparar los bloques entre sí, y el patrón, de los ataques medidos en semicorcheas. Todo confirmado de oído por el usuario.
  {
    slug: 'de-musica-ligera',
    titulo: 'De Música Ligera', artista: 'Soda Stereo', autores: 'Gustavo Cerati y Zeta Bosio',
    genero: 'rock-es', idioma: 'es', nivel: 1,
    tono: 'Em', capo: 7, compas: 4, bpm: 124, patron: 'D___D__UD_D_D___',
    ritmo: 'Rock directo a 124 ppm: dos bajadas en el primer acorde, una subida rápida justo antes del cambio y tres bajadas en el segundo.',
    video: 'https://youtu.be/T_FkEw27XJ0', letraEn: 'https://www.musixmatch.com/lyrics/Soda-Stereo/De-m%C3%BAsica-ligera',
    transcrito: '2026-12', revisado: '2026-12-31',
    consejos: [
      'Hay dos acordes por compás: cambia en el 1 y en el 3. La vuelta Em, C, G, D se repite hasta el Final.',
      'La subida va pegada al 3, casi como un solo gesto con la bajada que sigue: subes con un acorde y bajas con el otro.',
      'Si pisas el Em con los dedos 1 y 2, el 2 se queda quieto al pasar a C.',
      'Sin cejilla son Bm, G, D y A. La grabación lleva distorsión, así que también suenan bien los acordes de quinta.',
      'En algunos remates la grabación empieza el compás de G con un B en el bajo: 5.ª cuerda, segundo traste desde la cejilla.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:00', compases: ['Em+C', 'G+D'], veces: 6 },
      { nombre: 'Interludio 1', inicio: '0:23', igual: 'Intro', veces: 4 },
      { nombre: 'Verso 1', inicio: '0:38', igual: 'Intro', veces: 4 },
      { nombre: 'Coro', inicio: '0:54', igual: 'Intro', veces: 4 },
      { nombre: 'Interludio 2', inicio: '1:09', igual: 'Intro', veces: 4 },
      { nombre: 'Verso 2', inicio: '1:25', igual: 'Intro', veces: 4 },
      { nombre: 'Coro', inicio: '1:40', igual: 'Intro', veces: 4 },
      { nombre: 'Solo', inicio: '1:55', igual: 'Intro', veces: 8 },
      { nombre: 'Coro', inicio: '2:26', igual: 'Intro', veces: 4 },
      { nombre: 'Puente', inicio: '2:42', igual: 'Intro', veces: 2 },
      { nombre: 'Instrumental', inicio: '2:50', igual: 'Intro', veces: 4 },
      { nombre: 'Final', inicio: '3:05', compases: ['Em', '%', '%', 'G+D', 'C+G', 'G', '%', '%'] }
    ]
  },
  // Transcrito del audio comprado por el usuario (÷, 4:23). El video oficial dura 4:42 y la música empieza unos 18 s
  // después: los minutos ya lo suman. Suena en Ab: con cejilla en el 1, G Em C D. Compás de 6/8, un acorde por compás o
  // cada dos. Todo confirmado de oído por el usuario.
  {
    slug: 'perfect',
    titulo: 'Perfect', artista: 'Ed Sheeran', autores: 'Ed Sheeran',
    genero: 'balada', idioma: 'en', nivel: 1,
    tono: 'G', capo: 1, compas: 6, bpm: 63.34, patron: 'DDDDDD', acentos: [0, 3], piano: { izq: 'R_____', der: 'A__A__' },
    ritmo: 'Balada lenta en 6/8: seis bajadas parejas por compás, con el 1 y el 4 un poco más fuertes.',
    video: 'https://youtu.be/2Vv-BfVoq4g', letraEn: 'https://www.musixmatch.com/lyrics/Ed-Sheeran/Perfect',
    transcrito: '2026-12', revisado: '2026-12-31',
    consejos: [
      'Cuenta seis: el pie marca el 1 y el 4, que suenan un poco más fuertes. Las otras cuatro bajadas van suaves.',
      'En la primera vuelta del Verso 1 puedes dar una sola bajada por acorde y dejarla sonar; las seis bajadas entran en la segunda.',
      'En el Verso casi todos los acordes duran dos compases; en el Coro cambian en cada compás, así que prepara el siguiente en la última bajada.',
      'G y Em comparten la 5.ª cuerda en el traste 2, aunque la pisa otro dedo: lleva la mano primero ahí.',
      'En el Interludio hay dos acordes por compás. El bajo baja por escalones de G a C: si ya conoces D/F#, úsalo en el primer D.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:17', compases: ['G', '%'] },
      { nombre: 'Verso 1', inicio: '0:21', compases: ['G', '%', 'Em', '%', 'C', '%', 'D', '%', 'G', '%', 'Em', '%', 'C', '%', 'D', '%', 'G', '%', 'Em', '%', 'C', '%', 'G', 'D', 'G', '%', 'Em', '%', 'C', '%', 'D', '%'] },
      { nombre: 'Coro', inicio: '1:22', veces: 4, piano: { izq: 'O__Q__', der: '123432' }, compases: ['Em', 'C', 'G', 'D'] },
      { nombre: 'Interludio', inicio: '1:52', piano: { izq: 'R__R__', der: 'A__A__' }, compases: ['G+D', 'Em+D', 'C', 'D'] },
      { nombre: 'Verso 2', inicio: '2:00', igual: 'Verso 1', piano: { izq: 'R__Q__', der: 'A_2A_2' } },
      { nombre: 'Coro', inicio: '3:00', igual: 'Coro' },
      { nombre: 'Solo', inicio: '3:31', piano: { izq: 'R__Q__', der: '123432' }, compases: ['G', '%', 'Em', '%', 'C', '%', 'D', '%'] },
      { nombre: 'Coro', inicio: '3:46', igual: 'Coro' },
      { nombre: 'Final', inicio: '4:16', piano: { izq: 'R__R__', der: 'A__A__' }, compases: ['C', '%', 'D', '%', 'G+D', 'Em+D', 'C', 'D', 'G', '%', '%'] }
    ]
  },
  // Transcrito del audio comprado por el usuario (Falta Amor, 4:10 con el final que se apaga). Suena en G sin cejilla. El
  // video oficial empieza con unos 4 s sin música: los minutos ya los suman. El acompañamiento sale de la guitarra de la
  // grabación, separada con Demucs y medida cuerda por cuerda en cada corchea. En la Intro, el Verso y el Final toca el acorde
  // entero solo en el 1 y después puntea la 3.ª cuerda, con la 2.ª más suave, en la y del 2, del 3 y del 4 (la última, al aire
  // mientras cambia de acorde). En el Pre-coro, el Coro, el Puente y el Solo llena las corcheas; en el Interludio deja sonar.
  // El G lleva D en la 2.ª cuerda, y el C la recibe en el segundo golpe. El rasgueo de los dos tutoriales (D_DU_UDU) es un
  // arreglo para una sola guitarra. El tempo lleva un decimal para no adelantarse al video. El usuario lo revisó de oído el 31 de
  // diciembre de 2026.
  {
    slug: 'rayando-el-sol',
    titulo: 'Rayando el sol', artista: 'Maná', autores: 'Fher Olvera y Alex González',
    genero: 'rock-es', idioma: 'es', nivel: 3,
    tono: 'G', capo: 0, compas: 4, bpm: 112.7, patron: 'D__P_P_A', acentos: [0, 3], piano: { izq: 'R_______', der: 'A___A___' }, pianoNivel: 0.72, formas: { G: '320033', C: ['x32010', 'x32030'] },
    ritmo: 'Balada rock a 113 ppm. El Verso va punteado: el acorde en el 1 y las cuerdas 3 y 2 en las y del 2, 3 y 4. Desde el Pre-coro, corcheas rasgueadas.',
    video: 'https://youtu.be/8lbsQyMhMT8', letraEn: 'https://www.musixmatch.com/lyrics/Man%C3%A1/Rayando-el-sol',
    transcrito: '2026-12', revisado: '2026-12-31',
    consejos: [
      'En el Verso rasguea una sola vez, en el 1, y déjalo sonar. Después puntea la 3.ª cuerda con la 2.ª más suave: la y del 2 es la más fuerte.',
      'Pisa el G con la 2.ª cuerda en el traste 3. En el C, pon ahí el dedo 4 para el segundo golpe: esa nota que se queda da el color de la canción.',
      'El Bm lleva cejilla en el traste 2. Si todavía no te suena limpio, toca solo las tres cuerdas delgadas en los trastes 4, 3 y 2.',
      'En el Coro cambias de acorde en cada compás y tocas más fuerte. En la y del 4 levanta los dedos: la 3.ª cuerda al aire te da tiempo para llegar.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:04', compases: ['G', 'D', 'Em', 'C', 'G', 'Bm', 'C', 'D'] },
      { nombre: 'Interludio', inicio: '0:21', patron: 'D__P____', acentos: [0, 3], piano: { izq: 'R_______', der: 'A_______' }, compases: ['Em', '%'] },
      { nombre: 'Verso 1', inicio: '0:26', veces: 2, compases: ['G', 'C', 'D', 'C'] },
      { nombre: 'Pre-coro', inicio: '0:43', veces: 2, patron: 'DUDUDUDA', acentos: [0], piano: { izq: 'R___Q___', der: 'A_A_A_A_' }, compases: ['Bm', 'C', 'D', '%'] },
      { nombre: 'Coro', inicio: '1:00', veces: 2, patron: 'DUDUDUDA', acentos: [0], piano: { izq: 'O___Q___', der: '12343232' }, compases: ['G', 'D', 'Em', 'C', 'G', 'Bm', 'C', 'D'] },
      { nombre: 'Interludio', inicio: '1:34', igual: 'Interludio' },
      { nombre: 'Verso 2', inicio: '1:38', igual: 'Verso 1', piano: { izq: 'R___Q___', der: 'A_2_A_2_' } },
      { nombre: 'Pre-coro', inicio: '1:55', igual: 'Pre-coro' },
      { nombre: 'Coro', inicio: '2:12', igual: 'Coro' },
      { nombre: 'Puente', inicio: '2:46', patron: 'DUDUDUDA', acentos: [0], piano: { izq: 'R___Q___', der: 'A_A_A_A_' }, compases: ['C', '%', 'D', '%', 'Bm', 'C', 'D', '%'] },
      { nombre: 'Solo', inicio: '3:03', veces: 2, patron: 'DUDUDUDA', acentos: [0], piano: { izq: 'R___Q___', der: '12343232' }, compases: ['Em', 'Bm', 'C', 'D'] },
      { nombre: 'Coro', inicio: '3:20', igual: 'Coro' },
      { nombre: 'Final', inicio: '3:54', piano: { izq: 'R_______', der: 'A_______' }, compases: ['G', 'D', 'Em', 'C'] }
    ]
  },
  {
    slug: 'eres',
    titulo: 'Eres', artista: 'Café Tacvba', autores: 'Emmanuel del Real',
    genero: 'balada', idioma: 'es', nivel: 2,
    tono: 'Am', capo: 0, compas: 4, bpm: 75, patron: '5_43_2_5_341_3L_', adelanto: 1, piano: { izq: 'R______R________', der: 'A______A________' }, pianoNivel: 0.8, formas: { E7: '020130' },
    ritmo: 'Balada a 75 ppm con arpegio: una cuerda a la vez y dos acordes por compás. El segundo entra un poquito antes del 3. El Coro va rasgueado.',
    video: 'https://youtu.be/98Akpf1ph2o', letraEn: 'https://www.musixmatch.com/lyrics/Caf%C3%A9-Tacvba/Eres',
    transcrito: '2027-01', revisado: '2027-01-01',
    consejos: [
      'Toca el arpegio con los dedos: el pulgar en las cuerdas 5 y 4, el índice en la 3.ª, el medio en la 2.ª y el anular en la 1.ª.',
      'De E a E7 levanta el dedo 3 de la 4.ª cuerda y pon el meñique en la 2.ª, traste 3: es la primera nota del E7.',
      'Al final del C suelta el bajo: la 5.ª cuerda al aire te da tiempo para llegar al E.',
      'En el compás de Dm levanta el dedo de la 1.ª cuerda: así queda el Dsus2. Nada más se mueve.',
      'El último E del Coro se corta en seco: apoya la mano sobre las cuerdas y espera el compás siguiente.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:02', veces: 4, patron: ['5_43_2_5_341_3L_', '5_43_2_2_341_3A_'], compases: ['Am+C', 'E+E7'] },
      { nombre: 'Verso 1', inicio: '0:27', patron: ['5_43_2_5_341_3L_', '5_43_2_2_341_3A_', '5_43_2_5_341_3L_', '5_43_2_2_341_3A_', '4__3_1_1__34_1__', '5_43_2_2_341_3A_', '5_43_2_5_341_3L_', '5_43_2_2_341_3A_'], compases: ['Am+C', 'E+E7', 'Am+C', 'E+E7', 'Dm+Dsus2', 'E+E7', 'Am+C', 'E+E7'] },
      { nombre: 'Verso 2', inicio: '0:53', igual: 'Verso 1' },
      { nombre: 'Coro', inicio: '1:19', patron: ['D___D__U__D_D___', 'D___D__U__D_D___', 'D___D__U__D_D___', 'D___D__U__D_D___', 'D___D__U__D_D___', 'D___D__U__D_D___', 'D_DUX___________'], piano: { izq: 'R_______R_______', der: 'A_______A_______' }, compases: ['Dm', 'E', 'Am', 'Dsus2', 'G+E7', 'Dsus4', 'E'] },
      { nombre: 'Instrumental', inicio: '1:41', veces: 5, patron: ['5_43_2_5_341_3L_', '5_43_2_2_341_3A_'], compases: ['Am+C', 'E+E7'] },
      { nombre: 'Puente', inicio: '2:13', patron: ['5_43_2__________', '2___2__1____1__2', '2___2__1____1__2', '2___2__1____1__2', '2___2__1____1__2', '2___2__1____1__2', '2___2__1____1__2', '5_43_2_2_341_3A_'], piano: { izq: '________________', der: 'A___A__A____A__A' }, compases: ['Am', 'E7', '%', '%', 'E7', '%', '%', '%'] },
      { nombre: 'Verso 3', inicio: '2:39', igual: 'Verso 1' },
      { nombre: 'Coro', inicio: '3:04', igual: 'Coro' },
      { nombre: 'Final', inicio: '3:27', veces: 8, patron: ['5_43_2_5_3_L_43_', '4_32_1_2_3451_3_'], compases: ['Am+C', 'Fmaj7+E'] },
      { nombre: 'Final 2', inicio: '4:18', patron: ['D_______________', '________________'], piano: { izq: 'R_______________', der: 'A_______________' }, compases: ['Am', '%'] }
    ]
  },
  {
    slug: 'antologia',
    titulo: 'Antología', artista: 'Shakira', autores: 'Shakira y Luis Fernando Ochoa',
    genero: 'balada', idioma: 'es', nivel: 2,
    tono: 'G', capo: 4, compas: 4, bpm: 105, patron: 'D_DU_UDU', acentos: [0, 3], piano: { izq: 'R___Q___', der: 'A___A___' }, pianoNivel: 0.75,
    ritmo: 'Balada a 105 ppm, en la versión del aniversario. Un solo rasgueo para toda la canción: abajo, abajo, arriba, arriba, abajo, arriba.',
    video: 'https://youtu.be/MFRpfoIP2eQ', letraEn: 'https://www.musixmatch.com/lyrics/Shakira/Antolog%C3%ADa',
    transcrito: '2027-01', revisado: '2027-01-01',
    consejos: [
      'Con la cejilla en el 4 todo queda en acordes abiertos. Casi siempre cada acorde dura dos compases; en el Pre-coro, uno.',
      'Marca un poco más el 1 y la y del 2: esos dos golpes llevan la canción.',
      'Antes del D pasa por G/D y Dsus4. Son tres formas casi iguales sobre la 4.ª cuerda al aire: mueve solo los dedos que cambian.',
      'En el segundo Em del Verso levanta el dedo de la 4.ª cuerda a mitad del compás: queda el Em7, que lleva al C.',
      'En los cortes da un solo golpe y déjalo sonar hasta que entre la parte siguiente.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:02', patron: ['D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_______'], acentos: [0, 3], compases: ['G', 'G', 'Em', 'Em', 'C/G', 'C/G', 'G/D+Dsus4', 'D'] },
      { nombre: 'Verso 1', inicio: '0:20', patron: ['D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU____'], acentos: [0, 3], compases: ['G', 'G', 'Em', 'Em+Em7', 'C', 'C', 'G/D+Dsus4', 'D'] },
      { nombre: 'Verso 2', inicio: '0:38', compases: ['G', 'G', 'Em', 'Em+Em7', 'C', 'C', 'G/D+Dsus4', 'D'] },
      { nombre: 'Pre-coro', inicio: '0:56', patron: ['D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_______'], acentos: [0, 3], compases: ['Em', 'C', 'G/B', 'D', 'Em', 'C', 'Am', 'D'] },
      { nombre: 'Coro', inicio: '1:15', veces: 2, piano: { izq: 'O___Q___', der: '12343232' }, compases: ['G', '%', 'Em', '%', 'C', '%', 'D', '%'] },
      { nombre: 'Pre-coro', inicio: '1:51', igual: 'Pre-coro' },
      { nombre: 'Coro 2', inicio: '2:10', veces: 4, piano: { izq: 'O___Q___', der: '12343232' }, compases: ['G', '%', 'Em', '%', 'C', '%', 'D', '%'] },
      { nombre: 'Final', inicio: '3:23', patron: ['D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_DU_UDU', 'D_______', '________'], acentos: [0, 3], compases: ['G', '%', 'Em', '%', 'C', '%', 'D', '%'] }
    ]
  },
  {
    slug: 'besame-mucho',
    titulo: 'Bésame mucho', artista: 'Los Panchos', autores: 'Consuelo Velázquez',
    genero: 'bolero', idioma: 'es', nivel: 3,
    tono: 'Em', capo: 2, compas: 4, bpm: 121, patron: 'BURUQUQU', acentos: [0, 1, 3, 5, 6, 7], corto: 0.6, piano: { izq: 'R___Q_Q_', der: '_A___A__' }, pianoNivel: 0.9, maracas: 'M_mmM_m_M_m_M_m_',
    formas: { 'F#m7b5': '2x2210', 'B7/F#': '2x1202' },
    ritmo: 'Bolero a 121 ppm. El pulgar toca el bajo en el 1, el 3 y el 4; el acorde baja en el 2 y sube entre tiempos. Golpes cortos: la mano los apaga enseguida.',
    video: 'https://youtu.be/3y_gQioG-6U', letraEn: 'https://www.musixmatch.com/lyrics/Los-Panchos/B%C3%A9same-Mucho',
    transcrito: '2027-01', revisado: '2027-01-01',
    consejos: [
      'Empieza solo con el pulgar: 1, 3 y 4. El segundo bajo está en la cuerda de al lado: en Em pasa de la 6.ª a la 5.ª, y en Am, de la 5.ª a la 6.ª.',
      'Para el B7/F# deja puesto el B7 y mueve solo el dedo medio: pasa de la 5.ª a la 6.ª cuerda, en el mismo traste 2.',
      'El F#m7b5 es casi un Am: agrega el bajo en el traste 2 de la 6.ª cuerda y no toques la 5.ª.',
      'En el Puente el bajo cambia cada medio compás. Ve despacio y cuida que el cambio caiga justo en el 3.',
      'En el Final la guitarra se calla dos compases mientras la voz termina. Cuenta por dentro y cierra con dos Em largos.'
    ],
    secciones: [
      { nombre: 'Intro', inicio: '0:00', compases: ['Am', 'Em', 'Am', 'Em', 'Am', 'Em', 'A', 'D7', 'Am', 'Em', 'F#m+B7', 'Em+C', 'Em+C'] },
      { nombre: 'Verso 1', inicio: '0:26', compases: ['Em', 'Em', 'Am', 'Am', 'Am+Em', 'Am+B7', 'Em', 'Em', 'Em', 'E7', 'Am', 'Am+F#m7b5', 'Em', 'B7/F#', 'Em', 'Em'] },
      { nombre: 'Puente', inicio: '0:57', compases: ['Am+B7/F#', 'Em/G+Em', 'B7/F#+B7/D#', 'Em', 'Am+F#m7b5', 'Em/G+Em', 'F#7', 'B7'] },
      { nombre: 'Verso 2', inicio: '1:13', compases: ['Em', 'Em', 'Am', 'Am', 'Am+Em', 'Am+B7', 'Em', 'Em', 'Em', 'E7', 'Am', 'Am+F#m7b5', 'Em', 'B7/F#', 'Em'] },
      { nombre: 'Interludio', inicio: '1:43', igual: 'Intro' },
      { nombre: 'Puente', inicio: '2:08', igual: 'Puente' },
      { nombre: 'Verso 3', inicio: '2:24', compases: ['Em', 'Em', 'Am', 'Am', 'Am+Em', 'Am+B7', 'Em', 'Em', 'Em', 'Em', 'Am', 'Am+F#m7b5', 'Em'] },
      { nombre: 'Final', inicio: '2:50', patron: ['BURUQUQU', '________', '________', 'B___R___', 'D_______'], acentos: [1, 3, 5, 7], piano: { izq: 'R_______', der: '__A_____' }, maracas: ['M_mmM_m_m_______', ...Array(4).fill('________________')], compases: ['B7/F#+B7', '%', '%', 'Em', 'Em'] }
    ]
  }
];

export const cifradoComercial = slug => CIFRADOS.find(c => c.slug === slug) ?? null;

// «1:05» → 65 segundos; null si no hay dato o no se entiende
export function segundos(inicio) {
  const m = /^(\d{1,2}):([0-5]\d)$/.exec(String(inicio ?? ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

// Secciones con `igual` resuelto: [{ nombre, inicio, compases, veces, patron, acentos, piano, maracas }]. El patrón propio de una sección no
// hereda los acentos de la canción: son casillas de otro patrón.
export function seccionesDe(c) {
  const vistas = new Map();
  return (c.secciones || []).map(s => {
    const base = s.igual ? vistas.get(s.igual) : null;
    const r = { nombre: s.nombre, inicio: s.inicio ?? null, compases: [...(base?.compases || s.compases || [])], veces: s.veces ?? base?.veces ?? 1,
      patron: s.patron ?? base?.patron ?? c.patron, acentos: s.acentos ?? (s.patron ? [] : base?.acentos ?? c.acentos ?? []), piano: s.piano ?? base?.piano ?? c.piano ?? null, maracas: s.maracas ?? base?.maracas ?? c.maracas ?? null };
    if (!s.igual && !vistas.has(s.nombre)) vistas.set(s.nombre, r);
    return r;
  });
}

// El cifrado como texto para js/dsp/cifrado.js: una parte por sección y líneas de solo acordes con barras,
// cuatro compases por línea. «G+D» (medio compás cada uno) queda «G D» en su casilla; «%» repite el compás anterior.
// Con `veces`, la progresión va en una sola línea con «(x2)» al final, y «Tocar conmigo» la repite.
export function textoDeCifrado(c) {
  const celda = tok => (tok === '%' ? '%' : tok.split('+').join(' '));
  return seccionesDe(c).map(s => {
    const lineas = [];
    if (s.veces > 1) lineas.push(`| ${s.compases.map(celda).join(' | ')} | (x${s.veces})`);
    else for (let i = 0; i < s.compases.length; i += 4) lineas.push(`| ${s.compases.slice(i, i + 4).map(celda).join(' | ')} |`);
    return `[${s.nombre}]\n${lineas.join('\n')}`;
  }).join('\n\n');
}

// Compases que suena la canción entera, con las repeticiones
export const totalCompases = c => seccionesDe(c).reduce((n, s) => n + s.compases.length * s.veces, 0);

// Acordes distintos, en orden de aparición
export const acordesDe = c => [...new Set(seccionesDe(c).flatMap(s => s.compases.flatMap(t => (t === '%' ? [] : t.split('+')))))];

// ---------- Reglas (una sola definición: las usan las dos pruebas) ----------
const ABIERTOS = new Set(['C', 'D', 'E', 'G', 'A', 'Am', 'Em', 'Dm']);   // los ocho acordes abiertos del nivel 1
const NOMBRE_RE = new RegExp(`^(${PARTES_CIFRADO.join('|')})( [1-9])?$`);
const CITA = /[«»“”"„]/;
const LARGO = { 3: 6, 4: 8, 6: 6 };
const GOLPE = /^[DUAPXBRLQ1-6]$/, PATRON = /^[DUAPXBRLQ1-6_]+$/;
// Acentos: casillas del patrón donde hay un golpe, en orden y sin repetir
const acentosMal = (acentos, patron) => !Array.isArray(acentos) || acentos.some((k, i) => !Number.isInteger(k) || ![].concat(patron).some(p => GOLPE.test(p?.[k] || '')) || (i > 0 && k <= acentos[i - 1]));

// Lista de problemas de un cifrado (vacía si está bien). otrosSlugs: los slugs ya vistos.
export function problemasDeCifrado(c, otrosSlugs = new Set()) {
  const p = [];
  const no = (cond, texto) => { if (cond) p.push(texto); };
  no(otrosSlugs.has(c.slug), 'dirección repetida');
  no(!/^[a-z0-9-]+$/.test(c.slug || ''), 'dirección con caracteres raros');
  for (const k of ['titulo', 'artista', 'autores']) no(!c[k] || typeof c[k] !== 'string', `sin ${k}`);
  no(!GENEROS[c.genero], `género que no está en GENEROS: ${c.genero}`);
  no(!['es', 'en', 'pt', 'fr'].includes(c.idioma), `idioma raro: ${c.idioma}`);
  no(![1, 2, 3, 4].includes(c.nivel), 'sin nivel');
  no(!c.tono || !leerAcorde(c.tono), 'sin tono');
  no(!Number.isInteger(c.capo) || c.capo < 0 || c.capo > 9, 'cejilla fuera de 0 a 9');
  no(!LARGO[c.compas], `compás raro: ${c.compas}`);
  no(!(c.bpm >= 40 && c.bpm <= 200), `tempo fuera de 40 a 200 ppm: ${c.bpm}`);
  no(!c.patron || (c.patron.length !== LARGO[c.compas] && !(c.compas === 4 && c.patron.length === 16)) || !PATRON.test(c.patron), `patrón que no cabe en el compás: ${c.patron}`);
  no(c.adelanto != null && !(Number.isInteger(c.adelanto) && c.adelanto > 0 && c.adelanto < c.patron?.length / 4), 'adelanto: de una casilla a menos de un cuarto del compás');
  no(c.acentos != null && acentosMal(c.acentos, c.patron), 'acentos: las casillas del patrón que suenan más fuerte, en orden ([0, 3])');
  no(c.corto != null && !(c.corto >= 0.3 && c.corto <= 1), 'corto: de 0.3 a 1');
  no(c.pianoNivel != null && !(c.piano && c.pianoNivel >= 0.3 && c.pianoNivel <= 1.5), 'pianoNivel: de 0.3 a 1.5, y solo con piano');
  no(c.piano != null && manosMal(c.piano, c.patron?.length), `piano: { izq, der } con una letra por casilla (ver js/motor/piano.js)`);
  const casillas = [LARGO[c.compas], 2 * LARGO[c.compas]];
  no(c.maracas != null && maracasMal(c.maracas, casillas), `maracas: M, m o _ por casilla, en ${casillas.join(' o ')} casillas (ver js/motor/maracas.js)`);
  no(!/^(https:\/\/(www\.)?(youtube\.com|youtu\.be|vimeo\.com)\/)/.test(c.video || ''), 'sin video oficial de YouTube o Vimeo');
  no(c.letraEn != null && !/^https:\/\/www\.musixmatch\.com\/lyrics\/[^/\s]+\/[^/\s]+$/.test(c.letraEn), 'letraEn es la página de la canción en Musixmatch, que tiene licencia para mostrar letras');
  no(!/^\d{4}-\d{2}$/.test(c.transcrito || ''), 'sin mes de transcripción (transcrito: «2026-12»)');
  no(c.revisado != null && !/^\d{4}-\d{2}-\d{2}$/.test(c.revisado), 'revisado es la fecha de la escucha: «2026-12-20»');
  no(!c.borrador && !c.revisado, 'publicado sin revisión de oído: pon revisado con la fecha o déjalo en borrador');
  // Lo único que se escribe a mano: el ritmo y los consejos. Hablan de la guitarra, no citan la canción.
  const libres = [c.ritmo || '', ...(c.consejos || [])];
  no(!(c.consejos?.length >= 2 && c.consejos.length <= 5), 'de dos a cinco consejos');
  no(libres.some(t => CITA.test(t)), 'comillas en el ritmo o los consejos: no se cita la canción');
  no(libres.some(t => t.length > 160), 'un consejo o el ritmo pasa de 160 caracteres');
  // Campos de letra o melodía: no existen en este tipo
  for (const k of ['cifrado', 'letra', 'texto', 'notas', 'tab', 'melodia']) no(k in c, `campo «${k}»: los cifrados comerciales no llevan letra ni melodía`);
  // Secciones
  const ss = c.secciones || [];
  no(ss.length < 3, 'menos de tres secciones');
  const nombres = new Set();
  let antes = -1;
  ss.forEach((s, i) => {
    const q = `sección ${i + 1} (${s.nombre})`;
    no(!NOMBRE_RE.test(s.nombre || ''), `${q}: nombre que no es una parte (${PARTES_CIFRADO.join(', ')}, con número opcional)`);
    for (const k of Object.keys(s)) no(!['nombre', 'inicio', 'compases', 'igual', 'veces', 'patron', 'acentos', 'piano', 'maracas'].includes(k), `${q}: campo «${k}» no permitido`);
    if (s.igual) { no(!nombres.has(s.igual), `${q}: igual a «${s.igual}», que no está antes`); no('compases' in s, `${q}: lleva igual y compases`); }
    else {
      no(!Array.isArray(s.compases) || !s.compases.length, `${q}: sin compases`);
      (s.compases || []).forEach((t, k) => {
        if (t === '%') { no(k === 0, `${q}: «%» en el primer compás`); return; }
        const partes = String(t).split('+');
        no(partes.length > 2, `${q}: más de dos acordes en un compás (${t})`);
        for (const a of partes) {
          const x = leerAcorde(a);
          no(!x || !voicings(x, 1).length, `${q}: acorde sin forma (${a})`);
        }
      });
      nombres.add(s.nombre);
    }
    no(s.piano != null && manosMal(s.piano, c.patron?.length), `${q}: piano { izq, der } con una letra por casilla`);
    no(s.maracas != null && maracasMal(s.maracas, casillas), `${q}: maracas con M, m o _ por casilla`);
    no(s.patron != null && (![].concat(s.patron).length || [].concat(s.patron).some(x => x.length !== c.patron?.length || !PATRON.test(x))), `${q}: el patrón propio tiene el mismo largo que el de la canción: ${s.patron}`);
    if (s.veces != null) no(!Number.isInteger(s.veces) || s.veces < 2 || s.veces > 8, `${q}: veces de 2 a 8`);
    if (s.inicio != null) {
      const t = segundos(s.inicio);
      no(t == null, `${q}: inicio «${s.inicio}» no es m:ss`);
      no(t != null && t <= antes, `${q}: el inicio no va después del de la sección anterior`);
      if (t != null) antes = t;
    }
  });
  const rs = seccionesDe(c);
  rs.forEach((s, i) => no(acentosMal(s.acentos, s.patron), `sección ${i + 1} (${s.nombre}): acentos en casillas sin golpe`));
  no(rs.some(s => s.veces > 1 && s.compases.length > 8), 'una sección con veces tiene más de 8 compases: escríbela entera');
  no(totalCompases(c) < 8, 'menos de 8 compases');
  const acordes = acordesDe(c);
  no(c.nivel === 1 && acordes.some(a => !ABIERTOS.has(a)), `nivel 1 con acordes que no son los ocho abiertos: ${acordes.filter(a => !ABIERTOS.has(a)).join(' ')}`);
  const finales = (seccionesDe(c).at(-1)?.compases || []).flatMap(x => String(x).split('+')).filter(x => x !== '%');   // un bolero puede empezar en el iv y cerrar en el tono
  no(acordes[0] && c.tono && ![acordes[0], finales.at(-1)].some(a => a && leerAcorde(a)?.raiz === leerAcorde(c.tono)?.raiz), `ni el primer acorde (${acordes[0]}) ni el último (${finales.at(-1)}) son el tono (${c.tono})`);
  for (const [a, fs] of Object.entries(c.formas || {})) {
    const lista = [].concat(fs), x = leerAcorde(a);
    no(!acordes.includes(a), `formas: ${a} no suena en la canción`);
    no(!lista.length || lista.length > 3 || lista.some(f => !formaEscrita(f)), `formas de ${a}: de una a tres, como '320033', que quepan en la mano`);
    no(x && formaEscrita(lista[0]) && notasDeForma(formaEscrita(lista[0])).some(n => !x.clases.includes(n.midi % 12)), `formas: ${lista[0]} tiene notas que no son de ${a}`);
  }
  // El texto que se genera se lee igual: una parte por sección, sin letra, y los compases que suenan
  if (!p.length) {
    const hoja = leerCifrado(textoDeCifrado(c));
    no(hoja.partes.length !== ss.length, `el cifrado generado tiene ${hoja.partes.length} partes y hay ${ss.length} secciones`);
    no(hoja.partes.some(pt => pt.bloques.some(b => b.tipo === 'letra' || b.tipo === 'tab' || b.tipo === 'texto')), 'el cifrado generado tiene letra, texto o tablatura');
    const n = compasesDeHoja(hoja).length;
    no(n !== totalCompases(c), `«Tocar conmigo» tocaría ${n} compases y la canción tiene ${totalCompases(c)}`);
  }
  return p;
}
