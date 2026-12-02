# Guitar Challenge · De principiante a creativo

Diseño de la plataforma, versión 0.1 (1 de diciembre de 2026). Es una propuesta para discutir: los umbrales y las duraciones son valores de partida y hay que calibrarlos con grabaciones reales.

## 1. La idea en una página

Guitar Challenge es una aplicación de aprendizaje de guitarra 100 % autogestionada. No hay tutor, ni fechas, ni tareas que alguien revise. El estudiante avanza cuando la aplicación comprueba, oyendo su guitarra, que logró lo que pedía el desafío.

- **Cuatro niveles, cuatro insignias**: Cuerda de Bronce, Cuerda de Plata, Cuerda de Oro y Cuerda de Platino.
- **29 desafíos** en total. Cada nivel cierra con un reto de insignia.
- **Un solo ciclo** para todos los desafíos: se enseña, se muestra, se practica, se valida.
- **Sesiones de 15 minutos**. Un desafío cabe en una o dos sesiones.
- **Dos piezas separadas**: el motor (lecciones, práctica y validación) y el contenido (los desafíos, escritos como fichas de datos). Agregar un desafío es agregar una ficha, sin programar.

## 2. El ciclo de cada desafío

| Momento | Qué pasa | Formato | Duración |
|---|---|---|---|
| **Se enseña** | Una sola idea, con un diagrama grande y pocas palabras. | Lámina interactiva, tomada del manual gráfico. | 1 a 2 min |
| **Se muestra** | El estudiante ve y oye el resultado correcto. | Video corto de manos y guitarra, más audio de referencia a velocidad normal y lenta. | 1 min |
| **Se practica** | El estudiante toca con ayuda en vivo. No hay nota ni límite de intentos. | Afinador, metrónomo, diagrama que se ilumina, pista de acompañamiento. | Libre |
| **Se valida** | La aplicación oye la ejecución y decide si aprueba. | Reto corto con criterio fijo y resultado inmediato. | 1 a 2 min |

Si el estudiante no aprueba, la aplicación le dice qué falló (qué cuerda, qué compás, qué golpe) y lo devuelve a la práctica con ese punto resaltado. Nunca hay un «incorrecto» sin explicación.

Los videos de «se muestra» encajan con la regla de marca de Rico Producciones: solo manos, guitarra y espalda, sin rostro.

## 3. El motor de validación: siete comprobadores

Cada desafío se valida con uno de estos siete comprobadores. Cuatro usan el micrófono del celular o del computador.

| Comprobador | Qué comprueba | Cómo lo hace | Micrófono | Confiabilidad esperada |
|---|---|---|---|---|
| **Saber** | Que el estudiante reconoce y lee: partes, diagramas, cifrado, tablatura. | Preguntas sobre la imagen: tocar la parte, armar el diagrama, ordenar. | No | Alta |
| **Oído** | Que distingue lo que suena: mayor o menor, qué progresión. | Suena un ejemplo y el estudiante elige. | No | Alta |
| **Nota** | Que una nota suelta está afinada y suena limpia. Sirve para afinación, melodías, escalas y arpegios. | Detección de altura de una sola nota y de su duración. | Sí | Alta |
| **Acorde** | Que todas las cuerdas del acorde suenan con su nota. | El estudiante toca el acorde cuerda por cuerda y se comprueba cada una con el comprobador Nota. | Sí | Alta |
| **Pulso** | Que los golpes caen a tiempo y en los lugares del patrón. | Detección del ataque de cada golpe y comparación con el metrónomo. | Sí | Alta para el tiempo. No distingue golpe abajo de golpe arriba. |
| **Secuencia** | Que el acorde correcto suena en el compás correcto mientras se rasguea. | Reconocimiento del acorde rasgueado, compás por compás, sobre una pista. | Sí | Media. Es el comprobador más exigente y el primero que hay que probar. |
| **Creación** | Que una pieza propia cumple unas reglas: duración, tonalidad, estructura, coherencia con lo que el estudiante escribió. | El estudiante define su pieza en un editor y luego la toca; se comprueba contra su propia partitura. | Sí | Media. Comprueba que cumple las reglas, no que sea buena. |

