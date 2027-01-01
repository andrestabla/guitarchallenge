# Cifrados de canciones comerciales

Lista de trabajo de los cifrados sin letra de `cifrados.js`. El formato y las reglas están en `ESQUEMA.md`, «Cifrados de canciones comerciales». Esta lista va aparte de `REPERTORIO.md`, que es del dominio público.

## Cómo se hace uno

Lo hace Claude con la skill `transcribir-cifrados-gc`. El detalle está en la skill; en corto:

1. **El audio, de una fuente legal que tiene el usuario**: una compra, un CD o su propia grabación. Vive en `/Volumes/EAlgoritmoT/Temporales/guitar-challenge/cifrados/audio/`, nunca en el repositorio. **Nunca audio de YouTube ni de otro streaming** (sus términos lo prohíben), y no se miran LaCuerda, Cifra Club ni Ultimate Guitar.
2. **El análisis**: `node pruebas/transcribir-cifrado.mjs <audio>` saca el tempo, el compás, los acordes de cada compás, el tono y la cejilla con el motor de la app. `node pruebas/probar-transcripcion.mjs` es su prueba de ida y vuelta con el sintetizador.
3. **Las secciones**, con el minuto del video oficial donde empieza cada una (el minuto del análisis más el desfase entre el audio y el video). La entrada va a `cifrados.js` con `borrador: true`.
4. **La revisión de oído**: alguien abre `#/cancionero/cifrado/<slug>` en `localhost`, pone el video desde cada sección, toca o escucha «Tocar conmigo» encima y dice qué compases no coinciden. Corregido, se anota `revisado` con la fecha.
5. `node pruebas/validar-contenido.mjs`, `node pruebas/probar-cifrado.mjs` y `node pruebas/probar-videos.mjs <slug>`.
6. Revisión de un abogado de derechos de autor antes de publicar el primero. Quitar `borrador` es decisión del usuario.
7. Medir: las visitas de cada `#/cancionero/cifrado/<slug>` (consulta en `ESQUEMA.md`) dicen cuáles vale la pena licenciar con letra (cartas en `Licencias/`).

## Shorts de YouTube de estas canciones

Decisión del usuario (13 de diciembre de 2026): los Shorts de canciones comerciales siguen el mismo modelo que estos cifrados.

- **Solo canciones que ya estén aquí**, transcritas de oído y publicadas (sin `borrador`, con la revisión del abogado).
- **En pantalla**: título, artista, diagramas, la progresión por secciones y la animación del rasgueo. Nunca la letra, la melodía, el riff ni una tablatura de la canción.
- **Audio**: solo la guitarra del sintetizador de la app tocando la progresión con el patrón. Nunca la grabación original, ni unos segundos, ni la voz cantando.
- **Descripción**: artista y autores, «cifrado del equipo de Guitar Challenge» (sin la frase «sin letra», por pedido del usuario del 31 de diciembre de 2026), el enlace al video oficial y el de `guitarchallenge.org/#/cancionero/cifrado/<slug>`. Así el Short lleva tráfico al cancionero y las visitas de esa ruta miden la demanda.
- **Content ID**: una progresión sola no suele coincidir con la grabación, pero si llega un reclamo se anota en la bitácora del canal y no se disputa sin revisarlo con el usuario.

Las reglas de los Shorts viven en la skill `contenido-canal-gc`, que hoy dice «nunca una canción protegida». Hay que actualizarla desde la sesión principal (las sesiones laterales no escriben en `.claude/`).

## Las cinco de muestra (aprobadas el 13 de diciembre de 2026)

El usuario aprobó la lista. Faltan los acordes: hace falta el audio de cada una, de una fuente legal (paso 1 de arriba). Ningún agente los escribe de memoria, porque lo que «recuerda» un modelo sale de los sitios de cifrados. El video es el oficial: el canal del artista o el de su sello (`VEVO` o `- Topic`). Se comprobó con el oEmbed de YouTube que existe, es público y se deja incrustar.

