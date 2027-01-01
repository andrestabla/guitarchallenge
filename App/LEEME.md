# Guitar Challenge · aplicación web

Aplicación sin compilación: HTML, CSS y módulos ES. La API está en `api/`, es una función de Vercel y guarda el progreso en Postgres de Neon.

## Abrirla en local

```bash
python3 servir.py      # http://localhost:5173
```

El micrófono solo funciona en `localhost` o con HTTPS. Sin servidor de base de datos, el progreso se guarda en el navegador.

La base de producción es la base `guitarchallenge` del proyecto de Neon proud-dream-11475444, en la
organización propia (no en la integración de Neon de Vercel). Su cadena con pooling va en la variable
`GC_DATABASE_URL` de Vercel, marcada como sensible. `api/_lib/bd.js` la lee primero; `DATABASE_URL` y
`POSTGRES_URL` quedan solo de reserva.

## Probarla con una guitarra real

1. Arriba a la derecha, pulsa «Sin sonido» y elige «Mi guitarra, con el micrófono». Guarda silencio un momento mientras se mide el ruido del lugar.
2. Usa audífonos de cable o baja el parlante. Los audífonos Bluetooth añaden retraso.
3. Antes de los retos con tiempo (pulso, canción, melodía), abre «Lab» y pulsa «Medir latencia» con el parlante cerca del micrófono.

«Lab» muestra lo que oye el motor: la última nota en hercios, los golpes detectados y los umbrales en uso. También trae el código para recuperar el progreso en otro equipo.

«Tomas para calibrar», en el Lab, graba lo que oye el motor mientras haces un reto y lo descarga en el equipo como .wav, con el reto, los cuadros y el resultado de la app adentro. Solo graba cuando se pide ahí, y la toma no se envía a ningún lado: en el uso normal el sonido sigue sin grabarse. `node pruebas/medir-tomas.mjs <carpeta>` repite las tomas con el motor de hoy y marca los falsos rechazos y las falsas aprobaciones.

Los estudiantes solo suenan con el micrófono. Para QA hay un **modo de prueba** oculto, que no aparece en la interfaz: en la consola del navegador, `gc.qa.simular('bien')` (o `'errores'`, `'no'`) hace que la aplicación toque los retos por ti; `gc.qa.modo('errores')` cambia el modo y `gc.qa.salir()` lo apaga.

## Pruebas

```bash
node pruebas/probar.mjs              # motor y comprobadores con guitarra sintetizada (48 y 44,1 kHz)
node pruebas/probar.mjs --rapido     # solo 48 kHz
node pruebas/banco.mjs               # confiabilidad: todos los retos tocados bien y mal en condiciones reales (varios minutos)
node pruebas/probar-progreso.mjs     # guardado del avance en el navegador: sin conexión, servidor caído, dos pestañas, salir
node pruebas/validar-contenido.mjs 1 # contenido del nivel 1 (también 2, 3 y 4)
node pruebas/probar-voicings.mjs     # formas de acordes del buscador
node pruebas/probar-cifrado.mjs      # lector de cifrados y canciones completas del cancionero
node pruebas/probar-tab.mjs          # reparto de la tablatura en líneas, de 320 a 1280 px
node pruebas/probar-videos.mjs       # con red: el video de cada canción existe y se deja incrustar
node --env-file=<archivo> pruebas/probar-soporte.mjs # casos de soporte, con el correo simulado (base local o de pruebas, nunca producción)
node pruebas/medir-tomas.mjs <carpeta> # tomas de guitarra real grabadas en el Lab
```

## Qué está comprobado y qué no