### Reglas comunes

- **Intentos ilimitados.** El resultado que cuenta es el mejor.
- **Púas en lugar de estrellas.** Cada desafío da de una a tres púas: una por aprobar, dos por hacerlo bien, tres por hacerlo excelente.
- **Prueba de sonido antes del primer desafío con micrófono.** La aplicación pide permiso, mide el ruido del lugar y confirma que oye la guitarra.
- **El análisis ocurre en el dispositivo.** El sonido no se envía a ningún servidor. Solo se guarda una grabación cuando el estudiante decide guardar su pieza en el nivel Platino.

### Límites que conviene aceptar desde ya

- El comprobador Acorde funciona cuerda por cuerda. Es más lento que rasguear, pero le enseña al estudiante a oír qué cuerda está apagada.
- La dirección del rasgueo no se valida. Se valida que el golpe suene donde va y que haya silencio donde la mano pasa por el aire.
- La postura no se valida con cámara. Se valida con preguntas sobre imágenes.
- La creatividad no se califica. En Platino la aplicación comprueba que el estudiante toca, a tiempo, lo que él mismo compuso.

## 4. Mapa de niveles

| Nivel | Insignia | Lema | Al terminar, el estudiante… | Desafíos | Duración estimada |
|---|---|---|---|---|---|
| 1 | **Cuerda de Bronce** | Suena limpio | afina, se sienta bien, lee diagramas y toca dos acordes en pulso. | 7 | 2 semanas |
| 2 | **Cuerda de Plata** | Acompaña | toca ocho acordes, cambia a tiempo y acompaña una progresión con tres rasgueos. | 7 | 4 semanas |
| 3 | **Cuerda de Oro** | Interpreta | lee tablatura, arpegia, toca cejillas, maneja el volumen y toca una canción completa. | 8 | 5 semanas |
| 4 | **Cuerda de Platino** | Crea | entiende la tonalidad, improvisa con cinco notas y compone, toca y graba su propia pieza. | 7 | 5 semanas |

Las duraciones suponen 15 minutos diarios y son una estimación inicial.

## 5. Desafíos por nivel

### Nivel 1 · Cuerda de Bronce · Suena limpio

| N.º | Desafío | Comprobador | Criterio para aprobar |
|---|---|---|---|
| 1.1 | Conoce tu guitarra | Saber | Ubica 9 de las 11 partes en el dibujo. |
| 1.2 | Siéntate y sostenla | Saber | Detecta el error de postura en 4 de 5 imágenes. |
| 1.3 | Afina las seis cuerdas | Nota | Las seis cuerdas a ±15 cents, sostenidas un segundo cada una. |
| 1.4 | Pisa limpio | Nota | Seis notas pisadas en las cuerdas 1.ª y 2.ª, afinadas y sonando al menos un segundo. |
| 1.5 | Lee un diagrama de acorde | Saber | Responde bien 5 de 6 lecturas de diagrama. |
| 1.6 | Mi menor y La menor | Acorde | Los dos acordes limpios, cuerda por cuerda, dos veces seguidas. |
| 1.7 | **Reto de insignia: dos acordes en pulso** | Secuencia | Mi menor y La menor, un compás cada uno, cuatro golpes abajo a 60 pulsos por minuto durante 8 compases. 80 % de los golpes a tiempo y acorde correcto en 6 de 8 compases. |

### Nivel 2 · Cuerda de Plata · Acompaña

