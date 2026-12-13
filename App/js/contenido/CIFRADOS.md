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
- **Descripción**: artista y autores, «cifrado del equipo de Guitar Challenge, sin letra», el enlace al video oficial y el de `guitarchallenge.org/#/cancionero/cifrado/<slug>`. Así el Short lleva tráfico al cancionero y las visitas de esa ruta miden la demanda.
- **Content ID**: una progresión sola no suele coincidir con la grabación, pero si llega un reclamo se anota en la bitácora del canal y no se disputa sin revisarlo con el usuario.

Las reglas de los Shorts viven en la skill `contenido-canal-gc`, que hoy dice «nunca una canción protegida». Hay que actualizarla desde la sesión principal (las sesiones laterales no escriben en `.claude/`).

## Las cinco de muestra (aprobadas el 13 de diciembre de 2026)

El usuario aprobó la lista. Faltan los acordes: hace falta el audio de cada una, de una fuente legal (paso 1 de arriba). Ningún agente los escribe de memoria, porque lo que «recuerda» un modelo sale de los sitios de cifrados. El video es el oficial: el canal del artista o el de su sello (`VEVO` o `- Topic`). Se comprobó con el oEmbed de YouTube que existe, es público y se deja incrustar.

| # | slug | Canción | Artista | Autores | Género | Video oficial (canal) |
|---|---|---|---|---|---|---|
| 1 | `lamento-boliviano` | Lamento boliviano | Enanitos Verdes (1994) | Natalio Faingold y Raúl Federico Gómez «Dimi Bass» (Alcohol Etílico, años 80) | rock-es | https://youtu.be/hReAuaAuJOE (EnanitosVerdesVEVO) |
| 2 | `rayando-el-sol` | Rayando el sol | Maná (1990) | Fher Olvera y Alex González | rock-es | https://youtu.be/8lbsQyMhMT8 (OficialMana) |
| 3 | `antologia` | Antología | Shakira (1995) | Shakira y Luis Fernando Ochoa | balada | https://youtu.be/pWgVRK_Ggww (shakiraVEVO) |
| 4 | `eres` | Eres | Café Tacvba (2003) | Emmanuel del Real | balada | https://youtu.be/98Akpf1ph2o (CafeTacubaVEVO) |
| 5 | `besame-mucho` | Bésame mucho | Trío Los Panchos | Consuelo Velázquez (1940) | bolero | https://youtu.be/kjYyblq-hX4 (Los Panchos - Topic) |

Notas para quien transcribe:

- **Antología** no tiene video de estudio: el oficial de shakiraVEVO es en vivo. El tono y el tempo pueden no ser los del disco. Se transcribe la versión del video, porque los minutos de cada parte son de ese video.
- **Bésame mucho** es de 1940 y no tiene un video oficial de su autora. Se toma la grabación de Los Panchos que publica su sello (canal Topic, solo audio con portada).
- **Autores**: los de Antología salen de listas de Wikipedia que no coinciden del todo. Confírmalos en los créditos del disco o en la sociedad de autores (SAYCO, SACM) antes de publicar.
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

Ninguno todavía. `ejemplo-del-formato` es la plantilla (borrador, sin canción real).