- El motor pasa el banco de pruebas con guitarra sintetizada.
- Los retos se recorrieron en el navegador con el modo de prueba de QA (la aplicación toca por ti).
- `pruebas/banco.mjs` toca los retos que se responden con la guitarra (también nota, técnica, creación y las preguntas con `toca`), y comprueba que la demostración y la práctica de cada lección se pueden completar. En las creaciones, lo artístico lo marca el estudiante: la aplicación solo mide escala, acordes y ritmo.
- Con guitarra real hay una sola prueba: el reto de la 1.05 oyó 26 de 32 golpes a tiempo y 33 de más. Los de más eran los roces del dedo al apoyarse antes de pulsar, y ya no cuentan; falta repetirla con esa guitarra. Los umbrales de `js/comprobadores/` son valores de partida que habrá que calibrar con tomas del Lab (`pruebas/medir-tomas.mjs`).
- El banco sintético incluye condiciones duras: cuarto con eco, ruido y micrófono de celular sin graves (`sala`, `ruido` y `pasaAltos` en `pruebas/sim.mjs`).
- **Roces y voz**: apoyar el dedo o la púa antes de pulsar, y contar en voz alta, no cuentan como golpes de más. Un golpe de más tiene que dejar sonido nuevo en la cuerda 30 a 60 ms después (`sonidoNuevo` y `ROCE` en `js/comprobadores/comun.js`). `pruebas/banco.mjs` toca así todos los retos que se validan tocando, y además desfasado y sin parar, para ver que eso siga sin aprobar.
- **Micrófonos que captan poco**: el detector de golpes se ajusta al nivel de entrada (hasta 16 veces). Con guitarra sintetizada oye todos los golpes con el sonido al 2,5 % del nivel normal.
- **Retraso del equipo**: se mide en cada reto con los clics de la cuenta atrás que vuelven por el micrófono (`js/dsp/retraso.js`). Con audífonos no se oyen y se usa la estimación del navegador, que con Bluetooth puede quedarse corta. Falta medirlo en celulares reales.
- **Guardado del avance**: nada sale de la lista de pendientes hasta que el servidor confirma que lo guardó, y la lección dice siempre en qué va («Guardado en tu cuenta», «Sin conexión: guardado en este equipo»…). Comprobado con `probar-progreso.mjs`, con `probar-cuentas.mjs` y en el navegador contra una base de prueba.
- Acorde rasgueado (`js/dsp/rasgueo.js`): con guitarra sintetizada no rechaza rasgueos limpios y encuentra la cuerda apagada, el traste equivocado y la cuerda con X que suena. Con un micrófono de celular que casi no capta graves, a veces no nota la 6.ª o la 5.ª apagada. Una cuerda cuya nota es la octava de otra más grave del acorde no se puede comprobar sola.
- Límites conocidos:
  - Los patrones de rasgueo no tienen swing.
  - No se validan acentos ni volumen.
  - Tampoco el bajo de un acorde: C y C/G tienen las mismas notas y valen el uno por el otro.
  - En un arpegio muy rápido (la 3.20, con 3,5 notas por segundo), un dedo que golpea la cuerda casi tan fuerte como la nota, en un cuarto con mucho eco, puede dejar el reto en 83 % (pide 85 %).
  - El comprobador de canción no tiene en cuenta la cejilla.
  - No se detecta el trasteo (la cuerda que zumba contra un traste): hace falta grabarlo con guitarra real para modelarlo.
  - En canción y pulso cada golpe del patrón cuenta igual, también las subidas: tocar solo las bajadas no aprueba. Con guitarra sintetizada, las subidas se oyen todas (también con micrófono de celular, eco y ruido), pero una subida muy suave (cada cuerda 9 dB por debajo de la bajada) a veces no se oye, y con un compás de subidas así la 2.01, la 2.03 y la 2.05 quedan en 79 %. En el bambuco (6/8, B_DXDU) el detector oye pocas subidas después de una bajada fuerte; como son 1 de 5 golpes, el reto se aprueba sin ellas. Falta medir las subidas con tomas reales del Lab.
  - Los huecos (`_`, la mano pasa por el aire) se vigilan: un ataque que cae en un hueco es un hueco tocado y se aceptan hasta un 25 % de los huecos.
  - El golpe apagado (`X`) cuenta solo si suena seco: entre 70 y 150 ms después, el sonido tiene que quedar por debajo de la mitad del que había antes. Comprobado con guitarra sintetizada (también con micrófono de celular y eco); falta medirlo con un chasquido real.
  - En canción y pulso se aceptan golpes fuera del patrón hasta un 25 % de los golpes del patrón. Un ataque que cae dentro de la ventana de un golpe ya contado no cuenta como de más: suele ser el mismo sonido oído dos veces (pulsación doble o el clic del parlante en el micrófono). El clic del parlante todavía puede contar como golpe a tiempo si el estudiante no toca: falta medirlo con tomas reales.

## Cancionero

`#/cancionero` junta dos cosas: las canciones completas de dominio público (`js/contenido/canciones/<idioma>.js`, reunidas en `canciones.js`; la lista de trabajo y las descartadas por derechos están en `REPERTORIO.md`), con letra, acordes, partes, ritmo, desplazamiento automático, tono, cejilla y metrónomo, y las piezas del curso (los retos de canción y de melodía). El índice filtra por nivel, por tipo, por idioma de la letra y por tema (infantiles, Navidad, celebraciones, espirituales, del mar, folclor). «Pega tu cifrado» convierte un cifrado copiado de otro sitio en la misma guía. Ese texto se guarda solo en el navegador (`localStorage`, clave `gc-cifrados`, hasta 60 cifrados) y no se envía a ningún lado: la app no publica letras protegidas.