| # | slug | Canción | Artista | Autores | Género | Video oficial (canal) |
|---|---|---|---|---|---|---|
| 1 | `lamento-boliviano` | Lamento boliviano | Enanitos Verdes (1994) | Natalio Faingold y Raúl Federico Gómez «Dimi Bass» (Alcohol Etílico, años 80) | rock-es | https://youtu.be/hReAuaAuJOE (EnanitosVerdesVEVO) |
| 2 | `rayando-el-sol` | Rayando el sol | Maná (1990) | Fher Olvera y Alex González | rock-es | https://youtu.be/8lbsQyMhMT8 (OficialMana) |
| 3 | `antologia` | Antología | Shakira (1995) | Shakira y Luis Fernando Ochoa | balada | https://youtu.be/MFRpfoIP2eQ (shakiraVEVO, versión del aniversario) |
| 4 | `eres` | Eres | Café Tacvba (2003) | Emmanuel del Real | balada | https://youtu.be/98Akpf1ph2o (CafeTacubaVEVO) |
| 5 | `besame-mucho` | Bésame mucho | Los Panchos | Consuelo Velázquez (1940) | bolero | https://youtu.be/3y_gQioG-6U (Los Panchos - Topic) |
| 6 | `de-musica-ligera` | De Música Ligera | Soda Stereo (1990) | Gustavo Cerati y Zeta Bosio | rock-es | https://youtu.be/T_FkEw27XJ0 (SodaStereoVEVO) |
| 7 | `perfect` | Perfect | Ed Sheeran (2017) | Ed Sheeran | balada | https://youtu.be/2Vv-BfVoq4g (Ed Sheeran) |

Notas para quien transcribe:

- **Antología**: el usuario eligió la versión del aniversario, con video en shakiraVEVO (`MFRpfoIP2eQ`, 3:50) y audio en iTunes (Anniversary Version, 3:44). La de estudio (Pies Descalzos, 4:14) no tiene video oficial.
- **Bésame mucho** es de 1940 y no tiene un video oficial de su autora. Los Panchos la grabaron varias veces. Se usa la del álbum Contigo (℗ 2008 Classic Themes), de 3:05: es la que se compró en iTunes y la del canal Topic (`3y_gQioG-6U`), así que los minutos coinciden.
- **Eres**: la de estudio, Cuatro Caminos (4:27 en iTunes). El video oficial dura 4:24.
- **Autores**: los de Antología salen de listas de Wikipedia que no coinciden del todo. Confírmalos en los créditos del disco o en la sociedad de autores (SAYCO, SACM) antes de publicar.
- **De Música Ligera** la pidió el usuario el 31 de diciembre de 2026. El video oficial dura 3:31: es la versión de estudio de Canción Animal (3:32 en iTunes), no las que se venden en vivo. Autores según Wikipedia: confírmalos en los créditos del disco o en SADAIC antes de publicar.
- **Perfect** la pidió el usuario el 31 de diciembre de 2026. Es la versión de estudio de ÷ (4:23 en iTunes), no la acústica, el dúo, la de en vivo ni los remixes. Autor según Wikipedia: confírmalo en los créditos del disco antes de publicar.
- **Lamento boliviano** es una versión: el aviso nombra a los autores, no a Enanitos Verdes.

Plantilla para llenar al escuchar cada una (va en `CIFRADOS` de `cifrados.js`, con `borrador: true` hasta la revisión del abogado):

```js
{ slug: 'lamento-boliviano', borrador: true,
  titulo: 'Lamento boliviano', artista: 'Enanitos Verdes', autores: 'Natalio Faingold y Raúl Federico Gómez',
  genero: 'rock-es', idioma: 'es', nivel: ?, tono: '?', capo: ?, compas: 4, bpm: ?, patron: '????????', ritmo: '…',
  video: 'https://youtu.be/hReAuaAuJOE', transcrito: '2026-12',
  consejos: ['…', '…'],
  secciones: [
    { nombre: 'Intro', inicio: '0:00', compases: [ … ] },
    { nombre: 'Verso 1', inicio: '?:??', compases: [ … ] },
    { nombre: 'Coro', inicio: '?:??', compases: [ … ] },
    … ] }
```

También se pueden dictar a mano en el chat (por ejemplo «Intro desde 0:00: G, %, D, %», más tono, tempo y patrón), si alguien las saca de oído.

## Hechos

`ejemplo-del-formato` es la plantilla (borrador, sin canción real).

**Publicados** desde el 31 de diciembre de 2026, por decisión del usuario. La revisión del abogado sigue pendiente; para retirar uno basta con volver a ponerle `borrador: true`.