| N.º | Desafío | Comprobador | Criterio para aprobar |
|---|---|---|---|
| 2.1 | Do, Sol y Re | Acorde | Los tres acordes limpios, cada uno armado en menos de 5 segundos. |
| 2.2 | La, Mi y Re menor | Acorde | Los tres acordes limpios, cada uno armado en menos de 5 segundos. |
| 2.3 | Cambios en un minuto | Secuencia | 20 cambios limpios en 60 segundos en tres parejas: La menor–Do, Sol–Re y Mi menor–Sol. |
| 2.4 | Abajo y arriba | Pulso | Corcheas a 70 pulsos por minuto durante 4 compases, 80 % a tiempo. |
| 2.5 | El comodín | Pulso | El patrón abajo, abajo-arriba, arriba-abajo-arriba a 76 pulsos por minuto: golpes en sus seis lugares y silencio en los dos de aire, 80 % en 4 compases. |
| 2.6 | El cifrado | Saber | Traduce 9 de 10 acordes entre nombre y letra (Sol = G, La menor = Am). |
| 2.7 | **Reto de insignia: cuatro acordes con el comodín** | Secuencia | Sol, Re, Mi menor y Do sobre una pista a 80 pulsos por minuto, dos vueltas. 80 % de los golpes a tiempo y acorde correcto en 7 de 8 compases. |

### Nivel 3 · Cuerda de Oro · Interpreta

| N.º | Desafío | Comprobador | Criterio para aprobar |
|---|---|---|---|
| 3.1 | Lee tablatura | Nota | Himno a la alegría a 72 pulsos por minuto: 13 de 15 notas correctas, en orden y a tiempo. |
| 3.2 | Arpegio con pulgar, índice, medio y anular | Nota | El orden de cuerdas correcto sobre La menor y Do durante 4 compases, 85 %. |
| 3.3 | La escala de cinco notas | Nota | Pentatónica menor de La, subir y bajar a 60 pulsos por minuto con máximo dos errores. |
| 3.4 | Primera cejilla: Fa y Si menor | Acorde | Cada acorde con al menos 5 cuerdas limpias. |
| 3.5 | Fuerte, suave y silencio | Pulso | Cuatro compases suaves y cuatro fuertes con diferencia clara de volumen, y los silencios en su lugar. |
| 3.6 | Mayor o menor de oído | Oído | Acierta 8 de 10 acordes. |
| 3.7 | El capo y el cambio de tono | Saber | Responde bien 4 de 5 preguntas de transporte. |
| 3.8 | **Reto de insignia: una canción completa** | Secuencia | Introducción arpegiada, estrofa, coro con rasgueo y final sobre la pista, con 85 % de acierto. |

### Nivel 4 · Cuerda de Platino · Crea

| N.º | Desafío | Comprobador | Criterio para aprobar |
|---|---|---|---|
| 4.1 | La familia de acordes | Saber | Arma la familia de Sol y la de Do sin errores. |
| 4.2 | Progresiones con carácter | Oído | Reconoce de oído 4 de 5 progresiones. |
| 4.3 | Tu propio rasgueo | Creación | Escribe un patrón en el editor y lo toca a tiempo durante 4 compases, 80 %. |
| 4.4 | Improvisa con cinco notas | Creación | 16 compases sobre una pista en La menor: 85 % de las notas dentro de la escala, al menos cuatro notas distintas y frases separadas por silencios. |
| 4.5 | Pregunta y respuesta | Creación | Responde cuatro frases de la aplicación con frases propias del mismo largo que terminen en la nota principal. |
| 4.6 | Arma tu canción | Creación | Elige tonalidad y escribe estrofa y coro en el editor: tres secciones como mínimo y acordes de la familia. |
| 4.7 | **Reto de insignia: tu pieza** | Creación | Toca y graba su pieza, de un minuto o más, con 80 % de acierto frente a su propia partitura. La grabación queda en su portafolio. |

## 6. Reglas de avance

