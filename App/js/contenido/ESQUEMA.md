# Esquema de las lecciones de Guitar Challenge

Cada nivel es un archivo `js/contenido/nivel-N.js` que exporta un objeto `NIVEL`. Las lecciones son datos: la aplicación las pinta y el motor de audio las valida sin código hecho a mano por lección.

Ciclo de cada lección: **se enseña** (texto y figuras), **se muestra** (la aplicación toca el ejemplo y lo pasa por el mismo comprobador), **se practica** (el mismo comprobador sin nota y más fácil) y **se valida** (el reto, con púas). Cada lección tiene además un video corto para el canal de YouTube.

## Nivel

```js
export const NIVEL = {
  n: 1,
  insignia: 'Cuerda de Bronce',
  lema: 'Suena limpio',
  descripcion: 'Una o dos frases: qué sabe hacer quien termina el nivel.',
  semanas: 6,
  bloques: [ { id: 'guitarra', titulo: 'Tu guitarra' }, … ],      // 6 a 9 bloques temáticos, en orden
  lecciones: [ … ]                                                // 26 a 32 lecciones
};
```

## Lección

```js
{
  id: '1.07',                  // nivel.orden con dos cifras; consecutivos sin saltos
  bloque: 'afinacion',         // id de un bloque del nivel
  titulo: 'Afina las seis cuerdas',            // corto, en frase normal (sin mayúsculas de título)
  objetivo: 'Afinas tu guitarra con el afinador de la aplicación.',   // segunda persona, presente, una frase
  minutos: 15,                 // tiempo estimado de la lección completa
  ensena: [ bloques de contenido ],            // 4 a 9 bloques
  muestra: { texto: 'Qué mirar en la demostración.' },     // opcional: notas | acordes | compases | patron | patrones | bpm para tocar otra cosa que el reto
  practica: { texto: 'Consigna de práctica.', ajustes: { bpm: 50 } },   // ajustes sobrescriben parámetros del reto
  animacion: { dedos: ['p6', 'i3'] },   // opcional: ver «Animación del movimiento»; false la quita
  reto: { comprobador: '…', consigna: '…', criterio: '…', …parámetros },
  errores: [ 'Error frecuente: cómo se corrige.', … ],      // 2 a 4
  video: { titulo: '…', minutos: 3, puntos: [ '…', '…', '…' ], url: null },
  insignia: true               // solo en el reto final del nivel
}
```

### Animación del movimiento

En las lecciones prácticas (`pulso`, `cancion`, `melodia`, `nota`, `acorde`, `tecnica`), «Se muestra» y «Se practica» llevan, antes del reto, una animación dibujada que se repite sola y sin sonido: el mástil visto por quien toca (6.ª cuerda arriba), los dedos de la mano izquierda con su número, la púa o los dedos p, i, m, a de la mano derecha y, si hay tempo, la cuenta del compás con el golpe que suena. Sale sola de la demostración de la lección (`retoPara(l, 'muestra')`):

- con `notas`, cada nota: qué dedo pisa y qué cuerda se pulsa (las primeras 12 notas o unos 10 s);
- con `patron` y `bpm` (pulso, canción), el rasgueo: la púa sube y baja sin parar y suena donde el patrón lo pide (hasta 4 compases de la canción); `B` y `R` se tocan con p e i, m, a;
- con `acordes`, cada acorde (hasta 4): los dedos llegan uno a uno y luego suena cuerda por cuerda;
- en `tecnica`, el gesto de la técnica (`desde`, `hasta`, `tipo`).

`animacion` en la lección la ajusta: `dedos: ['p6', 'i3']` reparte los golpes o las notas entre los dedos de la mano derecha (dedo y cuerda opcional), y `notas`, `patron`, `bpm`, `compas`, `compases` o `acordes` cambian lo que se dibuja. `animacion: false` la quita. Con «reducir movimiento» queda quieta hasta que se pulsa Reproducir. Hay botón «Más lento» (mitad de velocidad).

### Bloques de contenido de `ensena`

