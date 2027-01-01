// Nivel 4 · Cuerda de Platino · «Crea»
// Quien empieza este nivel ya domina los niveles 1 a 3. Aquí entiende la armonía, improvisa, saca música de oído,
// arregla y compone su propia canción. Repertorio: dominio público u original de Guitar Challenge.

const BLUES_LA = ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'];
const VAMP_LA_MENOR = ['Am7', '%', '%', '%', '%', '%', '%', '%', '%', '%', '%', '%', '%', '%', '%', '%'];
const VAMP_DORICO = ['Am7', 'D', 'Am7', 'D', 'Am7', 'D', 'Am7', 'D', 'Am7', 'D', 'Am7', 'D', 'Am7', 'D', 'Am7', 'D'];

export const NIVEL = {
  n: 4,
  insignia: 'Cuerda de Platino',
  lema: 'Crea',
  descripcion: 'Entiendes la armonía en el mástil, improvisas con intención, sacas música de oído y haces arreglos. Terminas componiendo, tocando y grabando tu propia canción.',
  semanas: 10,
  bloques: [
    { id: 'armonia', titulo: 'Armonía en el mástil' },
    { id: 'color', titulo: 'Acordes de color' },
    { id: 'avanzada', titulo: 'Armonía avanzada' },
    { id: 'oido', titulo: 'Oído y transcripción' },
    { id: 'impro', titulo: 'Improvisación' },
    { id: 'composicion', titulo: 'Composición' },
    { id: 'arreglo', titulo: 'Arreglo' },
    { id: 'grabacion', titulo: 'Grabación y portafolio' }
  ],
  lecciones: [
    // ───────────────────────────── Armonía en el mástil ─────────────────────────────
    {
      id: '4.01',
      bloque: 'armonia',
      titulo: 'Los intervalos en el mástil',
      objetivo: 'Reconoces de oído qué intervalo suena entre dos notas.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Un **intervalo** es la distancia entre dos notas. En la guitarra se mide con facilidad: cada traste es un **semitono**. Todo lo que viene en este nivel (acordes, escalas, improvisación, sacar canciones) se arma con intervalos.' },
        { t: 'tabla', cab: ['Semitonos', 'Intervalo', 'Desde Do (5-3)', 'Cómo suena'], filas: [
          ['1', '2.ª menor', 'Re♭ · 5-4', 'Choque, tensión fuerte'],
          ['2', '2.ª mayor', 'Re · 4-0 o 5-5', 'Un paso de escala'],
          ['3', '3.ª menor', 'Mi♭ · 4-1', 'Color menor, oscuro'],
          ['4', '3.ª mayor', 'Mi · 4-2', 'Color mayor, luminoso'],
          ['5', '4.ª justa', 'Fa · 4-3', 'Abierta, pide moverse'],
          ['6', 'Tritono', 'Fa♯ · 4-4', 'Inestable, quiere resolver'],
          ['7', '5.ª justa', 'Sol · 4-5', 'Hueca y firme (power chord)'],
          ['8', '6.ª menor', 'La♭ · 4-6', 'Dulce y oscura'],
          ['9', '6.ª mayor', 'La · 4-7 o 3-2', 'Dulce y abierta'],
          ['10', '7.ª menor', 'Si♭ · 3-3', 'Blues, acorde dominante'],
          ['11', '7.ª mayor', 'Si · 3-4', 'Suave, flotante'],
          ['12', 'Octava', 'Do · 3-5', 'La misma nota, más aguda']
        ] },
        { t: 'lista', x: [
          'Misma cuerda: cuenta trastes. Cinco trastes arriba es una 4.ª justa; siete, una 5.ª justa.',
          'Cuerda vecina, mismo traste: 4.ª justa.',
          'Cuerda vecina, dos trastes arriba: 5.ª justa. Es la forma del power chord.',
          'Dos cuerdas más arriba, dos trastes arriba: octava.',
          'Excepción: entre la 3.ª y la 2.ª cuerda hay una 3.ª mayor, no una 4.ª. Toda forma que cruce ese par se corre un traste hacia el puente.'
        ] },
        { t: 'fig', fig: { diapason: ['5-3', '4-1', '4-2', '4-3', '4-5', '4-7', '3-3', '3-5'], etiquetas: true }, pie: 'Desde Do en la 5.ª cuerda: 3.ª menor, 3.ª mayor, 4.ª, 5.ª, 6.ª mayor, 7.ª menor y octava.' },
        { t: 'oir', etiqueta: '3.ª mayor: Do–Mi', suena: { intervalo: ['5-3', '4-2'] } },
        { t: 'oir', etiqueta: '3.ª menor: Do–Mi♭', suena: { intervalo: ['5-3', '4-1'] } },
        { t: 'oir', etiqueta: '5.ª justa: Do–Sol', suena: { intervalo: ['5-3', '4-5'] } },
        { t: 'tip', x: 'Ata cada intervalo a una melodía de dominio público. Frère Jacques empieza con una 2.ª mayor; Greensleeves, con una 3.ª menor; la Marcha nupcial de Wagner, con una 4.ª justa; My Bonnie, con una 6.ª mayor. En Estrellita, el salto de la 2.ª a la 3.ª nota es una 5.ª justa.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escucha el intervalo, cuenta los semitonos en el mástil y compara con la respuesta.' },
      practica: { texto: 'Escucha cada intervalo, cántalo y búscalo en la guitarra antes de responder. Repite el sonido las veces que quieras.', ajustes: {
        minimo: 5,
        items: [
          { suena: { intervalo: ['5-0', '4-2'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['4.ª justa', '5.ª justa', '6.ª mayor'], ok: 1, por: 'Siete semitonos: La–Mi. Cuerda vecina, dos trastes arriba: es la forma del power chord.' },
          { suena: { intervalo: ['6-3', '5-2'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['3.ª mayor', '3.ª menor', '4.ª justa'], ok: 0, por: 'Cuatro semitonos: Sol–Si. Suena luminosa, con el color del acorde mayor.' },
          { suena: { intervalo: ['5-0', '5-3'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['2.ª mayor', '3.ª mayor', '3.ª menor'], ok: 2, por: 'Tres semitonos en la misma cuerda: La–Do. Suena oscura, con el color del acorde menor.' },
          { suena: { intervalo: ['6-0', '5-0'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['5.ª justa', '4.ª justa', 'Tritono'], ok: 1, por: 'Cinco semitonos: Mi–La, dos cuerdas al aire vecinas. Suena abierta y pide moverse.' },
          { suena: { intervalo: ['6-3', '4-5'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['7.ª mayor', '6.ª mayor', 'Octava'], ok: 2, por: 'Doce semitonos: Sol grave y Sol agudo, dos cuerdas más arriba y dos trastes arriba. Las dos notas se funden.' },
          { suena: { intervalo: ['5-0', '3-0'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['7.ª menor', '6.ª mayor', 'Octava'], ok: 0, por: 'Diez semitonos: La–Sol. Es la séptima del acorde dominante, el sonido del blues.' },
          { suena: { intervalo: ['6-3', '4-2'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['5.ª justa', '7.ª menor', '6.ª mayor'], ok: 2, por: 'Nueve semitonos: Sol–Mi. Suena dulce y abierta, más amplia que la 5.ª.' },
          { suena: { intervalo: ['4-0', '4-2'] }, p: '¿Qué intervalo hay entre estas dos notas?', op: ['2.ª mayor', '2.ª menor', '3.ª menor'], ok: 0, por: 'Dos semitonos en la misma cuerda: Re–Mi. Es un paso de escala, como el comienzo de Frère Jacques.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada par de notas y elige qué intervalo suena.',
        criterio: 'Aciertas 6 de 8 intervalos.',
        minimo: 6,
        items: [
          { suena: { intervalo: ['5-3', '4-5'] }, p: '¿Qué intervalo suena?', op: ['3.ª mayor', '5.ª justa', 'Octava'], ok: 1, por: 'Siete semitonos: Do–Sol. Suena hueco y firme, como un power chord.' },
          { suena: { intervalo: ['5-3', '4-2'] }, p: '¿Qué intervalo suena?', op: ['3.ª menor', '3.ª mayor', '4.ª justa'], ok: 1, por: 'Cuatro semitonos: Do–Mi. Es el color del acorde mayor.' },
          { suena: { intervalo: ['5-3', '4-1'] }, p: '¿Qué intervalo suena?', op: ['3.ª menor', '2.ª mayor', '3.ª mayor'], ok: 0, por: 'Tres semitonos: Do–Mi♭. Es el color del acorde menor.' },
          { suena: { intervalo: ['5-3', '4-3'] }, p: '¿Qué intervalo suena?', op: ['5.ª justa', '6.ª mayor', '4.ª justa'], ok: 2, por: 'Cinco semitonos: Do–Fa. Es la distancia entre dos cuerdas al aire vecinas, salvo entre la 3.ª y la 2.ª.' },
          { suena: { intervalo: ['5-3', '3-5'] }, p: '¿Qué intervalo suena?', op: ['7.ª mayor', 'Octava', '5.ª justa'], ok: 1, por: 'Doce semitonos: la misma nota más aguda. Las dos se funden.' },
          { suena: { intervalo: ['5-3', '3-3'] }, p: '¿Qué intervalo suena?', op: ['7.ª menor', '6.ª mayor', '7.ª mayor'], ok: 0, por: 'Diez semitonos: Do–Si♭. Es la séptima del acorde dominante y del blues.' },
          { suena: { intervalo: ['5-3', '4-7'] }, p: '¿Qué intervalo suena?', op: ['5.ª justa', '6.ª mayor', '7.ª menor'], ok: 1, por: 'Nueve semitonos: Do–La. Dulce y abierta, como el comienzo de My Bonnie.' },
          { suena: { intervalo: ['5-3', '5-5'] }, p: '¿Qué intervalo suena?', op: ['2.ª menor', '3.ª menor', '2.ª mayor'], ok: 2, por: 'Dos semitonos: Do–Re. Es un paso de escala.' }
        ]
      },
      errores: [
        'Contar el traste de salida: de Do (traste 3) a Mi (traste 7) hay cuatro semitonos, no cinco. Cuenta los saltos, no los trastes.',
        'Confundir 3.ª mayor y menor: canta las dos y decide si la nota de arriba suena luminosa (mayor) u oscura (menor).',
        'Olvidar el corrimiento de la 2.ª cuerda: al cruzar de la 3.ª a la 2.ª, la forma se corre un traste hacia el puente.'
      ],
      video: { titulo: 'Los 12 intervalos en el mástil de la guitarra', minutos: 5, puntos: ['Qué es un semitono y por qué cada traste cuenta uno.', 'Las formas de 4.ª, 5.ª y octava en cuerdas vecinas.', 'La excepción entre la 3.ª y la 2.ª cuerda.', 'Cómo suena cada intervalo y una melodía para recordarlo.'], url: null }
    },
    {
      id: '4.02',
      bloque: 'armonia',
      titulo: 'El campo armónico mayor',
      objetivo: 'Armas los siete acordes de cualquier tonalidad mayor a partir de su escala.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'La **escala mayor** sale de una fórmula de tonos (T, dos trastes) y semitonos (S, un traste): **T T S T T T S**. Si apilas terceras sobre cada nota de la escala, usando solo notas de esa escala, obtienes siete acordes. Ese conjunto es el **campo armónico**: la familia de acordes de la tonalidad.' },
        { t: 'tabla', cab: ['Grado', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [
          ['Nota en Do', 'Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do'],
          ['Paso al siguiente', 'T', 'T', 'S', 'T', 'T', 'T', 'S', '—']
        ] },
        { t: 'h', x: 'Apila terceras' },
        { t: 'pasos', x: [
          'Escribe la escala: Do Re Mi Fa Sol La Si.',
          'Sobre cada nota toma una sí, una no, una sí: Do-Mi-Sol, Re-Fa-La, Mi-Sol-Si, y así hasta Si-Re-Fa.',
          'Mide la 3.ª de abajo: cuatro semitonos es acorde mayor; tres, menor.',
          'El 7.º grado (Si-Re-Fa) tiene 3.ª menor y 5.ª disminuida: es un acorde disminuido.',
          'Suma una tercera más y tienes los acordes con séptima.'
        ] },
        { t: 'tabla', cab: ['Grado', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], filas: [
          ['Tipo', 'Mayor', 'Menor', 'Menor', 'Mayor', 'Mayor', 'Menor', 'Disminuido'],
          ['Con séptima', 'maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7♭5'],
          ['Do', 'C', 'Dm', 'Em', 'F', 'G', 'Am', 'B°'],
          ['Sol', 'G', 'Am', 'Bm', 'C', 'D', 'Em', 'F♯°'],
          ['Re', 'D', 'Em', 'F♯m', 'G', 'A', 'Bm', 'C♯°'],
          ['La', 'A', 'Bm', 'C♯m', 'D', 'E', 'F♯m', 'G♯°'],
          ['Mi', 'E', 'F♯m', 'G♯m', 'A', 'B', 'C♯m', 'D♯°'],
          ['Fa', 'F', 'Gm', 'Am', 'B♭', 'C', 'Dm', 'E°']
        ] },
        { t: 'fig', fig: { acordes: ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bm7b5'] }, pie: 'El campo armónico de Do. El vii° se toca como Bm7♭5.' },
        { t: 'oir', etiqueta: 'Los siete acordes de Do, en orden', suena: { progresion: ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bm7b5', 'C'], bpm: 72, patron: 'D___D___' } },
        { t: 'tip', x: 'Regla para cualquier tonalidad mayor: I, IV y V son mayores; ii, iii y vi son menores; vii° es disminuido. Con eso armas la familia de cualquier tono sin memorizar tablas.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escribe la escala de Re, ubica el 2.º grado y aplica la regla de acordes mayores y menores.' },
      practica: { texto: 'Antes de responder, escribe en papel el campo armónico de Sol y de Re, y tócalo en la guitarra subiendo del I al vii°.', ajustes: {
        minimo: 6,
        preguntas: [
          { p: 'En Re mayor, ¿cuál es el ii?', op: ['Em', 'E', 'F♯m'], ok: 0, por: 'La escala es Re Mi Fa♯ Sol La Si Do♯: el 2.º grado es Mi, y el ii es menor: Em.' },
          { p: '¿Qué tipo de acorde se forma sobre el 7.º grado de una tonalidad mayor?', op: ['Menor', 'Disminuido', 'Mayor'], ok: 1, por: 'Si-Re-Fa en Do: 3.ª menor y 5.ª disminuida. Es el vii°.' },
          { p: 'En Sol mayor, ¿cuál es el IV?', op: ['D', 'Cm', 'C'], ok: 2, por: 'Sol La Si Do: el 4.º grado es Do, y el IV es mayor: C.' },
          { p: 'En Mi mayor, ¿cuál es el V?', op: ['Bm', 'A', 'B'], ok: 2, por: 'Mi Fa♯ Sol♯ La Si: el 5.º grado es Si, y el V es mayor: B.' },
          { p: '¿Cuál de estos acordes NO pertenece a Sol mayor?', op: ['Am', 'F', 'Bm'], ok: 1, por: 'F lleva Fa natural, y en Sol el 7.º grado es Fa♯. Am y Bm son el ii y el iii de Sol.' },
          { p: 'Con séptima, ¿cómo es el I de Do?', op: ['Cmaj7', 'C7', 'Cm7'], ok: 0, por: 'Do-Mi-Sol-Si: 3.ª mayor y 7.ª mayor. El I y el IV llevan maj7.' },
          { p: '¿Qué grados son menores en cualquier tonalidad mayor?', op: ['I, IV y V', 'ii, IV y vi', 'ii, iii y vi'], ok: 2, por: 'Sobre el 2.º, el 3.º y el 6.º grado, la 3.ª de abajo tiene tres semitonos: son acordes menores.' },
          { p: 'En La mayor, ¿cuál es el vi?', op: ['D', 'F♯m', 'F♯'], ok: 1, por: 'La Si Do♯ Re Mi Fa♯: el 6.º grado es Fa♯, y el vi es menor: F♯m.' }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde sobre los campos armónicos de distintas tonalidades.',
        criterio: 'Aciertas 7 de 8 preguntas.',
        minimo: 7,
        preguntas: [
          { p: '¿Qué tipo de acorde se forma sobre el ii de una tonalidad mayor?', op: ['Mayor', 'Menor', 'Disminuido'], ok: 1, por: 'Re-Fa-La en Do: tres semitonos de Re a Fa. Es menor.' },
          { p: 'En Sol mayor, ¿cuál es el acorde del vi?', op: ['C', 'Bm', 'Em'], ok: 2, por: 'Sol La Si Do Re Mi Fa♯: el 6.º grado es Mi, y el vi es menor: Em.' },
          { p: 'En Re mayor, ¿cuál es el V?', op: ['A', 'G', 'Bm'], ok: 0, por: 'Re Mi Fa♯ Sol La: el 5.º grado es La, y el V es mayor.' },
          { p: '¿Cuál de estos acordes NO pertenece a Do mayor?', op: ['F', 'D', 'Dm'], ok: 1, por: 'Re mayor tiene Fa♯, que no está en la escala de Do. En Do el ii es Dm.' },
          { p: 'En La mayor, ¿cuál es el iii?', op: ['C♯m', 'C♯', 'Bm'], ok: 0, por: 'La Si Do♯: el 3.er grado es Do♯ y el iii es menor.' },
          { p: 'Con séptima, ¿cómo es el V de Do?', op: ['Gmaj7', 'Gm7', 'G7'], ok: 2, por: 'Sol-Si-Re-Fa: 3.ª mayor y 7.ª menor. Es el único dominante del campo armónico.' },
          { p: '¿Qué grados son mayores en cualquier tonalidad mayor?', op: ['I, IV y V', 'ii, iii y vi', 'I, ii y V'], ok: 0, por: 'La fórmula T T S T T T S da acordes mayores sobre el 1.º, 4.º y 5.º grado.' },
          { p: 'En Fa mayor, ¿cuál es el IV?', op: ['B', 'B♭', 'Bm'], ok: 1, por: 'Fa Sol La Si♭: el 4.º grado es Si♭ y el IV es mayor.' }
        ]
      },
      errores: [
        'Olvidar las alteraciones de la tonalidad: en Sol el 7.º grado es Fa♯, no Fa. Escribe la escala completa antes de armar acordes.',
        'Poner mayor el vii°: el acorde sobre el 7.º grado es disminuido. En la guitarra lo reemplazas con m7♭5 (Bm7♭5 en Do).',
        'Confundir mayúsculas y minúsculas en los grados: I, IV y V en mayúscula son mayores; ii, iii y vi en minúscula son menores.'
      ],
      video: { titulo: 'Arma la familia de acordes de cualquier tono', minutos: 6, puntos: ['La fórmula T T S T T T S en una sola cuerda.', 'Apilar terceras sobre cada grado.', 'Por qué I, IV y V son mayores.', 'El campo armónico de Do, Sol y Re en la guitarra.'], url: null }
    },
    {
      id: '4.03',
      bloque: 'armonia',
      titulo: 'Tónica, subdominante y dominante',
      objetivo: 'Reconoces de oído si un acorde cumple función de tónica, subdominante o dominante.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Cada grado cumple una **función**. La **tónica** es la casa: reposo. La **subdominante** sale de casa. La **dominante** crea tensión y pide volver. Casi toda la música tonal es un viaje entre estas tres funciones.' },
        { t: 'tabla', cab: ['Función', 'Grados', 'En Do', 'En Sol', 'Sensación'], filas: [
          ['Tónica (T)', 'I, vi, iii', 'C, Am, Em', 'G, Em, Bm', 'Reposo, llegada'],
          ['Subdominante (S)', 'IV, ii', 'F, Dm', 'C, Am', 'Salida, apertura'],
          ['Dominante (D)', 'V, vii°', 'G7, B°', 'D7, F♯°', 'Tensión, pide resolver']
        ] },
        { t: 'p', x: '¿Por qué crea tensión la dominante? El V7 tiene la **sensible** (el 7.º grado, Si en Do), a un semitono de la tónica, que quiere subir. Y tiene un **tritono** (Si–Fa) que quiere cerrarse sobre Do–Mi. Esa doble atracción te lleva a casa.' },
        { t: 'fig', fig: { acordes: ['C', 'F', 'G7', 'C'] }, pie: 'T – S – D – T: el viaje completo en Do.' },
        { t: 'oir', etiqueta: 'T – S – D – T: termina en casa', suena: { progresion: ['C', 'F', 'G7', 'C'], bpm: 76, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'Termina en dominante: queda en el aire', suena: { progresion: ['C', 'Am', 'Dm', 'G7'], bpm: 76, patron: 'D_D_D_D_' } },
        { t: 'pasos', x: [
          'Escucha la progresión hasta el último acorde.',
          'Pregúntate: ¿podría terminar aquí? Si la respuesta es sí, es tónica.',
          'Si pide con urgencia volver a casa, es dominante.',
          'Si se abre y podría seguir hacia cualquier lado sin prisa, es subdominante.',
          'Canta la tónica encima del último acorde: si suena a reposo, estás en casa.'
        ] },
        { t: 'tip', x: 'El vi y el iii comparten dos notas con el I; por eso pueden reemplazarlo. El ii comparte dos notas con el IV. Así funcionan las sustituciones.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escucha la progresión hasta el último acorde, pregúntate si podría terminar ahí y compara con la respuesta.' },
      practica: { texto: 'Escucha cada progresión, detente en el último acorde y canta la tónica encima antes de responder.', ajustes: {
        minimo: 5,
        items: [
          { suena: { progresion: ['A', 'D', 'E7', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 0, por: 'E7 resuelve en A, el I de La: la frase llega a casa.' },
          { suena: { progresion: ['D', 'Bm', 'G', 'A7'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 2, por: 'Termina en A7, el V7 de Re: la sensible (Do♯) pide subir a Re.' },
          { suena: { progresion: ['G', 'D', 'G', 'C'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 1, por: 'C es el IV de Sol: suena abierto, pero no empuja a volver.' },
          { suena: { progresion: ['E', 'C#m', 'B7', 'E'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 0, por: 'B7 resuelve en E, el I de Mi: reposo.' },
          { suena: { progresion: ['C', 'F', 'Dm', 'G7'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 2, por: 'G7 es el V7 de Do: tiene la sensible (Si) y el tritono Si–Fa.' },
          { suena: { progresion: ['D', 'Bm', 'A', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 1, por: 'G es el IV de Re: se abre y deja la frase sin cerrar.' },
          { suena: { progresion: ['A', 'F#m', 'D', 'E7'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 2, por: 'E7 es el V7 de La: queda pidiendo volver a casa.' },
          { suena: { progresion: ['F', 'Bb', 'C7', 'F'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función cumple el acorde final?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 0, por: 'C7 resuelve en F, el I de Fa: la frase llega a casa.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada progresión y elige qué función tiene el último acorde.',
        criterio: 'Aciertas 6 de 8 finales.',
        minimo: 6,
        items: [
          { suena: { progresion: ['C', 'F', 'G', 'C'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 0, por: 'C–F–G–C termina en el I de Do: llega a casa.' },
          { suena: { progresion: ['C', 'Am', 'F', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 2, por: 'Termina en G, el V de Do: queda pidiendo volver.' },
          { suena: { progresion: ['G', 'Em', 'C', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 2, por: 'D es el V de Sol. La sensible (Fa♯) quiere subir a Sol.' },
          { suena: { progresion: ['G', 'C', 'D7', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 0, por: 'D7 resuelve en G, el I de Sol.' },
          { suena: { progresion: ['C', 'G', 'Am', 'F'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 1, por: 'F es el IV de Do: suena abierto, pero sin la urgencia de la dominante.' },
          { suena: { progresion: ['D', 'G', 'A7', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 0, por: 'A7 resuelve en D, el I de Re.' },
          { suena: { progresion: ['A', 'E', 'F#m', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 1, por: 'D es el IV de La: se abre y deja la frase sin cerrar.' },
          { suena: { progresion: ['G', 'C', 'Am', 'D7'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué función tiene el último acorde?', op: ['Tónica: reposo', 'Subdominante: se abre', 'Dominante: tensión'], ok: 2, por: 'D7 es el V7 de Sol: tiene sensible y tritono.' }
        ]
      },
      errores: [
        'Responder por el primer acorde: la función que se pregunta es la del último. Escucha hasta el final.',
        'Confundir subdominante con dominante: las dos piden seguir, pero la dominante empuja hacia casa y la subdominante solo se aleja.',
        'Perder la tónica: si no sabes cuál es la casa, toca o canta el primer acorde; casi siempre es el I.'
      ],
      video: { titulo: 'Tónica, subdominante y dominante: el viaje de la armonía', minutos: 5, puntos: ['Las tres funciones como casa, salida y regreso.', 'Por qué el V7 crea tensión: sensible y tritono.', 'Qué grados reemplazan a cuáles.', 'Ejercicio de oído: dónde termina cada progresión.'], url: null }
    },
    {
      id: '4.04',
      bloque: 'armonia',
      titulo: 'Transpón por grados',
      objetivo: 'Tocas la misma progresión en tres tonalidades pensándola en grados.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Si piensas una progresión en **grados** y no en nombres de acordes, la puedes tocar en cualquier tono. **Transponer** es eso: mantener los grados y cambiar la tonalidad. Lo necesitas para ajustar una canción a la voz de quien canta o para tocar con otros músicos.' },
        { t: 'tabla', cab: ['Tono', 'I', 'vi', 'IV', 'V'], filas: [
          ['Do', 'C', 'Am', 'F', 'G'],
          ['Sol', 'G', 'Em', 'C', 'D'],
          ['Re', 'D', 'Bm', 'G', 'A'],
          ['La', 'A', 'F♯m', 'D', 'E'],
          ['Mi', 'E', 'C♯m', 'A', 'B']
        ] },
        { t: 'pasos', x: [
          'Escribe la progresión original en grados: en Do, C–Am–F–G es I–vi–IV–V.',
          'Elige el tono nuevo y escribe su campo armónico.',
          'Cambia cada grado por el acorde de ese campo: I–vi–IV–V en Sol es G–Em–C–D.',
          'Conserva los tipos especiales: si el original tenía un acorde con séptima o un acorde prestado, el transpuesto también.',
          'Toca las dos versiones y compara: suenan igual, solo más agudas o más graves.'
        ] },
        { t: 'fig', fig: { acordes: ['G', 'Em', 'C', 'D'] }, pie: 'I–vi–IV–V en Sol.' },
        { t: 'oir', etiqueta: 'I–vi–IV–V en Do', suena: { progresion: ['C', 'Am', 'F', 'G'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'Los mismos grados en Sol', suena: { progresion: ['G', 'Em', 'C', 'D'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Atajo: de Do a Sol todo sube una 5.ª (o baja una 4.ª). Aplica la misma distancia a cada acorde. El capo también transpone, pero solo mueve las formas; pensar en grados te enseña la armonía.' }
      ],
      muestra: { texto: 'La demostración toca I–vi–IV–V en Do, en Sol y en Re. Fíjate en que la canción es la misma: solo cambia la altura.' },
      practica: { texto: 'Toca cada tono por separado hasta que el cambio sea automático. Di el grado en voz alta mientras cambias.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca I–vi–IV–V en Do, luego en Sol y luego en Re, un compás por acorde, con el rasgueo comodín.',
        criterio: '80 % de los golpes a tiempo y el acorde correcto en 9 de 12 compases.',
        titulo: 'I–vi–IV–V en tres tonos',
        fuente: 'Progresión genérica (libre)',
        bpm: 80,
        compas: 4,
        patron: 'D_DU_UDU',
        compases: ['C', 'Am', 'F', 'G', 'G', 'Em', 'C', 'D', 'D', 'Bm', 'G', 'A'],
        secciones: [{ nombre: 'En Do', desde: 0 }, { nombre: 'En Sol', desde: 4 }, { nombre: 'En Re', desde: 8 }],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.75,
        cuentaAtras: 1
      },
      errores: [
        'Transponer nota por nota y olvidar el tipo: el vi siempre es menor. En Re el vi es Bm, no B.',
        'Llegar tarde al cambio de tono: el compás 5 ya es Sol. Mira la sección siguiente mientras tocas el último acorde.',
        'Confundir transponer con poner capo: el capo sube todo, pero no te dice qué grados tocas.'
      ],
      video: { titulo: 'Transponer canciones sin capo: piensa en grados', minutos: 4, puntos: ['Pasar una progresión a grados.', 'Aplicar los grados en otra tonalidad.', 'Atajo por intervalo.', 'I–vi–IV–V en Do, Sol y Re.'], url: null }
    },
    {
      id: '4.05',
      bloque: 'armonia',
      titulo: 'Menor natural y menor armónica',
      objetivo: 'Tocas a tiempo la escala de La menor armónica en dos octavas, subiendo y bajando.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Cada tonalidad mayor tiene una **relativa menor** con las mismas notas, que empieza en su 6.º grado. La relativa de Do es La menor. La **menor natural** sigue la fórmula **T S T T S T T**.' },
        { t: 'tabla', cab: ['Escala', 'Notas en La', 'Fórmula'], filas: [
          ['Menor natural', 'La Si Do Re Mi Fa Sol', '1 2 ♭3 4 5 ♭6 ♭7'],
          ['Menor armónica', 'La Si Do Re Mi Fa Sol♯', '1 2 ♭3 4 5 ♭6 7']
        ] },
        { t: 'p', x: 'En la menor natural el v es menor (Em) y no hay sensible: no empuja con fuerza hacia la tónica. La **menor armónica** sube el 7.º grado un semitono (Sol → Sol♯). El V se vuelve mayor (E o E7) y la cadencia V–i suena decidida. El salto Fa–Sol♯ (segunda aumentada) le da su color árabe y flamenco.' },
        { t: 'tabla', cab: ['Grado', 'i', 'ii°', 'III', 'iv', 'v / V', 'VI', 'VII / vii°'], filas: [
          ['Menor natural', 'Am', 'B°', 'C', 'Dm', 'Em', 'F', 'G'],
          ['Uso habitual', 'Am', 'B°', 'C', 'Dm', 'E7', 'F', 'G o G♯°']
        ] },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'menor-armonica', desde: 0, hasta: 5 } }, pie: 'La menor armónica en posición abierta.' },
        { t: 'oir', etiqueta: 'La menor natural', suena: { notas: '5-0 5-2 5-3 4-0 4-2 4-3 4-5 3-2/2', bpm: 80 } },
        { t: 'oir', etiqueta: 'La menor armónica: escucha el Sol♯', suena: { notas: '5-0 5-2 5-3 4-0 4-2 4-3 3-1 3-2/2', bpm: 80 } },
        { t: 'oir', etiqueta: 'i–iv–V7–i: la cadencia menor', suena: { progresion: ['Am', 'Dm', 'E7', 'Am'], bpm: 76, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'En la práctica se mezclan: la menor armónica suena justo sobre el E7 y la natural en el resto. Así suena a música y no a ejercicio.' }
      ],
      muestra: { texto: 'Escucha la escala completa en dos octavas. El Sol♯ aparece en la 3.ª cuerda, traste 1, y en la 1.ª cuerda, traste 4.' },
      practica: { texto: 'Toca la escala a tu ritmo, sin metrónomo. La aplicación solo revisa que las notas vayan en orden.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca La menor armónica en posición abierta, dos octavas, subiendo y bajando, una nota por pulso.',
        criterio: '85 % de las notas correctas y a tiempo a 72 ppm (pulsos por minuto).',
        titulo: 'La menor armónica en dos octavas',
        fuente: 'Ejercicio original Guitar Challenge',
        notas: '5-0 5-2 5-3 4-0 4-2 4-3 3-1 3-2 2-0 2-1 2-3 1-0 1-1 1-4 1-5 1-4 1-1 1-0 2-3 2-1 2-0 3-2 3-1 4-3 4-2 4-0 5-3 5-2 5-0/2',
        bpm: 72,
        tolerancia: 0.12,
        umbral: 0.85,
        repeticiones: 1
      },
      errores: [
        'Tocar Sol natural por costumbre: en la armónica el 7.º grado es Sol♯ en las dos octavas (3-1 y 1-4).',
        'No hacer el estiramiento Fa–Sol♯–La en la 1.ª cuerda: índice en el traste 1, anular en el 4 y meñique en el 5.',
        'Usar la armónica sobre todos los acordes: sobre G o C el Sol♯ choca. Resérvalo para el E7.'
      ],
      video: { titulo: 'Menor natural vs. menor armónica en guitarra', minutos: 5, puntos: ['La relativa menor: mismas notas, otro centro.', 'Por qué a la menor natural le falta fuerza en el V.', 'Subir el 7.º grado: nace la menor armónica.', 'La escala en dos octavas y la cadencia Am–Dm–E7–Am.'], url: null }
    },
    {
      id: '4.06',
      bloque: 'armonia',
      titulo: 'Dórico y mixolidio: cuándo suenan',
      objetivo: 'Tocas frases en La dórico y La mixolidio marcando la nota que define cada modo.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Un **modo** es la escala mayor tocada desde otro grado. Las notas son las mismas, pero cambia el centro y con él el color. Dos modos aparecen en todas partes: el **dórico** y el **mixolidio**.' },
        { t: 'tabla', cab: ['Modo', 'Nace del…', 'Fórmula', 'Nota que lo delata', 'Acordes típicos'], filas: [
          ['Mayor (jónico)', '1.er grado', '1 2 3 4 5 6 7', '—', 'I–IV–V'],
          ['Dórico', '2.º grado', '1 2 ♭3 4 5 6 ♭7', '6.ª mayor', 'i–IV (Am–D)'],
          ['Mixolidio', '5.º grado', '1 2 3 4 5 6 ♭7', '7.ª menor', 'I–♭VII (A–G)'],
          ['Menor natural (eólico)', '6.º grado', '1 2 ♭3 4 5 ♭6 ♭7', '—', 'i–♭VI–♭VII (Am–F–G)']
        ] },
        { t: 'p', x: '**Dórico** es un menor con 6.ª mayor: suena menor pero luminoso, menos triste. Lo oyes en el funk, el jazz modal, el rock y mucha música celta. **Mixolidio** es un mayor con 7.ª menor: suena mayor pero relajado y terroso. Es el sonido del rock, del blues, del folk y de todo acorde dominante.' },
        { t: 'tabla', cab: ['Modo sobre La', 'Notas', 'Mismas notas que…'], filas: [
          ['La menor natural', 'La Si Do Re Mi Fa Sol', 'Do mayor'],
          ['La dórico', 'La Si Do Re Mi Fa♯ Sol', 'Sol mayor'],
          ['La mixolidio', 'La Si Do♯ Re Mi Fa♯ Sol', 'Re mayor'],
          ['La mayor', 'La Si Do♯ Re Mi Fa♯ Sol♯', 'La mayor']
        ] },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'dorica', desde: 5, hasta: 9 } }, pie: 'La dórico en la zona del traste 5.' },
        { t: 'oir', etiqueta: 'La dórico: escucha el Fa♯', suena: { notas: '5-0 5-2 5-3 4-0 4-2 4-4 4-5 3-2/2', bpm: 80 } },
        { t: 'oir', etiqueta: 'La mixolidio: escucha el Do♯ y el Sol natural', suena: { notas: '5-0 5-2 5-4 4-0 4-2 4-4 4-5 3-2/2', bpm: 80 } },
        { t: 'tip', x: 'Cuándo usarlos: dórico sobre un vamp menor con el IV mayor (Am–D, Em–A, Dm–G). Mixolidio sobre un acorde dominante o un vamp I–♭VII (A–G, D–C, E–D). Si el acompañamiento no tiene esas notas, no fuerces el modo.' }
      ],
      muestra: { texto: 'Escucha la frase dórica y luego la mixolidia. La nota característica (Fa♯ en la primera, Sol en la segunda) dura el doble.' },
      practica: { texto: 'Toca cada frase por separado y a tu ritmo. Canta la nota característica antes de tocarla.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la frase en La dórico y después la frase en La mixolidio. Marca bien la nota característica de cada una.',
        criterio: '85 % de las notas correctas y a tiempo a 76 ppm (pulsos por minuto).',
        titulo: 'Dos caras de La',
        fuente: 'Original Guitar Challenge',
        notas: '5-0/1 5-2/1 5-3/1 4-0/1 4-2/1 4-4/2 4-2/1 4-4/1 4-5/1 4-4/1 4-2/2 5-3/1 5-0/3 r/2 5-0/1 5-4/1 4-2/1 4-4/1 4-5/2 4-4/1 4-2/1 5-4/1 5-2/1 5-0/3',
        bpm: 76,
        tolerancia: 0.12,
        umbral: 0.85
      },
      errores: [
        'Tocar Fa natural en la frase dórica: la 4.ª cuerda va al traste 4 (Fa♯), no al 3.',
        'Tocar Do natural en la frase mixolidia: la 5.ª cuerda va al traste 4 (Do♯). Si suena menor, revisa esa nota.',
        'Pensar que el modo depende de la nota con que empiezas: lo define el centro que marca el acompañamiento.'
      ],
      video: { titulo: 'Modos dórico y mixolidio: cuándo usarlos', minutos: 6, puntos: ['Qué es un modo: la escala mayor desde otro grado.', 'Dórico: menor con 6.ª mayor.', 'Mixolidio: mayor con 7.ª menor.', 'Los vamps donde cada modo suena natural.'], url: null }
    },
    // ───────────────────────────── Acordes de color ─────────────────────────────
    {
      id: '4.07',
      bloque: 'color',
      titulo: 'Acordes de novena',
      objetivo: 'Tocas limpios Cmaj9, E9, Am9 y Dm9, cuerda por cuerda.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Los **acordes extendidos** siguen apilando terceras después de la séptima: 9.ª, 11.ª y 13.ª. La 9.ª es la 2.ª una octava arriba; la 11.ª es la 4.ª y la 13.ª es la 6.ª. Agregan color sin cambiar la función del acorde.' },
        { t: 'tabla', cab: ['Acorde', 'Fórmula', 'Notas', 'Uso típico'], filas: [
          ['Cmaj9', '1 3 5 7 9', 'Do Mi (Sol) Si Re', 'I o IV: suave, abierto'],
          ['E9', '1 3 5 ♭7 9', 'Mi Sol♯ Si Re Fa♯', 'V dominante: funk, blues'],
          ['Am9', '1 ♭3 5 ♭7 9', 'La Do Mi Sol Si', 'i o vi: menor elegante'],
          ['Dm9', '1 ♭3 5 ♭7 9', 'Re Fa (La) Do Mi', 'ii o iv: prepara el V']
        ] },
        { t: 'p', x: 'En la guitarra no caben todas las notas. Primero se omite la **5.ª**, que no define nada (va entre paréntesis en la tabla). La 3.ª y la 7.ª se quedan siempre: dicen si el acorde es mayor, menor o dominante. La 9.ª pone el color.' },
        { t: 'fig', fig: { acordes: ['Cmaj9', 'E9'] }, pie: 'Cmaj9 y E9.' },
        { t: 'fig', fig: { acordes: ['Am9', 'Dm9'] }, pie: 'Am9 y Dm9.' },
        { t: 'oir', etiqueta: 'Cmaj9', suena: { acorde: 'Cmaj9' } },
        { t: 'oir', etiqueta: 'Am9', suena: { acorde: 'Am9' } },
        { t: 'oir', etiqueta: 'iv–V–i en La menor con novenas', suena: { progresion: ['Am9', 'Dm9', 'E9', 'Am9'], bpm: 70, patron: 'D___D_U_' } },
        { t: 'tip', x: 'En Am9 el índice hace una cejilla corta en el traste 5 sobre la 4.ª, 3.ª y 2.ª cuerda, y el anular va al traste 7 de la 1.ª. En Dm9 la 1.ª cuerda va al aire: cuida que ningún dedo la roce.' }
      ],
      muestra: { texto: 'La aplicación arma cada acorde y lo toca cuerda por cuerda, de la más grave a la más aguda. Escucha qué nota es la 9.ª.' },
      practica: { texto: 'Arma cada acorde, tócalo cuerda por cuerda y corrige la que no suene. Sin límite de tiempo.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Arma cada acorde de novena y tócalo cuerda por cuerda.',
        criterio: 'Cuatro acordes limpios seguidos, todas sus cuerdas con su nota.',
        acordes: ['Cmaj9', 'E9', 'Am9', 'Dm9'],
        racha: 4
      },
      errores: [
        'La 1.ª cuerda al aire de Cmaj9 y Dm9 queda apagada por el dedo de la 2.ª cuerda: arquea los dedos y apoya solo la punta.',
        'Am9 con la 6.ª cuerda sonando: el acorde empieza en la 5.ª cuerda al aire. Apaga la 6.ª con la punta del pulgar o no la toques.',
        'Confundir Cmaj9 con Cadd9: Cmaj9 tiene Si (7.ª mayor); Cadd9 no tiene séptima.'
      ],
      video: { titulo: 'Acordes de novena en guitarra: Cmaj9, E9, Am9, Dm9', minutos: 5, puntos: ['De la séptima a la novena: apilar terceras.', 'Qué nota se quita y por qué.', 'Las cuatro formas, dedo por dedo.', 'Una progresión iv–V–i con novenas.'], url: null }
    },
    {
      id: '4.08',
      bloque: 'color',
      titulo: 'Trecena y séptima con novena aumentada',
      objetivo: 'Tocas limpios G13 y E7♯9, cuerda por cuerda, alternando uno y otro.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La **13** y la **7♯9** son dominantes con más tensión. Siguen pidiendo resolver, pero con más sabor: la 13 suena a jazz y soul; la 7♯9, a blues, funk y rock.' },
        { t: 'tabla', cab: ['Acorde', 'Fórmula en la forma', 'Notas', 'Resuelve a'], filas: [
          ['G13', '1 3 ♭7 13', 'Sol Si Fa Mi', 'C, Cmaj7 o Cmaj9'],
          ['E7♯9', '1 3 ♭7 ♯9', 'Mi Sol♯ Re Sol', 'Am o Am9, o se queda como acorde de blues en Mi']
        ] },
        { t: 'p', x: 'En la G13 faltan la 5.ª, la 9.ª y la 11.ª. La 11.ª se omite casi siempre en un acorde mayor o dominante porque choca con la 3.ª. La 13.ª es la 6.ª (Mi) puesta arriba. En la E7♯9, la ♯9 (se escribe Fa doble sostenido y suena Sol) es igual a la 3.ª menor: el acorde tiene 3.ª mayor y menor a la vez. Por eso suena áspero.' },
        { t: 'fig', fig: { acordes: ['G13', 'E7#9'] }, pie: 'G13 en el traste 3 y E7♯9 en el traste 7.' },
        { t: 'pasos', x: [
          'G13: índice en el traste 3 de la 6.ª cuerda (Sol); deja que ese mismo dedo roce la 5.ª para apagarla.',
          'Medio en el traste 3 de la 4.ª (Fa), anular en el 4 de la 3.ª (Si) y meñique en el 5 de la 2.ª (Mi). La 1.ª no suena.',
          'E7♯9: 6.ª al aire, medio en el traste 7 de la 5.ª, índice en el 6 de la 4.ª, anular en el 7 de la 3.ª y meñique en el 8 de la 2.ª.',
          'En E7♯9 la 1.ª cuerda no suena: apágala con la yema del meñique.'
        ] },
        { t: 'oir', etiqueta: 'ii–V–I con color: Dm9 – G13 – Cmaj9', suena: { progresion: ['Dm9', 'G13', 'Cmaj9', 'Cmaj9'], bpm: 72, patron: 'D___D_U_' } },
        { t: 'oir', etiqueta: 'E7♯9 resolviendo a Am9', suena: { progresion: ['E7#9', 'E7#9', 'Am9', 'Am9'], bpm: 72, patron: 'D_XU_UXU' } },
        { t: 'tip', x: 'Si el acorde suena sucio, tócalo nota por nota desde el bajo. Casi siempre falla la cuerda que debía ir apagada: en G13 la 5.ª, en E7♯9 la 1.ª.' }
      ],
      muestra: { texto: 'Mira cómo la mano salta del traste 3 al 7 sin perder la forma, y escucha cada cuerda por separado.' },
      practica: { texto: 'Alterna G13 y E7♯9 a tu ritmo. Revisa la cuerda que la aplicación marque y repite.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Alterna G13 y E7♯9, tocando cada uno cuerda por cuerda.',
        criterio: 'Cuatro acordes limpios seguidos alternando G13 y E7♯9.',
        acordes: ['G13', 'E7#9'],
        racha: 4
      },
      errores: [
        'Dejar sonar la 5.ª cuerda en G13: da un La que ensucia el acorde. Inclina el índice para que la roce.',
        'Pisar con poca fuerza el meñique en la 2.ª cuerda del E7♯9: es la ♯9, la nota que da el carácter. Si no suena, el acorde pierde su sabor.',
        'Usar estas tensiones sobre la tónica: son dominantes y piden resolver. Sobre el I suenan a pregunta sin respuesta.'
      ],
      video: { titulo: 'G13 y E7#9: los dominantes con sabor', minutos: 4, puntos: ['Qué notas tiene cada acorde y cuáles se omiten.', 'La ♯9: mayor y menor a la vez.', 'Digitación paso a paso.', 'Cómo resuelven: G13 a Cmaj9 y E7♯9 a Am9.'], url: null }
    },
    {
      id: '4.09',
      bloque: 'color',
      titulo: 'Voicings en las cuerdas agudas',
      objetivo: 'Arpegias C–Am–F–G–C a tiempo en las tres cuerdas agudas, con la inversión más cercana de cada acorde.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Un **voicing** es la forma concreta de ordenar las notas de un acorde. En las cuerdas 3.ª, 2.ª y 1.ª cada tríada tiene tres formas: **fundamental**, **1.ª inversión** y **2.ª inversión**, según qué nota quede abajo. Suenan brillantes, dejan espacio a otra guitarra o al bajo, y te permiten cambiar de acorde moviendo los dedos lo mínimo.' },
        { t: 'tabla', cab: ['Tríada', 'Fundamental (3.ª-2.ª-1.ª)', '1.ª inversión', '2.ª inversión'], filas: [
          ['Do (Do Mi Sol)', '5-5-3', '9-8-8', '0-1-0 o 12-13-12'],
          ['Fa (Fa La Do)', '10-10-8', '2-1-1', '5-6-5'],
          ['Sol (Sol Si Re)', '12-12-10', '4-3-3', '7-8-7']
        ] },
        { t: 'fig', fig: { tab: '3-5+2-5+1-3/2 3-9+2-8+1-8/2 3-12+2-13+1-12/2' }, pie: 'Do en sus tres formas, subiendo por el mástil.' },
        { t: 'p', x: '**Conducción de voces**: al cambiar de acorde, elige la inversión más cercana. Las notas comunes se quedan quietas y las demás se mueven uno o dos trastes. Así C–Am–F–G se toca casi sin mover la mano.' },
        { t: 'fig', fig: { tab: '3-0+2-1+1-0/2 3-2+2-1+1-0/2 3-2+2-1+1-1/2 3-4+2-3+1-3/2 3-5+2-5+1-3/2' }, pie: 'C – Am – F – G – C con voces cercanas.' },
        { t: 'oir', etiqueta: 'Arpegiado', suena: { notas: '3-0 2-1 1-0/2 3-2 2-1 1-0/2 3-2 2-1 1-1/2 3-4 2-3 1-3/2 3-5 2-5 1-3/4', bpm: 76 } },
        { t: 'oir', etiqueta: 'En bloque', suena: { notas: '3-0+2-1+1-0/4 3-2+2-1+1-0/4 3-2+2-1+1-1/4 3-4+2-3+1-3/4 3-5+2-5+1-3/4', bpm: 76 } },
        { t: 'tip', x: 'Toca estas tríadas con púa en golpes cortos o con pulgar, índice y medio. Encima de otra guitarra que rasguea acordes abiertos, llenan el arreglo sin estorbar.' }
      ],
      muestra: { texto: 'Mira los dedos: en cada cambio, al menos una nota se queda quieta.' },
      practica: { texto: 'Arpegia la secuencia a tu ritmo. La aplicación solo revisa el orden de las notas.', ajustes: { bpm: null, repeticiones: 1 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Arpegia C–Am–F–G–C en las tres cuerdas agudas con las inversiones cercanas, nota por nota, dos veces.',
        criterio: '85 % de las notas correctas y a tiempo a 76 ppm (pulsos por minuto), en las dos vueltas.',
        titulo: 'Cuatro acordes en tres cuerdas',
        fuente: 'Ejercicio original Guitar Challenge',
        notas: '3-0 2-1 1-0/2 3-2 2-1 1-0/2 3-2 2-1 1-1/2 3-4 2-3 1-3/2 3-5 2-5 1-3/4',
        bpm: 76,
        tolerancia: 0.12,
        umbral: 0.85,
        repeticiones: 2
      },
      errores: [
        'Buscar cada acorde desde cero: primero mira qué nota se repite con el acorde anterior y déjala puesta.',
        'Confundir 3-4 con 3-5 en el paso de G a C: el Si (3-4) sube un traste hasta Do (3-5). Es un semitono, el movimiento más corto.',
        'Dejar que suenen las cuerdas graves: apágalas con el pulgar de la mano izquierda o con el canto de la mano derecha.'
      ],
      video: { titulo: 'Tríadas en las 3 cuerdas agudas: inversiones y conducción de voces', minutos: 6, puntos: ['Fundamental, 1.ª y 2.ª inversión de Do.', 'Las mismas formas para Fa y Sol.', 'Enlazar C–Am–F–G moviendo lo mínimo.', 'Cómo usarlas encima de otra guitarra.'], url: null }
    },
    // ───────────────────────────── Armonía avanzada ─────────────────────────────
    {
      id: '4.10',
      bloque: 'avanzada',
      titulo: 'Dominantes secundarios',
      objetivo: 'Tocas a tiempo una progresión en Do en la que cada dominante secundario lleva a su acorde de destino.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Un **dominante secundario** es el V7 de un acorde que no es la tónica. Por un momento hace que ese acorde suene a casa y te lleva hacia él con fuerza. Se escribe **V7/ii** y se lee «quinto del segundo».' },
        { t: 'pasos', x: [
          'Elige el acorde de destino: por ejemplo Dm, el ii de Do.',
          'Busca la 5.ª de ese acorde: La.',
          'Toca La como acorde mayor con 7.ª menor: A7.',
          'Pon A7 justo antes de Dm. Su nota nueva, Do♯, sube un semitono hacia Re, la fundamental del destino.'
        ] },
        { t: 'tabla', cab: ['Dominante', 'Lleva a', 'En Do', 'Nota nueva', 'En Sol'], filas: [
          ['V7/ii', 'ii', 'A7 → Dm', 'Do♯', 'E7 → Am'],
          ['V7/iii', 'iii', 'B7 → Em', 'Re♯', 'F♯7 → Bm'],
          ['V7/IV', 'IV', 'C7 → F', 'Si♭', 'G7 → C'],
          ['V7/V', 'V', 'D7 → G', 'Fa♯', 'A7 → D'],
          ['V7/vi', 'vi', 'E7 → Am', 'Sol♯', 'B7 → Em']
        ] },
        { t: 'fig', fig: { acordes: ['A7', 'C7', 'D7', 'E7'] }, pie: 'Cuatro dominantes secundarios de Do.' },
        { t: 'oir', etiqueta: 'V7/vi: E7 lleva a Am', suena: { progresion: ['C', 'E7', 'Am', 'Am'], bpm: 76, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'V7/ii: A7 lleva a Dm', suena: { progresion: ['C', 'A7', 'Dm', 'G7'], bpm: 76, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'La nota nueva casi siempre es la sensible del acorde de destino. Si improvisas encima, tócala en ese compás: es el sonido del dominante secundario.' }
      ],
      muestra: { texto: 'Escucha cómo cada acorde con séptima «jala» al siguiente. Cuenta cinco llegadas distintas antes de volver a Do.' },
      practica: { texto: 'Practica por parejas: A7–Dm, E7–Am, C7–F y D7–G7. Luego une todo a menor velocidad.', ajustes: { bpm: 62 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la progresión con dominantes secundarios, un compás por acorde, con el rasgueo comodín.',
        criterio: '80 % de los golpes a tiempo y el acorde correcto en 9 de 12 compases.',
        titulo: 'Cinco caminos a casa',
        fuente: 'Original Guitar Challenge',
        bpm: 76,
        compas: 4,
        patron: 'D_DU_UDU',
        compases: ['C', 'A7', 'Dm', 'G7', 'C', 'E7', 'Am', 'C7', 'F', 'D7', 'G7', 'C'],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.75,
        cuentaAtras: 1
      },
      errores: [
        'Tocar Am en vez de A7 en el compás 2: el destino es Dm y para llegar con fuerza necesitas el Do♯ del A7.',
        'Confundir C y C7 en el compás 8: C7 lleva el meñique en el traste 3 de la 3.ª cuerda (Si♭). Sin esa nota no hay dominante.',
        'Frenar en D7–G7: son dos dominantes seguidos. Prepara el G7 desde el tercer tiempo del D7.'
      ],
      video: { titulo: 'Dominantes secundarios explicados en la guitarra', minutos: 6, puntos: ['Qué es un V7 de otro grado.', 'Cómo encontrar el dominante de cualquier acorde.', 'Los cinco dominantes secundarios de Do.', 'La progresión completa a tiempo.'], url: null }
    },
    {
      id: '4.11',
      bloque: 'avanzada',
      titulo: 'Préstamo modal',
      objetivo: 'Tocas a tiempo una progresión en Do mayor con acordes prestados de Do menor.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'El **préstamo modal** es tomar un acorde de la tonalidad menor paralela (misma tónica, modo menor) y usarlo dentro de la mayor. En Do mayor puedes pedir prestados acordes de Do menor. Le da a la canción un giro de sombra, nostalgia o épica sin cambiar de tono.' },
        { t: 'tabla', cab: ['Acorde prestado', 'Grado', 'En Do', 'En Sol', 'Sonido'], filas: [
          ['Subdominante menor', 'iv', 'Fm', 'Cm', 'Nostalgia, despedida'],
          ['Séptimo bemol', '♭VII', 'B♭', 'F', 'Rock, épico'],
          ['Sexto bemol', '♭VI', 'A♭', 'E♭', 'Épico, cinematográfico'],
          ['Tercero bemol', '♭III', 'E♭', 'B♭', 'Rock, contundente']
        ] },
        { t: 'p', x: 'El más usado es el **iv menor**, justo después del IV mayor: F → Fm → C. La nota que cambia es la 6.ª de la escala (La → La♭), que baja un semitono hasta Sol. El **♭VII** suele ir antes del IV o del I: B♭ → F → C.' },
        { t: 'fig', fig: { acordes: ['F', 'Fm', 'Bb'] }, pie: 'F, Fm y B♭ con cejilla.' },
        { t: 'oir', etiqueta: 'IV – iv – I', suena: { progresion: ['C', 'F', 'Fm', 'C'], bpm: 72, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: '♭VII – IV – I', suena: { progresion: ['C', 'Bb', 'F', 'C'], bpm: 72, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Úsalo como especia: un acorde prestado por sección basta. Si lo pones en todos los compases ya no suena a préstamo, sino a cambio de tono.' }
      ],
      muestra: { texto: 'Escucha la progresión completa. En el compás 4 la luz se apaga (Fm) y en el 6 aparece el giro de rock (B♭).' },
      practica: { texto: 'Practica F–Fm sin levantar la cejilla: solo mueves el medio. Luego practica C–B♭–F.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la progresión con iv menor y ♭VII prestados, un compás por acorde, con el rasgueo comodín.',
        criterio: '80 % de los golpes a tiempo y el acorde correcto en 6 de 8 compases.',
        titulo: 'Luz y sombra',
        fuente: 'Original Guitar Challenge',
        bpm: 72,
        compas: 4,
        patron: 'D_DU_UDU',
        compases: ['C', 'Am', 'F', 'Fm', 'C', 'Bb', 'F', 'C'],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.75,
        cuentaAtras: 1
      },
      errores: [
        'Soltar la cejilla entre F y Fm: el único cambio es levantar el medio de la 3.ª cuerda (traste 2); la cejilla ya da el traste 1. Deja todo lo demás quieto.',
        'Confundir el préstamo con un error: Fm y B♭ no están en Do mayor y por eso suenan especiales. No los «corrijas».',
        'Abusar del préstamo: si cada compás tiene un acorde prestado, se pierde la sensación de Do mayor.'
      ],
      video: { titulo: 'Préstamo modal: el acorde que le da nostalgia a tu canción', minutos: 5, puntos: ['Tonalidad paralela: Do mayor y Do menor.', 'El iv menor y su nota que baja.', 'El ♭VII y el sonido de rock.', 'Dónde poner un préstamo en tu canción.'], url: null }
    },
    {
      id: '4.12',
      bloque: 'avanzada',
      titulo: 'Las cadencias',
      objetivo: 'Reconoces de oído las cadencias auténtica, plagal, rota y semicadencia.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Una **cadencia** es la forma en que termina una frase. Funciona como la puntuación: punto final, punto y coma, signo de pregunta. Reconocerlas te permite anticipar la armonía y escribir frases que respiran.' },
        { t: 'tabla', cab: ['Cadencia', 'Grados', 'En Do', 'Se siente como'], filas: [
          ['Auténtica', 'V – I', 'G7 → C', 'Punto final'],
          ['Plagal', 'IV – I', 'F → C', 'Cierre suave, sin tensión'],
          ['Rota (deceptiva)', 'V – vi', 'G7 → Am', 'Sorpresa: esperabas casa'],
          ['Semicadencia', '… – V', 'Dm → G', 'Pregunta: queda abierta']
        ] },
        { t: 'oir', etiqueta: 'Auténtica: G7 → C', suena: { progresion: ['C', 'F', 'G7', 'C'], bpm: 76, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'Plagal: F → C', suena: { progresion: ['C', 'Am', 'F', 'C'], bpm: 76, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'Rota: G7 → Am', suena: { progresion: ['C', 'F', 'G7', 'Am'], bpm: 76, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'Semicadencia: termina en G', suena: { progresion: ['C', 'Am', 'Dm', 'G'], bpm: 76, patron: 'D_D_D_D_' } },
        { t: 'pasos', x: [
          'Fíjate solo en los dos últimos acordes.',
          '¿El último suena a casa? Entonces es auténtica o plagal.',
          'Si antes hubo tensión fuerte (una nota que sube un semitono a la tónica), es auténtica. Si el cierre fue suave, plagal.',
          '¿Esperabas casa y llegó un acorde menor? Es rota.',
          '¿Queda en el aire, con tensión? Es semicadencia.'
        ] },
        { t: 'tip', x: 'Hay una cadencia que conviene conocer aparte: la **andaluza**, Am–G–F–E. Baja por pasos hasta el V mayor de La menor. La oyes en el flamenco y en el bolero.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: escucha la frase, fíjate solo en los dos últimos acordes y compara con la respuesta.' },
      practica: { texto: 'Escucha cada ejemplo, canta la tónica encima del último acorde y decide antes de mirar las opciones.', ajustes: {
        minimo: 5,
        items: [
          { suena: { progresion: ['D', 'Em', 'A7', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 0, por: 'A7 resuelve en D: la sensible (Do♯) sube un semitono a Re. Es V–I, el punto final.' },
          { suena: { progresion: ['D', 'Bm', 'Em', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 3, por: 'La frase se detiene en A, el V de Re: queda como una pregunta.' },
          { suena: { progresion: ['A', 'C#m', 'D', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 1, por: 'D a A es IV–I en La: llega a casa con un cierre suave, sin sensible.' },
          { suena: { progresion: ['D', 'G', 'A7', 'Bm'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 2, por: 'A7 prometía D y llegó Bm, el vi de Re: es la sorpresa de la cadencia rota.' },
          { suena: { progresion: ['D', 'Bm', 'G', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 1, por: 'G a D es IV–I en Re: cierre suave, sin la tensión del V.' },
          { suena: { progresion: ['A', 'F#m', 'E7', 'A'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 0, por: 'E7 resuelve en A, el I de La: el Sol♯ sube un semitono a La.' },
          { suena: { progresion: ['A', 'F#m', 'Bm', 'E'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 3, por: 'Termina en E, el V de La: la frase queda abierta.' },
          { suena: { progresion: ['A', 'D', 'E7', 'F#m'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Qué cadencia cierra la frase?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 2, por: 'E7 lleva a F♯m, el vi de La, en vez de a A.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada progresión y elige con qué cadencia termina.',
        criterio: 'Aciertas 6 de 8 cadencias.',
        minimo: 6,
        items: [
          { suena: { progresion: ['C', 'F', 'G7', 'C'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 0, por: 'G7 resuelve en C: dominante a tónica.' },
          { suena: { progresion: ['C', 'Am', 'F', 'C'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 1, por: 'F a C: subdominante a tónica, sin sensible.' },
          { suena: { progresion: ['C', 'F', 'G7', 'Am'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 2, por: 'G7 prometía C y llegó Am: es la sorpresa de la cadencia rota.' },
          { suena: { progresion: ['C', 'Am', 'Dm', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 3, por: 'La frase se detiene en G, el V: queda abierta.' },
          { suena: { progresion: ['G', 'C', 'D7', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 0, por: 'D7 resuelve en G, el I de Sol.' },
          { suena: { progresion: ['G', 'Em', 'C', 'G'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 1, por: 'C a G es IV–I en Sol.' },
          { suena: { progresion: ['G', 'C', 'D7', 'Em'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 2, por: 'D7 va a Em, el vi de Sol, en vez de a G.' },
          { suena: { progresion: ['G', 'Em', 'Am', 'D'], bpm: 80, patron: 'D_D_D_D_' }, p: '¿Con qué cadencia termina?', op: ['Auténtica (V–I)', 'Plagal (IV–I)', 'Rota (V–vi)', 'Semicadencia (termina en V)'], ok: 3, por: 'Termina en D, el V de Sol: suena a pregunta.' }
        ]
      },
      errores: [
        'Confundir plagal con auténtica: las dos llegan a casa, pero en la auténtica oyes la sensible subir un semitono. En la plagal no hay esa urgencia.',
        'Tomar la rota por un final: el último acorde es menor y no suena del todo a casa. Pregúntate si podrías terminar la canción ahí.',
        'Escuchar toda la progresión con la misma atención: lo que define la cadencia son los dos últimos acordes.'
      ],
      video: { titulo: 'Las 4 cadencias que tienes que reconocer de oído', minutos: 5, puntos: ['La cadencia como puntuación musical.', 'Auténtica y plagal: dos formas de llegar a casa.', 'Rota: la sorpresa.', 'Semicadencia y la cadencia andaluza.'], url: null }
    },
    // ───────────────────────────── Oído y transcripción ─────────────────────────────
    {
      id: '4.13',
      bloque: 'oido',
      titulo: 'Reconoce el modo de oído',
      objetivo: 'Reconoces de oído si un pasaje está en mayor, mixolidio, menor natural o dórico.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Ya tocaste dórico y mixolidio. Ahora vas a reconocerlos sin mirar la guitarra. La clave está en dos preguntas: ¿la tónica es mayor o menor? y ¿qué acorde la acompaña?' },
        { t: 'tabla', cab: ['Si oyes…', 'Tónica', 'Acorde vecino', 'Modo'], filas: [
          ['A – D – E', 'Mayor', 'IV y V mayores', 'Mayor'],
          ['A – G', 'Mayor', '♭VII mayor, un tono abajo', 'Mixolidio'],
          ['Am – F – G', 'Menor', '♭VI y ♭VII mayores', 'Menor natural'],
          ['Am – D', 'Menor', 'IV mayor, una 4.ª arriba', 'Dórico']
        ] },
        { t: 'pasos', x: [
          'Escucha el primer acorde y canta su fundamental: es tu tónica.',
          'Decide si la tónica es mayor o menor.',
          'Escucha el acorde que alterna con ella y canta su fundamental.',
          'Tónica mayor con un acorde mayor un tono abajo: mixolidio.',
          'Tónica menor con un acorde mayor una 4.ª arriba: dórico.'
        ] },
        { t: 'oir', etiqueta: 'Dórico: Am – D', suena: { progresion: ['Am', 'D', 'Am', 'D'], bpm: 84, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'Mixolidio: A – G', suena: { progresion: ['A', 'G', 'A', 'G'], bpm: 84, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'Menor natural: Am – F – G – Am', suena: { progresion: ['Am', 'F', 'G', 'Am'], bpm: 84, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Si suena solo una escala, canta la 6.ª y la 7.ª. Una 6.ª mayor sobre tónica menor delata al dórico; una 7.ª menor sobre tónica mayor, al mixolidio.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: canta la tónica, escucha el acorde vecino y compara con la respuesta.' },
      practica: { texto: 'Escucha, canta la tónica y el acorde vecino, y luego responde. Puedes repetir el sonido.', ajustes: {
        minimo: 5,
        items: [
          { suena: { progresion: ['D', 'C', 'D', 'C'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿Qué modo suena?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 1, por: 'Tónica mayor (D) con un acorde mayor un tono abajo (C): el Do natural es la 7.ª menor de Re mixolidio.' },
          { suena: { progresion: ['Em', 'A', 'Em', 'A'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿Qué modo suena?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 3, por: 'Tónica menor (Em) con IV mayor (A): el Do♯ del A es la 6.ª mayor, la nota dórica.' },
          { suena: { progresion: ['Dm', 'Bb', 'C', 'Dm'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿Qué modo suena?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 2, por: 'Tónica menor con ♭VI (B♭) y ♭VII (C): el Si♭ marca la 6.ª menor de Re menor natural.' },
          { suena: { progresion: ['D', 'G', 'A', 'D'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿Qué modo suena?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 0, por: 'I–IV–V–I con tónica mayor y V mayor (A), que trae la sensible Do♯: es Re mayor.' },
          { suena: { notas: '4-0 4-2 4-3 3-0 3-2 3-4 2-1 2-3/2', bpm: 80 }, p: '¿A qué modo corresponde esta escala?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 3, por: 'Tercera menor (Fa) y sexta mayor (Si): Re dórico.' },
          { suena: { notas: '6-0 6-2 6-4 5-0 5-2 5-4 5-5 4-2/2', bpm: 80 }, p: '¿A qué modo corresponde esta escala?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 1, por: 'Tercera mayor (Sol♯) y séptima menor (Re): Mi mixolidio.' },
          { suena: { progresion: ['Bm', 'G', 'A', 'Bm'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿Qué modo suena?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 2, por: 'Bm con G (♭VI) y A (♭VII): Si menor natural.' },
          { suena: { progresion: ['Gm', 'C', 'Gm', 'C'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿Qué modo suena?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 3, por: 'Gm con C mayor una 4.ª arriba: el Mi del C es la 6.ª dórica de Sol.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada progresión o escala y elige el modo.',
        criterio: 'Aciertas 6 de 8 ejemplos.',
        minimo: 6,
        items: [
          { suena: { progresion: ['Am', 'D', 'Am', 'D'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿En qué modo está?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 3, por: 'Tónica menor (Am) con IV mayor (D): el Fa♯ del D es la 6.ª dórica.' },
          { suena: { progresion: ['A', 'G', 'A', 'G'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿En qué modo está?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 1, por: 'Tónica mayor (A) con ♭VII (G): el Sol natural es la 7.ª menor.' },
          { suena: { progresion: ['Am', 'F', 'G', 'Am'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿En qué modo está?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 2, por: 'Tónica menor con ♭VI y ♭VII: el Fa natural del F marca la 6.ª menor.' },
          { suena: { progresion: ['A', 'D', 'E', 'A'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿En qué modo está?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 0, por: 'I–IV–V–I con tónica mayor y V mayor: es La mayor.' },
          { suena: { notas: '5-0 5-2 5-3 4-0 4-2 4-4 4-5 3-2/2', bpm: 80 }, p: '¿Qué modo tiene esta escala?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 3, por: 'Tercera menor (Do) y sexta mayor (Fa♯): La dórico.' },
          { suena: { notas: '5-0 5-2 5-4 4-0 4-2 4-4 4-5 3-2/2', bpm: 80 }, p: '¿Qué modo tiene esta escala?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 1, por: 'Tercera mayor (Do♯) y séptima menor (Sol): La mixolidio.' },
          { suena: { progresion: ['Em', 'C', 'D', 'Em'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿En qué modo está?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 2, por: 'Em con C (♭VI) y D (♭VII): Mi menor natural.' },
          { suena: { progresion: ['Dm', 'G', 'Dm', 'G'], bpm: 84, patron: 'D_DU_UDU' }, p: '¿En qué modo está?', op: ['Mayor', 'Mixolidio', 'Menor natural', 'Dórico'], ok: 3, por: 'Dm con G mayor una 4.ª arriba: el Si del G es la 6.ª dórica de Re.' }
        ]
      },
      errores: [
        'Tomar como tónica el acorde que más dura: suele serlo, pero confirma cantando cuál suena a final.',
        'Confundir mixolidio con mayor: en el mayor el acorde vecino suele ser IV o V; en el mixolidio, el ♭VII un tono abajo.',
        'Confundir dórico con menor natural: escucha si el acorde de la 4.ª es mayor (dórico) o menor (menor natural).'
      ],
      video: { titulo: '¿Dórico, mixolidio, mayor o menor? Reconócelos de oído', minutos: 5, puntos: ['Encontrar la tónica cantando.', 'Mayor o menor: la primera pregunta.', 'El acorde vecino que delata el modo.', 'Ocho ejemplos para practicar.'], url: null }
    },
    {
      id: '4.14',
      bloque: 'oido',
      titulo: 'Transcribe una progresión',
      objetivo: 'Sacas de oído los acordes de una progresión de cuatro compases.',
      minutos: 30,
      ensena: [
        { t: 'p', x: '**Transcribir** es escribir lo que oyes. Para sacar los acordes de una canción no necesitas oído absoluto: necesitas método. El bajo te da la fundamental, el color te dice si es mayor o menor y los grados te dicen qué es probable.' },
        { t: 'pasos', x: [
          'Encuentra la tónica: canta la nota que suena a final y búscala en la 6.ª o la 5.ª cuerda.',
          'Escribe el campo armónico de esa tonalidad.',
          'Canta el bajo de cada acorde y búscalo en la guitarra. Anota la nota.',
          'Decide si cada acorde es mayor o menor; casi siempre el campo armónico ya te lo dice.',
          'Cuenta cuántos compases dura cada acorde.',
          'Toca tu versión encima de la grabación y corrige lo que choque.'
        ] },
        { t: 'tabla', cab: ['Grados', 'En Do', 'En Sol', 'Dónde aparece'], filas: [
          ['I–V–vi–IV', 'C–G–Am–F', 'G–D–Em–C', 'Pop, baladas'],
          ['I–vi–IV–V', 'C–Am–F–G', 'G–Em–C–D', 'Canciones de los años 50, bolero'],
          ['vi–IV–I–V', 'Am–F–C–G', 'Em–C–G–D', 'Pop'],
          ['ii–V–I', 'Dm–G7–C', 'Am–D7–G', 'Jazz, bossa nova'],
          ['i–♭VII–♭VI–V', 'Am–G–F–E (en La menor)', 'Em–D–C–B (en Mi menor)', 'Flamenco, bolero, rock']
        ] },
        { t: 'fig', fig: { acordes: ['G', 'D', 'Em', 'C'] }, pie: 'I–V–vi–IV en Sol.' },
        { t: 'oir', etiqueta: 'Ejemplo: G – D – Em – C', suena: { progresion: ['G', 'D', 'Em', 'C'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Si un acorde no está en el campo armónico, sospecha de un dominante secundario (un mayor con 7.ª donde esperabas un menor) o de un préstamo (un mayor sobre un grado bemol).' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: busca la tónica, canta los bajos, decide si cada acorde es mayor o menor y compara con el cifrado correcto.' },
      practica: { texto: 'Con la guitarra en la mano, busca el bajo de cada acorde mientras suena. Repite cada ejemplo las veces que necesites.', ajustes: {
        minimo: 5,
        items: [
          { suena: { progresion: ['C', 'G', 'Am', 'F'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Está en Do mayor. ¿Qué acordes suenan?', op: ['C – F – Am – G', 'C – G – Am – F', 'C – Am – G – F'], ok: 1, por: 'La tónica es Do; el bajo hace Do–Sol–La–Fa y solo el tercer acorde es menor: I–V–vi–IV.' },
          { suena: { progresion: ['Em', 'C', 'G', 'D'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Empieza en Mi menor. ¿Qué acordes suenan?', op: ['Em – C – G – D', 'Em – Am – G – D', 'Em – C – D – G'], ok: 0, por: 'vi–IV–I–V de Sol: el bajo hace Mi–Do–Sol–Re y el segundo acorde es mayor (C).' },
          { suena: { progresion: ['Am', 'D7', 'G', 'G'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Está en Sol mayor. ¿Qué acordes suenan?', op: ['C – D7 – G – G', 'Am – B7 – Em – Em', 'Am – D7 – G – G'], ok: 2, por: 'ii–V7–I en Sol: el bajo hace La–Re–Sol y el primer acorde es menor (Am).' },
          { suena: { progresion: ['G', 'B7', 'Em', 'C'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Está en Sol mayor, con un dominante secundario. ¿Qué acordes suenan?', op: ['G – Bm – Em – C', 'G – B7 – Em – C', 'G – D – Em – C'], ok: 1, por: 'El segundo acorde tiene Re♯ y lleva a Em: es B7, el V7/vi de Sol.' },
          { suena: { progresion: ['D', 'G', 'A7', 'D'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Está en Re mayor. ¿Qué acordes suenan?', op: ['D – A7 – G – D', 'D – Em – A7 – D', 'D – G – A7 – D'], ok: 2, por: 'I–IV–V7–I en Re: el bajo hace Re–Sol–La–Re y el A7 resuelve en D.' },
          { suena: { progresion: ['Em', 'D', 'C', 'B'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Está en Mi menor. ¿Qué acordes suenan?', op: ['Em – D – C – B', 'Em – C – D – B', 'Em – Am – B – Em'], ok: 0, por: 'El bajo baja por pasos Mi–Re–Do–Si: es la cadencia andaluza en Mi menor.' },
          { suena: { progresion: ['C', 'Bb', 'F', 'C'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Está en Do mayor, con un acorde prestado. ¿Qué acordes suenan?', op: ['C – G – F – C', 'C – B♭ – F – C', 'C – Dm – F – C'], ok: 1, por: 'El segundo acorde es mayor y su bajo, Si♭, está un tono debajo de Do: es B♭, el ♭VII prestado de Do menor.' },
          { suena: { progresion: ['D', 'Bm', 'G', 'A'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En Re mayor, cuatro compases. ¿Qué acordes suenan?', op: ['D – Bm – G – A', 'D – G – Bm – A', 'D – Bm – A – G'], ok: 0, por: 'I–vi–IV–V en Re: el bajo hace Re–Si–Sol–La.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada progresión y elige el cifrado correcto.',
        criterio: 'Aciertas 6 de 8 progresiones.',
        minimo: 6,
        items: [
          { suena: { progresion: ['G', 'D', 'Em', 'C'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En Sol mayor. ¿Qué progresión suena?', op: ['G – D – Em – C', 'G – C – Em – D', 'G – Em – D – C'], ok: 0, por: 'El bajo hace Sol–Re–Mi–Do: I–V–vi–IV.' },
          { suena: { progresion: ['Am', 'F', 'C', 'G'], bpm: 80, patron: 'D_DU_UDU' }, p: 'Empieza en La menor. ¿Qué progresión suena?', op: ['Am – Dm – C – G', 'Am – F – C – G', 'Am – F – G – C'], ok: 1, por: 'vi–IV–I–V de Do: el segundo acorde es mayor (F), no menor.' },
          { suena: { progresion: ['D', 'A', 'Bm', 'G'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En Re mayor. ¿Qué progresión suena?', op: ['D – G – Bm – A', 'D – Bm – A – G', 'D – A – Bm – G'], ok: 2, por: 'I–V–vi–IV en Re.' },
          { suena: { progresion: ['C', 'E7', 'Am', 'F'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En Do mayor, con un dominante secundario. ¿Qué suena?', op: ['C – E7 – Am – F', 'C – G – Am – F', 'C – A7 – Dm – F'], ok: 0, por: 'El segundo acorde tiene Sol♯ y lleva a Am: es E7, el V7/vi.' },
          { suena: { progresion: ['E', 'A', 'B7', 'E'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En Mi mayor. ¿Qué progresión suena?', op: ['E – B7 – A – E', 'E – A – B7 – E', 'E – C♯m – B7 – E'], ok: 1, por: 'I–IV–V7–I: el tercer acorde tiene la tensión que resuelve en E.' },
          { suena: { progresion: ['Am', 'G', 'F', 'E'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En La menor. ¿Qué progresión suena?', op: ['Am – G – F – E', 'Am – F – G – E', 'Am – Dm – E – Am'], ok: 0, por: 'El bajo baja por pasos La–Sol–Fa–Mi: la cadencia andaluza.' },
          { suena: { progresion: ['C', 'F', 'Fm', 'C'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En Do mayor, con un acorde prestado. ¿Qué suena?', op: ['C – F – Dm – C', 'C – Fm – F – C', 'C – F – Fm – C'], ok: 2, por: 'IV–iv–I: el F mayor se oscurece a Fm antes de volver a C.' },
          { suena: { progresion: ['A', 'F#m', 'D', 'E'], bpm: 80, patron: 'D_DU_UDU' }, p: 'En La mayor. ¿Qué progresión suena?', op: ['A – D – F♯m – E', 'A – F♯m – D – E', 'A – F♯m – E – D'], ok: 1, por: 'I–vi–IV–V en La.' }
        ]
      },
      errores: [
        'Buscar los acordes sin buscar antes la tónica: con la tónica sabes qué siete acordes son probables.',
        'Guiarte solo por la nota más aguda: el bajo es más confiable para la fundamental.',
        'Descartar lo que no está en el campo armónico: un mayor inesperado suele ser un dominante secundario o un préstamo.'
      ],
      video: { titulo: 'Cómo sacar los acordes de una canción de oído', minutos: 6, puntos: ['Encontrar la tónica.', 'Cantar el bajo y buscarlo en la guitarra.', 'Mayor o menor con ayuda del campo armónico.', 'Las progresiones más frecuentes.', 'Qué hacer con los acordes fuera del tono.'], url: null }
    },
    {
      id: '4.15',
      bloque: 'oido',
      titulo: 'Saca una melodía de oído',
      objetivo: 'Sacas de oído una melodía tradicional completa y la tocas a tiempo.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'Sacar una melodía de oído es transcribir nota por nota. Se aprende igual que la progresión: con método y paciencia. No importa acertar a la primera; importa comprobar cada nota contra lo que oyes.' },
        { t: 'pasos', x: [
          'Canta la melodía completa hasta que te la sepas de memoria.',
          'Encuentra la primera nota: canta y busca en la 2.ª o la 3.ª cuerda hasta que coincida.',
          'Dibuja el contorno: ¿la siguiente nota sube, baja o se repite?',
          'Mide el salto con lo que sabes de intervalos: paso (2.ª), salto pequeño (3.ª) o salto grande (4.ª o más).',
          'Escribe la tablatura por frases cortas y tócalas encima de la grabación.',
          'Busca la tónica: casi todas las melodías tradicionales terminan en ella.'
        ] },
        { t: 'tabla', cab: ['Nota', 'Movimiento', 'Cuerda-traste'], filas: [
          ['Do', 'Comienzo', '2-1'],
          ['Do', 'Se repite', '2-1'],
          ['Do', 'Se repite', '2-1'],
          ['Re', 'Sube un paso', '2-3'],
          ['Mi', 'Sube un paso (nota larga)', '1-0'],
          ['Re', 'Baja un paso (nota larga)', '2-3'],
          ['Do', 'Baja un paso', '2-1'],
          ['Mi', 'Sube un salto de 3.ª', '1-0'],
          ['Re', 'Baja un paso', '2-3'],
          ['Re', 'Se repite', '2-3'],
          ['Do', 'Baja un paso y llega a la tónica', '2-1']
        ] },
        { t: 'fig', fig: { tab: '2-1 2-1 2-1 2-3 1-0/2 2-3/2 2-1 1-0 2-3 2-3 2-1/4' }, pie: 'Au clair de la lune (Tradicional francesa), primera frase.' },
        { t: 'oir', etiqueta: 'Au clair de la lune, primera frase', suena: { notas: '2-1 2-1 2-1 2-3 1-0/2 2-3/2 2-1 1-0 2-3 2-3 2-1/4', bpm: 90 } },
        { t: 'tip', x: 'Si dudas entre dos notas, tócalas las dos sobre la grabación: la correcta se funde y la otra choca. Baja la velocidad de reproducción si hace falta; casi todos los reproductores lo permiten.' }
      ],
      muestra: { texto: 'Escucha Estrellita varias veces antes de tocar. Empieza en Do (2.ª cuerda, traste 1) y sigue el contorno: sube, se repite, baja.' },
      practica: { texto: 'Saca la melodía frase por frase, a tu ritmo. La aplicación solo revisa el orden de las notas.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Saca de oído Estrellita, empezando en Do (2.ª cuerda, traste 1), y tócala completa. Mira la tablatura solo para comprobar.',
        criterio: '85 % de las notas correctas y a tiempo a 90 ppm (pulsos por minuto).',
        titulo: 'Estrellita',
        fuente: 'Tradicional (melodía francesa del siglo XVIII)',
        notas: '2-1 2-1 1-3 1-3 1-5 1-5 1-3/2 1-1 1-1 1-0 1-0 2-3 2-3 2-1/2 1-3 1-3 1-1 1-1 1-0 1-0 2-3/2 1-3 1-3 1-1 1-1 1-0 1-0 2-3/2 2-1 2-1 1-3 1-3 1-5 1-5 1-3/2 1-1 1-1 1-0 1-0 2-3 2-3 2-1/2',
        bpm: 90,
        tolerancia: 0.12,
        umbral: 0.85,
        repeticiones: 1
      },
      errores: [
        'Empezar a escribir sin saber cantar la melodía: si no la puedes cantar, no la puedes sacar. Cántala primero.',
        'Fijarse en cada nota aislada: escucha el contorno de la frase y luego afina las notas.',
        'Perder las notas repetidas: Estrellita repite casi todas las notas. Cuenta cuántas veces suena cada una.'
      ],
      video: { titulo: 'Cómo sacar una melodía de oído en guitarra', minutos: 5, puntos: ['Cantar antes de tocar.', 'Encontrar la primera nota.', 'Contorno: sube, baja o se repite.', 'Comprobar cada frase sobre la grabación.'], url: null }
    },
    // ───────────────────────────── Improvisación ─────────────────────────────
    {
      id: '4.16',
      bloque: 'impro',
      titulo: 'Improvisa sobre un blues',
      objetivo: 'Improvisas 12 compases sobre un blues en La con frases, silencios y cierres en la tónica.',
      minutos: 35,
      ensena: [
        { t: 'p', x: 'Improvisar no es tocar notas al azar: es **hablar con frases**. Sobre un blues de 12 compases en La, la escala de blues de La (pentatónica menor más la blue note, Mi♭) funciona sobre los tres acordes. Ya conoces la escala; aquí aprendes a hacer música con ella.' },
        { t: 'tabla', cab: ['Compases 1 a 4', 'Compases 5 a 8', 'Compases 9 a 12'], filas: [
          ['A7 · A7 · A7 · A7', 'D7 · D7 · A7 · A7', 'E7 · D7 · A7 · E7']
        ] },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'blues', desde: 5, hasta: 8 } }, pie: 'Escala de blues de La en la zona del traste 5.' },
        { t: 'pasos', x: [
          'Piensa en frases de dos compases y deja dos compases de silencio o de respuesta.',
          'Empieza con tres notas: La, Do y Re. Haz ritmos con ellas antes de usar más.',
          'Cierra las frases en una nota del acorde: La sobre A7; Re, La o Do sobre D7; Mi o Re sobre E7.',
          'Usa la blue note (Mi♭: 3.ª cuerda, traste 8) de paso, nunca para descansar.',
          'Agrega un bend (Re → Mi en la 3.ª cuerda, traste 7) o vibrato en la nota larga.'
        ] },
        { t: 'oir', etiqueta: 'La pista: blues en La', suena: { progresion: BLUES_LA, bpm: 80, patron: 'B_R_B_R_' } },
        { t: 'oir', etiqueta: 'Una frase de dos compases que cierra en La', suena: { notas: '1-8 1-5 2-8 2-5 3-7 3-5 4-7/2', bpm: 80 } },
        { t: 'tip', x: 'Grábate y escucha: si suenas a escala que sube y baja, te faltan silencios y repeticiones. Una idea repetida tres veces ya es una frase.' }
      ],
      muestra: { texto: 'Escucha la pista con una improvisación de ejemplo: frases cortas, silencios y cierres en La.', compases: BLUES_LA, bpm: 80, notas: '3-5 3-7 3-5 4-7/2 r/3 2-5 2-8 2-5 3-7 3-5 4-7 r/2 3-7 3-8 3-7 3-5 3-7/2 r/2 2-5 3-7 3-5 4-5 4-7/2 r/2 2-5 2-8 2-5/2 3-7 3-5 3-7/2 3-5 4-5 4-7/2 2-5 r/3' },
      practica: { texto: 'Improvisa sobre la pista sin presión. Empieza con tres notas y agrega una en cada vuelta.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Improvisa 12 compases sobre la pista de blues en La con la escala de blues.',
        criterio: 'Tocas los 12 compases con 85 % de las notas dentro de la escala de blues de La y marcas todas las casillas de la lista.',
        bpm: 80,
        compas: 4,
        compases: 12,
        requisitos: { escala: { tonica: 'A', tipo: 'blues' }, enEscala: 0.85 },
        lista: [
          'Toqué frases de dos compases con silencios entre ellas.',
          'Usé al menos cinco notas distintas de la escala.',
          'Cerré al menos dos frases en La.',
          'Usé un bend o un vibrato con intención.',
          'Cuando entró D7 o E7, apunté a una nota de ese acorde.'
        ]
      },
      errores: [
        'Tocar sin parar: el silencio es parte de la frase. Si no respiras tú, no respira la música.',
        'Descansar en la blue note: Mi♭ es una nota de paso. Si la sostienes, suena a error.',
        'Perder la forma: cuenta los 12 compases o mira la pantalla. Si no sabes dónde estás, no puedes apuntar al cambio de acorde.'
      ],
      video: { titulo: 'Improvisa tu primer blues con frases, no con escalas', minutos: 6, puntos: ['La forma de 12 compases.', 'Tres notas y mucho ritmo.', 'Cerrar en notas del acorde.', 'La blue note de paso.', 'Una improvisación completa comentada.'], url: null }
    },
    {
      id: '4.17',
      bloque: 'impro',
      titulo: 'Notas guía',
      objetivo: 'Tocas una línea con la 3.ª y la 7.ª de cada acorde de un blues en La, cayendo justo en cada cambio.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Las **notas guía** son la 3.ª y la 7.ª de cada acorde. Dicen si el acorde es mayor, menor o dominante. Si tu improvisación las toca cuando cambia el acorde, se oye la armonía aunque no suene la guitarra de acompañamiento.' },
        { t: 'tabla', cab: ['Acorde', '3.ª', '7.ª'], filas: [
          ['A7', 'Do♯ · 2-2', 'Sol · 3-0'],
          ['D7', 'Fa♯ · 4-4', 'Do · 2-1'],
          ['E7', 'Sol♯ · 3-1', 'Re · 2-3']
        ] },
        { t: 'p', x: 'Fíjate en el truco: la 7.ª de un acorde se mueve un semitono hasta la 3.ª del siguiente. Sol (7.ª de A7) baja a Fa♯ (3.ª de D7). Do (7.ª de D7) sube a Do♯ (3.ª de A7). Esto es **conducción de voces** y es lo que hace que una improvisación siga los cambios de acorde.' },
        { t: 'fig', fig: { tab: '2-2/4 3-0/4 2-2/4 3-0/4 4-4/4 2-1/4 2-2/4 3-0/4 3-1/4 4-4/4 3-0/4 3-1/4' }, pie: 'Una nota guía por compás en los 12 compases del blues en La.' },
        { t: 'oir', etiqueta: 'La línea de notas guía', suena: { notas: '2-2/4 3-0/4 2-2/4 3-0/4 4-4/4 2-1/4 2-2/4 3-0/4 3-1/4 4-4/4 3-0/4 3-1/4', bpm: 90 } },
        { t: 'pasos', x: [
          'Toca la línea de notas guía con la pista, una nota por compás.',
          'Luego adórnala: llega a cada nota guía desde un traste arriba o abajo.',
          'Por último, improvisa con la escala de blues, pero cae en la nota guía en el primer tiempo de cada cambio.'
        ] },
        { t: 'tip', x: 'Sobre A7 la pentatónica menor tiene Do, que choca con el Do♯ del acorde si lo sostienes. Las notas guía te enseñan a cambiar Do por Do♯ justo donde el acorde lo pide.' }
      ],
      muestra: { texto: 'Escucha la línea sobre la pista. Casi todos los cambios de acorde llegan con un movimiento de semitono.', compases: BLUES_LA, bpm: 90 },
      practica: { texto: 'Toca la línea a tu ritmo y di el acorde en voz alta en cada nota.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la línea de notas guía, una nota de cuatro pulsos por compás, sobre los 12 compases del blues en La.',
        criterio: '85 % de las notas correctas y a tiempo a 90 ppm (pulsos por minuto).',
        titulo: 'Notas guía para un blues en La',
        fuente: 'Ejercicio original Guitar Challenge',
        notas: '2-2/4 3-0/4 2-2/4 3-0/4 4-4/4 2-1/4 2-2/4 3-0/4 3-1/4 4-4/4 3-0/4 3-1/4',
        bpm: 90,
        tolerancia: 0.15,
        umbral: 0.85,
        repeticiones: 1
      },
      errores: [
        'Llegar tarde a la nota guía: tiene que sonar en el tiempo 1 del compás nuevo, no después.',
        'Dejar sonar la nota anterior encima de la nueva: apaga con el dedo que suelta para que el semitono se oiga limpio.',
        'Pensar que las notas guía son aburridas: son el esqueleto. Cuando las dominas, todo lo demás es adorno.'
      ],
      video: { titulo: 'Notas guía: improvisa siguiendo los acordes', minutos: 5, puntos: ['La 3.ª y la 7.ª definen el acorde.', 'Las notas guía de A7, D7 y E7.', 'Un semitono entre un acorde y el siguiente.', 'De la línea guía a la improvisación.'], url: null }
    },
    {
      id: '4.18',
      bloque: 'impro',
      titulo: 'Pregunta y respuesta',
      objetivo: 'Improvisas cuatro parejas de pregunta y respuesta en La menor, con respuestas que cierran en la tónica.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'La **pregunta y respuesta** viene de los cantos de trabajo africanos y afroamericanos. Está en el blues, en el coro y pregón de la salsa y en el bullerengue. Una frase abre (pregunta) y otra cierra (respuesta). Es la forma más directa de que una improvisación tenga sentido.' },
        { t: 'tabla', cab: ['', 'Pregunta', 'Respuesta'], filas: [
          ['Termina en', 'Una nota inestable: Re, Mi o Sol', 'La tónica: La'],
          ['Sensación', 'Queda abierta, pide continuación', 'Cierra la idea'],
          ['Largo', '1 o 2 compases', 'El mismo largo'],
          ['Relación', '—', 'Repite el comienzo o el ritmo de la pregunta y cambia el final']
        ] },
        { t: 'fig', fig: { tab: '3-5 3-7 2-5 2-8 2-5/2 r/2 3-7 3-5 4-7 3-5 4-7/2 r/2' }, pie: 'Pregunta (termina en Mi) y respuesta (termina en La), en la pentatónica de La menor.' },
        { t: 'oir', etiqueta: 'Pregunta y respuesta', suena: { notas: '3-5 3-7 2-5 2-8 2-5/2 r/2 3-7 3-5 4-7 3-5 4-7/2 r/2', bpm: 80 } },
        { t: 'pasos', x: [
          'Toca una pregunta de dos compases que termine en Mi o en Re.',
          'Respira medio compás.',
          'Responde con el mismo ritmo o el mismo comienzo, pero termina en La.',
          'Repite con otra pregunta. Varía la altura: una pregunta grave, otra aguda.'
        ] },
        { t: 'tip', x: 'Si te quedas sin ideas, responde con el ritmo exacto de la pregunta y cambia solo las notas. El oyente reconoce la conversación por el ritmo.' }
      ],
      muestra: { texto: 'Escucha cuatro parejas de pregunta y respuesta sobre un vamp de Am7.', compases: VAMP_LA_MENOR, bpm: 80, notas: '3-5 3-7 2-5 2-8 2-5/2 r/2 3-7 3-5 4-7 3-5 4-7/2 r/2 3-5 3-7 2-5 2-8 3-7/2 r/2 3-5 3-7 3-5 4-5 4-7/2 r/2 1-5 2-8 2-5 3-7 2-8/2 r/2 1-5 2-8 2-5 3-7 4-7/2 r/2 2-5 2-8 1-5 2-8 2-5/2 r/2 3-7 2-5 3-7 3-5 4-7/2 r/2' },
      practica: { texto: 'Improvisa parejas sobre la pista sin grabar. Di en voz baja «pregunta» y «respuesta» para no perderte.', ajustes: { compases: 8 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Sobre la pista en La menor, toca cuatro parejas de pregunta y respuesta de dos compases cada una.',
        criterio: '16 compases con 85 % de las notas en la pentatónica de La menor y todas las casillas de la lista marcadas.',
        bpm: 80,
        compas: 4,
        compases: 16,
        requisitos: { escala: { tonica: 'A', tipo: 'pentatonica-menor' }, enEscala: 0.85 },
        lista: [
          'Cada pregunta termina en una nota distinta de La.',
          'Cada respuesta termina en La.',
          'Cada respuesta dura lo mismo que su pregunta.',
          'Dejé un silencio corto entre pregunta y respuesta.',
          'Al menos una respuesta repite el comienzo o el ritmo de su pregunta.'
        ]
      },
      errores: [
        'Terminar la pregunta en La: si la pregunta ya cierra, la respuesta sobra. Termínala en Mi, Re o Sol.',
        'Responder con una frase mucho más larga: la conversación se desequilibra. Mantén el mismo largo.',
        'Pegar la respuesta a la pregunta: sin silencio no se oyen dos frases, sino una sola.'
      ],
      video: { titulo: 'Pregunta y respuesta: improvisa como si conversaras', minutos: 4, puntos: ['De dónde viene la pregunta y respuesta.', 'Notas que abren y notas que cierran.', 'Responder con el mismo ritmo.', 'Cuatro parejas sobre Am7.'], url: null }
    },
    {
      id: '4.19',
      bloque: 'impro',
      titulo: 'Motivo y variación',
      objetivo: 'Tocas un motivo y cinco variaciones suyas en una frase de ocho compases.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Un **motivo** es una idea corta, de tres a cinco notas, con un ritmo que se reconoce. Beethoven construyó el primer movimiento de su Quinta sinfonía (1808) con un motivo de cuatro notas. Cuando improvisas, variar un motivo hace que el oyente te siga.' },
        { t: 'tabla', cab: ['Técnica', 'Qué haces', 'Con Mi–Sol–La'], filas: [
          ['Repetición', 'Lo tocas igual', 'Mi Sol La'],
          ['Secuencia', 'Lo mueves a otra altura de la escala', 'Re Mi Sol'],
          ['Cambio de ritmo', 'Mismas notas, otras duraciones', 'Mi (larga) Sol La'],
          ['Inversión', 'Cambias la dirección', 'La Sol Mi'],
          ['Extensión', 'Le agregas notas al final', 'Mi Sol La Do La']
        ] },
        { t: 'fig', fig: { tab: '2-5 2-8 1-5/2' }, pie: 'El motivo: Mi–Sol–La en la pentatónica de La menor.' },
        { t: 'oir', etiqueta: 'El motivo y sus variaciones en ocho compases', suena: { notas: '2-5 2-8 1-5/2 2-5 2-8 1-5/2 3-7 2-5 2-8/2 2-5/2 2-8 1-5 1-5 2-8 2-5/2 r/4 2-5 2-8 1-5 1-8 1-5/4', bpm: 80 } },
        { t: 'pasos', x: [
          'Inventa un motivo de tres notas con un ritmo claro.',
          'Tócalo dos veces igual: el oyente lo aprende.',
          'Muévelo de altura (secuencia).',
          'Cambia su ritmo o su dirección.',
          'Ciérralo con una extensión que termine en la tónica.'
        ] },
        { t: 'tip', x: 'Regla de tres: repite, repite, cambia. Dos repeticiones crean una expectativa; el cambio la sorprende.' }
      ],
      muestra: { texto: 'Escucha la frase completa. Cuenta cuántas veces reconoces el motivo, aunque cambie.' },
      practica: { texto: 'Toca cada variación por separado y a tu ritmo. Luego únelas.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca el motivo y sus variaciones en ocho compases: repetición, secuencia, cambio de ritmo, inversión y extensión.',
        criterio: '85 % de las notas correctas y a tiempo a 80 ppm (pulsos por minuto).',
        titulo: 'Variaciones sobre Mi–Sol–La',
        fuente: 'Original Guitar Challenge',
        notas: '2-5 2-8 1-5/2 2-5 2-8 1-5/2 3-7 2-5 2-8/2 2-5/2 2-8 1-5 1-5 2-8 2-5/2 r/4 2-5 2-8 1-5 1-8 1-5/4',
        bpm: 80,
        tolerancia: 0.12,
        umbral: 0.85,
        repeticiones: 1
      },
      errores: [
        'Cambiar el motivo antes de que el oyente lo aprenda: tócalo al menos dos veces igual.',
        'Variar todo a la vez: cambia una sola cosa (altura, ritmo o dirección) para que se siga reconociendo.',
        'Olvidar el silencio del compás 6: es el respiro antes del cierre.'
      ],
      video: { titulo: 'Motivo y variación: cómo improvisar con una sola idea', minutos: 5, puntos: ['Qué es un motivo.', 'Cinco formas de variarlo.', 'La regla de tres.', 'Una frase de ocho compases construida con un motivo.'], url: null }
    },
    {
      id: '4.20',
      bloque: 'impro',
      titulo: 'Improvisa en dórico',
      objetivo: 'Improvisas 16 compases en La dórico sobre Am7–D destacando el Fa♯.',
      minutos: 35,
      ensena: [
        { t: 'p', x: 'Sobre un vamp **Am7–D**, la pentatónica de La menor funciona pero suena genérica. El modo **dórico** agrega Si y Fa♯, y el Fa♯ es justo la 3.ª del acorde D. Ese es el sonido del funk, del jazz modal y de muchos solos de rock latino.' },
        { t: 'tabla', cab: ['Nota', 'Grado en La dórico', 'Sobre Am7', 'Sobre D'], filas: [
          ['La', '1', 'Fundamental', '5.ª'],
          ['Si', '2', '9.ª: color', '6.ª: color'],
          ['Do', '♭3', '3.ª menor', '7.ª menor: tensión'],
          ['Re', '4', '11.ª: color', 'Fundamental'],
          ['Mi', '5', '5.ª', '9.ª: color'],
          ['Fa♯', '6', '13.ª: la nota dórica', '3.ª: nota guía'],
          ['Sol', '♭7', '7.ª menor', '4.ª: no la sostengas']
        ] },
        { t: 'fig', fig: { escala: { tonica: 'A', tipo: 'dorica', desde: 5, hasta: 9 } }, pie: 'La dórico en la zona del traste 5.' },
        { t: 'oir', etiqueta: 'El vamp: Am7 – D', suena: { progresion: ['Am7', 'D', 'Am7', 'D'], bpm: 90, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'Una frase dórica: Mi Fa♯ Sol Fa♯ Mi Re', suena: { notas: '2-5 2-7 2-8 2-7 2-5/2 3-7/2', bpm: 90 } },
        { t: 'pasos', x: [
          'Empieza solo con la pentatónica de La menor para ubicarte.',
          'Agrega el Fa♯ (2.ª cuerda, traste 7) y cae en él cuando suene D.',
          'Agrega el Si (4.ª cuerda, traste 9, o 1.ª cuerda, traste 7) como nota de paso.',
          'Vuelve a La o a Mi cuando suene Am7.',
          'Toma un motivo de la lección anterior y adáptalo al modo.'
        ] },
        { t: 'tip', x: 'No sostengas Fa natural: no está en el modo, convierte el sonido en menor natural y choca con el Fa♯ del D.' }
      ],
      muestra: { texto: 'Escucha una improvisación dórica de ejemplo. Fíjate en que el Fa♯ suena casi siempre sobre el D.', compases: VAMP_DORICO, bpm: 90, notas: '3-5 3-7 2-5/2 2-7 2-5 3-7/2 2-5 2-8 2-5 3-5 2-7/2 r/2 2-5 2-8 1-5/2 2-7/2 3-7 r 3-4 3-5 3-7 2-5 2-7 3-7/2 r 3-5 3-7 2-5/2 2-7 2-8 2-7/2 1-5 2-8 2-5/2 2-7 2-5 3-7/2 2-5 3-7 3-5 3-4 2-7 3-7/2 r 3-5 3-4 4-5 3-5 4-7/3 r' },
      practica: { texto: 'Improvisa sobre el vamp a menor velocidad. Primero solo pentatónica; luego suma Fa♯ y Si.', ajustes: { bpm: 76 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Improvisa 16 compases en La dórico sobre el vamp Am7–D.',
        criterio: '16 compases con 85 % de las notas en La dórico y todas las casillas de la lista marcadas.',
        bpm: 90,
        compas: 4,
        compases: 16,
        requisitos: { escala: { tonica: 'A', tipo: 'dorica' }, enEscala: 0.85 },
        lista: [
          'Toqué Fa♯ sobre el acorde D al menos dos veces.',
          'Usé también el Si, no solo la pentatónica.',
          'Mis frases tienen principio y final, con silencios.',
          'Usé un motivo y lo varié.',
          'Terminé la improvisación en La.'
        ]
      },
      errores: [
        'Quedarse en la pentatónica: suena bien pero no suena dórico. El Fa♯ es obligatorio.',
        'Tocar Fa natural por costumbre de la escala menor: revisa la 2.ª cuerda, traste 7 (Fa♯), no el traste 6.',
        'Ignorar el cambio de acorde: el modo es el mismo, pero sobre D el Fa♯ es nota guía y sobre Am7 es color.'
      ],
      video: { titulo: 'Improvisa en modo dórico sobre Am7–D', minutos: 6, puntos: ['Por qué el dórico encaja en Am7–D.', 'Fa♯ y Si: las dos notas nuevas.', 'Qué nota es guía y cuál es color en cada acorde.', 'Un solo dórico de ejemplo.'], url: null }
    },
    // ───────────────────────────── Composición ─────────────────────────────
    {
      id: '4.21',
      bloque: 'composicion',
      titulo: 'Tu progresión propia',
      objetivo: 'Compones y tocas a tiempo una progresión de 8 compases en Sol mayor con una sorpresa armónica.',
      minutos: 35,
      ensena: [
        { t: 'p', x: 'Componer una progresión es escoger un camino entre tónica, subdominante y dominante. Ya tienes las piezas: el campo armónico, los dominantes secundarios, el préstamo y los acordes de color. Ahora las ordenas con intención.' },
        { t: 'pasos', x: [
          'Elige la tonalidad. Para este reto: Sol mayor.',
          'Decide el viaje en funciones: por ejemplo T – S – D – T o T – T – S – D.',
          'Escoge un acorde para cada función: I, vi o iii para T; IV o ii para S; V o V7 para D.',
          'Agrega una sola sorpresa: un dominante secundario (B7 antes de Em), un préstamo (Cm después de C) o un color (Cmaj7 en vez de C).',
          'Escríbela en grados y en cifrado. Tócala en bucle y cambia lo que no te convenza.'
        ] },
        { t: 'tabla', cab: ['Receta', 'Grados', 'En Sol'], filas: [
          ['Viaje clásico', 'I – IV – V – I', 'G – C – D – G'],
          ['Balada', 'I – vi – IV – V', 'G – Em – C – D'],
          ['Circular', 'vi – IV – I – V', 'Em – C – G – D'],
          ['Con dominante secundario', 'I – V7/vi – vi – IV', 'G – B7 – Em – C'],
          ['Con préstamo', 'I – IV – iv – I', 'G – C – Cm – G']
        ] },
        { t: 'fig', fig: { acordes: ['G', 'Am', 'Bm', 'C', 'D', 'Em'] }, pie: 'El campo armónico de Sol: tu material de partida.' },
        { t: 'oir', etiqueta: 'Un ejemplo con dos sorpresas', suena: { progresion: ['G', 'B7', 'Em', 'C', 'G', 'Cm', 'D', 'G'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Las progresiones genéricas no tienen dueño: nadie es propietario de I–V–vi–IV. Lo que hace tuya una canción es la melodía, el ritmo y el arreglo.' }
      ],
      muestra: { texto: 'Escucha el ejemplo y fíjate en las dos sorpresas: B7 antes de Em y Cm antes de D.', compases: ['G', 'B7', 'Em', 'C', 'G', 'Cm', 'D', 'G'] },
      practica: { texto: 'Toca varias versiones de tu progresión en bucle antes de escogerla. Anota la que más te guste en tu cuaderno.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Compón una progresión de 8 compases en Sol mayor, escríbela en tu cuaderno y tócala a tiempo con un rasgueo que conozcas.',
        criterio: 'Usas al menos 4 acordes distintos de la familia de Sol, 80 % de los golpes a tiempo y todas las casillas de la lista marcadas.',
        bpm: 80,
        compas: 4,
        compases: 8,
        requisitos: {
          acordesDe: ['G', 'Am', 'Bm', 'C', 'D', 'Em', 'Gmaj7', 'Am7', 'Bm7', 'Cmaj7', 'D7', 'Em7', 'Cadd9', 'Dsus4', 'D/F#', 'G/B', 'E7', 'B7', 'A7', 'Cm', 'F'],
          minAcordes: 4,
          ritmoMin: 0.8
        },
        lista: [
          'Mi progresión empieza en Sol, la tónica.',
          'Tiene al menos un acorde de cada función: tónica, subdominante y dominante.',
          'Tiene una sorpresa: un dominante secundario, un préstamo o un acorde de color.',
          'El último acorde lleva de vuelta al primero cuando la toco en bucle.',
          'La escribí en grados y en cifrado, y le puse nombre.'
        ]
      },
      errores: [
        'Llenar la progresión de sorpresas: una basta. Si todo es sorpresa, nada lo es.',
        'Quedarse sin dominante: sin V o V7 la progresión no regresa con fuerza a la tónica.',
        'Cambiar el rasgueo en cada compás: mantén uno fijo para que se oiga la armonía.'
      ],
      video: { titulo: 'Compón tu propia progresión de acordes', minutos: 5, puntos: ['Pensar en funciones: T, S y D.', 'Cinco recetas en Sol.', 'Agregar una sola sorpresa.', 'Probar en bucle y escoger.'], url: null }
    },
    {
      id: '4.22',
      bloque: 'composicion',
      titulo: 'Tu ritmo propio',
      objetivo: 'Inventas un patrón de rasgueo, lo escribes con letras y lo tocas a tiempo durante 8 compases.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'El rasgueo es la huella de una canción. El mismo Sol–Do–Re suena a bambuco, a bossa o a balada según el ritmo. Inventar tu patrón es la forma más rápida de que la canción suene a ti.' },
        { t: 'pasos', x: [
          'Elige el compás: 4/4 (8 casillas de corchea) o 3/4 y 6/8 (6 casillas).',
          'Pon un golpe abajo o el bajo en el tiempo 1. Es el ancla.',
          'Decide dónde va el acento: en 2 y 4 suena a pop y rock; en los contratiempos (las «y»), a funk y reggae.',
          'Llena algunas casillas con golpes arriba y deja otras en el aire (_). Los silencios hacen el ritmo.',
          'Agrega un chasquido (X) donde quieras un golpe de caja.',
          'Escríbelo con letras, cuéntalo en voz alta y tócalo sobre un solo acorde antes de usarlo en la progresión.'
        ] },
        { t: 'tabla', cab: ['Patrón', 'Letras', 'Carácter'], filas: [
          ['Base', 'D_DU_UDU', 'El comodín que ya conoces'],
          ['Con chasquido', 'D_XU_UXU', 'Funk suave: la X hace de caja en 2 y 4'],
          ['Sincopado', 'D__UD_DU', 'Empuja: golpe en la «y» del 2'],
          ['Bajo y acorde', 'B_RUB_RU', 'Bajo en 1 y 3, acorde en medio'],
          ['En 6/8', 'D_UD_U', 'Balanceo en dos grupos de tres']
        ] },
        { t: 'fig', fig: { ritmo: 'D_XU_UXU', compas: 4 }, pie: 'Un patrón con chasquido en 2 y 4.' },
        { t: 'oir', etiqueta: 'Con chasquido, sobre Am', suena: { ritmo: 'D_XU_UXU', acorde: 'Am', bpm: 85, compases: 2 } },
        { t: 'oir', etiqueta: 'Sincopado, sobre G', suena: { ritmo: 'D__UD_DU', acorde: 'G', bpm: 85, compases: 2 } },
        { t: 'tip', x: 'Un buen patrón se puede decir con sílabas. Si no lo puedes cantar con «pa» y «ta», todavía no lo tienes claro.' }
      ],
      muestra: { texto: 'Escucha cómo un patrón inventado se escribe con letras, se cuenta y se toca.', compases: ['Am', 'G', 'Am', 'G', 'Am', 'G', 'Am', 'G'], patron: 'D_XU_UXU' },
      practica: { texto: 'Toca tu patrón sobre un solo acorde hasta que no tengas que pensarlo. Luego agrega el cambio de acorde.', ajustes: { bpm: 72 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Inventa un patrón de rasgueo en 4/4, escríbelo con letras en tu cuaderno y tócalo 8 compases sobre dos acordes de tu progresión.',
        criterio: '85 % de los golpes a tiempo frente a tu patrón, al menos 2 acordes y todas las casillas de la lista marcadas.',
        bpm: 85,
        compas: 4,
        compases: 8,
        requisitos: { minAcordes: 2, ritmoMin: 0.85 },
        lista: [
          'Escribí mi patrón con letras antes de tocarlo.',
          'Tiene al menos un golpe en contratiempo (en una «y»).',
          'Tiene al menos un acento o un chasquido.',
          'Lo repito igual durante los 8 compases.',
          'Lo probé sobre mi progresión de la lección anterior y le puse nombre.'
        ]
      },
      errores: [
        'Inventar un patrón que no puedes repetir igual: simplifícalo hasta que salga igual cuatro veces seguidas.',
        'Detener la mano en los silencios: la mano sigue moviéndose, pero no toca las cuerdas.',
        'Copiar el patrón base y cambiar una letra: busca un acento propio en un lugar distinto.'
      ],
      video: { titulo: 'Inventa tu propio rasgueo en 5 minutos', minutos: 5, puntos: ['El ancla en el tiempo 1.', 'Dónde poner el acento.', 'Silencios y chasquidos.', 'Escribir el patrón con letras.'], url: null }
    },
    {
      id: '4.23',
      bloque: 'composicion',
      titulo: 'Melodía sobre tus acordes',
      objetivo: 'Compones y tocas una melodía de 8 compases en Do mayor que cae en notas del acorde en los tiempos fuertes.',
      minutos: 35,
      ensena: [
        { t: 'p', x: 'Una melodía que encaja con los acordes cae en **notas del acorde** en los tiempos fuertes y usa las demás notas de la escala para moverse entre ellas. Esa sola regla separa una melodía que suena bien de una que suena rara.' },
        { t: 'tabla', cab: ['Acorde', 'Notas del acorde', 'Notas de paso (escala de Do)'], filas: [
          ['C', 'Do Mi Sol', 'Re Fa La Si'],
          ['Am', 'La Do Mi', 'Si Re Fa Sol'],
          ['F', 'Fa La Do', 'Sol Si Re Mi'],
          ['G', 'Sol Si Re', 'La Do Mi Fa']
        ] },
        { t: 'pasos', x: [
          'Toca la progresión C–Am–F–G y canta encima hasta que algo te guste.',
          'En el primer tiempo de cada compás, escoge una nota del acorde.',
          'Conéctalas con notas de la escala, por pasos.',
          'Dale a la melodía un punto más alto, una sola vez, cerca del final.',
          'Repite un ritmo al menos dos veces para que se recuerde.',
          'Termina en Do.'
        ] },
        { t: 'fig', fig: { tab: '2-1 1-0 1-3/2 2-1 1-0 1-5/2 1-5 1-1 2-1/2 2-3 2-0 1-3/2' }, pie: 'Ejemplo sobre C–Am–F–G: nota del acorde en cada tiempo fuerte.' },
        { t: 'oir', etiqueta: 'El ejemplo', suena: { notas: '2-1 1-0 1-3/2 2-1 1-0 1-5/2 1-5 1-1 2-1/2 2-3 2-0 1-3/2', bpm: 80 } },
        { t: 'p', x: '**Rango**: una melodía cantable cabe en una octava y media. Si saltas más de una 5.ª, compensa volviendo por pasos en dirección contraria.' },
        { t: 'tip', x: 'Si la vas a cantar, pruébala con sílabas neutras (na, da, la) antes de pensar en palabras. Así cuidas el ritmo desde el principio.' }
      ],
      muestra: { texto: 'Escucha el ejemplo sobre la pista. En cada cambio de acorde la melodía cae en una nota del acorde nuevo.', compases: ['C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G'], bpm: 80, notas: '2-1 1-0 1-3/2 2-1 1-0 1-5/2 1-5 1-1 2-1/2 2-3 2-0 1-3/2 2-1 1-0 1-3/2 1-0 2-3 2-1/2 2-1 3-2 2-1/2 2-3 2-0 2-1/2' },
      practica: { texto: 'Improvisa melodías sobre la pista hasta que una se repita en tu cabeza. Esa es la que escribes.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Compón una melodía de 8 compases en Do mayor sobre C–Am–F–G, escríbela en tu cuaderno y tócala sobre la pista.',
        criterio: '8 compases con 90 % de las notas en Do mayor y todas las casillas de la lista marcadas.',
        bpm: 80,
        compas: 4,
        compases: 8,
        requisitos: { escala: { tonica: 'C', tipo: 'mayor' }, enEscala: 0.9 },
        lista: [
          'En el primer tiempo de cada compás toco una nota del acorde.',
          'La melodía tiene un punto más alto, una sola vez.',
          'Repito un ritmo al menos dos veces.',
          'Termino en Do.',
          'Se puede cantar: no hay saltos imposibles.'
        ]
      },
      errores: [
        'Caer en Fa sobre C en el tiempo 1: choca con el Mi del acorde. Úsalo de paso, no de apoyo.',
        'Escribir una melodía que solo sube o solo baja: dale un arco con un punto alto.',
        'No repetir nada: sin repetición la melodía no se recuerda.'
      ],
      video: { titulo: 'Cómo escribir una melodía que encaje con tus acordes', minutos: 6, puntos: ['Notas del acorde en los tiempos fuertes.', 'Notas de paso para moverse.', 'El punto más alto.', 'Repetir un ritmo para que se recuerde.'], url: null }
    },
    {
      id: '4.24',
      bloque: 'composicion',
      titulo: 'La forma: verso, coro y puente',
      objetivo: 'Identificas la función de cada sección de una canción y cómo se logra el contraste entre ellas.',
      minutos: 20,
      ensena: [
        { t: 'p', x: 'La **forma** es el mapa de una canción: qué secciones tiene y en qué orden. Una buena forma alterna repetición, para que el oyente se ubique, y contraste, para que no se aburra.' },
        { t: 'tabla', cab: ['Sección', 'Función', 'Rasgos típicos'], filas: [
          ['Intro', 'Presenta tono y ritmo', '2 a 8 compases; a menudo el gancho o los acordes del coro'],
          ['Verso', 'Cuenta la historia', 'Melodía media o grave, menos intensidad; la música se repite y las palabras cambian'],
          ['Precoro', 'Prepara el coro', 'Sube la tensión; suele terminar en V o en IV'],
          ['Coro', 'Dice la idea central', 'Más agudo e intenso; tiene el gancho y el título; se repite igual'],
          ['Puente', 'Contrasta', 'Aparece una vez; otros acordes (empieza en IV o vi) y otra melodía'],
          ['Outro', 'Cierra', 'Repite el gancho, se desvanece o termina con un golpe']
        ] },
        { t: 'tabla', cab: ['Forma', 'Esquema', 'Dónde aparece'], filas: [
          ['Estrófica', 'A A A', 'Coplas y villancicos'],
          ['AABA', 'A A B A', 'Boleros, jazz, canciones de los años 30 a 50'],
          ['Verso–coro', 'V C V C', 'Pop, rock, vallenato'],
          ['Verso–coro–puente', 'V C V C P C', 'Pop y rock de hoy']
        ] },
        { t: 'oir', etiqueta: 'Verso en I y coro que empieza en IV', suena: { progresion: ['G', 'Em', 'C', 'D', 'C', 'D', 'G', 'G'], bpm: 84, patron: 'D_DU_UDU' } },
        { t: 'pasos', x: [
          'Escribe el coro primero: es lo que la gente recuerda.',
          'Construye el verso para que lleve al coro: más grave y menos denso.',
          'Si el coro llega muy de golpe, agrega un precoro de 4 compases.',
          'Si la canción se siente repetitiva después del segundo coro, escribe un puente.',
          'Dibuja el mapa en papel, con los compases de cada sección, antes de grabar.'
        ] },
        { t: 'tip', x: 'Contraste en tres capas: melodía (el coro más agudo), ritmo (el coro más denso) y armonía (el coro empieza en otro acorde, por ejemplo IV en vez de I).' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: reconoce la sección por su función y por lo que se repite o cambia en cada vuelta.' },
      practica: { texto: 'Escoge una canción tradicional que conozcas y dibuja su mapa de secciones antes de responder.', ajustes: {
        minimo: 5,
        preguntas: [
          { p: '¿Qué sección cuenta la historia y cambia las palabras en cada vuelta?', op: ['El coro', 'El verso', 'El outro'], ok: 1, por: 'El verso cuenta la historia: la música se repite y las palabras cambian. El coro, en cambio, se repite igual.' },
          { p: '¿Para qué sirve la intro?', op: ['Para presentar el tono y el ritmo', 'Para decir la idea central', 'Para contrastar con otros acordes'], ok: 0, por: 'La intro dura de 2 a 8 compases y presenta el tono y el ritmo, a menudo con el gancho o los acordes del coro.' },
          { p: '¿Qué esquema tiene la forma estrófica?', op: ['A A B A', 'V C V C', 'A A A'], ok: 2, por: 'La forma estrófica repite la misma música en cada estrofa: A A A, como en las coplas y los villancicos.' },
          { p: 'Tu canción se siente repetitiva después del segundo coro. ¿Qué agregas?', op: ['Un puente con otra melodía', 'Un verso más con la misma música', 'Otra vuelta igual del coro'], ok: 0, por: 'El puente aparece una vez, con otros acordes y otra melodía: rompe la repetición antes del último coro.' },
          { p: 'El coro llega muy de golpe después del verso. ¿Qué agregas?', op: ['Un outro de 4 compases', 'Un precoro de 4 compases', 'Una intro de 4 compases'], ok: 1, por: 'El precoro sube la tensión y prepara el coro; suele terminar en V o en IV.' },
          { p: 'Frente al verso, ¿cómo suele ser el coro?', op: ['Más grave y menos intenso', 'Igual de alto, con otro ritmo', 'Más agudo y más intenso'], ok: 2, por: 'El coro es el punto alto de la canción: más agudo e intenso, con el gancho y el título.' },
          { p: '¿En qué tres capas se logra el contraste entre verso y coro?', op: ['Volumen, tempo y afinación', 'Melodía, ritmo y armonía', 'Intro, puente y outro'], ok: 1, por: 'El coro contrasta por la melodía (más aguda), el ritmo (más denso) y la armonía (empieza en otro acorde, como el IV).' }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde sobre la forma de la canción y el contraste entre secciones.',
        criterio: 'Aciertas 6 de 7 preguntas.',
        minimo: 6,
        preguntas: [
          { p: '¿Qué sección se repite con las mismas palabras y tiene el gancho?', op: ['El verso', 'El coro', 'El puente'], ok: 1, por: 'El coro dice la idea central y se repite igual; el verso cambia las palabras.' },
          { p: '¿Qué sección aparece una sola vez y trae contraste?', op: ['El precoro', 'El coro', 'El puente'], ok: 2, por: 'El puente aparece una vez, con otros acordes y otra melodía.' },
          { p: 'En la forma AABA, ¿qué es la B?', op: ['Una sección contrastante entre las A', 'Una introducción antes de las A', 'Un final después de las A'], ok: 0, por: 'AABA: dos secciones iguales, una distinta y la vuelta a la primera.' },
          { p: '¿Qué hace un precoro?', op: ['Repite el verso con menos intensidad', 'Sube la tensión y prepara el coro', 'Cierra la canción con el gancho'], ok: 1, por: 'El precoro crea expectativa y suele terminar en V o IV.' },
          { p: 'Tu verso empieza en I. ¿Cómo das contraste al coro desde la armonía?', op: ['Empezándolo en I, igual que el verso', 'Bajando el volumen del rasgueo', 'Empezándolo en IV o en vi'], ok: 2, por: 'Arrancar el coro en otro grado lo distingue del verso desde el primer compás.' },
          { p: '¿Qué esquema corresponde a verso–coro–puente?', op: ['A A A', 'V C V C P C', 'V V V C'], ok: 1, por: 'Dos vueltas de verso y coro, el puente y el coro final.' },
          { p: 'Tu coro suena igual de intenso que el verso. ¿Qué cambias primero?', op: ['Subo la melodía y hago más denso el ritmo', 'Alargo el verso y repito más el coro', 'Bajo la melodía y dejo el mismo ritmo'], ok: 0, por: 'El contraste viene de la altura de la melodía y de la densidad del ritmo.' }
        ]
      },
      errores: [
        'Escribir verso y coro con la misma melodía y los mismos acordes: no hay contraste y el coro no se siente como llegada. Cambia al menos la altura de la melodía, el ritmo o el primer acorde del coro.',
        'Poner un puente por obligación: si la canción no se siente repetitiva, no lo necesita.',
        'Hacer un verso más intenso que el coro: el coro debe ser el punto alto de energía.'
      ],
      video: { titulo: 'Forma de una canción: verso, coro y puente', minutos: 5, puntos: ['La función de cada sección.', 'Cuatro formas frecuentes.', 'Contraste en melodía, ritmo y armonía.', 'Cómo dibujar el mapa de tu canción.'], url: null }
    },
    {
      id: '4.25',
      bloque: 'composicion',
      titulo: 'Prosodia y letra propia',
      objetivo: 'Reconoces cómo encajar las palabras en la melodía y qué técnicas te ayudan a escribir versos propios sin copiar.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La **prosodia** consiste en que las palabras suenen naturales al cantarlas: la sílaba acentuada de cada palabra cae en un tiempo fuerte o en una nota larga. Si el acento cae mal, el oyente entiende otra palabra o nota que algo está forzado.' },
        { t: 'tabla', cab: ['Palabra', 'Tipo', 'Sílaba fuerte', 'Dónde ponerla'], filas: [
          ['co-ra-ZÓN', 'Aguda', 'La última', 'En un tiempo fuerte o al final de la frase'],
          ['ca-MI-no', 'Llana', 'La penúltima', 'En un tiempo fuerte, con la última sílaba débil después'],
          ['MÚ-si-ca', 'Esdrújula', 'La antepenúltima', 'Al empezar el pulso, con dos sílabas débiles después']
        ] },
        { t: 'pasos', x: [
          'Escribe la melodía primero y cántala con sílabas neutras (na, da, la).',
          'Marca qué notas son fuertes: tiempos 1 y 3, o notas largas.',
          'Busca palabras cuya sílaba acentuada caiga en esas notas.',
          'Cuenta sílabas: al cantar, la vocal final de una palabra y la inicial de la siguiente se unen en una sola (sinalefa).',
          'Lee el verso en voz alta como si hablaras. Si cantado suena distinto a hablado, cambia la palabra o mueve la nota.'
        ] },
        { t: 'h', x: 'Escribe versos propios' },
        { t: 'lista', x: [
          '**Escribe desde lo que viviste**: un lugar, una persona, un objeto concreto. Lo concreto hace única tu obra.',
          '**Muestra, no expliques**: en vez de decir «estoy triste», describe la taza fría o la silla vacía.',
          '**Usa los cinco sentidos**: un olor, un sonido, una textura.',
          '**Rima con libertad**: la asonante (camino / olvido: coinciden solo las vocales) suena más natural que la consonante (camino / destino: coinciden todas las letras).',
          '**Pon el título en el coro** y repítelo: es tu gancho en palabras.',
          '**No copies versos ajenos**, ni frases enteras ni imágenes famosas. Si una línea te suena demasiado conocida, probablemente lo es: cámbiala por una imagen tuya.'
        ] },
        { t: 'tip', x: 'Lleva una libreta o una nota en el celular para frases, imágenes y títulos que se te ocurran en el día. Cuando te sientes a escribir, ya tendrás material propio para escoger.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: separa la palabra en sílabas, busca la acentuada y ponla en el tiempo fuerte.' },
      practica: { texto: 'Toma tu melodía de la lección 4.23, cántala con «na» y marca las notas fuertes antes de responder.', ajustes: {
        minimo: 5,
        preguntas: [
          { p: 'La palabra «música» va en tres notas. ¿Qué sílaba va en el tiempo fuerte?', op: ['mú', 'si', 'ca'], ok: 0, por: 'Música es esdrújula: el acento está en «mú». Va al empezar el pulso, con dos sílabas débiles después.' },
          { p: '¿Qué pareja de palabras rima en asonante?', op: ['luna / duda', 'luna / cuna', 'luna / lunar'], ok: 0, por: 'En «luna» y «duda» coinciden solo las vocales desde la acentuada (u–a). «Luna» y «cuna» coinciden en todas las letras: es rima consonante.' },
          { p: 'Al cantar «ventana», la nota larga cae en «na» y se oye «ventaná». ¿Cómo lo corriges?', op: ['Alargo también la sílaba «ven»', 'Canto más fuerte la sílaba «na»', 'Muevo la nota larga a «ta»'], ok: 2, por: 'Ventana es llana: el acento está en «ta». La nota larga debe caer ahí, con «na» débil después.' },
          { p: 'Tu verso usa una frase hecha que has oído muchas veces. ¿Qué haces?', op: ['La cambio por una imagen mía', 'Le cambio el orden a las palabras', 'La dejo: así el oyente la entiende'], ok: 0, por: 'Una frase hecha no dice nada tuyo, aunque la reordenes. Una imagen concreta de lo que viviste hace única tu obra.' },
          { p: '¿Qué línea muestra la alegría en vez de explicarla?', op: ['Estoy feliz desde que llegaste', 'Pongo dos platos en la mesa otra vez', 'La alegría es lo mejor que existe'], ok: 1, por: 'Los dos platos son una imagen concreta: el oyente siente la compañía sin que se la expliquen.' },
          { p: 'Con sinalefa, ¿cuántas sílabas se cantan en «una amiga»?', op: ['Tres', 'Cuatro', 'Cinco'], ok: 1, por: 'La «a» final de «una» y la inicial de «amiga» se unen al cantar: u-na-a-mi-ga se canta u-naa-mi-ga, cuatro sílabas.' },
          { p: 'Ya tienes un título. ¿Cómo lo vuelves gancho?', op: ['Lo uso una vez en el primer verso', 'Lo guardo para el puente', 'Lo repito en el coro'], ok: 2, por: 'Repetido en el coro, el título se vuelve el gancho en palabras y el oyente lo recuerda.' }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde sobre prosodia, rima y escritura propia.',
        criterio: 'Aciertas 6 de 7 preguntas.',
        minimo: 6,
        preguntas: [
          { p: 'La palabra «camino» va en tres notas: corta, larga, corta. ¿Qué sílaba va en la nota larga?', op: ['ca', 'mi', 'no'], ok: 1, por: 'Camino es llana: el acento está en «mi». La nota larga debe coincidir con él.' },
          { p: '¿Qué es una rima asonante?', op: ['Coinciden todas las letras desde la vocal acentuada', 'Los versos tienen el mismo número de sílabas', 'Coinciden solo las vocales desde la vocal acentuada'], ok: 2, por: 'Camino y olvido riman en asonante: coinciden la i acentuada y la o final.' },
          { p: '«Corazón» es aguda. ¿Dónde suena más natural su última sílaba?', op: ['En una nota corta y débil', 'En un tiempo fuerte o en una nota larga', 'En la nota más grave de la frase'], ok: 1, por: 'La sílaba fuerte de una aguda es la última; debe caer en un lugar fuerte de la melodía.' },
          { p: 'Escribes un verso que suena idéntico al de un tema famoso. ¿Qué haces?', op: ['Lo cambio por una imagen mía', 'Lo dejo porque ya funciona', 'Le cambio una palabra y lo dejo'], ok: 0, por: 'Un verso ajeno no es tuyo aunque le cambies una palabra. Escribe una imagen propia.' },
          { p: '¿Qué línea muestra en vez de explicar?', op: ['Me siento muy solo desde que te fuiste', 'La segunda taza sigue en el armario', 'La soledad es lo peor que existe'], ok: 1, por: 'La taza es una imagen concreta: el oyente siente la ausencia sin que se la expliquen.' },
          { p: '¿Qué es la sinalefa?', op: ['Repetir el título al final de cada coro', 'Rimar dos versos que están lejos entre sí', 'Unir en una sílaba las vocales de dos palabras'], ok: 2, por: 'Al cantar «mi alma», «mia» se canta como una sola sílaba.' },
          { p: '¿Dónde conviene poner el título?', op: ['En el coro, repetido', 'Solo en el último verso', 'Una vez, en el primer verso'], ok: 0, por: 'En el coro y repetido, el título se vuelve gancho y se recuerda.' }
        ]
      },
      errores: [
        'Forzar una palabra para que rime: mejor una rima asonante natural que una consonante forzada.',
        'Poner la sílaba débil en la nota larga: el oyente entiende otra palabra. Lee en voz alta para comprobar.',
        'Escribir con frases hechas: si la has oído mil veces, no dice nada tuyo.'
      ],
      video: { titulo: 'Prosodia: cómo hacer que las palabras encajen en la melodía', minutos: 5, puntos: ['Agudas, llanas y esdrújulas en la melodía.', 'Contar sílabas y la sinalefa.', 'Rima asonante y consonante.', 'Mostrar en vez de explicar.', 'Escribir versos propios sin copiar.'], url: null }
    },
    {
      id: '4.26',
      bloque: 'composicion',
      titulo: 'El gancho de tu coro',
      objetivo: 'Compones y tocas un coro de 8 compases en Do mayor construido sobre un gancho que se repite.',
      minutos: 35,
      ensena: [
        { t: 'p', x: 'El **gancho** es la parte que se queda en la cabeza. Suele ser corto (uno o dos compases), se repite varias veces y tiene algo que lo distingue: una nota alta, un salto, un ritmo marcado o un silencio inesperado.' },
        { t: 'tabla', cab: ['Tipo de gancho', 'Qué es', 'Cómo construirlo'], filas: [
          ['Melódico', 'Una frase cantable', 'Motivo de 3 a 6 notas, con una nota alta o un salto'],
          ['Rítmico', 'Un ritmo que se reconoce', 'La misma figura rítmica con notas distintas'],
          ['De guitarra (riff)', 'Una frase instrumental', 'Dos compases que se repiten tal cual'],
          ['De palabras', 'El título cantado', 'Pocas sílabas, en la nota más alta del coro']
        ] },
        { t: 'pasos', x: [
          'Escoge el motivo más pegajoso de tus improvisaciones o melodías anteriores.',
          'Recórtalo a dos compases o menos.',
          'Ponlo al principio del coro y repítelo: un coro de 8 compases puede ser gancho – respuesta – gancho – cierre.',
          'Haz que el gancho tenga la nota más alta de lo que llevas de canción.',
          'Cántalo de memoria al día siguiente. Si no lo recuerdas, todavía no es un gancho.'
        ] },
        { t: 'fig', fig: { tab: '1-3 1-5 1-3 1-0 2-1/2 r/2' }, pie: 'Un gancho original de un compás y medio en Do mayor.' },
        { t: 'oir', etiqueta: 'Gancho y gancho con otro final', suena: { notas: '1-3 1-5 1-3 1-0 2-1/2 r/2 1-3 1-5 1-3 1-0 2-3/2 r/2', bpm: 84 } },
        { t: 'oir', etiqueta: 'Pista de un coro que empieza en IV', suena: { progresion: ['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'C'], bpm: 84, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Menos es más: los ganchos más fuertes usan pocas notas. Si el tuyo tiene más de seis, intenta quitar la mitad.' }
      ],
      muestra: { texto: 'Escucha el coro de ejemplo: el gancho aparece en los compases 1, 3 y 5, y el 7 cierra en Do.', compases: ['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'C'], bpm: 84, notas: '1-3 1-5 1-3 1-0 2-1/2 r/2 1-3 1-5 1-3 1-0 2-3/2 r/2 1-3 1-5 1-3 1-0 2-1/2 r/2 1-0 2-3 2-1/2 2-1/4' },
      practica: { texto: 'Canta y toca tu gancho sobre la pista hasta que salga igual cada vez.', ajustes: { bpm: 72 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Escribe el coro de tu canción: 8 compases en Do mayor con un gancho que se repite. Tócalo en la guitarra sobre la pista del coro.',
        criterio: '8 compases con 90 % de las notas en Do mayor y todas las casillas de la lista marcadas.',
        bpm: 84,
        compas: 4,
        compases: 8,
        requisitos: { escala: { tonica: 'C', tipo: 'mayor' }, enEscala: 0.9 },
        lista: [
          'Mi gancho dura dos compases o menos.',
          'Aparece al menos tres veces en los 8 compases.',
          'Tiene la nota más alta de la melodía o un ritmo muy marcado.',
          'El coro termina en Do.',
          'Lo canté de memoria al día siguiente.'
        ]
      },
      errores: [
        'Hacer un gancho largo: si dura más de dos compases, es una melodía, no un gancho. Recórtalo.',
        'Usarlo una sola vez: el gancho funciona por repetición.',
        'Esconderlo en el registro grave: ponlo arriba, donde se oye.'
      ],
      video: { titulo: 'Cómo escribir un gancho que se quede en la cabeza', minutos: 5, puntos: ['Qué hace pegajoso un gancho.', 'Cuatro tipos de gancho.', 'Gancho – respuesta – gancho – cierre.', 'La prueba del día siguiente.'], url: null }
    },
    // ───────────────────────────── Arreglo ─────────────────────────────
    {
      id: '4.27',
      bloque: 'arreglo',
      titulo: 'Intro y outro',
      objetivo: 'Tocas a tiempo una pieza con intro, verso y outro, cambiando de sección sin perder el pulso.',
      minutos: 30,
      ensena: [
        { t: 'p', x: 'La **intro** es la primera impresión: presenta el tono, el pulso y el carácter en pocos compases. El **outro** cierra y deja la última sensación. Las dos se construyen con material de la propia canción.' },
        { t: 'tabla', cab: ['Recurso', 'En la intro', 'En el outro'], filas: [
          ['Acordes del coro, arpegiados o con otro voicing', 'Anticipa sin gastar el coro', 'El coro se desarma'],
          ['El gancho en la guitarra', 'El oyente lo aprende antes de oírlo cantado', 'Lo último que se oye'],
          ['Vamp de dos acordes', 'Crea expectativa', 'Se desvanece'],
          ['Cadencia final', '—', 'IV–I, ♭VII–IV–I o V–I con golpe final'],
          ['Ritardando', '—', 'Frena el pulso en los dos últimos compases']
        ] },
        { t: 'pasos', x: [
          'Decide el largo: 2, 4 u 8 compases.',
          'Escoge un material de tu canción: acordes del coro, el gancho o un vamp.',
          'Cambia algo para que no sea igual a la sección original: otro voicing, otro rasgueo o menos cuerdas.',
          'Para el outro, elige entre tres finales: golpe seco en el I, ritardando con acorde largo o repetición que se desvanece.',
          'Ensaya la cuenta de entrada y el último golpe hasta que sean exactos.'
        ] },
        { t: 'fig', fig: { acordes: ['Cmaj7', 'Fmaj7'] }, pie: 'Los acordes de la intro: Cmaj7 y Fmaj7.' },
        { t: 'oir', etiqueta: 'Intro con acordes de color', suena: { progresion: ['Cmaj7', 'Fmaj7', 'Cmaj7', 'Fmaj7'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'oir', etiqueta: 'Outro ♭VII–IV–I', suena: { progresion: ['C', 'Bb', 'F', 'C'], bpm: 80, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'Truco de arreglista: la intro usa los acordes del coro, pero con la mitad de intensidad. Así el coro suena a llegada cuando por fin aparece.' }
      ],
      muestra: { texto: 'Escucha la pieza completa y fíjate en los cambios de sección en los compases 5 y 13.' },
      practica: { texto: 'Practica solo las uniones: el compás 4 con el 5, y el 12 con el 13. Luego toca todo más lento.', ajustes: { bpm: 66 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca la pieza completa: intro con acordes de color, verso y outro con ♭VII–IV–I, un compás por acorde.',
        criterio: '80 % de los golpes a tiempo y el acorde correcto en 12 de 16 compases.',
        titulo: 'Ventana abierta',
        fuente: 'Original Guitar Challenge',
        bpm: 80,
        compas: 4,
        patron: 'D_DU_UDU',
        compases: ['Cmaj7', 'Fmaj7', 'Cmaj7', 'Fmaj7', 'C', 'Am', 'F', 'G', 'C', 'Am', 'Dm7', 'G7', 'C', 'Bb', 'F', 'C'],
        secciones: [{ nombre: 'Intro', desde: 0 }, { nombre: 'Verso', desde: 4 }, { nombre: 'Outro', desde: 12 }],
        tolerancia: 0.1,
        umbralRitmo: 0.8,
        umbralAcordes: 0.75,
        cuentaAtras: 1
      },
      errores: [
        'Tocar la intro con la misma intensidad que el verso: la intro presenta, no explota. Baja la intensidad: toca menos cuerdas o un rasgueo más suave.',
        'Llegar tarde al B♭ del outro: es la única cejilla nueva. Prepárala desde el tercer tiempo del compás anterior.',
        'Terminar sin decidir el final: el último C dura su compás completo y se apaga con la mano, no se deja morir al azar.'
      ],
      video: { titulo: 'Cómo hacer una intro y un final para tu canción', minutos: 4, puntos: ['Intro con material del coro.', 'Cambiar el voicing para no gastar el coro.', 'Tres finales: golpe, ritardando o desvanecimiento.', 'La pieza completa.'], url: null }
    },
    {
      id: '4.28',
      bloque: 'arreglo',
      titulo: 'Dinámica: el arco de la canción',
      objetivo: 'Tocas 16 compases a tiempo con una diferencia clara de intensidad entre una sección suave y una fuerte.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'La **dinámica** es la intensidad de la música y cómo cambia. No es solo volumen: cuenta cuántas cuerdas suenan, qué tan denso es el ritmo, en qué registro tocas y con qué técnica. Una canción con la misma intensidad de principio a fin aburre, aunque esté bien tocada.' },
        { t: 'tabla', cab: ['Para bajar la intensidad', 'Para subirla'], filas: [
          ['Arpegio o bajo y acorde (B_R_B_R_)', 'Rasgueo completo en seis cuerdas'],
          ['Palm mute', 'Cuerdas abiertas que suenan'],
          ['Solo las cuerdas agudas o solo las graves', 'Todas las cuerdas'],
          ['Negras (D_D_D_D_)', 'Corcheas (D_DUDUDU)'],
          ['Ataque suave, púa cerca del mástil', 'Ataque firme, púa cerca del puente']
        ] },
        { t: 'p', x: 'Planea el **arco**: verso suave, coro fuerte, puente más bajo, último coro el más fuerte, final. Ponle a cada sección un número de 1 a 10 y escríbelo en tu mapa.' },
        { t: 'oir', etiqueta: 'Intensidad 3: bajo y acorde', suena: { ritmo: 'B_R_B_R_', acorde: 'C', bpm: 80, compases: 2 } },
        { t: 'oir', etiqueta: 'Intensidad 8: corcheas abiertas', suena: { ritmo: 'D_DUDUDU', acorde: 'C', bpm: 80, compases: 2 } },
        { t: 'pasos', x: [
          'Toca 8 compases suaves: arpegio o palm mute, mano relajada.',
          'En el compás 8 haz un crescendo: un poco más fuerte en cada golpe.',
          'Toca 8 compases fuertes: rasgueo abierto en todas las cuerdas.',
          'Mantén el pulso: el error más común es acelerar al subir y frenar al bajar.'
        ] },
        { t: 'tip', x: 'Grábate con el celular quieto y a la misma distancia. Si en la grabación no se oye la diferencia, exagera: lo que a ti te parece mucho, al oyente le llega a medias.' }
      ],
      muestra: { texto: 'Escucha 8 compases suaves con bajo y acorde, el crescendo y 8 compases fuertes con corcheas abiertas.', compases: ['C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G'], bpm: 80, patrones: [...Array(8).fill('B_R_B_R_'), ...Array(8).fill('D_DUDUDU')] },
      practica: { texto: 'Practica el paso del compás 8 al 9 hasta que el pulso no se mueva.', ajustes: { bpm: 70 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Toca C–Am–F–G u otra progresión en Do mayor durante 16 compases: 8 suaves y 8 fuertes, con un crescendo en el medio. Grábalo.',
        criterio: 'Al menos 4 acordes, 80 % de los golpes a tiempo y todas las casillas de la lista marcadas al escuchar tu grabación.',
        bpm: 80,
        compas: 4,
        compases: 16,
        requisitos: { acordesDe: ['C', 'Am', 'F', 'G', 'Cmaj7', 'Fmaj7', 'Dm', 'Dm7', 'Em', 'G7'], minAcordes: 4, ritmoMin: 0.8 },
        lista: [
          'Los 8 primeros compases suenan suaves: arpegio, bajo y acorde o palm mute.',
          'Los 8 siguientes suenan claramente más fuertes y llenos.',
          'Hice un crescendo en el compás 8 para entrar a la parte fuerte.',
          'El pulso no se aceleró al subir la intensidad.',
          'La diferencia se oye en la grabación.'
        ]
      },
      errores: [
        'Acelerar en la parte fuerte: la energía viene del ataque y de la densidad, no de la velocidad.',
        'Tocar tan suave que se pierden golpes: suave no es tímido. Los golpes siguen sonando a tiempo.',
        'Cambiar de golpe sin preparar: el crescendo del compás 8 avisa al oyente lo que viene.'
      ],
      video: { titulo: 'Dinámica en la guitarra: de suave a fuerte sin perder el pulso', minutos: 4, puntos: ['Cinco formas de cambiar la intensidad.', 'El arco de una canción.', 'El crescendo de entrada.', 'Comprobarlo en la grabación.'], url: null }
    },
    {
      id: '4.29',
      bloque: 'arreglo',
      titulo: 'El contracanto',
      objetivo: 'Tocas un contracanto por pasos que encaja con C–Am–F–G usando notas del acorde y notas de paso.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Un **contracanto** es una segunda melodía que acompaña a la principal sin competir con ella. En la guitarra aparece como relleno entre frases de la voz o como una línea suave por debajo. Es lo que hace que un arreglo suene trabajado.' },
        { t: 'lista', x: [
          '**Muévete cuando la melodía descansa** y quédate quieto cuando la melodía se mueve.',
          '**Movimiento contrario**: si la melodía sube, el contracanto baja.',
          '**Notas guía**: usa la 3.ª y la 7.ª de cada acorde, unidas por pasos.',
          '**Otro registro**: si la voz canta en el medio, toca más grave o más agudo.',
          '**Terceras y sextas** con la melodía suenan dulces; cuartas y quintas seguidas, huecas.'
        ] },
        { t: 'tabla', cab: ['Compás', 'Acorde', 'Contracanto', 'Cuerda-traste'], filas: [
          ['1', 'C', 'Do – Si', '3-5 · 3-4'],
          ['2', 'Am', 'La – Sol', '3-2 · 3-0'],
          ['3', 'F', 'Fa – La', '4-3 · 3-2'],
          ['4', 'G', 'Si – Re', '3-4 · 3-7'],
          ['5', 'C', 'Mi – Re', '3-9 · 3-7'],
          ['6', 'Am', 'Do – La', '3-5 · 3-2'],
          ['7', 'F', 'La – Do', '3-2 · 3-5'],
          ['8', 'G', 'Si – Re', '3-4 · 3-7'],
          ['9', 'C', 'Do', '3-5']
        ] },
        { t: 'fig', fig: { tab: '3-5/2 3-4/2 3-2/2 3-0/2 4-3/2 3-2/2 3-4/2 3-7/2 3-9/2 3-7/2 3-5/2 3-2/2 3-2/2 3-5/2 3-4/2 3-7/2 3-5/4' }, pie: 'Contracanto en blancas sobre C–Am–F–G dos veces y cierre en C.' },
        { t: 'oir', etiqueta: 'El contracanto', suena: { notas: '3-5/2 3-4/2 3-2/2 3-0/2 4-3/2 3-2/2 3-4/2 3-7/2 3-9/2 3-7/2 3-5/2 3-2/2 3-2/2 3-5/2 3-4/2 3-7/2 3-5/4', bpm: 76 } },
        { t: 'p', x: 'En los dos primeros compases el contracanto baja por pasos (Do–Si–La–Sol). Es una línea clásica que encaja debajo de casi cualquier melodía sobre C–Am. Las notas que no son del acorde (Si sobre C, Sol sobre Am) caen en el tiempo débil.' },
        { t: 'tip', x: 'Toca el contracanto más suave que la melodía. Si se oye más que la voz, ya no es contracanto: es otra canción.' }
      ],
      muestra: { texto: 'Escucha el contracanto sobre la pista. Después imagina una voz cantando encima: el contracanto se mueve en los huecos.', compases: ['C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G', 'C'], bpm: 76 },
      practica: { texto: 'Toca la línea a tu ritmo y canta la fundamental de cada acorde mientras la tocas.', ajustes: { bpm: null } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca el contracanto en blancas sobre C–Am–F–G dos veces y ciérralo en C.',
        criterio: '85 % de las notas correctas y a tiempo a 76 ppm (pulsos por minuto).',
        titulo: 'Línea descendente para C–Am–F–G',
        fuente: 'Original Guitar Challenge',
        notas: '3-5/2 3-4/2 3-2/2 3-0/2 4-3/2 3-2/2 3-4/2 3-7/2 3-9/2 3-7/2 3-5/2 3-2/2 3-2/2 3-5/2 3-4/2 3-7/2 3-5/4',
        bpm: 76,
        tolerancia: 0.12,
        umbral: 0.85,
        repeticiones: 1
      },
      errores: [
        'Cortar las blancas: cada nota dura dos pulsos completos. Si la sueltas antes, el contracanto suena entrecortado.',
        'Perder la 4.ª cuerda en el compás 3: el Fa está en 4-3, no en la 3.ª cuerda.',
        'Tocar el contracanto igual de fuerte que la melodía: compiten y ninguna se entiende.'
      ],
      video: { titulo: 'Contracanto en guitarra: la segunda melodía que embellece tu arreglo', minutos: 5, puntos: ['Qué es un contracanto.', 'Moverse cuando la melodía descansa.', 'La línea descendente Do–Si–La–Sol.', 'Notas del acorde y notas de paso.'], url: null }
    },
    {
      id: '4.30',
      bloque: 'arreglo',
      titulo: 'Versión instrumental',
      objetivo: 'Arreglas y tocas 16 compases de una melodía en la guitarra, con bajo o acompañamiento, intro y cambio en la segunda vuelta.',
      minutos: 40,
      ensena: [
        { t: 'p', x: 'Una **versión instrumental** lleva la melodía a la guitarra: tocas lo que cantaría la voz y, al mismo tiempo o entre frases, la armonía. Sirve para presentar tu canción sin cantante, para tocar en una reunión o como puente instrumental.' },
        { t: 'tabla', cab: ['Técnica', 'Cómo se hace', 'Dificultad'], filas: [
          ['Melodía sobre pista', 'Tocas la melodía en las cuerdas agudas; la pista lleva los acordes', 'Baja'],
          ['Alternar', 'Melodía en una frase, rasgueo en la respuesta', 'Baja'],
          ['Bajo y melodía', 'Pulgar en el bajo del acorde en el tiempo 1; dedos en la melodía', 'Media'],
          ['Acorde-melodía', 'La nota de la melodía va arriba del voicing en las cuerdas 3-2-1', 'Media']
        ] },
        { t: 'fig', fig: { tab: '5-3+2-1 2-1 2-1 2-3 5-3+1-0/2 6-3+2-3/2 5-3+2-1 1-0 6-3+2-3 2-3 5-3+2-1/4' }, pie: 'Au clair de la lune (Tradicional francesa) con bajo y melodía: el pulgar toca Do (5-3) o Sol (6-3).' },
        { t: 'oir', etiqueta: 'Bajo y melodía', suena: { notas: '5-3+2-1 2-1 2-1 2-3 5-3+1-0/2 6-3+2-3/2 5-3+2-1 1-0 6-3+2-3 2-3 5-3+2-1/4', bpm: 80 } },
        { t: 'pasos', x: [
          'Escoge la melodía: la de tu coro o una tradicional.',
          'Pásala a las cuerdas 1 a 3 para que quede por encima de todo.',
          'Pon el bajo del acorde con el pulgar en el primer tiempo de cada compás.',
          'Planea las secciones: intro, melodía, melodía una octava arriba o con otro voicing, final.',
          'Marca la dinámica de cada sección en tu mapa.'
        ] },
        { t: 'tip', x: 'La melodía manda. Si el acompañamiento la tapa, quítale notas al acompañamiento; no se las agregues a la melodía.' }
      ],
      muestra: { texto: 'Escucha una versión instrumental de ejemplo: intro, melodía con bajo, segunda vuelta una octava arriba y final.', notas: '5-3 4-2 3-0 2-1 5-3+2-1/4 5-3+2-1 2-1 2-1 2-3 5-3+1-0/2 6-3+2-3/2 5-3+2-1 1-0 6-3+2-3 2-3 5-3+2-1/4 4-10+1-8 1-8 1-8 1-10 4-10+1-12/2 5-10+1-10/2 4-10+1-8 1-12 5-10+1-10 1-10 4-10+1-8/4 5-3+2-1 2-1 2-1 2-3 5-3+1-0/2 6-3+2-3/2 5-3+2-1 1-0 6-3+2-3 2-3 5-3+2-1/4 6-3 3-0 2-0 2-3 5-3+2-1/4' },
      practica: { texto: 'Toca tu arreglo por secciones, sin grabar. Une las secciones cuando cada una salga sola.', ajustes: { bpm: 60 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Arregla y toca una versión instrumental de 16 compases de tu coro o de una melodía tradicional en Do mayor, con bajo y melodía, o solo la melodía con su arreglo.',
        criterio: '16 compases con 90 % de las notas en Do mayor y todas las casillas de la lista marcadas.',
        bpm: 72,
        compas: 4,
        compases: 16,
        requisitos: { escala: { tonica: 'C', tipo: 'mayor' }, enEscala: 0.9 },
        lista: [
          'La melodía se distingue: está arriba y suena más que el acompañamiento.',
          'El arreglo tiene intro y final propios.',
          'La segunda vuelta cambia algo: octava, ritmo o voicing.',
          'Hay contraste de dinámica entre secciones.',
          'Anoté el arreglo en tablatura o en un mapa.'
        ]
      },
      errores: [
        'Llenar todos los tiempos: el bajo en el tiempo 1 basta. Más notas tapan la melodía.',
        'Bajar la melodía a las cuerdas graves: se pierde debajo del acompañamiento.',
        'Repetir la melodía idéntica en la segunda vuelta: sin cambio, el oyente se desconecta.'
      ],
      video: { titulo: 'Arregla una canción para guitarra sola', minutos: 6, puntos: ['Cuatro formas de llevar la melodía a la guitarra.', 'Bajo y melodía con el pulgar.', 'Segunda vuelta distinta.', 'Un arreglo completo de 16 compases.'], url: null }
    },
    // ───────────────────────────── Grabación y portafolio ─────────────────────────────
    {
      id: '4.31',
      bloque: 'grabacion',
      titulo: 'Graba en casa y arma tu portafolio',
      objetivo: 'Identificas cómo preparar el cuarto, el micrófono y el nivel para grabar tu guitarra, y cómo organizar tu portafolio.',
      minutos: 25,
      ensena: [
        { t: 'p', x: 'Grabar bien en casa no exige un estudio. Exige un cuarto tranquilo, el micrófono en el sitio correcto y niveles adecuados. Con el celular puedes lograr una toma clara de tu guitarra acústica.' },
        { t: 'tabla', cab: ['Paso', 'Qué haces', 'Por qué'], filas: [
          ['Cuarto', 'Uno con cortinas, cama o ropa; lejos de esquinas y ventanas', 'Las superficies blandas evitan eco y rebotes'],
          ['Ruido', 'Apaga ventilador y nevera cercana; celular en modo avión', 'El micrófono oye todo, incluso lo que tú ya no notas'],
          ['Micrófono', 'A 20 o 30 cm, apuntando al traste 12 a 14, no a la boca', 'La boca da graves retumbantes; el traste 12 da equilibrio'],
          ['Nivel', 'Picos entre −12 y −6 dBFS; nunca en rojo', 'Si satura, el audio se rompe y no se arregla después'],
          ['Formato', 'WAV a 44,1 o 48 kHz y 24 bits para trabajar; MP3 o AAC para compartir', 'El WAV guarda toda la calidad para editar'],
          ['Tomas', 'Tres tomas completas, con metrónomo en audífonos', 'Escoges la mejor sin presión']
        ] },
        { t: 'pasos', x: [
          'Afina con la aplicación justo antes de grabar.',
          'Haz una toma de prueba de 10 segundos con la parte más fuerte y ajusta el nivel.',
          'Deja dos segundos de silencio antes y después: sirven para cortar y para medir el ruido.',
          'Escucha con audífonos, no con el parlante del celular.',
          'Nombra cada archivo con fecha, título y toma: 2026-12-01_titulo_toma2.wav.'
        ] },
        { t: 'h', x: 'Tu portafolio' },
        { t: 'lista', x: [
          'Una carpeta por pieza con la grabación final, el mapa de forma, los acordes en grados y cifrado, la tablatura del gancho, la tonalidad y el pulso.',
          'Las piezas de este nivel: tu progresión, tu ritmo, tu improvisación sobre el blues, tu coro, tu arreglo y tu canción final.',
          'Una nota corta por pieza: qué aprendiste y qué cambiarías.',
          'Tu obra es tuya desde que la creas. En Colombia puedes registrarla ante la Dirección Nacional de Derecho de Autor; el registro no es obligatorio, pero sirve como prueba de autoría.'
        ] },
        { t: 'tip', x: 'La aplicación analiza tu sonido en el dispositivo y no guarda grabaciones: para tu portafolio, graba la toma con el celular.' }
      ],
      muestra: { texto: 'Mira un ejemplo resuelto: una toma con graves que retumban y cómo se corrige moviendo el celular.' },
      practica: { texto: 'Haz una toma de prueba en tu cuarto siguiendo los pasos y escúchala con audífonos antes de responder.', ajustes: {
        minimo: 5,
        preguntas: [
          { p: 'Tu toma suena con graves que retumban. ¿Qué cambias?', op: ['Acerco el celular a la boca', 'Apunto el celular al traste 12 a 14', 'Subo el nivel de grabación'], ok: 1, por: 'La boca da graves retumbantes. Apuntar al traste 12 a 14, a 20 o 30 cm, equilibra el sonido.' },
          { p: '¿Entre qué valores deben quedar los picos de tu grabación?', op: ['Entre −3 y 0 dBFS', 'Entre −40 y −30 dBFS', 'Entre −12 y −6 dBFS'], ok: 2, por: 'Entre −12 y −6 dBFS queda margen para los golpes fuertes sin saturar, y la guitarra no se pierde en el ruido.' },
          { p: 'Antes de grabar, ¿qué haces con el ruido del cuarto?', op: ['Lo dejo y lo quito al editar', 'Apago el ventilador y la nevera', 'Toco más fuerte para taparlo'], ok: 1, por: 'El micrófono oye todo, incluso lo que tú ya no notas. Apaga lo que hace ruido y pon el celular en modo avión.' },
          { p: '¿Por qué trabajas en WAV y no en MP3?', op: ['Porque ocupa menos espacio en el celular', 'Porque se comparte más fácil por mensaje', 'Porque guarda toda la calidad para editar'], ok: 2, por: 'El WAV no pierde calidad; el MP3 y el AAC comprimen el audio y sirven para compartir.' },
          { p: '¿Cuántas tomas conviene grabar de cada pieza?', op: ['Tres, con metrónomo en audífonos', 'Una sola, sin metrónomo', 'Diez, con metrónomo en el parlante'], ok: 0, por: 'Con tres tomas completas, y el metrónomo en audífonos, escoges la mejor sin presión.' },
          { p: '¿Qué nombre de archivo sigue la convención de la lección?', op: ['2026-11-20_mi-coro_toma3.wav', 'mi-coro_final_bueno.wav', 'toma3_mi-coro_nueva.wav'], ok: 0, por: 'El nombre lleva fecha, título y número de toma: así encuentras y comparas tus grabaciones.' },
          { p: 'Además de los archivos, ¿qué escribes en la nota corta de cada pieza?', op: ['Cuánto tiempo tardaste en grabarla', 'Qué equipo usaste en cada toma', 'Qué aprendiste y qué cambiarías'], ok: 2, por: 'La nota corta de cada pieza recoge qué aprendiste y qué cambiarías: así ves cómo avanzas.' }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Responde sobre grabación casera y organización del portafolio.',
        criterio: 'Aciertas 6 de 7 preguntas.',
        minimo: 6,
        preguntas: [
          { p: '¿Hacia dónde apuntas el celular para grabar una guitarra acústica?', op: ['A la boca, a 5 cm', 'Al traste 12 a 14, a 20 o 30 cm', 'Al puente, a un metro'], ok: 1, por: 'En la boca retumban los graves; hacia el traste 12 el sonido es más equilibrado.' },
          { p: 'La grabación marca rojo en los golpes fuertes. ¿Qué haces?', op: ['Bajo el nivel o me alejo, y grabo otra vez', 'Subo el volumen después, al editar', 'La dejo así: el rojo da potencia'], ok: 0, por: 'La saturación rompe la onda y no se repara en la edición.' },
          { p: '¿Qué cuarto conviene para grabar?', op: ['Un baño con baldosas', 'Una sala vacía', 'Un cuarto con cortinas, cama y ropa'], ok: 2, por: 'Las superficies blandas absorben el eco.' },
          { p: '¿Para qué sirven dos segundos de silencio al principio y al final?', op: ['Para cortar limpio y medir el ruido del cuarto', 'Para que el metrónomo marque la entrada', 'Para que la toma tenga la duración justa'], ok: 0, por: 'El silencio marca dónde cortar y deja oír el ruido de fondo.' },
          { p: '¿Qué formato usas para trabajar y editar?', op: ['MP3 a 128 kbps', 'WAV a 24 bits', 'AAC a 128 kbps'], ok: 1, por: 'El WAV no pierde calidad; el MP3 y el AAC son para compartir.' },
          { p: '¿Qué va en la carpeta de cada pieza del portafolio?', op: ['Solo la grabación final, en formato MP3', 'La grabación final y el video de la toma', 'Grabación, mapa, acordes, tablatura, tono y pulso'], ok: 2, por: 'Con todo eso puedes volver a tocarla, enseñarla o mejorarla.' },
          { p: '¿Con qué escuchas tus tomas para juzgarlas?', op: ['Con audífonos', 'Con el parlante del celular', 'No las escucho: confío en la primera'], ok: 0, por: 'Los audífonos muestran ruidos y errores que el parlante esconde.' }
        ]
      },
      errores: [
        'Grabar en el cuarto más vacío de la casa: suena a eco. Busca uno con cosas blandas.',
        'Subir el nivel para que se vea grande: deja margen; los golpes fuertes siempre suben más que la prueba.',
        'Guardar solo el audio: sin el mapa y los acordes, en un año no recordarás cómo se toca.'
      ],
      video: { titulo: 'Graba tu guitarra con el celular como un profesional', minutos: 6, puntos: ['Elegir y preparar el cuarto.', 'Dónde poner el celular.', 'Ajustar el nivel sin saturar.', 'Formato, nombres de archivo y tomas.', 'Cómo organizar tu portafolio.'], url: null }
    },
    {
      id: '4.32',
      bloque: 'grabacion',
      titulo: 'Reto de insignia: tu canción original',
      objetivo: 'Compones, tocas y grabas una canción original con intro, verso, coro con gancho y final.',
      minutos: 60,
      ensena: [
        { t: 'p', x: 'Este es el cierre del nivel: una canción tuya, de principio a fin. Junta todo lo que aprendiste: una progresión con intención, un ritmo propio, una melodía con gancho, una forma clara y un arreglo con dinámica.' },
        { t: 'tabla', cab: ['Requisito', 'Mínimo'], filas: [
          ['Duración', '16 compases o más; el reto graba 24: intro, verso, coro y final'],
          ['Acordes', 'Al menos 4 distintos'],
          ['Forma', 'Verso y coro claros, con intro y final'],
          ['Ritmo', 'Patrón propio, 80 % de los golpes a tiempo'],
          ['Originalidad', 'Música propia; si tiene palabras, también propias']
        ] },
        { t: 'pasos', x: [
          'Sesión 1: elige tono y escribe la progresión del verso y la del coro (lecciones 4.21 y 4.24).',
          'Sesión 2: define tu rasgueo y tu pulso (lección 4.22).',
          'Sesión 3: escribe la melodía del coro con su gancho (lecciones 4.23 y 4.26).',
          'Sesión 4: arma intro, final y mapa de dinámica (lecciones 4.27 y 4.28).',
          'Sesión 5: ensaya con metrónomo y graba tres tomas (lección 4.31).',
          'Sesión 6: escoge la mejor toma, llena la autoevaluación y guárdala en tu portafolio.'
        ] },
        { t: 'tabla', cab: ['Sección', 'Compases', 'Intensidad', 'Ejemplo en Sol'], filas: [
          ['Intro', '4', '4 de 10', 'Gmaj7 · Cmaj7 · Gmaj7 · Cmaj7'],
          ['Verso', '8', '5 de 10', 'G · Em · C · D · G · Em · C · D'],
          ['Coro', '8', '8 de 10', 'C · D · Em · Em · C · D · G · G'],
          ['Final', '4', 'De 6 a 2', 'C · Cm · G · G']
        ] },
        { t: 'oir', etiqueta: 'El coro del ejemplo: empieza en IV', suena: { progresion: ['C', 'D', 'Em', 'Em', 'C', 'D', 'G', 'G'], bpm: 90, patron: 'D_DU_UDU' } },
        { t: 'tip', x: 'La aplicación comprueba que tocas a tiempo lo que escribiste y que cumple las reglas. No califica si es buena: eso lo decides tú con la lista y con quien te escuche.' }
      ],
      muestra: {
        texto: 'La demostración toca la canción de ejemplo de 24 compases: intro, verso, coro y final. Fíjate en el contraste entre verso y coro.',
        compases: ['Gmaj7', 'Cmaj7', 'Gmaj7', 'Cmaj7', 'G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D', 'C', 'D', 'Em', 'Em', 'C', 'D', 'G', 'G', 'C', 'Cm', 'G', 'G'],
        patrones: [...Array(4).fill('B_R_B_R_'), ...Array(8).fill('D_D_D_DU'), ...Array(8).fill('D_DU_UDU'), ...Array(4).fill('B_R_B_R_')],
        bpm: 90
      },
      practica: { texto: 'Toca tu canción completa sin grabar las veces que quieras. Ajusta lo que no fluya antes del reto.', ajustes: { bpm: 80 } },
      reto: {
        comprobador: 'creacion',
        consigna: 'Escribe tu canción en tu cuaderno y tócala completa a 90 ppm (pulsos por minuto): 24 compases con intro, verso, coro y final. Al terminar puedes escuchar tu toma.',
        criterio: 'Al menos 4 acordes distintos, 80 % de los golpes a tiempo y todas las casillas de la autoevaluación marcadas.',
        bpm: 90,
        compas: 4,
        compases: 24,
        requisitos: { minAcordes: 4, ritmoMin: 0.8 },
        lista: [
          'Forma: tiene verso y coro, y el coro se distingue del verso.',
          'Forma: tiene intro y un final claro.',
          'Gancho: el coro tiene una frase corta que se repite y se recuerda.',
          'Ritmo: el pulso es estable de principio a fin y el patrón es mío.',
          'Dinámica: el coro suena más intenso que el verso, y se nota en la grabación.',
          'Armonía: uso al menos 4 acordes y un recurso del nivel (color, dominante secundario o préstamo).',
          'Originalidad: la música es mía y, si tiene palabras, también.'
        ]
      },
      errores: [
        'Querer terminar todo en una sesión: sigue el plan de seis sesiones. Cada una resuelve una parte.',
        'Escribir un coro igual al verso: cambia el primer acorde, sube la melodía y haz el ritmo más denso.',
        'Grabar sin ensayar con metrónomo: el reto mide el pulso. Ensaya a 90 ppm antes de grabar.'
      ],
      video: { titulo: 'De cero a tu primera canción original en seis sesiones', minutos: 6, puntos: ['El plan de seis sesiones.', 'Mapa de forma e intensidad.', 'Del gancho al coro completo.', 'Grabar y guardar en el portafolio.'], url: null },
      insignia: true
    }
  ]
};
