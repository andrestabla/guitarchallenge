// Nivel 3 · Cuerda de Oro · «Interpreta». Formato en ESQUEMA.md.
// Ayudas de escritura: ponen la duración a cada nota que no la trae.
const corcheas = s => s.split(' ').map(n => (n.includes('/') ? n : `${n}/0.5`)).join(' ');
const tresillos = s => s.split(' ').map(n => (n.includes('/') ? n : `${n}/0.3333`)).join(' ');
// Corcheas de shuffle: larga y corta (dos tercios y un tercio del pulso)
const swing = s => s.split(' ').map((n, i) => `${n}/${i % 2 ? '0.3333' : '0.6667'}`).join(' ');

// ——— Notas de las piezas y los ejercicios (cuerda-traste/pulsos) ———
const ARANA = corcheas(
  '6-5 6-6 6-7 6-8 5-5 5-6 5-7 5-8 4-5 4-6 4-7 4-8 3-5 3-6 3-7 3-8 2-5 2-6 2-7 2-8 1-5 1-6 1-7 1-8 ' +
  '1-8 1-7 1-6 1-5 2-8 2-7 2-6 2-5 3-8 3-7 3-6 3-5 4-8 4-7 4-6 4-5 5-8 5-7 5-6 5-5 6-8 6-7 6-6 6-5'
);
// Sol mayor, posición II (dedo 1 en el traste 2), dos octavas: Sol2 a Sol4 y de vuelta
const SOL_MAYOR = corcheas(
  '6-3 6-5 5-2 5-3 5-5 4-2 4-4 4-5 3-2 3-4 3-5 2-3 2-5 1-2 1-3 ' +
  '1-2 2-5 2-3 3-5 3-4 3-2 4-5 4-4 4-2 5-5 5-3 5-2 6-5 6-3/2'
);
// Pentatónica de La menor, posición 2 (trastes 7 a 10)
const PENTA_POS2 = corcheas(
  '6-8 6-10 5-7 5-10 4-7 4-10 3-7 3-9 2-8 2-10 1-8 1-10 ' +
  '1-8 2-10 2-8 3-9 3-7 4-10 4-7 5-10 5-7 6-10 6-8/2'
);
// Escala de blues de La, posición 1 (trastes 5 a 8): La Do Re Mi♭ Mi Sol
const BLUES_LA = corcheas(
  '6-5 6-8 5-5 5-6 5-7 4-5 4-7 3-5 3-7 3-8 2-5 2-8 1-5 1-8 ' +
  '1-5 2-8 2-5 3-8 3-7 3-5 4-7 4-5 5-7 5-6 5-5 6-8 6-5/2'
);
// Riff original en Mi menor (escala de blues de Mi al aire), dos compases
const RIFF_MI = corcheas('6-0 6-0 6-3 6-0 5-0 5-1 5-2/1 6-0 6-0 6-3 6-0 4-0 4-2 5-2 6-3');
// Frase de solo original en La menor, posición 1, cuatro compases
const FRASE_LA = corcheas(
  '2-8 1-5 2-8 2-5 3-7/1 3-5 3-7 ' +
  '4-5 4-7 3-5 3-7 2-5/2 ' +
  '1-8 1-5 2-8/1 2-5 2-8 3-7/1 ' +
  '3-5 3-7 4-7/3'
);
// Travis picking: el pulgar alterna bajos en los tiempos; los dedos tocan a contratiempo
const TRAVIS = corcheas(
  '5-3 2-1 4-2 3-0 6-3 2-1 4-2 3-0 ' +   // Do
  '5-0 2-1 4-2 3-2 5-0 2-1 4-2 3-2 ' +   // La menor
  '6-3 2-0 4-0 3-0 6-3 2-0 4-0 3-0 ' +   // Sol
  '5-3 2-1 4-2 3-0 6-3 2-1 4-2/1'      // Do
);
// Arpegio p-i-m-a-m-i en 3/4 sobre cejillas: Si menor, Sol, Fa♯ menor, Si menor
const ARPEGIO_CEJILLA = corcheas(
  '5-2 3-4 2-3 1-2 2-3 3-4 ' +   // Bm (cejilla en 2, forma de La)
  '6-3 3-4 2-3 1-3 2-3 3-4 ' +   // G_c (cejilla en 3, forma de Mi)
  '6-2 3-2 2-2 1-2 2-2 3-2 ' +   // F#m (cejilla en 2, forma de Mi)
  '5-2 3-4 2-3 1-2 5-2+3-4+2-3+1-2/1'
);
// Romance anónimo, compases 1 a 8. Tresillos de corchea: melodía en la 1.ª, luego 2.ª y 3.ª al aire.
const ROMANCE = tresillos(
  '6-0+1-7 2-0 3-0 1-7 2-0 3-0 1-7 2-0 3-0 ' +      // 1 · Mi menor: Si Si Si
  '6-0+1-7 2-0 3-0 1-5 2-0 3-0 1-3 2-0 3-0 ' +      // 2 · Si La Sol
  '6-0+1-3 2-0 3-0 1-2 2-0 3-0 1-0 2-0 3-0 ' +      // 3 · Sol Fa♯ Mi
  '6-0+1-0 2-0 3-0 1-3 2-0 3-0 1-7 2-0 3-0 ' +      // 4 · Mi Sol Si
  '6-0+1-12 2-0 3-0 1-12 2-0 3-0 1-12 2-0 3-0 ' +   // 5 · Mi Mi Mi (octava alta)
  '6-0+1-12 2-0 3-0 1-10 2-0 3-0 1-8 2-0 3-0 ' +    // 6 · Mi Re Do
  '5-0+1-8 2-5 3-5 1-7 2-5 3-5 1-5 2-5 3-5 ' +      // 7 · La menor, cejilla en V: Do Si La
  '5-0+1-5 2-5 3-5 1-7 2-5 3-5 1-8 2-5 3-5'         // 8 · La Si Do
);
// Bajo boogie de shuffle: La, Re, La, Mi (arpegio de séptima con sexta)
const BOOGIE = swing(
  '5-0 5-4 4-2 4-4 4-5 4-4 4-2 5-4 ' +   // La
  '4-0 4-4 3-2 3-4 3-5 3-4 3-2 4-4 ' +   // Re
  '5-0 5-4 4-2 4-4 4-5 4-4 4-2 5-4 ' +   // La
  '6-0 6-4 5-2 5-4 5-5 5-4 5-2 6-4'      // Mi
);
// Greensleeves (tradicional inglesa), primera parte. 3/4, empieza con anacrusa.
const GREENSLEEVES =
  '3-2/1 ' +
  '2-1/2 2-3/1 1-0/1.5 1-1/0.5 1-0/1 2-3/2 2-0/1 3-0/1.5 3-2/0.5 2-0/1 ' +
  '2-1/2 3-2/1 3-2/1.5 3-1/0.5 3-2/1 2-0/2 3-1/1 4-2/2 3-2/1 ' +
  '2-1/2 2-3/1 1-0/1.5 1-1/0.5 1-0/1 2-3/2 2-0/1 3-0/1.5 3-2/0.5 2-0/1 ' +
  '2-1/1.5 2-0/0.5 3-2/1 3-1/1.5 4-4/0.5 3-1/1 3-2/3';

// ——— Progresiones ———
const BLUES_MI = ['E7', 'A7', 'E7', 'E7', 'A7', 'A7', 'E7', 'E7', 'B7', 'A7', 'E7+A7', 'E7+B7'];
const BLUES_LA_VUELTA = ['A7', 'D7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7+D7', 'A7+E7'];