| Bloque | Forma |
|---|---|
| Subtítulo | `{ t: 'h', x: 'Texto' }` |
| Párrafo | `{ t: 'p', x: 'Texto. Se permite **negrita**.' }` |
| Pasos | `{ t: 'pasos', x: ['Paso uno.', 'Paso dos.'] }` |
| Lista | `{ t: 'lista', x: ['…', '…'] }` |
| Consejo | `{ t: 'tip', x: 'Texto' }` |
| Figura | `{ t: 'fig', fig: FIGURA, pie: 'Texto opcional' }` |
| Escuchar | `{ t: 'oir', etiqueta: 'Así suena', suena: SONIDO }` |
| Tabla | `{ t: 'tabla', cab: ['…','…'], filas: [['…','…'], …] }` |
| Imagen | `{ t: 'img', src: 'https://…', alt: 'Descripción', pie: 'Texto opcional' }` (https o un archivo de `/img`; desde el panel se sube a S3) |

**FIGURA**: `{ acorde: 'Em' }` · `{ acordes: ['G','C','D'] }` · `{ tab: '1-0/1 1-1/1 1-3/2' }` · `{ diapason: ['6-0','6-3','5-0'], etiquetas: true }` · `{ ritmo: 'D_DU_UDU', compas: 4 }` · `{ escala: { tonica: 'A', tipo: 'pentatonica-menor', desde: 5, hasta: 8 } }` · `{ guitarra: 'partes' | 'postura' | 'mano-izquierda' | 'mano-derecha' | 'pua' | 'cejilla' | 'capo' }`

**SONIDO** (con `ritmo` o `patron`, el bloque `oir` lo toca con el metrónomo debajo y el 1 acentuado; los ítems de `oido` y `saber`, sin metrónomo): `{ acorde: 'Em' }` · `{ notas: '…', bpm: 70 }` · `{ ritmo: 'D_DU_UDU', acorde: 'G', bpm: 80, compases: 2 }` · `{ progresion: ['C','G','Am','F'], bpm: 80, patron: 'D_D_D_D_' }` · `{ intervalo: ['5-0','5-4'] }`

## Escritura de notas, acordes y ritmos

- **Nota**: `cuerda-traste/pulsos`. Cuerda 1 = la más delgada (Mi agudo), 6 = la más gruesa. `2-3/1` es la 2.ª cuerda, traste 3, un pulso. `r/1` es silencio. Notas simultáneas: `6-0+3-0/2`. Trastes de 0 a 15.
- **Acordes**: solo las claves de `ACORDES` en `js/dsp/notas.js`: C D E G A Am Em Dm Fmini E7 A7 D7 G7 C7 B7 Am7 Em7 Dm7 Cmaj7 Fmaj7 Gmaj7 Dmaj7 Amaj7 A7sus4 Asus2 Asus4 Dsus2 Dsus4 Esus4 Cadd9 C/G D/F# G/B Am/G E5 A5 D5 G5 C5 F5 F Fm F#m F#m7 G_c Gm Bb B Bm Bm7 Cm C#m Bm7b5 E9 Cmaj9 Am9 Dm9 G13 E7#9 Eb Ab Db F# F#7 A7_c E7_c D7_c. Si una lección necesita otro acorde, se anota en el informe; no se inventa la clave.
- **Patrón de rasgueo**: una letra por subdivisión. En 4/4 son 8 letras (corcheas): `D_D_D_D_` = cuatro negras abajo, `D_DU_UDU` = el patrón clásico. En 3/4 son 6 letras, en 6/8 son 6 letras. `D` abajo, `U` arriba, `X` golpe apagado (chasquido), `_` la mano pasa sin tocar (un hueco). Para arpegio o bajo con rasgueo se usa `B` (bajo del acorde) y `R` (resto del acorde): `B_R_B_R_`.
- **Tempo**: `bpm` cuenta la negra en 4/4 y 3/4. En 6/8 cuenta la negra con puntillo: dos pulsos por compás, cada letra del patrón es una corchea (6/8 a 50 ppm = 150 corcheas por minuto).
- **Compases de una canción**: lista con un acorde por compás: `['G','G','C','D']`. `'G+D'` = medio compás cada uno. `'%'` repite el anterior. `'-'` compás en silencio.

## Comprobadores del reto

Cada reto declara `comprobador` y sus parámetros. Todos los retos llevan `consigna` (qué hacer, en segunda persona) y `criterio` (cómo se aprueba, en una frase con las cifras). Las púas las calcula el motor: 1 al aprobar, 2 con margen, 3 casi perfecto.

