// Nivel 1 · Cuerda de Bronce · «Suena limpio». Formato en ESQUEMA.md. Solo datos: el motor pinta y valida.
export const NIVEL = {
  n: 1,
  insignia: 'Cuerda de Bronce',
  lema: 'Suena limpio',
  descripcion: 'Afinas tu guitarra, te sientas con buena postura, lees diagramas y tablatura, tocas tus primeras melodías y ocho acordes abiertos limpios. Acompañas canciones de dos y tres acordes con rasgueo hacia abajo, a tiempo con el metrónomo.',
  semanas: 6,
  bloques: [
    { id: 'guitarra', titulo: 'Tu guitarra' },
    { id: 'postura', titulo: 'Postura y manos' },
    { id: 'afinacion', titulo: 'Afinación' },
    { id: 'lectura', titulo: 'Leer música para guitarra' },
    { id: 'notas', titulo: 'Primeras notas' },
    { id: 'acordes', titulo: 'Primeros acordes' },
    { id: 'ritmo', titulo: 'Pulso y rasgueo' },
    { id: 'oido', titulo: 'Oído' },
    { id: 'canciones', titulo: 'Primeras canciones' }
  ],
  lecciones: [
    // ───────────────────────── Tu guitarra ─────────────────────────
    {
      id: '1.01',
      bloque: 'guitarra',
      titulo: 'Las partes de tu guitarra',
      objetivo: 'Reconoces cada parte de la guitarra por lo que hace o por dónde está.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Por qué importa' },
        { t: 'p', x: 'La guitarra es una caja de madera que amplifica la vibración de seis cuerdas. Saber cómo se llama cada parte te permite seguir cualquier explicación: «pisa detrás del traste», «gira la clavija», «apoya el brazo en el aro».' },
        { t: 'fig', fig: { guitarra: 'partes' }, pie: 'Las partes de una guitarra acústica' },
        { t: 'tabla', cab: ['Parte', 'Dónde está', 'Para qué sirve'], filas: [
          ['Pala o clavijero', 'Arriba del todo', 'Sostiene las clavijas'],
          ['Clavijas', 'En la pala', 'Tensan o aflojan cada cuerda para afinarla'],
          ['Cejuela', 'Entre la pala y el mástil', 'Guía las cuerdas y marca dónde empieza la parte que vibra'],
          ['Mástil', 'La pieza larga', 'Ahí trabaja tu mano izquierda'],
          ['Diapasón', 'La cara del mástil', 'Es la superficie que pisas con los dedos'],
          ['Trastes', 'Las barras de metal del diapasón', 'Dividen el diapasón: cada traste da un sonido distinto'],
          ['Marcadores', 'Puntos en el diapasón o en su borde', 'Te ubican; suelen estar en los trastes 3, 5, 7, 9 y 12'],
          ['Tapa y cuerpo', 'La caja', 'Amplifican la vibración de las cuerdas'],
          ['Boca', 'El hueco redondo de la tapa', 'Deja salir el sonido de la caja'],
          ['Puente y selleta', 'Abajo, sobre la tapa', 'Sujetan las cuerdas y pasan su vibración a la tapa'],
          ['Aros', 'Los costados de la caja', 'Unen tapa y fondo; en el aro de arriba apoyas el brazo derecho']
        ] },
        { t: 'h', x: 'Las cuerdas tienen número' },
        { t: 'p', x: 'La **1.ª cuerda** es la más delgada y la más aguda. La **6.ª** es la más gruesa y la más grave. Con la guitarra puesta, la 6.ª queda arriba, cerca de tu cara, y la 1.ª abajo, cerca del piso. Los trastes se cuentan desde la pala hacia el cuerpo: el traste 1 es el más cercano a la cejuela. Se llama traste tanto a la barra de metal como al espacio que hay antes de ella: «el traste 1» es el espacio entre la cejuela y la primera barra. El traste 12 queda a la mitad de la cuerda: ahí la cuerda suena una octava más aguda que al aire, es decir, la misma nota, pero más aguda. Suele llevar un marcador doble.' },
        { t: 'oir', etiqueta: 'Las seis cuerdas al aire, de la 6.ª a la 1.ª', suena: { notas: '6-0/1 5-0/1 4-0/1 3-0/1 2-0/1 1-0/2', bpm: 60 } },
        { t: 'lista', x: [
          'Guitarra clásica: cuerdas de nailon, mástil ancho, sonido suave.',
          'Guitarra acústica o folk: cuerdas de metal, sonido brillante y fuerte.',
          'Guitarra eléctrica: cuerdas de metal delgadas; necesita amplificador.',
          'Todo este nivel sirve en cualquiera de las tres.'
        ] }
      ],
      muestra: { texto: 'Explora la foto: toca cualquier parte de la guitarra y aparece su nombre y para qué sirve. Después busca esa misma parte en tu guitarra y tócala con el dedo.' },
      practica: {
        texto: 'Toca en la foto la parte que se pide por su nombre. Intentos sin límite; si fallas dos veces, aparece una pista. En el reto las preguntas son otras.',
        ajustes: { minimo: 6, items: [
          { p: 'Toca la pala.', zona: 'pala', por: 'La pala, o clavijero, es la punta de la guitarra: sostiene las clavijas.' },
          { p: 'Toca las clavijas.', zona: 'clavijas', por: 'Las clavijas son las llaves que sobresalen a los lados de la pala.' },
          { p: 'Toca la cejuela.', zona: 'cejuela', por: 'La cejuela es la pieza blanca entre la pala y el mástil.' },
          { p: 'Toca el diapasón.', zona: 'mastil', por: 'El diapasón es la cara del mástil, la que tiene las barras de metal.' },
          { p: 'Toca el traste 1.', zona: 'traste-1', por: 'El traste 1 es el espacio entre la cejuela y la primera barra de metal.' },
          { p: 'Toca el traste 5.', zona: 'traste-5', por: 'Cuenta los espacios desde la cejuela: 1, 2, 3, 4, 5.' },
          { p: 'Toca la boca.', zona: 'boca', por: 'La boca es el hueco redondo de la tapa.' },
          { p: 'Toca el puente.', zona: 'puente', por: 'El puente es la pieza oscura de abajo, sobre la tapa, donde se amarran las cuerdas.' }
        ] }
      },
      reto: {
        comprobador: 'senalar',
        foto: 'clasica',
        consigna: 'Toca en la foto la parte que se describe. Ya no se dice su nombre: se dice para qué sirve o dónde está.',
        criterio: 'Aprueba con 7 de 8 respuestas correctas, con un toque por pregunta.',
        minimo: 7,
        items: [
          { p: 'Toca las piezas que giras para afinar una cuerda.', zona: 'clavijas', por: 'Son las clavijas: tensan o aflojan cada cuerda.' },
          { p: 'Toca la pieza que guía las cuerdas y marca dónde empieza la parte que vibra.', zona: 'cejuela', por: 'Es la cejuela, entre la pala y el mástil.' },
          { p: 'Toca la superficie que pisas con los dedos de la mano izquierda.', zona: 'mastil', por: 'Es el diapasón, la cara del mástil.' },
          { p: 'Toca el traste donde suele ir el primer marcador.', zona: 'traste-3', por: 'El primer marcador va en el traste 3; los siguientes, en el 5, 7, 9 y 12. Esta clásica no los tiene: por eso conviene saber contar.' },
          { p: 'Toca el traste donde la cuerda suena una octava más aguda que al aire.', zona: 'traste-12', por: 'Es el traste 12, a la mitad de la cuerda. Suele llevar un marcador doble.' },
          { p: 'Toca el hueco por donde sale el sonido de la caja.', zona: 'boca', por: 'Es la boca, en la tapa.' },
          { p: 'Toca la pieza que sujeta las cuerdas y pasa su vibración a la tapa.', zona: 'puente', por: 'Es el puente, con su selleta. No lo confundas con la cejuela, que está arriba, junto a la pala.' },
          { p: 'Toca la cara de la caja que vibra y amplifica el sonido.', zona: 'tapa', por: 'Es la tapa. La boca es un hueco de la tapa.' }
        ]
      },
      errores: [
        'Confundir la 1.ª cuerda con la 6.ª: la 1.ª es la delgada, aunque con la guitarra puesta quede abajo.',
        'Contar los trastes desde el cuerpo: se cuentan desde la cejuela. El traste 1 es el más cercano a la pala.',
        'Creer que cejuela y puente son lo mismo: la cejuela está arriba, junto a la pala; el puente, abajo, sobre la tapa.'
      ],
      video: { titulo: 'Las partes de tu guitarra', minutos: 3, puntos: [
        'Recorrido de la pala al puente, parte por parte.',
        'Cómo se cuentan los trastes y dónde están los marcadores.',
        'Cómo se numeran las cuerdas: la 1.ª es la más delgada.',
        'Clásica, acústica y eléctrica: en qué se diferencian.'
      ], url: 'https://youtu.be/HT38kN7eBAA' }
    },
    {
      id: '1.02',
      bloque: 'guitarra',
      titulo: 'Cuida tu guitarra',
      objetivo: 'Decides dónde guardar tu guitarra, qué cuerdas lleva y cómo limpiarla para que suene bien y dure.',
      minutos: 10,
      ensena: [
        { t: 'h', x: 'Por qué importa' },
        { t: 'p', x: 'La guitarra es madera y metal. La madera se hincha con la humedad y se raja con el calor seco. Las cuerdas se oxidan con el sudor. Una guitarra descuidada se desafina más, suena opaca y maltrata los dedos.' },
        { t: 'lista', x: [
          'Guárdala en su funda o estuche, o en un soporte. No la recuestes contra la pared: un empujón y se cae.',
          'Mantenla lejos del sol directo, de un carro cerrado, de la estufa y del aire acondicionado de frente.',
          'Lo ideal es una humedad media, de 40 % a 60 %. En clima muy húmedo o muy seco, guárdala en su estuche.',
          'Cuando viajes, afloja un poco las cuerdas solo si el viaje es largo y la guitarra va en la bodega del avión.'
        ] },
        { t: 'pasos', x: [
          'Lávate las manos antes de tocar.',
          'Al terminar, pasa un paño seco de algodón por encima y por debajo de las cuerdas.',
          'Limpia el diapasón con el mismo paño. No uses agua, alcohol ni limpiavidrios.',
          'Guarda la guitarra en su lugar.'
        ] },
        { t: 'h', x: 'Cuándo cambiar las cuerdas' },
        { t: 'p', x: 'Cámbialas cuando suenan opacas, se ven oscuras u oxidadas o ya no se mantienen afinadas. Si tocas a diario, cada dos o tres meses. Una guitarra clásica lleva cuerdas de nailon; una acústica, de metal. **Nunca pongas cuerdas de metal en una guitarra clásica**: su tensión daña el mástil y despega el puente.' },
        { t: 'tip', x: 'Corta las uñas de la mano izquierda. Si tocas con los dedos, las de la mano derecha pueden quedar un poco más largas, limadas y lisas.' },
        { t: 'oir', etiqueta: 'Así suena un Mi menor con cuerdas en buen estado', suena: { acorde: 'Em' } }
      ],
      muestra: { texto: 'Explora las tres fotos: dónde dejar la guitarra, nailon o metal, y las partes que se limpian. Toca cualquier lugar y aparece qué es y por qué importa.' },
      practica: {
        texto: 'Toca en la foto lo que se pide. Tienes intentos sin límite. Después limpia tu guitarra como en el video. En el reto las preguntas son otras.',
        ajustes: { minimo: 5, items: [
          { p: 'Toca la guitarra guardada en su estuche.', foto: 'lugares', zona: 'estuche', por: 'Arriba a la izquierda: la guitarra dentro de su estuche.' },
          { p: 'Toca las guitarras puestas en un soporte.', foto: 'lugares', zona: 'soporte', por: 'Arriba a la derecha: cada guitarra de pie en su soporte.' },
          { p: 'Toca la guitarra que quedó en el carro.', foto: 'lugares', zona: 'carro', por: 'Abajo a la derecha: en el asiento de un carro.' },
          { p: 'Toca la guitarra de cuerdas de metal.', foto: 'guitarras', zona: 'acustica', por: 'La acústica, a la derecha: cuerdas de metal, golpeador junto a la boca y pines en el puente.' },
          { p: 'Toca las cuerdas entre la boca y el puente: ahí pasas el paño al terminar.', foto: 'clasica', zona: 'cuerdas', por: 'El paño seco va por encima y por debajo de las cuerdas.' },
          { p: 'Toca el diapasón: también se limpia con un paño seco.', foto: 'clasica', zona: 'mastil', por: 'El diapasón es la cara del mástil. Nada de agua, alcohol ni limpiavidrios.' }
        ] }
      },
      reto: {
        comprobador: 'senalar',
        consigna: 'Toca en la foto la respuesta. Tienes un toque por pregunta.',
        criterio: 'Aprueba con 6 de 7 respuestas correctas.',
        minimo: 6,
        items: [
          { p: '¿Dónde corre más peligro la guitarra por el calor?', foto: 'lugares', zona: 'carro', por: 'Un carro cerrado al sol se calienta muchísimo: la madera se raja y el puente se puede despegar.' },
          { p: 'Toca el lugar donde se puede caer y además le da el sol.', foto: 'lugares', zona: 'sol', por: 'Recostada en una silla se cae con un empujón, y el sol directo la reseca y la desafina.' },
          { p: 'Vas a viajar con la guitarra. ¿Dónde la llevas?', foto: 'lugares', zona: 'estuche', por: 'El estuche la protege de golpes y de los cambios de temperatura y humedad.' },
          { p: 'Toca la guitarra a la que nunca le pondrías cuerdas de metal.', foto: 'guitarras', zona: 'clasica', por: 'La clásica está hecha para la tensión baja del nailon. El metal la daña.' },
          { p: 'Si a una clásica le pones cuerdas de metal, ¿qué pieza se puede despegar?', foto: 'clasica', zona: 'puente', por: 'El puente: la tensión del metal lo arranca de la tapa.' },
          { p: 'Después de las cuerdas, ¿qué superficie limpias con el mismo paño?', foto: 'clasica', zona: 'mastil', por: 'El diapasón, la cara del mástil. Sin agua ni alcohol.' },
          { p: 'Antes de un viaje largo en bodega de avión, ¿qué giras para aflojar un poco las cuerdas?', foto: 'clasica', zona: 'clavijas', por: 'Las clavijas: aflojar un poco la tensión protege el mástil y el puente.' }
        ]
      },
      errores: [
        'Dejarla en el carro o junto a la ventana: el sol y el calor la desafinan y pueden despegar el puente.',
        'Limpiar con alcohol o productos de cocina: resecan la madera y el acabado. Usa un paño seco.',
        'Esperar a que una cuerda se reviente para cambiar el juego: las cuerdas viejas no afinan bien y suenan apagadas.'
      ],
      video: { titulo: 'Cuida tu guitarra: lo básico', minutos: 2, puntos: [
        'Dónde guardarla y dónde nunca dejarla.',
        'Limpieza de cuerdas y diapasón en un minuto.',
        'Cómo saber que tus cuerdas ya están viejas.',
        'Nailon o metal: qué cuerdas lleva tu guitarra.'
      ], url: 'https://youtu.be/7qr2e15uFW4' }
    },
    // ───────────────────────── Postura y manos ─────────────────────────
    {
      id: '1.03',
      bloque: 'postura',
      titulo: 'Siéntate y sostén la guitarra',
      objetivo: 'Identificas la postura correcta para tocar sentado y cómo corregirla cuando la guitarra no queda estable.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Por qué importa' },
        { t: 'p', x: 'Una buena postura deja las manos libres. Si la guitarra se resbala, tus manos la sostienen en lugar de tocar. Si te encorvas, en diez minutos te duelen la espalda y la muñeca.' },
        { t: 'fig', fig: { guitarra: 'postura' }, pie: 'Postura popular: la guitarra sobre la pierna derecha' },
        { t: 'pasos', x: [
          'Siéntate en una silla firme y sin brazos, en la mitad delantera del asiento.',
          'Apoya los dos pies en el piso. Mantén la espalda recta, sin rigidez.',
          'Pon la cintura de la guitarra, la curva de abajo, sobre tu pierna derecha.',
          'Pega el fondo de la guitarra a tu pecho y a tu abdomen. La tapa queda vertical.',
          'Apoya el antebrazo derecho en el borde de arriba del cuerpo. La mano cae sobre la boca.',
          'Sube un poco el mástil: la pala queda más o menos a la altura de tu hombro.',
          'Pon el pulgar izquierdo detrás del mástil, a la altura de tu dedo medio. Deja los hombros sueltos.'
        ] },
        { t: 'tip', x: 'No acuestes la guitarra para ver el diapasón. Inclina un poco la cabeza. Si la acuestas, la muñeca izquierda se dobla y los dedos no alcanzan.' },
        { t: 'p', x: 'Prueba de estabilidad: suelta la mano izquierda. Si la guitarra se queda en su lugar, la postura está bien. Si el mástil se cae, acerca la guitarra a tu cuerpo y apoya mejor el antebrazo derecho.' },
        { t: 'p', x: 'En guitarra clásica se usa otra postura: la guitarra sobre la pierna izquierda, con ese pie sobre un banquito de unos 15 cm. Las dos sirven. En este curso usamos la popular.' },
        { t: 'fig', fig: { guitarra: 'mano-izquierda' }, pie: 'El pulgar detrás del mástil, sin abrazarlo' },
        { t: 'oir', etiqueta: 'Lo que vas a tocar con esta postura dentro de poco', suena: { ritmo: 'D_D_D_D_', acorde: 'Em', bpm: 60, compases: 2 } }
      ],
      muestra: { texto: 'Mira la postura de lado y de frente: pies, cintura de la guitarra, antebrazo derecho y pulgar izquierdo. Al final, la prueba de soltar la mano.' },
      practica: { texto: 'Siéntate con tu guitarra y haz la prueba de soltar la mano izquierda. Luego responde las preguntas; puedes repetirlas las veces que quieras.', ajustes: {
        preguntas: [
          { p: 'Llevas diez minutos tocando en el fondo de un sofá y te duele la espalda. ¿Qué cambias?', op: ['Te recuestas más en el espaldar', 'Pasas a una silla firme y sin brazos', 'Bajas la guitarra hasta tus rodillas'], ok: 1, por: 'En el fondo de un sofá la espalda se curva. En una silla firme y sin brazos, sentado en la mitad delantera del asiento, la espalda queda recta.' },
          { p: 'Te sientas a tocar y la guitarra queda sobre tu pierna izquierda. Para la postura popular, ¿qué cambias?', op: ['Subes el pie izquierdo a un banquito', 'Apoyas la guitarra entre las piernas', 'Pasas la guitarra a la pierna derecha'], ok: 2, por: 'En la postura popular, la cintura de la guitarra va sobre la pierna derecha. El banquito bajo el pie izquierdo es de la postura clásica.' },
          { p: 'Acuestas la guitarra para ver mejor el diapasón. ¿Qué le pasa a tu mano izquierda?', op: ['La muñeca se dobla y los dedos no llegan', 'Los dedos llegan mejor a los trastes', 'El pulgar sujeta mejor el mástil'], ok: 0, por: 'Con la guitarra acostada, la muñeca izquierda se dobla. Deja la tapa vertical e inclina un poco la cabeza para ver.' },
          { p: 'Sueltas la mano izquierda y la guitarra se queda en su lugar. ¿Qué te dice esta prueba?', op: ['Que te falta apretar el mástil', 'Que el mástil quedó demasiado alto', 'Que tu postura está bien'], ok: 2, por: 'Si la guitarra no se mueve, el peso lo llevan la pierna y el antebrazo derecho, y la mano izquierda queda libre para pisar.' },
          { p: 'Tu pulgar izquierdo abraza el mástil y se asoma por encima de la 6.ª cuerda. ¿Qué corriges?', op: ['Lo subes a la pala para sostenerla', 'Lo pasas detrás, frente al dedo medio', 'Lo dejas ahí y aprietas un poco más'], ok: 1, por: 'El pulgar va detrás del mástil, a la altura del dedo medio, sin abrazarlo. Así los dedos quedan libres para pisar.' },
          { p: 'Apoyas el antebrazo derecho en el borde de arriba del cuerpo. ¿Sobre qué parte cae tu mano?', op: ['Sobre la boca', 'Sobre el puente', 'Sobre el diapasón'], ok: 0, por: 'Con el antebrazo en el borde de arriba, la mano cae sobre la boca, donde pulsas las cuerdas.' }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Mira cada situación y elige la postura correcta.',
        criterio: 'Aprueba con 5 de 6 respuestas correctas.',
        minimo: 5,
        preguntas: [
          { p: 'En la postura popular, ¿sobre qué pierna apoyas la guitarra?', op: ['La izquierda', 'La derecha', 'Entre las dos piernas'], ok: 1, por: 'La cintura de la guitarra descansa sobre la pierna derecha.', fig: { guitarra: 'postura' } },
          { p: 'Quieres ver dónde pisas. ¿Qué haces?', op: ['Inclinas un poco la cabeza', 'Acuestas la guitarra', 'Te encorvas sobre la tapa'], ok: 0, por: 'La tapa sigue vertical; solo mueves la cabeza.' },
          { p: 'Sueltas la mano izquierda y el mástil se cae. ¿Qué corriges?', op: ['Aprietas el mástil con la mano', 'Bajas la pala a la rodilla', 'Acercas la guitarra y apoyas el brazo'], ok: 2, por: 'El peso lo llevan la pierna y el antebrazo derecho, no la mano izquierda.' },
          { p: '¿Dónde va el pulgar izquierdo?', op: ['Detrás del mástil, frente al dedo medio', 'Encima del mástil, junto a la 6.ª cuerda', 'Debajo de la pala, sosteniéndola'], ok: 0, por: 'Detrás del mástil el pulgar hace de apoyo y los dedos quedan libres.', fig: { guitarra: 'mano-izquierda' } },
          { p: '¿Cómo es la silla ideal?', op: ['Con brazos, para apoyar los codos', 'Firme, sin brazos, sentado adelante', 'Un sofá bajo, para estar cómodo'], ok: 1, por: 'Sin brazos, nada estorba a la guitarra, y sentado en la mitad delantera del asiento la espalda queda recta.' },
          { p: '¿Dónde apoyas el antebrazo derecho?', op: ['Sobre las cuerdas, cerca del puente', 'En tu rodilla derecha', 'En el borde de arriba del cuerpo'], ok: 2, por: 'Así la mano cae sobre la boca y el brazo sujeta la guitarra.' }
        ]
      },
      errores: [
        'Acostar la guitarra para ver el diapasón: la muñeca izquierda se dobla y los dedos no alcanzan. Mantén la tapa vertical.',
        'Sostener el mástil con la mano izquierda: se cansa y no puede pisar. El peso va en la pierna y el antebrazo derecho.',
        'Sentarse al fondo de un sofá: la espalda se curva. Usa una silla firme sin brazos.'
      ],
      video: { titulo: 'Siéntate y sostén la guitarra', minutos: 2, puntos: [
        'La silla, los pies y la espalda.',
        'Dónde va la guitarra y cómo se pega al cuerpo.',
        'El antebrazo derecho y el pulgar izquierdo.',
        'La prueba de soltar la mano izquierda.'
      ], url: 'https://youtu.be/YUYDwLhmCzo' }
    },
    {
      id: '1.04',
      bloque: 'postura',
      titulo: 'La púa y la mano derecha',
      objetivo: 'Pulsas una cuerda con la púa, con golpes parejos que siguen el clic.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Qué es la púa' },
        { t: 'p', x: 'La púa, o plumilla, es una pieza plana de plástico. Con ella el sonido sale más brillante y parejo. Para empezar, usa una púa media, de 0,6 a 0,75 mm. Las muy delgadas se doblan; las muy gruesas se enredan en las cuerdas.' },
        { t: 'fig', fig: { guitarra: 'pua' }, pie: 'La púa entre la yema del pulgar y el costado del índice' },
        { t: 'pasos', x: [
          'Dobla el índice derecho como si fueras a tocar una puerta con los nudillos.',
          'Pon la púa sobre el costado de la última falange del índice, con la punta hacia las cuerdas.',
          'Ponle encima la yema del pulgar, recto, cruzado con el índice.',
          'Deja salir solo de 2 a 3 mm de punta.',
          'Aprieta lo justo para que no se caiga ni gire.'
        ] },
        { t: 'p', x: 'El golpe sale de la **muñeca**, no del brazo. Imagina que sacudes una gota de agua de la punta de los dedos. Para una sola cuerda el movimiento es corto: la púa pasa la cuerda y se detiene cerca de la siguiente.' },
        { t: 'h', x: 'El clic' },
        { t: 'p', x: 'La aplicación toca un clic parejo: el **pulso**. Tu trabajo es que cada golpe suene justo con el clic, ni antes ni después. A 60 ppm (pulsos por minuto) hay un clic por segundo.' },
        { t: 'fig', fig: { ritmo: 'D_D_D_D_', compas: 4 }, pie: 'Un golpe hacia abajo en cada clic' },
        { t: 'oir', etiqueta: 'La 6.ª cuerda al aire, un golpe por clic', suena: { notas: '6-0/1 6-0/1 6-0/1 6-0/1 6-0/1 6-0/1 6-0/1 6-0/1', bpm: 60 } }
      ],
      muestra: { texto: 'Mira cómo la muñeca hace el golpe y el brazo casi no se mueve. Cada golpe cae sobre el clic.', notas: '6-0/1 6-0/1 6-0/1 6-0/1 6-0/1 6-0/1 6-0/1 6-0/1', bpm: 60 },
      practica: { texto: 'Toca la 6.ª cuerda al aire con cada clic, a 50 ppm. Si se te escapa uno, continúa con el siguiente.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Toca la 6.ª cuerda al aire con la púa, un golpe hacia abajo en cada clic, durante 4 compases a 60 ppm.',
        criterio: 'Aprueba con el 75 % de los 16 golpes a tiempo (±0,12 s).',
        bpm: 60, compas: 4, patron: 'D_D_D_D_', compases: 4, tolerancia: 0.12, umbral: 0.75
      },
      errores: [
        'Mover todo el brazo: el golpe se vuelve lento y desigual. Deja el antebrazo apoyado y mueve la muñeca.',
        'Dejar salir mucha punta: la púa se engancha en la cuerda. Deja de 2 a 3 mm.',
        'Apretar la púa con fuerza: la mano se tensa y el golpe se atrasa. Aprieta lo justo.',
        'Adelantarse al clic: escúchalo y golpea con él, no antes.'
      ],
      video: { titulo: 'La púa y la mano derecha', minutos: 3, puntos: [
        'Qué púa comprar para empezar.',
        'El agarre entre pulgar e índice, paso a paso.',
        'El golpe desde la muñeca.',
        'Tocar con el clic a 60 ppm: cómo suena bien y cómo suena adelantado.'
      ], url: 'https://youtu.be/e4QuIyl6ags' }
    },
    {
      id: '1.05',
      bloque: 'postura',
      titulo: 'Toca con los dedos: pulgar e índice',
      objetivo: 'Alternas pulgar e índice sin púa, con dos sonidos parejos en cada clic.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Por qué tocar con los dedos' },
        { t: 'p', x: 'Sin púa, cada dedo se encarga de unas cuerdas. Así puedes tocar un bajo y una nota aguda, o arpegiar un acorde nota por nota. Muchas piezas se acompañan así.' },
        { t: 'tabla', cab: ['Nombre', 'Dedo', 'Cuerdas que toca'], filas: [
          ['p', 'Pulgar', '6.ª, 5.ª y 4.ª: los bajos'],
          ['i', 'Índice', '3.ª'],
          ['m', 'Medio', '2.ª'],
          ['a', 'Anular', '1.ª']
        ] },
        { t: 'fig', fig: { guitarra: 'mano-derecha' }, pie: 'Pulgar adelante, hacia el mástil; índice, medio y anular sobre las cuerdas delgadas' },
        { t: 'pasos', x: [
          'Deja la mano derecha suelta, con la muñeca un poco arqueada sobre la boca.',
          'Apoya el pulgar en la 6.ª cuerda. Pulsa hacia el piso con el pulgar recto: el movimiento sale de la base del dedo.',
          'Apoya el índice en la 3.ª cuerda. Pulsa hacia la palma, como si cerraras la mano con suavidad.',
          'Alterna: el pulgar suena con el clic y el índice justo en la mitad, antes del clic siguiente.',
          'Cuenta en voz alta «1 y 2 y 3 y 4 y». El pulgar va en el número y el índice en la «y».'
        ] },
        { t: 'tip', x: 'El pulgar va por delante de los otros dedos, más cerca del mástil. Si se cruza con el índice, se estorban.' },
        { t: 'fig', fig: { ritmo: 'DDDDDDDD', compas: 4 }, pie: 'Dos sonidos por clic: pulgar en el clic, índice en la «y»' },
        { t: 'oir', etiqueta: 'Pulgar en la 6.ª, índice en la 3.ª, a 50 ppm', suena: { notas: '6-0/0.5 3-0/0.5 6-0/0.5 3-0/0.5 6-0/0.5 3-0/0.5 6-0/0.5 3-0/0.5', bpm: 50 } }
      ],
      muestra: { texto: 'Mira que la mano no se mueve: solo trabajan el pulgar y el índice. El pulgar cae con el clic.', notas: '6-0/0.5 3-0/0.5 6-0/0.5 3-0/0.5 6-0/0.5 3-0/0.5 6-0/0.5 3-0/0.5', bpm: 50 },
      practica: { texto: 'Alterna pulgar e índice con el clic, a 50 ppm (pulsos por minuto), durante solo dos compases.', ajustes: { compases: 2 } },
      animacion: { dedos: ['p6', 'i3'] },
      reto: {
        comprobador: 'pulso',
        consigna: 'Con los dedos, alterna pulgar en la 6.ª cuerda e índice en la 3.ª, dos sonidos por clic, durante 4 compases a 50 ppm.',
        criterio: 'Aprueba con el 75 % de los 32 sonidos a tiempo (±0,12 s).',
        bpm: 50, compas: 4, patron: 'DDDDDDDD', compases: 4, tolerancia: 0.12, umbral: 0.75
      },
      errores: [
        'Jalar la cuerda hacia afuera, lejos de la tapa: suena metálico. Pulsa hacia el piso con el pulgar y hacia la palma con el índice.',
        'Mover toda la mano en cada nota: mueve solo los dedos y deja la mano quieta.',
        'Apurar el índice: suena pegado al pulgar. Debe caer justo en la mitad entre dos clics.'
      ],
      video: { titulo: 'Tocar con los dedos: pulgar e índice', minutos: 3, puntos: [
        'Los nombres p, i, m, a y qué cuerdas toca cada dedo.',
        'El pulgar hacia el piso y el índice hacia la palma.',
        'Contar «1 y 2 y» para alternar a tiempo.',
        'Errores comunes: mano que se mueve y dedos que se cruzan.'
      ], url: 'https://youtu.be/dL1c3e4pCDs' }
    },
    // ───────────────────────── Afinación ─────────────────────────
    {
      id: '1.06',
      bloque: 'afinacion',
      titulo: 'Afina las tres cuerdas graves',
      objetivo: 'Afinas la 6.ª, la 5.ª y la 4.ª cuerda con el afinador de la aplicación.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Qué es afinar' },
        { t: 'p', x: 'Cada cuerda al aire debe dar una nota exacta. Más tensa, suena más aguda; más floja, más grave. Afinar es girar la clavija hasta que la cuerda da su nota. Una guitarra desafinada suena mal aunque toques perfecto. El afinador mide en **cents** cuánto le falta o le sobra a la cuerda: en 0 cents, en el centro, está afinada.' },
        { t: 'tabla', cab: ['Cuerda', 'Nota', 'Cifrado'], filas: [
          ['6.ª, la más gruesa', 'Mi grave', 'E'],
          ['5.ª', 'La', 'A'],
          ['4.ª', 'Re', 'D'],
          ['3.ª', 'Sol', 'G'],
          ['2.ª', 'Si', 'B'],
          ['1.ª, la más delgada', 'Mi agudo', 'E']
        ] },
        { t: 'tip', x: 'Dilo en voz alta, de grave a agudo: Mi, La, Re, Sol, Si, Mi. Las dos cuerdas Mi suenan a dos octavas de distancia.' },
        { t: 'fig', fig: { diapason: ['6-0', '5-0', '4-0', '3-0', '2-0', '1-0'], etiquetas: true }, pie: 'Las seis cuerdas al aire y sus notas' },
        { t: 'h', x: 'Cómo usar el afinador' },
        { t: 'pasos', x: [
          'Busca un lugar silencioso y acerca la guitarra al micrófono.',
          'Toca solo la 6.ª cuerda, con fuerza media, y déjala sonar.',
          'Mira el indicador. Si está a la izquierda, la cuerda está baja: gira la clavija para tensarla. Si está a la derecha, está alta: aflójala.',
          'Gira despacio, un cuarto de vuelta o menos, mientras la cuerda suena.',
          'Si te pasas, afloja un poco por debajo de la nota y vuelve a subir. Afinar subiendo deja la cuerda más estable.',
          'Cuando el indicador quede en el centro, pasa a la 5.ª y luego a la 4.ª.'
        ] },
        { t: 'tip', x: 'Antes de girar, sigue la cuerda con el dedo hasta su clavija. Así no giras la de otra cuerda y la revientas.' },
        { t: 'oir', etiqueta: 'Mi, La y Re: así deben sonar', suena: { notas: '6-0/2 5-0/2 4-0/2', bpm: 60 } }
      ],
      muestra: { texto: 'Mira cómo se gira la clavija mientras la cuerda suena, y cómo el indicador llega al centro subiendo.', notas: '6-0/2 5-0/2 4-0/2', bpm: 60 },
      practica: { texto: 'Usa el afinador sin límite de tiempo. El indicador te dice si cada cuerda está alta o baja.', ajustes: { tolerancia: 30 } },
      reto: {
        comprobador: 'nota',
        consigna: 'Afina la 6.ª, la 5.ª y la 4.ª cuerda. Cuando estén listas, tócalas en orden y deja sonar cada una un segundo.',
        criterio: 'Las tres cuerdas, en orden, a ±25 cents de su nota y sonando al menos 1 s cada una.',
        notas: '6-0 5-0 4-0', tolerancia: 25, sostenido: 1, modo: 'secuencia'
      },
      errores: [
        'Girar la clavija equivocada: sigue la cuerda con el dedo hasta su clavija antes de girar.',
        'Girar mucho de una vez: la nota se pasa y la cuerda se puede reventar. Gira poco y escucha.',
        'Dejar sonar otras cuerdas mientras afinas: el afinador se confunde. Apágalas con la palma.',
        'Afinar con ruido alrededor: busca silencio o acerca más la guitarra al micrófono.'
      ],
      video: { titulo: 'Afina tu guitarra: las tres cuerdas graves', minutos: 2, puntos: [
        'Los nombres de las seis cuerdas.',
        'Qué clavija mueve cada cuerda y hacia dónde girar.',
        'Cómo leer el afinador: baja, alta, afinada.',
        'Por qué se afina subiendo hacia la nota.'
      ], url: 'https://youtu.be/J_en-F-HrbE' }
    },
    {
      id: '1.07',
      bloque: 'afinacion',
      titulo: 'Afina las seis cuerdas',
      objetivo: 'Afinas tu guitarra completa con el afinador de la aplicación.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Qué tan afinado es afinado' },
        { t: 'p', x: 'Entre un traste y el siguiente hay 100 **cents**. El oído empieza a notar una desafinación a partir de unos 10 a 15 cents. Por eso el reto pide ±15 cents: la cuerda queda tan afinada que nadie nota la diferencia.' },
        { t: 'pasos', x: [
          'Afina la 6.ª, la 5.ª y la 4.ª, como en la lección anterior.',
          'Sigue con la 3.ª (Sol), la 2.ª (Si) y la 1.ª (Mi agudo). Las cuerdas delgadas cambian mucho con poco giro: gira apenas un octavo de vuelta.',
          'Vuelve a revisar las seis. Al tensar una cuerda, el mástil se dobla un poco y las otras cambian.',
          'Repite la revisión hasta que las seis queden en el centro sin tocar ninguna clavija.'
        ] },
        { t: 'fig', fig: { diapason: ['6-0', '5-0', '4-0', '3-0', '2-0', '1-0'], etiquetas: true }, pie: 'Mi, La, Re, Sol, Si, Mi' },
        { t: 'tip', x: 'Las cuerdas nuevas se estiran y se desafinan durante unos días. Afina al empezar cada sesión: es parte de tocar.' },
        { t: 'h', x: 'Sin afinador: el traste 5' },
        { t: 'p', x: 'Puedes comparar cuerdas de oído. El traste 5 de una cuerda da la misma nota que la siguiente cuerda al aire: 6.ª en el traste 5 = 5.ª al aire; 5.ª en el 5 = 4.ª; 4.ª en el 5 = 3.ª. La excepción es la 3.ª: para la 2.ª se pisa la 3.ª en el **traste 4**. Y la 2.ª en el traste 5 = 1.ª al aire.' },
        { t: 'oir', etiqueta: 'Traste 5 de la 6.ª y la 5.ª al aire: la misma nota', suena: { intervalo: ['6-5', '5-0'] } },
        { t: 'oir', etiqueta: 'Las seis cuerdas afinadas', suena: { notas: '6-0/2 5-0/2 4-0/2 3-0/2 2-0/2 1-0/2', bpm: 60 } }
      ],
      muestra: { texto: 'Mira la vuelta completa de afinación y la segunda revisión. Fíjate en lo poco que se giran las clavijas de las cuerdas delgadas.', notas: '6-0/2 5-0/2 4-0/2 3-0/2 2-0/2 1-0/2', bpm: 60 },
      practica: { texto: 'El afinador te muestra si cada cuerda quedó alta o baja. No hay límite de tiempo.', ajustes: { tolerancia: 25 } },
      reto: {
        comprobador: 'nota',
        consigna: 'Afina las seis cuerdas. Luego tócalas en orden, de la 6.ª a la 1.ª, y deja sonar cada una un segundo.',
        criterio: 'Las seis cuerdas, en orden, a ±15 cents de su nota y sonando al menos 1 s cada una.',
        notas: '6-0 5-0 4-0 3-0 2-0 1-0', tolerancia: 15, sostenido: 1, modo: 'secuencia'
      },
      errores: [
        'No revisar al final: al afinar la 1.ª, la 6.ª ya cambió. Haz siempre una segunda vuelta.',
        'Subir una cuerda delgada a una nota más aguda de la que va: si se siente muy dura, aflójala. Nunca debe estar a punto de reventar.',
        'Girar rápido las clavijas de las cuerdas delgadas: con poco giro cambian mucho. Gira muy poco cada vez.'
      ],
      video: { titulo: 'Afina las seis cuerdas, también de oído', minutos: 3, puntos: [
        'Qué es un cent y por qué ±15 basta.',
        'Afinar las cuerdas delgadas sin pasarse.',
        'La segunda vuelta de revisión.',
        'Afinar de oído con el traste 5 y la excepción del traste 4.'
      ], url: 'https://youtu.be/fIKshDVDU08' }
    },
    // ───────────────────────── Leer música para guitarra ─────────────────────────
    {
      id: '1.08',
      bloque: 'lectura',
      titulo: 'Lee un diagrama de acorde',
      objetivo: 'Lees en un diagrama de acorde qué cuerdas, trastes y dedos usar, y reconoces el nombre del acorde en cifrado.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Qué es un acorde y qué es un diagrama' },
        { t: 'p', x: 'Un **acorde** es un grupo de notas que suenan juntas. El **diagrama** es un dibujo del mástil visto de frente, con la guitarra parada: te dice dónde poner cada dedo.' },
        { t: 'fig', fig: { acorde: 'Em' }, pie: 'Mi menor (Em)' },
        { t: 'lista', x: [
          'Las seis líneas verticales son las cuerdas. La de la izquierda es la 6.ª, la gruesa; la de la derecha, la 1.ª.',
          'Las líneas horizontales son los trastes. La línea gruesa de arriba es la cejuela.',
          'Un punto es un dedo que pisa. El número dice qué dedo: 1 (índice), 2 (medio), 3 (anular) y 4 (meñique).',
          'Un círculo (O) arriba: esa cuerda suena al aire, sin pisar.',
          'Una X arriba: esa cuerda no se toca.'
        ] },
        { t: 'fig', fig: { guitarra: 'mano-izquierda' }, pie: 'Los dedos de la mano izquierda se numeran del 1 al 4. El pulgar no lleva número.' },
        { t: 'h', x: 'El nombre del acorde' },
        { t: 'tabla', cab: ['Cifrado', 'Nota'], filas: [['C', 'Do'], ['D', 'Re'], ['E', 'Mi'], ['F', 'Fa'], ['G', 'Sol'], ['A', 'La'], ['B', 'Si']] },
        { t: 'p', x: 'Una **m** después de la nota significa menor: Am es La menor; Em, Mi menor. Sin m, el acorde es mayor: E es Mi mayor, o simplemente Mi.' },
        { t: 'oir', etiqueta: 'Así suena el Em del diagrama', suena: { acorde: 'Em' } }
      ],
      muestra: { texto: 'Mira cómo el diagrama se convierte en la mano: primero las cuerdas, luego el traste y por último el dedo.', acordes: ['Em', 'Am'] },
      practica: { texto: 'Mira cada diagrama y arma el acorde en tu guitarra. Cuando la pregunta pida tocar, pisa esa nota y déjala sonar.', ajustes: {
        preguntas: [
          { p: 'En este acorde, pisa y toca la nota del dedo 1.', toca: { nota: '4-2' }, por: 'El punto con el 1 está en la 4.ª cuerda, en la fila del traste 2: el número es el dedo, no el traste.', fig: { acorde: 'A' } },
          { p: 'Pisa y toca la cuerda más grave que suena en este acorde.', toca: { nota: '5-3' }, por: 'La 6.ª lleva X y no se toca. Do (C) empieza en la 5.ª, pisada en el traste 3.', fig: { acorde: 'C' } },
          { p: '¿Cuántas cuerdas llevan X en este diagrama?', op: ['Ninguna', 'Una', 'Dos'], ok: 2, por: 'La 6.ª y la 5.ª llevan X: no se tocan. Re menor (Dm) suena desde la 4.ª.', fig: { acorde: 'Dm' } },
          { p: 'En este acorde, ¿cuántas cuerdas tocas sin pisar?', op: ['Una', 'Dos', 'Tres'], ok: 2, por: 'Los círculos marcan las cuerdas al aire: en Sol (G) son la 4.ª, la 3.ª y la 2.ª.', fig: { acorde: 'G' } },
          { p: '¿Cómo se escribe Re menor en cifrado?', op: ['Dm', 'D', 'Rm'], ok: 0, por: 'Re se escribe D, y la m después de la nota indica menor: Dm.' },
          { p: 'En el cifrado, ¿qué letra es la nota Fa?', op: ['E', 'F', 'G'], ok: 1, por: 'Fa es F. E es Mi y G es Sol.' },
          { p: 'En este acorde, pisa y toca la nota del dedo 3.', toca: { nota: '1-3' }, por: 'El punto con el 3 está en la línea de la derecha, la 1.ª cuerda, en la fila del traste 3. En la 6.ª, traste 3, va el dedo 2.', fig: { acorde: 'G' } }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Lee cada diagrama y responde. Unas preguntas se responden eligiendo y otras tocando la nota en tu guitarra.',
        criterio: 'Aprueba con 6 de 7 respuestas correctas.',
        minimo: 6,
        preguntas: [
          { p: 'Toca al aire la cuerda más grave que suena en este acorde.', toca: { nota: '5-0' }, por: 'La X sobre la 6.ª dice que no se toca. Am empieza en la 5.ª, al aire.', fig: { acorde: 'Am' } },
          { p: 'Pisa y toca la nota que marca el dedo 1.', toca: { nota: '2-1' }, por: 'El punto con el 1 está en la 2.ª cuerda, en la fila del traste 1. El número es el dedo; el traste lo da la fila.', fig: { acorde: 'Am' } },
          { p: 'Pisa y toca la nota que marca el dedo 2.', toca: { nota: '5-2' }, por: 'El punto con el 2 está en la 5.ª cuerda, en la fila del traste 2.', fig: { acorde: 'Em' } },
          { p: 'Toca al aire la cuerda desde la que empiezas este acorde.', toca: { nota: '4-0' }, por: 'La 6.ª y la 5.ª tienen X. Re empieza en la 4.ª al aire.', fig: { acorde: 'D' } },
          { p: '¿Qué significa «Am»?', op: ['La mayor', 'Mi menor', 'La menor'], ok: 2, por: 'A es La y la m indica menor.' },
          { p: '¿Qué nota es G?', op: ['Sol', 'Re', 'La'], ok: 0, por: 'En el cifrado, G es Sol.' },
          { p: 'Pisa y toca la nota que marca el dedo 1.', toca: { nota: '3-1' }, por: 'En Mi mayor (E), el dedo 1 pisa la 3.ª cuerda en el traste 1.', fig: { acorde: 'E' } }
        ]
      },
      errores: [
        'Leer el diagrama al revés: la línea de la izquierda es la 6.ª, la gruesa, la que queda más cerca de tu cara.',
        'Confundir el número del dedo con el número del traste: el número va dentro del punto; el traste lo da la fila.',
        'Tocar las cuerdas marcadas con X: empieza desde la primera cuerda sin X.'
      ],
      video: { titulo: 'Cómo leer un diagrama de acorde', minutos: 3, puntos: [
        'Cuerdas, trastes y cejuela en el dibujo.',
        'Puntos y números: qué dedo va dónde.',
        'O y X: cuerdas al aire y cuerdas que no suenan.',
        'El cifrado: C, D, E, F, G, A, B y la m de menor.'
      ], url: 'https://youtu.be/uCj7P-eSEu4' }
    },
    {
      id: '1.09',
      bloque: 'lectura',
      titulo: 'Lee tablatura',
      objetivo: 'Lees en una tablatura qué cuerda y qué traste tocar en cada nota.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Qué es la tablatura' },
        { t: 'p', x: 'La tablatura, o tab, es la forma más usada de escribir música para guitarra. No necesitas leer partitura: te dice en qué cuerda y en qué traste va cada nota.' },
        { t: 'fig', fig: { tab: '1-0/1 1-1/1 1-3/2' }, pie: 'Mi, Fa y Sol en la 1.ª cuerda' },
        { t: 'lista', x: [
          'Hay seis líneas horizontales, una por cuerda.',
          'La línea de **arriba** es la 1.ª cuerda, la delgada. La de abajo es la 6.ª.',
          'El número sobre una línea es el traste que pisas. El 0 es la cuerda al aire.',
          'Se lee de izquierda a derecha, como un texto.',
          'Los números escritos uno encima del otro suenan juntos.'
        ] },
        { t: 'pasos', x: [
          'Mira en qué línea está el número: esa es la cuerda.',
          'Lee el número: ese es el traste.',
          'En los primeros trastes, pisa con el dedo del mismo número: traste 1, dedo 1; traste 3, dedo 3.',
          'Pulsa solo esa cuerda.'
        ] },
        { t: 'fig', fig: { tab: '2-1/1 2-3/1 1-0/1 1-1/1 1-3/2' }, pie: 'Do, Re, Mi, Fa y Sol: pasas de la 2.ª a la 1.ª cuerda.' },
        { t: 'tip', x: 'Diagrama y tab se leen distinto. El diagrama es el mástil parado: cuerdas verticales. La tab es el mástil acostado: cuerdas horizontales, con la 1.ª arriba.' },
        { t: 'oir', etiqueta: 'La segunda tab: Do, Re, Mi, Fa, Sol', suena: { notas: '2-1/1 2-3/1 1-0/1 1-1/1 1-3/2', bpm: 60 } }
      ],
      muestra: { texto: 'Mira cómo cada número de la tab se vuelve un dedo en el diapasón.', notas: '2-1/1 2-3/1 1-0/1 1-1/1 1-3/2', bpm: 60 },
      practica: { texto: 'Toca cada tab en tu guitarra antes de responder. Cuando la pregunta pida tocar, toca esa nota y déjala sonar.', ajustes: {
        preguntas: [
          { p: 'Lee la tab y toca esa nota en tu guitarra.', toca: { nota: '4-2' }, por: 'El número está en la 4.ª línea contando desde arriba: la 4.ª cuerda. El 2 es el traste.', fig: { tab: '4-2/1' } },
          { p: 'Lee la tab y toca esa nota en tu guitarra.', toca: { nota: '5-0' }, por: 'El 0 en la 5.ª línea es la 5.ª cuerda al aire: suena sin pisar.', fig: { tab: '5-0/1' } },
          { p: 'Una nota está escrita en la línea de abajo de la tab. ¿Qué cuerda tocas?', op: ['La 1.ª, la delgada', 'La 6.ª, la gruesa', 'La 3.ª, la del medio'], ok: 1, por: 'En la tab, la línea de arriba es la 1.ª cuerda y la de abajo, la 6.ª, la más gruesa.' },
          { p: '¿Cómo tocas estas dos notas?', op: ['Las dos al mismo tiempo', 'Una después de la otra', 'Solo la de la línea de arriba'], ok: 0, por: 'Los dos números están uno encima del otro: la 5.ª al aire y la 2.ª en el traste 1 suenan juntas.', fig: { tab: '5-0+2-1/2' } },
          { p: 'Esta tab tiene tres notas. ¿Cuántas cuerdas distintas pulsas?', op: ['Una', 'Dos', 'Tres'], ok: 0, por: 'Las tres notas están en la misma línea, la 2.ª cuerda: cambias de traste, no de cuerda.', fig: { tab: '2-0/1 2-1/1 2-3/2' } },
          { p: '¿Con qué dedo pisas la nota de esta tab?', op: ['Con el dedo 3 (anular)', 'Con el dedo 1 (índice)', 'Con el dedo 2 (medio)'], ok: 2, por: 'El 2 es el traste: en los primeros trastes, traste 2, dedo 2. Que la nota esté en la 3.ª cuerda no cambia el dedo.', fig: { tab: '3-2/1' } },
          { p: '¿Cuántas notas suenan en esta tab?', op: ['Una', 'Dos', 'Tres'], ok: 2, por: 'Suenan las tres: el 0 es la 6.ª cuerda al aire y sí suena. Solo la nota del medio se pisa, en el traste 3.', fig: { tab: '6-0/1 6-3/1 6-0/1' } }
        ]
      } },
      reto: {
        comprobador: 'saber',
        consigna: 'Lee cada tablatura y responde. Unas preguntas se responden eligiendo y otras tocando la nota en tu guitarra.',
        criterio: 'Aprueba con 6 de 7 respuestas correctas.',
        minimo: 6,
        preguntas: [
          { p: 'Toca la nota que marca la tab.', toca: { nota: '1-3' }, por: 'El número está en la línea de arriba, la 1.ª cuerda. El 3 es el traste: suena Sol.', fig: { tab: '1-3/1' } },
          { p: 'Toca la nota que marca la tab.', toca: { nota: '2-0' }, por: 'El 0 es cuerda al aire: la 2.ª suena sin pisar.', fig: { tab: '2-0/1' } },
          { p: '¿Qué línea de la tab es la 6.ª cuerda?', op: ['La de arriba', 'La del medio', 'La de abajo'], ok: 2, por: 'Arriba va la 1.ª, la delgada; abajo, la 6.ª, la gruesa.' },
          { p: 'Hay dos números uno encima del otro. ¿Qué haces?', op: ['Tocas las dos cuerdas a la vez', 'Tocas primero la de arriba', 'Tocas solo la más grave'], ok: 0, por: 'Números alineados en vertical suenan juntos.', fig: { tab: '6-0+3-0/2' } },
          { p: '¿Cuántas cuerdas distintas usa esta tab?', op: ['Una', 'Dos', 'Tres'], ok: 1, por: 'Usa la 3.ª (al aire y traste 2) y la 2.ª al aire.', fig: { tab: '3-0/1 3-2/1 2-0/2' } },
          { p: '¿Con qué dedo pisas esta nota?', op: ['Con el dedo 1 (índice)', 'Con el dedo 2 (medio)', 'Con el dedo 3 (anular)'], ok: 2, por: 'En los primeros trastes, un dedo por traste: traste 3, dedo 3.', fig: { tab: '2-3/1' } },
          { p: 'Toca la nota que marca la tab.', toca: { nota: '5-2' }, por: 'El número está en la 5.ª línea contando desde arriba, la 5.ª cuerda, y el 2 es el traste: suena Si.', fig: { tab: '5-2/1' } }
        ]
      },
      errores: [
        'Leer la línea de arriba como la 6.ª: en la tab, arriba está la 1.ª, la delgada.',
        'Confundir 0 con «no tocar»: el 0 es cuerda al aire y sí suena.',
        'Creer que el número es el dedo: el número es el traste. En los primeros trastes coinciden, pero no siempre.'
      ],
      video: { titulo: 'Tablatura en 4 minutos', minutos: 4, puntos: [
        'Las seis líneas y por qué la 1.ª va arriba.',
        'Números, trastes y el 0.',
        'Notas que suenan juntas.',
        'Leer y tocar una tab corta, nota por nota.'
      ], url: 'https://youtu.be/OAIcE71PZBw' }
    },
    // ───────────────────────── Primeras notas ─────────────────────────
    {
      id: '1.10',
      bloque: 'notas',
      titulo: 'Pisa limpio',
      objetivo: 'Pisas notas en la 1.ª y la 2.ª cuerda y las haces sonar limpias durante un segundo, sin trastear.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Por qué una nota zumba' },
        { t: 'p', x: 'Cuando pisas una cuerda, la acortas y suena más aguda. Si pisas lejos del traste o con poca fuerza, la cuerda vibra contra el metal y zumba: eso es **trastear**. Si otro dedo roza la cuerda, la apaga. Una nota limpia suena clara y se sostiene.' },
        { t: 'fig', fig: { guitarra: 'mano-izquierda' }, pie: 'Dedos arqueados, punta sobre la cuerda, pulgar detrás del mástil' },
        { t: 'pasos', x: [
          'Pon el pulgar detrás del mástil, a la altura del traste 2.',
          'Un dedo por traste: dedo 1 en el traste 1, dedo 3 en el traste 3.',
          'Pisa con la punta del dedo, arqueado como una pinza. La uña no toca el diapasón.',
          'Pon la yema justo detrás del traste, pegada al metal, sin quedar encima.',
          'Aprieta lo justo: baja la presión hasta que zumbe y súbela un poco. Ese es el punto.',
          'Toca la nota y déjala sonar un segundo completo.'
        ] },
        { t: 'fig', fig: { diapason: ['1-1', '1-3', '2-1', '2-3'], etiquetas: true }, pie: 'Fa y Sol en la 1.ª cuerda; Do y Re en la 2.ª' },
        { t: 'tip', x: 'Los primeros días te van a doler las yemas. Es normal. Toca 15 minutos al día y en unas dos semanas sale el callo.' },
        { t: 'oir', etiqueta: 'Las cuatro notas, limpias y largas', suena: { notas: '1-1/2 1-3/2 2-1/2 2-3/2', bpm: 60 } }
      ],
      muestra: { texto: 'Mira la punta del dedo pegada al traste y el pulgar detrás del mástil. Escucha cómo cada nota dura.', notas: '1-1/2 1-3/2 2-1/2 2-3/2 1-3/2 2-1/2', bpm: 60 },
      practica: { texto: 'Toca cada nota y escucha si zumba. Mueve el dedo hacia el traste hasta que suene limpia.', ajustes: { sostenido: 0.6 } },
      reto: {
        comprobador: 'nota',
        consigna: 'Toca en orden estas seis notas: Fa y Sol en la 1.ª cuerda, Do y Re en la 2.ª, y luego Sol (1.ª) y Do (2.ª). Pisa, pulsa y deja sonar cada una un segundo.',
        criterio: 'Las seis notas, en orden, a ±25 cents de su altura y sonando al menos 1 s cada una.',
        notas: '1-1 1-3 2-1 2-3 1-3 2-1', tolerancia: 25, sostenido: 1, modo: 'secuencia'
      },
      errores: [
        'Pisar en la mitad del espacio entre trastes: la nota zumba. Acerca la yema al traste.',
        'Pisar con el dedo plano: apaga la cuerda vecina. Arquea el dedo y pisa con la punta.',
        'Apretar de más: la nota se desafina hacia arriba y la mano se cansa. Busca la presión mínima.',
        'Tener las uñas largas: no te dejan pisar con la punta. Córtalas.'
      ],
      video: { titulo: 'Pisa limpio: notas sin zumbido', minutos: 4, puntos: [
        'Por qué una nota trastea.',
        'Dónde poner el dedo: justo detrás del traste.',
        'La presión mínima: el truco de bajar y subir.',
        'El pulgar detrás del mástil y los dedos arqueados.'
      ], url: 'https://youtu.be/BkAPL-qTA0Y' }
    },
    {
      id: '1.11',
      bloque: 'notas',
      titulo: 'Mi, Fa y Sol en la 1.ª cuerda',
      objetivo: 'Tocas Mi, Fa y Sol en la 1.ª cuerda, leyéndolos en tablatura.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Las notas tienen nombre' },
        { t: 'p', x: 'Las notas naturales son siete: Do, Re, Mi, Fa, Sol, La, Si. Después de Si vuelve Do, más agudo. En la guitarra, cada traste sube medio tono. Entre Mi y Fa hay solo medio tono: por eso Fa está en el traste 1. Entre Fa y Sol hay un tono: Sol está dos trastes más arriba, en el traste 3.' },
        { t: 'fig', fig: { diapason: ['1-0', '1-1', '1-3'], etiquetas: true }, pie: 'Mi, Fa y Sol en la 1.ª cuerda' },
        { t: 'tabla', cab: ['Nota', 'Cuerda', 'Traste', 'Dedo'], filas: [
          ['Mi', '1.ª', '0, al aire', '—'],
          ['Fa', '1.ª', '1', '1'],
          ['Sol', '1.ª', '3', '3']
        ] },
        { t: 'pasos', x: [
          'Toca la 1.ª cuerda al aire: Mi.',
          'Pisa con el dedo 1 en el traste 1: Fa.',
          'Pisa con el dedo 3 en el traste 3: Sol. Deja el dedo 1 donde está; no estorba.',
          'Para bajar, levanta el 3 y suena Fa; levanta el 1 y suena Mi.'
        ] },
        { t: 'fig', fig: { tab: '1-0/1 1-1/1 1-3/1 1-1/1 1-0/1 1-1/1 1-3/2 1-3/1 1-1/1 1-0/2' }, pie: 'El ejercicio del reto' },
        { t: 'tip', x: 'Pulsa con la púa hacia abajo y apunta solo a la 1.ª cuerda. Si suena la 2.ª, el golpe es muy largo.' },
        { t: 'oir', etiqueta: 'El ejercicio completo', suena: { notas: '1-0/1 1-1/1 1-3/1 1-1/1 1-0/1 1-1/1 1-3/2 1-3/1 1-1/1 1-0/2', bpm: 60 } }
      ],
      muestra: { texto: 'Mira cómo el dedo 1 se queda puesto cuando baja el dedo 3. La mano casi no se mueve.' },
      practica: { texto: 'Toca la tab a tu ritmo. Repite hasta que no tengas que mirar.', ajustes: { umbral: 0.8 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca las diez notas de la tab en orden, a tu ritmo.',
        criterio: '9 de 10 notas correctas y en orden (90 %).',
        notas: '1-0 1-1 1-3 1-1 1-0 1-1 1-3 1-3 1-1 1-0', bpm: null, umbral: 0.9, repeticiones: 1,
        titulo: 'Sube y baja en la 1.ª cuerda', fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Levantar el dedo 1 al poner el 3: no hace falta y pierdes tiempo. Déjalo apoyado.',
        'Pisar Sol con el dedo 2: usa el dedo 3, que cae en el traste 3 y deja la mano lista para lo que viene.',
        'Pulsar la 2.ª cuerda por accidente: haz el golpe corto.'
      ],
      video: { titulo: 'Tus primeras notas: Mi, Fa y Sol', minutos: 3, puntos: [
        'Las siete notas naturales.',
        'Por qué Fa está en el traste 1 y Sol en el 3.',
        'Un dedo por traste en la 1.ª cuerda.',
        'El ejercicio de subir y bajar, despacio.'
      ], url: 'https://youtu.be/_0GkxSn5ZkU' }
    },
    {
      id: '1.12',
      bloque: 'notas',
      titulo: 'Si, Do y Re en la 2.ª cuerda',
      objetivo: 'Tocas Si, Do y Re en la 2.ª cuerda y los enlazas, en orden, con Mi, Fa y Sol de la 1.ª.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'La 2.ª cuerda' },
        { t: 'p', x: 'La 2.ª cuerda al aire es Si. Entre Si y Do hay medio tono: Do está en el traste 1. Re está un tono más arriba, en el traste 3. La mano hace lo mismo que en la 1.ª cuerda: dedo 1 en el traste 1, dedo 3 en el traste 3.' },
        { t: 'fig', fig: { diapason: ['2-0', '2-1', '2-3', '1-0', '1-1', '1-3'], etiquetas: true }, pie: 'Seis notas seguidas en dos cuerdas' },
        { t: 'tabla', cab: ['Nota', 'Cuerda', 'Traste', 'Dedo'], filas: [
          ['Si', '2.ª', '0, al aire', '—'],
          ['Do', '2.ª', '1', '1'],
          ['Re', '2.ª', '3', '3']
        ] },
        { t: 'p', x: 'Después de Re viene Mi, que es la 1.ª cuerda al aire. Con las dos cuerdas tienes seis notas seguidas: Si, Do, Re, Mi, Fa, Sol.' },
        { t: 'pasos', x: [
          'Toca Re: 2.ª cuerda, traste 3.',
          'Levanta el dedo 3 justo cuando la púa toca la 1.ª cuerda al aire. Así no queda un hueco de silencio.',
          'La púa pasa a la otra cuerda con un movimiento pequeño de la muñeca, no del brazo.'
        ] },
        { t: 'fig', fig: { tab: '2-0/1 2-1/1 2-3/1 1-0/1 1-1/1 1-3/2 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-0/2' }, pie: 'De Si a Sol y de vuelta' },
        { t: 'oir', etiqueta: 'El ejercicio completo', suena: { notas: '2-0/1 2-1/1 2-3/1 1-0/1 1-1/1 1-3/2 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-0/2', bpm: 60 } }
      ],
      muestra: { texto: 'Fíjate en el paso de Re a Mi: el dedo 3 se levanta en el mismo momento en que suena la 1.ª cuerda.' },
      practica: { texto: 'Toca la tab a tu ritmo. Practica aparte el paso Re → Mi → Re.', ajustes: { umbral: 0.8 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca las doce notas de la tab en orden, a tu ritmo.',
        criterio: '11 de 12 notas correctas y en orden (90 %).',
        notas: '2-0 2-1 2-3 1-0 1-1 1-3 1-3 1-1 1-0 2-3 2-1 2-0', bpm: null, umbral: 0.9, repeticiones: 1,
        titulo: 'De Si a Sol y de vuelta', fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Levantar el dedo antes de tiempo: queda un silencio entre Re y Mi. Levántalo justo al pulsar la 1.ª.',
        'Mover el brazo para cambiar de cuerda: la púa se pierde. Basta un giro pequeño de muñeca.',
        'Confundir Do y Re al bajar: Do es el traste 1 con el dedo 1; Re, el traste 3 con el dedo 3.'
      ],
      video: { titulo: 'Si, Do y Re: la 2.ª cuerda', minutos: 3, puntos: [
        'Las tres notas de la 2.ª cuerda.',
        'El mismo patrón de dedos que en la 1.ª.',
        'Cambiar de cuerda sin cortar el sonido.'
      ], url: 'https://youtu.be/924Kd0pzw78' }
    },
    {
      id: '1.13',
      bloque: 'notas',
      titulo: 'Sol y La en la 3.ª cuerda',
      objetivo: 'Tocas Sol y La en la 3.ª cuerda y recorres la escala de Sol a Sol, de subida y de bajada.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'La 3.ª cuerda' },
        { t: 'p', x: 'La 3.ª cuerda al aire es Sol. La nota La está un tono más arriba, en el traste 2: lo pisas con el dedo 2. Después de La viene Si, que es la 2.ª al aire.' },
        { t: 'fig', fig: { diapason: ['3-0', '3-2', '2-0', '2-1', '2-3', '1-0', '1-1', '1-3'], etiquetas: true }, pie: 'Ocho notas naturales, de Sol a Sol' },
        { t: 'tabla', cab: ['Nota', 'Cuerda', 'Traste', 'Dedo'], filas: [
          ['Sol', '3.ª', '0', '—'],
          ['La', '3.ª', '2', '2'],
          ['Si', '2.ª', '0', '—'],
          ['Do', '2.ª', '1', '1'],
          ['Re', '2.ª', '3', '3'],
          ['Mi', '1.ª', '0', '—'],
          ['Fa', '1.ª', '1', '1'],
          ['Sol', '1.ª', '3', '3']
        ] },
        { t: 'p', x: 'Una **escala** es una serie de notas en orden, de grave a agudo o al revés. Esta sube del Sol grave (3.ª al aire) al Sol agudo (1.ª, traste 3). Son la misma nota a una **octava** de distancia: se parecen, pero una es más aguda.' },
        { t: 'fig', fig: { tab: '3-0/1 3-2/1 2-0/1 2-1/1 2-3/1 1-0/1 1-1/1 1-3/2 1-1/1 1-0/1 2-3/1 2-1/1 2-0/1 3-2/1 3-0/2' }, pie: 'Sube y baja.' },
        { t: 'tip', x: 'Un dedo por traste: dedo 1 en el traste 1, dedo 2 en el 2, dedo 3 en el 3. La mano no se mueve en toda la escala.' },
        { t: 'oir', etiqueta: 'La escala de Sol a Sol, ida y vuelta', suena: { notas: '3-0/1 3-2/1 2-0/1 2-1/1 2-3/1 1-0/1 1-1/1 1-3/2 1-1/1 1-0/1 2-3/1 2-1/1 2-0/1 3-2/1 3-0/2', bpm: 60 } }
      ],
      muestra: { texto: 'Mira la mano fija en los tres primeros trastes. Solo se levantan y bajan los dedos.' },
      practica: { texto: 'Toca la escala a tu ritmo, primero solo subiendo y luego de ida y vuelta.', ajustes: { umbral: 0.75 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la escala de Sol a Sol, subiendo y bajando, a tu ritmo.',
        criterio: '13 de 15 notas correctas y en orden (85 %).',
        notas: '3-0 3-2 2-0 2-1 2-3 1-0 1-1 1-3 1-1 1-0 2-3 2-1 2-0 3-2 3-0', bpm: null, umbral: 0.85, repeticiones: 1,
        titulo: 'Escala de Sol a Sol', fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Pisar La con el dedo 1 o el 3: el traste 2 es del dedo 2. Así cada dedo tiene su traste.',
        'Perder la cuerda al bajar: al pasar de Si a La, la púa sube a la 3.ª. Mira la tab, no la mano.',
        'Ir rápido y equivocarse: en este reto solo cuenta el orden. Ve despacio.'
      ],
      video: { titulo: 'Tu primera escala: de Sol a Sol', minutos: 3, puntos: [
        'Sol y La en la 3.ª cuerda.',
        'Qué es una escala y qué es una octava.',
        'Un dedo por traste en tres cuerdas.',
        'La escala completa, ida y vuelta.'
      ], url: 'https://youtu.be/bNOrpjIDovY' }
    },
    {
      id: '1.14',
      bloque: 'notas',
      titulo: 'Tu primera melodía: «Au clair de la lune»',
      objetivo: 'Tocas completa tu primera melodía, «Au clair de la lune», en la 2.ª y la 3.ª cuerda.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Tu primera melodía' },
        { t: 'p', x: '«Au clair de la lune» es una canción infantil francesa del siglo XVIII y es de dominio público. Usa solo tres notas: Sol (3.ª al aire), La (3.ª, traste 2) y Si (2.ª al aire).' },
        { t: 'fig', fig: { diapason: ['3-0', '3-2', '2-0'], etiquetas: true }, pie: 'Sol, La y Si' },
        { t: 'h', x: 'Las notas largas' },
        { t: 'p', x: 'Ahora la duración importa. Casi todas las notas duran un pulso. En la mitad de la frase, Si y La duran dos pulsos cada una. El Sol final dura cuatro. Cuenta en voz alta mientras la nota suena.' },
        { t: 'fig', fig: { tab: '3-0/1 3-0/1 3-0/1 3-2/1 2-0/2 3-2/2 3-0/1 2-0/1 3-2/1 3-2/1 3-0/4' }, pie: 'La frase. Se toca dos veces.' },
        { t: 'pasos', x: [
          'Toca la frase despacio, nota por nota, mirando la tab.',
          'Repite hasta que no tengas que mirar.',
          'Ahora cuenta: «1» en las notas cortas, «1, 2» en Si y La largas, «1, 2, 3, 4» en el Sol final.',
          'Toca la frase dos veces seguidas.'
        ] },
        { t: 'tip', x: 'Deja el dedo 2 en el traste 2 de la 3.ª mientras suena Si al aire. Cuando vuelva La, ya está puesto.' },
        { t: 'oir', etiqueta: 'La melodía completa', suena: { notas: '3-0/1 3-0/1 3-0/1 3-2/1 2-0/2 3-2/2 3-0/1 2-0/1 3-2/1 3-2/1 3-0/4 3-0/1 3-0/1 3-0/1 3-2/1 2-0/2 3-2/2 3-0/1 2-0/1 3-2/1 3-2/1 3-0/4', bpm: 70 } }
      ],
      muestra: { texto: 'Escucha la melodía con su ritmo y mira cómo el dedo 2 casi no se levanta.' },
      practica: { texto: 'Toca la melodía a tu ritmo. Si te pierdes, vuelve al inicio de la frase.', ajustes: { umbral: 0.75 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca «Au clair de la lune» completa (la frase dos veces), a tu ritmo.',
        criterio: '19 de 22 notas correctas y en orden (85 %).',
        notas: '3-0/1 3-0/1 3-0/1 3-2/1 2-0/2 3-2/2 3-0/1 2-0/1 3-2/1 3-2/1 3-0/4 3-0/1 3-0/1 3-0/1 3-2/1 2-0/2 3-2/2 3-0/1 2-0/1 3-2/1 3-2/1 3-0/4',
        bpm: null, umbral: 0.85, repeticiones: 1,
        titulo: 'Au clair de la lune', fuente: 'Tradicional francesa (siglo XVIII)'
      },
      errores: [
        'Cortar las notas largas: cuenta los pulsos completos antes de pasar a la siguiente.',
        'Tocar La en la 2.ª cuerda: La está en la 3.ª, traste 2. La 2.ª al aire es Si.',
        'Olvidar la repetición: la frase se toca dos veces.'
      ],
      video: { titulo: 'Tu primera melodía en la guitarra', minutos: 4, puntos: [
        'Las tres notas: Sol, La y Si.',
        'Notas cortas y notas largas: contar pulsos.',
        'La frase completa, despacio y a velocidad normal.'
      ], url: 'https://youtu.be/tsHVIc80EFc' }
    },
    {
      id: '1.15',
      bloque: 'notas',
      titulo: 'Estrellita en tres cuerdas',
      objetivo: 'Tocas completa «Estrellita», una melodía en la 1.ª, la 2.ª y la 3.ª cuerda.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Una melodía en tres cuerdas' },
        { t: 'p', x: 'Esta melodía la conoces como «Estrellita». Su nombre original es «Ah, vous dirai-je, maman»: es francesa, se publicó en 1761 y Mozart escribió variaciones sobre ella. Es de dominio público. Usa seis notas: Sol, La, Si, Do, Re y Mi.' },
        { t: 'fig', fig: { diapason: ['3-0', '3-2', '2-0', '2-1', '2-3', '1-0'], etiquetas: true }, pie: 'Las seis notas de la melodía' },
        { t: 'tabla', cab: ['Parte', 'Notas', 'Tab'], filas: [
          ['A', 'Sol Sol Re Re Mi Mi Re · Do Do Si Si La La Sol', '3-0 3-0 2-3 2-3 1-0 1-0 2-3 · 2-1 2-1 2-0 2-0 3-2 3-2 3-0'],
          ['B, dos veces', 'Re Re Do Do Si Si La', '2-3 2-3 2-1 2-1 2-0 2-0 3-2'],
          ['A', 'Igual que al principio', 'Igual que al principio']
        ] },
        { t: 'pasos', x: [
          'Aprende la parte A sola, hasta tocarla sin mirar.',
          'Aprende la parte B: es una bajada de Re a La, con cada nota dos veces.',
          'Une todo en orden: A, B, B, A.',
          'Cada nota dura un pulso, menos la última de cada grupo de siete, que dura dos.'
        ] },
        { t: 'fig', fig: { tab: '3-0/1 3-0/1 2-3/1 2-3/1 1-0/1 1-0/1 2-3/2 2-1/1 2-1/1 2-0/1 2-0/1 3-2/1 3-2/1 3-0/2' }, pie: 'La parte A' },
        { t: 'tip', x: 'Re (2.ª, traste 3) y Do (2.ª, traste 1) se alternan mucho. Deja el dedo 1 puesto mientras tocas Re con el 3.' },
        { t: 'oir', etiqueta: 'La melodía completa', suena: { notas: '3-0/1 3-0/1 2-3/1 2-3/1 1-0/1 1-0/1 2-3/2 2-1/1 2-1/1 2-0/1 2-0/1 3-2/1 3-2/1 3-0/2 2-3/1 2-3/1 2-1/1 2-1/1 2-0/1 2-0/1 3-2/2 2-3/1 2-3/1 2-1/1 2-1/1 2-0/1 2-0/1 3-2/2 3-0/1 3-0/1 2-3/1 2-3/1 1-0/1 1-0/1 2-3/2 2-1/1 2-1/1 2-0/1 2-0/1 3-2/1 3-2/1 3-0/2', bpm: 70 } }
      ],
      muestra: { texto: 'Escucha cómo la parte A vuelve al final. Mira el dedo 1 quieto en el traste 1 mientras el 3 sube y baja.' },
      practica: { texto: 'Toca cada parte por separado y luego todo seguido, a tu ritmo.', ajustes: { umbral: 0.75 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca «Estrellita» completa, partes A, B, B y A, a tu ritmo.',
        criterio: '36 de 42 notas correctas y en orden (85 %).',
        notas: '3-0/1 3-0/1 2-3/1 2-3/1 1-0/1 1-0/1 2-3/2 2-1/1 2-1/1 2-0/1 2-0/1 3-2/1 3-2/1 3-0/2 2-3/1 2-3/1 2-1/1 2-1/1 2-0/1 2-0/1 3-2/2 2-3/1 2-3/1 2-1/1 2-1/1 2-0/1 2-0/1 3-2/2 3-0/1 3-0/1 2-3/1 2-3/1 1-0/1 1-0/1 2-3/2 2-1/1 2-1/1 2-0/1 2-0/1 3-2/1 3-2/1 3-0/2',
        bpm: null, umbral: 0.85, repeticiones: 1,
        titulo: 'Estrellita (Ah, vous dirai-je, maman)', fuente: 'Tradicional francesa (1761)'
      },
      errores: [
        'Saltar de Sol (3.ª al aire) a Re (2.ª, traste 3) y caer en la cuerda equivocada: mira bien que Re está en la 2.ª.',
        'Tocar la parte B una sola vez: se repite. La forma es A, B, B, A.',
        'Confundir Mi con Re: Mi es la 1.ª al aire; Re, la 2.ª en el traste 3. Suenan vecinas, pero están en cuerdas distintas.'
      ],
      video: { titulo: 'Estrellita en la guitarra, paso a paso', minutos: 5, puntos: [
        'De dónde viene la melodía y por qué es libre.',
        'La forma A, B, B, A.',
        'El cambio entre Re y Do con el dedo 1 fijo.',
        'La melodía completa, lenta y a velocidad normal.'
      ], url: 'https://youtu.be/mumKABLqgDc' }
    },
    // ───────────────────────── Primeros acordes ─────────────────────────
    {
      id: '1.16',
      bloque: 'acordes',
      titulo: 'Mi menor, tu primer acorde',
      objetivo: 'Armas Mi menor (Em) y haces sonar limpias sus seis cuerdas, una por una.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Tu primer acorde' },
        { t: 'p', x: 'Mi menor (Em) es el acorde más fácil de la guitarra: pisas dos cuerdas y suenan las seis. Tiene un sonido oscuro, un poco triste. Es la base del reto de insignia de este nivel.' },
        { t: 'fig', fig: { acorde: 'Em' }, pie: 'Mi menor (Em)' },
        { t: 'pasos', x: [
          'Pon el dedo 2 en la 5.ª cuerda, traste 2.',
          'Pon el dedo 3 en la 4.ª cuerda, traste 2, al lado del 2.',
          'Las otras cuatro cuerdas van al aire.',
          'Arquea los dedos para que no rocen la 3.ª cuerda.',
          'Toca cuerda por cuerda, de la 6.ª a la 1.ª. Cada una debe sonar clara.',
          'Si una cuerda no suena o zumba, mira qué dedo la roza o la pisa mal, corrige y vuelve a tocar.'
        ] },
        { t: 'p', x: 'Tocar **cuerda por cuerda** es la mejor forma de revisar un acorde. Si rasgueas todo de una vez, una cuerda apagada se esconde. El reto oye cada cuerda por separado y te dice cuál falló.' },
        { t: 'tip', x: 'Pisa con la punta de los dedos, justo detrás del traste 2. El pulgar va detrás del mástil, no asomado por encima.' },
        { t: 'oir', etiqueta: 'Em cuerda por cuerda', suena: { notas: '6-0/1 5-2/1 4-2/1 3-0/1 2-0/1 1-0/2', bpm: 60 } },
        { t: 'oir', etiqueta: 'Em rasgueado', suena: { acorde: 'Em' } }
      ],
      muestra: { texto: 'Mira cómo se arma Em y cómo se toca cuerda por cuerda, escuchando cada una.', acordes: ['Em'] },
      practica: { texto: 'Arma Em y tócalo cuerda por cuerda. La aplicación te marca la cuerda que no suena.', ajustes: { racha: 1 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Arma Em y tócalo cuerda por cuerda, de la 6.ª a la 1.ª. Suelta la mano y vuelve a armarlo hasta completar tres seguidos.',
        criterio: 'Tres Em seguidos con las seis cuerdas limpias.',
        acordes: ['Em'], racha: 3
      },
      errores: [
        'El dedo 3 roza la 3.ª cuerda y la apaga: arquea más el dedo.',
        'Pisar lejos del traste: la 5.ª o la 4.ª zumban. Acerca los dedos al traste 2.',
        'Escuchar solo el rasgueo: toca cuerda por cuerda y escucha cada una.'
      ],
      video: { titulo: 'Mi menor: tu primer acorde', minutos: 3, puntos: [
        'Dónde van los dedos 2 y 3.',
        'Revisar el acorde cuerda por cuerda.',
        'Qué hacer si una cuerda no suena.'
      ], url: 'https://youtu.be/D2qebjMG4ys' }
    },
    {
      id: '1.17',
      bloque: 'acordes',
      titulo: 'Mi menor y La menor',
      objetivo: 'Alternas Mi menor (Em) y La menor (Am) con todas sus cuerdas limpias.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'La menor' },
        { t: 'p', x: 'La menor (Am) usa tres dedos y cinco cuerdas: la 6.ª no se toca. Suena triste, como Em, pero más agudo. Em y Am juntos son la base de muchísimas canciones.' },
        { t: 'fig', fig: { acorde: 'Am' }, pie: 'La menor (Am)' },
        { t: 'pasos', x: [
          'Dedo 1 en la 2.ª cuerda, traste 1.',
          'Dedo 2 en la 4.ª cuerda, traste 2.',
          'Dedo 3 en la 3.ª cuerda, traste 2.',
          'Toca de la 5.ª a la 1.ª. La 6.ª no suena.'
        ] },
        { t: 'fig', fig: { acordes: ['Em', 'Am'] }, pie: 'Los dedos 2 y 3 de Em bajan una cuerda cada uno, y se suma el dedo 1.' },
        { t: 'h', x: 'El cambio' },
        { t: 'pasos', x: [
          'Arma Em.',
          'Levanta los dedos 2 y 3 juntos, sin separarlos, y bájalos una cuerda: a la 4.ª y a la 3.ª.',
          'Pon el dedo 1 en la 2.ª cuerda, traste 1.',
          'Para volver a Em, sube los dedos 2 y 3 juntos una cuerda y levanta el 1.'
        ] },
        { t: 'tip', x: 'Mueve los dedos como un bloque, no uno por uno. Primero lento y bien; la velocidad llega sola.' },
        { t: 'oir', etiqueta: 'Em y Am, un golpe cada uno', suena: { progresion: ['Em', 'Am', 'Em', 'Am'], bpm: 60, patron: 'D_______' } }
      ],
      muestra: { texto: 'Mira el cambio en cámara lenta: los dedos 2 y 3 viajan juntos y el 1 llega después.', acordes: ['Em', 'Am'] },
      practica: { texto: 'Alterna Em y Am cuerda por cuerda. La aplicación te dice qué cuerda falló y por qué. Corrige esa cuerda y repite el acorde.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Alterna Em y Am y toca cada uno cuerda por cuerda: Em de la 6.ª a la 1.ª, Am de la 5.ª a la 1.ª.',
        criterio: 'Los dos acordes limpios, cuerda por cuerda, dos veces seguidas: cuatro acordes limpios seguidos.',
        acordes: ['Em', 'Am'], racha: 4
      },
      errores: [
        'En Am, el dedo 1 apaga la 1.ª cuerda: arquéalo y pisa con la punta.',
        'Tocar la 6.ª cuerda en Am: empieza en la 5.ª.',
        'Poner los dedos uno por uno en cada cambio: muévelos como un bloque.'
      ],
      video: { titulo: 'Mi menor y La menor: el primer cambio', minutos: 4, puntos: [
        'Cómo se arma La menor.',
        'El cambio Em → Am como un bloque de dedos.',
        'Revisar cuerda por cuerda y corregir.',
        'Alternar despacio hasta que salga sin mirar.'
      ], url: 'https://youtu.be/LRaf7DorG1w' }
    },
    {
      id: '1.18',
      bloque: 'acordes',
      titulo: 'Mi mayor y La mayor',
      objetivo: 'Alternas Mi mayor (E) y La mayor (A) con todas sus cuerdas limpias.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Mayor y menor' },
        { t: 'p', x: 'Un acorde mayor suena claro y luminoso; uno menor, oscuro. La diferencia está en una sola nota. Compara: Mi mayor (E) es Em con un dedo más.' },
        { t: 'fig', fig: { acordes: ['Em', 'E'] }, pie: 'E = Em + dedo 1 en la 3.ª cuerda, traste 1' },
        { t: 'pasos', x: [
          'Arma Em con los dedos 2 y 3.',
          'Agrega el dedo 1 en la 3.ª cuerda, traste 1.',
          'Toca las seis cuerdas, una por una.'
        ] },
        { t: 'oir', etiqueta: 'Em y luego E: escucha cómo se aclara', suena: { progresion: ['Em', 'E'], bpm: 60, patron: 'D_______' } },
        { t: 'fig', fig: { acorde: 'A' }, pie: 'La mayor (A): tres dedos en fila en el traste 2' },
        { t: 'pasos', x: [
          'Dedo 1 en la 4.ª cuerda, traste 2.',
          'Dedo 2 en la 3.ª cuerda, traste 2.',
          'Dedo 3 en la 2.ª cuerda, traste 2. Los tres quedan en fila, un poco escalonados.',
          'Toca de la 5.ª a la 1.ª. La 1.ª suena al aire: que el dedo 3 no la toque.'
        ] },
        { t: 'tip', x: 'En La mayor, los tres dedos no caben justo detrás del traste. El dedo 3 queda un poco más lejos: aprieta un poco más con él.' },
        { t: 'oir', etiqueta: 'E y A, un golpe cada uno', suena: { progresion: ['E', 'A', 'E', 'A'], bpm: 60, patron: 'D_______' } }
      ],
      muestra: { texto: 'Mira cómo E sale de Em agregando un dedo, y cómo los tres dedos de A se acomodan en fila.', acordes: ['E', 'A'] },
      practica: { texto: 'Alterna E y A cuerda por cuerda. Corrige la cuerda que la aplicación te marque.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Alterna E y A y toca cada uno cuerda por cuerda: E de la 6.ª a la 1.ª, A de la 5.ª a la 1.ª.',
        criterio: 'Cuatro acordes limpios seguidos, alternando E y A.',
        acordes: ['E', 'A'], racha: 4
      },
      errores: [
        'En A, el dedo 3 roza la 1.ª cuerda: levanta un poco la muñeca para que el dedo caiga más vertical.',
        'En E, el dedo 1 apaga la 2.ª cuerda: arquéalo y pisa con la punta.',
        'Tocar la 6.ª cuerda en A: el acorde empieza en la 5.ª.'
      ],
      video: { titulo: 'Mi mayor y La mayor', minutos: 4, puntos: [
        'De Em a E con un solo dedo.',
        'La mayor: tres dedos en un traste.',
        'Escuchar la diferencia entre mayor y menor.',
        'El cambio E ↔ A, despacio.'
      ], url: 'https://youtu.be/0y61Jh9b6b4' }
    },
    {
      id: '1.19',
      bloque: 'acordes',
      titulo: 'Re mayor y Re menor',
      objetivo: 'Alternas Re (D) y Re menor (Dm), dos acordes de cuatro cuerdas, y los haces sonar limpios.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Acordes de cuatro cuerdas' },
        { t: 'p', x: 'Re (D) y Re menor (Dm) se tocan solo con las cuatro cuerdas delgadas. La 4.ª al aire es el bajo. La 6.ª y la 5.ª no se tocan: si suenan, el acorde se ensucia.' },
        { t: 'fig', fig: { acorde: 'D' }, pie: 'Re (D)' },
        { t: 'pasos', x: [
          'Dedo 1 en la 3.ª cuerda, traste 2.',
          'Dedo 3 en la 2.ª cuerda, traste 3.',
          'Dedo 2 en la 1.ª cuerda, traste 2.',
          'Los dedos forman un triángulo. Toca de la 4.ª a la 1.ª.'
        ] },
        { t: 'fig', fig: { acorde: 'Dm' }, pie: 'Re menor (Dm)' },
        { t: 'pasos', x: [
          'Dedo 2 en la 3.ª cuerda, traste 2.',
          'Dedo 3 en la 2.ª cuerda, traste 3.',
          'Dedo 1 en la 1.ª cuerda, traste 1.',
          'Toca de la 4.ª a la 1.ª.'
        ] },
        { t: 'p', x: 'Entre D y Dm cambia una nota: la de la 1.ª cuerda baja del traste 2 al traste 1. Ese medio tono es la diferencia entre mayor y menor. El dedo 3 se queda quieto en los dos: es tu **dedo guía**.' },
        { t: 'tip', x: 'Empieza el golpe en la 4.ª cuerda. Si arrancas en la 6.ª, suena un bajo que no es del acorde.' },
        { t: 'oir', etiqueta: 'D y Dm, un golpe cada uno', suena: { progresion: ['D', 'Dm', 'D', 'Dm'], bpm: 60, patron: 'D_______' } }
      ],
      muestra: { texto: 'Mira el dedo 3 quieto en la 2.ª cuerda mientras los otros dos cambian de lugar.', acordes: ['D', 'Dm'] },
      practica: { texto: 'Alterna D y Dm cuerda por cuerda, de la 4.ª a la 1.ª.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Alterna D y Dm y toca cada uno cuerda por cuerda, de la 4.ª a la 1.ª.',
        criterio: 'Cuatro acordes limpios seguidos, alternando D y Dm.',
        acordes: ['D', 'Dm'], racha: 4
      },
      errores: [
        'Tocar la 5.ª o la 6.ª cuerda: D y Dm empiezan en la 4.ª.',
        'Levantar el dedo 3 en el cambio: déjalo apoyado; es el que te guía.',
        'En D y en Dm, el dedo 3 roza la 1.ª cuerda y la apaga: arquéalo y pisa con la punta.'
      ],
      video: { titulo: 'Re y Re menor: el dedo guía', minutos: 4, puntos: [
        'Acordes que empiezan en la 4.ª cuerda.',
        'Armar D en forma de triángulo.',
        'De D a Dm sin levantar el dedo 3.',
        'Cómo apuntar la púa para no tocar los bajos.'
      ], url: 'https://youtu.be/0wl5b3XJMD8' }
    },
    {
      id: '1.20',
      bloque: 'acordes',
      titulo: 'Sol y Do',
      objetivo: 'Alternas Sol (G) y Do (C), los dos acordes que más abren la mano, y los haces sonar limpios.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Dos acordes abiertos' },
        { t: 'p', x: 'Sol (G) suena con las seis cuerdas y es muy brillante. Do (C) usa cinco: la 6.ª no se toca. Los dos te piden abrir la mano más que los anteriores.' },
        { t: 'fig', fig: { acorde: 'G' }, pie: 'Sol (G)' },
        { t: 'pasos', x: [
          'Dedo 2 en la 6.ª cuerda, traste 3.',
          'Dedo 1 en la 5.ª cuerda, traste 2.',
          'Dedo 3 en la 1.ª cuerda, traste 3.',
          'La 4.ª, la 3.ª y la 2.ª van al aire. Toca las seis.'
        ] },
        { t: 'fig', fig: { acorde: 'C' }, pie: 'Do (C)' },
        { t: 'pasos', x: [
          'Dedo 3 en la 5.ª cuerda, traste 3.',
          'Dedo 2 en la 4.ª cuerda, traste 2.',
          'Dedo 1 en la 2.ª cuerda, traste 1.',
          'La 3.ª y la 1.ª van al aire. Toca de la 5.ª a la 1.ª.'
        ] },
        { t: 'tip', x: 'En Do, el dedo 1 tiende a apagar la 1.ª cuerda. Arquéalo bien y pisa con la punta.' },
        { t: 'p', x: 'Do (C) se parece a La menor (Am): los dedos 1 y 2 están en el mismo lugar. Para pasar de Am a C, solo mueves el dedo 3, de la 3.ª cuerda a la 5.ª, traste 3. Y de G a C, la forma en diagonal de los dos dedos de arriba (traste 3 y traste 2) baja una cuerda.' },
        { t: 'oir', etiqueta: 'G y C, un golpe cada uno', suena: { progresion: ['G', 'C', 'G', 'C'], bpm: 60, patron: 'D_______' } }
      ],
      muestra: { texto: 'Mira la mano abierta en Sol y cómo la forma en diagonal baja una cuerda para formar Do.', acordes: ['G', 'C'] },
      practica: { texto: 'Alterna G y C cuerda por cuerda. Corrige la cuerda que la aplicación te marque.', ajustes: { racha: 2 } },
      reto: {
        comprobador: 'acorde',
        consigna: 'Alterna G y C y toca cada uno cuerda por cuerda: G de la 6.ª a la 1.ª, C de la 5.ª a la 1.ª.',
        criterio: 'Cuatro acordes limpios seguidos, alternando G y C.',
        acordes: ['G', 'C'], racha: 4
      },
      errores: [
        'En G, el dedo 2 roza la 5.ª cuerda y la apaga: arquéalo y deja espacio.',
        'En C, el dedo 1 apaga la 1.ª cuerda: pisa con la punta y levanta un poco la muñeca.',
        'Tocar la 6.ª cuerda en C: el acorde empieza en la 5.ª.'
      ],
      video: { titulo: 'Sol y Do: abre la mano', minutos: 5, puntos: [
        'Cómo se arma Sol con los dedos 2, 1 y 3.',
        'Cómo se arma Do y su parecido con La menor.',
        'El cambio G ↔ C con la forma en diagonal.',
        'Revisar las cuerdas que más se apagan.'
      ], url: 'https://youtu.be/kzKkltppmjs' }
    },
    // ───────────────────────── Pulso y rasgueo ─────────────────────────
    {
      id: '1.21',
      bloque: 'ritmo',
      titulo: 'El pulso: rasguea en negras',
      objetivo: 'Rasgueas un acorde con cuatro golpes abajo por compás, sin perder el pulso.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Pulso, compás y negra' },
        { t: 'p', x: 'El **pulso** es el latido parejo de la música: lo que marcas con el pie. El **compás** agrupa pulsos. En casi toda la música popular, el compás es de 4: cuentas «1, 2, 3, 4» y vuelves a empezar. Un golpe en cada pulso es una **negra**.' },
        { t: 'p', x: 'El **metrónomo** da el pulso con un clic. La velocidad se mide en ppm, pulsos por minuto: 60 ppm es un clic por segundo. Tocar con metrónomo te enseña a no acelerar ni frenar.' },
        { t: 'fig', fig: { ritmo: 'D_D_D_D_', compas: 4 }, pie: 'Cuatro negras hacia abajo: un golpe en cada tiempo' },
        { t: 'h', x: 'El rasgueo hacia abajo' },
        { t: 'pasos', x: [
          'Arma Em.',
          'Con la púa, baja por las seis cuerdas en un solo movimiento de muñeca, de la 6.ª a la 1.ª.',
          'La mano vuelve arriba por fuera de las cuerdas, sin tocarlas, lista para el siguiente golpe.',
          'Cuenta en voz alta «1, 2, 3, 4» y golpea en cada número, con el clic.',
          'Golpea suave. Más fuerte no es más a tiempo.'
        ] },
        { t: 'tip', x: 'Marca el pulso con el pie derecho. Si el pie y la mano van juntos, vas a tiempo.' },
        { t: 'oir', etiqueta: 'Em en negras a 60 ppm', suena: { ritmo: 'D_D_D_D_', acorde: 'Em', bpm: 60, compases: 2 } }
      ],
      muestra: { texto: 'Mira el pie que marca el pulso y la muñeca que golpea con él. La mano sube por fuera de las cuerdas.', acordes: ['Em'], bpm: 60 },
      practica: { texto: 'Rasguea Em con el clic. Empieza con 4 compases a 50 ppm.', ajustes: { bpm: 50, compases: 4 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Rasguea Em con cuatro golpes abajo por compás, a 60 ppm, durante 8 compases.',
        criterio: 'El 80 % de los 32 golpes a tiempo (±0,1 s).',
        bpm: 60, compas: 4, patron: 'D_D_D_D_', compases: 8, tolerancia: 0.1, umbral: 0.8
      },
      errores: [
        'Acelerar sin darte cuenta: escucha el clic, no solo tu guitarra. Si dejas de oírlo, tocas muy fuerte.',
        'Rasguear desde el codo: el golpe se vuelve lento. Mueve la muñeca.',
        'Dejar la mano abajo después del golpe: súbela por fuera de las cuerdas y queda lista para el siguiente.'
      ],
      video: { titulo: 'El pulso y el metrónomo', minutos: 4, puntos: [
        'Qué es pulso, compás y negra.',
        'Cómo usar el metrónomo.',
        'El rasgueo hacia abajo con la muñeca.',
        'Contar en voz alta y marcar con el pie.'
      ], url: 'https://youtu.be/pwtUmJXPNR8' }
    },
    {
      id: '1.22',
      bloque: 'ritmo',
      titulo: 'Cambia a tiempo: un golpe por compás',
      objetivo: 'Cambias entre Sol, Do y Re a tiempo, con un golpe al inicio de cada compás.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'El problema del cambio' },
        { t: 'p', x: 'Saber armar un acorde no basta. En una canción, el acorde nuevo tiene que estar listo justo en el «1» del compás. Si te demoras, la música se detiene. Este ejercicio te da tiempo: un golpe en el 1 y tres pulsos para preparar el cambio.' },
        { t: 'fig', fig: { ritmo: 'D_______', compas: 4 }, pie: 'Un golpe en el tiempo 1. El acorde suena los cuatro tiempos.' },
        { t: 'fig', fig: { acordes: ['G', 'C', 'D'] } },
        { t: 'pasos', x: [
          'Golpea el acorde en el «1».',
          'En «2, 3», déjalo sonar y piensa en el acorde que viene.',
          'En el «4», levanta los dedos y llévalos al acorde nuevo.',
          'En el «1» siguiente, golpea el acorde nuevo. Aunque falte un dedo, golpea a tiempo: el pulso manda.'
        ] },
        { t: 'p', x: 'Sol, Do y Re son una **familia**. Sol es la casa. Do suena a paseo tranquilo. Re suena a suspenso: pide volver a Sol. Por eso tantas canciones usan solo estos tres.' },
        { t: 'tip', x: 'Antes de levantar la mano, piensa la forma del acorde que viene. Los dedos llegan más rápido si la cabeza llegó primero.' },
        { t: 'oir', etiqueta: 'El ejercicio a 60 ppm', suena: { progresion: ['G', 'C', 'G', 'D', 'G', 'C', 'D', 'G'], bpm: 60, patron: 'D_______' } }
      ],
      muestra: { texto: 'Mira cuándo se levantan los dedos: en el tiempo 4, no antes. El golpe siguiente cae justo con el clic.' },
      practica: { texto: 'Toca el ejercicio a 50 ppm (pulsos por minuto). Si un cambio no sale, practícalo solo diez veces y vuelve.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca los 8 compases con un golpe abajo en el 1 de cada compás, a 60 ppm.',
        criterio: 'El 75 % de los golpes a tiempo (±0,12 s) y el acorde correcto en 6 de 8 compases.',
        bpm: 60, compas: 4, patron: 'D_______',
        compases: ['G', 'C', 'G', 'D', 'G', 'C', 'D', 'G'],
        tolerancia: 0.12, umbralRitmo: 0.75, umbralAcordes: 0.75, cuentaAtras: 2,
        titulo: 'Cambios en Sol', fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Esperar a tener el acorde perfecto para golpear: el golpe va en el 1, aunque falte un dedo.',
        'Levantar los dedos en el 2: el acorde se corta antes de tiempo. Cambia en el 4.',
        'Mirar la mano en cada cambio: mira el siguiente acorde en la pantalla y deja que los dedos busquen.'
      ],
      video: { titulo: 'Cambios de acorde a tiempo', minutos: 5, puntos: [
        'Por qué el cambio tiene que caer en el 1.',
        'Usar el tiempo 4 para cambiar.',
        'Sol, Do y Re: la familia de Sol.',
        'El ejercicio completo a 60 ppm.'
      ], url: 'https://youtu.be/_0dPENpJFOI' }
    },
    {
      id: '1.23',
      bloque: 'ritmo',
      titulo: 'Negras con cambios de acorde',
      objetivo: 'Rasgueas cuatro negras por compás y cambias entre La menor, Re menor y Mi sin parar.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Ahora sin margen' },
        { t: 'p', x: 'En el ejercicio anterior tenías tres tiempos para cambiar. Ahora rasgueas los cuatro tiempos. El cambio ocurre entre el golpe 4 y el siguiente 1: tienes un solo pulso.' },
        { t: 'fig', fig: { ritmo: 'D_D_D_D_', compas: 4 }, pie: 'Cuatro negras abajo en cada compás' },
        { t: 'fig', fig: { acordes: ['Am', 'Dm', 'E'] } },
        { t: 'pasos', x: [
          'Toca los golpes 1, 2 y 3 con el acorde puesto.',
          'Toca el golpe 4 y, apenas suena, suelta los dedos.',
          'En el aire, entre el 4 y el 1, los dedos viajan al acorde nuevo.',
          'El 1 cae con el acorde nuevo.',
          'Si no llegas, rasguea igual en el 1: el pulso no se detiene.'
        ] },
        { t: 'p', x: 'La menor, Re menor y Mi forman otra familia, en tono menor. La menor es la casa y Mi pide volver a ella. Escucha cómo Mi crea tensión y La menor la resuelve.' },
        { t: 'tip', x: 'De Am a E, la forma es la misma, una cuerda más arriba: dedo 1 a la 3.ª, dedos 2 y 3 a la 5.ª y a la 4.ª. Muévela como un bloque.' },
        { t: 'oir', etiqueta: 'El ejercicio a 60 ppm', suena: { progresion: ['Am', 'Dm', 'Am', 'E', 'Am', 'Dm', 'E', 'Am'], bpm: 60, patron: 'D_D_D_D_' } }
      ],
      muestra: { texto: 'Mira el golpe 4: los dedos se sueltan apenas suena y llegan al acorde nuevo para el 1.' },
      practica: { texto: 'Toca el ejercicio a 50 ppm (pulsos por minuto). Practica aparte el cambio Am → E, que es el más largo.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Rasguea los 8 compases con cuatro golpes abajo por compás, a 60 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 6 de 8 compases.',
        bpm: 60, compas: 4, patron: 'D_D_D_D_',
        compases: ['Am', 'Dm', 'Am', 'E', 'Am', 'Dm', 'E', 'Am'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 2,
        titulo: 'Cambios en La menor', fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Parar para cambiar: el compás se alarga y pierdes el pulso. Golpea en el 1 aunque el acorde no esté completo.',
        'Soltar los dedos antes del golpe 4: ese golpe suena vacío. Suéltalos justo después.',
        'Tocar la 6.ª cuerda en Am o en Dm: Am empieza en la 5.ª y Dm en la 4.ª.'
      ],
      video: { titulo: 'Rasguea y cambia sin parar', minutos: 5, puntos: [
        'El cambio entre el golpe 4 y el 1.',
        'La familia de La menor: Am, Dm y E.',
        'Am → E como un bloque de dedos.',
        'Qué hacer cuando no llegas al acorde.'
      ], url: 'https://youtu.be/1ALpcmlNny0' }
    },
    {
      id: '1.24',
      bloque: 'ritmo',
      titulo: 'Corcheas hacia abajo',
      objetivo: 'Rasgueas ocho golpes abajo por compás, parejos y a tiempo.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Qué es una corchea' },
        { t: 'p', x: 'Si partes cada pulso en dos, tienes **corcheas**: ocho golpes por compás. Se cuentan «1 y 2 y 3 y 4 y». El número cae con el clic; la «y», justo en la mitad. Ya lo hiciste con los dedos en la lección 1.05; ahora va con rasgueo.' },
        { t: 'fig', fig: { ritmo: 'DDDDDDDD', compas: 4 }, pie: 'Ocho corcheas hacia abajo' },
        { t: 'tabla', cab: ['Figura', 'Golpes por compás', 'Se cuenta'], filas: [
          ['Negra', '4', '1, 2, 3, 4'],
          ['Corchea', '8', '1 y 2 y 3 y 4 y']
        ] },
        { t: 'pasos', x: [
          'Arma La mayor (A).',
          'Cuenta en voz alta «1 y 2 y 3 y 4 y» con el clic.',
          'Golpea hacia abajo en cada número y en cada «y».',
          'La mano sube rápido por fuera de las cuerdas después de cada golpe. Mantén la muñeca suelta.',
          'Si te cansas, golpea más suave y con menos recorrido: no hace falta pasar por todas las cuerdas cada vez.'
        ] },
        { t: 'tip', x: 'Con los golpes solo hacia abajo, la mano trabaja el doble. En el nivel 2 aprenderás a usar la subida para la «y». Por ahora, todo abajo y parejo.' },
        { t: 'oir', etiqueta: 'A en corcheas a 60 ppm', suena: { ritmo: 'DDDDDDDD', acorde: 'A', bpm: 60, compases: 2 } },
        { t: 'oir', etiqueta: 'Compara: A en negras', suena: { ritmo: 'D_D_D_D_', acorde: 'A', bpm: 60, compases: 2 } }
      ],
      muestra: { texto: 'Mira el recorrido corto de la mano y escucha que todos los golpes suenan igual de fuertes.', acordes: ['A'], bpm: 60 },
      practica: { texto: 'Rasguea A en corcheas a 50 ppm (pulsos por minuto). Cuenta en voz alta.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'pulso',
        consigna: 'Rasguea La mayor (A) con ocho golpes abajo por compás, a 60 ppm, durante 4 compases.',
        criterio: 'El 80 % de los 32 golpes a tiempo (±0,1 s).',
        bpm: 60, compas: 4, patron: 'DDDDDDDD', compases: 4, tolerancia: 0.1, umbral: 0.8
      },
      errores: [
        'Apurar la «y»: el golpe queda pegado al siguiente número. Debe caer justo en la mitad.',
        'Hacer golpes largos y fuertes: la mano no alcanza a volver. Recorrido corto y suave.',
        'Tensar el brazo: a los pocos compases te atrasas. Suelta el hombro y mueve la muñeca.'
      ],
      video: { titulo: 'Corcheas: ocho golpes por compás', minutos: 4, puntos: [
        'Negras y corcheas: cómo se cuentan.',
        'El golpe corto para no cansarte.',
        'Corcheas con el metrónomo a 50 y a 60 ppm.'
      ], url: 'https://youtu.be/zRaj0zg4zEI' }
    },
    // ───────────────────────── Oído ─────────────────────────
    {
      id: '1.25',
      bloque: 'oido',
      titulo: '¿Sube o baja? Agudo y grave',
      objetivo: 'Distingues de oído si un sonido es más agudo o más grave y si una melodía sube o baja.',
      minutos: 10,
      ensena: [
        { t: 'h', x: 'Agudo y grave' },
        { t: 'p', x: 'Un sonido **agudo** es delgado, como el canto de un pájaro. Uno **grave** es grueso, como un tambor grande. En la guitarra, las cuerdas gruesas suenan grave y las delgadas, agudo. En una misma cuerda, cuanto más cerca del cuerpo pisas, más agudo suena.' },
        { t: 'oir', etiqueta: 'La 6.ª y la 1.ª: grave y agudo', suena: { intervalo: ['6-0', '1-0'] } },
        { t: 'p', x: 'Una melodía **sube** cuando cada nota es más aguda que la anterior y **baja** cuando es más grave. Oír esto es la base para sacar canciones de oído.' },
        { t: 'oir', etiqueta: 'Sube', suena: { notas: '3-0 3-2 2-0 2-1 2-3', bpm: 70 } },
        { t: 'oir', etiqueta: 'Baja', suena: { notas: '2-3 2-1 2-0 3-2 3-0', bpm: 70 } },
        { t: 'pasos', x: [
          'Escucha el ejemplo completo, sin pensar.',
          'Tararea la primera y la última nota.',
          'Pregúntate: ¿mi voz subió o bajó?',
          'Si dudas, tócalo en tu guitarra y compara.'
        ] },
        { t: 'tip', x: 'Dos notas pueden ser iguales en cuerdas distintas: el traste 5 de la 6.ª suena igual que la 5.ª al aire. Así afinaste de oído en la lección 1.07.' }
      ],
      muestra: { texto: 'Escucha los ejemplos y mira cómo la mano se mueve hacia las cuerdas delgadas cuando la melodía sube.' },
      practica: { texto: 'Escucha cada ejemplo las veces que quieras antes de responder. Cuando te pida tocar, busca la nota en la cuerda que se indica. Puedes repetir la práctica cuantas veces quieras.', ajustes: {
        items: [
          { suena: { intervalo: ['4-0', '1-0'] }, p: 'Escucha dos notas. Comparada con la primera, ¿cómo es la segunda?', op: ['Más aguda', 'Más grave', 'Igual'], ok: 0, por: 'Primero suena Re, la 4.ª cuerda al aire, y luego Mi, la 1.ª, la más delgada: la segunda es más aguda.' },
          { suena: { intervalo: ['1-0', '5-0'] }, p: 'Escucha dos notas. Comparada con la primera, ¿cómo es la segunda?', op: ['Más aguda', 'Más grave', 'Igual'], ok: 1, por: 'De la 1.ª cuerda, la más delgada, pasas a la 5.ª, una de las gruesas: la segunda es más grave.' },
          { suena: { notas: '4-0 4-2 3-0 3-2 2-0', bpm: 70 }, p: 'Escucha la melodía. ¿Qué hace?', op: ['Sube', 'Baja', 'Sube y baja'], ok: 0, por: 'Re, Mi, Sol, La, Si: cada nota es más aguda que la anterior.' },
          { suena: { intervalo: ['5-5', '4-0'] }, p: 'Escucha dos notas. Comparada con la primera, ¿cómo es la segunda?', op: ['Más aguda', 'Más grave', 'Igual'], ok: 2, por: 'El traste 5 de la 5.ª es Re, la misma nota de la 4.ª al aire.' },
          { suena: { notas: '1-1 1-0 2-3 2-1 2-0', bpm: 70 }, p: 'Escucha la melodía. ¿Qué hace?', op: ['Sube', 'Baja', 'Sube y baja'], ok: 1, por: 'Fa, Mi, Re, Do, Si: cada nota es más grave que la anterior.' },
          { suena: { intervalo: ['2-0', '2-3'] }, p: 'Empieza en Si (2.ª cuerda al aire). Encuentra la segunda nota en la misma cuerda y tócala.', toca: { nota: '2-3' }, por: 'Sube de Si a Re: 2.ª cuerda, traste 3. Al pisar más cerca del cuerpo, la cuerda suena más aguda.' },
          { suena: { notas: '3-0 3-2 2-0 3-2 3-0', bpm: 70 }, p: 'Escucha la melodía. ¿Qué hace?', op: ['Sube', 'Baja', 'Sube y baja'], ok: 2, por: 'Sol, La, Si y de vuelta: La, Sol. Sube y luego baja.' },
          { suena: { intervalo: ['1-3', '1-1'] }, p: 'Empieza en Sol (1.ª cuerda, traste 3). Encuentra la segunda nota en la misma cuerda y tócala.', toca: { nota: '1-1' }, por: 'Baja de Sol a Fa: 1.ª cuerda, traste 1.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada ejemplo y responde: eligiendo o, cuando te lo pida, tocando la nota en tu guitarra.',
        criterio: 'Aprueba con 6 de 8 respuestas correctas.',
        minimo: 6,
        items: [
          { suena: { intervalo: ['5-0', '2-0'] }, p: 'Suenan dos notas. ¿Cómo es la segunda?', op: ['Más aguda', 'Más grave', 'Igual'], ok: 0, por: 'Primero suena La, la 5.ª cuerda al aire, y luego Si, la 2.ª, mucho más delgada: la segunda es más aguda.' },
          { suena: { intervalo: ['2-3', '2-0'] }, p: 'Empieza en Re (2.ª cuerda, traste 3). La segunda nota está en la misma cuerda: encuéntrala y tócala.', toca: { nota: '2-0' }, por: 'Baja de Re a Si: es la 2.ª cuerda al aire.' },
          { suena: { intervalo: ['3-4', '2-0'] }, p: 'Suenan dos notas. ¿Cómo es la segunda?', op: ['Más aguda', 'Más grave', 'Igual'], ok: 2, por: 'El traste 4 de la 3.ª es Si, la misma nota de la 2.ª al aire: es la excepción de la afinación de oído.' },
          { suena: { notas: '4-0 3-0 3-2 2-3 1-1', bpm: 70 }, p: '¿Qué hace esta melodía?', op: ['Sube', 'Baja', 'Sube y baja'], ok: 0, por: 'Re, Sol, La, Re, Fa: cada nota es más aguda que la anterior.' },
          { suena: { notas: '1-3 1-1 1-0 2-3 2-1', bpm: 70 }, p: '¿Qué hace esta melodía?', op: ['Sube', 'Baja', 'Sube y baja'], ok: 1, por: 'Sol, Fa, Mi, Re, Do: cada nota es más grave.' },
          { suena: { notas: '2-1 2-3 1-0 2-3 2-1', bpm: 70 }, p: '¿Qué hace esta melodía?', op: ['Sube', 'Baja', 'Sube y baja'], ok: 2, por: 'Do, Re, Mi y de vuelta: Re, Do. Sube y luego baja.' },
          { suena: { intervalo: ['3-0', '3-2'] }, p: 'Empieza en Sol (3.ª cuerda al aire). La segunda nota está en la misma cuerda: encuéntrala y tócala.', toca: { nota: '3-2' }, por: 'Sube de Sol a La: 3.ª cuerda, traste 2.' },
          { suena: { intervalo: ['1-0', '1-3'] }, p: 'Empieza en Mi (1.ª cuerda al aire). La segunda nota está en la misma cuerda: encuéntrala y tócala.', toca: { nota: '1-3' }, por: 'Sube de Mi a Sol: 1.ª cuerda, traste 3. En el camino queda Fa, en el traste 1.' }
        ]
      },
      errores: [
        'Confundir fuerte con agudo: un sonido puede ser fuerte y grave. Agudo es delgado, no ruidoso.',
        'Pensar que la cuerda de arriba suena más aguda: la 6.ª queda arriba y es la más grave.',
        'Responder sin tararear: tu voz es el mejor medidor. Canta la primera y la última nota.'
      ],
      video: { titulo: 'Entrena tu oído: agudo y grave', minutos: 4, puntos: [
        'Qué es agudo y qué es grave en la guitarra.',
        'Melodías que suben, bajan o hacen las dos cosas.',
        'Tararear para comparar.',
        'Notas iguales en cuerdas distintas.'
      ], url: 'https://youtu.be/ZOXz7e0XmDA' }
    },
    {
      id: '1.26',
      bloque: 'oido',
      titulo: '¿Mayor o menor?',
      objetivo: 'Reconoces de oído si un acorde es mayor o menor.',
      minutos: 10,
      ensena: [
        { t: 'h', x: 'Dos colores' },
        { t: 'p', x: 'Ya tocaste parejas que solo cambian una nota: Em y E, D y Dm. El acorde **mayor** suena claro y abierto. El **menor**, oscuro y serio. No es una regla de emociones: es un color que el oído aprende a reconocer.' },
        { t: 'oir', etiqueta: 'Mayor y luego menor: E → Em', suena: { progresion: ['E', 'Em'], bpm: 60, patron: 'D_______' } },
        { t: 'oir', etiqueta: 'Menor y luego mayor: Am → A', suena: { progresion: ['Am', 'A'], bpm: 60, patron: 'D_______' } },
        { t: 'p', x: 'La nota que cambia se llama **tercera**. En E es Sol sostenido (3.ª cuerda, traste 1); en Em es Sol (3.ª al aire). Ese medio tono cambia todo el color.' },
        { t: 'fig', fig: { acordes: ['E', 'Em'] }, pie: 'La única diferencia: el dedo 1 en la 3.ª cuerda' },
        { t: 'pasos', x: [
          'Escucha el acorde completo.',
          'Tararea la nota que más se destaca.',
          'Pregúntate: ¿suena a día soleado o a día nublado?',
          'Si dudas, toca E y luego Em en tu guitarra y compara.'
        ] },
        { t: 'tip', x: 'Empieza comparando parejas: el mismo acorde mayor y menor, uno tras otro. Cuando lo oigas fácil, prueba con acordes sueltos.' }
      ],
      muestra: { texto: 'Escucha cada pareja mayor–menor y mira qué dedo cambia en la guitarra.', acordes: ['E', 'Em', 'A', 'Am', 'D', 'Dm'] },
      practica: { texto: 'Escucha los ejemplos las veces que quieras. Toca tú las parejas para comparar.', ajustes: {
        items: [
          { suena: { progresion: ['G', 'Gm'], bpm: 60, patron: 'D_______' }, p: 'Suenan dos acordes seguidos. ¿Qué cambio oyes?', op: ['De mayor a menor', 'De menor a mayor', 'Los dos son iguales'], ok: 0, por: 'Sol mayor y luego Sol menor: el color pasa de claro a oscuro.' },
          { suena: { acorde: 'Bm' }, p: 'Escucha el acorde. ¿Es mayor o menor?', op: ['Mayor', 'Menor'], ok: 1, por: 'Es Si menor (Bm): suena oscuro y serio.' },
          { suena: { acorde: 'A' }, p: 'Escucha el acorde. ¿La mayor o La menor? Rasguéalo en tu guitarra.', toca: { acorde: 'A', entre: ['A', 'Am'] }, por: 'Es La mayor (A): suena claro y abierto.' },
          { suena: { acorde: 'C' }, p: 'Escucha el acorde. ¿Es mayor o menor?', op: ['Mayor', 'Menor'], ok: 0, por: 'Es Do mayor (C): suena claro y luminoso.' },
          { suena: { acorde: 'F#m' }, p: 'Escucha el acorde. ¿Es mayor o menor?', op: ['Mayor', 'Menor'], ok: 1, por: 'Es Fa sostenido menor (F#m): suena oscuro.' },
          { suena: { acorde: 'C#m' }, p: 'Escucha el acorde. ¿Es mayor o menor?', op: ['Mayor', 'Menor'], ok: 1, por: 'Es Do sostenido menor (C#m): suena oscuro, como Si menor.' },
          { suena: { acorde: 'F' }, p: 'Escucha el acorde. ¿Es mayor o menor?', op: ['Mayor', 'Menor'], ok: 0, por: 'Es Fa mayor (F): suena claro.' },
          { suena: { progresion: ['Cm', 'C'], bpm: 60, patron: 'D_______' }, p: 'Suenan dos acordes seguidos. ¿Qué cambio oyes?', op: ['De mayor a menor', 'De menor a mayor', 'Los dos son iguales'], ok: 1, por: 'Do menor y luego Do mayor: el color pasa de oscuro a claro.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada acorde y di si es mayor o menor: eligiendo o rasgueando en tu guitarra el que oíste.',
        criterio: 'Aprueba con 6 de 8 respuestas correctas.',
        minimo: 6,
        items: [
          { suena: { acorde: 'E' }, p: '¿Mi mayor o Mi menor? Rasguea en tu guitarra el que oíste.', toca: { acorde: 'E', entre: ['E', 'Em'] }, por: 'Es Mi mayor (E): suena claro y abierto.' },
          { suena: { acorde: 'Am' }, p: '¿La mayor o La menor? Rasguea en tu guitarra el que oíste.', toca: { acorde: 'Am', entre: ['A', 'Am'] }, por: 'Es La menor (Am): suena oscuro.' },
          { suena: { acorde: 'D' }, p: '¿Este acorde es mayor o menor?', op: ['Mayor', 'Menor'], ok: 0, por: 'Es Re mayor (D): suena claro.' },
          { suena: { acorde: 'Em' }, p: '¿Este acorde es mayor o menor?', op: ['Mayor', 'Menor'], ok: 1, por: 'Es Mi menor (Em): suena oscuro.' },
          { suena: { acorde: 'Dm' }, p: '¿Re mayor o Re menor? Rasguea en tu guitarra el que oíste.', toca: { acorde: 'Dm', entre: ['D', 'Dm'] }, por: 'Es Re menor (Dm): suena oscuro, como Em.' },
          { suena: { acorde: 'G' }, p: '¿Este acorde es mayor o menor?', op: ['Mayor', 'Menor'], ok: 0, por: 'Es Sol mayor (G): suena claro y muy brillante.' },
          { suena: { progresion: ['A', 'Am'], bpm: 60, patron: 'D_______' }, p: 'Suenan dos acordes. ¿Qué pasó?', op: ['De mayor a menor', 'De menor a mayor', 'Los dos son iguales'], ok: 0, por: 'La mayor y luego La menor: el color se oscurece.' },
          { suena: { progresion: ['Dm', 'D'], bpm: 60, patron: 'D_______' }, p: 'Suenan dos acordes. ¿Qué pasó?', op: ['De mayor a menor', 'De menor a mayor', 'Los dos son iguales'], ok: 1, por: 'Re menor y luego Re mayor: el color se aclara.' }
        ]
      },
      errores: [
        'Juzgar por el volumen o por lo agudo: un acorde agudo no es mayor por eso. Escucha el color.',
        'Responder rápido: escucha el acorde completo y tararéalo antes de elegir.',
        'Practicar solo con acordes sueltos: compara primero parejas del mismo acorde.'
      ],
      video: { titulo: 'Mayor o menor: entrena tu oído', minutos: 5, puntos: [
        'Parejas mayor–menor en la guitarra.',
        'La tercera: la nota que cambia el color.',
        'Un juego de 8 acordes para practicar.'
      ], url: 'https://youtu.be/mCKcSU8M__g' }
    },
    {
      id: '1.27',
      bloque: 'oido',
      titulo: '¿A qué acorde cambia?',
      objetivo: 'Reconoces de oído a qué acorde cambia una progresión.',
      minutos: 15,
      ensena: [
        { t: 'h', x: 'Oír un cambio' },
        { t: 'p', x: 'Para tocar una canción de oído tienes que saber cuándo y a dónde cambia el acorde. Hay tres pistas que te ayudan.' },
        { t: 'lista', x: [
          '**El bajo**, la nota más grave. Si el acorde pasa a otro, el bajo se mueve. Si solo pasa de mayor a menor, el bajo se queda.',
          '**El color**: si el segundo acorde suena más oscuro, es menor.',
          '**La tensión**: desde Sol, Re suena a suspenso y Do a paseo tranquilo. Desde La, Mi pide volver y el bajo baja.'
        ] },
        { t: 'oir', etiqueta: 'Sol → Do: suena tranquilo', suena: { progresion: ['G', 'C'], bpm: 60, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'Sol → Re: queda en suspenso', suena: { progresion: ['G', 'D'], bpm: 60, patron: 'D_D_D_D_' } },
        { t: 'oir', etiqueta: 'La → La menor: el bajo no se mueve, cambia el color', suena: { progresion: ['A', 'Am'], bpm: 60, patron: 'D_D_D_D_' } },
        { t: 'pasos', x: [
          'Escucha el primer acorde: es el punto de partida.',
          'Atiende al bajo en el cambio: ¿se movió o se quedó?',
          'Si se quedó, decide si pasó a mayor o a menor.',
          'Si se movió, decide si suena tranquilo o en suspenso.'
        ] },
        { t: 'tip', x: 'Toca tú los cambios antes de responder: G a C, G a D, A a E. Tu mano le enseña a tu oído.' }
      ],
      muestra: { texto: 'Escucha cada cambio dos veces: primero atento al bajo y luego al color.' },
      practica: { texto: 'Escucha los ejemplos las veces que quieras y tócalos en tu guitarra para comparar.', ajustes: {
        items: [
          { suena: { progresion: ['G', 'Em'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de Sol. ¿A qué acorde llega?', op: ['Do', 'Mi menor', 'Re'], ok: 1, por: 'El bajo baja y el color se oscurece: el segundo acorde es menor. Es Mi menor.' },
          { suena: { progresion: ['D', 'Dm'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de Re. ¿A qué acorde llega?', op: ['Sol', 'Mi menor', 'Re menor'], ok: 2, por: 'El bajo se queda en Re y el color se oscurece: Re menor.' },
          { suena: { progresion: ['Am', 'Dm'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de La menor. ¿A qué acorde llega? Rasguéalo en tu guitarra.', toca: { acorde: 'Dm', entre: ['Dm', 'A', 'C', 'Am'] }, por: 'El bajo se mueve y el color sigue oscuro: Re menor.' },
          { suena: { progresion: ['E', 'A'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de Mi. ¿A qué acorde llega?', op: ['Mi menor', 'La menor', 'La'], ok: 2, por: 'El bajo sube de Mi a La y el color sigue claro: La. Es la vuelta que pide Mi cuando sale de La.' },
          { suena: { progresion: ['Am', 'A'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de La menor. ¿A qué acorde llega?', op: ['Re menor', 'La mayor', 'Do'], ok: 1, por: 'El bajo no se mueve y el color se aclara: La mayor.' },
          { suena: { progresion: ['D', 'G'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de Re. ¿A qué acorde llega? Rasguéalo en tu guitarra.', toca: { acorde: 'G', entre: ['G', 'Em', 'Dm', 'D'] }, por: 'El bajo se mueve y el color sigue claro: Sol. Suena a regreso, al revés del suspenso de Sol → Re.' },
          { suena: { progresion: ['C', 'Am'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Parte de Do. ¿A qué acorde llega?', op: ['Sol', 'Fa', 'La menor'], ok: 2, por: 'El bajo baja de Do a La y el color se oscurece: La menor.' }
        ]
      } },
      reto: {
        comprobador: 'oido',
        consigna: 'Escucha cada cambio y di a qué acorde llega: eligiendo o rasgueándolo en tu guitarra.',
        criterio: 'Aprueba con 5 de 7 respuestas correctas.',
        minimo: 5,
        items: [
          { suena: { progresion: ['Em', 'Am'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en Mi menor. ¿A qué acorde cambia? Rasguéalo en tu guitarra.', toca: { acorde: 'Am', entre: ['Am', 'E', 'G', 'Em'] }, por: 'El bajo se mueve y el color sigue oscuro: La menor.' },
          { suena: { progresion: ['Em', 'E'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en Mi menor. ¿A qué acorde cambia?', op: ['La menor', 'Mi mayor', 'Sol'], ok: 1, por: 'El bajo se queda y el color se aclara: Mi mayor.' },
          { suena: { progresion: ['A', 'D'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en La. ¿A qué acorde cambia?', op: ['Re', 'Mi', 'La menor'], ok: 0, por: 'El bajo sube y el acorde suena tranquilo, más agudo: Re.' },
          { suena: { progresion: ['Dm', 'A'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en Re menor. ¿A qué acorde cambia? Rasguéalo en tu guitarra.', toca: { acorde: 'A', entre: ['Am', 'A', 'E', 'Dm'] }, por: 'El bajo baja de Re a La, el color se aclara y queda en suspenso, pidiendo volver a Re menor: La.' },
          { suena: { progresion: ['A', 'Em'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en La. ¿A qué acorde cambia?', op: ['Mi mayor', 'La menor', 'Mi menor'], ok: 2, por: 'El bajo baja de La a Mi y el color se oscurece: Mi menor. Con La menor, el bajo se habría quedado en La.' },
          { suena: { progresion: ['G', 'E'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en Sol. ¿A qué acorde cambia?', op: ['Mi menor', 'Mi mayor', 'Do'], ok: 1, por: 'El bajo baja un poco, de Sol a Mi, y el color sigue claro: Mi mayor. Con Mi menor se oscurecería.' },
          { suena: { progresion: ['E', 'C'], bpm: 60, patron: 'D_D_D_D_' }, p: 'Empieza en Mi. ¿A qué acorde cambia? Rasguéalo en tu guitarra.', toca: { acorde: 'C', entre: ['G', 'C', 'Am', 'E'] }, por: 'El bajo sube de Mi a Do y el color sigue claro: Do.' }
        ]
      },
      errores: [
        'Escuchar solo lo agudo: el bajo es la pista más clara. Escucha la nota más grave.',
        'Decidir antes de que suene el segundo acorde: espera el cambio completo.',
        'No comparar en la guitarra: toca las opciones y escucha cuál se parece.'
      ],
      video: { titulo: '¿A qué acorde cambia? Tres pistas', minutos: 6, puntos: [
        'La pista del bajo.',
        'La pista del color: mayor o menor.',
        'La pista de la tensión: suspenso o reposo.',
        'Siete cambios para practicar.'
      ], url: 'https://youtu.be/JmcxJ1OAzuw' }
    },
    // ───────────────────────── Primeras canciones ─────────────────────────
    {
      id: '1.28',
      bloque: 'canciones',
      titulo: '«Oda a la alegría» a tiempo',
      objetivo: 'Tocas la «Oda a la alegría» a tiempo con el metrónomo, en las cuerdas 1.ª y 2.ª.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Una melodía a tiempo' },
        { t: 'p', x: 'Hasta ahora tocabas las melodías a tu ritmo. Ahora cada nota cae en su pulso, con el metrónomo. La «Oda a la alegría» es el tema de la Novena Sinfonía de Beethoven, de 1824. Es de dominio público y usa cinco notas: Do, Re, Mi, Fa y Sol.' },
        { t: 'fig', fig: { diapason: ['2-1', '2-3', '1-0', '1-1', '1-3'], etiquetas: true }, pie: 'Do y Re en la 2.ª cuerda; Mi, Fa y Sol en la 1.ª' },
        { t: 'fig', fig: { tab: '1-0/1 1-0/1 1-1/1 1-3/1 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-1/1 2-3/1 1-0/1 1-0/1.5 2-3/0.5 2-3/2' }, pie: 'La primera frase' },
        { t: 'p', x: 'Casi todas las notas duran un pulso. Al final de cada frase hay un ritmo distinto: una nota de pulso y medio, una de medio pulso y una de dos pulsos. Cuenta «1, 2 y, 3, 4»: la primera nota suena en el 1 y dura hasta la «y» del 2; la corta cae en esa «y»; la larga ocupa el 3 y el 4.' },
        { t: 'tabla', cab: ['Frase', 'Notas', 'Tab'], filas: [
          ['1', 'Mi Mi Fa Sol · Sol Fa Mi Re · Do Do Re Mi · Mi Re Re', '1-0 1-0 1-1 1-3 · 1-3 1-1 1-0 2-3 · 2-1 2-1 2-3 1-0 · 1-0 2-3 2-3'],
          ['2', 'Igual, pero termina Re Do Do', '… · 2-1 2-1 2-3 1-0 · 2-3 2-1 2-1']
        ] },
        { t: 'pasos', x: [
          'Toca la melodía a tu ritmo hasta saberla sin mirar.',
          'Pon el metrónomo a 50 ppm (pulsos por minuto) y toca una nota por clic.',
          'Practica solo el final de cada frase, contando en voz alta.',
          'Sube a 60 ppm y toca las dos frases seguidas.'
        ] },
        { t: 'tip', x: 'El paso entre Mi (1.ª al aire) y Re (2.ª, traste 3) se repite mucho. Practícalo solo hasta que salga sin mirar.' },
        { t: 'oir', etiqueta: 'La melodía completa a 60 ppm', suena: { notas: '1-0/1 1-0/1 1-1/1 1-3/1 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-1/1 2-3/1 1-0/1 1-0/1.5 2-3/0.5 2-3/2 1-0/1 1-0/1 1-1/1 1-3/1 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-1/1 2-3/1 1-0/1 2-3/1.5 2-1/0.5 2-1/2', bpm: 60 } }
      ],
      muestra: { texto: 'Escucha la melodía con el clic y fíjate en el final de cada frase: nota larga, nota corta, nota larga.' },
      practica: { texto: 'Toca la melodía con el metrónomo a 50 ppm.', ajustes: { bpm: 50, umbral: 0.7 } },
      reto: {
        comprobador: 'melodia',
        consigna: 'Toca la «Oda a la alegría» completa a 60 ppm, con el metrónomo.',
        criterio: '24 de 30 notas correctas, en orden y a tiempo (±0,15 s): 80 %.',
        notas: '1-0/1 1-0/1 1-1/1 1-3/1 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-1/1 2-3/1 1-0/1 1-0/1.5 2-3/0.5 2-3/2 1-0/1 1-0/1 1-1/1 1-3/1 1-3/1 1-1/1 1-0/1 2-3/1 2-1/1 2-1/1 2-3/1 1-0/1 2-3/1.5 2-1/0.5 2-1/2',
        bpm: 60, tolerancia: 0.15, umbral: 0.8, repeticiones: 1,
        titulo: 'Oda a la alegría', fuente: 'Beethoven (1824)'
      },
      errores: [
        'Tocar el final de la frase con notas iguales: la primera dura pulso y medio, y la segunda, medio. Cuenta «2 y».',
        'Acelerar en las partes fáciles: escucha el clic en cada nota.',
        'Confundir Re y Do en la 2.ª cuerda: Re es el traste 3; Do, el traste 1.'
      ],
      video: { titulo: 'Oda a la alegría en guitarra, a tiempo', minutos: 5, puntos: [
        'Las cinco notas en las cuerdas 1.ª y 2.ª.',
        'La primera frase, despacio.',
        'El ritmo del final de cada frase.',
        'La melodía completa con metrónomo a 60 ppm.'
      ], url: 'https://youtu.be/CblQzdkGtiI' }
    },
    {
      id: '1.29',
      bloque: 'canciones',
      titulo: 'Tu primera canción con dos acordes',
      objetivo: 'Acompañas «Drunken Sailor», una saloma tradicional, con Re menor y Do.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'Una canción de marineros' },
        { t: 'p', x: '«Drunken Sailor» es una saloma: una canción de trabajo que cantaban los marineros para jalar las cuerdas del barco al mismo tiempo. Es tradicional, del siglo XIX, y de dominio público. Se acompaña con dos acordes: Re menor y Do.' },
        { t: 'fig', fig: { acordes: ['Dm', 'C'] } },
        { t: 'p', x: 'Tiene dos partes, estrofa y coro, y las dos usan los mismos acordes. Cada acorde dura un compás de cuatro golpes abajo.' },
        { t: 'tabla', cab: ['Compás', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [
          ['Estrofa', 'Dm', 'Dm', 'C', 'C', 'Dm', 'Dm', 'C', 'Dm'],
          ['Coro', 'Dm', 'Dm', 'C', 'C', 'Dm', 'Dm', 'C', 'Dm']
        ] },
        { t: 'pasos', x: [
          'Practica el cambio Dm → C sin ritmo, diez veces.',
          'Fíjate: cada dedo se queda en su mismo traste y solo cambia de cuerda. El dedo 3 es el que más viaja, de la 2.ª a la 5.ª.',
          'Toca la tabla con negras a 54 ppm (pulsos por minuto).',
          'Cuando salga, sube a 64 ppm con el metrónomo.'
        ] },
        { t: 'tip', x: 'Atención al bajo: Dm empieza en la 4.ª cuerda y C en la 5.ª. Ajusta dónde arranca la púa.' },
        { t: 'oir', etiqueta: 'La canción completa a 64 ppm', suena: { progresion: ['Dm', 'Dm', 'C', 'C', 'Dm', 'Dm', 'C', 'Dm', 'Dm', 'Dm', 'C', 'C', 'Dm', 'Dm', 'C', 'Dm'], bpm: 64, patron: 'D_D_D_D_' } }
      ],
      muestra: { texto: 'Mira cómo cada dedo cambia de cuerda sin moverse de su traste. El pulso nunca se detiene.' },
      practica: { texto: 'Toca la canción con el metrónomo a 54 ppm.', ajustes: { bpm: 54 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña la canción completa, estrofa y coro, con cuatro golpes abajo por compás a 64 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        bpm: 64, compas: 4, patron: 'D_D_D_D_',
        compases: ['Dm', 'Dm', 'C', 'C', 'Dm', 'Dm', 'C', 'Dm', 'Dm', 'Dm', 'C', 'C', 'Dm', 'Dm', 'C', 'Dm'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 2,
        secciones: [{ nombre: 'Estrofa', desde: 0 }, { nombre: 'Coro', desde: 8 }],
        titulo: 'Drunken Sailor', fuente: 'Tradicional (saloma marinera, siglo XIX)'
      },
      errores: [
        'Llegar tarde a C en el compás 3: prepara el cambio en el golpe 4 del compás 2.',
        'Tocar la 5.ª y la 6.ª cuerda en Dm: empieza en la 4.ª.',
        'Cambiar en el compás 7 y olvidar que el 8 vuelve a Dm: mira la tabla, el cambio es rápido.'
      ],
      video: { titulo: 'Tu primera canción: dos acordes y un rasgueo', minutos: 5, puntos: [
        'Qué es una saloma y por qué es libre.',
        'El cambio Dm → C: cada dedo en su traste.',
        'La forma: estrofa y coro con los mismos acordes.',
        'La canción completa con la pista a 64 ppm.'
      ], url: 'https://youtu.be/BJUyEk_T_WY' }
    },
    {
      id: '1.30',
      bloque: 'canciones',
      titulo: 'Tres acordes: «Oh! Susanna»',
      objetivo: 'Acompañas «Oh! Susanna» con tres acordes: Sol, Do y Re.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Tres acordes, una canción' },
        { t: 'p', x: '«Oh! Susanna» la compuso Stephen Foster en 1848 y es de dominio público. Usa la familia de Sol que practicaste en la lección 1.22: Sol es la casa, Do es el paseo y Re pide volver.' },
        { t: 'fig', fig: { acordes: ['G', 'C', 'D'] } },
        { t: 'tabla', cab: ['Parte', 'Compases 1 a 4', 'Compases 5 a 8'], filas: [
          ['Estrofa', 'G · G · G · D', 'G · G · D · G'],
          ['Coro', 'C · C · G · D', 'G · G · D · G']
        ] },
        { t: 'p', x: 'Fíjate en el compás 8 de cada parte: Re vuelve a Sol. Ese regreso cierra la frase, y tu oído ya lo espera. Si te pierdes, busca ese regreso para volver a entrar.' },
        { t: 'pasos', x: [
          'Practica los cambios por separado: G → D, D → G, G → C y C → G.',
          'Toca la estrofa con negras a 56 ppm (pulsos por minuto).',
          'Toca el coro. Empieza en C: prepara ese cambio desde el compás 8 de la estrofa.',
          'Une estrofa y coro a 66 ppm con el metrónomo.'
        ] },
        { t: 'tip', x: 'De G a C, la forma en diagonal de los dedos de arriba (traste 3 y traste 2) baja una cuerda. Piensa en la forma, no en cada dedo.' },
        { t: 'oir', etiqueta: 'La canción completa a 66 ppm', suena: { progresion: ['G', 'G', 'G', 'D', 'G', 'G', 'D', 'G', 'C', 'C', 'G', 'D', 'G', 'G', 'D', 'G'], bpm: 66, patron: 'D_D_D_D_' } }
      ],
      muestra: { texto: 'Escucha la canción y fíjate en el regreso de Re a Sol al final de cada parte.' },
      practica: { texto: 'Toca la canción con el metrónomo a 56 ppm.', ajustes: { bpm: 56 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña «Oh! Susanna» completa, estrofa y coro, con cuatro golpes abajo por compás a 66 ppm.',
        criterio: 'El 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        bpm: 66, compas: 4, patron: 'D_D_D_D_',
        compases: ['G', 'G', 'G', 'D', 'G', 'G', 'D', 'G', 'C', 'C', 'G', 'D', 'G', 'G', 'D', 'G'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 2,
        secciones: [{ nombre: 'Estrofa', desde: 0 }, { nombre: 'Coro', desde: 8 }],
        titulo: 'Oh! Susanna', fuente: 'Stephen Foster (1848)'
      },
      errores: [
        'Llegar tarde al C del coro: prepáralo en el golpe 4 del compás 8 de la estrofa.',
        'Tocar las seis cuerdas en D: empieza en la 4.ª.',
        'Detenerte después de un error: sigue el pulso y entra en el siguiente compás.'
      ],
      video: { titulo: 'Oh! Susanna con tres acordes', minutos: 5, puntos: [
        'La familia de Sol: G, C y D.',
        'Estrofa y coro: la tabla de acordes.',
        'El regreso de Re a Sol.',
        'La canción completa con la pista.'
      ], url: 'https://youtu.be/2mAY3ilWnJg' }
    },
    {
      id: '1.31',
      bloque: 'canciones',
      titulo: 'Corcheas en una canción: «When the Saints»',
      objetivo: 'Acompañas «When the Saints Go Marching In» con La, Re y Mi en corcheas hacia abajo.',
      minutos: 25,
      ensena: [
        { t: 'h', x: 'Corcheas en una canción' },
        { t: 'p', x: '«When the Saints Go Marching In» es un espiritual tradicional afroamericano, famoso en las bandas de Nueva Orleans. Es de dominio público. Aquí la tocas en la familia de La: La, Re y Mi, con ocho golpes abajo por compás.' },
        { t: 'fig', fig: { acordes: ['A', 'D', 'E'] } },
        { t: 'tabla', cab: ['Compases', 'Acordes'], filas: [
          ['1 a 4', 'A · A · A · A'],
          ['5 a 8', 'A · A · E · E'],
          ['9 a 12', 'A · A · D · D'],
          ['13 a 16', 'A · E · A · A']
        ] },
        { t: 'p', x: 'A → D y A → E son los cambios clave. El de A a E es el más largo: la mano pasa de las cuerdas del medio a las gruesas. En los compases 13, 14 y 15 los cambios llegan seguidos: A, E, A.' },
        { t: 'pasos', x: [
          'Practica cada cambio sin ritmo: A → E, E → A, A → D y D → A.',
          'Toca la canción en negras a 60 ppm (pulsos por minuto).',
          'Pasa a corcheas a 50 ppm.',
          'Sube a 60 ppm. Si en el último golpe del compás no llegas, suelta los dedos y rasguea igual: el pulso no se detiene.'
        ] },
        { t: 'tip', x: 'Con ocho golpes por compás no hay tiempo de apuntar a todas las cuerdas. Haz golpes cortos sobre las cuerdas del medio y las delgadas. Más recorrido cansa la mano y te atrasa.' },
        { t: 'oir', etiqueta: 'La canción completa en corcheas a 60 ppm', suena: { progresion: ['A', 'A', 'A', 'A', 'A', 'A', 'E', 'E', 'A', 'A', 'D', 'D', 'A', 'E', 'A', 'A'], bpm: 60, patron: 'DDDDDDDD' } }
      ],
      muestra: { texto: 'Mira el golpe corto de la muñeca y cómo los cambios caen en el 1 de cada compás.' },
      practica: { texto: 'Toca la canción en corcheas con el metrónomo a 50 ppm.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Acompaña la canción completa con ocho golpes abajo por compás a 60 ppm.',
        criterio: 'El 75 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 12 de 16 compases.',
        bpm: 60, compas: 4, patron: 'DDDDDDDD',
        compases: ['A', 'A', 'A', 'A', 'A', 'A', 'E', 'E', 'A', 'A', 'D', 'D', 'A', 'E', 'A', 'A'],
        tolerancia: 0.1, umbralRitmo: 0.75, umbralAcordes: 0.75, cuentaAtras: 2,
        titulo: 'When the Saints Go Marching In', fuente: 'Tradicional (espiritual afroamericano)'
      },
      errores: [
        'Cansarse en los seis primeros compases: golpe corto y suave, con la muñeca suelta.',
        'Perder el cambio A → E → A de los compases 13 a 15: practícalo aparte, solo esos tres compases.',
        'Tocar la 5.ª y la 6.ª cuerda en D: apunta a las cuatro cuerdas delgadas.'
      ],
      video: { titulo: 'When the Saints en corcheas', minutos: 6, puntos: [
        'La familia de La: A, D y E.',
        'De negras a corcheas sin cansarte.',
        'Los cambios rápidos del final.',
        'La canción completa con la pista a 60 ppm.'
      ], url: 'https://youtu.be/t8wTNgURc_0' }
    },
    {
      id: '1.32',
      bloque: 'canciones',
      titulo: 'Reto de insignia: dos acordes en pulso',
      objetivo: 'Alternas Mi menor y La menor durante ocho compases, a tiempo con el metrónomo.',
      minutos: 20,
      ensena: [
        { t: 'h', x: 'El reto de la Cuerda de Bronce' },
        { t: 'p', x: 'Este reto cierra el nivel. Junta lo esencial: dos acordes limpios, cambios a tiempo y un rasgueo parejo con el metrónomo. Si lo apruebas y completas las demás lecciones del nivel, ganas la insignia **Cuerda de Bronce**.' },
        { t: 'fig', fig: { acordes: ['Em', 'Am'] } },
        { t: 'fig', fig: { ritmo: 'D_D_D_D_', compas: 4 }, pie: 'Cuatro golpes abajo en cada compás' },
        { t: 'tabla', cab: ['Compás', '1', '2', '3', '4', '5', '6', '7', '8'], filas: [['Acorde', 'Em', 'Am', 'Em', 'Am', 'Em', 'Am', 'Em', 'Am']] },
        { t: 'pasos', x: [
          'Afina las seis cuerdas.',
          'Revisa Em y Am cuerda por cuerda.',
          'Toca el ejercicio a 50 ppm (pulsos por minuto) hasta que salga dos veces seguidas sin parar.',
          'Sube a 60 ppm. Cuenta en voz alta y marca el pulso con el pie.',
          'Si fallas un cambio, no pares: un golpe a tiempo vale más que un acorde perfecto tarde.'
        ] },
        { t: 'tip', x: 'Prepara el cambio en el golpe 4: los dedos 2 y 3 ya saben el camino. Bajan una cuerda para Am y suben una para Em.' },
        { t: 'oir', etiqueta: 'El reto completo a 60 ppm', suena: { progresion: ['Em', 'Am', 'Em', 'Am', 'Em', 'Am', 'Em', 'Am'], bpm: 60, patron: 'D_D_D_D_' } }
      ],
      muestra: { texto: 'Mira los ocho compases completos: el pie marca el pulso y los dedos 2 y 3 se mueven juntos en cada cambio.' },
      practica: { texto: 'Toca el reto con el metrónomo a 50 ppm, las veces que quieras. Verás qué golpes faltaron, si llegas antes o tarde y en qué compases sonó otro acorde.', ajustes: { bpm: 50 } },
      reto: {
        comprobador: 'cancion',
        consigna: 'Toca Em y Am, un compás cada uno, con cuatro golpes abajo por compás a 60 ppm durante 8 compases.',
        criterio: 'Ocho compases a 60 ppm, cuatro golpes abajo por compás: 80 % de los golpes a tiempo (±0,1 s) y el acorde correcto en 6 de 8 compases.',
        bpm: 60, compas: 4, patron: 'D_D_D_D_',
        compases: ['Em', 'Am', 'Em', 'Am', 'Em', 'Am', 'Em', 'Am'],
        tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75,
        titulo: 'Dos acordes en pulso', fuente: 'Original Guitar Challenge'
      },
      errores: [
        'Parar en un cambio fallido: el pulso sigue. Golpea a tiempo y corrige en el compás siguiente.',
        'Acelerar por nervios: escucha el clic y cuenta en voz alta.',
        'Tocar la 6.ª cuerda en Am: empieza el golpe en la 5.ª.'
      ],
      video: { titulo: 'Reto de insignia Bronce: Em y Am a 60 ppm', minutos: 4, puntos: [
        'Qué pide el reto y cómo se aprueba.',
        'La preparación: afinar y revisar los acordes.',
        'El reto completo, tocado de principio a fin.',
        'Qué hacer si fallas un cambio.'
      ], url: 'https://youtu.be/_B9bQKdcgFY' },
      insignia: true
    }
  ]
};