export const NIVEL = {
  n: 3,
  insignia: 'Cuerda de Oro',
  lema: 'Interpreta',
  descripcion: 'Tocas acordes con cejilla, punteas con púa a tempo y usas ligados, slides, bends, vibrato y armónicos. Interpretas piezas completas con rasgueo y punteo: ritmos latinoamericanos, un blues de 12 compases y obras clásicas de dominio público.',
  semanas: 8,
  bloques: [
    { id: 'cejilla', titulo: 'Cejilla' },
    { id: 'punteo', titulo: 'Punteo y escalas' },
    { id: 'tecnicas', titulo: 'Técnicas de mano izquierda' },
    { id: 'riffs', titulo: 'Riffs y solos' },
    { id: 'fingerstyle', titulo: 'Fingerstyle' },
    { id: 'armonia', titulo: 'Armonía en el mástil' },
    { id: 'latinos', titulo: 'Ritmos latinoamericanos' },
    { id: 'blues', titulo: 'Blues' },
    { id: 'piezas', titulo: 'Piezas' }
  ],
  lecciones: [
    // ═════════════════════════ CEJILLA ═════════════════════════
    {
      id: '3.01',
      bloque: 'cejilla',
      titulo: 'La cejilla: técnica en el traste 5',
      objetivo: 'Pisas las seis cuerdas en el traste 5 con el índice estirado y todas suenan limpias.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'La **cejilla** es pisar varias cuerdas a la vez con el dedo índice estirado. Funciona como un capo hecho con tu dedo: corre la cejuela de la guitarra hasta el traste que quieras.' },
        { t: 'p', x: 'Importa porque abre todo el mástil. Con la cejilla, una sola forma de acorde sirve en doce tonalidades. Sin ella no hay Fa completo, ni Si menor, ni la mitad de las canciones.' },
        { t: 'fig', fig: { guitarra: 'cejilla' }, pie: 'El índice cruza las seis cuerdas, pegado al traste y un poco girado hacia su borde.' },
        { t: 'h', x: 'Paso a paso' },
        { t: 'pasos', x: [
          'Empieza en el traste 5: ahí la cuerda está más baja y cuesta menos que en el traste 1.',
          'Acuesta el índice sobre las seis cuerdas, justo detrás del traste, no en la mitad de la casilla.',
          'Gira el índice un poco hacia el lado del pulgar. Así pisas con el borde huesudo y no con la parte blanda.',
          'Pon el pulgar detrás del mástil, a la altura del dedo medio, y baja la muñeca.',
          'Haz la fuerza con el peso del brazo, que tira hacia atrás; no aprietes el pulgar como una pinza.',
          'Toca cuerda por cuerda, de la 6.ª a la 1.ª. Si una suena opaca, mueve el índice unos milímetros y repite.'
        ] },
        { t: 'fig', fig: { diapason: ['6-5', '5-5', '4-5', '3-5', '2-5', '1-5'], etiquetas: true }, pie: 'Cejilla completa en el traste 5: La, Re, Sol, Do, Mi, La.' },
        { t: 'oir', etiqueta: 'Así suena cada cuerda limpia bajo la cejilla', suena: { notas: '6-5/1 5-5/1 4-5/1 3-5/1 2-5/1 1-5/1', bpm: 70 } },
        { t: 'tip', x: 'Las cuerdas que más fallan son la 3.ª y la 2.ª: caen en el pliegue de la articulación del índice. Sube o baja el dedo hasta que el pliegue quede entre dos cuerdas.' }
      ],
      muestra: { texto: 'Mira cómo el índice se gira hacia el borde y cómo el codo cae hacia el cuerpo. Cada cuerda suena un segundo entero.' },
      practica: { texto: 'Toca cada cuerda bajo la cejilla y mira en el afinador si suena. Descansa la mano cada minuto.', ajustes: { sostenido: 0.6, tolerancia: 30 } },
      reto: {
        comprobador: 'nota',
        consigna: 'Haz la cejilla en el traste 5 y toca las seis cuerdas de la 6.ª a la 1.ª, dejando sonar cada una.',
        criterio: 'Las seis notas en orden, afinadas a ±25 cents y sonando al menos 1 segundo cada una.',
        notas: '6-5 5-5 4-5 3-5 2-5 1-5',
        tolerancia: 25,
        sostenido: 1,
        modo: 'secuencia'
      },
      errores: [
        'La 2.ª o la 3.ª suenan opacas: el pliegue del índice cae sobre ellas. Mueve el dedo un poco hacia arriba o hacia abajo.',
        'Te duele el pulgar: estás haciendo pinza. Afloja el pulgar y tira del brazo hacia atrás.',
        'Las cuerdas zumban: el índice está lejos del traste. Acércalo hasta casi tocar el metal.'
      ],
      video: { titulo: 'Cejilla sin dolor: empieza en el traste 5', minutos: 4, puntos: ['Por qué el traste 5 es más fácil que el 1.', 'El giro del índice hacia el borde.', 'Pulgar y codo: fuerza con el brazo, no con la pinza.', 'Cómo encontrar la cuerda que no suena.'], url: null }
    },
    {
      id: '3.02',
      bloque: 'cejilla',
      titulo: 'Fa y Si menor con cejilla',
      objetivo: 'Tocas Fa mayor y Si menor con cejilla y todas sus cuerdas suenan.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Ya conoces el Fa corto. Ahora tocas el **Fa completo**, con cejilla en el traste 1 y las seis cuerdas. Suena más lleno porque tiene el bajo en la 6.ª.' },
        { t: 'p', x: 'El **Si menor** usa la cejilla en el traste 2 desde la 5.ª cuerda. La 6.ª no se toca. Son los dos acordes con cejilla más comunes en canciones de todo tipo.' },
        { t: 'fig', fig: { acordes: ['F', 'Bm'] }, pie: 'Fa: forma de Mi mayor corrida al traste 1. Si menor: forma de La menor corrida al traste 2.' },
        { t: 'h', x: 'Cómo armar el Fa' },
        { t: 'pasos', x: [
          'Arma primero la forma con los dedos 2, 3 y 4, como un Mi mayor un traste más arriba.',
          'Acuesta el índice en el traste 1 sobre las seis cuerdas.',
          'Comprueba la 1.ª y la 2.ª: solo las pisa el índice.',
          'Toca cuerda por cuerda. Corrige la que falle antes de rasguear.'
        ] },
        { t: 'h', x: 'Cómo armar el Si menor' },
        { t: 'pasos', x: [
          'Cejilla en el traste 2 desde la 5.ª cuerda. Apaga la 6.ª con la punta del índice.',
          'Dedo 2 en la 2.ª cuerda, traste 3; dedos 3 y 4 en la 4.ª y la 3.ª, traste 4.',
          'La 1.ª cuerda solo la pisa el índice: revisa que suene.'
        ] },
        { t: 'oir', etiqueta: 'Fa y Si menor', suena: { progresion: ['F', 'Bm', 'F', 'Bm'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'tip', x: 'Si el Fa del traste 1 todavía no sale, toca primero el mismo acorde en el traste 3 (Sol con cejilla) y baja un traste por día.' }
      ],
      muestra: { texto: 'Observa el orden: primero los dedos de la forma, después la cejilla. Así el índice cae en su sitio sin mover los otros.' },
      practica: { texto: 'Alterna Fa y Si menor cuerda por cuerda, sin prisa. Busca cuál cuerda falla y corrígela.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca Fa y Si menor alternados, cuerda por cuerda.',
        criterio: 'Cuatro acordes limpios seguidos, con todas sus cuerdas sonando.',
        acordes: ['F', 'Bm'],
        racha: 4
      },
      errores: [
        'En el Fa no suena la 3.ª: el dedo 2 toca la 2.ª cuerda. Arquea más el dedo.',
        'En el Si menor suena la 6.ª: apágala con la punta del índice o no la rasguees.',
        'La 1.ª cuerda queda muda: el índice está muy adentro. Sácalo hasta que la yema sobresalga del mástil.'
      ],
      video: { titulo: 'Fa completo y Si menor: los dos acordes con cejilla que más vas a usar', minutos: 5, puntos: ['Fa como Mi mayor corrido un traste.', 'Si menor como La menor corrido dos trastes.', 'El orden: forma primero, cejilla después.', 'Revisión cuerda por cuerda.'], url: null }
    },
    {
      id: '3.03',
      bloque: 'cejilla',
      titulo: 'Formas móviles de Mi y de La',
      objetivo: 'Tocas acordes mayores con cejilla en forma de Mi y en forma de La en distintos trastes.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Una **forma móvil** es un acorde sin cuerdas al aire. Lo mueves por el mástil y cambia de nombre, pero no de color.' },
        { t: 'p', x: 'Hay dos formas básicas. La **forma de Mi** tiene la tónica en la 6.ª cuerda. La **forma de La** tiene la tónica en la 5.ª. Con las dos cubres cualquier acorde mayor en dos lugares del mástil.' },
        { t: 'tabla', cab: ['Forma', 'Tónica en', 'Traste 1', 'Traste 2', 'Traste 3'], filas: [['De Mi', '6.ª cuerda', 'Fa', 'Fa♯', 'Sol'], ['De La', '5.ª cuerda', 'Si♭', 'Si', 'Do']] },
        { t: 'fig', fig: { acordes: ['F', 'G_c', 'Bb', 'B'] }, pie: 'Fa y Sol en forma de Mi; Si♭ y Si en forma de La.' },
        { t: 'h', x: 'Cómo se hace la forma de La mayor' },
        { t: 'pasos', x: [
          'Cejilla con el índice desde la 5.ª cuerda.',
          'Pisa la 4.ª, la 3.ª y la 2.ª cuerda dos trastes más arriba. Puedes usar los dedos 2, 3 y 4, o una minicejilla con el dedo 3.',
          'La 1.ª cuerda la pisa el índice. Si con la minicejilla no suena, deja la 1.ª sin tocar cuando rasgueas; en el reto tiene que sonar, así que usa tres dedos.',
          'Apaga la 6.ª con la punta del índice.'
        ] },
        { t: 'oir', etiqueta: 'Fa, Sol, Si♭ y Si: el mismo color en cuatro lugares', suena: { progresion: ['F', 'G_c', 'Bb', 'B'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'tip', x: 'Para encontrar el traste, busca la tónica: Sol está en el traste 3 de la 6.ª cuerda; Do, en el traste 3 de la 5.ª.' }
      ],
      muestra: { texto: 'La mano se desliza sin despegar del todo los dedos. Fíjate en que la forma no cambia: solo cambia el traste.' },
      practica: { texto: 'Arma cada acorde, revisa cuerda por cuerda y deslízate al siguiente sin soltar la forma.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca en orden Sol (forma de Mi, traste 3), Si♭ (forma de La, traste 1), Si (forma de La, traste 2) y Fa (forma de Mi, traste 1), cuerda por cuerda.',
        criterio: 'Cuatro acordes limpios seguidos, con todas sus cuerdas sonando.',
        acordes: ['G_c', 'Bb', 'B', 'F'],
        racha: 4
      },
      errores: [
        'Confundes el traste: busca la tónica en la 6.ª (forma de Mi) o en la 5.ª (forma de La) antes de armar el acorde.',
        'En la forma de La suena la 6.ª: apágala con la punta del índice.',
        'Con minicejilla, la 1.ª queda muda: es normal. Al rasguear, déjala fuera; en el reto, que la revisa, usa tres dedos.'
      ],
      video: { titulo: 'Dos formas, doce acordes: la cejilla móvil', minutos: 5, puntos: ['Forma de Mi: tónica en la 6.ª.', 'Forma de La: tónica en la 5.ª.', 'Cómo encontrar cualquier acorde mayor.', 'Minicejilla o tres dedos.'], url: null }
    },
    {
      id: '3.04',
      bloque: 'cejilla',
      titulo: 'Menores y séptimas con cejilla',
      objetivo: 'Tocas acordes menores y menores séptima con cejilla en forma de Mi y de La.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Para pasar de mayor a menor basta mover una nota: la **tercera** baja un traste. En la forma de Mi, eso significa levantar un dedo y dejar que la cejilla pise esa cuerda; en la forma de La, el dedo de la 2.ª cuerda baja un traste.' },
        { t: 'tabla', cab: ['Forma', 'Mayor', 'Menor', 'Menor séptima'], filas: [['De Mi (tónica en la 6.ª)', 'Sol', 'Sol menor', 'Fa♯ menor séptima'], ['De La (tónica en la 5.ª)', 'Si', 'Si menor, Do menor, Do♯ menor', 'Si menor séptima']] },
        { t: 'fig', fig: { acordes: ['F#m', 'Gm', 'F#m7'] }, pie: 'Forma de Mi: en el menor la cejilla pisa la 3.ª cuerda; en el menor séptima también la 4.ª.' },
        { t: 'fig', fig: { acordes: ['Bm', 'Cm', 'C#m', 'Bm7'] }, pie: 'Forma de La: la 2.ª cuerda baja un traste; en el menor séptima, la 3.ª la pisa la cejilla.' },
        { t: 'pasos', x: [
          'Arma el mayor en forma de Mi. Levanta el dedo de la 3.ª cuerda: ya tienes el menor.',
          'Levanta además el meñique de la 4.ª: ya tienes el menor séptima.',
          'En la forma de La menor, el dedo 2 va en la 2.ª cuerda un traste más abajo que los dedos 3 y 4.',
          'Para el menor séptima en forma de La, levanta el dedo 4 de la 3.ª cuerda.'
        ] },
        { t: 'oir', etiqueta: 'Mayor, menor y menor séptima', suena: { progresion: ['G_c', 'Gm', 'F#m', 'F#m7'], bpm: 70, patron: 'D_D_D_D_' } },
        { t: 'tip', x: 'En los menores, la cejilla hace más trabajo: la 3.ª cuerda (forma de Mi) queda bajo el pliegue del índice. Gira más el dedo.' }
      ],
      muestra: { texto: 'Mira qué dedo se levanta en cada cambio. La cejilla no se mueve.' },
      practica: { texto: 'Toca cada serie mayor → menor → menor séptima en el mismo traste. Revisa la cuerda que acabas de liberar.', ajustes: { racha: 3 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Toca en orden Fa♯ menor, Sol menor, Fa♯ menor séptima, Do menor, Do♯ menor y Si menor séptima, cuerda por cuerda.',
        criterio: 'Seis acordes limpios seguidos, con todas sus cuerdas sonando.',
        acordes: ['F#m', 'Gm', 'F#m7', 'Cm', 'C#m', 'Bm7'],
        racha: 6
      },
      errores: [
        'En el menor en forma de Mi no suena la 3.ª: la cejilla no la pisa. Gira el índice hacia el borde.',
        'En el menor séptima sigues pisando la 4.ª con el meñique: levántalo; la séptima la da la cejilla.',
        'Confundes Do menor y Do♯ menor: Do menor tiene la cejilla en el traste 3; Do♯ menor, en el 4.'
      ],
      video: { titulo: 'De mayor a menor con un solo dedo', minutos: 4, puntos: ['Dónde está la tercera en cada forma.', 'Menor séptima: dejar que la cejilla trabaje.', 'Seis acordes nuevos sin aprender formas nuevas.'], url: null }
    },

    // ═════════════════════════ PUNTEO Y ESCALAS ═════════════════════════
    {
      id: '3.05',
      bloque: 'punteo',
      titulo: 'Punteo alternado con púa',
      objetivo: 'Punteas con púa abajo y arriba sin perder el tiempo a 80 ppm en corcheas.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'El **punteo alternado** es tocar una nota con la púa hacia abajo y la siguiente hacia arriba, siempre. La mano derecha se mueve como un péndulo.' },
        { t: 'p', x: 'Importa porque duplica tu velocidad sin esfuerzo y mantiene el tiempo parejo. Todos los solos, riffs y escalas de este nivel lo usan.' },
        { t: 'fig', fig: { guitarra: 'pua' }, pie: 'Púa entre el pulgar y el lado del índice. Solo asoma la punta.' },
        { t: 'pasos', x: [
          'Sujeta la púa con poca punta afuera, unos 2 milímetros.',
          'Apoya el borde de la mano en el puente para tener un punto fijo.',
          'Mueve la muñeca, no el codo. El movimiento es corto: la púa apenas cruza la cuerda.',
          'Abajo en el tiempo, arriba en el «y». Cuenta en voz alta: «uno y dos y».',
          'Al cambiar de cuerda, no rompas la alternancia aunque la púa tenga que saltar.'
        ] },
        { t: 'p', x: 'El ejercicio se llama **araña**: cuatro notas seguidas por cuerda, un dedo por traste, del 5 al 8. Subes a la 1.ª cuerda y bajas.' },
        { t: 'fig', fig: { tab: '6-5/0.5 6-6/0.5 6-7/0.5 6-8/0.5 5-5/0.5 5-6/0.5 5-7/0.5 5-8/0.5' }, pie: 'Así empieza la araña: dedos 1, 2, 3 y 4, púa abajo-arriba-abajo-arriba.' },
        { t: 'oir', etiqueta: 'La araña a 80 ppm', suena: { notas: ARANA, bpm: 80 } },
        { t: 'tip', x: 'Deja cada dedo pisando hasta que lo necesites en la siguiente cuerda. Así la mano izquierda no salta.' }
      ],
      muestra: { texto: 'Mira la púa: nunca hace dos golpes seguidos en la misma dirección.' },
      practica: { texto: 'Empieza a 60 ppm. Sube de 5 en 5 cuando salga limpia dos veces seguidas.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la araña completa, subiendo y bajando, en corcheas con punteo alternado.',
        criterio: '85 % de las 48 notas correctas y a tiempo a 80 ppm, con ±0,08 s de margen.',
        notas: ARANA,
        bpm: 80,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'La araña',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Al cambiar de cuerda haces dos golpes abajo: sigue la alternancia aunque la púa cruce por fuera.',
        'Te adelantas en la 1.ª cuerda: es la más fácil y la mano corre. Cuenta en voz alta.',
        'Mueves todo el brazo: apoya la mano en el puente y mueve solo la muñeca.'
      ],
      video: { titulo: 'Punteo alternado: la araña de cuatro dedos', minutos: 4, puntos: ['Cómo sujetar la púa.', 'Abajo en el tiempo, arriba en el «y».', 'Cambiar de cuerda sin romper la alternancia.', 'Subir el metrónomo de 5 en 5.'], url: null }
    },
    {
      id: '3.06',
      bloque: 'punteo',
      titulo: 'Escala mayor en una posición',
      objetivo: 'Tocas la escala de Sol mayor en dos octavas sin mover la mano, a 80 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'La **escala mayor** tiene siete notas: Do, Re, Mi, Fa, Sol, La, Si en Do mayor. Su orden de distancias es tono, tono, semitono, tono, tono, tono, semitono.' },
        { t: 'p', x: 'Es la base de casi todas las melodías y de los acordes de una tonalidad. Tocarla en una **posición** quiere decir sin mover la mano: un dedo por traste.' },
        { t: 'fig', fig: { escala: { tonica: 'G', tipo: 'mayor', desde: 2, hasta: 5 } }, pie: 'Sol mayor en la posición II: el índice cuida el traste 2 y el meñique, el 5.' },
        { t: 'pasos', x: [
          'Pon la mano con el índice en el traste 2. El dedo 2 cae en el 3, el 3 en el 4 y el meñique en el 5.',
          'Empieza en la tónica: 6.ª cuerda, traste 3, dedo 2.',
          'Cada traste tiene su dedo. No estires ni cambies de posición.',
          'Sube hasta el Sol de la 1.ª cuerda, traste 3, y baja por el mismo camino.',
          'Usa punteo alternado en toda la escala.'
        ] },
        { t: 'fig', fig: { tab: '6-3 6-5 5-2 5-3 5-5 4-2 4-4 4-5 3-2 3-4 3-5 2-3 2-5 1-2 1-3' }, pie: 'Subida de dos octavas: Sol La Si Do Re Mi Fa♯ Sol La Si Do Re Mi Fa♯ Sol.' },
        { t: 'oir', etiqueta: 'Sol mayor, subida y bajada', suena: { notas: SOL_MAYOR, bpm: 80 } },
        { t: 'tip', x: 'Canta los nombres mientras tocas. En pocos días reconoces dónde está cada nota de Sol mayor en el mástil.' }
      ],
      muestra: { texto: 'La mano izquierda no se desplaza. Mira cómo el meñique trabaja tanto como el índice.' },
      practica: { texto: 'Sube y baja a 60 ppm. Cuando salga dos veces sin error, prueba a 70 ppm.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la escala de Sol mayor en la posición II, subiendo y bajando, en corcheas.',
        criterio: '85 % de las 29 notas correctas y a tiempo a 80 ppm, con ±0,08 s de margen.',
        notas: SOL_MAYOR,
        bpm: 80,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Sol mayor en dos octavas',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Tocas Fa en lugar de Fa♯: en Sol mayor el Fa siempre va sostenido (4.ª cuerda, traste 4; 1.ª cuerda, traste 2).',
        'Corres la mano en la 2.ª cuerda: el Re va en el traste 3 con el dedo 2, no con el índice.',
        'El meñique no suena: arquéalo y pisa con la punta, cerca del traste.'
      ],
      video: { titulo: 'La escala mayor sin mover la mano', minutos: 4, puntos: ['Tono, tono, semitono: la receta de la escala mayor.', 'Un dedo por traste en la posición II.', 'Subir y bajar con punteo alternado.'], url: null }
    },
    {
      id: '3.07',
      bloque: 'punteo',
      titulo: 'Las cinco posiciones de la pentatónica',
      objetivo: 'Tocas la posición 2 de la pentatónica de La menor, subiendo y bajando, a 90 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La pentatónica menor de La tiene cinco notas: La, Do, Re, Mi, Sol. Ya conoces la **posición 1**, en los trastes 5 a 8. Pero esas mismas cinco notas cubren todo el mástil en **cinco posiciones** encadenadas.' },
        { t: 'p', x: 'Cada posición empieza donde termina la anterior: la nota más aguda de una es la más grave de la siguiente. Conocerlas te deja tocar en todo el mástil sin perderte.' },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 5, hasta: 8 } }, pie: 'Posición 1, trastes 5 a 8: arranca en el La de la 6.ª cuerda. Es la que ya conoces.' },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 7, hasta: 10 } }, pie: 'Posición 2, trastes 7 a 10: arranca en el Do de la 6.ª cuerda, traste 8.' },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 9, hasta: 13 } }, pie: 'Posición 3, trastes 9 a 13: arranca en el Re de la 6.ª cuerda, traste 10.' },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 12, hasta: 15 } }, pie: 'Posición 4, trastes 12 a 15: arranca en el Mi de la 6.ª cuerda, traste 12.' },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 2, hasta: 5 } }, pie: 'Posición 5, trastes 2 a 5: arranca en el Sol de la 6.ª cuerda, traste 3. Se repite una octava arriba, en los trastes 14 a 17.' },
        { t: 'pasos', x: [
          'Posición 2: dedo 2 en la 6.ª cuerda, traste 8, y meñique en el 10.',
          'En la 3.ª cuerda, la forma se corre: trastes 7 y 9. En la 2.ª vuelve a 8 y 10.',
          'Sube hasta la 1.ª cuerda, traste 10, y baja por el mismo camino.',
          'Para enlazar: termina la posición 1 en la 1.ª cuerda, traste 8, y desliza al 10. Ya estás en la 2.'
        ] },
        { t: 'oir', etiqueta: 'Posición 2, subida y bajada', suena: { notas: PENTA_POS2, bpm: 90 } }
      ],
      muestra: { texto: 'Mira el cambio de forma en la 3.ª cuerda: es el punto donde más se equivoca la mano.' },
      practica: { texto: 'Toca la posición 2 a 70 ppm. Después alterna una vuelta de la 1 y una de la 2.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la posición 2 de la pentatónica de La menor, subiendo y bajando, en corcheas con punteo alternado.',
        criterio: '85 % de las 23 notas correctas y a tiempo a 90 ppm, con ±0,08 s de margen.',
        notas: PENTA_POS2,
        bpm: 90,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Pentatónica de La menor, posición 2',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'En la 3.ª cuerda pisas 7 y 10: la forma se corre a 7 y 9. Es la nota Mi, no Fa.',
        'Empiezas en el La del traste 5: la posición 2 arranca en el Do del traste 8.',
        'Pierdes el tiempo al bajar: la bajada suele correrse. Cuenta en voz alta.'
      ],
      video: { titulo: 'La pentatónica en todo el mástil: cinco posiciones', minutos: 6, puntos: ['Las cinco notas que se repiten.', 'Cómo se encadenan las posiciones.', 'La posición 2 a fondo.', 'Enlazar la 1 y la 2 con un slide.'], url: null }
    },
    {
      id: '3.08',
      bloque: 'punteo',
      titulo: 'La escala de blues',
      objetivo: 'Tocas la escala de blues de La en la posición 1 a 90 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'La **escala de blues** es la pentatónica menor con una nota más: la **quinta disminuida**, la «nota triste» del blues. En La es el Mi♭.' },
        { t: 'p', x: 'Esa nota da el color del blues y del rock. Se usa de paso, casi nunca para terminar una frase.' },
        { t: 'tabla', cab: ['Pentatónica de La', 'Escala de blues de La'], filas: [['La Do Re Mi Sol', 'La Do Re **Mi♭** Mi Sol']] },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'blues', desde: 5, hasta: 8 } }, pie: 'Las notas nuevas: 5.ª cuerda, traste 6, y 3.ª cuerda, traste 8.' },
        { t: 'pasos', x: [
          'Toca la posición 1 de la pentatónica, que ya conoces.',
          'En la 5.ª cuerda agrega el traste 6 con el dedo 2, entre el 5 y el 7.',
          'En la 3.ª cuerda agrega el traste 8 con el meñique, después del 7.',
          'Sube y baja con punteo alternado.'
        ] },
        { t: 'oir', etiqueta: 'Escala de blues de La', suena: { notas: BLUES_LA, bpm: 90 } },
        { t: 'tip', x: 'Prueba la diferencia: toca Re–Mi♭–Mi en la 5.ª cuerda. Ese roce cromático es el sonido del blues.' }
      ],
      muestra: { texto: 'Escucha cómo el Mi♭ suena de paso y resuelve en el Mi o en el Re.' },
      practica: { texto: 'Sube y baja a 70 ppm. Luego toca solo Re–Mi♭–Mi en las dos cuerdas.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la escala de blues de La en la posición 1, subiendo y bajando, en corcheas.',
        criterio: '85 % de las 27 notas correctas y a tiempo a 90 ppm, con ±0,08 s de margen.',
        notas: BLUES_LA,
        bpm: 90,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Escala de blues de La',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Agregas el Mi♭ en la cuerda equivocada: va en la 5.ª (traste 6) y en la 3.ª (traste 8).',
        'Usas el dedo 3 para el traste 6: usa el 2 y deja el 3 para el 7.',
        'Te quedas en el Mi♭ al final de una frase: es una nota de paso, resuélvela.'
      ],
      video: { titulo: 'La escala de blues: una nota que lo cambia todo', minutos: 3, puntos: ['Pentatónica más quinta disminuida.', 'Dónde está el Mi♭ en la posición 1.', 'Usarla de paso, no de llegada.'], url: null }
    },

    // ═════════════════════════ TÉCNICAS DE MANO IZQUIERDA ═════════════════════════
    {
      id: '3.09',
      bloque: 'tecnicas',
      titulo: 'Ligados: hammer-on y pull-off',
      objetivo: 'Haces un pull-off del traste 8 al 5 en la 2.ª cuerda y suenan las dos notas con un solo golpe de púa.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'Un **ligado** hace sonar una segunda nota sin volver a tocar la cuerda. El **hammer-on** (martillo) sube: golpeas la cuerda con un dedo. El **pull-off** baja: levantas el dedo tirando un poco de la cuerda.' },
        { t: 'p', x: 'Los ligados hacen que las frases suenen fluidas, como habladas. En tablatura se marcan con **h** y **p**: 2-5h8 o 2-8p5.' },
        { t: 'h', x: 'Hammer-on' },
        { t: 'pasos', x: [
          'Pisa la 2.ª cuerda en el traste 5 con el índice y tócala.',
          'Sin volver a tocar, deja caer el meñique con fuerza sobre el traste 8, como un martillo.',
          'Golpea con la punta y justo detrás del traste. Las dos notas deben sonar igual de fuerte.'
        ] },
        { t: 'h', x: 'Pull-off' },
        { t: 'pasos', x: [
          'Pisa a la vez el traste 5 (índice) y el 8 (meñique) en la 2.ª cuerda. Toca la cuerda.',
          'Retira el meñique hacia abajo, hacia el piso, como si pellizcaras la cuerda.',
          'El índice queda firme en el traste 5 para que esa nota suene.'
        ] },
        { t: 'fig', fig: { tab: '2-5/0.5 2-8/0.5 2-8/0.5 2-5/0.5' }, pie: 'Hammer-on 5 → 8 y pull-off 8 → 5. Un golpe de púa por cada pareja.' },
        { t: 'oir', etiqueta: 'Hammer-on y pull-off', suena: { notas: '2-5/0.5 2-8/0.5 r/1 2-8/0.5 2-5/0.5 r/1', bpm: 70 } },
        { t: 'tip', x: 'El pull-off no es levantar el dedo: es tirar de la cuerda. Si la segunda nota casi no suena, tira un poco más.' }
      ],
      muestra: { texto: 'Escucha: un solo ataque de púa y dos notas. El volumen de la segunda casi iguala al de la primera.' },
      practica: { texto: 'Empieza por el hammer-on 2-5 → 2-8, que es más fácil. Luego pasa al pull-off.', ajustes: { desde: '2-5', hasta: '2-8' } },
      reto: {
        comprobador: 'tecnica',
        tipo: 'ligado',
        consigna: 'Haz un pull-off en la 2.ª cuerda del traste 8 al 5, con un solo golpe de púa, cinco veces.',
        criterio: 'Cinco pull-offs en los que suenan las dos notas afinadas con un solo ataque.',
        desde: '2-8',
        hasta: '2-5',
        repeticiones: 5
      },
      errores: [
        'La segunda nota no suena: en el hammer-on golpea más rápido; en el pull-off tira de la cuerda hacia abajo.',
        'Suena una cuerda vecina en el pull-off: tira menos fuerte o apaga la 1.ª cuerda con la punta del índice.',
        'Vuelves a tocar con la púa: deja quieta la mano derecha después del primer golpe.'
      ],
      video: { titulo: 'Hammer-on y pull-off: dos notas, un golpe', minutos: 4, puntos: ['El martillo: velocidad, no fuerza.', 'El pull-off es un pellizco.', 'Cómo se escriben: h y p.', 'Ejercicio de ligados en la 2.ª cuerda.'], url: null }
    },
    {
      id: '3.10',
      bloque: 'tecnicas',
      titulo: 'El slide',
      objetivo: 'Deslizas un dedo de un traste a otro y la nota de llegada suena clara.',
      minutos: 15,
      ensena: [
        { t: 'p', x: 'El **slide** (deslizamiento) es mover el dedo por la cuerda sin soltarla, de un traste a otro. Suena como una voz que sube o baja.' },
        { t: 'p', x: 'Sirve para cambiar de posición sin cortar el sonido y para dar expresión. En tablatura se marca con **/** (sube) o **\\** (baja): 4-5/7.' },
        { t: 'pasos', x: [
          'Pisa la 4.ª cuerda en el traste 5 con el dedo 3 y tócala.',
          'Mantén la presión justa: ni tanta que frene, ni tan poca que la nota se apague.',
          'Desliza hasta el traste 7 sin soltar. Llega justo detrás del traste.',
          'Al llegar, deja de mover el dedo: la nota de llegada tiene que quedarse quieta y afinada.'
        ] },
        { t: 'fig', fig: { tab: '4-5/1 4-7/2' }, pie: 'Slide de Sol a La en la 4.ª cuerda.' },
        { t: 'oir', etiqueta: 'Slide 5 → 7', suena: { notas: '4-5/1 4-7/2 r/1 4-5/1 4-7/2', bpm: 70 } },
        { t: 'tip', x: 'Mira el traste de llegada, no el de salida. Los ojos guían la mano.' }
      ],
      muestra: { texto: 'Fíjate en que el dedo no se levanta y en que la nota final queda quieta.' },
      practica: { texto: 'Haz slides de ida y vuelta 5 → 7 → 5 sin volver a tocar la cuerda.', ajustes: { repeticiones: 3 } },
      reto: {
        comprobador: 'tecnica',
        tipo: 'slide',
        consigna: 'Haz un slide en la 4.ª cuerda del traste 5 al 7, con un solo golpe de púa, cinco veces.',
        criterio: 'Cinco slides en los que la nota de llegada suena afinada y sostenida.',
        desde: '4-5',
        hasta: '4-7',
        repeticiones: 5
      },
      errores: [
        'La nota se apaga en el camino: aumenta un poco la presión del dedo.',
        'Te pasas del traste 7: mira el traste de llegada y frena antes.',
        'Suena desafinada al llegar: termina justo detrás del traste, no en la mitad de la casilla.'
      ],
      video: { titulo: 'Slide: cómo deslizar sin perder la nota', minutos: 3, puntos: ['La presión justa.', 'Mirar el traste de llegada.', 'Slide para cambiar de posición.'], url: null }
    },
    {
      id: '3.11',
      bloque: 'tecnicas',
      titulo: 'El bend',
      objetivo: 'Estiras una cuerda un tono hasta la nota exacta y la sostienes afinada.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'El **bend** es empujar la cuerda hacia un lado para subir su afinación. Un **bend de tono** sube dos trastes: en la 3.ª cuerda, traste 7 (Re), llegas al sonido del traste 9 (Mi).' },
        { t: 'p', x: 'Es la técnica más expresiva del blues y del rock: la guitarra «canta». Lo difícil no es empujar, es **llegar afinado**. En tablatura se marca con **b**: 3-7b9.' },
        { t: 'fig', fig: { tab: '3-9/2 r/1 3-7/2' }, pie: 'Primero toca el traste 9 para oír la nota de llegada. Luego haz el bend desde el 7.' },
        { t: 'pasos', x: [
          'Toca la 3.ª cuerda traste 9 y escucha bien esa nota: es tu objetivo.',
          'Pon el dedo 3 en el traste 7 y apóyalo con los dedos 1 y 2 detrás, en la misma cuerda.',
          'Engancha el pulgar sobre el borde del mástil como palanca.',
          'Empuja la cuerda hacia arriba (hacia la 4.ª) girando la muñeca, como quien gira una perilla. Los dedos no empujan solos.',
          'Detente cuando suene igual que el traste 9 y sostén la nota.'
        ] },
        { t: 'oir', etiqueta: 'La nota objetivo y el bend', suena: { notas: '3-9/2 r/1 3-7/0.5 3-9/2.5', bpm: 70 } },
        { t: 'tip', x: 'En guitarra clásica, con cuerdas de nailon, el bend cuesta más: haz medio tono (un traste) y ve subiendo.' }
      ],
      muestra: { texto: 'Mira la muñeca: gira, y los tres dedos suben juntos.' },
      practica: { texto: 'Alterna: toca el traste 9, luego haz el bend desde el 7 y compara. Usa el afinador si dudas.', ajustes: { repeticiones: 3 } },
      reto: {
        comprobador: 'tecnica',
        tipo: 'bend',
        consigna: 'Haz un bend de tono en la 3.ª cuerda desde el traste 7 hasta la altura del traste 9 y sostenlo, cinco veces.',
        criterio: 'Cinco bends que llegan a la nota Mi afinada y la sostienen.',
        desde: '3-7',
        hasta: '3-9',
        repeticiones: 5
      },
      errores: [
        'Te quedas corto: la nota suena baja. Gira más la muñeca y compara con el traste 9.',
        'Empujas solo con el dedo 3: apóyalo con el 1 y el 2 y usa la muñeca.',
        'La cuerda se escapa por debajo de los dedos: empuja hacia arriba (hacia el techo), no hacia el piso.'
      ],
      video: { titulo: 'Bend afinado: que la guitarra cante', minutos: 5, puntos: ['Escuchar primero la nota objetivo.', 'Tres dedos y la muñeca.', 'El pulgar como palanca.', 'Medio tono y tono.'], url: null }
    },
    {
      id: '3.12',
      bloque: 'tecnicas',
      titulo: 'El vibrato',
      objetivo: 'Haces vibrar una nota larga con un vaivén parejo y controlado.',
      minutos: 15,
      ensena: [
        { t: 'p', x: 'El **vibrato** es mover la afinación de una nota hacia arriba y hacia abajo, muchas veces y rápido. Es como el temblor de la voz de un cantante al sostener una nota.' },
        { t: 'p', x: 'Le da vida a las notas largas. Un buen vibrato es **parejo**: siempre la misma amplitud y la misma velocidad. En tablatura se marca con **~**.' },
        { t: 'pasos', x: [
          'Pisa la 4.ª cuerda en el traste 7 con el dedo 3, apoyado por el 2.',
          'Toca la nota y déjala sonar.',
          'Haz pequeños bends que suben y vuelven, girando la muñeca, unas cinco veces por segundo.',
          'Vuelve siempre a la afinación de partida. El vibrato sube y regresa, no se queda arriba.'
        ] },
        { t: 'fig', fig: { tab: '4-7/4' }, pie: 'Nota larga en la 4.ª cuerda, traste 7 (La): ahí haces el vibrato.' },
        { t: 'oir', etiqueta: 'Nota sin vibrato y con vibrato', suena: { notas: '4-7/3 r/1 4-7/4', bpm: 70 } },
        { t: 'tip', x: 'En guitarra clásica se usa un vibrato distinto: mueves el dedo a lo largo de la cuerda, hacia el puente y hacia el clavijero.' }
      ],
      muestra: { texto: 'Escucha el ritmo del vibrato: parejo, como un latido rápido.' },
      practica: { texto: 'Haz vibrato a tiempo: dos movimientos por pulso a 60 ppm, luego más rápido.', ajustes: { repeticiones: 3 } },
      reto: {
        comprobador: 'tecnica',
        tipo: 'vibrato',
        consigna: 'Toca la 4.ª cuerda en el traste 7 y sostén la nota con vibrato, cinco veces.',
        criterio: 'Cinco notas con vibrato parejo que vuelve a la afinación de partida.',
        desde: '4-7',
        repeticiones: 5
      },
      errores: [
        'El vibrato es irregular: practícalo con metrónomo, dos movimientos por pulso.',
        'La nota queda desafinada hacia arriba: el vibrato sube y vuelve a la nota real.',
        'Mueves el dedo sin girar la muñeca: el movimiento sale del antebrazo.'
      ],
      video: { titulo: 'Vibrato: la firma de cada guitarrista', minutos: 3, puntos: ['Vibrato de muñeca y vibrato clásico.', 'Amplitud y velocidad parejas.', 'Practicarlo con metrónomo.'], url: null }
    },
    {
      id: '3.13',
      bloque: 'tecnicas',
      titulo: 'Armónicos naturales',
      objetivo: 'Haces sonar el armónico natural del traste 12 en la 3.ª cuerda.',
      minutos: 15,
      ensena: [
        { t: 'p', x: 'Un **armónico natural** es un sonido de campana que sale al tocar la cuerda apenas rozándola en un punto exacto. No pisas la cuerda: solo la rozas encima del traste.' },
        { t: 'p', x: 'Sirven para afinar, para adornar finales y en muchas piezas clásicas. En tablatura se marcan con **<12>** o con la abreviatura **Arm.**' },
        { t: 'pasos', x: [
          'Pon la yema del dedo 3 sobre la 3.ª cuerda, justo encima del traste 12 (sobre el metal, no en la casilla).',
          'Solo apoya el dedo, sin hundir la cuerda.',
          'Toca la cuerda con la púa cerca del puente.',
          'Retira el dedo izquierdo justo después del golpe. Suena una campana.'
        ] },
        { t: 'tabla', cab: ['Traste', 'Facilidad', 'Sonido'], filas: [['12', 'El más fácil', 'Una octava arriba de la cuerda al aire'], ['7', 'Medio', 'Una octava y una quinta arriba'], ['5', 'Medio', 'Dos octavas arriba']] },
        { t: 'fig', fig: { diapason: ['4-12', '3-12', '2-12', '4-7', '3-7', '2-7'], etiquetas: false }, pie: 'Los puntos marcan dónde apoyar el dedo: encima del traste.' },
        { t: 'oir', etiqueta: 'Armónico del traste 12 en la 3.ª cuerda (suena como el Sol del traste 12)', suena: { notas: '3-12/2 r/1 3-12/2', bpm: 70 } },
        { t: 'tip', x: 'Si suena apagado, el dedo está fuera del punto. Muévelo un milímetro hacia el traste 12 exacto.' }
      ],
      muestra: { texto: 'Mira: el dedo izquierdo solo toca, y se levanta enseguida.' },
      practica: { texto: 'Busca el armónico del traste 12 en las seis cuerdas. Después prueba los del 7 y el 5.', ajustes: { repeticiones: 3 } },
      reto: {
        comprobador: 'tecnica',
        tipo: 'armonico',
        consigna: 'Haz sonar el armónico natural de la 3.ª cuerda en el traste 12, cinco veces.',
        criterio: 'Cinco armónicos claros con la nota Sol, una octava arriba de la cuerda al aire.',
        desde: '3-12',
        repeticiones: 5
      },
      errores: [
        'Suena una nota pisada: no hundas la cuerda, solo apoya la yema.',
        'Suena apagado: el dedo está en la casilla. Ponlo justo encima del metal del traste.',
        'Se corta enseguida: levanta el dedo izquierdo apenas suene el golpe.'
      ],
      video: { titulo: 'Armónicos naturales: el sonido de campana', minutos: 3, puntos: ['Tocar encima del traste, sin pisar.', 'Trastes 12, 7 y 5.', 'Levantar el dedo a tiempo.'], url: null }
    },
    {
      id: '3.14',
      bloque: 'tecnicas',
      titulo: 'Lee tablatura con técnicas',
      objetivo: 'Lees en una tablatura los signos de ligados, slides, bends, vibrato, armónicos y palm mute.',
      minutos: 15,
      ensena: [
        { t: 'p', x: 'Ya lees tablatura: cada línea es una cuerda y cada número un traste. Ahora agregas los **signos de técnica**, que dicen cómo tocar cada nota.' },
        { t: 'tabla', cab: ['Signo', 'Técnica', 'Ejemplo'], filas: [
          ['h', 'Hammer-on', '5h7'],
          ['p', 'Pull-off', '8p5'],
          ['/ y \\', 'Slide hacia arriba o hacia abajo', '5/7, 7\\5'],
          ['b', 'Bend (el número final es la nota de llegada)', '7b9'],
          ['r', 'Soltar el bend', '7b9r7'],
          ['~', 'Vibrato', '7~'],
          ['<12>', 'Armónico natural', '<12>'],
          ['PM', 'Palm mute', 'PM - - -'],
          ['x', 'Nota apagada (sin altura)', 'x']
        ] },
        { t: 'fig', fig: { tab: '3-5/0.5 3-7/0.5 2-5/0.5 2-8/0.5 2-8/0.5 2-5/0.5 3-7/1' }, pie: 'Una frase con hammer-on (3-5h7) y pull-off (2-8p5).' },
        { t: 'pasos', x: [
          'Lee primero los números: qué cuerda y qué traste.',
          'Después lee los signos entre números: unen dos notas con un solo golpe.',
          'Lee lo que va encima o debajo (PM, ~): afecta a varias notas.',
          'Toca despacio y compara con el audio.'
        ] },
        { t: 'oir', etiqueta: 'La frase del ejemplo', suena: { notas: '3-5/0.5 3-7/0.5 2-5/0.5 2-8/0.5 2-8/0.5 2-5/0.5 3-7/1', bpm: 70 } }
      ],
      practica: {
        texto: 'Lee cada pregunta y toca el ejemplo en tu guitarra antes de responder.',
        ajustes: {
          preguntas: [
            { p: 'En la 3.ª cuerda ves «7h9». ¿Cuántos golpes de púa das?', op: ['Uno: el 9 sale al golpear con el dedo', 'Dos: uno para el 7 y otro para el 9', 'Ninguno: las dos notas salen con el dedo'], ok: 0, por: 'La h es hammer-on: tocas el 7 con la púa y el 9 suena al golpear la cuerda con un dedo de la mano izquierda. Es un solo golpe de púa.' },
            { p: 'En la 2.ª cuerda ves «8b10r8». ¿Qué haces?', op: ['Pisas el 10, estiras la cuerda y vuelves al 8', 'Tocas el 8, el 10 y el 8 con tres golpes de púa', 'Estiras la cuerda en el 8 hasta el 10 y la sueltas'], ok: 2, por: 'La b es bend y la r es soltarlo: pisas el 8, empujas hasta que suene como el 10 y devuelves la cuerda a su lugar, todo con un golpe.' },
            { p: 'En la 1.ª cuerda ves «10\\8». ¿Qué haces?', op: ['Tocas el 10 y tiras del dedo hacia el 8', 'Tocas el 10 y deslizas el dedo hasta el 8', 'Tocas el 10 y luego el 8 con otro golpe'], ok: 1, por: 'La barra invertida es un slide hacia abajo: el dedo baja del 10 al 8 sin soltar la cuerda, con un solo golpe de púa.' },
            { p: 'Al final de una frase ves «12~» en la 2.ª cuerda. ¿Qué haces?', op: ['Sostienes el 12 y mueves su afinación', 'Tocas el 12 como armónico natural', 'Tocas el 12 y lo apagas enseguida'], ok: 0, por: 'La línea ondulada es vibrato: mientras la nota suena, mueves la cuerda para que la afinación suba y vuelva.' },
            { p: 'En la 5.ª cuerda ves «12» y luego «<12>». ¿Qué cambia en la segunda nota?', op: ['La pisas con más fuerza contra el traste', 'Haces un bend pequeño en el traste 12', 'Apoyas el dedo sobre el traste, sin pisar'], ok: 2, por: 'Los signos < > marcan un armónico natural: solo rozas la cuerda encima del traste 12, sin hundirla.' },
            { p: 'Sobre unas notas de la 5.ª cuerda al aire ves «PM - - -». ¿Cómo las tocas?', op: ['Con los dedos de la izquierda rozando la cuerda', 'Con el borde de la palma derecha junto al puente', 'Con la púa, golpeando más suave que antes'], ok: 1, por: 'PM es palm mute: el borde de la palma derecha se apoya sobre las cuerdas, junto al puente, mientras dura la línea de guiones.' },
            { p: 'En la 3.ª cuerda ves «7p5». ¿Qué haces después del golpe de púa?', op: ['Das otro golpe de púa en el traste 5', 'Deslizas el dedo del 7 hasta el 5', 'Tiras del dedo del 7 y suena el 5'], ok: 2, por: 'La p es pull-off: con el 5 ya pisado, tocas el 7 y tiras del dedo de ese traste para que suene el 5 sin otro golpe.' }
          ]
        }
      },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde qué técnica indica cada signo de la tablatura.',
        criterio: 'Al menos 6 de 7 respuestas correctas.',
        minimo: 6,
        preguntas: [
          { p: 'En la 2.ª cuerda ves «5h8». ¿Qué haces?', op: ['Tocas el 5 y golpeas el 8 con el dedo', 'Tocas el 5 y el 8 con dos golpes de púa', 'Deslizas el dedo del 5 al 8 sin soltar'], ok: 0, por: 'La h es hammer-on: la segunda nota sale golpeando con el dedo.' },
          { p: 'En la 3.ª cuerda ves «7b9». ¿Qué haces?', op: ['Pisas directamente el 9 y tocas esa nota', 'Estiras la cuerda en el 7 hasta oír el 9', 'Deslizas el dedo del 7 al 9 sin soltar'], ok: 1, por: 'La b es bend: pisas el 7 y empujas hasta la altura del 9.' },
          { p: '¿Qué indica «5/7»?', op: ['Hammer-on del 5 al 7', 'Tocar el 5 y el 7 a la vez', 'Slide del 5 al 7 sin soltar'], ok: 2, por: 'La barra inclinada es un slide; hacia arriba si va del número menor al mayor.' },
          { p: 'Sobre una nota larga ves «~~~». ¿Qué significa?', op: ['Hacer vibrato en la nota', 'Tocar la nota muy suave', 'Repetir la nota varias veces'], ok: 0, por: 'La línea ondulada es vibrato: la afinación sube y vuelve mientras la nota suena.' },
          { p: 'En la 4.ª cuerda ves «<12>». ¿Qué haces?', op: ['Pisas el traste 12 con fuerza', 'Apoyas el dedo sobre el traste 12', 'Haces cejilla en el traste 12'], ok: 1, por: 'Los signos < > marcan un armónico natural: solo apoyas el dedo sobre el traste.' },
          { p: 'Debajo de unas notas de la 6.ª al aire dice «PM - - -». ¿Qué haces?', op: ['Las tocas con los dedos, sin púa', 'Las apagas con el borde de la palma', 'Las tocas lo más fuerte posible'], ok: 1, por: 'PM es palm mute: la palma derecha se apoya sobre las cuerdas junto al puente.' },
          { p: '¿Qué indica «8p5» en la 2.ª cuerda?', op: ['Pull-off del 8 al 5', 'Slide del 8 al 5', 'Hammer-on del 8 al 5'], ok: 0, por: 'La p es pull-off: pisas los dos trastes, tocas la cuerda y tiras del dedo del traste 8.' }
        ]
      },
      errores: [
        'Tocas dos veces con la púa en un ligado: h, p y / unen notas; solo hay un golpe.',
        'En un bend pisas el traste final: el número después de la b es la nota que debes alcanzar, no donde se pisa.'
      ],
      video: { titulo: 'Cómo leer tablatura de solos', minutos: 4, puntos: ['h, p, / y b.', 'Vibrato, armónicos y palm mute.', 'Leer una frase completa paso a paso.'], url: null }
    },

    // ═════════════════════════ RIFFS Y SOLOS ═════════════════════════
    {
      id: '3.15',
      bloque: 'riffs',
      titulo: 'Palm mute con púa',
      objetivo: 'Apagas con la palma la 6.ª cuerda al aire y las notas suenan cortas y con altura.',
      minutos: 15,
      ensena: [
        { t: 'p', x: 'Ya usaste el **palm mute** para rasguear. En los riffs se usa en notas sueltas: la palma derecha descansa sobre las cuerdas, justo donde salen del puente, y la púa toca con golpes abajo.' },
        { t: 'p', x: 'Importa porque da el sonido seco y percusivo de los riffs. La clave es que la nota se oiga corta pero **con altura**: si apagas demasiado, solo queda un golpe sin nota.' },
        { t: 'fig', fig: { guitarra: 'mano-derecha' }, pie: 'El borde de la palma toca las cuerdas sobre el puente, no delante de él.' },
        { t: 'pasos', x: [
          'Apoya el borde de la mano derecha sobre la 6.ª cuerda, justo encima del puente.',
          'Toca la 6.ª al aire con golpes abajo, en corcheas.',
          'Si la nota no tiene altura, corre la palma hacia el puente. Si suena abierta, córrela hacia el mástil.',
          'Mantén la palma quieta: solo se mueve la muñeca.'
        ] },
        { t: 'fig', fig: { tab: '6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5' }, pie: 'PM - - - - - - - : ocho corcheas apagadas en la 6.ª al aire.' },
        { t: 'oir', etiqueta: 'Mi grave con palm mute en corcheas', suena: { notas: '6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5 6-0/0.5', bpm: 90 } },
        { t: 'tip', x: 'Los golpes abajo suenan más parejos con palm mute. En riffs rápidos se usa solo púa abajo.' }
      ],
      muestra: { texto: 'Mira dónde cae la palma y escucha: la nota es corta, pero se reconoce el Mi.' },
      practica: { texto: 'Toca corcheas en la 6.ª al aire con palm mute a 70 ppm. Busca el punto exacto de la palma.', ajustes: { repeticiones: 3 } },
      reto: {
        comprobador: 'tecnica',
        tipo: 'palm',
        consigna: 'Toca la 6.ª cuerda al aire con palm mute, cinco veces: notas cortas, apagadas y con altura.',
        criterio: 'Cinco notas apagadas con la palma, cortas y reconocibles como Mi.',
        desde: '6-0',
        repeticiones: 5
      },
      errores: [
        'Solo suena un golpe sin nota: la palma está muy adentro. Córrela hacia el puente.',
        'La nota suena abierta: la palma no toca la cuerda. Apóyala un poco más.',
        'La palma se mueve con la púa: déjala fija y mueve solo la muñeca.'
      ],
      video: { titulo: 'Palm mute en riffs: corto, pero con nota', minutos: 3, puntos: ['Dónde va la palma.', 'El punto entre apagado y abierto.', 'Golpes abajo en corcheas.'], url: null }
    },
    {
      id: '3.16',
      bloque: 'riffs',
      titulo: 'Un riff en Mi menor',
      objetivo: 'Tocas dos veces seguidas un riff original en Mi menor con palm mute y ligados, a 90 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'Un **riff** es una frase corta que se repite y sostiene una canción. Suele ir en las cuerdas graves y usar la escala de blues o la pentatónica.' },
        { t: 'p', x: 'Este riff usa la **escala de blues de Mi** en posición abierta: Mi, Sol, La, Si♭, Si, Re. El Mi al aire hace de pedal con palm mute y las otras notas responden.' },
        { t: 'fig', fig: { escala: { tonica: 'E', tipo: 'blues', desde: 0, hasta: 3 } }, pie: 'Escala de blues de Mi en posición abierta.' },
        { t: 'fig', fig: { tab: RIFF_MI }, pie: 'Compás 1: Mi Mi Sol Mi | La Si♭ Si. Compás 2: Mi Mi Sol Mi | Re Mi Si Sol.' },
        { t: 'pasos', x: [
          'Los Mi al aire van con palm mute; las otras notas, abiertas.',
          'En la 5.ª cuerda, La–Si♭–Si sube con los dedos 1 y 2: puedes ligarlas con hammer-on.',
          'En el compás 2, Re (4.ª al aire) y Mi (4.ª, traste 2) van con hammer-on.',
          'Repite el riff dos veces seguidas sin parar.'
        ] },
        { t: 'oir', etiqueta: 'El riff a 90 ppm', suena: { notas: RIFF_MI, bpm: 90 } },
        { t: 'tip', x: 'Levanta la palma para las notas que suben y vuelve a apoyarla en el Mi. Ese juego es el carácter del riff.' }
      ],
      muestra: { texto: 'Escucha el contraste: Mi apagado, notas altas abiertas.' },
      practica: { texto: 'Tócalo a 70 ppm. Primero sin palm mute, luego agrégalo.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca el riff dos veces seguidas, con palm mute en los Mi al aire.',
        criterio: '85 % de las notas correctas y a tiempo a 90 ppm en las dos vueltas, con ±0,08 s de margen.',
        notas: RIFF_MI,
        bpm: 90,
        tolerancia: 0.08,
        umbral: 0.85,
        repeticiones: 2,
        titulo: 'Riff en Mi menor',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Los Mi repetidos se confunden en uno: el palm mute los separa. Apoya bien la palma.',
        'Te atrasas en el Si largo: dura un pulso entero; cuenta «tres, cuatro» y entra al compás 2.',
        'Tocas Si♭ y Si con el mismo dedo: usa el 1 para el traste 1 y el 2 para el traste 2.'
      ],
      video: { titulo: 'Tu primer riff con la escala de blues', minutos: 4, puntos: ['Qué es un riff.', 'Escala de blues de Mi al aire.', 'Palm mute en el pedal, notas abiertas arriba.', 'El riff a 90 ppm.'], url: null }
    },
    {
      id: '3.17',
      bloque: 'riffs',
      titulo: 'Una frase de solo en La menor',
      objetivo: 'Tocas una frase de solo de cuatro compases con ligados, slide y vibrato, a 80 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Un **solo** se arma con **frases**, como una conversación: una idea, una respuesta y una pausa. Cada frase tiene un final claro, casi siempre en una nota del acorde.' },
        { t: 'p', x: 'Esta frase usa la posición 1 de la pentatónica de La menor y junta lo que ya sabes: pull-off, hammer-on, slide y vibrato. Termina en La, la tónica.' },
        { t: 'fig', fig: { tab: FRASE_LA }, pie: 'Compases 1 y 2: pregunta que termina en Mi. Compases 3 y 4: respuesta que termina en La.' },
        { t: 'tabla', cab: ['Compás', 'Notas', 'Técnica'], filas: [
          ['1', 'Sol La Sol Mi | Re Do Re', 'Pull-off 2-8p5 y hammer-on 3-5h7'],
          ['2', 'Sol La Do Re | Mi largo', 'Slide 4-5/7, hammer-on 3-5h7 y vibrato'],
          ['3', 'Do La Sol | Mi Sol Re', 'Pull-off 1-8p5'],
          ['4', 'Do Re | La largo', 'Hammer-on 3-5h7 y vibrato']
        ] },
        { t: 'pasos', x: [
          'Aprende cada compás por separado, despacio.',
          'Une los compases de a dos.',
          'Pon el metrónomo a 60 ppm y toca la frase completa.',
          'Agrega el vibrato en las notas largas solo cuando las notas salgan limpias.'
        ] },
        { t: 'oir', etiqueta: 'La frase a 80 ppm', suena: { notas: FRASE_LA, bpm: 80 } },
        { t: 'tip', x: 'Respira con la frase: en las notas largas la mano derecha descansa. Eso también es tocar.' }
      ],
      muestra: { texto: 'Escucha cómo la segunda mitad responde a la primera y cierra en La.' },
      practica: { texto: 'Toca la frase a 60 ppm. Luego súbela de 5 en 5.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la frase completa de cuatro compases con sus ligados, el slide y el vibrato en las notas largas.',
        criterio: '85 % de las notas correctas y a tiempo a 80 ppm, con ±0,1 s de margen.',
        notas: FRASE_LA,
        bpm: 80,
        tolerancia: 0.1,
        umbral: 0.85,
        titulo: 'Frase de solo en La menor',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Cortas las notas largas: el Mi del compás 2 y el La final duran dos y tres pulsos. Sostenlos con vibrato.',
        'El pull-off 1-8p5 no suena: tira de la cuerda hacia abajo con el meñique.',
        'Te apuras en el compás 3: tiene una negra en medio. Cuenta en voz alta.'
      ],
      video: { titulo: 'Cómo se arma una frase de solo', minutos: 5, puntos: ['Pregunta y respuesta.', 'Terminar en una nota del acorde.', 'Ligados, slide y vibrato en contexto.', 'Tocar la frase a tempo.'], url: null }
    },

    // ═════════════════════════ FINGERSTYLE ═════════════════════════
    {
      id: '3.18',
      bloque: 'fingerstyle',
      titulo: 'Travis picking',
      objetivo: 'Tocas el patrón Travis con bajo alternado y dedos a contratiempo en Do, La menor y Sol, a 80 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'El **Travis picking** es un estilo de fingerstyle en el que el **pulgar** toca un bajo alternado en cada pulso, como un piano, y los **dedos** tocan notas agudas entre los pulsos.' },
        { t: 'p', x: 'Suena como dos guitarras a la vez: bajo y acompañamiento. Es la base del folk y del country. Ya conoces el bajo alternado; ahora lo combinas con los dedos.' },
        { t: 'fig', fig: { guitarra: 'mano-derecha' }, pie: 'Pulgar (p) para las cuerdas 6, 5 y 4; índice (i) para la 3.ª; medio (m) para la 2.ª.' },
        { t: 'pasos', x: [
          'Arma Do. El pulgar alterna 5.ª cuerda, 4.ª, 6.ª (llevando el dedo 3 al traste 3 de la 6.ª) y 4.ª: uno por pulso.',
          'Toca solo el pulgar hasta que salga parejo, sin pensar.',
          'Agrega el medio en la 2.ª cuerda después del primer pulso.',
          'Agrega el índice en la 3.ª cuerda después del segundo pulso.',
          'Repite el patrón: pulgar en los tiempos, dedos en los «y».'
        ] },
        { t: 'fig', fig: { tab: '5-3/0.5 2-1/0.5 4-2/0.5 3-0/0.5 6-3/0.5 2-1/0.5 4-2/0.5 3-0/0.5' }, pie: 'Un compás en Do: p m p i p m p i.' },
        { t: 'fig', fig: { acordes: ['C', 'Am', 'G'] } },
        { t: 'oir', etiqueta: 'Travis en Do, La menor, Sol y Do', suena: { notas: TRAVIS, bpm: 80 } },
        { t: 'tip', x: 'El pulgar manda. Si te pierdes, deja de tocar con los dedos pero no pares el pulgar.' }
      ],
      muestra: { texto: 'Mira el pulgar: nunca se detiene. Los dedos entran entre sus golpes.' },
      practica: { texto: 'Toca el patrón a 60 ppm sobre Do hasta que salga solo. Luego agrega los cambios.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca cuatro compases de Travis picking: Do, La menor, Sol y Do.',
        criterio: '85 % de las notas correctas y a tiempo a 80 ppm, con ±0,08 s de margen.',
        notas: TRAVIS,
        bpm: 80,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Travis picking en Do',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'El pulgar se atrasa cuando entran los dedos: practica el pulgar solo con metrónomo y suma los dedos de a uno.',
        'En Do olvidas llevar el dedo 3 a la 6.ª cuerda: el tercer bajo es Sol, en el traste 3 de la 6.ª.',
        'Los dedos tocan junto con el pulgar: van en el «y», entre los pulsos.'
      ],
      video: { titulo: 'Travis picking paso a paso', minutos: 6, puntos: ['El pulgar como un piano.', 'Sumar el medio y el índice.', 'Do, La menor y Sol.', 'Qué hacer cuando te pierdes.'], url: null }
    },
    {
      id: '3.19',
      bloque: 'fingerstyle',
      titulo: 'Arpegios con cejilla',
      objetivo: 'Arpegias acordes con cejilla en 3/4 con el patrón p-i-m-a-m-i, a 80 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'Arpegiar un acorde con cejilla exige más que rasguearlo: cada cuerda se oye sola, así que una cuerda mal pisada se nota enseguida.' },
        { t: 'p', x: 'Este ejercicio usa **Si menor** y **Fa♯ menor**, con cejilla en el traste 2, y **Sol** con cejilla en el 3. El patrón **p-i-m-a-m-i** llena un compás de 3/4 con seis corcheas.' },
        { t: 'fig', fig: { acordes: ['Bm', 'G_c', 'F#m'] } },
        { t: 'pasos', x: [
          'Pulgar (p) en el bajo: 5.ª cuerda en Si menor, 6.ª en Sol y en Fa♯ menor.',
          'Índice (i) en la 3.ª, medio (m) en la 2.ª, anular (a) en la 1.ª.',
          'Toca p-i-m-a-m-i: sube y vuelve a bajar.',
          'Mantén la cejilla puesta todo el compás: las notas deben seguir sonando.',
          'De Si menor a Sol, sube la cejilla un traste y cambia de forma; de Sol a Fa♯ menor, baja un traste y levanta el dedo de la 3.ª cuerda.'
        ] },
        { t: 'fig', fig: { tab: '5-2/0.5 3-4/0.5 2-3/0.5 1-2/0.5 2-3/0.5 3-4/0.5' }, pie: 'Un compás de Si menor: p-i-m-a-m-i.' },
        { t: 'oir', etiqueta: 'Si menor, Sol, Fa♯ menor y Si menor', suena: { notas: ARPEGIO_CEJILLA, bpm: 80 } },
        { t: 'tip', x: 'Prepara el cambio en la última corchea: mientras el índice toca la 3.ª cuerda, la mano izquierda ya viaja.' }
      ],
      muestra: { texto: 'Escucha que todas las notas del acorde siguen sonando juntas al final del compás.' },
      practica: { texto: 'Arpegia cada acorde dos veces antes de cambiar. Después, uno por compás.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Arpegia Si menor, Sol, Fa♯ menor y Si menor, un compás cada uno, y cierra con el acorde de Si menor.',
        criterio: '85 % de las notas correctas y a tiempo a 80 ppm, con ±0,08 s de margen.',
        notas: ARPEGIO_CEJILLA,
        bpm: 80,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Arpegios con cejilla',
        fuente: 'Original Guitar Challenge'
      },
      errores: [
        'La 1.ª cuerda queda muda en Si menor: el índice no la pisa bien. Sácalo un poco del borde.',
        'El pulgar toca la cuerda equivocada: en Si menor el bajo está en la 5.ª, en Sol y Fa♯ menor en la 6.ª.',
        'Sueltas la cejilla antes de tiempo y el acorde se corta: mantenla hasta la última corchea.'
      ],
      video: { titulo: 'Arpegios con cejilla sin cuerdas mudas', minutos: 4, puntos: ['Por qué el arpegio delata la cejilla.', 'El patrón p-i-m-a-m-i en 3/4.', 'Cambios entre traste 2 y traste 3.'], url: null }
    },
    {
      id: '3.20',
      bloque: 'fingerstyle',
      titulo: 'Romance anónimo',
      objetivo: 'Tocas los ocho primeros compases del «Romance anónimo» en arpegio de tresillos a 70 ppm.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'El **«Romance anónimo»** es una pieza española del siglo XIX, de autor desconocido. Es una de las obras más tocadas en guitarra y está en el dominio público.' },
        { t: 'p', x: 'Está en 3/4 y cada pulso tiene un **tresillo**: tres notas iguales. La primera es la melodía en la 1.ª cuerda (anular); las otras dos son la 2.ª y la 3.ª al aire (medio e índice). El pulgar toca el bajo al comienzo de cada compás.' },
        { t: 'fig', fig: { tab: '6-0+1-7/0.3333 2-0/0.3333 3-0/0.3333 1-7/0.3333 2-0/0.3333 3-0/0.3333 1-7/0.3333 2-0/0.3333 3-0/0.3333' }, pie: 'Compás 1: bajo Mi y melodía Si, tres veces. Dedos a-m-i en cada pulso.' },
        { t: 'tabla', cab: ['Compás', 'Melodía (1.ª cuerda)', 'Bajo y acompañamiento'], filas: [
          ['1', 'Si Si Si (7 7 7)', 'Mi (6.ª al aire); 2.ª y 3.ª al aire'],
          ['2', 'Si La Sol (7 5 3)', 'Igual'],
          ['3', 'Sol Fa♯ Mi (3 2 0)', 'Igual'],
          ['4', 'Mi Sol Si (0 3 7)', 'Igual'],
          ['5', 'Mi Mi Mi (12 12 12)', 'Igual'],
          ['6', 'Mi Re Do (12 10 8)', 'Igual'],
          ['7', 'Do Si La (8 7 5)', 'La al aire en la 5.ª; cejilla en V: 2.ª y 3.ª en el traste 5'],
          ['8', 'La Si Do (5 7 8)', 'Igual que el 7']
        ] },
        { t: 'pasos', x: [
          'Aprende el patrón con la 1.ª al aire: a-m-i, a-m-i, a-m-i, y el pulgar en el primer tiempo.',
          'Sube la melodía por la 1.ª cuerda sin cambiar la mano derecha.',
          'En los compases 5 y 6, la mano izquierda viaja al traste 12: usa el dedo 4 para el 12, el 2 para el 10 y el 1 para el 8.',
          'En el 7, pon cejilla en el traste 5 y deja los dedos 3 y 4 para los trastes 7 y 8.',
          'Toca con el anular un poco más fuerte: la melodía tiene que sobresalir.'
        ] },
        { t: 'oir', etiqueta: 'Romance anónimo, compases 1 a 8', suena: { notas: ROMANCE, bpm: 70 } },
        { t: 'tip', x: 'Practica el salto al traste 12 sin mirar la mano derecha: el patrón a-m-i debe seguir solo.' }
      ],
      muestra: { texto: 'Mira el anular: toca la melodía con más peso que el medio y el índice.' },
      practica: { texto: 'Toca a 50 ppm. Trabaja de a dos compases y únelos.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca los ocho primeros compases del «Romance anónimo», con la melodía en el anular y el bajo en cada primer tiempo.',
        criterio: '85 % de las notas correctas y a tiempo a 70 ppm, con ±0,08 s de margen.',
        notas: ROMANCE,
        bpm: 70,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Romance anónimo (compases 1 a 8)',
        fuente: 'Anónimo español, siglo XIX'
      },
      errores: [
        'La melodía se pierde entre las cuerdas al aire: toca el anular más fuerte.',
        'Te atrasas en el salto al traste 12: prepara el dedo 4 mientras suena el último tresillo del compás 4.',
        'En el compás 7 suena la 6.ª cuerda: el bajo es la 5.ª al aire (La).'
      ],
      video: { titulo: 'Romance anónimo: los primeros ocho compases', minutos: 6, puntos: ['El tresillo a-m-i.', 'Melodía con el anular.', 'El salto al traste 12.', 'La cejilla en V del compás 7.'], url: null }
    },

    // ═════════════════════════ ARMONÍA EN EL MÁSTIL ═════════════════════════
    {
      id: '3.21',
      bloque: 'armonia',
      titulo: 'Colores: maj7, m7 y 7sus4',
      objetivo: 'Reconoces de oído los acordes de séptima mayor, menor séptima y séptima con cuarta.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'Al agregar una nota a un acorde cambia su **color**. Tres colores muy usados en bossa nova, bolero y baladas son maj7, m7 y 7sus4.' },
        { t: 'tabla', cab: ['Acorde', 'Fórmula', 'Color', 'Ejemplos'], filas: [
          ['maj7 (séptima mayor)', 'Mayor + séptima mayor', 'Brillante, soñador, suave', 'Cmaj7, Fmaj7, Gmaj7, Dmaj7, Amaj7'],
          ['m7 (menor séptima)', 'Menor + séptima menor', 'Melancólico pero relajado', 'Am7, Em7, Dm7, Bm7, F♯m7'],
          ['7sus4 (séptima con cuarta)', 'Cuarta en lugar de tercera + séptima', 'Suspendido, pide resolver', 'A7sus4']
        ] },
        { t: 'fig', fig: { acordes: ['Cmaj7', 'Am7', 'A7sus4'] } },
        { t: 'oir', etiqueta: 'Do mayor y Do séptima mayor', suena: { progresion: ['C', 'Cmaj7'], bpm: 70, patron: 'D_______' } },
        { t: 'oir', etiqueta: 'La menor y La menor séptima', suena: { progresion: ['Am', 'Am7'], bpm: 70, patron: 'D_______' } },
        { t: 'oir', etiqueta: 'La séptima con cuarta que resuelve en La séptima', suena: { progresion: ['A7sus4', 'A7'], bpm: 70, patron: 'D_______' } },
        { t: 'pasos', x: [
          'Pregúntate primero: ¿suena alegre o triste? Alegre y suave es maj7; triste y suave es m7.',
          'Si el acorde parece suspendido, sin decidir entre alegre y triste, es 7sus4.',
          'Toca cada acorde en tu guitarra y canta la nota agregada.'
        ] }
      ],
      practica: {
        texto: 'Toca tú los acordes del ejemplo y nómbralos en voz alta antes de responder.',
        ajustes: {
          items: [
            { suena: { acorde: 'Gmaj7' }, p: '¿Qué color reconoces en este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 0, por: 'Es Gmaj7: suena mayor y brillante, y la séptima mayor (Fa♯), en la 1.ª cuerda, lo vuelve suave y soñador.' },
            { suena: { acorde: 'Dm7' }, p: '¿Qué color reconoces en este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 1, por: 'Es Dm7: suena triste pero relajado; la séptima menor (Do), en la 2.ª cuerda, suaviza el acorde menor.' },
            { suena: { notas: '6-0+5-2+4-0+3-2+2-0+1-0/4', bpm: 70 }, p: '¿Qué color reconoces en este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 2, por: 'Es E7sus4: la cuarta (La), en la 3.ª cuerda, ocupa el lugar de la tercera, así que no suena ni mayor ni menor y pide resolver.' },
            { suena: { acorde: 'Amaj7' }, p: '¿Qué color reconoces en este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 0, por: 'Es Amaj7: mayor, brillante y suave, con la séptima mayor (Sol♯) en la 3.ª cuerda.' },
            { suena: { progresion: ['F#m', 'F#m7'], bpm: 70, patron: 'D_______' }, p: 'Suena Fa♯ menor y después el mismo acorde con una nota agregada. ¿Qué color tiene el segundo?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 1, por: 'El segundo es F♯m7: sigue siendo menor, y la séptima menor (Mi), en la 4.ª cuerda, lo vuelve más relajado.' },
            { suena: { notas: '6-0+5-2+4-1+3-1+2-0+1-0/4', bpm: 70 }, p: '¿Qué color reconoces en este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 0, por: 'Es Emaj7: mayor y soñador, con la séptima mayor (Re♯) en la 4.ª cuerda, traste 1.' },
            { suena: { notas: '4-0/1 3-2/1 2-1/1 1-3/1 4-0+3-2+2-1+1-3/3', bpm: 70 }, p: 'Primero suenan las notas del acorde y luego todas juntas. ¿Qué color tiene?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 2, por: 'Es D7sus4: la cuarta (Sol), en la 1.ª cuerda, reemplaza a la tercera; por eso el acorde no decide entre mayor y menor.' },
            { suena: { notas: '4-0+3-2+2-1+1-3/2 4-0+3-2+2-1+1-2/2', bpm: 70 }, p: 'Escucha dos acordes seguidos. ¿Qué cambia del primero al segundo?', op: ['Se agrega una séptima mayor al acorde', 'La cuarta baja a la tercera y resuelve', 'El acorde pasa de mayor a menor'], ok: 1, por: 'D7sus4 → D7: en la 1.ª cuerda, la cuarta (Sol) baja a la tercera (Fa♯) y el acorde se asienta.' }
          ]
        }
      },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada acorde y elige su color.',
        criterio: 'Al menos 6 de 8 respuestas correctas.',
        minimo: 6,
        items: [
          { suena: { acorde: 'Cmaj7' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 0, por: 'Es Cmaj7: mayor y brillante, con la séptima mayor arriba.' },
          { suena: { acorde: 'Am7' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 1, por: 'Es Am7: color menor, relajado.' },
          { suena: { acorde: 'A7sus4' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 2, por: 'Es A7sus4: no es mayor ni menor; pide resolver.' },
          { suena: { acorde: 'Fmaj7' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 0, por: 'Es Fmaj7: mayor y soñador.' },
          { suena: { acorde: 'Em7' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 1, por: 'Es Em7: menor con la séptima menor.' },
          { suena: { acorde: 'Dmaj7' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 0, por: 'Es Dmaj7: mayor, con la séptima mayor en la 1.ª cuerda.' },
          { suena: { acorde: 'Bm7' }, p: '¿Qué color tiene este acorde?', op: ['Séptima mayor (maj7)', 'Menor séptima (m7)', 'Séptima con cuarta (7sus4)'], ok: 1, por: 'Es Bm7, con cejilla: menor séptima.' },
          { suena: { progresion: ['A7sus4', 'A7'], bpm: 70, patron: 'D_______' }, p: '¿Qué pasa del primer acorde al segundo?', op: ['La cuarta baja a la tercera y resuelve', 'Se agrega una séptima mayor al acorde', 'El acorde pasa de mayor a menor'], ok: 0, por: 'A7sus4 → A7: la cuarta (Re) baja a la tercera (Do♯).' }
        ]
      },
      errores: [
        'Confundes maj7 y m7: decide primero si el acorde es mayor o menor; la séptima solo lo suaviza.',
        'Crees que el 7sus4 es menor: no tiene tercera, por eso suena sin decidir.'
      ],
      video: { titulo: 'Tres colores de acordes: maj7, m7 y 7sus4', minutos: 4, puntos: ['Qué nota se agrega en cada uno.', 'Cómo suenan comparados con el acorde base.', 'Dónde los vas a oír: bossa, bolero y baladas.'], url: null }
    },
    {
      id: '3.22',
      bloque: 'armonia',
      titulo: 'Bajos cambiados y líneas descendentes',
      objetivo: 'Acompañas una progresión con bajos cambiados que forman una línea de bajo descendente, a 76 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Un **bajo cambiado** es un acorde con otra nota en el bajo. Se escribe con barra: **G/B** es Sol con Si en el bajo. El acorde no cambia; cambia la nota más grave.' },
        { t: 'p', x: 'Sirve para que el bajo camine por grados conjuntos, como una melodía grave. Así la progresión suena unida y elegante. Es un recurso clásico de baladas, boleros y música popular.' },
        { t: 'fig', fig: { acordes: ['C', 'G/B', 'Am', 'Am/G', 'F', 'C/G'] }, pie: 'El bajo baja paso a paso: Do, Si, La, Sol, Fa… y Sol para volver a Do.' },
        { t: 'tabla', cab: ['Acorde', 'Nota del bajo', 'Dónde'], filas: [
          ['C', 'Do', '5.ª cuerda traste 3'],
          ['G/B', 'Si', '5.ª cuerda traste 2'],
          ['Am', 'La', '5.ª al aire'],
          ['Am/G', 'Sol', '6.ª cuerda traste 3'],
          ['F', 'Fa', '6.ª cuerda traste 1 (cejilla)'],
          ['C/G', 'Sol', '6.ª cuerda traste 3'],
          ['D/F#', 'Fa♯', '6.ª cuerda traste 2 (con el pulgar o el índice)']
        ] },
        { t: 'pasos', x: [
          'Toca solo los bajos de la progresión, uno por compás. Escucha cómo baja la línea.',
          'Arma cada acorde poniendo primero el dedo del bajo.',
          'Toca el patrón bajo-rasgueo: el bajo en el tiempo 1 y en el 3, el resto del acorde entre ellos.',
          'Haz que el bajo se oiga más que el resto.'
        ] },
        { t: 'fig', fig: { ritmo: 'B_R_B_RU', compas: 4 }, pie: 'Bajo en 1 y 3; acorde en 2, 4 y el «y» del 4.' },
        { t: 'oir', etiqueta: 'La línea descendente', suena: { progresion: ['C', 'G/B', 'Am', 'Am/G', 'F', 'C/G', 'G7', 'C'], bpm: 76, patron: 'B_R_B_RU' } },
        { t: 'tip', x: 'Otra línea famosa: G – D/F# – Em. El bajo baja Sol, Fa♯, Mi. Pruébala con el mismo patrón.' }
      ],
      muestra: { texto: 'Escucha solo la nota grave de cada compás: forma una escala que baja.' },
      practica: { texto: 'Toca la progresión a 60 ppm, solo bajos en 1 y 3. Luego agrega el rasgueo.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña dos vueltas de la línea descendente Do, Sol/Si, La menor, La menor/Sol, Fa, Do/Sol, Sol séptima y Do con el patrón bajo-rasgueo.',
        criterio: '80 % de los golpes a tiempo a 76 ppm y el acorde correcto en el 80 % de los compases.',
        bpm: 76,
        compas: 4,
        patron: 'B_R_B_RU',
        compases: ['C', 'G/B', 'Am', 'Am/G', 'F', 'C/G', 'G7', 'C', 'C', 'G/B', 'Am', 'Am/G', 'F', 'C/G', 'G7', 'C'],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Línea de bajo descendente',
        fuente: 'Original Guitar Challenge',
        cuentaAtras: 1
      },
      errores: [
        'En Am/G el Sol no suena: el meñique tapa la 6.ª. Pisa con la punta y apaga solo lo necesario.',
        'En G/B suena la 6.ª: no la toques; el bajo está en la 5.ª.',
        'El bajo no se distingue: tócalo un poco más fuerte que el resto del acorde.'
      ],
      video: { titulo: 'Bajos cambiados: haz que tu bajo cante', minutos: 5, puntos: ['Qué significa la barra en G/B.', 'La línea Do-Si-La-Sol-Fa.', 'G – D/F# – Em.', 'Patrón bajo-rasgueo.'], url: null }
    },

    // ═════════════════════════ RITMOS LATINOAMERICANOS ═════════════════════════
    {
      id: '3.23',
      bloque: 'latinos',
      titulo: 'Bambuco en Mi menor',
      objetivo: 'Acompañas un bambuco en 6/8 en Mi menor con su golpe apagado, a 70 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'El **bambuco** es un ritmo de la región andina de Colombia. Se escribe en 6/8 y su encanto está en que juega entre dos acentos: a veces se siente en dos y a veces en tres.' },
        { t: 'p', x: 'En 6/8 hay seis corcheas por compás agrupadas en dos pulsos de tres. El metrónomo marca esos dos pulsos (negra con puntillo). A 70 ppm suenan 210 corcheas por minuto.' },
        { t: 'fig', fig: { ritmo: 'B_DXDU', compas: 6 }, pie: 'Bajo, aire, abajo, apagado, abajo, arriba.' },
        { t: 'pasos', x: [
          'Corchea 1: bajo del acorde con el pulgar o la púa.',
          'Corchea 2: la mano pasa sin tocar.',
          'Corchea 3: rasgueo abajo.',
          'Corchea 4: golpe apagado. Apoya la palma sobre las cuerdas al bajar; suena «chas».',
          'Corcheas 5 y 6: abajo y arriba.'
        ] },
        { t: 'fig', fig: { acordes: ['Em', 'B7', 'E7', 'Am'] } },
        { t: 'oir', etiqueta: 'Bambuco en Mi menor', suena: { progresion: ['Em', 'B7', 'Em', 'Am', 'Em', 'B7', 'Em'], bpm: 70, patron: 'B_DXDU', compas: 6 } },
        { t: 'tip', x: 'El apagado cae en el segundo pulso del compás. Si lo acentúas, el bambuco toma su balanceo.' }
      ],
      muestra: { texto: 'Mira la palma en la corchea 4: cae sobre las cuerdas y las apaga en seco.' },
      practica: { texto: 'Toca el patrón en Mi menor a 50 ppm hasta que el apagado salga solo. Luego agrega los cambios.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña dieciséis compases de bambuco en Mi menor con el patrón bajo, aire, abajo, apagado, abajo, arriba.',
        criterio: '80 % de los golpes a tiempo a 70 ppm (negra con puntillo) y el acorde correcto en el 80 % de los compases.',
        bpm: 70,
        compas: 6,
        patron: 'B_DXDU',
        compases: ['Em', 'Em', 'B7', 'B7', 'B7', 'B7', 'Em', 'Em', 'Em', 'E7', 'Am', 'Am', 'Em', 'B7', 'Em', 'Em'],
        tolerancia: 0.08,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Bambuco en Mi menor',
        fuente: 'Original Guitar Challenge, sobre el ritmo tradicional colombiano',
        secciones: [{ nombre: 'Primera parte', desde: 0 }, { nombre: 'Segunda parte', desde: 8 }],
        cuentaAtras: 1
      },
      errores: [
        'Cuentas el bambuco en 3/4: en 6/8 el metrónomo marca dos pulsos por compás. Cuenta «uno-dos-tres, cuatro-cinco-seis».',
        'El apagado suena como un rasgueo: la palma debe caer plana y frenar todas las cuerdas.',
        'Te adelantas en el cambio a Si séptima: prepara la mano en la última corchea.'
      ],
      video: { titulo: 'Bambuco colombiano en guitarra', minutos: 5, puntos: ['El 6/8 y sus dos pulsos.', 'El patrón con apagado.', 'Mi menor, Si séptima y La menor.', 'Sentir el balanceo.'], url: null }
    },
    {
      id: '3.24',
      bloque: 'latinos',
      titulo: 'Pasillo',
      objetivo: 'Acompañas un pasillo en 3/4 con bajo en el primer tiempo y el acorde anticipado, a 100 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'El **pasillo** es un vals rápido y nostálgico, muy querido en Colombia y Ecuador. Está en 3/4, pero no se acompaña como un vals: el acorde se **adelanta** una corchea.' },
        { t: 'fig', fig: { ritmo: 'B__RR_', compas: 3 }, pie: 'Bajo en 1, silencio en 2, acorde en el «y» del 2 y en el 3.' },
        { t: 'pasos', x: [
          'Tiempo 1: el bajo del acorde, con el pulgar.',
          'Tiempo 2: silencio. Deja que el bajo suene.',
          'En el «y» del 2: el acorde, corto.',
          'Tiempo 3: el acorde otra vez, y apágalo enseguida.',
          'Cuenta «uno, dos-y, tres» mientras tocas.'
        ] },
        { t: 'fig', fig: { acordes: ['Am', 'E7', 'A7', 'Dm'] } },
        { t: 'oir', etiqueta: 'Pasillo en La menor', suena: { progresion: ['Am', 'E7', 'E7', 'Am', 'A7', 'Dm', 'E7', 'Am'], bpm: 100, patron: 'B__RR_', compas: 3 } },
        { t: 'tip', x: 'Los acordes cortos le dan la elegancia al pasillo. Apaga con la mano izquierda aflojando la presión, sin soltar el acorde.' }
      ],
      muestra: { texto: 'Escucha el hueco del tiempo 2 y cómo el acorde entra antes de lo que esperas.' },
      practica: { texto: 'Toca el patrón a 70 ppm solo en La menor. Sube a 100 cuando salga natural.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña dieciséis compases de pasillo en La menor con el bajo en 1 y el acorde en el «y» del 2 y en el 3.',
        criterio: '80 % de los golpes a tiempo a 100 ppm y el acorde correcto en el 80 % de los compases.',
        bpm: 100,
        compas: 3,
        patron: 'B__RR_',
        compases: ['Am', 'Am', 'E7', 'E7', 'E7', 'E7', 'Am', 'A7', 'Dm', 'Dm', 'Am', 'Am', 'E7', 'E7', 'Am', 'Am'],
        tolerancia: 0.08,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Pasillo en La menor',
        fuente: 'Original Guitar Challenge, sobre el ritmo tradicional colombiano',
        cuentaAtras: 1
      },
      errores: [
        'Tocas el acorde en el tiempo 2: el pasillo lo adelanta al «y» del 2. Cuenta en voz alta.',
        'Los acordes suenan largos y se pegan: apágalos aflojando la mano izquierda.',
        'El bajo se pierde: tócalo con más peso que el acorde.'
      ],
      video: { titulo: 'Pasillo: el vals que se adelanta', minutos: 4, puntos: ['Diferencia entre vals y pasillo.', 'Bajo, silencio y acorde anticipado.', 'Acordes cortos y elegantes.'], url: null }
    },
    {
      id: '3.25',
      bloque: 'latinos',
      titulo: 'Bossa nova',
      objetivo: 'Acompañas una bossa nova con bajo y acordes sincopados sobre un ciclo de séptimas, a 90 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La **bossa nova** nació en Brasil a finales de los años cincuenta. Mezcla el ritmo de la samba con la armonía del jazz. Se toca con los dedos, suave y sin acentos fuertes.' },
        { t: 'p', x: 'El pulgar marca el bajo en los tiempos 1 y 3, como un corazón tranquilo. Los dedos índice, medio y anular pinzan el resto del acorde **a contratiempo**: ahí está la síncopa.' },
        { t: 'fig', fig: { ritmo: 'B_R_BR_R', compas: 4 }, pie: 'Bajo en 1 y 3; acorde en 2, en el «y» del 3 y en el «y» del 4.' },
        { t: 'pasos', x: [
          'Toca solo el pulgar en 1 y 3 con el metrónomo.',
          'Agrega el acorde con i-m-a en el tiempo 2.',
          'Agrega el acorde en el «y» del 3, justo después del bajo.',
          'Agrega el último en el «y» del 4: llega antes del compás siguiente.',
          'Toca suave. La bossa nova se susurra.'
        ] },
        { t: 'fig', fig: { acordes: ['Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7'] } },
        { t: 'oir', etiqueta: 'Ciclo de séptimas en bossa nova', suena: { progresion: ['Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7', 'Am7'], bpm: 90, patron: 'B_R_BR_R' } },
        { t: 'tip', x: 'La progresión sigue el ciclo de quintas: cada acorde cae una quinta. Por eso suena como una escalera que baja sola. El único acorde nuevo es Bm7♭5 (Si semidisminuido): ármalo como en la figura y no toques la 1.ª ni la 6.ª cuerda.' }
      ],
      muestra: { texto: 'Mira el pulgar: nunca se apura, aunque los dedos vayan a contratiempo.' },
      practica: { texto: 'Toca el patrón sobre Am7 a 70 ppm. Cuando salga solo, recorre el ciclo.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña el ciclo Am7, Dm7, G7, Cmaj7, Fmaj7, Bm7♭5, E7 y Am7 con el patrón de bossa nova, dos vueltas.',
        criterio: '80 % de los golpes a tiempo a 90 ppm y el acorde correcto en el 80 % de los compases.',
        bpm: 90,
        compas: 4,
        patron: 'B_R_BR_R',
        compases: ['Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7', 'Am7', 'Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7', 'Am7'],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Ciclo de séptimas en bossa nova',
        fuente: 'Original Guitar Challenge',
        cuentaAtras: 1
      },
      errores: [
        'El pulgar se mueve con los dedos: practica el bajo solo hasta que sea automático.',
        'El acorde del «y» del 4 llega tarde: es el más difícil; cuenta «cuatro-y».',
        'Bm7♭5 suena sucio: la 1.ª y la 6.ª no se tocan. Apágalas.'
      ],
      video: { titulo: 'Bossa nova en guitarra: el patrón básico', minutos: 5, puntos: ['De dónde viene la bossa nova.', 'Pulgar en 1 y 3.', 'Los dedos a contratiempo.', 'El ciclo de séptimas.'], url: null }
    },
    {
      id: '3.26',
      bloque: 'latinos',
      titulo: 'Bolero',
      objetivo: 'Acompañas un bolero en Si menor con bajo y rasgueo, usando acordes con cejilla, a 80 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'El **bolero** latinoamericano nació en Cuba y se volvió el género romántico de todo el continente. Es lento, en 4/4, con un bajo que marca el paso y un rasgueo suave.' },
        { t: 'fig', fig: { ritmo: 'B_DUB_DU', compas: 4 }, pie: 'Bajo en 1, abajo y arriba en 2; bajo en 3, abajo y arriba en 4.' },
        { t: 'pasos', x: [
          'Tiempo 1: el bajo del acorde.',
          'Tiempo 2: rasgueo abajo y arriba, corto.',
          'Tiempo 3: el bajo otra vez; si puedes, alterna con otra nota del acorde.',
          'Tiempo 4: abajo y arriba.',
          'Mantén el volumen bajo y parejo.'
        ] },
        { t: 'fig', fig: { acordes: ['Bm', 'Bm7', 'Em', 'A7', 'D', 'G', 'F#m'] } },
        { t: 'oir', etiqueta: 'Bolero en Si menor', suena: { progresion: ['Bm', 'Bm7', 'Em', 'A7', 'D', 'G', 'F#m', 'Bm'], bpm: 80, patron: 'B_DUB_DU' } },
        { t: 'tip', x: 'Si menor y Fa♯ menor comparten la cejilla en el traste 2: deja el índice puesto y cambia solo la forma.' }
      ],
      muestra: { texto: 'Escucha el bajo: es lo que hace bailar el bolero. El rasgueo es el acompañante.' },
      practica: { texto: 'Toca a 65 ppm los cambios de Si menor a Si menor séptima y de Sol a Fa♯ menor. Son los más exigentes.', ajustes: { bpm: 65 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña el bolero en Si menor, dos vueltas, con el patrón bajo, abajo-arriba.',
        criterio: '80 % de los golpes a tiempo a 80 ppm y el acorde correcto en el 80 % de los compases.',
        bpm: 80,
        compas: 4,
        patron: 'B_DUB_DU',
        compases: ['Bm', 'Bm7', 'Em', 'A7', 'D', 'G', 'F#m', 'Bm', 'Bm', 'Bm7', 'Em', 'A7', 'D', 'G', 'F#m', 'Bm'],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Bolero en Si menor',
        fuente: 'Original Guitar Challenge',
        cuentaAtras: 1
      },
      errores: [
        'Rasgueas fuerte: el bolero se toca suave. Usa poca púa o los dedos.',
        'El cambio de Sol a Fa♯ menor llega tarde: desde Sol abierto, prepara la cejilla en el «y» del 4.',
        'El bajo cae en la cuerda equivocada: en Si menor va en la 5.ª; en Re, en la 4.ª; en Mi menor, Sol y Fa♯ menor, en la 6.ª.'
      ],
      video: { titulo: 'Bolero en guitarra: bajo y rasgueo', minutos: 4, puntos: ['El patrón de bolero.', 'Si menor y Fa♯ menor con la misma cejilla.', 'Tocar suave sin perder el tiempo.'], url: null }
    },
    {
      id: '3.27',
      bloque: 'latinos',
      titulo: 'Rumba flamenca',
      objetivo: 'Tocas el rasgueo de rumba con golpe sobre la cadencia andaluza en Re menor, a 96 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La **rumba flamenca** es el ritmo más festivo del flamenco. Su motor es el **golpe**: la mano derecha apaga las cuerdas en seco y suena como una palmada.' },
        { t: 'p', x: 'Se toca casi siempre sobre la **cadencia andaluza**: cuatro acordes que bajan. En Re menor son Re menor, Do, Si♭ y La. El Si♭ lleva cejilla.' },
        { t: 'fig', fig: { ritmo: 'D_XUDUXU', compas: 4 }, pie: 'Abajo, aire, golpe, arriba, abajo, arriba, golpe, arriba.' },
        { t: 'pasos', x: [
          'Tiempo 1: rasgueo abajo con fuerza.',
          'Tiempo 2: golpe. La mano baja y la palma cae sobre las cuerdas para apagarlas.',
          '«Y» del 2: arriba.',
          'Tiempo 3 y su «y»: abajo y arriba.',
          'Tiempo 4: golpe; «y» del 4: arriba.'
        ] },
        { t: 'fig', fig: { acordes: ['Dm', 'C', 'Bb', 'A'] } },
        { t: 'oir', etiqueta: 'Rumba sobre la cadencia andaluza', suena: { progresion: ['Dm', 'C', 'Bb', 'A'], bpm: 96, patron: 'D_XUDUXU' } },
        { t: 'tip', x: 'El golpe no es un rasgueo: la palma frena las cuerdas. Si oyes notas, la palma cae muy suave.' }
      ],
      muestra: { texto: 'Mira la palma en los tiempos 2 y 4: cae plana sobre todas las cuerdas.' },
      practica: { texto: 'Toca el patrón en Re menor a 70 ppm. Luego agrega la cadencia.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la cadencia andaluza en Re menor con rasgueo de rumba, dos vueltas.',
        criterio: '80 % de los golpes a tiempo a 96 ppm y el acorde correcto en el 80 % de los compases.',
        bpm: 96,
        compas: 4,
        patron: 'D_XUDUXU',
        compases: ['Dm', 'C', 'Bb', 'A', 'Dm', 'C', 'Bb', 'A'],
        tolerancia: 0.08,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Rumba en Re menor',
        fuente: 'Original Guitar Challenge, sobre la cadencia andaluza tradicional',
        cuentaAtras: 1
      },
      errores: [
        'El golpe suena como acorde: la palma debe apagar todas las cuerdas a la vez.',
        'El Si♭ no sale a tiempo: arma la cejilla en el traste 1 desde la 5.ª cuerda mientras tocas el último arriba de Do.',
        'Aceleras: la rumba invita a correr. Toca con metrónomo.'
      ],
      video: { titulo: 'Rumba flamenca: el golpe y la cadencia andaluza', minutos: 5, puntos: ['Cómo se hace el golpe.', 'El patrón completo.', 'Re menor, Do, Si♭ y La.', 'Mantener el tempo.'], url: null }
    },

    // ═════════════════════════ BLUES ═════════════════════════
    {
      id: '3.28',
      bloque: 'blues',
      titulo: 'El shuffle y el bajo boogie',
      objetivo: 'Tocas un bajo boogie con ritmo de shuffle en La, Re y Mi, a 80 ppm.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'El **shuffle** es el ritmo del blues. Cada pulso se divide en dos notas desiguales: una **larga** y una **corta**, como un caballo al trote: «taa-ta, taa-ta».' },
        { t: 'p', x: 'Técnicamente es un tresillo con las dos primeras notas unidas: la larga dura dos tercios del pulso y la corta, uno. El **bajo boogie** es la línea de bajo que camina sobre ese ritmo.' },
        { t: 'fig', fig: { tab: '5-0/0.6667 5-4/0.3333 4-2/0.6667 4-4/0.3333 4-5/0.6667 4-4/0.3333 4-2/0.6667 5-4/0.3333' }, pie: 'Boogie en La: La, Do♯, Mi, Fa♯, Sol, Fa♯, Mi, Do♯.' },
        { t: 'pasos', x: [
          'Toca la 5.ª al aire con el patrón larga-corta: di «taa-ta» en voz alta.',
          'Sube por La, Do♯, Mi, Fa♯ y Sol, y vuelve por Fa♯, Mi y Do♯.',
          'En Re, la misma forma empieza en la 4.ª al aire.',
          'En Mi, la misma forma empieza en la 6.ª al aire.',
          'Usa palm mute suave y golpes abajo.'
        ] },
        { t: 'tabla', cab: ['Acorde', 'Cuerda del bajo', 'Notas'], filas: [['La', '5.ª y 4.ª', '0 4 | 2 4 5 4 2 | 4'], ['Re', '4.ª y 3.ª', '0 4 | 2 4 5 4 2 | 4'], ['Mi', '6.ª y 5.ª', '0 4 | 2 4 5 4 2 | 4']] },
        { t: 'oir', etiqueta: 'Boogie en shuffle: La, Re, La, Mi', suena: { notas: BOOGIE, bpm: 80 } },
        { t: 'tip', x: 'La misma digitación sirve para los tres acordes: solo cambias de cuerda. Eso es lo bueno del boogie.' }
      ],
      muestra: { texto: 'Escucha el balanceo largo-corto: nunca son dos notas iguales.' },
      practica: { texto: 'Toca el boogie en La a 60 ppm hasta que el shuffle salga solo.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca el bajo boogie en shuffle: un compás en La, uno en Re, uno en La y uno en Mi.',
        criterio: '85 % de las 32 notas correctas y a tiempo a 80 ppm, con ±0,08 s de margen.',
        notas: BOOGIE,
        bpm: 80,
        tolerancia: 0.08,
        umbral: 0.85,
        titulo: 'Boogie en La',
        fuente: 'Tradicional (bajo boogie de blues)'
      },
      errores: [
        'Tocas corcheas parejas: el shuffle es largo-corto. Piensa en tresillos con la del medio callada.',
        'Pierdes la forma al pasar a Re: es la misma digitación una cuerda más abajo.',
        'En Do♯ (5.ª cuerda, traste 4) usas el dedo 3: usa el meñique y deja el 3 libre.'
      ],
      video: { titulo: 'Shuffle y boogie: el motor del blues', minutos: 4, puntos: ['Qué es el shuffle.', 'Larga-corta: tresillo con hueco.', 'La misma forma en La, Re y Mi.'], url: null }
    },
    {
      id: '3.29',
      bloque: 'blues',
      titulo: 'Blues de 12 compases con turnaround',
      objetivo: 'Acompañas un blues de 12 compases en Mi con turnaround, a 80 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'El **blues de 12 compases** es la forma más usada del blues, el rock and roll y buena parte del jazz. Son tres acordes (I, IV y V) en un orden fijo que se repite.' },
        { t: 'tabla', cab: ['Compases', '1', '2', '3', '4'], filas: [['1 a 4', 'E7', 'A7', 'E7', 'E7'], ['5 a 8', 'A7', 'A7', 'E7', 'E7'], ['9 a 12', 'B7', 'A7', 'E7 · A7', 'E7 · B7']] },
        { t: 'p', x: 'El compás 2 en A7 se llama **cambio rápido**. Los compases 11 y 12 son el **turnaround**: la vuelta que prepara el comienzo. Termina en B7, el acorde que pide volver a E7.' },
        { t: 'fig', fig: { acordes: ['E7', 'A7', 'B7'] } },
        { t: 'pasos', x: [
          'Cuenta los compases en voz alta: es fácil perderse.',
          'Rasguea con sensación de shuffle: el «arriba» llega tarde, como la nota corta del boogie.',
          'En los compases 11 y 12, cambia a mitad de compás: dos tiempos en cada acorde.',
          'Al final del 12, vuelve al comienzo sin detenerte.'
        ] },
        { t: 'fig', fig: { ritmo: 'D_DUD_DU', compas: 4 } },
        { t: 'oir', etiqueta: 'Blues en Mi, una vuelta (turnaround simplificado: un acorde por compás)', suena: { progresion: ['E7', 'A7', 'E7', 'E7', 'A7', 'A7', 'E7', 'E7', 'B7', 'A7', 'E7', 'B7'], bpm: 80, patron: 'D_DUD_DU' } },
        { t: 'tip', x: 'Si te pierdes, escucha el B7 del compás 9: siempre marca el último tramo.' }
      ],
      muestra: { texto: 'Cuenta junto con la demostración: cada cambio cae en el mismo compás de cada vuelta.' },
      practica: { texto: 'Toca la forma a 65 ppm con un golpe por tiempo. Luego agrega el patrón completo.', ajustes: { bpm: 65 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña dos vueltas del blues de 12 compases en Mi con el turnaround en los compases 11 y 12.',
        criterio: '80 % de los golpes a tiempo a 80 ppm y el acorde correcto en el 80 % de los compases.',
        bpm: 80,
        compas: 4,
        patron: 'D_DUD_DU',
        compases: [...BLUES_MI, ...BLUES_MI],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Blues en Mi',
        fuente: 'Tradicional (forma de blues de 12 compases)',
        secciones: [{ nombre: 'Primera vuelta', desde: 0 }, { nombre: 'Segunda vuelta', desde: 12 }],
        cuentaAtras: 1
      },
      errores: [
        'Te pierdes en la forma: cuenta los compases y usa el B7 del compás 9 como señal.',
        'Olvidas el cambio rápido del compás 2: el blues empieza E7, A7, E7, E7.',
        'Llegas tarde a los cambios de medio compás: en los compases 11 y 12 hay un acorde cada dos tiempos.'
      ],
      video: { titulo: 'El blues de 12 compases y el turnaround', minutos: 5, puntos: ['I, IV y V en Mi.', 'El cambio rápido.', 'Qué es un turnaround.', 'Contar sin perderse.'], url: null }
    },

    // ═════════════════════════ PIEZAS ═════════════════════════
    {
      id: '3.30',
      bloque: 'piezas',
      titulo: 'Dinámica y expresión: la malagueña',
      objetivo: 'Tocas la malagueña tradicional a 90 ppm con partes suaves, partes fuertes y un silencio en su lugar.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La **dinámica** es el volumen con intención: tocar suave (**piano**), fuerte (**forte**), crecer (**crescendo**) o callar a tiempo. Es lo que convierte una secuencia de acordes en música.' },
        { t: 'p', x: 'La **malagueña** es un cante flamenco tradicional de Málaga, del grupo de los fandangos. Alterna la **cadencia andaluza** (La menor, Sol, Fa, Mi) con la **copla**, que pasa por Do mayor y vuelve a Mi.' },
        { t: 'tabla', cab: ['Parte', 'Acordes', 'Dinámica'], filas: [
          ['Cadencia 1', 'Am G F E', 'Piano: cerca del mástil, poca fuerza'],
          ['Cadencia 2', 'Am G F E', 'Forte: cerca del puente, más peso'],
          ['Silencio', '—', 'Un compás callado: apaga con las dos manos'],
          ['Copla', 'C7 F C G7 C F E E', 'Crescendo desde piano hasta forte']
        ] },
        { t: 'fig', fig: { acordes: ['Am', 'G', 'F', 'E', 'C7', 'G7'] } },
        { t: 'pasos', x: [
          'Para tocar suave, rasguea con poco recorrido y cerca de la boca o del mástil.',
          'Para tocar fuerte, deja caer el peso del brazo, más cerca del puente. No aceleres.',
          'Para el silencio, apoya la palma derecha y afloja la izquierda en el tiempo 1 del compás.',
          'En el crescendo, sube el volumen poco a poco, un escalón por compás.'
        ] },
        { t: 'fig', fig: { ritmo: 'D_DUDU', compas: 3 } },
        { t: 'oir', etiqueta: 'Cadencia andaluza en 3/4', suena: { progresion: ['Am', 'G', 'F', 'E'], bpm: 90, patron: 'D_DUDU', compas: 3 } },
        { t: 'tip', x: 'El silencio también se cuenta. Cuenta «uno, dos, tres» en voz baja y entra justo en el siguiente uno.' }
      ],
      muestra: { texto: 'Escucha el contraste entre las dos cadencias y cómo la copla crece hasta el final.' },
      practica: { texto: 'Toca la cadencia cuatro veces: suave, fuerte, suave, fuerte. Luego practica el silencio.', ajustes: { bpm: 75 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la malagueña completa: cadencia suave, cadencia fuerte, un compás de silencio y la copla en crescendo. La aplicación revisa el tiempo, los acordes y que el compás de silencio quede callado; la dinámica la cuidas tú.',
        criterio: '80 % de los golpes a tiempo a 90 ppm, el acorde correcto en el 80 % de los compases y silencio en el compás 9.',
        bpm: 90,
        compas: 3,
        patron: 'D_DUDU',
        compases: ['Am', 'G', 'F', 'E', 'Am', 'G', 'F', 'E', '-', 'C7', 'F', 'C', 'G7', 'C', 'F', 'E', 'E'],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.8,
        titulo: 'Malagueña',
        fuente: 'Tradicional andaluza',
        secciones: [{ nombre: 'Cadencia piano', desde: 0 }, { nombre: 'Cadencia forte', desde: 4 }, { nombre: 'Silencio', desde: 8 }, { nombre: 'Copla en crescendo', desde: 9 }],
        cuentaAtras: 1
      },
      errores: [
        'Al tocar fuerte aceleras: el volumen sale del peso del brazo, no de la velocidad.',
        'En el silencio la guitarra sigue sonando: apaga con la palma derecha y afloja la izquierda.',
        'La copla empieza fuerte: arranca piano para tener hacia dónde crecer.'
      ],
      video: { titulo: 'Dinámica: suave, fuerte y silencio', minutos: 5, puntos: ['Piano, forte y crescendo en la guitarra.', 'Dónde y cómo rasguear para cada volumen.', 'El silencio que se cuenta.', 'La malagueña completa.'], url: null }
    },
    {
      id: '3.31',
      bloque: 'piezas',
      titulo: 'Greensleeves',
      objetivo: 'Tocas la melodía de «Greensleeves» en 3/4 con su ritmo con puntillo, a 90 ppm.',
      minutos: 25,
      ensena: [
        { t: 'p', x: '**«Greensleeves»** es una melodía tradicional inglesa del siglo XVI. Está en La menor y en 3/4, y su ritmo de **negra con puntillo y corchea** le da su vaivén.' },
        { t: 'p', x: 'Tiene un detalle importante: a veces usa Sol natural y a veces **Sol♯**. El Sol♯ aparece cuando la melodía va a terminar en La: es la sensible que empuja hacia la tónica.' },
        { t: 'fig', fig: { tab: '3-2/1 2-1/2 2-3/1 1-0/1.5 1-1/0.5 1-0/1 2-3/2 2-0/1 3-0/1.5 3-2/0.5 2-0/1' }, pie: 'Primera frase: La | Do Re | Mi Fa Mi | Re Si | Sol La Si.' },
        { t: 'tabla', cab: ['Nota', 'Cuerda y traste'], filas: [['Mi grave', '4.ª traste 2'], ['Fa♯', '4.ª traste 4'], ['Sol / Sol♯', '3.ª al aire / traste 1'], ['La', '3.ª traste 2'], ['Si', '2.ª al aire'], ['Do', '2.ª traste 1'], ['Re', '2.ª traste 3'], ['Mi / Fa', '1.ª al aire / traste 1']] },
        { t: 'pasos', x: [
          'Empieza con la anacrusa: el La entra en el tiempo 3, antes del primer compás completo.',
          'Cuenta «uno-y, dos-y, tres-y» para ubicar las corcheas después del puntillo.',
          'Diferencia el Sol natural (3.ª al aire) del Sol♯ (3.ª traste 1).',
          'Usa punteo alternado en las corcheas y deja sonar las notas largas.'
        ] },
        { t: 'oir', etiqueta: 'Greensleeves, primera parte', suena: { notas: GREENSLEEVES, bpm: 90 } },
        { t: 'tip', x: 'Cuando la tengas, agrégale vibrato a las notas largas. Así la melodía canta.' }
      ],
      muestra: { texto: 'Escucha el balanceo largo-corto de cada puntillo y el Sol♯ al final de cada frase.' },
      practica: { texto: 'Toca a 70 ppm frase por frase. Une las frases cuando cada una salga dos veces seguidas.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la primera parte de «Greensleeves» desde la anacrusa hasta el La final.',
        criterio: '85 % de las notas correctas y a tiempo a 90 ppm, con ±0,1 s de margen.',
        notas: GREENSLEEVES,
        bpm: 90,
        tolerancia: 0.1,
        umbral: 0.85,
        titulo: 'Greensleeves',
        fuente: 'Tradicional inglesa (siglo XVI)'
      },
      errores: [
        'Tocas las notas con puntillo y las corcheas iguales: la del puntillo es tres veces más larga que la corchea.',
        'Confundes Sol y Sol♯: antes de llegar a La al final de frase, es Sol♯ (3.ª traste 1).',
        'Entras en el tiempo 1: la melodía empieza con una anacrusa en el tiempo 3.'
      ],
      video: { titulo: 'Greensleeves en guitarra: melodía paso a paso', minutos: 5, puntos: ['La anacrusa.', 'El ritmo de puntillo.', 'Sol natural y Sol sostenido.', 'Agregar vibrato.'], url: null }
    },
    {
      id: '3.32',
      bloque: 'piezas',
      titulo: 'Reto de insignia: blues completo',
      objetivo: 'Tocas un blues de 12 compases completo en La, dos vueltas con turnaround, a 96 ppm.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Este es tu reto de insignia. Tocas un **blues de 12 compases en La**, dos vueltas seguidas, con cambio rápido y turnaround, y un final en La.' },
        { t: 'tabla', cab: ['Compases', '1', '2', '3', '4'], filas: [['1 a 4', 'A7', 'D7', 'A7', 'A7'], ['5 a 8', 'D7', 'D7', 'A7', 'A7'], ['9 a 12', 'E7', 'D7', 'A7 · D7', 'A7 · E7']] },
        { t: 'p', x: 'La segunda vuelta es igual, pero el último compás se queda en **A7**: es el final.' },
        { t: 'fig', fig: { acordes: ['A7', 'D7', 'E7'] } },
        { t: 'pasos', x: [
          'Repasa la forma contando en voz alta, sin guitarra.',
          'Toca una vuelta a 80 ppm. Luego dos.',
          'Sube a 90 y después a 96.',
          'En el turnaround, cambia de acorde cada dos tiempos. En el compás 24 quédate en A7 y deja sonar.'
        ] },
        { t: 'fig', fig: { ritmo: 'D_DUD_DU', compas: 4 } },
        { t: 'oir', etiqueta: 'Blues en La, una vuelta (turnaround simplificado: un acorde por compás)', suena: { progresion: ['A7', 'D7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], bpm: 96, patron: 'D_DUD_DU' } },
        { t: 'tip', x: 'Toca con shuffle, palm mute suave en los golpes abajo y un poco más de volumen en la segunda vuelta.' }
      ],
      muestra: { texto: 'Escucha la demostración completa. Fíjate en el último compás: no vuelve a E7, se queda en A7.' },
      practica: { texto: 'Toca las dos vueltas a 80 ppm. Sube de 5 en 5 hasta 96.', ajustes: { bpm: 80, umbralRitmo: 0.75, umbralAcordes: 0.75 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca dos vueltas completas del blues de 12 compases en La, con cambio rápido, turnaround y final en A7. La aplicación oye a la vez lo que define un blues: que cada golpe caiga a tiempo y que en cada compás suene el acorde de la forma.',
        criterio: '85 % de los golpes a tiempo a 96 ppm y el acorde correcto en el 85 % de los 24 compases.',
        bpm: 96,
        compas: 4,
        patron: 'D_DUD_DU',
        compases: [...BLUES_LA_VUELTA, 'A7', 'D7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7+D7', 'A7'],
        tolerancia: 0.08,
        umbralRitmo: 0.85,
        umbralAcordes: 0.85,
        titulo: 'Blues en La',
        fuente: 'Tradicional (forma de blues de 12 compases)',
        secciones: [{ nombre: 'Primera vuelta', desde: 0 }, { nombre: 'Turnaround', desde: 10 }, { nombre: 'Segunda vuelta', desde: 12 }, { nombre: 'Final', desde: 22 }],
        cuentaAtras: 1
      },
      errores: [
        'Te pierdes en la segunda vuelta: el E7 del compás 9 (y del 21) marca el último tramo.',
        'Vuelves a E7 en el compás final: la segunda vuelta termina en A7.',
        'Aceleras en la segunda vuelta: el volumen sube, el tempo no.'
      ],
      insignia: true,
      video: { titulo: 'Reto Cuerda de Oro: un blues completo', minutos: 6, puntos: ['La forma en La.', 'Turnaround y final.', 'Cómo subir de 80 a 96 ppm.', 'El blues completo, dos vueltas.'], url: null }
    }
  ]
};