| Comprobador | Para qué | Parámetros |
|---|---|---|
| `saber` | Conceptos, lectura, teoría | `preguntas: [{ p, op: ['…','…','…'], ok: índice, por: 'por qué', fig?: FIGURA }]`, `minimo` (aciertos). 5 a 8 preguntas, 3 o 4 opciones de extensión parecida. Una pregunta puede responderse **tocando** con `toca` en lugar de `op` y `ok` (ver «Responder tocando»). |
| `ubicar` | Tocar en la guitarra la parte por la que se pregunta (cuerdas, trastes, marcadores, clavijas) | `items: [{ p, meta: '1-0', ref?: '1-0', gira?: true, por, fig? }]`, `minimo`. 4 a 10 ítems. Sin `ref`, `meta` es una cuerda al aire y se reconoce por su registro. Con `ref` (la misma cuerda al aire o en otro traste), el traste de `meta` se mide contra `ref`, así que no exige guitarra afinada. `gira: true`: tocar `meta` al aire y girar su clavija mientras suena. La práctica usa sus propios ítems en `practica.ajustes.items`, distintos de los del reto. |
| `senalar` | Tocar en la pantalla, sobre una foto real, la parte por la que se pregunta | `items: [{ p, foto, zona \| zonas: [...], por }]`, `minimo`. 4 a 12 ítems. Las fotos y sus zonas están en `js/contenido/fotos.js` (`clasica`: pala, clavijas, cejuela, mastil, traste-1 a traste-12, boca, tapa, cuerdas, puente, selleta; `lugares`: estuche, soporte, sol, carro; `guitarras`: clasica, acustica). Una zona acepta también su grupo: `zona: 'mastil'` vale con cualquier traste. Práctica con intentos sin límite; reto con un toque por pregunta. La muestra deja explorar las fotos del reto. La práctica usa sus propios ítems en `practica.ajustes.items`, con preguntas distintas de las del reto. |
| `oido` | Entrenar el oído | `items: [{ suena: SONIDO, p, op, ok, por }]`, `minimo`. 5 a 8 ítems. El sonido de los ítems (reto, práctica y ejemplo resuelto) suena **sin metrónomo**, para que el clic del 1 no dé la respuesta. Un ítem puede responderse **tocando** con `toca` en lugar de `op` y `ok`: escucha y repite la nota, o rasguea el acorde que oíste. |
| `nota` | Notas sueltas afinadas y sostenidas | `notas: '6-0 5-0 4-0'`, `tolerancia` (cents, 15 a 30), `sostenido` (s, 0.5 a 1.5), `modo: 'secuencia'` (en orden) o `'libre'` (cualquier orden). |
| `acorde` | Acorde limpio, cuerda por cuerda o rasgueado | `acordes: ['Em','Am']`, `racha` (acordes limpios seguidos, 2 a 6), `rasgueo?: true`. Sin `rasgueo`, el estudiante toca cuerda por cuerda y se revisa cada una. Con `rasgueo`, da un golpe con todas las cuerdas y se revisan las que se pueden comprobar solas (una cuerda cuya nota es octava de otra más grave no se distingue): apagada, en otro traste o con X y sonando. Pausa de 2 s entre acordes. |
| `pulso` | Ritmo sin importar la nota | `bpm`, `compas` (4, 3 o 6), `patron`, `compases` (número), `tolerancia` (s, 0.08 a 0.12), `umbral` (0.75 a 0.9). Cada golpe del patrón cuenta igual (bajada, subida, bajo o chasquido): `umbral` es la fracción de golpes a tiempo. Además, igual en `cancion`: se aceptan hasta un 25 % de huecos tocados (`_`), un `X` cuenta solo si suena seco (el acorde deja de sonar) y hace falta al menos la mitad de los chasquidos secos. Un golpe de más es un ataque fuera del patrón que deja sonido nuevo: el roce del dedo que se apoya y la voz que cuenta no lo son. |
| `cancion` | Rasgueo con acordes a tiempo, canciones en tiempo real | `bpm`, `compas`, `patron`, `compases: ['Em','Am',…]` (el acorde oído en cada compás se elige entre los de la canción y los ocho abiertos del nivel 1, así que un acorde ajeno no cuenta; `otros: [...]` cambia esa lista; no distingue el bajo: C y C/G valen igual), `tolerancia`, `umbralRitmo` (0.75 a 0.9), `umbralAcordes` (fracción de compases con el acorde correcto, 0.7 a 0.9), `titulo?`, `fuente?`, `secciones?: [{ nombre: 'Verso', desde: 0 }]`, `cuentaAtras` (compases de cuenta, 1 por defecto). |
| `melodia` | Punteo, escalas, arpegios, riffs, melodías | `notas: '…'`, `bpm` (null = a tu ritmo, solo cuenta el orden), `tolerancia` (s), `umbral` (fracción de notas correctas, 0.8 a 0.95), `repeticiones` (1 por defecto), `titulo?`, `fuente?`. Arpegio: escribe cada nota del arpegio en orden; las anteriores pueden seguir sonando. |
| `tecnica` | Técnicas de mano izquierda | `tipo: 'bend' | 'vibrato' | 'ligado' | 'slide' | 'palm' | 'armonico'`, `desde: '3-7'`, `hasta: '3-9'` (destino para bend, ligado y slide), `repeticiones` (3 a 5). `palm`: notas apagadas con la palma, en `desde`. `armonico`: `desde` es la cuerda y el traste del armónico natural (5, 7 o 12). |
| `creacion` | Componer, improvisar, crear | `bpm`, `compas`, `compases` (cuántos se graban), `requisitos: { acordesDe?: [...], minAcordes?, escala?: { tonica, tipo }, enEscala? (fracción), ritmoMin? (fracción) }`, `lista: ['Mi canción tiene …', …]` (autoevaluación que el estudiante marca). En `muestra`: `compases: ['C', 'Am', …]` es la progresión de ejemplo; si el reto pide una escala, es también la pista (sus acordes se ven en cada compás y se puede oír de fondo con audífonos) y `notas` es la melodía que toca la demostración, tan larga como el reto. `patron` o `patrones` cambian el rasgueo de la demostración. |

