// Nivel 2 · Cuerda de Plata · «Acompaña»
// Contenido como datos (ver ESQUEMA.md). Repertorio: tradicional de dominio público o ejercicios originales.

// Arpegios: cada nota dura una corchea (medio pulso).
const corcheas = txt => txt.trim().split(/\s+/).map(n => `${n}/0.5`).join(' ');

// p-i-m-a: pulgar en el bajo, índice en la 3.ª, medio en la 2.ª, anular en la 1.ª
const PIMA = {
  Am: '5-0 3-2 2-1 1-0',
  C: '5-3 3-0 2-1 1-0',
  G: '6-3 3-0 2-0 1-3',
  Em: '6-0 3-0 2-0 1-0'
};
// p-i-m-a-m-i: un compás de 3/4 en corcheas
const PIMAMI = {
  Am: '5-0 3-2 2-1 1-0 2-1 3-2',
  Dm: '4-0 3-2 2-3 1-1 2-3 3-2',
  E: '6-0 3-1 2-0 1-0 2-0 3-1',
  C: '5-3 3-0 2-1 1-0 2-1 3-0'
};
// Pulgar alternado: bajo en cada tiempo (raíz y bajo alterno), índice y medio en los «y»
const ALTERNADO = {
  C: '5-3 3-0 4-2 2-1 5-3 3-0 4-2 2-1',
  G: '6-3 3-0 4-0 2-0 6-3 3-0 4-0 2-0',
  Am: '5-0 3-2 4-2 2-1 5-0 3-2 4-2 2-1',
  Em: '6-0 3-0 4-2 2-0 6-0 3-0 4-2 2-0'
};
const compasesDe = (tabla, lista) => corcheas(lista.map(k => tabla[k]).join(' '));

// Pentatónica menor de La, quinta posición (trastes 5 a 8)
const PENTA_SUBE = '6-5 6-8 5-5 5-7 4-5 4-7 3-5 3-7 2-5 2-8 1-5 1-8';
const PENTA_BAJA = '1-5 2-8 2-5 3-7 3-5 4-7 4-5 5-7 5-5 6-8 6-5';