- `lamento-boliviano` (revisado el 31 de diciembre de 2026 por el usuario; audio comprado en iTunes: Grandes Éxitos, 3:43). Suena en Em a 123 ppm, 114 compases. Se escribió con cejilla en el 7 (Am, Em, Dm, E), que deja todo en acordes abiertos; el analizador sugería la 2, con Gm. Un ciclo de 8 compases explica 100 de los 114; el Final es distinto.
  - Se corrigió al escuchar: el rasgueo pasó de `D_DU_UDU` a `D_XU_UXU` (abajo, chasquido, arriba, arriba, chasquido, arriba).
  - Se confirmó sin cambios: el Final, los minutos y los nombres de las secciones.
  - Simplificado a propósito: un F de paso en la segunda mitad del cuarto compás del Final quedó solo en los consejos, para no subir la canción al nivel 3.
- `de-musica-ligera` (revisado el 31 de diciembre de 2026 por el usuario; audio comprado en iTunes: Canción Animal, 3:32). Suena en Bm a 124 ppm, 104 compases. Con cejilla en el 7 (Em, C, G, D) todo queda en acordes abiertos. Una vuelta de dos compases, con dos acordes por compás, cubre los 96 primeros.
  - Se corrigió al escuchar: el rasgueo, que pasó por `D_D_DUD_`, `D_DUDDD_` y `DDXxggD_` hasta `D___D__UD_D_D___` (dos bajadas, una subida una semicorchea antes del 3 y tres bajadas). En ocho casillas esa subida no cabía.
  - Se confirmó sin cambios: el Final, los minutos y los nombres de las secciones.
  - Sin medir: si el primer acorde es Bm o una quinta sin tercera, porque la distorsión no lo deja ver. Se dejó como menor.
- `perfect` (revisado el 31 de diciembre de 2026 por el usuario; audio comprado en iTunes: ÷ (Deluxe), 4:23). Suena en Ab a 63 ppm en 6/8, 137 compases; con cejilla en el 1 (G, Em, C, D) todo queda en acordes abiertos. La música empieza unos 18 s después en el video (se midió con los tiempos de sus subtítulos).
  - Se corrigió al escuchar: el rasgueo pasó de `D__DDU` a `DDDDDD`, seis bajadas. En la grabación las seis corcheas tienen ataque, con el 1 y el 4 más fuertes, y desde el 1 de enero de 2027 «Tocar conmigo» también los acentúa.
  - El tempo es 63,34 ppm, medido con la batería, la guitarra y el bajo separados (Demucs, en el equipo). Con 63 la app terminaba 1,4 s después que la grabación; ahora la sigue sin separarse. Las notas y los ataques de la guitarra se parecen más: 0,67 en vez de 0,48 (1 sería idéntico).
  - El piano acompaña: no toca la melodía. El 1 de enero de 2027 se probó un piano que hacía la voz, y el usuario pidió «que el piano funcione como piano, no como voz». La grabación casi no tiene piano, así que es un arreglo propio hecho con los acordes (`piano`, en `js/motor/piano.js`): acordes sostenidos en el Verso, arpegio de seis corcheas con el bajo en octavas en el Coro. Sus notas coinciden con la armonía de la grabación en todos los compases. El usuario lo aprobó de oído el mismo día («sí, así»).
  - Simplificado a propósito: en la primera vuelta del Verso 1 basta una bajada por acorde; está en los consejos.