### Responder tocando

En `saber` y `oido`, un ítem con `toca` (en lugar de `op` y `ok`) se responde en la guitarra. La aplicación deja de escuchar mientras suena el ítem, así que el parlante no responde por el estudiante. Práctica con intentos sin límite; reto con dos intentos por ítem. Se puede mezclar con ítems de opción múltiple en el mismo reto.

- `toca: { nota: '5-2' }`: esa nota, con la guitarra afinada (±50 cents), firme un tercio de segundo. En `saber` vale solo esa altura (leer un diagrama o una tab: la 2.ª al aire no responde por la 5.ª en el traste 2). En `oido` vale también en otra octava (repetir de oído); `octava: false` lo impide.
- `toca: { acorde: 'E', entre: ['E', 'Em'] }`: un rasgueo; gana el acorde de `entre` (2 a 4, con el correcto) que más se parece a lo que sonó. Incluye en `entre` los acordes con que se puede confundir y, en un cambio de acorde, el de partida.
- `p` dice qué tocar y dónde buscar sin dar la respuesta («La segunda nota está en la misma cuerda: encuéntrala y tócala»). `por` se muestra con la respuesta: «Respuesta: Sol, 1.ª cuerda, traste 3».

## Reglas de contenido

- Español de Colombia, tuteo, frases cortas, verbos concretos. Sin relleno ni frases de motivación vacías.
- Todo lo que hace falta para aprender va en `ensena`: qué es, por qué importa, cómo se hace paso a paso, cómo se ve en la guitarra (figura) y cómo suena (`oir`).
- Cada lección enseña una sola cosa nueva y su reto valida exactamente eso. La dificultad sube de forma gradual.
- Los retos tienen que ser comprobables por el micrófono con el comprobador elegido. **Prioridad: que se resuelvan tocando.** Si lo que se enseña suena (una nota, una cuerda, un acorde, un cambio), el reto lo pide en la guitarra: un comprobador que toca, `ubicar`, o ítems con `toca` en `saber` y `oido`. La opción múltiple queda para lo que no se oye (postura, cuidado de la guitarra, nombres y cifrado, qué dedo pisa). `validar-contenido.mjs` cuenta por nivel cuántos retos se resuelven tocando.
- Velocidades realistas para cada nivel: Bronce 50 a 70 ppm, Plata 60 a 90, Oro 70 a 110, Platino libre.
- **Repertorio**: solo melodías y canciones de dominio público (tradicionales, clásicos de compositores fallecidos hace más de 100 años) o ejercicios originales escritos para el curso. Se anota `fuente` ('Tradicional', 'Beethoven (1824)', 'Original Guitar Challenge'). **Letras, solo de canciones de dominio público** (tradicionales o de autores fallecidos hace más de 100 años, con la versión de la letra también libre) y solo en `js/contenido/canciones.js`. Nunca letras de canciones protegidas. De una canción protegida solo se publica su cifrado por secciones, sin letra, transcrito de oído por el equipo y con el video oficial, en `js/contenido/cifrados.js` (ver «Cifrados de canciones comerciales»); para el resto, el estudiante pega su propio cifrado en el cancionero y se queda en su navegador. Las progresiones de acordes genéricas (I–V–vi–IV, blues) son libres.
- El video de cada lección: 2 a 6 minutos, un tema puntual, 3 a 5 puntos que el video muestra. `url: null` hasta que se publique.