«Tocar conmigo» (`js/ui/acompanante.js`) es un panel flotante que el estudiante abre si quiere: la app toca la canción entera con la guitarra sintetizada, con una cuenta de un compás y el metrónomo si lo quiere, parte por parte (intro, estrofas, coros, coro final). Marca la línea y el acorde que van sonando y lleva la página, dice la parte, el acorde y el que sigue, y muestra la animación del rasgueo con el mismo reloj del sonido. Se pausa, vuelve al inicio, salta a una parte con las fichas de partes y cambia el tempo sin perder el lugar; al transponer o cambiar la cejilla sigue desde donde iba. Los compases salen de `compasesDeHoja` (`js/dsp/cifrado.js`): cada celda entre barras es un compás y cada línea de letra dura `compasesPorLinea` compases. No sincroniza con el video de YouTube: el video es la grabación original, y el acompañante es la guía para tocarla.

Comprobado: el lector pasa `probar-cifrado.mjs` y la guía se revisó en el navegador en escritorio y a 375 px. No comprobado: cifrados reales pegados de cada sitio (solo con ejemplos escritos a mano en su formato) y el desplazamiento en celulares reales.

## Roles y panel de administración

Hay tres roles: **estudiante** (toda cuenta nueva), **profesor** y **administración**.

- `#/admin` es el panel: resumen y analítica propia sin cookies, usuarios (rol, suspensión, cortesías,
  mensajes, notas), contenido de la ruta (ver abajo), mensajes (plantillas con la marca, envíos a grupos y reportes de entrega), planes,
  identidad (colores, logo, pie, aviso global), integraciones (Amazon SES, OpenAI, S3, YouTube Data API y
  las cuatro pasarelas), textos legales con versiones, permisos por rol y bitácora.
- **Contenido** (`#/admin/contenido`): editar cualquier lección con vista previa en vivo, crear lecciones
  nuevas o duplicar una, ocultar y publicar, eliminar (con papelera y restauración), cambiar el orden,
  editar los datos y bloques de cada nivel, subir imágenes a S3, importar y exportar JSON e historial de
  versiones de cada lección. Los archivos de `js/contenido/` no se tocan: el panel guarda una capa encima
  (tabla `contenido`) y «Volver al original» la quita. Quien administra abre las lecciones ocultas como
  vista previa.
- **Soporte** (`#/admin/soporte`): todos los casos y sugerencias, con o sin cuenta. Se filtran y se buscan, se
  responden, se cierran o se abren de nuevo, y se les cambia el tipo o la prioridad; las notas internas no le llegan
  a la persona. El usuario escribe y sigue sus casos en `#/soporte` (pie de página, menú de la cuenta y final de cada
  lección). Cada mensaje suyo se deriva por correo a `proyectos@algoritmot.com` (se cambia en la misma sección). El
  caso se guarda antes de enviar: si el correo falla, el panel lo marca, deja enviarlo de nuevo y la tarea diaria
  reintenta los que iban al equipo. Responder desde el panel deja la respuesta en el caso; responder desde el buzón
  le llega a la persona, pero no queda registrado. La lógica está en `api/_lib/soporte.js`.
  «Registrar un caso» guarda los que llegan por otro medio; a la persona no se le escribe hasta que se le responda.
  **Propuestas de Claude**: una sesión de Claude Code puede proponer la corrección y la respuesta de un caso. Nunca envía
  nada: una persona la revisa y la envía. Se conecta con «Conectar Claude» (crea una clave que se muestra una vez) y, en el
  equipo de la sesión, con `node herramientas/soporte-claude.mjs conectar`; la cabecera de ese archivo explica cómo atiende.
  La sesión solo lee los casos con propuesta pedida, sin apellido, correo, teléfono ni notas internas. Escucha mientras
  esté abierta; si no, la petición espera. La lógica está en `api/_lib/soporte-claude.js`.
- La primera cuenta de administración se activa en `#/admin` con el código de la variable
  `CODIGO_ADMIN`. Funciona solo mientras no exista ninguna; después los roles se asignan en Usuarios.
- `#/profesor` es la vista del profesor: clases con un código de seis letras, avance de cada estudiante
  y mensajes a la clase. Los estudiantes se unen en `#/clases` o con el enlace `#/unirse/CÓDIGO`.

Variables del servidor para esto: `CLAVE_CIFRADO` (32 bytes en base64; cifra los secretos del panel y
firma los enlaces para darse de baja y los de los casos de quien escribe sin cuenta), `CODIGO_ADMIN` y `CRON_SECRET` (protege la tarea diaria
`/api/sitio?r=tarea`, que avisa de aportes por vencer, termina los envíos pendientes
y reintenta los casos de soporte que no llegaron al correo del equipo).

El correo sale por Amazon SES desde `guitarchallenge.org` (DKIM y MAIL FROM `correo.guitarchallenge.org`).
Las entregas, rebotes y quejas llegan por SNS a `/api/correo/eventos` y alimentan los reportes.