- `rayando-el-sol` (publicado el 1 de enero de 2027; revisado el 31 de diciembre de 2026 por el usuario; audio comprado en iTunes: Falta Amor, 4:10). Suena en G a 113 ppm, sin cejilla. El video empieza unos 3,9 s después: se midió con el primer golpe de la mano que se ve y con los tiempos de los subtítulos. Cómo se resolvió:
  - el acompañamiento: se propusieron `DUDUDUDU`, `D_DU_UDU` (el de los dos tutoriales que envió el usuario; solo se miró la imagen) y `D__U___U` (los ataques de la guitarra separada con Demucs, en el equipo y sin subir nada), y ninguno le sonó. El error de la última fue medir cuándo ataca la guitarra y no qué cuerdas suenan. Medida cuerda por cuerda, en la Intro y el Verso da el acorde solo en el 1 y después puntea la 3.ª, con la 2.ª más suave: `D__P_P_A`. Entre todas las figuras de hasta cuatro golpes, esa es la que más se parece en el Verso. En el Pre-coro, el Coro, el Puente y el Solo llena las corcheas: `DUDUDUDA`. En el Interludio deja sonar. Comparando notas y ritmo a la vez (1 sería idéntico), toda la canción pasa de 0,28 a 0,39; el de los tutoriales da 0,33;
  - las formas: el G suena con D en la 2.ª cuerda (`320033`) y el C la recibe en el segundo golpe (`x32030`). Em, D y Bm son las formas de siempre;
  - lo que no se reproduce: en la grabación suenan varias guitarras a la vez, sobre todo en el Coro y el Puente (donde menos se parece, 0,30), y aquí toca una. El sonido tampoco dice si un golpe baja o sube;
  - la revisión de oído: el usuario confirmó el acompañamiento el 31 de diciembre de 2026 («sí, ya suena»). El 1 de enero de 2027 pidió publicarla, sin la melodía;
  - el piano acompaña desde el 1 de enero de 2027, a pedido del usuario, como en `perfect`: acordes sostenidos en la Intro y el Verso, negras en el Pre-coro y el Puente, y arpegio de corcheas con el bajo en octavas en el Coro. La grabación no tiene piano, así que es un arreglo propio hecho con los acordes. El usuario pidió el piano en segundo plano, «el instrumento principal es la guitarra»: queda unos 9 dB por debajo, aquí y en `perfect`. Aprobó las dos el mismo día;
  - la melodía (ya no suena en la app; queda como registro por si hay licencia): la tocaba un piano, elegido por el usuario el 31 de diciembre de 2026 («el piano será la voz»), y tiene que ser fiel a la grabación. Sale solo de la voz del centro del estéreo, porque en los Coros y el Final hay segundas voces a los lados. El tono se mide con dos métodos (CREPE y pYIN): coincide el 92 % de las notas sostenidas (76 % en la primera versión) y el 96 % de las sílabas entra a menos de 0,08 s. El usuario la revisó de oído el 31 de diciembre de 2026 («sí, es fiel»). Antes se probó la voz: por pedido del usuario, «Tocar conmigo» puede cantar la melodía con sílabas neutras («na»), sacada de la voz de su audio. El color sale de las locuciones propias de los videos, no del cantante. La melodía es de los autores, así que **no se publica**: vive en `App/local/voz-rayando-el-sol.json`, fuera de git y de Vercel, y solo suena en localhost. Publicarla pide licencia de la editora;
  - el tempo: 112,7 ppm medido. Con 113 se adelantaba 0,6 s al final;
  - la afinación: la grabación está unas 15 centésimas de semitono por encima de la estándar;
  - el tercer compás del Coro: Em con un B en el bajo; el analizador a veces lo dio como Bm;
  - los nombres Interludio (los dos compases de Em) y Puente se eligieron por la estructura;
  - el Final se corta a los cuatro compases, donde se apaga el video; el audio sigue otros cuatro, casi sin volumen.
- `eres` (publicado el 1 de enero de 2027; revisado el mismo día por el usuario; audio comprado en iTunes: Cuatro Caminos, 4:27). Suena en Am a 75 ppm exactos, sin cejilla, 82 compases. El analizador dio 99 ppm; se midió con los instrumentos separados (Demucs, en el equipo). Cómo se resolvió:
  - la guitarra hace un arpegio, no un rasgueo. Para tocarlo se sumaron al formato los números de cuerda, la `L`, los patrones por compás y `adelanto` (en `ESQUEMA.md`): el segundo acorde de cada compás entra una semicorchea antes del 3;
  - el parecido con la grabación (1 sería idéntico): ataques 0,52 y notas 0,72, contra 0,36 y 0,65 de un rasgueo corriente. El Coro es lo más flojo en ataques (0,42 a 0,46);
  - lo que no suena igual: en el Puente la guitarra casi calla y lleva el ritmo un teclado. Aquí lo marca la guitarra con las cuerdas 2 y 1, y el piano;
  - el E7 del Puente: el teclado toca E, B y D, sin la tercera, y al comienzo todavía suena un bajo en A. Se dejó E7 por lo que lo rodea. El usuario aprobó la canción sin cambios;
  - el piano es un arreglo propio hecho con los acordes: queda entre 9 y 10 dB por debajo de la guitarra, y a 5 dB en el Puente, donde reemplaza al teclado;
  - los minutos suponen que el video empieza junto con el audio: el video dura 4:23,7 y el audio deja de oírse en 4:23,7. El video no trae subtítulos para confirmarlo;
  - los nombres de las partes se eligieron por la estructura;
  - los autores: la prensa nombra a Emmanuel del Real; la ficha de iTunes, a los cuatro integrantes del grupo. Confírmalo en los créditos del disco o en SACM.