## Canciones completas del cancionero

`js/contenido/canciones.js` exporta `CANCIONES`, `IDIOMAS` y `TEMAS`: canciones de dominio público con letra y acordes de principio a fin, que el cancionero muestra como guía (`#/cancionero/<slug>`). No son lecciones ni tienen reto; si el título coincide con una pieza del curso, la guía enlaza al reto de esa lección.

Cada canción vive en el archivo de su idioma, `js/contenido/canciones/<idioma>.js` (`es.js`, `en.js`…), y `canciones.js` las reúne. Para un idioma nuevo: crea su archivo, impórtalo en `canciones.js` y agrega su nombre a `IDIOMAS`; el índice muestra un botón por cada idioma que tenga canciones. La lista de candidatas, las hechas y las descartadas (con el motivo de derechos) está en `js/contenido/REPERTORIO.md`.

| Campo | Qué es |
|---|---|
| `slug` | Dirección, en minúsculas y con guiones. Única. |
| `titulo`, `fuente`, `idioma`, `tema`, `nivel` | `fuente`: 'Tradicional (México)', 'Stephen Foster (1850)'…, con autor y año cuando se conocen. `idioma`: código de `IDIOMAS` ('es', 'en'…), el mismo del archivo donde está. `tema`: una clave de `TEMAS` ('infantil', 'navidad', 'fiesta', 'espiritual', 'mar', 'folclor'); el índice filtra por tema y el buscador encuentra su nombre. `nivel`: el nivel del curso cuyos acordes alcanzan; nivel 1 solo usa los ocho abiertos (C, D, E, G, A, Am, Em, Dm). |
| `tono`, `capo` | Tono en que está escrita y cejilla (0 si no lleva). Los acordes del cifrado son las formas que se pisan con esa cejilla. |
| `compas`, `bpm`, `patron`, `ritmo?` | Como en el comprobador `cancion`: `patron` tiene 6 golpes en 3/4 y 8 en 4/4 (`D`, `U`, `B`, `R`, `_`). `ritmo` es una frase sobre cómo se siente. |
| `video?` | Dirección de un video de la canción en YouTube o Vimeo (`https://youtu.be/…`). Se muestra en la columna derecha con una portada propia y solo se carga al tocarla (youtube-nocookie o Vimeo con `dnt=1`). Debe ser público y dejarse incrustar: `node pruebas/probar-videos.mjs` lo comprueba con red. Preferir canales oficiales o confiables y una versión cercana al tono y la letra de la guía. |
| `compasesPorLinea?` | Cuántos compases dura cada línea de letra cuando «Tocar conmigo» toca la canción entera (1 a 8). Sin el dato: 4 en 3/4 y 2 en 4/4. Escúchala con el acompañante: si la voz no alcanza a cantar la línea, súbelo; si sobra espera, bájalo. Las líneas de solo acordes (`\| C \| G \|`) no lo usan: cada celda entre barras es un compás. |
| `consejos` | Lista de frases cortas: el cambio difícil, dónde respirar, qué simplificar. |
| `cifrado` | El texto de la canción con los acordes entre corchetes (ChordPro: `La cu[C]caracha`), las partes entre corchetes en su propia línea (`[Coro]`, `[Estrofa 1]`) y las líneas de solo acordes como `\| G \| D7 \|`. Lo lee `js/dsp/cifrado.js`, el mismo lector de los cifrados pegados, que también entiende el formato de acordes encima de la letra. |