- Dentro de un nivel, los desafíos se abren en orden.
- La insignia se gana al aprobar todos los desafíos del nivel, incluido el reto de insignia.
- Una **prueba de ubicación** permite a quien ya toca saltar niveles: consiste en aprobar el reto de insignia del nivel que quiere saltar.
- La **racha** cuenta los días seguidos con al menos una sesión de 15 minutos.
- Las púas no bloquean el avance. Sirven para volver y mejorar.

## 7. El contenido como datos: la ficha de desafío

Cada desafío es una ficha. El motor la lee y arma las cuatro pantallas del ciclo. Así se pueden agregar desafíos, canciones o niveles enteros sin tocar el motor.

```yaml
id: 1.3
nivel: bronce
titulo: Afina las seis cuerdas
resultado: Afina su guitarra con el afinador de la aplicación.
ensena:
  lamina: manual/leccion-03-cuerdas-y-afinacion
muestra:
  video: manos-y-clavijero-40s        # sin rostro
  audio_referencia: [E2, A2, D3, G3, B3, E4]
practica:
  herramienta: afinador
  limite: ninguno
valida:
  comprobador: nota
  objetivos: [E2, A2, D3, G3, B3, E4]
  tolerancia_cents: 15
  sostenido_s: 1.0
  aprueba: 6 de 6
  puas:
    1: 6 de 6
    2: 6 de 6 en menos de 90 s
    3: 6 de 6 a ±5 cents
si_falla: Muestra qué cuerda quedó alta o baja y vuelve al afinador.
```

## 8. Piezas de la plataforma

| Pieza | Qué hace |
|---|---|
| **Motor de lecciones** | Lee la ficha y presenta los cuatro momentos del ciclo. |
| **Motor de audio** | Oye la guitarra en el dispositivo y entrega notas, ataques y acordes a los comprobadores. También genera los sonidos de referencia, el metrónomo y las pistas. |
| **Comprobadores** | Los siete de la sección 3. Cada uno recibe la ficha y lo que oyó el motor de audio, y devuelve aprobado o no, las púas y qué falló. |
| **Progreso** | Guarda desafíos aprobados, púas, insignias, racha y portafolio. |
| **Biblioteca de contenido** | Las fichas, las láminas, los videos y las pistas. |

## 9. Lo que ya existe

El manual gráfico «Guitarra desde cero» (`Manual/`) cubre casi todo el «se enseña» de los dos primeros niveles:

| Manual | Desafíos |
|---|---|
| Lecciones 1 a 5 | 1.1 a 1.6 |
| Lecciones 6, 7, 8 y 10 | 2.1 a 2.7 |
| Lección 9, tablatura | 3.1 |
| Plan de quince minutos al día | Rutina diaria y racha |

El manual ya genera en el navegador los sonidos de referencia de cuerdas, acordes y rasgueos. Ese código sirve de base para el «se muestra» y para el metrónomo.

## 10. Decisiones pendientes

1. **Tipo de aplicación.** Recomendación: empezar como aplicación web instalable, que funciona igual en celular y computador y permite usar el micrófono. Las tiendas de aplicaciones pueden venir después.
2. **Repertorio.** Recomendación: usar canciones propias de Rico Producciones («Amor del bueno», «Así como yo») en los retos de insignia de Oro, junto con melodías de dominio público. No hay licencias que pagar y el curso promueve el catálogo.
3. **Cuentas y cobro.** Si el progreso se guarda solo en el dispositivo o en una cuenta, y si la plataforma es gratuita, de pago único o por suscripción.
4. **Guitarra.** Si se acepta solo guitarra acústica y clásica, o también eléctrica.

## 11. Siguiente paso recomendado

Construir un **prototipo del motor de validación** con tres desafíos de Bronce: 1.3 (Nota), 1.6 (Acorde) y 1.7 (Secuencia). Todo el diseño depende de que el micrófono reconozca bien la guitarra, y el reto 1.7 usa el comprobador menos seguro. Si funciona con una guitarra real en una habitación normal, el resto del curso es producción de contenido.