export const NIVEL = {
  n: 2,
  insignia: 'Cuerda de Plata',
  lema: 'Acompaña',
  descripcion: 'Quien termina el nivel acompaña canciones completas: rasguea con subidas y acentos, cambia de acorde a tiempo, toca séptimas y acordes de color, arpegia con los dedos y lleva el ritmo de un vals, una balada, una cumbia, un bolero o un blues.',
  semanas: 8,
  bloques: [
    { id: 'subidas', titulo: 'Rasgueo con subidas' },
    { id: 'color', titulo: 'Acordes de séptima y color' },
    { id: 'progresiones', titulo: 'Progresiones' },
    { id: 'estilos', titulo: 'Compases y estilos' },
    { id: 'arpegio', titulo: 'Arpegio y fingerpicking' },
    { id: 'cifrado', titulo: 'Capo y cifrado' },
    { id: 'power', titulo: 'Power chords y palm mute' },
    { id: 'punteo', titulo: 'Primeros punteos' },
    { id: 'canciones', titulo: 'Canciones' }
  ],
  lecciones: [
    // ───────────────────────── Rasgueo con subidas ─────────────────────────
    {
      id: '2.01',
      bloque: 'subidas',
      titulo: 'Abajo, abajo-arriba',
      objetivo: 'Rasgueas abajo, abajo-arriba a 70 ppm con la mano en péndulo, sin detenerla.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'La mano es un péndulo' },
        { t: 'p', x: 'En el nivel 1 tocaste solo hacia abajo. Ahora sumas la **subida**. La regla es una sola: la mano **baja en cada número** (1, 2, 3, 4) y **sube en cada «y»**. Nunca se detiene, toque o no toque.' },
        { t: 'p', x: 'Por qué importa: si la mano se mueve siempre igual, el tiempo sale solo. Lo único que cambia de un patrón a otro es cuándo tocas las cuerdas y cuándo pasas por el aire.' },
        { t: 'fig', fig: { ritmo: 'DUDUDUDU', compas: 4 }, pie: 'El movimiento completo: abajo en el número, arriba en la «y». Ocho corcheas por compás.' },
        { t: 'pasos', x: [
          'Pon el metrónomo a 60 ppm (pulsos por minuto) y cuenta en voz alta: «1 y 2 y 3 y 4 y».',
          'Mueve la mano sin tocar: abajo en los números, arriba en las «y».',
          'Toca solo los cuatro golpes abajo. En las «y» la mano sube por el aire.',
          'Ahora suma una subida en la «y» del 2 y otra en la «y» del 4.',
          'Ese es el patrón: abajo, abajo-arriba, abajo, abajo-arriba.'
        ] },
        { t: 'fig', fig: { ritmo: 'D_DUD_DU', compas: 4 }, pie: 'Abajo (1), abajo-arriba (2 y), abajo (3), abajo-arriba (4 y)' },
        { t: 'oir', etiqueta: 'Así suena en Sol a 70 ppm', suena: { ritmo: 'D_DUD_DU', acorde: 'G', bpm: 70, compases: 2 } },
        { t: 'tip', x: 'La subida es más suave y toca solo tres o cuatro cuerdas agudas. Sostén la púa floja: que la punta asome poco y se deje llevar.' }
      ],
      muestra: { texto: 'Mira la mano: no para nunca. Fíjate en que, después del 1 y del 3, sube por el aire sin tocar.' },
      practica: { texto: 'Toca el patrón sobre Sol a 60 ppm. Sube el tempo cuando los golpes caigan con el clic.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Rasguea abajo, abajo-arriba durante 4 compases a 70 ppm, sobre el acorde que quieras.',
        criterio: 'El 80 % de los golpes en su lugar (±0,1 s) y silencio en las dos «y» donde la mano pasa al aire.',
        bpm: 70, compas: 4, patron: 'D_DUD_DU', compases: 4, tolerancia: 0.1, umbral: 0.8
      },
      errores: [
        'La mano se detiene después del golpe del 1: deja que suba por el aire aunque no toque. El péndulo no para.',
        'La subida golpea las seis cuerdas y suena más fuerte que la bajada: apunta solo a las tres o cuatro cuerdas agudas.',
        'Aceleras en las subidas: cuenta «1 y 2 y» en voz alta y mira que cada «y» caiga justo entre dos clics.'
      ],
      video: { titulo: 'Rasgueo abajo y arriba: la mano péndulo', minutos: 4, puntos: ['La regla: abajo en el número, arriba en la «y».', 'La mano en el aire sin tocar.', 'Sumar las subidas del 2 y del 4.', 'Subida suave en cuerdas agudas.'], url: 'https://youtu.be/Od1z4pbk2t0' }
    },
    {
      id: '2.02',
      bloque: 'subidas',
      titulo: 'El comodín',
      objetivo: 'Tocas el patrón abajo, abajo-arriba, arriba-abajo-arriba a 76 ppm.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'El patrón que sirve para casi todo' },
        { t: 'p', x: 'Se llama **comodín** porque acompaña pop, rock, baladas y música de fogata. Suena así: abajo, abajo-arriba, **arriba**-abajo-arriba. El secreto está en el 3: la mano baja por el aire y no toca.' },
        { t: 'fig', fig: { ritmo: 'D_DU_UDU', compas: 4 }, pie: '1 · 2 y · (3) y · 4 y. El hueco del 3 es lo que le da el balanceo.' },
        { t: 'pasos', x: [
          'Toca la mano péndulo completa: abajo-arriba ocho veces por compás.',
          'Quita el golpe de la «y» del 1: la mano sube por el aire.',
          'Quita el golpe del 3: la mano baja por el aire.',
          'Cuenta «1, 2 y, y 4 y» mientras tocas. La subida de la «y» del 3 es la que más cuesta: no la adelantes.',
          'Repite cuatro compases seguidos sin parar la mano.'
        ] },
        { t: 'oir', etiqueta: 'El comodín en Do a 76 ppm', suena: { ritmo: 'D_DU_UDU', acorde: 'C', bpm: 76, compases: 2 } },
        { t: 'tabla', cab: ['Tiempo', '1', 'y', '2', 'y', '3', 'y', '4', 'y'], filas: [['Mano', '↓', '↑', '↓', '↑', '↓', '↑', '↓', '↑'], ['Toca', 'sí', '—', 'sí', 'sí', '—', 'sí', 'sí', 'sí']] },
        { t: 'tip', x: 'Si te enredas, di el patrón en sílabas: «PAM, pa-ca, ca-pa-ca». Cuando lo puedas decir con el metrónomo, lo puedes tocar.' }
      ],
      muestra: { texto: 'Mira el 3: la mano baja sin tocar y vuelve a subir tocando. Ese hueco es el patrón.' },
      practica: { texto: 'Toca el comodín sobre Do o Sol. Empieza a 60 ppm.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Toca el comodín durante 4 compases a 76 ppm.',
        criterio: 'Golpes en sus seis lugares y silencio en los dos de aire, con el 80 % a tiempo (±0,1 s).',
        bpm: 76, compas: 4, patron: 'D_DU_UDU', compases: 4, tolerancia: 0.1, umbral: 0.8
      },
      errores: [
        'Tocas el 3 por costumbre: exagera el movimiento por el aire, alejando la púa un centímetro de las cuerdas.',
        'Paras la mano en el hueco y luego corres: la mano sigue bajando en el 3, solo que sin tocar.',
        'La subida de la «y» del 3 llega antes: cuenta en voz alta «y» justo a mitad de camino entre el 3 y el 4.'
      ],
      video: { titulo: 'El rasgueo comodín, paso a paso', minutos: 5, puntos: ['De ocho golpes a seis.', 'El hueco del 3.', 'Contar con sílabas.', 'El comodín sobre una canción.'], url: 'https://youtu.be/Jh6ZmSrWOGY' }
    },
    {
      id: '2.03',
      bloque: 'subidas',
      titulo: 'El galope',
      objetivo: 'Tocas el patrón abajo-arriba-abajo con un silencio corto en cada mitad del compás.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Tres golpes y un respiro' },
        { t: 'p', x: 'El **galope** agrupa los golpes de a tres: abajo-arriba-abajo, aire; abajo-arriba-abajo, aire. Da empuje al pop y al rock. Sirve para coros y para partes que deben sonar con energía.' },
        { t: 'fig', fig: { ritmo: 'DUD_DUD_', compas: 4 }, pie: '1 y 2 · (y) · 3 y 4 · (y). El aire está en la «y» del 2 y en la «y» del 4.' },
        { t: 'pasos', x: [
          'Empieza con la mano péndulo y cuenta «1 y 2 y 3 y 4 y».',
          'Toca 1, «y», 2. En la «y» del 2 la mano sube por el aire.',
          'Repite igual en la segunda mitad: 3, «y», 4, y sube por el aire.',
          'Piensa en «ta-ca-TA, ta-ca-TA»: el tercer golpe de cada grupo es el que manda.'
        ] },
        { t: 'oir', etiqueta: 'El galope en Mi menor a 80 ppm', suena: { ritmo: 'DUD_DUD_', acorde: 'Em', bpm: 80, compases: 2 } },
        { t: 'tip', x: 'El silencio corto deja respirar el rasgueo. Si no lo respetas, el galope se vuelve corcheas seguidas y pierde el empuje.' }
      ],
      muestra: { texto: 'Escucha cómo los golpes se agrupan de a tres y cómo la mano sube vacía en la «y» del 2 y del 4.' },
      practica: { texto: 'Toca el galope sobre Mi menor o La menor a 66 ppm.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Toca el galope durante 4 compases a 80 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y silencio en la «y» del 2 y en la «y» del 4.',
        bpm: 80, compas: 4, patron: 'DUD_DUD_', compases: 4, tolerancia: 0.1, umbral: 0.8
      },
      errores: [
        'Rellenas el silencio con una subida: aleja la púa de las cuerdas en la «y» del 2 y del 4.',
        'Los tres golpes salen apurados: el «ta-ca» tiene que durar lo mismo que dos corcheas, no menos.'
      ],
      video: { titulo: 'El galope: el rasgueo con empuje', minutos: 3, puntos: ['Golpes agrupados de a tres.', 'El silencio en la «y» del 2 y del 4.', 'Dónde usarlo en una canción.'], url: 'https://youtu.be/_eOJNRb1GAo' }
    },
    {
      id: '2.04',
      bloque: 'subidas',
      titulo: 'Acentos y golpe apagado',
      objetivo: 'Marcas el 2 y el 4 con un golpe apagado dentro del comodín.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Qué es un acento' },
        { t: 'p', x: 'Un **acento** es un golpe que suena más fuerte que los demás. En el pop, el rock y la balada los acentos van en el **2** y en el **4**, como la caja de la batería. La **dinámica** es el volumen de una parte entera: verso más suave, coro más fuerte.' },
        { t: 'h', x: 'El golpe apagado' },
        { t: 'p', x: 'El golpe apagado (lo escribimos **X**) es un chasquido seco, sin notas. Se hace así: justo antes del golpe, los dedos de la mano izquierda **aflojan** la presión sin soltar las cuerdas. La púa golpea y suena «tchk».' },
        { t: 'pasos', x: [
          'Arma Sol y rasguea abajo. Escucha cómo suena.',
          'Afloja los dedos hasta que solo toquen las cuerdas y deja que la parte plana del índice se apoye sobre las cuerdas al aire. Rasguea: debe sonar un chasquido sin notas.',
          'Alterna: golpe normal en el 1, chasquido en el 2, normal en el 3, chasquido en el 4.',
          'Ahora llévalo al comodín: los chasquidos van en el 2 y en el 4.',
          'Vuelve a presionar enseguida para que la subida que sigue suene con notas.'
        ] },
        { t: 'fig', fig: { ritmo: 'D_XU_UXU', compas: 4 }, pie: 'El comodín con chasquido (X) en el 2 y en el 4' },
        { t: 'oir', etiqueta: 'Comodín con chasquido en Sol a 80 ppm', suena: { ritmo: 'D_XU_UXU', acorde: 'G', bpm: 80, compases: 2 } },
        { t: 'tip', x: 'Con Mi menor y otros acordes con cuerdas al aire, apaga con el canto de la mano derecha: después del golpe, apoya la palma sobre las cuerdas.' },
        { t: 'lista', x: ['Verso: rasgueo suave, sin chasquido o con chasquido leve.', 'Coro: rasgueo más fuerte y chasquido marcado.', 'Final: un golpe abajo fuerte y lo dejas sonar.'] }
      ],
      muestra: { texto: 'Oye la diferencia entre el comodín liso y el comodín con chasquido. Mira cómo la mano izquierda afloja solo un instante.' },
      practica: { texto: 'Practica primero el chasquido en el 2 y en el 4 con golpes abajo. Luego pasa al comodín a 66 ppm.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Toca el comodín con chasquido en el 2 y en el 4 durante 4 compases a 80 ppm.',
        criterio: 'El 80 % de los golpes y chasquidos en su lugar (±0,1 s) y silencio en la «y» del 1 y en el 3, donde la mano pasa al aire.',
        bpm: 80, compas: 4, patron: 'D_XU_UXU', compases: 4, tolerancia: 0.1, umbral: 0.8
      },
      errores: [
        'El chasquido suena con notas: afloja más los dedos, sin despegarlos de las cuerdas.',
        'Sueltas el acorde y la subida siguiente suena apagada: vuelve a presionar justo después del chasquido.',
        'Golpeas el chasquido tan fuerte que te atrasas: el acento sale del peso de la mano, no de la fuerza del brazo.'
      ],
      video: { titulo: 'Golpe apagado y acentos: el 2 y el 4', minutos: 5, puntos: ['Qué es un acento y qué es la dinámica.', 'El chasquido con la mano izquierda.', 'El chasquido con la palma derecha.', 'El comodín con chasquido.', 'Verso suave, coro fuerte.'], url: 'https://youtu.be/hgcINVcc3VI' }
    },
    {
      id: '2.05',
      bloque: 'subidas',
      titulo: 'Cambia de acorde a tiempo',
      objetivo: 'Cambias de acorde sin perder el pulso, preparando el cambio en la última subida.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'El cambio empieza antes del compás' },
        { t: 'p', x: 'El error típico es parar la mano derecha mientras la izquierda busca el acorde. La solución: la mano derecha **nunca para** y la izquierda **suelta el acorde en la última subida** del compás. Esa subida suena con cuerdas al aire y nadie lo nota.' },
        { t: 'pasos', x: [
          'Toca abajo, abajo-arriba, abajo, abajo-arriba sobre La menor.',
          'En la última subida (la «y» del 4), levanta los dedos y llévalos hacia Do.',
          'Cae en Do justo en el 1 del compás siguiente.',
          'Haz lo mismo de vuelta y luego con Sol–Re y Mi menor–Sol.'
        ] },
        { t: 'tabla', cab: ['Cambio', 'Dedo guía', 'Qué hace'], filas: [
          ['La menor → Do', 'Índice y medio', 'Se quedan en su sitio; solo el anular pasa del traste 2 de la 3.ª al traste 3 de la 5.ª cuerda'],
          ['Sol → Re', 'Anular', 'Se desliza del traste 3 de la 1.ª al traste 3 de la 2.ª'],
          ['Mi menor → Sol', 'Medio', 'Pasa del traste 2 de la 5.ª al traste 3 de la 6.ª; el índice cae en el traste 2 de la 5.ª']
        ] },
        { t: 'fig', fig: { acordes: ['Am', 'C', 'G', 'D', 'Em'] }, pie: 'Las tres parejas del ejercicio' },
        { t: 'oir', etiqueta: 'Cambios cada compás a 70 ppm', suena: { progresion: ['Am', 'C', 'G', 'D'], bpm: 70, patron: 'D_DUD_DU' } },
        { t: 'tip', x: 'Mira el acorde que viene, no el que tienes. Los ojos llegan primero y los dedos los siguen.' }
      ],
      muestra: { texto: 'Mira la mano izquierda en la última subida: ya va de camino al acorde siguiente.' },
      practica: { texto: 'Toca las tres parejas a 60 ppm, un compás por acorde. Si una pareja te cuesta, ensáyala antes por separado, dos compases de cada acorde.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca cada pareja dos veces, un compás por acorde, con abajo, abajo-arriba a 70 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 9 de 12 compases.',
        titulo: 'Tres parejas de cambio', fuente: 'Original Guitar Challenge',
        bpm: 70, compas: 4, patron: 'D_DUD_DU',
        compases: ['Am', 'C', 'Am', 'C', 'G', 'D', 'G', 'D', 'Em', 'G', 'Em', 'G'],
        secciones: [{ nombre: 'La menor y Do', desde: 0 }, { nombre: 'Sol y Re', desde: 4 }, { nombre: 'Mi menor y Sol', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Paras la mano derecha mientras cambias: sigue rasgueando aunque la última subida suene al aire.',
        'Levantas todos los dedos aunque no haga falta: deja quietos los que no cambian y mueve el dedo guía sin alejarlo de las cuerdas.',
        'Llegas tarde al 1: empieza a mover la mano izquierda en la «y» del 4, no en el 1.'
      ],
      video: { titulo: 'Cambiar de acorde sin perder el tiempo', minutos: 5, puntos: ['La mano derecha nunca para.', 'Soltar en la última subida.', 'Dedos guía en tres parejas.', 'Mirar el acorde que viene.'], url: 'https://youtu.be/b3NWb-w-0mk' }
    },

    // ───────────────────────── Acordes de séptima y color ─────────────────────────
    {
      id: '2.06',
      bloque: 'color',
      titulo: 'Mi, La y Re séptima',
      objetivo: 'Tocas E7, A7 y D7 con todas sus cuerdas limpias.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Qué es un acorde de séptima' },
        { t: 'p', x: 'Un acorde mayor tiene tres notas. El **acorde de séptima** (como E7) le suma una cuarta nota, la **séptima menor**. Esa nota crea tensión: el acorde suena inquieto y pide ir a otro. Por eso el V7 de una tonalidad lleva a casa: E7 lleva a La, A7 lleva a Re, D7 lleva a Sol.' },
        { t: 'tabla', cab: ['Acorde', 'Viene de', 'Qué cambia'], filas: [
          ['E7', 'E', 'Levantas el dedo de la 4.ª cuerda: suena Re al aire, la séptima'],
          ['A7', 'A', 'Levantas el dedo de la 3.ª cuerda: suena Sol al aire, la séptima'],
          ['D7', 'Forma nueva', 'Un triángulo invertido: índice en la 2.ª, medio en la 3.ª, anular en la 1.ª']
        ] },
        { t: 'fig', fig: { acordes: ['E7', 'A7', 'D7'] } },
        { t: 'pasos', x: [
          'Arma E y levanta el anular. Toca cuerda por cuerda: las seis suenan.',
          'Arma A7: medio en el traste 2 de la 4.ª y anular en el traste 2 de la 2.ª; la 3.ª suena al aire. La 6.ª no se toca.',
          'Arma D7: medio en el traste 2 de la 3.ª, índice en el traste 1 de la 2.ª, anular en el traste 2 de la 1.ª. Solo cuatro cuerdas.',
          'Toca cada acorde cuerda por cuerda y corrige la que no suene.'
        ] },
        { t: 'oir', etiqueta: 'E7 y su resolución en La', suena: { progresion: ['E7', 'A'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'D7', suena: { acorde: 'D7' } },
        { t: 'tip', x: 'En D7 el índice queda en el traste 1, muy pegado al traste: si lo dejas lejos, la 2.ª cuerda zumba.' }
      ],
      muestra: { texto: 'La aplicación toca cada acorde cuerda por cuerda. Escucha la séptima: es la nota que «molesta» un poco.' },
      practica: { texto: 'Arma los tres acordes en orden, cuerda por cuerda, sin límite de tiempo.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca E7, A7 y D7 cuerda por cuerda.',
        criterio: 'Tres acordes seguidos con todas sus cuerdas limpias.',
        acordes: ['E7', 'A7', 'D7'], racha: 3
      },
      errores: [
        'En A7 tocas la 6.ª cuerda: empieza el rasgueo en la 5.ª.',
        'En D7 el medio o el anular rozan la 2.ª cuerda y la apagan: arquea los dedos y pisa con la punta.',
        'En E7 el medio roza la 4.ª al aire: inclina el dedo para que no la toque.'
      ],
      video: { titulo: 'Tus primeros acordes de séptima: E7, A7 y D7', minutos: 4, puntos: ['Qué es la séptima y por qué crea tensión.', 'E7 y A7 salen de E y de A.', 'La forma de D7.', 'Séptima que resuelve: E7 → A.'], url: 'https://youtu.be/0n492TXexLQ' }
    },
    {
      id: '2.07',
      bloque: 'color',
      titulo: 'Sol, Do y Si séptima',
      objetivo: 'Tocas G7, C7 y B7 con todas sus cuerdas limpias.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Tres séptimas más' },
        { t: 'p', x: 'Con estas tres completas las séptimas abiertas. **G7** lleva a Do, **C7** lleva a Fa y **B7** lleva a Mi o Mi menor. B7 es el V7 de la tonalidad de Mi: lo vas a usar mucho.' },
        { t: 'fig', fig: { acordes: ['G7', 'C7', 'B7'] } },
        { t: 'tabla', cab: ['Acorde', 'Dedos', 'Cuerdas'], filas: [
          ['G7', 'Anular 6.ª traste 3, medio 5.ª traste 2, índice 1.ª traste 1', 'Las seis'],
          ['C7', 'Como Do, más el meñique en la 3.ª traste 3', 'De la 5.ª a la 1.ª'],
          ['B7', 'Medio 5.ª traste 2, índice 4.ª traste 1, anular 3.ª traste 2, meñique 1.ª traste 2; la 2.ª al aire', 'De la 5.ª a la 1.ª']
        ] },
        { t: 'pasos', x: [
          'Arma G7. Toca la 1.ª cuerda sola: tiene que sonar Fa, limpia.',
          'Arma Do y suma el meñique en el traste 3 de la 3.ª: ya tienes C7.',
          'Arma B7 dedo por dedo, de la 5.ª cuerda a la 1.ª. Revisa que la 2.ª suene al aire.',
          'Toca G7 → C y B7 → Em para oír cómo resuelven.'
        ] },
        { t: 'oir', etiqueta: 'B7 que resuelve en Mi menor', suena: { progresion: ['B7', 'Em'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'G7 que resuelve en Do', suena: { progresion: ['G7', 'C'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'tip', x: 'B7 usa los cuatro dedos. Arma primero el medio y el índice, que forman la base, y deja caer después el anular y el meñique.' }
      ],
      muestra: { texto: 'Oye cada séptima seguida de su acorde de llegada. Así reconoces para qué sirve cada una.' },
      practica: { texto: 'Arma cada acorde cuerda por cuerda. Si B7 se resiste, practícalo solo hasta que suene limpio dos veces.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca G7, C7 y B7 cuerda por cuerda.',
        criterio: 'Tres acordes seguidos con todas sus cuerdas limpias.',
        acordes: ['G7', 'C7', 'B7'], racha: 3
      },
      errores: [
        'En B7 la 2.ª cuerda no suena: el anular la roza. Pisa con la punta y arquea el dedo.',
        'En C7 el meñique apaga la 2.ª cuerda: ponlo bien vertical, justo detrás del traste.',
        'En G7 el índice de la 1.ª cuerda queda débil: acércalo al traste y aprieta con el pulgar detrás del mástil.'
      ],
      video: { titulo: 'G7, C7 y B7: las séptimas que llevan a casa', minutos: 5, puntos: ['G7 desde Sol.', 'C7 desde Do con el meñique.', 'B7 dedo por dedo.', 'Resoluciones: G7 → C y B7 → Em.'], url: 'https://youtu.be/9VFpPKLAp4A' }
    },
    {
      id: '2.08',
      bloque: 'color',
      titulo: 'Fa corto y menores con séptima',
      objetivo: 'Tocas Fa corto (Fmini), Am7, Em7 y Dm7 con todas sus cuerdas limpias.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Fa sin cejilla' },
        { t: 'p', x: 'El Fa completo lleva cejilla y llega en el nivel 3. Mientras tanto usas **Fa corto** (Fmini): cuatro cuerdas, con el índice aplanado sobre la 1.ª y la 2.ª en el traste 1. Lo necesitas para tocar en Do: Do, Fa y Sol.' },
        { t: 'fig', fig: { acorde: 'Fmini' }, pie: 'Índice aplanado en el traste 1 (2.ª y 1.ª), medio en la 3.ª traste 2, anular en la 4.ª traste 3. No toques la 5.ª ni la 6.ª.' },
        { t: 'h', x: 'Menores con séptima' },
        { t: 'p', x: 'Un **menor séptima** (Am7) es un acorde menor con la séptima menor. Suena más suave y abierto que el menor solo. Se usa en baladas, boleros y bossa nova. Los tres de esta lección se arman quitando o cambiando un dedo.' },
        { t: 'tabla', cab: ['Acorde', 'Viene de', 'Qué cambia'], filas: [
          ['Am7', 'Am', 'Levantas el anular de la 3.ª: suena Sol al aire'],
          ['Em7', 'Em', 'Levantas el anular de la 4.ª: suena Re al aire. Queda un solo dedo'],
          ['Dm7', 'Dm', 'Levantas el anular de la 2.ª y aplanas el índice en el traste 1 sobre la 2.ª y la 1.ª: suena Do, la séptima']
        ] },
        { t: 'fig', fig: { acordes: ['Am7', 'Em7', 'Dm7'] } },
        { t: 'oir', etiqueta: 'Am y luego Am7', suena: { progresion: ['Am', 'Am7'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'tip', x: 'Para aplanar el índice, apóyalo un poco de lado, sobre el borde que mira hacia el clavijero. Es más duro y apaga menos.' }
      ],
      muestra: { texto: 'Escucha Fmini cuerda por cuerda: las cuatro notas deben sonar parejas. Luego compara Am con Am7.' },
      practica: { texto: 'Arma Fmini varias veces hasta que la 1.ª y la 2.ª suenen limpias. Luego los tres menores séptima.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca Fmini, Am7, Em7 y Dm7 cuerda por cuerda.',
        criterio: 'Cuatro acordes seguidos con todas sus cuerdas limpias.',
        acordes: ['Fmini', 'Am7', 'Em7', 'Dm7'], racha: 4
      },
      errores: [
        'En Fmini la 1.ª cuerda no suena: el índice no presiona en el borde. Gíralo un poco y acércalo al traste.',
        'Tocas la 5.ª cuerda en Fmini o en Dm7: empieza el golpe en la 4.ª.',
        'En Am7 tocas la 6.ª cuerda: empieza en la 5.ª.'
      ],
      video: { titulo: 'Fa sin cejilla y los menores con séptima', minutos: 5, puntos: ['Fmini con el índice aplanado.', 'Am7 y Em7: quitar un dedo.', 'Dm7 con minicejilla.', 'Comparar menor y menor séptima.'], url: 'https://youtu.be/VsFsaJcNJOs' }
    },
    {
      id: '2.09',
      bloque: 'color',
      titulo: 'Acordes sus y add',
      objetivo: 'Tocas Asus2, Asus4, Dsus2, Dsus4, Esus4 y Cadd9 con todas sus cuerdas limpias.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Acordes que adornan' },
        { t: 'p', x: 'En un acorde **sus** (suspendido), la tercera se cambia por la segunda (**sus2**) o por la cuarta (**sus4**). Sin tercera, el acorde no es ni mayor ni menor: queda flotando. El **add9** suma la novena sin quitar nada: Cadd9 es Do con un brillo extra.' },
        { t: 'p', x: 'Por qué importa: alternar D, Dsus4 y Dsus2 sobre el mismo rasgueo convierte un acorde quieto en una pequeña melodía. Lo oyes en el folk, el pop y la música de fogata.' },
        { t: 'tabla', cab: ['Acorde', 'Desde', 'Cambio'], filas: [
          ['Asus2', 'A', 'Quitas el dedo de la 2.ª: suena Si al aire'],
          ['Asus4', 'A', 'Sumas el meñique en la 2.ª traste 3'],
          ['Dsus2', 'D', 'Quitas el dedo de la 1.ª: suena Mi al aire'],
          ['Dsus4', 'D', 'Sumas el meñique en la 1.ª traste 3'],
          ['Esus4', 'E', 'Sumas el meñique en la 3.ª traste 2'],
          ['Cadd9', 'C', 'El meñique va a la 2.ª traste 3 y el índice se levanta']
        ] },
        { t: 'fig', fig: { acordes: ['Asus2', 'Asus4', 'Dsus2', 'Dsus4', 'Esus4', 'Cadd9'] } },
        { t: 'oir', etiqueta: 'D, Dsus4, D, Dsus2', suena: { progresion: ['D', 'Dsus4', 'D', 'Dsus2'], bpm: 70, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'A, Asus4, A, Asus2', suena: { progresion: ['A', 'Asus4', 'A', 'Asus2'], bpm: 70, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Casi siempre un sus vuelve a su acorde mayor: D → Dsus4 → D. La tensión dura poco y se resuelve.' }
      ],
      muestra: { texto: 'Mira la mano izquierda: el acorde de base no se mueve; solo entra y sale un dedo.' },
      practica: { texto: 'Toca los seis acordes cuerda por cuerda; en la práctica bastan tres limpios seguidos. Antes de cada uno, arma su base (A con Asus2, A con Asus4…) y cambia solo el dedo que entra o sale.', ajustes: { racha: 3 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca los seis acordes en orden, cuerda por cuerda: Asus2, Asus4, Dsus2, Dsus4, Esus4 y Cadd9.',
        criterio: 'Seis acordes seguidos con todas sus cuerdas limpias.',
        acordes: ['Asus2', 'Asus4', 'Dsus2', 'Dsus4', 'Esus4', 'Cadd9'], racha: 6
      },
      errores: [
        'En Asus2 el índice o el medio apagan la 2.ª al aire: arquea los dedos.',
        'En Cadd9 dejas el índice en la 2.ª traste 1: ese dedo se levanta y el meñique toma su lugar en el traste 3.',
        'En Dsus4 el meñique empuja la cuerda hacia un lado: pisa con la punta, recto.'
      ],
      video: { titulo: 'Sus y add: acordes que adornan', minutos: 4, puntos: ['Qué es un acorde suspendido.', 'Sus2 y sus4 en La y en Re.', 'Esus4 y Cadd9.', 'El adorno D → Dsus4 → D → Dsus2.'], url: 'https://youtu.be/yjVOubatN08' }
    },
    {
      id: '2.10',
      bloque: 'color',
      titulo: 'Oído: mayor, menor o séptima',
      objetivo: 'Reconoces de oído si un acorde es mayor, menor o de séptima.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Tres colores' },
        { t: 'lista', x: [
          '**Mayor**: estable, luminoso. Suena terminado.',
          '**Menor**: más oscuro, melancólico. También suena terminado.',
          '**Séptima** (dominante): brillante pero inquieto. Suena a pregunta: pide ir a otro acorde.'
        ] },
        { t: 'p', x: 'Por qué importa: cuando sacas una canción de oído, lo primero es saber el color de cada acorde. Con eso descartas dos de cada tres opciones.' },
        { t: 'fig', fig: { acordes: ['A', 'Am', 'A7'] }, pie: 'La misma raíz, tres colores' },
        { t: 'oir', etiqueta: 'La mayor', suena: { acorde: 'A' } },
        { t: 'oir', etiqueta: 'La menor', suena: { acorde: 'Am' } },
        { t: 'oir', etiqueta: 'La séptima', suena: { acorde: 'A7' } },
        { t: 'pasos', x: [
          'Escucha el acorde completo una vez.',
          'Pregúntate: ¿suena terminado o pide moverse? Si pide moverse, es séptima.',
          'Si suena terminado, decide: ¿luz o sombra? Luz es mayor; sombra es menor.'
        ] }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escucha el acorde, pregúntate si suena terminado o si pide moverse, y compara con la respuesta.' },
      practica: {
        texto: 'Responde las preguntas. Escucha cada acorde las veces que quieras antes de elegir.',
        ajustes: {
          items: [
            { suena: { acorde: 'G' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 0, por: 'Es Sol mayor: suena terminado, así que no es séptima, y tiene luz, así que es mayor.' },
            { suena: { acorde: 'Bm' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 1, por: 'Es Si menor: suena terminado, pero con sombra.' },
            { suena: { acorde: 'D7' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 2, por: 'Es D7: el Do de la 2.ª cuerda lo vuelve inquieto y pide ir a Sol.' },
            { suena: { acorde: 'E' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 0, por: 'Es Mi mayor: estable y luminoso.' },
            { suena: { acorde: 'F#m' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 1, por: 'Es Fa♯ menor: reposa, pero suena oscuro.' },
            { suena: { acorde: 'C7' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 2, por: 'Es C7: el Si bemol de la 3.ª cuerda le da tensión y pide ir a Fa.' },
            { suena: { acorde: 'Gm' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 1, por: 'Es Sol menor: suena terminado y melancólico.' },
            { suena: { acorde: 'F' }, p: '¿Este acorde es mayor, menor o séptima?', op: ['Mayor', 'Menor', 'Séptima'], ok: 0, por: 'Es Fa mayor: no pide moverse y suena con luz.' }
          ]
        }
      },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada acorde y elige si es mayor, menor o séptima.',
        criterio: 'Aciertas 6 de 8.',
        items: [
          { suena: { acorde: 'D' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 0, por: 'Es Re mayor: estable y luminoso.' },
          { suena: { acorde: 'Em' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 1, por: 'Es Mi menor: estable y oscuro.' },
          { suena: { acorde: 'E7' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 2, por: 'Es E7: el Re de la 4.ª cuerda le da tensión.' },
          { suena: { acorde: 'C' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 0, por: 'Es Do mayor: suena terminado y luminoso.' },
          { suena: { acorde: 'G7' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 2, por: 'Es G7: el Fa agudo pide ir a Do.' },
          { suena: { acorde: 'Dm' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 1, por: 'Es Re menor: suena terminado, pero oscuro.' },
          { suena: { acorde: 'B7' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 2, por: 'Es B7: suena inquieto y pide resolver en Mi.' },
          { suena: { acorde: 'Am' }, p: '¿Qué color tiene este acorde?', op: ['Mayor', 'Menor', 'Séptima'], ok: 1, por: 'Es La menor: reposa como un mayor, pero con sombra.' }
        ],
        minimo: 6
      },
      errores: [
        'Confundes séptima con mayor: no te fijes solo en si suena alegre; pregúntate si suena terminado.',
        'Respondes antes de que el acorde termine de sonar: deja que se apague y decide.'
      ],
      video: { titulo: 'Mayor, menor o séptima: entrena el oído', minutos: 4, puntos: ['Tres colores sobre la misma raíz.', 'La pregunta clave: ¿terminado o inquieto?', 'Luz o sombra.', 'Un juego de diez acordes.'], url: 'https://youtu.be/faToCut1jPQ' }
    },

    // ───────────────────────── Progresiones ─────────────────────────
    {
      id: '2.11',
      bloque: 'progresiones',
      titulo: 'I–IV–V en cinco tonalidades',
      objetivo: 'Tocas la progresión I–IV–V–I en Sol, Do, Re, La y Mi, un compás por acorde, a 76 ppm.',
      minutos: 30,
      ensena: [
        { t: 'h', x: 'Los grados' },
        { t: 'p', x: 'Cada tonalidad tiene una escala de siete notas. Si numeras las notas con números romanos (I, II, III…), los acordes **I, IV y V** son los tres mayores de la tonalidad. El **I** es la casa, el **IV** sale de casa y el **V** pide volver. Con esos tres se tocan miles de canciones folclóricas, rancheras, vallenatos y blues.' },
        { t: 'tabla', cab: ['Tonalidad', 'I', 'IV', 'V (o V7)'], filas: [
          ['Sol', 'G', 'C', 'D o D7'],
          ['Do', 'C', 'F (Fmini)', 'G o G7'],
          ['Re', 'D', 'G', 'A o A7'],
          ['La', 'A', 'D', 'E o E7'],
          ['Mi', 'E', 'A', 'B7']
        ] },
        { t: 'pasos', x: [
          'Cuenta las notas de la escala de Sol: Sol (I), La, Si, Do (IV), Re (V).',
          'Haz lo mismo en las otras tonalidades: contando desde la tónica (el I) como primera nota, el IV es la cuarta nota y el V, la quinta.',
          'Toca I–IV–V–I en cada tonalidad, un compás por acorde.',
          'Siente el V: suena a pregunta. El I del final es la respuesta.'
        ] },
        { t: 'fig', fig: { acordes: ['G', 'C', 'D'] }, pie: 'I–IV–V en Sol' },
        { t: 'oir', etiqueta: 'I–IV–V–I en Sol', suena: { progresion: ['G', 'C', 'D', 'G'], bpm: 76, patron: 'D_DUD_DU' } },
        { t: 'oir', etiqueta: 'I–IV–V–I en Mi', suena: { progresion: ['E', 'A', 'B7', 'E'], bpm: 76, patron: 'D_DUD_DU' } },
        { t: 'tip', x: 'En Mi el V (Si) se toca como B7 y no como B: B mayor lleva cejilla. La séptima, además, empuja más fuerte hacia la casa.' }
      ],
      muestra: { texto: 'Escucha la misma progresión en las cinco tonalidades. Cambia la altura, pero el viaje es el mismo: casa, salida, pregunta, casa.' },
      practica: { texto: 'Toca las cinco tonalidades a 60 ppm. Si Fmini llega tarde, ensaya antes la tonalidad de Do por separado hasta que salga a tiempo.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca I–IV–V–I en Sol, Do, Re, La y Mi, un compás por acorde, con abajo, abajo-arriba a 76 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 15 de 20 compases.',
        titulo: 'I–IV–V en cinco tonalidades', fuente: 'Progresión genérica · Original Guitar Challenge',
        bpm: 76, compas: 4, patron: 'D_DUD_DU',
        compases: ['G', 'C', 'D', 'G', 'C', 'Fmini', 'G', 'C', 'D', 'G', 'A', 'D', 'A', 'D', 'E', 'A', 'E', 'A', 'B7', 'E'],
        secciones: [{ nombre: 'Sol', desde: 0 }, { nombre: 'Do', desde: 4 }, { nombre: 'Re', desde: 8 }, { nombre: 'La', desde: 12 }, { nombre: 'Mi', desde: 16 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Te pierdes al pasar de una tonalidad a otra: mira la sección siguiente antes del último compás.',
        'Fmini llega tarde: practica solo el cambio C → Fmini → G hasta que salga sin mirar.',
        'Confundes el IV y el V: cuenta las notas de la escala desde la tónica; no adivines.'
      ],
      video: { titulo: 'I–IV–V: la progresión madre en cinco tonalidades', minutos: 6, puntos: ['Qué son los grados.', 'Cómo encontrar el IV y el V.', 'Las cinco tonalidades abiertas.', 'Por qué en Mi usamos B7.'], url: 'https://youtu.be/0ZU7IwsZCAA' }
    },
    {
      id: '2.12',
      bloque: 'progresiones',
      titulo: 'I–V–vi–IV y vi–IV–I–V',
      objetivo: 'Tocas la progresión pop más usada y su variante desde el menor, en Sol a 80 ppm.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Los cuatro acordes del pop' },
        { t: 'p', x: 'El **vi** es el acorde menor de la tonalidad: en Sol es Mi menor. Si sumas el vi al I, IV y V, obtienes la progresión **I–V–vi–IV** (G–D–Em–C), la base de cientos de canciones pop. Si empiezas por el vi, tienes **vi–IV–I–V** (Em–C–G–D): los mismos acordes con un aire más triste.' },
        { t: 'tabla', cab: ['Progresión', 'En Sol', 'En Do', 'Carácter'], filas: [
          ['I–V–vi–IV', 'G D Em C', 'C G Am F', 'Luminoso, de himno'],
          ['vi–IV–I–V', 'Em C G D', 'Am F C G', 'Melancólico, de balada']
        ] },
        { t: 'fig', fig: { acordes: ['G', 'D', 'Em', 'C'] } },
        { t: 'oir', etiqueta: 'I–V–vi–IV en Sol a 80 ppm', suena: { progresion: ['G', 'D', 'Em', 'C'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'vi–IV–I–V en Sol', suena: { progresion: ['Em', 'C', 'G', 'D'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'pasos', x: [
          'Toca G–D–Em–C con el comodín, un compás por acorde.',
          'Busca los dedos guía: de D a Em el índice y el medio se reordenan; de Em a C, piensa en la forma de Do completa.',
          'Repite cuatro veces sin parar.',
          'Pasa a Em–C–G–D y escucha cómo cambia el carácter.'
        ] },
        { t: 'tip', x: 'Si en Do cambias Fmini por Fmaj7 o por F completo, oyes la misma función: el IV.' }
      ],
      muestra: { texto: 'Mira cómo la mano derecha sigue con el comodín mientras la izquierda cambia en la última subida.' },
      practica: { texto: 'Repite cada progresión en bucle a 66 ppm.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca dos vueltas de I–V–vi–IV y dos de vi–IV–I–V en Sol, con el comodín a 80 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        titulo: 'Cuatro acordes en Sol', fuente: 'Progresión genérica · Original Guitar Challenge',
        bpm: 80, compas: 4, patron: 'D_DU_UDU',
        compases: ['G', 'D', 'Em', 'C', 'G', 'D', 'Em', 'C', 'Em', 'C', 'G', 'D', 'Em', 'C', 'G', 'D'],
        secciones: [{ nombre: 'I–V–vi–IV', desde: 0 }, { nombre: 'vi–IV–I–V', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Al pasar a la segunda parte repites G al comienzo: la segunda parte empieza en Mi menor.',
        'El comodín se desarma en los cambios: suelta el acorde en la última subida y no pares la mano.'
      ],
      video: { titulo: 'La progresión de los cuatro acordes', minutos: 4, puntos: ['El vi: el menor de la tonalidad.', 'I–V–vi–IV en Sol.', 'Empezar por el vi.', 'Llevarla a Do.'], url: null }
    },
    {
      id: '2.13',
      bloque: 'progresiones',
      titulo: 'El círculo en La menor',
      objetivo: 'Tocas el círculo de quintas en La menor: Am, Dm, G, C, Fmini, Dm, E7 y Am.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Una cadena de acordes' },
        { t: 'p', x: 'En el **círculo**, cada acorde salta a uno que está una cuarta más arriba: La → Re → Sol → Do → Fa. Subir una cuarta lleva a la misma nota que bajar una quinta; por eso se llama **círculo de quintas**. Cada salto se siente como un paso firme hacia adelante. Al final, E7 (el V7 de La menor) devuelve a casa. Es la progresión de boleros, tangos, baladas y música de serenata.' },
        { t: 'tabla', cab: ['Compás', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [
          ['Acorde', 'Am', 'Dm', 'G', 'C', 'Fmini', 'Dm', 'E7', 'Am'],
          ['Grado', 'i', 'iv', 'VII', 'III', 'VI', 'iv', 'V7', 'i']
        ] },
        { t: 'p', x: 'En el círculo completo, el sexto acorde es Si disminuido. Aquí usamos **Dm**, que comparte dos de sus tres notas y cumple la misma función: preparar el E7.' },
        { t: 'fig', fig: { acordes: ['Am', 'Dm', 'G', 'C', 'Fmini', 'E7'] } },
        { t: 'oir', etiqueta: 'El círculo a 76 ppm', suena: { progresion: ['Am', 'Dm', 'G', 'C', 'Fmini', 'Dm', 'E7', 'Am'], bpm: 76, patron: 'D_DUD_DU' } },
        { t: 'pasos', x: [
          'Practica las parejas difíciles: C → Fmini y Dm → E7.',
          'Toca el círculo completo a 60 ppm con golpes abajo.',
          'Pasa al patrón abajo, abajo-arriba.',
          'Sube a 76 ppm y haz dos vueltas seguidas.'
        ] },
        { t: 'tip', x: 'De C a Fmini, el índice se queda en el traste 1 y solo se aplana sobre la 1.ª: es casi la misma zona del mástil.' }
      ],
      muestra: { texto: 'Escucha cómo cada acorde empuja al siguiente. Cuando llega E7, ya sabes que viene La menor.' },
      practica: { texto: 'Dos vueltas del círculo a 60 ppm.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca dos vueltas del círculo en La menor con abajo, abajo-arriba a 76 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        titulo: 'Círculo en La menor', fuente: 'Progresión genérica · Original Guitar Challenge',
        bpm: 76, compas: 4, patron: 'D_DUD_DU',
        compases: ['Am', 'Dm', 'G', 'C', 'Fmini', 'Dm', 'E7', 'Am', 'Am', 'Dm', 'G', 'C', 'Fmini', 'Dm', 'E7', 'Am'],
        secciones: [{ nombre: 'Primera vuelta', desde: 0 }, { nombre: 'Segunda vuelta', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Pierdes el orden: memoriza la cadena «La, Re, Sol, Do, Fa» como un trabalenguas.',
        'Fmini suena con la 5.ª cuerda: empieza el golpe en la 4.ª.',
        'E7 sale sin la séptima: revisa que la 4.ª cuerda suene al aire.'
      ],
      video: { titulo: 'El círculo en La menor', minutos: 5, puntos: ['La cadena de cuartas.', 'Por qué Dm en lugar de Si disminuido.', 'Los cambios difíciles.', 'Dos vueltas a 76 ppm.'], url: null }
    },
    {
      id: '2.14',
      bloque: 'progresiones',
      titulo: 'Oído: reconoce el I–IV–V',
      objetivo: 'Reconoces de oído las progresiones I–IV–V–I, I–V–vi–IV y vi–IV–I–V, y el compás en el que suena el V.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Oír el viaje, no las notas' },
        { t: 'p', x: 'No hace falta saber qué notas suenan. Basta con sentir **dónde está la casa**. El I suena a reposo. El IV se aleja con calma. El V suena a pregunta. El vi suena a reposo triste.' },
        { t: 'pasos', x: [
          'Escucha el primer acorde: ¿es mayor (I) o menor (vi)?',
          'Busca el acorde que más pide volver: ese es el V.',
          'Mira en qué compás aparece el V y descarta opciones.',
          'Confirma con el final: si termina en reposo, terminó en el I.'
        ] },
        { t: 'tabla', cab: ['Progresión', 'Pista para reconocerla'], filas: [
          ['I–IV–V–I', 'Empieza y termina en casa; la tensión llega en el 3.er compás'],
          ['I–V–vi–IV', 'La tensión llega en el 2.º; el 3.º es menor'],
          ['vi–IV–I–V', 'Empieza en menor y termina en pregunta']
        ] },
        { t: 'fig', fig: { acordes: ['C', 'Fmini', 'G', 'Am'] }, pie: 'I, IV, V y vi en Do' },
        { t: 'oir', etiqueta: 'I–IV–V–I en Do', suena: { progresion: ['C', 'Fmini', 'G', 'C'], bpm: 80, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'I–V–vi–IV en Do', suena: { progresion: ['C', 'G', 'Am', 'Fmini'], bpm: 80, patron: 'D_D_D_D_' } }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escucha la progresión y señala con la mano el compás donde aparece el V.' },
      practica: {
        texto: 'Responde las preguntas. Escucha cada progresión las veces que quieras y tararea la nota grave de cada acorde antes de elegir.',
        ajustes: {
          items: [
            { suena: { progresion: ['D', 'G', 'A', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Cuál de las tres progresiones suena?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 0, por: 'D–G–A–D: empieza en casa, se aleja con calma, la pregunta llega en el 3.er compás y termina en reposo.' },
            { suena: { progresion: ['D', 'A', 'Bm', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Cuál de las tres progresiones suena?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 1, por: 'D–A–Bm–G: la pregunta llega en el 2.º compás y el 3.º es menor.' },
            { suena: { progresion: ['Am', 'Fmini', 'C', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Cuál de las tres progresiones suena?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 2, por: 'Am–F–C–G: empieza en un reposo triste, en menor, y termina en pregunta.' },
            { suena: { progresion: ['A', 'E', 'F#m', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿En qué compás aparece el V?', op: ['1.º', '2.º', '3.º', '4.º'], ok: 1, por: 'A–E–F#m–D: el E del 2.º compás es el V, el acorde que suena a pregunta.' },
            { suena: { progresion: ['G', 'C', 'G', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿En qué orden van los grados?', op: ['I–IV–V–I', 'I–V–IV–I', 'I–IV–I–V'], ok: 2, por: 'G–C–G–D: sale y vuelve a casa, y termina en el V, en pregunta.' },
            { suena: { progresion: ['D', 'A7', 'G', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Cuál de los acordes pide con más fuerza volver al I?', op: ['El 2.º', 'El 3.º', 'El 4.º'], ok: 0, por: 'El 2.º es A7, el V7 de Re. El 3.º es el IV y el 4.º es la casa.' },
            { suena: { progresion: ['E', 'B7', 'C#m', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Cuál de las tres progresiones suena?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 1, por: 'E–B7–C#m–A: empieza en mayor, la pregunta llega en el 2.º compás y el 3.º es menor.' },
            { suena: { progresion: ['A', 'D', 'E7', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿En qué orden van los grados?', op: ['I–IV–V–I', 'I–IV–I–V', 'I–V–IV–I'], ok: 0, por: 'A–D–E7–A: la pregunta llega en el 3.er compás y el final reposa en el I.' }
          ]
        }
      },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada progresión y responde.',
        criterio: 'Aciertas 6 de 8.',
        items: [
          { suena: { progresion: ['G', 'C', 'D', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué progresión oyes?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 0, por: 'G–C–D–G: casa, salida, pregunta, casa.' },
          { suena: { progresion: ['C', 'G', 'Am', 'Fmini'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué progresión oyes?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 1, por: 'C–G–Am–F: la pregunta llega en el 2.º compás y el 3.º es menor.' },
          { suena: { progresion: ['Em', 'C', 'G', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué progresión oyes?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 2, por: 'Em–C–G–D: empieza en menor y termina en pregunta.' },
          { suena: { progresion: ['A', 'D', 'E', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿En qué compás suena el V?', op: ['1.º', '2.º', '3.º', '4.º'], ok: 2, por: 'A–D–E–A: el E del 3.er compás es el V.' },
          { suena: { progresion: ['D', 'A', 'G', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué orden oyes?', op: ['I–IV–V–I', 'I–V–IV–I', 'I–IV–I–V'], ok: 1, por: 'D–A–G–D: la pregunta llega primero y el IV la suaviza antes de volver.' },
          { suena: { progresion: ['E', 'A', 'B7', 'E'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué acorde pide con más fuerza volver a casa?', op: ['El 2.º', 'El 3.º', 'El 4.º'], ok: 1, por: 'El 3.º es B7, el V7 de Mi.' },
          { suena: { progresion: ['G', 'D', 'Em', 'C'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué progresión oyes?', op: ['I–IV–V–I', 'I–V–vi–IV', 'vi–IV–I–V'], ok: 1, por: 'G–D–Em–C: la de los cuatro acordes del pop.' },
          { suena: { progresion: ['C', 'Fmini', 'G7', 'C'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué progresión oyes?', op: ['I–IV–V–I', 'I–IV–I–V', 'I–V–IV–I'], ok: 0, por: 'C–F–G7–C: termina en reposo, en el I.' }
        ],
        minimo: 6
      },
      errores: [
        'Te concentras en las notas agudas: escucha el bajo, que es lo que marca el grado.',
        'Confundes IV y V: el V suena a pregunta; el IV se aleja, pero sin urgencia.'
      ],
      video: { titulo: 'Reconoce I–IV–V de oído', minutos: 4, puntos: ['Casa, salida y pregunta.', 'Escuchar el bajo.', 'I–V–vi–IV frente a vi–IV–I–V.', 'Juego de reconocimiento.'], url: null }
    },

    // ───────────────────────── Compases y estilos ─────────────────────────
    {
      id: '2.15',
      bloque: 'estilos',
      titulo: 'El vals en 3/4: Amazing Grace',
      objetivo: 'Acompañas «Amazing Grace» en compás de 3/4 con el rasgueo de vals a 80 ppm.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Tres tiempos por compás' },
        { t: 'p', x: 'En **3/4** cada compás tiene tres tiempos: **UN**-dos-tres. El primero pesa más. Es el compás del vals, de muchos himnos y de la ranchera. Si cuentas cuatro donde hay tres, pierdes el compás y los cambios caen en el lugar equivocado.' },
        { t: 'fig', fig: { ritmo: 'D_D_D_', compas: 3 }, pie: 'Paso 1: tres golpes abajo. El primero más fuerte.' },
        { t: 'fig', fig: { ritmo: 'D_DUDU', compas: 3 }, pie: 'Paso 2: abajo, abajo-arriba, abajo-arriba. 1 · 2 y · 3 y.' },
        { t: 'pasos', x: [
          'Cuenta «UN dos tres» con el metrónomo, acentuando el UN.',
          'Toca tres golpes abajo por compás sobre Sol.',
          'Suma las subidas en la «y» del 2 y la «y» del 3.',
          'Acompaña la melodía: Sol, Do y Re, como muestra la tabla.'
        ] },
        { t: 'tabla', cab: ['Compases', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [
          ['Primera frase', 'G', 'G', 'C', 'G', 'G', 'G', 'D', 'D'],
          ['Segunda frase', 'G', 'G', 'C', 'G', 'G', 'D', 'G', 'G']
        ] },
        { t: 'oir', etiqueta: 'Rasgueo de vals en Sol a 80 ppm', suena: { ritmo: 'D_DUDU', compas: 3, acorde: 'G', bpm: 80, compases: 2 } },
        { t: 'oir', etiqueta: 'La armonía de Amazing Grace', suena: { progresion: ['G', 'G', 'C', 'G', 'G', 'G', 'D', 'D'], bpm: 80, patron: 'D_DUDU', compas: 3 } },
        { t: 'tip', x: 'La melodía empieza con una nota antes del primer compás (anacrusa). Tú entras en el «UN» del primer compás completo, justo después de la cuenta.' }
      ],
      muestra: { texto: 'Escucha la demostración: después de la cuenta, el rasgueo entra en el primer tiempo fuerte, el «UN» del primer compás.' },
      practica: { texto: 'Acompaña la canción a 66 ppm con el patrón completo. Antes, ensaya la primera frase con tres golpes abajo por compás.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña «Amazing Grace» completa en 3/4, con abajo, abajo-arriba, abajo-arriba a 80 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        titulo: 'Amazing Grace', fuente: 'Tradicional · melodía «New Britain» (EE. UU., 1835)',
        bpm: 80, compas: 3, patron: 'D_DUDU',
        compases: ['G', 'G', 'C', 'G', 'G', 'G', 'D', 'D', 'G', 'G', 'C', 'G', 'G', 'D', 'G', 'G'],
        secciones: [{ nombre: 'Primera frase', desde: 0 }, { nombre: 'Segunda frase', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Cuentas cuatro tiempos: di «UN dos tres» en voz alta durante toda la primera frase.',
        'Cambias de acorde en el 2: el cambio va siempre en el «UN».',
        'Todos los golpes suenan igual: carga un poco más el primero de cada compás.'
      ],
      video: { titulo: 'El vals en 3/4 con Amazing Grace', minutos: 5, puntos: ['Contar en tres.', 'Tres golpes abajo y luego con subidas.', 'La anacrusa: cuándo entrar.', 'La canción completa.'], url: null }
    },
    {
      id: '2.16',
      bloque: 'estilos',
      titulo: 'La balada en 6/8: La casa del sol naciente',
      objetivo: 'Acompañas «La casa del sol naciente» en 6/8 con el rasgueo abajo, abajo, arriba.',
      minutos: 30,
      ensena: [
        { t: 'h', x: 'Seis corcheas, dos pulsos' },
        { t: 'p', x: 'En **6/8** cada compás tiene seis corcheas agrupadas de a tres: **UN**-dos-tres-**CUA**-tro-cin. Se siente en **dos pulsos** que se mecen, como una cuna. Es el compás de muchas baladas y canciones de cuna. El metrónomo marca esos dos pulsos: a 60 ppm, cada grupo de tres corcheas dura un segundo.' },
        { t: 'fig', fig: { ritmo: 'D__D__', compas: 6 }, pie: 'Paso 1: un golpe abajo en cada pulso (1 y 4)' },
        { t: 'fig', fig: { ritmo: 'DDUDDU', compas: 6 }, pie: 'Paso 2: abajo, abajo, arriba en cada grupo de tres' },
        { t: 'pasos', x: [
          'Cuenta «UN dos tres CUA tro cin» con el metrónomo en dos pulsos por compás.',
          'Toca solo en el 1 y en el 4.',
          'Llena cada grupo: abajo, abajo, arriba. La subida es suave.',
          'Acompaña la progresión, un acorde por compás: Am, C, D, Fmini, Am, C, E…'
        ] },
        { t: 'tabla', cab: ['Compases', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [
          ['Primera mitad', 'Am', 'C', 'D', 'Fmini', 'Am', 'C', 'E', 'E'],
          ['Segunda mitad', 'Am', 'C', 'D', 'Fmini', 'Am', 'E', 'Am', 'E']
        ] },
        { t: 'p', x: 'El Re **mayor** en La menor le da a esta canción su color antiguo y misterioso. El E del final de cada mitad deja la pregunta abierta para volver a empezar.' },
        { t: 'oir', etiqueta: 'Rasgueo de 6/8 en La menor a 60 ppm', suena: { ritmo: 'DDUDDU', compas: 6, acorde: 'Am', bpm: 60, compases: 2 } },
        { t: 'oir', etiqueta: 'La progresión completa', suena: { progresion: ['Am', 'C', 'D', 'Fmini', 'Am', 'C', 'E', 'E'], bpm: 60, patron: 'DDUDDU', compas: 6 } }
      ],
      muestra: { texto: 'Escucha cómo el rasgueo se mece en dos. Mira el cambio de D a Fmini: el anular pasa de la 2.ª a la 4.ª cuerda en el mismo traste 3.' },
      practica: { texto: 'Acompaña la canción a 48 ppm con el patrón completo. Antes, ensaya la primera mitad con golpes solo en el 1 y en el 4.', ajustes: { bpm: 48 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña «La casa del sol naciente» en 6/8 con abajo, abajo, arriba a 60 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        titulo: 'La casa del sol naciente', fuente: 'Tradicional (Estados Unidos)',
        bpm: 60, compas: 6, patron: 'DDUDDU',
        compases: ['Am', 'C', 'D', 'Fmini', 'Am', 'C', 'E', 'E', 'Am', 'C', 'D', 'Fmini', 'Am', 'E', 'Am', 'E'],
        secciones: [{ nombre: 'Primera mitad', desde: 0 }, { nombre: 'Segunda mitad', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Lo sientes en tres y no en dos: marca con el pie solo el 1 y el 4.',
        'Los dos golpes abajo seguidos se atropellan: el segundo cae exactamente una corchea después del primero.',
        'De D a Fmini se te pierde el compás: el anular pasa de la 2.ª cuerda a la 4.ª en el traste 3; empieza a moverlo en la última subida.'
      ],
      video: { titulo: 'La balada en 6/8 con La casa del sol naciente', minutos: 6, puntos: ['Seis corcheas que se sienten en dos.', 'Golpes en el 1 y el 4.', 'Abajo, abajo, arriba.', 'El Re mayor que da el color.', 'La canción completa.'], url: null }
    },
    {
      id: '2.17',
      bloque: 'estilos',
      titulo: 'Oído: ¿de tres o de cuatro?',
      objetivo: 'Reconoces de oído si una música va en 3 o en 4 y cuentas sus compases.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Busca el tiempo fuerte' },
        { t: 'p', x: 'En toda música hay un tiempo que pesa más: el **1**. Casi siempre ahí suena el bajo o el golpe más fuerte. Si entre un 1 y el siguiente cuentas tres tiempos, es de 3 (vals, ranchera). Si cuentas cuatro, es de 4 (pop, rock, balada, bolero, cumbia).' },
        { t: 'pasos', x: [
          'Escucha y busca el golpe que más pesa, casi siempre un bajo.',
          'Cuenta desde ahí: «1, 2, 3…» hasta el siguiente golpe fuerte.',
          'Si llegas a 3, es de 3. Si llegas a 4, es de 4.',
          'Para contar compases, suma uno cada vez que vuelves al 1.'
        ] },
        { t: 'fig', fig: { ritmo: 'B_R_R_', compas: 3 }, pie: 'De 3: bajo y dos golpes. UN-dos-tres.' },
        { t: 'fig', fig: { ritmo: 'B_R_R_R_', compas: 4 }, pie: 'De 4: bajo y tres golpes. UN-dos-tres-cuatro.' },
        { t: 'oir', etiqueta: 'De 3', suena: { ritmo: 'B_R_R_', compas: 3, acorde: 'C', bpm: 90, compases: 4 } },
        { t: 'oir', etiqueta: 'De 4', suena: { ritmo: 'B_R_R_R_', acorde: 'C', bpm: 90, compases: 4 } },
        { t: 'tip', x: 'Marca el 1 con el pie y aplaude en los demás tiempos. El cuerpo cuenta mejor que la cabeza.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escucha, cuenta en voz alta y fíjate en dónde vuelve el 1.' },
      practica: {
        texto: 'Responde las preguntas. Escucha cada ejemplo las veces que quieras y cuenta en voz alta hasta que encuentres el 1 sin esfuerzo.',
        ajustes: {
          items: [
            { suena: { ritmo: 'B_R_R_', compas: 3, acorde: 'Am', bpm: 70, compases: 4 }, p: 'Cuenta desde el bajo. ¿En cuántos tiempos va la música?', op: ['En 3', 'En 4'], ok: 0, por: 'El bajo marca el 1 y le siguen dos golpes antes del siguiente bajo: UN-dos-tres. Va en 3.' },
            { suena: { ritmo: 'B_R_R_R_', acorde: 'Em', bpm: 70, compases: 4 }, p: 'Cuenta desde el bajo. ¿En cuántos tiempos va la música?', op: ['En 3', 'En 4'], ok: 1, por: 'Después del bajo suenan tres golpes: UN-dos-tres-cuatro. Va en 4.' },
            { suena: { progresion: ['C', 'Am', 'Fmini', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: 'Cuenta los golpes de cada acorde. ¿En cuántos tiempos va?', op: ['En 3', 'En 4'], ok: 1, por: 'Cada acorde recibe cuatro golpes antes de cambiar: va en 4.' },
            { suena: { progresion: ['Em', 'Am', 'B7', 'Em'], bpm: 80, patron: 'D_DUDU', compas: 3 }, p: 'Cuenta los golpes de cada acorde. ¿En cuántos tiempos va?', op: ['En 3', 'En 4'], ok: 0, por: 'Es el rasgueo de vals, 1 · 2 y · 3 y: cada acorde dura tres tiempos.' },
            { suena: { ritmo: 'B_R_R_', compas: 3, acorde: 'D', bpm: 80, compases: 3 }, p: 'Suma uno cada vez que vuelve el 1. ¿Cuántos compases hay?', op: ['2', '3', '4'], ok: 1, por: 'El bajo del 1 sonó tres veces: tres compases de 3.' },
            { suena: { ritmo: 'B_R_R_R_', acorde: 'G', bpm: 80, compases: 3 }, p: 'Suma uno cada vez que vuelve el 1. ¿Cuántos compases hay?', op: ['3', '4', '6'], ok: 0, por: 'El bajo del 1 sonó tres veces: tres compases de 4.' },
            { suena: { progresion: ['Am', 'Dm', 'G', 'C'], bpm: 70, patron: 'B_R_R_R_' }, p: 'Por su compás, ¿cuál de estos estilos puede ser?', op: ['Vals', 'Bolero', 'Ranchera'], ok: 1, por: 'Va en 4, con bajo y tres golpes. El bolero va en 4; el vals y la ranchera van en 3.' },
            { suena: { progresion: ['A', 'D', 'A', 'E', 'D', 'A'], bpm: 80, patron: 'D_DUDU', compas: 3 }, p: '¿Cuántos compases sonaron y de cuántos tiempos?', op: ['6 compases de 3', '4 compases de 4', '6 compases de 4'], ok: 0, por: 'Seis acordes, uno por compás, con el rasgueo de vals de tres tiempos.' }
          ]
        }
      },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha y responde cuántos tiempos tiene el compás, cuántos compases sonaron o qué estilo puede ser.',
        criterio: 'Aciertas 6 de 8.',
        items: [
          { suena: { ritmo: 'B_R_R_', compas: 3, acorde: 'G', bpm: 80, compases: 4 }, p: '¿En cuántos tiempos va este compás?', op: ['En 3', 'En 4'], ok: 0, por: 'Bajo y dos golpes: UN-dos-tres.' },
          { suena: { ritmo: 'B_R_R_R_', acorde: 'D', bpm: 80, compases: 4 }, p: '¿En cuántos tiempos va este compás?', op: ['En 3', 'En 4'], ok: 1, por: 'Bajo y tres golpes: UN-dos-tres-cuatro.' },
          { suena: { progresion: ['G', 'C', 'D', 'G'], bpm: 80, patron: 'D_DUDU', compas: 3 }, p: '¿En cuántos tiempos va este compás?', op: ['En 3', 'En 4'], ok: 0, por: 'Es el rasgueo de vals: cada acorde dura tres tiempos.' },
          { suena: { progresion: ['Am', 'Dm', 'E7', 'Am'], bpm: 80, patron: 'D_DU_UDU' }, p: '¿En cuántos tiempos va este compás?', op: ['En 3', 'En 4'], ok: 1, por: 'Es el comodín: cada acorde dura cuatro tiempos.' },
          { suena: { ritmo: 'B_R_R_', compas: 3, acorde: 'C', bpm: 90, compases: 4 }, p: '¿Cuántos compases sonaron?', op: ['2', '4', '6'], ok: 1, por: 'El bajo sonó cuatro veces: cuatro compases de 3.' },
          { suena: { ritmo: 'B_R_R_R_', acorde: 'A', bpm: 90, compases: 2 }, p: '¿Cuántos compases sonaron?', op: ['2', '3', '4'], ok: 0, por: 'El bajo sonó dos veces: dos compases de 4.' },
          { suena: { progresion: ['C', 'G7', 'C', 'G7'], bpm: 90, patron: 'B_R_R_', compas: 3 }, p: '¿Qué estilo puede ser?', op: ['Vals o ranchera', 'Cumbia o bolero', 'Pop o rock'], ok: 0, por: 'Es de 3 con bajo y dos golpes: vals o ranchera. La cumbia, el bolero, el pop y el rock van en 4.' },
          { suena: { progresion: ['G', 'D', 'Em', 'C'], bpm: 80, patron: 'D_DU_UDU' }, p: '¿Cuántos compases y de cuántos tiempos?', op: ['4 compases de 4', '4 compases de 3', '6 compases de 3'], ok: 0, por: 'Cuatro acordes, uno por compás, con el comodín de cuatro tiempos.' }
        ],
        minimo: 6
      },
      errores: [
        'Cuentas desde cualquier golpe: busca primero el bajo o el golpe más fuerte y empieza ahí.',
        'Pierdes la cuenta de los compases: dobla un dedo cada vez que vuelve el 1.'
      ],
      video: { titulo: '¿Vals o balada? Cuenta en tres o en cuatro', minutos: 3, puntos: ['Encontrar el tiempo fuerte.', 'Contar hasta el siguiente 1.', 'Contar compases con los dedos.'], url: null }
    },
    {
      id: '2.18',
      bloque: 'estilos',
      titulo: 'Bajo alternado',
      objetivo: 'Tocas el bajo del acorde y luego el resto, alternando dos bajos, en Sol, Do y D7.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Bajo y rasgueo' },
        { t: 'p', x: 'El **bajo alternado** separa el acorde en dos: primero una nota grave sola (**B**) y luego el resto de las cuerdas (**R**). En el 1 tocas el bajo principal (la raíz); en el 3, otro bajo del mismo acorde. Así la guitarra suena a bajo más rasgueo, como en el folclor, el country y la ranchera.' },
        { t: 'fig', fig: { ritmo: 'B_R_B_R_', compas: 4 }, pie: 'Bajo (1), resto (2), bajo alterno (3), resto (4)' },
        { t: 'tabla', cab: ['Acorde', 'Bajo del 1 (raíz)', 'Bajo del 3 (alterno)'], filas: [
          ['G', '6.ª traste 3 (Sol)', '4.ª al aire (Re)'],
          ['C', '5.ª traste 3 (Do)', '4.ª traste 2 (Mi)'],
          ['D7', '4.ª al aire (Re)', '5.ª al aire (La)'],
          ['Am', '5.ª al aire (La)', '4.ª traste 2 (Mi)'],
          ['Em', '6.ª al aire (Mi)', '5.ª traste 2 (Si)']
        ] },
        { t: 'pasos', x: [
          'Arma Sol. Toca solo la 6.ª cuerda en el 1.',
          'En el 2, rasguea abajo las tres o cuatro cuerdas agudas.',
          'En el 3, toca la 4.ª cuerda sola.',
          'En el 4, rasguea otra vez las agudas.',
          'Repite con Do y D7 usando la tabla.'
        ] },
        { t: 'fig', fig: { tab: '6-3/1 3-0+2-0+1-3/1 4-0/1 3-0+2-0+1-3/1' }, pie: 'Un compás de Sol con bajo alternado' },
        { t: 'oir', etiqueta: 'Bajo alternado en Sol, Do y D7', suena: { progresion: ['G', 'C', 'D7', 'G'], bpm: 80, patron: 'B_R_B_R_' } },
        { t: 'tip', x: 'Fija la mirada en la cuerda del bajo, no en la mano. La púa llega sola a la cuerda que miras.' }
      ],
      muestra: { texto: 'Mira la púa: salta entre dos cuerdas graves y, entre una y otra, rasguea las agudas.' },
      practica: { texto: 'Toca la progresión a 66 ppm. Antes, ensaya cada acorde por separado: un compás con la raíz y el bajo alterno.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la progresión G, C, G, D7, G, C, D7 y G con bajo alternado, un acorde por compás, a 80 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 6 de 8 compases.',
        titulo: 'Bajo alternado en Sol', fuente: 'Original Guitar Challenge',
        bpm: 80, compas: 4, patron: 'B_R_B_R_',
        compases: ['G', 'C', 'G', 'D7', 'G', 'C', 'D7', 'G'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Tocas el bajo con otras cuerdas: busca una sola cuerda con un golpe corto y preciso.',
        'Repites siempre el mismo bajo: en el 3 cambia a la otra cuerda de la tabla.',
        'El rasgueo del «resto» toca las cuerdas graves: apunta solo a las tres o cuatro agudas.'
      ],
      video: { titulo: 'Bajo alternado: la guitarra que hace de bajo', minutos: 5, puntos: ['Qué es el bajo y qué es el resto.', 'Raíz y bajo alterno en Sol, Do y D7.', 'Mirar la cuerda, no la mano.', 'La progresión completa.'], url: null }
    },
    {
      id: '2.19',
      bloque: 'estilos',
      titulo: 'Reggae: el contratiempo',
      objetivo: 'Tocas el rasgueo de reggae, con golpes cortos solo en los contratiempos.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Tocar en la «y»' },
        { t: 'p', x: 'El **contratiempo** es la «y» entre dos tiempos. En el reggae la guitarra **no toca en los números**: toca solo en las «y», con golpes cortos y secos. El bajo y la batería llenan los tiempos; la guitarra responde en el hueco.' },
        { t: 'fig', fig: { ritmo: '_U_U_U_U', compas: 4 }, pie: 'La mano baja por el aire en el número y sube tocando en la «y».' },
        { t: 'pasos', x: [
          'Mueve la mano en péndulo con el metrónomo. En los números, baja sin tocar.',
          'En cada «y», sube tocando solo tres cuerdas agudas.',
          'Justo después del golpe, afloja la mano izquierda para cortar el sonido.',
          'El resultado es «chk, chk, chk, chk», corto y entre los clics.'
        ] },
        { t: 'oir', etiqueta: 'Reggae en Sol a 76 ppm', suena: { ritmo: '_U_U_U_U', acorde: 'G', bpm: 76, compases: 2 } },
        { t: 'oir', etiqueta: 'La progresión del reto', suena: { progresion: ['G', 'G', 'C', 'C', 'G', 'G', 'D', 'D'], bpm: 76, patron: '_U_U_U_U' } },
        { t: 'tip', x: 'Si te cuesta no tocar en el número, marca el número con el pie. El pie va abajo; la mano toca arriba.' }
      ],
      muestra: { texto: 'Fíjate en que la guitarra nunca suena con el clic. Suena siempre entre dos clics, corta.' },
      practica: { texto: 'Toca la progresión a 66 ppm. Antes, ensaya el contratiempo sobre un solo acorde.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la progresión en Sol con el rasgueo de reggae a 76 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s), nada en los números y el acorde correcto en 6 de 8 compases.',
        titulo: 'Reggae en Sol', fuente: 'Original Guitar Challenge',
        bpm: 76, compas: 4, patron: '_U_U_U_U',
        compases: ['G', 'G', 'C', 'C', 'G', 'G', 'D', 'D'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Tocas en el número por costumbre: aleja la púa de las cuerdas cuando la mano baja.',
        'Los golpes quedan largos: corta el sonido aflojando la mano izquierda apenas suena el golpe.',
        'Te adelantas hacia el clic: la «y» está justo a mitad de camino entre dos clics.'
      ],
      video: { titulo: 'Rasgueo de reggae: todo en el contratiempo', minutos: 4, puntos: ['Qué es el contratiempo.', 'Bajar por el aire, subir tocando.', 'Cortar el sonido.', 'La progresión en Sol.'], url: null }
    },
    {
      id: '2.20',
      bloque: 'estilos',
      titulo: 'Cumbia',
      objetivo: 'Acompañas una cumbia en La menor con bajo y abajo-arriba a 90 ppm.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'El ritmo que camina' },
        { t: 'p', x: 'La **cumbia** nació en la costa Caribe de Colombia. En la guitarra se toca con un **bajo** en el 1 y en el 3 y un **abajo-arriba** en el 2 y su «y», y en el 4 y su «y». Se siente en dos: bum, chi-ca; bum, chi-ca.' },
        { t: 'fig', fig: { ritmo: 'B_DUB_DU', compas: 4 }, pie: 'Bajo (1), abajo-arriba (2 y), bajo (3), abajo-arriba (4 y)' },
        { t: 'pasos', x: [
          'Arma La menor. Toca la 5.ª cuerda sola en el 1.',
          'En el 2 rasguea abajo y en su «y» arriba, solo cuerdas agudas.',
          'Repite igual en el 3 y el 4.',
          'Cambia a Re menor (bajo en la 4.ª) y a E7 (bajo en la 6.ª).'
        ] },
        { t: 'tabla', cab: ['Acorde', 'Bajo'], filas: [['Am', '5.ª al aire'], ['Dm', '4.ª al aire'], ['E7', '6.ª al aire']] },
        { t: 'fig', fig: { acordes: ['Am', 'Dm', 'E7'] } },
        { t: 'oir', etiqueta: 'Cumbia en La menor a 90 ppm', suena: { progresion: ['Am', 'Dm', 'E7', 'Am'], bpm: 90, patron: 'B_DUB_DU' } },
        { t: 'tip', x: 'Deja el abajo-arriba corto y ligero; el bajo es el que lleva el peso. Si todo suena igual de fuerte, se pierde el vaivén.' }
      ],
      muestra: { texto: 'Escucha el «bum, chi-ca». Mira cómo la púa va del bajo a las agudas sin perder el péndulo.' },
      practica: { texto: 'Toca la cumbia completa a 72 ppm. Antes, ensaya el ritmo sobre La menor sola y después suma los cambios.', ajustes: { bpm: 72 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña la cumbia en La menor a 90 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 9 de 12 compases.',
        titulo: 'Cumbia en La menor', fuente: 'Original Guitar Challenge',
        bpm: 90, compas: 4, patron: 'B_DUB_DU',
        compases: ['Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'Am', 'Dm', 'E7', 'Am', 'Am'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Rasgueas también en el 1: ahí va solo el bajo.',
        'Tocas el bajo equivocado al cambiar de acorde: revisa la tabla y mira la cuerda antes del cambio.',
        'Aceleras: la cumbia camina, no corre. Escucha el clic en cada bajo.'
      ],
      video: { titulo: 'Cumbia en la guitarra: bajo y chi-ca', minutos: 4, puntos: ['De dónde viene la cumbia.', 'Bajo en el 1 y en el 3.', 'El abajo-arriba ligero.', 'Am, Dm y E7 a 90 ppm.'], url: null }
    },
    {
      id: '2.21',
      bloque: 'estilos',
      titulo: 'Bolero básico',
      objetivo: 'Acompañas un bolero en Do con el ritmo bajo, chi-chi, bajo, chi a 70 ppm.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'El ritmo del bolero' },
        { t: 'p', x: 'El **bolero** es lento y romántico, de 4 tiempos. La guitarra toca **bajo** en el 1, **dos golpes** en el 2 y su «y», **bajo** en el 3 y **un golpe** en el 4. Ese «chi-chi» del 2 es lo que lo distingue.' },
        { t: 'fig', fig: { ritmo: 'B_RRB_R_', compas: 4 }, pie: 'Bajo (1), resto-resto (2 y), bajo (3), resto (4)' },
        { t: 'p', x: 'La armonía típica es **I–vi–ii–V7**: en Do, C–Am–Dm–G7. Dm y G7 preparan la vuelta a Do. Am7 o Dm7 en lugar de Am y Dm le dan un sabor más suave.' },
        { t: 'fig', fig: { acordes: ['C', 'Am', 'Dm', 'G7'] } },
        { t: 'pasos', x: [
          'Arma Do. Toca la 5.ª cuerda sola en el 1.',
          'En el 2 y su «y», dos golpes cortos en las agudas.',
          'En el 3 toca un bajo; en el 4, un golpe en las agudas.',
          'Cambia de acorde cada compás: C, Am, Dm, G7.'
        ] },
        { t: 'oir', etiqueta: 'Bolero en Do a 70 ppm', suena: { progresion: ['C', 'Am', 'Dm', 'G7'], bpm: 70, patron: 'B_RRB_R_' } },
        { t: 'tip', x: 'Toca suave y con la púa poco expuesta, o con el pulgar para el bajo y los dedos para el resto. El bolero se acompaña cerca del oído de quien canta.' }
      ],
      muestra: { texto: 'Escucha el «chi-chi» del segundo tiempo: dos golpes muy juntos, abajo y arriba.' },
      practica: { texto: 'Toca el bolero completo a 60 ppm. Antes, ensaya el ritmo sobre Do hasta que salga sin pensarlo y después suma los cambios.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña el bolero en Do a 70 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 9 de 12 compases.',
        titulo: 'Bolero en Do', fuente: 'Original Guitar Challenge',
        bpm: 70, compas: 4, patron: 'B_RRB_R_',
        compases: ['C', 'Am', 'Dm', 'G7', 'C', 'Am', 'Dm', 'G7', 'Dm', 'G7', 'C', 'C'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Tocas un solo golpe en el 2: son dos, en el 2 y en su «y».',
        'Golpeas fuerte: el bolero vive en el volumen bajo. Afloja la muñeca.',
        'El bajo de Dm sale en la 5.ª cuerda: en Dm el bajo es la 4.ª al aire.'
      ],
      video: { titulo: 'Bolero básico en la guitarra', minutos: 5, puntos: ['El ritmo bajo, chi-chi, bajo, chi.', 'La progresión I–vi–ii–V7.', 'Tocar suave.', 'Doce compases en Do.'], url: null }
    },
    {
      id: '2.22',
      bloque: 'estilos',
      titulo: 'Ranchera en 3/4: La cucaracha',
      objetivo: 'Acompañas «La cucaracha» con el ritmo de ranchera en 3/4: bajo y dos golpes.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Bum, chi, chi' },
        { t: 'p', x: 'La **ranchera** en 3/4 lleva un **bajo** en el 1 y **dos golpes** en el 2 y en el 3: bum, chi, chi. Es el vals ranchero de los mariachis. Con dos acordes, Do y G7, ya acompañas muchas canciones tradicionales.' },
        { t: 'fig', fig: { ritmo: 'B_R_R_', compas: 3 }, pie: 'Bajo (1), resto (2), resto (3)' },
        { t: 'tabla', cab: ['Acorde', 'Bajo'], filas: [['C', '5.ª traste 3'], ['G7', '6.ª traste 3'], ['Fmini', '4.ª traste 3']] },
        { t: 'fig', fig: { acordes: ['C', 'G7', 'Fmini'] } },
        { t: 'tabla', cab: ['Compases', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [
          ['Parte A', 'C', 'C', 'C', 'G7', 'G7', 'G7', 'G7', 'C'],
          ['Parte B', 'Fmini', 'Fmini', 'C', 'C', 'G7', 'G7', 'C', 'C']
        ] },
        { t: 'oir', etiqueta: 'Ranchera en Do a 90 ppm', suena: { progresion: ['C', 'C', 'G7', 'C'], bpm: 90, patron: 'B_R_R_', compas: 3 } },
        { t: 'tip', x: 'De C a G7, el anular baja de la 5.ª a la 6.ª en el mismo traste 3. Ese dedo también toca el bajo: ya sabes dónde caer.' }
      ],
      muestra: { texto: 'Escucha el bum, chi, chi. Mira el anular: marca el bajo de Do y de G7 en el mismo traste.' },
      practica: { texto: 'Acompaña la canción completa a 72 ppm. Si te pierdes, ensaya antes la parte A y luego la B.', ajustes: { bpm: 72 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña «La cucaracha» completa con el ritmo de ranchera a 90 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        titulo: 'La cucaracha', fuente: 'Tradicional (México)',
        bpm: 90, compas: 3, patron: 'B_R_R_',
        compases: ['C', 'C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'Fmini', 'Fmini', 'C', 'C', 'G7', 'G7', 'C', 'C'],
        secciones: [{ nombre: 'Parte A', desde: 0 }, { nombre: 'Parte B', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Cuentas en cuatro: es bum, chi, chi, y vuelve el bum.',
        'El bajo suena con otras cuerdas: un golpe corto a una sola cuerda.',
        'Fmini llega tarde: practica el cambio G7 → C → Fmini por separado.'
      ],
      video: { titulo: 'Ranchera en 3/4 con La cucaracha', minutos: 4, puntos: ['Bum, chi, chi.', 'Do y G7 con el mismo dedo de bajo.', 'Las dos partes de la canción.', 'Tocarla completa.'], url: null }
    },

    // ───────────────────────── Arpegio y fingerpicking ─────────────────────────
    {
      id: '2.23',
      bloque: 'arpegio',
      titulo: 'Arpegio p-i-m-a',
      objetivo: 'Arpegias La menor, Do y Sol con pulgar, índice, medio y anular en corcheas.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Cada dedo, una cuerda' },
        { t: 'p', x: 'Un **arpegio** es un acorde tocado nota por nota. Los dedos de la mano derecha se nombran así: **p** pulgar, **i** índice, **m** medio, **a** anular. El pulgar se encarga del bajo (6.ª, 5.ª o 4.ª); el índice de la 3.ª, el medio de la 2.ª y el anular de la 1.ª.' },
        { t: 'fig', fig: { guitarra: 'mano-derecha' }, pie: 'p en los bajos, i en la 3.ª, m en la 2.ª, a en la 1.ª. La muñeca quieta, los dedos se mueven.' },
        { t: 'pasos', x: [
          'Apoya la mano: pulgar sobre el bajo del acorde, i, m y a sobre la 3.ª, 2.ª y 1.ª.',
          'Toca p, i, m, a, uno a la vez, en corcheas: dos grupos por compás.',
          'Deja que las notas sigan sonando unas sobre otras.',
          'Cambia el bajo con el acorde: Am y C en la 5.ª, G en la 6.ª.'
        ] },
        { t: 'fig', fig: { tab: corcheas(`${PIMA.Am} ${PIMA.Am}`) }, pie: 'Un compás de La menor: p-i-m-a, p-i-m-a' },
        { t: 'oir', etiqueta: 'p-i-m-a sobre Am, C, G y Am a 60 ppm', suena: { notas: compasesDe(PIMA, ['Am', 'Am', 'C', 'C', 'G', 'G', 'Am', 'Am']), bpm: 60 } },
        { t: 'tip', x: 'Los dedos tiran hacia la palma, no hacia afuera. El pulgar empuja hacia abajo, hacia el piso.' }
      ],
      muestra: { texto: 'Mira la muñeca: no se mueve. Solo trabajan los dedos, cada uno en su cuerda.' },
      practica: { texto: 'Practica el arpegio a tu ritmo, sin metrónomo, hasta que el orden te salga solo.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Arpegia p-i-m-a, dos veces por compás, sobre Am, C, G y Am a 60 ppm.',
        criterio: 'El 85 % de las 32 notas correctas, en orden y a tiempo (±0,12 s).',
        titulo: 'Arpegio p-i-m-a', fuente: 'Original Guitar Challenge',
        notas: compasesDe(PIMA, ['Am', 'Am', 'C', 'C', 'G', 'G', 'Am', 'Am']),
        bpm: 60, tolerancia: 0.12, umbral: 0.85, repeticiones: 1
      },
      errores: [
        'El pulgar toca la cuerda equivocada al cambiar de acorde: en G el bajo baja a la 6.ª cuerda.',
        'Mueves toda la mano para cada nota: apoya el pulgar y deja que solo se muevan los dedos.',
        'Apagas las notas anteriores: no apoyes los dedos sobre las cuerdas que ya sonaron.'
      ],
      video: { titulo: 'Tu primer arpegio con los dedos: p-i-m-a', minutos: 5, puntos: ['Los nombres de los dedos.', 'Cada dedo en su cuerda.', 'El bajo cambia con el acorde.', 'Am, C y G en corcheas.'], url: null }
    },
    {
      id: '2.24',
      bloque: 'arpegio',
      titulo: 'Arpegio p-i-m-a-m-i',
      objetivo: 'Arpegias subiendo y bajando, p-i-m-a-m-i, en compás de 3/4.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Subir y bajar' },
        { t: 'p', x: 'El patrón **p-i-m-a-m-i** sube hasta la 1.ª cuerda y vuelve: seis notas. Seis corcheas llenan un compás de 3/4, así que es el arpegio ideal para valses, baladas y canciones de cuna.' },
        { t: 'fig', fig: { tab: corcheas(PIMAMI.Am) }, pie: 'La menor: 5.ª, 3.ª, 2.ª, 1.ª, 2.ª, 3.ª' },
        { t: 'tabla', cab: ['Acorde', 'p', 'i', 'm', 'a', 'm', 'i'], filas: [
          ['Am', '5-0', '3-2', '2-1', '1-0', '2-1', '3-2'],
          ['Dm', '4-0', '3-2', '2-3', '1-1', '2-3', '3-2'],
          ['E', '6-0', '3-1', '2-0', '1-0', '2-0', '3-1']
        ] },
        { t: 'pasos', x: [
          'Cuenta «1 y 2 y 3 y»: una nota en cada sílaba.',
          'El pulgar cae siempre en el 1.',
          'Sube p-i-m-a y baja m-i sin mover la muñeca.',
          'Cambia de acorde justo después de la última i.'
        ] },
        { t: 'fig', fig: { acordes: ['Am', 'Dm', 'E'] } },
        { t: 'oir', etiqueta: 'p-i-m-a-m-i sobre Am, Dm, E y Am a 70 ppm', suena: { notas: compasesDe(PIMAMI, ['Am', 'Dm', 'E', 'Am']), bpm: 70 } },
        { t: 'tip', x: 'En la bajada (m-i), el mismo dedo que subió vuelve a tocar. No uses un dedo distinto para la misma cuerda.' }
      ],
      muestra: { texto: 'Mira el pulgar: cae en el 1 de cada compás y cambia de cuerda según el acorde.' },
      practica: { texto: 'Arpegia cada acorde a tu ritmo, sin metrónomo.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Arpegia p-i-m-a-m-i sobre Am, Dm, E y Am, un compás de 3/4 cada uno, a 70 ppm.',
        criterio: 'El 85 % de las 24 notas correctas, en orden y a tiempo (±0,12 s).',
        titulo: 'Arpegio p-i-m-a-m-i', fuente: 'Original Guitar Challenge',
        notas: compasesDe(PIMAMI, ['Am', 'Dm', 'E', 'Am']),
        bpm: 70, tolerancia: 0.12, umbral: 0.85, repeticiones: 1
      },
      errores: [
        'En Dm el pulgar toca la 5.ª: el bajo de Dm es la 4.ª al aire.',
        'Corres en la bajada: las seis notas duran lo mismo.',
        'En E la 3.ª cuerda suena al aire: en E va pisada en el traste 1 con el índice de la mano izquierda.'
      ],
      video: { titulo: 'Arpegio p-i-m-a-m-i en 3/4', minutos: 4, puntos: ['Seis notas, un compás de 3/4.', 'Subir y bajar con los mismos dedos.', 'El bajo de Am, Dm y E.', 'Cuatro compases a 70 ppm.'], url: null }
    },
    {
      id: '2.25',
      bloque: 'arpegio',
      titulo: 'Pulgar alternado',
      objetivo: 'Tocas el patrón de pulgar alternado: el pulgar marca los cuatro tiempos y los dedos tocan en las «y».',
      minutos: 30,
      ensena: [
        { t: 'h', x: 'El pulgar es el metrónomo' },
        { t: 'p', x: 'En el **pulgar alternado** (base del estilo Travis) el pulgar toca en **cada tiempo** y alterna dos cuerdas graves: la raíz en el 1 y el 3, otra cuerda en el 2 y el 4. El índice y el medio tocan en las «y». El resultado suena a dos guitarras: un bajo que camina y una melodía arriba.' },
        { t: 'fig', fig: { tab: corcheas(ALTERNADO.C) }, pie: 'Do: p (5.ª) · i (3.ª) · p (4.ª) · m (2.ª) · p (5.ª) · i · p (4.ª) · m' },
        { t: 'tabla', cab: ['Acorde', 'Pulgar en 1 y 3', 'Pulgar en 2 y 4', 'i', 'm'], filas: [
          ['C', '5-3', '4-2', '3-0', '2-1'],
          ['G', '6-3', '4-0', '3-0', '2-0'],
          ['Am', '5-0', '4-2', '3-2', '2-1'],
          ['Em', '6-0', '4-2', '3-0', '2-0']
        ] },
        { t: 'pasos', x: [
          'Primero solo el pulgar: 5.ª, 4.ª, 5.ª, 4.ª en negras sobre Do. Constante, como un reloj.',
          'Suma el índice en la «y» del 1 y del 3.',
          'Suma el medio en la «y» del 2 y del 4.',
          'Cuando salga en Do, pasa a Sol: el pulgar alterna 6.ª y 4.ª.'
        ] },
        { t: 'oir', etiqueta: 'Pulgar alternado en C, G, Am y Em a 60 ppm', suena: { notas: compasesDe(ALTERNADO, ['C', 'G', 'Am', 'Em']), bpm: 60 } },
        { t: 'tip', x: 'Si te enredas, vuelve a tocar solo el pulgar. El pulgar no puede fallar; los dedos se acomodan a él.' }
      ],
      muestra: { texto: 'Mira el pulgar: no se detiene nunca. Los dedos entran entre sus golpes.' },
      practica: { texto: 'Toca el patrón sobre C, G, Am y Em a tu ritmo, sin metrónomo. Si te enredas, ensaya antes solo Do y luego súmale Sol.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca el pulgar alternado sobre C, G, Am y Em, un compás cada uno, a 60 ppm.',
        criterio: 'El 85 % de las 32 notas correctas, en orden y a tiempo (±0,12 s).',
        titulo: 'Pulgar alternado', fuente: 'Original Guitar Challenge',
        notas: compasesDe(ALTERNADO, ['C', 'G', 'Am', 'Em']),
        bpm: 60, tolerancia: 0.12, umbral: 0.85, repeticiones: 1
      },
      errores: [
        'El pulgar se detiene cuando entran los dedos: practica solo el pulgar con el metrónomo hasta que salga sin pensar.',
        'El pulgar toca dos veces la misma cuerda: alterna entre la raíz y la otra cuerda.',
        'Los dedos tocan junto con el pulgar: van en la «y», entre dos golpes del pulgar.'
      ],
      video: { titulo: 'Pulgar alternado: el pulgar que lleva el tiempo', minutos: 6, puntos: ['El pulgar solo, como un reloj.', 'Sumar índice y medio.', 'Raíz y bajo alterno en C, G, Am y Em.', 'El patrón a 60 ppm.'], url: null }
    },

    // ───────────────────────── Capo y cifrado ─────────────────────────
    {
      id: '2.26',
      bloque: 'cifrado',
      titulo: 'El capo y el cambio de tono',
      objetivo: 'Calculas qué acorde suena con cada forma y en qué traste va el capo para cambiar de tonalidad.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Qué hace el capo' },
        { t: 'p', x: 'El **capo** es una pinza que aprieta todas las cuerdas en un traste. Funciona como una cejilla fija: las formas de acorde que conoces se mueven con él. Si pones el capo en el traste 2 y armas la forma de Sol, suena **La**.' },
        { t: 'fig', fig: { guitarra: 'capo' }, pie: 'El capo va justo detrás del traste, recto, sin torcer las cuerdas.' },
        { t: 'p', x: 'Por qué importa: si una canción te queda baja para cantar, el capo la sube sin aprender acordes nuevos (si te queda alta, el capo no sirve: busca formas más graves). Y te deja tocar en tonalidades difíciles (Si bemol, Fa) con formas fáciles.' },
        { t: 'p', x: '**Cómo se calcula.** Cada traste sube **medio tono**. La serie de medios tonos es C, C#, D, D#, E, F, F#, G, G#, A, A#, B, y vuelve a C. Ten en cuenta que entre E y F, y entre B y C, no hay sostenido.' },
        { t: 'pasos', x: [
          'Toma el nombre de la forma que tocas (por ejemplo, G).',
          'Avanza en la serie tantos pasos como el traste del capo (capo 2: G → G# → A).',
          'Ese es el acorde que suena. Si la forma es menor, el resultado también es menor.'
        ] },
        { t: 'tabla', cab: ['Capo', 'Forma G', 'Forma C', 'Forma D', 'Forma Em'], filas: [
          ['1', 'G#', 'C#', 'D#', 'Fm'],
          ['2', 'A', 'D', 'E', 'F#m'],
          ['3', 'A#', 'D#', 'F', 'Gm'],
          ['5', 'C', 'F', 'G', 'Am']
        ] },
        { t: 'oir', etiqueta: 'Forma de Sol sin capo', suena: { acorde: 'G' } },
        { t: 'tip', x: 'Después de poner el capo, revisa la afinación: a veces sube unos cents. Ajústala con el afinador.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: capo en el traste 4 con la forma de Sol. Sigue el cálculo paso a paso en la serie de medios tonos.' },
      practica: {
        texto: 'Responde las preguntas con la serie de medios tonos a la vista. Si tienes capo, ponlo en distintos trastes y di en voz alta qué acorde suena con la forma de Sol.',
        ajustes: {
          preguntas: [
            { p: 'Pones el capo en el traste 4 y armas la forma de G. ¿Qué acorde suena?', op: ['A#', 'B', 'C'], ok: 1, por: 'Avanzas cuatro pasos en la serie, uno por traste: Sol → Sol♯ → La → La♯ → Si. Suena Si (B).' },
            { p: 'Pones el capo en el traste 4 y armas la forma de Em. ¿Qué acorde suena?', op: ['G#m', 'Gm', 'G#'], ok: 0, por: 'Mi → Fa → Fa♯ → Sol → Sol♯. La forma es menor, así que suena Sol♯ menor.' },
            { p: 'Pones el capo en el traste 1 y armas la forma de E. ¿Qué acorde suena?', op: ['E#', 'F#', 'F'], ok: 2, por: 'Entre Mi y Fa no hay sostenido: un traste lleva de Mi directo a Fa.' },
            { p: 'Pones el capo en el traste 4 y armas la forma de D. ¿Qué acorde suena?', op: ['F', 'F#', 'G'], ok: 1, por: 'Re → Re♯ → Mi → Fa → Fa♯. Entre Mi y Fa el paso es directo.' },
            { p: 'Una canción está en Fa y la quieres tocar con formas de Mi. ¿Dónde pones el capo?', op: ['Traste 1', 'Traste 2', 'Traste 3'], ok: 0, por: 'De Mi a Fa hay un solo medio tono, porque entre ellos no hay sostenido.' },
            { p: 'Una canción está en Si y la quieres tocar con formas de Sol. ¿Dónde pones el capo?', op: ['Traste 2', 'Traste 3', 'Traste 4'], ok: 2, por: 'Sol → Sol♯ → La → La♯ → Si: cuatro medios tonos.' },
            { p: 'Subes C–Am–F–G dos medios tonos. ¿Qué acordes quedan?', op: ['D–B–G–A', 'C#–A#m–F#–G#', 'D–Bm–G–A'], ok: 2, por: 'Cada acorde sube dos medios tonos y conserva su tipo: C → D, Am → Bm, F → G y G → A.' },
            { p: 'Pasas el capo del traste 2 al 4 y sigues con la misma forma. ¿Qué pasa con el acorde?', op: ['Suena dos medios tonos más agudo', 'Suena dos medios tonos más grave', 'Suena igual, porque la forma no cambió'], ok: 0, por: 'Cada traste que sube el capo sube medio tono: dos trastes más arriba, el acorde suena dos medios tonos más agudo.' }
          ]
        }
      },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde las preguntas sobre capo y cambio de tono.',
        criterio: 'Aciertas 6 de 8.',
        preguntas: [
          { p: 'Capo en el traste 2 y forma de G. ¿Qué acorde suena?', op: ['G', 'A', 'B'], ok: 1, por: 'Dos medios tonos sobre Sol: Sol♯ y La.' },
          { p: 'Capo en el traste 3 y forma de Em. ¿Qué acorde suena?', op: ['Fm', 'F#m', 'Gm'], ok: 2, por: 'Mi → Fa → Fa♯ → Sol. La forma es menor, así que suena Sol menor.' },
          { p: 'Capo en el traste 5 y forma de C. ¿Qué acorde suena?', op: ['E', 'F', 'G'], ok: 1, por: 'Do, Do♯, Re, Re♯, Mi, Fa: cinco pasos.' },
          { p: 'Capo en el traste 2 y forma de D. ¿Qué acorde suena?', op: ['E', 'F', 'D#'], ok: 0, por: 'Re → Re♯ → Mi.' },
          { p: 'Una canción está en La y la quieres tocar con formas de Sol. ¿Dónde pones el capo?', op: ['Traste 1', 'Traste 2', 'Traste 3'], ok: 1, por: 'De Sol a La hay dos medios tonos.' },
          { p: 'Una canción está en Si bemol (A#) y la quieres tocar con formas de La. ¿Dónde pones el capo?', op: ['Traste 1', 'Traste 2', 'Traste 3'], ok: 0, por: 'La → La♯ (Si bemol): un medio tono.' },
          { p: 'Transportas G–C–D dos medios tonos arriba. ¿Qué acordes quedan?', op: ['A–D–E', 'A–C–D', 'B–E–F#'], ok: 0, por: 'Cada acorde sube dos medios tonos: G → A, C → D, D → E.' },
          { p: '¿Qué cambia cuando pones el capo?', op: ['Suena más agudo con las mismas formas', 'Suena más grave con las mismas formas', 'Suena igual, pero cambian las formas'], ok: 0, por: 'Cada traste del capo sube medio tono: el sonido sube y tú sigues armando las mismas formas.' }
        ],
        minimo: 6
      },
      errores: [
        'Cuentas un sostenido entre E y F o entre B y C: ahí el paso es directo.',
        'Pones el capo encima del traste o lejos de él: va justo detrás, como un dedo.',
        'Olvidas que la forma menor da un acorde menor: Em con capo 3 suena Gm, no G.'
      ],
      video: { titulo: 'El capo: cambia de tono sin acordes nuevos', minutos: 5, puntos: ['Cómo poner el capo.', 'Medio tono por traste.', 'Calcular el acorde que suena.', 'Llevar una canción a tu voz.'], url: null }
    },
    {
      id: '2.27',
      bloque: 'cifrado',
      titulo: 'Lee el cifrado y la forma de una canción',
      objetivo: 'Lees una hoja de acordes con compases, repeticiones y secciones como intro, verso y coro.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'El cifrado americano' },
        { t: 'p', x: 'El **cifrado** nombra los acordes con letras: A (La), B (Si), C (Do), D (Re), E (Mi), F (Fa) y G (Sol). Lo que va después dice el tipo: **m** menor, **7** séptima, **maj7** séptima mayor, **sus4** suspendido, **add9** novena añadida. **G/B** es Sol con el bajo en Si.' },
        { t: 'tabla', cab: ['Ves', 'Lees', 'Tocas'], filas: [
          ['| G | D |', 'Un compás de Sol, uno de Re', 'Un acorde por compás'],
          ['| G  D |', 'Sol y Re en el mismo compás', 'Dos tiempos cada uno'],
          ['| % |', 'Repite el compás anterior', 'El mismo acorde otra vez'],
          ['x2', 'Repite la línea', 'Toda la línea dos veces'],
          ['N.C.', 'Sin acorde', 'Silencio de guitarra']
        ] },
        { t: 'h', x: 'La forma de una canción' },
        { t: 'lista', x: [
          '**Intro**: la entrada instrumental. Suele usar los acordes del verso o del coro.',
          '**Verso**: cuenta la historia. Misma música, texto distinto cada vez. Se toca más suave.',
          '**Coro**: la parte que se repite igual y que todos recuerdan. Se toca más fuerte.',
          '**Puente**: una parte distinta que aparece una vez, casi siempre antes del último coro.',
          '**Final**: el cierre. Muchas veces un acorde largo en el I.'
        ] },
        { t: 'p', x: 'En la aplicación, las canciones se escriben con un acorde por compás. «G+D» es medio compás de cada uno; «%» repite el anterior; «-» es un compás en silencio.' },
        { t: 'fig', fig: { acordes: ['G', 'Em', 'C', 'D'] }, pie: 'Verso típico: | G | Em | C | D | x2' },
        { t: 'oir', etiqueta: 'Verso suave y coro más fuerte', suena: { progresion: ['G', 'Em', 'C', 'D', 'C', 'G', 'D', 'G'], bpm: 80, patron: 'D_DU_UDU' } }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: separa el nombre del acorde de lo que va después y lee cada parte.' },
      practica: {
        texto: 'Responde las preguntas. Antes, lee en voz alta la hoja de ejemplo de «Se enseña»: el nombre de cada acorde y cuántas veces se repite cada línea.',
        ajustes: {
          preguntas: [
            { p: '¿Cómo se lee «Cmaj7»?', op: ['Do séptima', 'Do menor séptima', 'Do séptima mayor'], ok: 2, por: 'C es Do y maj7 es séptima mayor. Do séptima se escribe C7 y es otro acorde.' },
            { p: 'La hoja dice «| D | % | % | A |». ¿Qué tocas en el tercer compás?', op: ['Re', 'La', 'Silencio'], ok: 0, por: 'Cada % repite el compás anterior: el segundo y el tercer compás son Re.' },
            { p: 'Una línea dice «| Am | F | Am | G | x2». ¿Cuántos compases tocas en total?', op: ['4', '8', '16'], ok: 1, por: 'La línea tiene cuatro compases y x2 la repite: ocho compases.' },
            { p: 'En un compás de 4 ves «| C  G |». ¿Qué acorde suena en el tiempo 3?', op: ['Sol', 'Do', 'Do y Sol a la vez'], ok: 0, por: 'Los dos acordes se reparten el compás: Do en los tiempos 1 y 2, Sol en el 3 y el 4.' },
            { p: 'En la hoja aparece «C/G». ¿Qué nota suena en el bajo?', op: ['Do', 'Mi', 'Sol'], ok: 2, por: 'La nota que va después de la barra es el bajo: tocas Do con Sol en el bajo.' },
            { p: '¿Qué parte es instrumental y abre la canción?', op: ['El verso', 'La intro', 'El puente'], ok: 1, por: 'La intro es la entrada instrumental; suele usar los acordes del verso o del coro.' },
            { p: '¿Qué parte es distinta del resto y aparece una sola vez, casi siempre antes del último coro?', op: ['El coro', 'El final', 'El puente'], ok: 2, por: 'El puente aparece una vez y rompe la repetición antes del último coro.' },
            { p: 'Pasas del verso al coro. ¿Qué haces con la fuerza del rasgueo?', op: ['La subes', 'La bajas', 'La mantienes igual'], ok: 0, por: 'El verso se toca más suave para dejar espacio a la voz; el coro se toca más fuerte.' }
          ]
        }
      },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde las preguntas sobre cifrado y forma.',
        criterio: 'Aciertas 6 de 8.',
        preguntas: [
          { p: '¿Cómo se lee «Am7»?', op: ['La menor séptima', 'La séptima mayor', 'La menor con novena'], ok: 0, por: 'A es La, m es menor, 7 es séptima.' },
          { p: 'La hoja dice «| G | % | C | D |». ¿Qué tocas en el segundo compás?', op: ['Silencio', 'Sol otra vez', 'Do'], ok: 1, por: '% repite el compás anterior.' },
          { p: 'En un compás de 4 ves «| G  D |». ¿Cómo lo tocas?', op: ['Un compás entero de cada uno', 'Los dos acordes a la vez', 'Dos tiempos de Sol y dos de Re'], ok: 2, por: 'Dos acordes en un compás se reparten el compás.' },
          { p: '¿Qué significa «G/B»?', op: ['Sol con el bajo en Si', 'Sol o Si, el que prefieras', 'Sol y luego Si en el compás'], ok: 0, por: 'Lo que va después de la barra es la nota del bajo: tocas un solo acorde, Sol, con Si en el bajo.' },
          { p: '¿Cuál es la parte que se repite igual, con el mismo texto, y suele ser la más fuerte?', op: ['El verso', 'El coro', 'La intro'], ok: 1, por: 'El coro se repite igual; el verso cambia de texto.' },
          { p: 'Al final de una línea ves «x2». ¿Qué haces?', op: ['Tocas la línea al doble de velocidad', 'Tocas dos acordes por compás', 'Repites la línea dos veces'], ok: 2, por: 'x2 indica que esa línea se toca dos veces.' },
          { p: '¿Qué orden de secciones es el más común?', op: ['Intro, verso, coro, verso, coro, final', 'Intro, coro, coro, verso, verso, final', 'Verso, coro, intro, verso, coro, final'], ok: 0, por: 'La intro abre, verso y coro se alternan y el final cierra.' },
          { p: 'En una canción, ¿qué parte se toca más suave?', op: ['El coro', 'El verso', 'El final'], ok: 1, por: 'El verso deja espacio a la voz; el coro sube la energía.' }
        ],
        minimo: 6
      },
      errores: [
        'Confundes «7» con «maj7»: D7 es Re séptima; Dmaj7 es otro acorde, más suave.',
        'Te saltas los signos de repetición: antes de tocar, recorre la hoja y marca los «x2» y los «%».'
      ],
      video: { titulo: 'Cómo leer una hoja de acordes', minutos: 4, puntos: ['Letras y sufijos del cifrado.', 'Compases, % y x2.', 'Intro, verso, coro, puente y final.', 'Seguir una hoja mientras suena.'], url: null }
    },

    // ───────────────────────── Power chords y palm mute ─────────────────────────
    {
      id: '2.28',
      bloque: 'power',
      titulo: 'Power chords',
      objetivo: 'Tocas los power chords E5, A5, D5, G5 y C5 con todas sus cuerdas limpias.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'El acorde del rock' },
        { t: 'p', x: 'Un **power chord** (acorde de quinta, se escribe con un 5) tiene solo dos notas: la **raíz** y la **quinta**, a veces con la raíz repetida arriba. No tiene tercera, así que no es mayor ni menor. Suena compacto y fuerte, sobre todo con distorsión.' },
        { t: 'tabla', cab: ['Acorde', 'Cuerdas', 'Dedos'], filas: [
          ['E5', '6.ª al aire, 5.ª y 4.ª traste 2', 'Índice y medio en el traste 2'],
          ['A5', '5.ª al aire, 4.ª y 3.ª traste 2', 'Índice y medio en el traste 2'],
          ['D5', '4.ª al aire, 3.ª traste 2, 2.ª traste 3', 'Índice y anular'],
          ['G5', '6.ª traste 3, 5.ª y 4.ª traste 5', 'Índice, anular y meñique'],
          ['C5', '5.ª traste 3, 4.ª y 3.ª traste 5', 'Índice, anular y meñique']
        ] },
        { t: 'fig', fig: { acordes: ['E5', 'A5', 'D5', 'G5', 'C5'] } },
        { t: 'p', x: 'G5 y C5 son la misma forma movida de cuerda: índice en la raíz, anular y meñique dos trastes más arriba en las dos cuerdas siguientes. Esa forma se mueve por todo el mástil.' },
        { t: 'pasos', x: [
          'Arma E5 y toca solo la 6.ª, la 5.ª y la 4.ª.',
          'Con el borde del índice roza las cuerdas que no se tocan, para apagarlas.',
          'Arma G5 y desliza la misma forma a la 5.ª cuerda, traste 3: es C5.',
          'Toca cada acorde cuerda por cuerda y luego de un golpe.'
        ] },
        { t: 'oir', etiqueta: 'E5, G5, A5 y C5', suena: { progresion: ['E5', 'G5', 'A5', 'C5'], bpm: 80, patron: 'D_D_D_D_' } },
        { t: 'tip', x: 'El índice va un poco acostado: su yema pisa la raíz y su parte baja toca, sin apretar, las cuerdas agudas. Así puedes rasguear sin miedo.' }
      ],
      muestra: { texto: 'Escucha cada power chord cuerda por cuerda: solo dos notas distintas, raíz y quinta.' },
      practica: { texto: 'Arma cada forma cuerda por cuerda y desliza G5 a C5 varias veces.', ajustes: { racha: 3 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca E5, A5, D5, G5 y C5 cuerda por cuerda.',
        criterio: 'Cinco acordes seguidos con todas sus cuerdas limpias.',
        acordes: ['E5', 'A5', 'D5', 'G5', 'C5'], racha: 5
      },
      errores: [
        'Suenan cuerdas de más: apágalas con el borde del índice y no rasguees por debajo.',
        'En G5 el meñique no alcanza: gira un poco la muñeca y acerca el pulgar al centro del mástil.',
        'En D5 tocas la 1.ª cuerda: el golpe termina en la 2.ª.'
      ],
      video: { titulo: 'Power chords: el acorde del rock', minutos: 4, puntos: ['Raíz y quinta, sin tercera.', 'E5, A5 y D5 con cuerdas al aire.', 'La forma móvil de G5 y C5.', 'Apagar las cuerdas que sobran.'], url: null }
    },
    {
      id: '2.29',
      bloque: 'power',
      titulo: 'Palm mute',
      objetivo: 'Apagas la 6.ª cuerda con el borde de la palma para lograr un sonido corto y sordo, con la nota presente.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'La palma como freno' },
        { t: 'p', x: 'El **palm mute** (P.M.) consiste en apoyar el **borde de la palma** derecha sobre las cuerdas, justo donde salen del puente. La cuerda sigue sonando con su nota, pero corta y sorda: «chug, chug». Es el sonido de los versos de rock y del punk.' },
        { t: 'fig', fig: { guitarra: 'mano-derecha' }, pie: 'El borde de la palma, del lado del meñique, apoyado sobre las cuerdas a la altura del puente' },
        { t: 'pasos', x: [
          'Apoya el borde de la palma sobre la 6.ª cuerda, justo encima del puente.',
          'Toca la 6.ª al aire con la púa hacia abajo. Debe sonar Mi, corto y grave.',
          'Si no se oye la nota, corre la palma hacia el puente. Si suena abierta, córrela hacia la boca.',
          'Toca cuatro corcheas apagadas y una abierta, levantando la palma.',
          'Haz lo mismo con E5 y A5.'
        ] },
        { t: 'fig', fig: { tab: '6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0+5-2+4-2/1' }, pie: 'Seis golpes apagados en la 6.ª y un E5 abierto' },
        { t: 'oir', etiqueta: 'El ritmo de corcheas en la 6.ª', suena: { notas: '6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0+5-2+4-2/1', bpm: 80 } },
        { t: 'tip', x: 'La palma solo descansa; no aprieta. Si aprietas, la cuerda se desafina hacia arriba y suena muerta.' }
      ],
      muestra: { texto: 'Compara la 6.ª cuerda abierta con la 6.ª en palm mute: misma nota, más corta y más sorda.' },
      practica: { texto: 'Toca la 6.ª cuerda al aire en palm mute tres veces, a tu ritmo. Antes, compara un golpe apagado con uno abierto para oír la diferencia.', ajustes: { repeticiones: 3 } },
      reto: {
        comprobador: 'tecnica',
        consigna: 'Toca la 6.ª cuerda al aire en palm mute cinco veces.',
        criterio: 'Cinco golpes apagados seguidos: cortos, sordos y con la nota de Mi presente.',
        tipo: 'palm', desde: '6-0', repeticiones: 5
      },
      errores: [
        'La cuerda suena muerta, sin nota: la palma está muy lejos del puente o aprieta. Córrela hacia el puente y solo apóyala.',
        'Suena abierta, sin freno: apoya la palma un poco más hacia la boca de la guitarra.',
        'Levantas la palma con cada golpe: déjala quieta; solo se mueve la muñeca.'
      ],
      video: { titulo: 'Palm mute: el chug del rock', minutos: 4, puntos: ['Dónde se apoya la palma.', 'Nota presente pero corta.', 'Apagado y abierto.', 'Palm mute con E5 y A5.'], url: null }
    },

    // ───────────────────────── Primeros punteos ─────────────────────────
    {
      id: '2.30',
      bloque: 'punteo',
      titulo: 'La pentatónica menor de La',
      objetivo: 'Tocas la pentatónica menor de La en quinta posición, subiendo y bajando a 60 ppm.',
      minutos: 30,
      ensena: [
        { t: 'h', x: 'Cinco notas para puntear' },
        { t: 'p', x: 'La **pentatónica menor** tiene cinco notas. Las de La son **La, Do, Re, Mi y Sol**. Con ella se hacen muchos solos de blues, rock y pop. En la **quinta posición** la mano se queda quieta entre los trastes 5 y 8: un dedo por traste.' },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 5, hasta: 8 } }, pie: 'La caja de la pentatónica de La. Las notas La (las tónicas) están en la 6.ª traste 5, la 4.ª traste 7 y la 1.ª traste 5.' },
        { t: 'tabla', cab: ['Cuerda', 'Notas', 'Dedos'], filas: [
          ['6.ª', '5 (La) · 8 (Do)', 'Índice · meñique'],
          ['5.ª', '5 (Re) · 7 (Mi)', 'Índice · anular'],
          ['4.ª', '5 (Sol) · 7 (La)', 'Índice · anular'],
          ['3.ª', '5 (Do) · 7 (Re)', 'Índice · anular'],
          ['2.ª', '5 (Mi) · 8 (Sol)', 'Índice · meñique'],
          ['1.ª', '5 (La) · 8 (Do)', 'Índice · meñique']
        ] },
        { t: 'fig', fig: { diapason: PENTA_SUBE.split(' '), etiquetas: true } },
        { t: 'pasos', x: [
          'Pon el índice en el traste 5. No lo muevas de esa zona durante toda la escala.',
          'Toca dos notas por cuerda, de la 6.ª a la 1.ª, con púa abajo.',
          'Cuando llegues arriba, baja por el mismo camino.',
          'Usa el metrónomo a 60 ppm: una nota por clic.',
          'Cuando salga limpia, alterna púa abajo y arriba.'
        ] },
        { t: 'oir', etiqueta: 'La escala subiendo y bajando a 60 ppm', suena: { notas: `${PENTA_SUBE} ${PENTA_BAJA}`, bpm: 60 } },
        { t: 'oir', etiqueta: 'Una frase corta con la escala', suena: { notas: '3-7/1 2-5/0.5 2-8/0.5 2-5/1 3-7/1 3-5/0.5 4-7/1.5 r/1', bpm: 70 } },
        { t: 'tip', x: 'Levanta cada dedo apenas suene la nota siguiente. Si dos notas de la misma cuerda suenan juntas, la escala se ensucia.' }
      ],
      muestra: { texto: 'Mira la mano izquierda: no se desplaza. El índice vive en el traste 5 y el meñique en el 8.' },
      practica: { texto: 'Toca la escala a tu ritmo, solo el orden. Después súbela al metrónomo.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la pentatónica menor de La en quinta posición, subiendo y bajando, una nota por pulso a 60 ppm.',
        criterio: 'El 85 % de las 23 notas correctas, en orden y a tiempo (±0,15 s).',
        titulo: 'Pentatónica menor de La', fuente: 'Original Guitar Challenge',
        notas: `${PENTA_SUBE} ${PENTA_BAJA}`,
        bpm: 60, tolerancia: 0.15, umbral: 0.85, repeticiones: 1
      },
      errores: [
        'Usas el anular en el traste 8: en la 6.ª, la 2.ª y la 1.ª cuerda, el traste 8 es del meñique.',
        'Mueves la mano por el mástil: un dedo por traste, el índice fijo en el 5.',
        'Al bajar repites la nota de arriba: la 1.ª traste 8 se toca una sola vez y empiezas a bajar.'
      ],
      video: { titulo: 'La pentatónica menor de La: tu primera escala de solos', minutos: 6, puntos: ['Las cinco notas: La, Do, Re, Mi, Sol.', 'La caja entre los trastes 5 y 8.', 'Un dedo por traste.', 'Subir y bajar a 60 ppm.', 'Una frase corta con la escala.'], url: null }
    },

    // ───────────────────────── Canciones ─────────────────────────
    {
      id: '2.31',
      bloque: 'canciones',
      titulo: 'Blues de 12 compases en La',
      objetivo: 'Acompañas un blues de 12 compases en La con A7, D7 y E7 a 80 ppm.',
      minutos: 30,
      ensena: [
        { t: 'h', x: 'La forma del blues' },
        { t: 'p', x: 'El **blues de 12 compases** es una forma fija: 12 compases que se repiten. Usa el I, el IV y el V, **todos con séptima**. En La: A7, D7 y E7. La séptima en todos los acordes es lo que le da el sonido de blues.' },
        { t: 'tabla', cab: ['Línea', 'Compás 1', 'Compás 2', 'Compás 3', 'Compás 4'], filas: [
          ['1.ª', 'A7', 'A7', 'A7', 'A7'],
          ['2.ª', 'D7', 'D7', 'A7', 'A7'],
          ['3.ª', 'E7', 'D7', 'A7', 'E7']
        ] },
        { t: 'p', x: 'El último compás (E7) se llama **vuelta**: prepara el regreso al comienzo. Cuando el blues termina de verdad, ese compás se cambia por A7.' },
        { t: 'fig', fig: { acordes: ['A7', 'D7', 'E7'] } },
        { t: 'pasos', x: [
          'Toca cada línea por separado con golpes abajo.',
          'Cuenta los compases con los dedos: los cuatro de A7 del comienzo son los que más se olvidan.',
          'Pasa al patrón abajo, abajo-arriba.',
          'Toca los 12 compases sin parar a 80 ppm.'
        ] },
        { t: 'oir', etiqueta: 'Blues en La a 80 ppm', suena: { progresion: ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], bpm: 80, patron: 'D_DUD_DU' } },
        { t: 'tip', x: 'Ahora tienes la base para tu pentatónica: graba este blues y puntea la escala encima.' }
      ],
      muestra: { texto: 'Sigue la tabla con el dedo mientras suena: tres líneas de cuatro compases.' },
      practica: { texto: 'Toca el blues a 66 ppm, mirando la tabla.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña el blues de 12 compases en La con abajo, abajo-arriba a 80 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 9 de 12 compases.',
        titulo: 'Blues en La', fuente: 'Forma tradicional de blues · Original Guitar Challenge',
        bpm: 80, compas: 4, patron: 'D_DUD_DU',
        compases: ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'],
        secciones: [{ nombre: '1.ª línea', desde: 0 }, { nombre: '2.ª línea', desde: 4 }, { nombre: '3.ª línea', desde: 8 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Cambias a D7 en el compás 3: los primeros cuatro compases son de A7.',
        'En la 3.ª línea vuelves a A7 después de E7: el orden es E7, D7, A7, E7.',
        'D7 llega tarde: suelta A7 en la última subida del compás anterior.'
      ],
      video: { titulo: 'El blues de 12 compases en La', minutos: 5, puntos: ['Tres líneas de cuatro compases.', 'I, IV y V con séptima.', 'La vuelta del final.', 'Tocarlo de corrido.'], url: null }
    },
    {
      id: '2.32',
      bloque: 'canciones',
      titulo: 'Reto de insignia: Camino de plata',
      objetivo: 'Acompañas una canción completa con intro, verso, coro y final, con el comodín a 80 ppm.',
      minutos: 30,
      insignia: true,
      ensena: [
        { t: 'h', x: 'Todo lo del nivel en una canción' },
        { t: 'p', x: '«Camino de plata» es una canción escrita para este curso. Tiene **intro**, **verso**, **coro** y **final**. Usa cinco acordes de la tonalidad de Sol: G, D, Em, C y Am7. Se toca con el comodín a 80 ppm, de principio a fin.' },
        { t: 'tabla', cab: ['Sección', 'Compases'], filas: [
          ['Intro (2)', '| G | D |'],
          ['Verso (8)', '| G | Em | C | D | G | Em | C | D |'],
          ['Coro (8)', '| C | G | D | Em | C | G | Am7 | D |'],
          ['Final (2)', '| C  D | G |']
        ] },
        { t: 'fig', fig: { acordes: ['G', 'D', 'Em', 'C', 'Am7'] } },
        { t: 'fig', fig: { ritmo: 'D_DU_UDU', compas: 4 }, pie: 'El comodín, en toda la canción' },
        { t: 'pasos', x: [
          'Toca cada sección por separado hasta que salga sin mirar.',
          'Marca la dinámica: verso suave, coro más fuerte.',
          'En el final, el compás «C  D» tiene dos tiempos de cada acorde.',
          'Termina con un golpe en G y déjalo sonar.',
          'Toca la canción completa, sin parar, a 80 ppm.'
        ] },
        { t: 'oir', etiqueta: 'El coro a 80 ppm', suena: { progresion: ['C', 'G', 'D', 'Em', 'C', 'G', 'Am7', 'D'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Si fallas un cambio, no pares: la mano derecha sigue y entras en el compás siguiente. Así se toca en público.' }
      ],
      muestra: { texto: 'Escucha la canción completa. Fíjate en el salto de volumen del verso al coro.' },
      practica: { texto: 'Toca la canción completa a 66 ppm. Si una sección se te complica, ensáyala antes por separado.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca «Camino de plata» completa, con el comodín a 80 ppm: intro, verso, coro y final.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 15 de 20 compases.',
        titulo: 'Camino de plata', fuente: 'Original Guitar Challenge',
        bpm: 80, compas: 4, patron: 'D_DU_UDU',
        compases: ['G', 'D', 'G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D', 'C', 'G', 'D', 'Em', 'C', 'G', 'Am7', 'D', 'C+D', 'G'],
        secciones: [{ nombre: 'Intro', desde: 0 }, { nombre: 'Verso', desde: 2 }, { nombre: 'Coro', desde: 10 }, { nombre: 'Final', desde: 18 }],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1
      },
      errores: [
        'Paras cuando fallas un acorde: la mano derecha nunca se detiene; entras en el compás siguiente.',
        'Confundes el verso con el coro: el verso empieza en G y el coro en C.',
        'En el final tocas un compás entero de C: son dos tiempos de C y dos de D.'
      ],
      video: { titulo: 'Reto de la Cuerda de Plata: Camino de plata', minutos: 6, puntos: ['La forma: intro, verso, coro y final.', 'Los cinco acordes.', 'Verso suave, coro fuerte.', 'El final con dos acordes en un compás.', 'La canción completa a 80 ppm.'], url: null }
    }
  ]
};