`node pruebas/probar-cifrado.mjs` comprueba que cada canción tiene partes con nombre, al menos cuatro líneas de letra, acordes con forma en el buscador, el patrón del largo del compás, el primer acorde en el tono, al menos dos consejos, un nivel cuyos acordes alcanzan (nivel 1: solo los ocho abiertos) y un idioma de `IDIOMAS` que coincide con su archivo y un tema de `TEMAS`.

## Cifrados de canciones comerciales

`js/contenido/cifrados.js` exporta `CIFRADOS` y `GENEROS`: canciones con derechos (rock en español, baladas, boleros…) que el cancionero muestra **solo con sus acordes por secciones, sin letra**, con el video oficial (modelo tipo Chordify). La página es la misma guía de las canciones completas (transponer, cejilla, simplificar, ritmo animado, «Tocar conmigo» con el sintetizador), con un aviso de derechos y el minuto del video donde empieza cada parte. Dirección: `#/cancionero/cifrado/<slug>`. En la portada salen como «Cifrado» (las de dominio público, como «Canción completa») y se filtran por género.

Reglas que no se rompen:

- **Nada de letra.** Ni versos, ni primeras palabras, ni la melodía, ni tablaturas. El tipo no tiene campo para letra (`cifrado`, `letra`, `notas`, `tab`… son error) y los nombres de las secciones salen de una lista cerrada.
- **Los acordes los saca el equipo.** La skill `transcribir-cifrados-gc` analiza un audio que el usuario tiene legalmente (una compra, un CD, su propia grabación) con `node pruebas/transcribir-cifrado.mjs` y deja un borrador. Alguien lo revisa de oído contra el video oficial y anota la fecha en `revisado`: sin ella no se publica. No se copian de ningún sitio de cifrados. **Nunca se descarga ni se analiza el audio de YouTube ni de otro servicio de streaming** (sus términos lo prohíben).
- **El video es el oficial** del artista o de su sello, en YouTube o Vimeo, público e incrustable (`node pruebas/probar-videos.mjs`).
- Antes de publicar el primero, lo revisa un abogado de derechos de autor. Mientras tanto, cada cifrado lleva `borrador: true`.