- `antologia` (publicado el 1 de enero de 2027; revisado el mismo día por el usuario; audio comprado en iTunes: Anniversary Version, 3:44). Suena en B a 105 ppm exactos, 96 compases. Cómo se resolvió:
  - el tempo y las notas se midieron con los instrumentos separados (Demucs, en el equipo). El analizador dio 103 ppm;
  - la cejilla en el 4 (G, Em, C, D, Am) deja todo en acordes abiertos. Las notas graves de la grabación apuntan a que allí se toca sin cejilla, con la guitarra afinada medio tono abajo y formas de C: con la cejilla, el C y el D suenan una octava más agudos en el bajo;
  - el rasgueo es `D_DU_UDU`, con más peso en el 1 y la y del 2. Parecido con la grabación (1 sería idéntico): ataques 0,65 y notas 0,73. Otros cuatro rasgueos dieron entre 0,41 y 0,61 en ataques;
  - el giro del D en la Intro y los Versos: la guitarra toca B con F# en el bajo, lo suspende y resuelve. Son G/D, Dsus4 y D;
  - los cortes: un solo golpe al final de la Intro y de los Pre-coros, y en el penúltimo compás;
  - lo que no suena igual: los adornos de la guitarra en la Intro, y que en el Coro el D de la grabación no lleva tercera;
  - el piano es un arreglo propio hecho con los acordes, entre 8 y 10 dB por debajo de la guitarra;
  - el video empieza 2 s después: se midió con el golpe del final de la Intro, que se ve en la mano del guitarrista;
  - los nombres de las partes se eligieron por la estructura;
  - los autores salen de la ficha de iTunes: Shakira y Luis Fernando Ochoa. Falta confirmarlos en los créditos.

**En borrador**, a la espera de la revisión de oído:

- `besame-mucho` (publicado el 1 de enero de 2027; revisado el mismo día por el usuario; audio comprado en iTunes: Los Panchos, álbum Contigo, 3:05). Suena en F#m, 91 compases, a 121 ppm casi fijas (119 a 123). Cómo se resolvió:
  - el pulso se siguió corchea por corchea. En la primera versión el seguimiento se corrió una corchea a los 22 s y volvió a los 93 s, y de ahí salió un rasgueo equivocado: si un compás «respira» sin que se oiga, primero hay que dudar de la rejilla;
  - los acordes se sacaron por medio compás, con los instrumentos separados (Demucs, en el equipo), y se promediaron entre las partes que se repiten. Se volvieron a comprobar con la rejilla corregida y no cambió ninguno;
  - la cejilla en el 2 (formas de Em, Am y B7) deja los bajos donde están en la grabación;
  - el rasgueo es `BURUQUQU` en toda la canción: el bajo en el 1, el 3 y el 4, con la quinta en el 3 y el 4 (`Q`), y el acorde en el 2 y en las «y». Los golpes son cortos (`corto: 0.6`), como en la grabación;
  - parecido medio en ataques, con la misma rejilla: 0,59; el rasgueo anterior da 0,39. La grabación consigo misma, cuando repite una parte, da entre 0,4 y 0,85;
  - medido pero con menos certeza: el E7 de los Versos 1 y 2 (en el Verso 3 no se distingue y quedó Em) y el C de la Intro;
  - lo que no suena igual: el requinto de la Intro y el Interludio no está, porque es melodía. En Am la grabación sube A, C, E con el pulgar y aquí va de A a E;
  - el Final va a tempo fijo, y en la grabación la voz lo estira a su gusto;
  - el piano es un arreglo propio hecho con los acordes, unos 9 dB por debajo de la guitarra;
  - las maracas siguen lo medido en la grabación: fuerte en los cuatro tiempos, suave entre ellos y una semicorchea antes del 2. En el Final paran a mitad del primer compás, cuando queda la voz. El sonido es sintetizado y va unos 18 dB por debajo de la guitarra (en la grabación, unos 14);
  - los nombres de las partes se eligieron por la estructura;
  - la ficha de iTunes dice «Velazquez»: es Consuelo Velázquez.