| Campo | Qué es |
|---|---|
| `slug` | Dirección, en minúsculas y con guiones. Única entre los cifrados. |
| `titulo`, `artista`, `autores` | `artista`: quien la canta. `autores`: quienes la compusieron, con el año («Consuelo Velázquez (1940)»); el aviso dice que la obra es suya. |
| `genero`, `idioma`, `nivel` | `genero`: una clave de `GENEROS` ('rock-es', 'balada', 'bolero', 'pop-latino', 'vallenato', 'trova'); la portada muestra un botón por cada género que tenga cifrados. `idioma`: 'es', 'en', 'pt' o 'fr'. `nivel`: el del curso cuyos acordes alcanzan (nivel 1: solo los ocho abiertos). |
| `tono`, `capo`, `compas`, `bpm`, `patron`, `ritmo` | Como en las canciones completas; en 4/4, `patron` puede tener 16 golpes en vez de 8, para los ritmos con semicorcheas (`'D___D__UD_D_D___'`: se dibujan las corcheas y las semicorcheas que suenan). Además de D, U, X, B y R, `P` puntea solo las cuerdas 3 y 2 del acorde y `A` es una subida con las cuerdas al aire (4, 3 y 2), al levantar la mano para cambiar de acorde. `bpm` puede llevar decimales si la grabación lo pide; en pantalla se redondea. El primer acorde o el último es el del tono. El tono y el tempo se deciden de oído. |
| `formas?` | Cómo se pisa un acorde en esta canción, de la 6.ª cuerda a la 1.ª: `{ G: '320033', C: ['x32010', 'x32030'] }`. En lista, una forma por cada golpe del compás, en orden (la última se repite); la primera es la del diagrama y solo lleva notas del acorde. Es una forma de acorde: no se usa para escribir la melodía ni un punteo. Si el estudiante transporta la canción, vuelve la forma del buscador. |
| (arpegios) | En `patron`, un número del 1 al 6 toca solo esa cuerda del acorde (`'5_43_2_5_341_3L_'`; calla si el acorde no la lleva) y `L` toca la cuerda del bajo al aire, para llegar al acorde que sigue. |
| (bajo alterno) | En `patron`, `Q` toca el segundo bajo del acorde, que es la quinta: `'BUDUQUQU'`. En Em pasa de la 6.ª a la 5.ª cuerda; en Am, de la 5.ª a la 6.ª. Si el acorde lleva otro bajo (Em/G) o no tiene quinta justa, repite el bajo; si el acorde acaba de cambiar en esa casilla, toca el bajo del nuevo. |
| `adelanto?` | Casillas que se adelanta el segundo acorde de un compás `'Am+C'`, si la canción lo sincopa: con 16 casillas, `1` lo hace entrar una semicorchea antes del 3. Vale para la guitarra, el piano y la animación. |
| `corto?` | De 0.3 a 1. La mano apaga cada golpe antes del siguiente, como en el bolero: es la parte de la casilla que suena el acorde (el bajo dura el doble). Un golpe seguido de un hueco se deja sonar. |
| `acentos?` | Casillas del patrón que suenan más fuerte en «Tocar conmigo», contadas desde 0 y en orden: `[0, 3]`. |
| `piano?` | Acompañamiento de piano en «Tocar conmigo», que suma el botón «Piano»: `{ izq: 'O__Q__', der: '123432' }`, con una letra por casilla del patrón. `izq` (bajo): `R` la nota del bajo, `O` con su octava de abajo, `Q` la quinta. `der`: `A` el acorde entero, `1`, `2` y `3` sus notas de grave a aguda, `4` la primera una octava arriba. Sale de los acordes y nunca toca la melodía. Una sección puede llevar el suyo. `pianoNivel` (1 si falta, de 0,3 a 1,5) es su volumen: con una guitarra que puntea, bájalo para que no la tape. |
| `maracas?` | Maracas de fondo en «Tocar conmigo», que suman el botón «Maracas»: `'M_mmM_m_M_m_M_m_'`, con `M` fuerte, `m` suave y `_` nada. El compás se reparte entre sus casillas: las del compás o el doble, sin importar las de la guitarra. Una sección puede llevar las suyas, también en lista (una por compás). |
| `video` | El video oficial (`https://youtu.be/…`). Obligatorio. |
| `letraEn?` | La página de la canción en Musixmatch, que tiene licencia para mostrar letras. Pone el botón «Ver la letra», que la abre en otra pestaña: la letra nunca se copia aquí. |
| `transcrito` | Mes de la transcripción, `'2026-12'`. El aviso lo muestra. |
| `revisado` | Fecha en que alguien lo escuchó contra el video oficial y lo corrigió, `'2026-12-20'`. Obligatorio para quitar `borrador`. |
| `consejos` | De 2 a 5 frases sobre la guitarra («el cambio de D a Em del coro»), de hasta 160 caracteres. **Sin comillas**: no citan la canción. |
| `secciones` | Lista en el orden en que suena la canción. Cada una: `{ nombre, inicio?, compases, veces? }` o `{ nombre, inicio?, igual }`. |
| `borrador?` | `true`: solo se ve en `localhost` o con `localStorage.setItem('gc-borradores', '1')` (para revisarlo en la vista previa de una rama). |

**Melodía (solo en localhost)**: si existe `App/local/voz-<slug>.json`, «Tocar conmigo» suma el botón «Melodía». Con `notas: [{ t, d, m, g }]` (pulso, duración en pulsos, nota MIDI y fuerza de 0 a 1) la toca un piano, una octava arriba; `guitarra` (0,55 si falta) es cuánto baja la guitarra mientras suena. Sin ellas, la canta. Formato: `{ paso, frases: [{ t, f, g, s? }], notas? }`, con `t` en pulsos desde el primer compás, `paso` valores por pulso, `f` el tono en centésimas de semitono MIDI, `g` la fuerza de 0 a 100 y `s` los valores donde empieza cada sílaba. Con `App/local/timbre.json` (ver `leerTimbre` en `js/dsp/sintesis.js`) canta con «na»; sin él, tararea. Nunca lleva la letra. La melodía de una canción protegida es de sus autores: la carpeta está en `.gitignore` y `.vercelignore`, y no se publica sin licencia.

**Secciones**:

- `nombre`: Intro, Verso, Pre-coro, Coro, Puente, Solo, Interludio, Instrumental o Final, con un número opcional («Verso 2»).
- `compases`: un acorde por compás, como en el comprobador `cancion`: `['G', '%', 'D', 'Em+C']`. `'%'` repite el compás anterior (así se lee cuánto dura cada acorde) y `'Em+C'` es medio compás cada uno. Acordes con forma en el buscador (los símbolos, no las claves `_c`).
- `veces`: la sección es esa progresión repetida (2 a 8 veces, de hasta 8 compases). Se muestra en una línea con «(x2)» y «Tocar conmigo» la repite.
- `igual: 'Verso 1'`: los mismos compases (y veces) de una sección anterior con ese nombre. Para el segundo verso o el coro que vuelve.
- `patron`, `acentos`: solo si el rasgueo de esa parte es otro. El patrón tiene el mismo largo que el de la canción. Puede ser una lista, con un patrón por compás que se repite: `['5_43…', '4_32…']`, para los arpegios que cambian con cada acorde o un compás que se corta. Sus `acentos` valen para los compases que tienen golpe en esa casilla. Una sección con `igual` hereda los de la sección que repite. «Tocar conmigo» cambia de rasgueo al entrar a la parte, y la guía dibuja el patrón con los nombres de las partes que lo llevan.
- `inicio`: minuto del video oficial donde empieza la sección, `'1:05'`, en orden. Opcional. La guía pone un botón «▶ 1:05» que carga el video desde ahí, para tocar junto al video oficial. Sale del minuto del análisis más el desfase entre el audio y el video (en qué segundo del video empieza a sonar la canción), y se confirma mirando el video, nunca analizando su audio.

Ejemplo (el de `cifrados.js`, sin canción real):

```js
{ slug: 'ejemplo-del-formato', borrador: true, titulo: 'Ejemplo del formato', artista: 'Guitar Challenge', autores: 'Guitar Challenge (2026)',
  genero: 'balada', idioma: 'es', nivel: 1, tono: 'G', capo: 0, compas: 4, bpm: 76, patron: 'D_DU_UDU', ritmo: 'Balada tranquila…',
  video: 'https://youtu.be/…', transcrito: '2026-12', consejos: ['…', '…'],
  secciones: [
    { nombre: 'Intro', inicio: '0:00', compases: ['G', '%', 'D', '%'] },
    { nombre: 'Verso 1', inicio: '0:09', compases: ['G', 'D', 'Em', 'C'], veces: 2 },
    { nombre: 'Coro', inicio: '0:34', compases: ['C', 'G', 'D', 'Em', 'C', 'G', 'D', 'D'] },
    { nombre: 'Verso 2', inicio: '0:59', igual: 'Verso 1' } ] }
```

Las reglas viven en `problemasDeCifrado` de `cifrados.js` (una sola definición): las aplican `node pruebas/validar-contenido.mjs` y `node pruebas/probar-cifrado.mjs`. Además comprueban que el texto que se genera para la guía no tenga letra y que «Tocar conmigo» toque exactamente los compases de la canción.

**Visitas**: la analítica propia guarda una fila por ruta en `visitas`, así que cada cifrado se cuenta aparte en `#/cancionero/cifrado/<slug>`. El panel muestra las 12 rutas más vistas; para ver todos los cifrados, en la base: `SELECT ruta, count(*) AS vistas, count(DISTINCT visitante) AS visitantes FROM visitas WHERE ruta LIKE '#/cancionero/cifrado/%' GROUP BY ruta ORDER BY vistas DESC`. Esa lista dice qué canciones vale la pena licenciar con letra.

## Edición desde el panel

Quien administra edita la ruta en **#/admin/contenido** sin tocar estos archivos: cambia lecciones, crea nuevas, las oculta, las elimina (con papelera), cambia el orden y los bloques de cada nivel, importa y exporta JSON (mismo formato de este esquema) y vuelve a cualquier versión anterior. Esos cambios viven en la tabla `contenido` y la app los aplica encima de estos archivos al arrancar (`js/contenido/capa.js` → `aplicarCapa` en `indice.js`). Si se borra una fila, la lección vuelve a ser la del código.

Los códigos de las lecciones no cambian nunca (el avance de cada estudiante se guarda por código). Las nuevas reciben el siguiente número libre del nivel.
