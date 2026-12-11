# Repertorio del cancionero

Lista de trabajo del agente que suma canciones completas a `canciones/<idioma>.js`. Cada vuelta toma las primeras pendientes, las escribe y las pasa a «Hechas». La regla de derechos está en `ESQUEMA.md` (Reglas de contenido): solo dominio público, letra **y** música, y la versión concreta de la letra también libre. Ante la duda, a «Descartadas» con el motivo.

Los arreglos de acordes se escriben aquí desde la melodía; nunca se copian de LaCuerda, Cifra Club ni otros sitios de cifrados.

## Videos

Cada canción lleva `video` (YouTube o Vimeo) con una interpretación clara y completa, cercana a la letra y al tono de la guía, de un canal oficial o confiable (coros, orquestas, sellos, canales infantiles conocidos). Nada de karaokes con otra letra. Se comprueba con `node pruebas/probar-videos.mjs`; si no hay uno bueno, la canción queda sin video. Se alterna una tanda de videos (unas 20) con una de canciones nuevas, y cada canción nueva entra ya con su video.

- Tanda de videos 1: las 20 primeras de `es.js` (de «La cucaracha» a «Las golondrinas»). 20 de 20 sirven.
- Tanda 24 (canciones nuevas con video): video para las 10 de las tandas 22 y 23 y para Alhama. Sin video bueno por ahora: Fontefrida (solo hay un popurrí de Amancio Prada), Misa de amor (solo recitada), Mis arreos y Don Rodrigo (no hay grabación cantada de este texto).
- Tanda de videos 2: 20 más de `es.js` (de «El barquito chiquitito» a «A la rurru, niño»): CantaJuego, Pica-Pica, Marta Gómez, Codiscos (Canticuentos), Flor Silvestre, Amadeus Chamber Choir, LooLoo, guiainfantil… 51 de 51 sirven.
- Tanda 25 (canciones nuevas con video): Estaba la Catalina (Canciones Populares), Los peregrinitos (Raphael, canal oficial), Nana de Sevilla (García Lorca y La Argentinita, 1931, canal oficial), Ya se van los pastores (Joaquín Díaz, canal oficial) y Romance de la infantina (El Cantar Viejo, canal oficial). 56 de 56 sirven.
- Tanda de videos 3: 20 más de `es.js` (de «Campana sobre campana» a «Pase misí»): Discos Fuentes (Niños Cantores de Navidad), Coro La Trepa, Codiscos y Mundo Canticuentos, Joaquín Díaz, García Lorca y La Argentinita, Candeal, Cantoalegre, Canti Rondas, CantaJuego, Plim Plim, guiainfantil, Juan D y Beatriz… «La paloma» la canta el barítono Guillermo Ruiz (canal propio). 76 de 76 sirven; quedan 23 de `es.js` sin video.
- `compasesPorLinea` (para «Tocar conmigo»): se pone solo donde la melodía no ocupa los compases por omisión (4 en 3/4, 2 en 4/4). Va en 63 canciones: 45 de `es.js` (27 en 3/4 con 2 compases por verso y 18 rondas rápidas en 4/4 con 1), 7 de `en.js`, 6 de `pt.js` y 4 de `fr.js`. Las de versos largos en 3/4 (Noche de paz, Las golondrinas, Señora Santa Ana…) y las de melodía en negras (Martinillo, Twinkle, Frère Jacques…) se quedan con el valor por omisión. Al corro de la patata, A la rueda, rueda y Pirulito que bate bate también, porque con 1 tendrían menos de 8 compases.
- Tanda 26 (canciones nuevas con video): Romance de doña Alda (Sociedad Coral Polifónica de Pontevedra, canal oficial), Romance de Rosafresca (Amancio Prada, canal oficial) y Romance de Durandarte (Ana María Ruimonte, la versión de Luis de Milán). La hija del rey de Francia queda sin video: no hay uno bueno. 79 de 79 sirven.
- Tanda de videos 4: 16 más de `es.js`. Fuentes: Jordi Savall, CantaJuego (canal oficial), Canti Rondas, Toy Cantando, Alalumbre Folk, Cecilia Echenique, Pro Musica Niños Rosario, José-Luis Orozco (Smithsonian Folkways), El Coro Infantil, Emilio Villalba (La Dézima Musa), García Lorca y La Argentinita, Gabriel Calvo y VideoKidsTV. 95 de 95 sirven.
- Sin video bueno en `es.js` (8): «Chocolate, molinillo» (los videos son de «El patio de mi casa», otra canción), «Agua de limones», «Tin Marín» y cinco romances (Fontefrida, Misa de amor, Mis arreos, Don Rodrigo, Hija del rey de Francia).
- Tanda de videos 5: todas las de `en.js` (43), `pt.js` (11) y `fr.js` (9). Inglés: Louis Armstrong, Tabernacle Choir, King's College, The Irish Rovers, Fisk Jubilee Singers, Mahalia Jackson, Burl Ives, Michael Martin Murphey, Dougie MacLean, The Dubliners, The Longest Johns, Karla Bonoff, Playing For Change, Mitch Miller y, para las infantiles, Super Simple Songs, The Countdown Kids, Cedarmont Kids y Little Baby Bum. Portugués: Galinha Pintadinha, Palavra Cantada, Bob Zoom, Os Pequerruchos y Tiquequê. Francés: Comptines et chansons, Didier Jeunesse, Les Patapons, Clipounets y Les Amis de Boubi. «She'll Be Coming 'Round the Mountain» va con Rock 'N Learn porque el video del British Council no se deja insertar. 158 de 158 sirven.
- Quedan sin video solo 8 de `es.js` (ver arriba).

## «Tocar conmigo» igual que el video

Con cada video se miden la afinación, el tono, el pulso y los ataques. Se baja solo el audio, en el disco externo, y se borra al terminar. Con esas medidas se ajustan `tono`, `capo`, `bpm` y `patron` para que el acompañamiento suene en el mismo tono y a la misma velocidad. Las herramientas están en `/Volumes/EAlgoritmoT/Temporales/guitar-challenge/medir-videos/`: `analizar.py`, `alinear.py`, `proponer.mjs` y `aplicar.mjs`.

- **Tono.** El tono sale de tres medidas: el croma medio, el histograma de acordes con el acorde final, y la hoja completa alineada pulso a pulso contra el audio en los 12 desplazamientos. Se aplica cuando las medidas coinciden con margen. La melodía cantada (pyin con Krumhansl) se probó y se descartó, porque confunde la tónica con la dominante.
- **Formas de acordes.** Se eligen formas abiertas más una cejilla de 0 a 7, con la menor dificultad posible:
  - En nivel 1 solo se usan acordes de nivel 1.
  - Se evitan los acordes con cejilla. Por ejemplo, para que suene en C se toca en A con cejilla 3, en lugar de tocar G con F.
- **Consejos.** Al cambiar las formas se transponen también los acordes que nombran los consejos. Las indicaciones de digitación se reescribieron a mano.
- **Videos cambiados.** Seis canciones tenían videos que no dejaban saber el tono, y se les puso uno más claro donde las tres medidas coinciden:
  - De colores: Magdalena Fleitas.
  - Arrorró mi niño: Leoncito Alado.
  - Los pollitos dicen: Gallina Pintadita.
  - El puente está quebrado: Marta Gómez.
  - Pajarito que cantas: Leoncito Alado.
  - O Come All Ye Faithful: Tabernacle Choir.
  
  Además, Estaba la pájara pinta se quedó con el video de toycantando, porque el de Joaquín Díaz (Topic) no se reproduce.
- **Nivel 2.** Los romances de la infantina y de doña Alda pasan a nivel 2, con Em, D, Am y B7 y cejilla. Es la única forma de llegar al tono del video.
- **Pulso.** Se toma el pulso medido, escogiendo entre la mitad y el doble el más cercano a la guía. Se usa el pulso medido tal cual cuando la guía se alejaba mucho de él.
- **Rasgueo.** El patrón solo se cambia cuando el video casi no tiene ataques entre pulsos (pasa a negras). El rasgueo exacto de un coro o de una producción infantil no se puede medir.
- **Compás compuesto.** En siete videos los golpes caen en 0, 1/3 y 2/3 del pulso y casi nunca a la mitad: no es swing, es compás compuesto. Esas canciones pasan a 6/8, con el pulso medido como negra con puntillo y el patrón `DDUDDU` (`BRRBRR` en La cucaracha): La loba parda, Romance de la infantina, London Bridge, Teresinha de Jesus, Pirulito que bate bate y Capelinha de melão van con 2 compases por verso, unas dos sílabas por pulso. La cucaracha va con 3, que es el mismo largo de verso que tenía. Para elegir el largo de verso se cruzaron la alineación con el audio, la duración del video y las sílabas por verso. Con el cambio, las siete encajan mejor con su video. La medida está en `swing.py`.
- **Tono dudoso, resuelto.** En nueve canciones la alineación no dio un tono seguro: casi siempre dudaba entre la tónica y la dominante. Se desempató con señales que no confunden esas dos:
  - la nota que distingue una escala de la vecina (por ejemplo F frente a F♯ para C frente a G);
  - el tono por tramos de 8 a 20 s, para ver si el video modula;
  - los acordes reconocidos pulso a pulso;
  - la última nota larga cantada.

  Las medidas están en `desempatar.py`, `desempatar2.py`, `perfil.py`, `variantes*.py` y `ventanas.py`. Resultado:
  - **Confirmadas en C:** El farolero y El juego chirimbolo (hay F y no F♯, y la alineación ya daba C).
  - **Cambio de tono:**
    - Tengo, tengo, tengo pasa a D con A7 (hay C♯ y casi no hay C).
    - Alhama pasa a Am con G y E: hay F natural y G♯, y lo confirman el E mayor del video y la nota final.
  - **Modo menor, como el video:**
    - O cravo brigou com a rosa pasa a Am con E7: el video canta la versión en menor y termina con la sensible.
    - Teresinha de Jesus pasa a Dm con Am: el video va en re menor natural, sin C♯, así que la dominante es menor.
  - **Durandarte** se oye en la versión de Luis de Milán, con la tónica en A mayor (hay C♯ y casi no C). Se rearmonizó con A, D y E. Las cuatro grabaciones de Milán que se midieron tienen la tónica mayor: la hoja en Am no correspondía a esa música.
  - **Videos cambiados:**
    - Silent Night: el video anterior subía de tono en cada estrofa (A♭, C y E). Ahora va con «Christmas Songs and Carols – Love to Sing», que se queda en B♭ todo el tiempo: formas de G, cejilla 3, 98 ppm. Su letra coincide en un 98 % con la hoja, comparada por palabras con los subtítulos.
    - Juan Pequeño baila: el video de CantaJuego sube un semitono cada 40 s (F, F♯, G y A♭), y eso no se puede seguir con formas abiertas. Ahora va con VideoKidsTV, que tiene seis vueltas de 8 compases y sube un tono una sola vez, en la cuarta («Con el codo»). La hoja va con cejilla 2: C y G las tres primeras vueltas, y D y A desde el codo. Suena en D y luego en E, a 138 ppm. Ese video no tiene subtítulos: la letra no se pudo comparar, pero la forma (intro, seis vueltas y la duración) coincide.

## Pendientes

### Español
- Fum, fum, fum — villancico tradicional catalán (versión en español tradicional)
- Antón tiruriruriru — villancico tradicional
- Velo qué bonito — arrullo tradicional del Pacífico colombiano
- Lunes antes de almorzar, Arroyo claro, Cinco ratoncitos — rondas que se tienen por tradicionales; falta una fuente con el texto y el origen
- La Tarara — tradicional (España); solo estrofas anteriores a la versión de García Lorca (m. 1936)
- La bayamesa — Céspedes y Fornaris (1851)
- La llorona — tradicional (México); usar solo coplas anteriores a la versión de Henestrosa (1941)
- La guaneña — bambuco tradicional (Nariño, Colombia); confirmar anonimato
- Yo tenía diez perritos — anónima, pero no hay un texto estándar: la versión de Wikipedia cita fuentes de 1996 y 2017 (adaptación moderna, sin la rima «nieve/nueve»). Buscar una versión tradicional documentada (cancionero anterior a 1950)
- Mariposita («Mariposita está en la cocina») — ronda que se tiene por tradicional colombiana; no encontré fuente que confirme el origen
- La Sandunga — letra atribuida a Máximo Ramón Ortiz (1816–1855), música de origen incierto; falta fijar el texto estándar y la armonía

### Inglés
- Michael, Row the Boat Ashore — espiritual tradicional; usar solo estrofas de *Slave Songs of the United States* (1867): las de «milk and honey» pueden venir del arreglo de los Highwaymen (1960)
- This Little Light of Mine — confirmar (se atribuye a Harry Dixon Loes, m. 1965)
- Old Folks at Home y My Old Kentucky Home — Stephen Foster: la letra original es de minstrel, con lenguaje racista; no se publica tal cual y las letras corregidas son recientes. No entran por ahora.
- Molly Malone — atribuida a James Yorkston (1883)
- Wellerman — saloma tradicional de Nueva Zelanda
- House of the Rising Sun — tradicional (solo la letra tradicional)
- O Christmas Tree — tradicional alemana (letra inglesa tradicional)
- Old MacDonald Had a Farm — tradicional; la forma con «E-I-E-I-O» se publicó en 1917: confirmar que no hay autor
- Long, Long Ago — Thomas Haynes Bayly (m. 1839); verificar las tres estrofas
- Jeanie with the Light Brown Hair — Stephen Foster (1854); no es de minstrel; lleva F (nivel 2)
- The Erie Canal («Low Bridge») — Thomas S. Allen (1905, m. 1919); verificar las estrofas

### Portugués, francés, italiano y otros
- Il pleut, il pleut, bergère — Fabre d'Églantine (m. 1794) y Simon; verificar todas las estrofas
- Atirei o pau no gato — tradicional (Brasil); la letra tradicional celebra maltratar un gato: valorar si conviene
- Asa branca — NO: Luiz Gonzaga (m. 1989). Ver descartadas.
- Il était une bergère — tradicional (Francia); la historia incluye matar al gato: valorar
- Cadet Rousselle — tradicional (Francia, 1792); verificar las estrofas en una fuente fiable
- Santa Lucia — música de Teodoro Cottrau (m. 1879, publicada en 1849); versión italiana de Enrico Cossovich (m. 1911). Derechos en regla; falta un texto limpio de las estrofas 4 a 6 (Wikipedia en italiano las muestra rotas y Wikisource no la tiene)
- Funiculì, funiculà — Peppino Turco (m. 1903) y Luigi Denza (m. 1922): derechos en regla. Falta un texto napolitano con fuente (Wikipedia en italiano lo publica sin citar fuente)
- O sole mio — NO hasta confirmar: Capurro (m. 1920) y Di Capua (m. 1917), pero Mazzucchi reclamó coautoría (m. 1972)
- Bella ciao — confirmar (origen discutido, primera documentación tras 1945)

## Hechas

Cada canción lleva un `tema` de `TEMAS` (canciones.js); al sumar una, elige el que mejor la ubica en el índice.

| Canción | Fuente | Por qué es de dominio público | Tanda |
|---|---|---|---|
| La cucaracha | Tradicional (México) | Corrido anónimo, coplas de la Revolución | inicial |
| De colores | Tradicional (España y América) | Canción popular anónima | inicial |
| Las mañanitas | Tradicional (México) | Anónima, versión tradicional | inicial |
| Noche de paz | Gruber y Mohr (1818) | Autores m. 1863 y 1848; letra en español tradicional | inicial |
| Cumpleaños feliz | Mildred y Patty Hill | **Por revisar**: Patty Hill murió en 1946 (menos de 100 años) | inicial |
| When the Saints Go Marching In | Espiritual tradicional | Anónimo | inicial |
| Oh! Susanna | Stephen Foster (1848) | Foster m. 1864 | inicial |
| Amazing Grace | John Newton (1779), «New Britain» (1835) | Newton m. 1807; melodía anónima | inicial |
| Drunken Sailor | Saloma tradicional | Anónima, siglo XIX | inicial |
| Los peces en el río | Villancico tradicional (España) | Anónimo, tradición oral (s. XVIII–XIX). La atribución a Muñoz y Pabón y Gomis es una confusión con «A la nanita nana» | 1 |
| Ande, ande, ande (La marimorena) | Villancico tradicional (España) | Anónimo | 1 |
| Arroz con leche | Tradicional | Ronda anónima | 1 |
| La víbora de la mar | Tradicional (México) | Ronda anónima | 1 |
| Mambrú se fue a la guerra | Tradicional (de «Malbrough», s. XVIII) | Anónima; versión española de tradición oral | 1 |
| Estaba la pájara pinta | Tradicional | Ronda anónima | 1 |
| La bamba | Son jarocho tradicional | Coplas tradicionales; no se usa nada propio de la versión de Ritchie Valens (1958) | 1 |
| Hacia Belén va una burra | Villancico tradicional (España) | Anónimo | 2 |
| Doña Blanca | Ronda tradicional (México) | Anónima | 2 |
| Un elefante se balanceaba | Tradicional | Anónima | 2 |
| El patio de mi casa | Ronda tradicional (España) | Anónima | 2 |
| Tengo una muñeca vestida de azul | Tradicional | Anónima | 2 |
| Al pasar la barca | Ronda tradicional (España) | Anónima | 2 |
| Que llueva, que llueva | Tradicional (España) | Anónima | 2 |
| Las golondrinas | Narciso Serradell (1862), letra de Niceto de Zamacois | Serradell m. 1910; Zamacois m. 1885 (tradujo un poema atribuido a Aben Humeya). Fuente: Wikipedia, «La golondrina» | 3 |
| El barquito chiquitito | Tradicional (España) | Anónima | 3 |
| Cucú, cantaba la rana | Tradicional (España) | Anónima | 3 |
| Juguemos en el bosque | Ronda tradicional | Anónima | 3 |
| Swing Low, Sweet Chariot | Espiritual tradicional | Wallace Willis (m. hacia 1880); difundido por los Fisk Jubilee Singers en 1871 | 3 |
| He's Got the Whole World in His Hands | Espiritual tradicional | Anónimo; solo estrofas de tradición oral | 3 |
| Oh My Darling, Clementine | Tradicional (EE. UU.) | Publicada en 1884 (Percy Montrose / Barker Bradford), autores del siglo XIX | 3 |
| Aserrín, aserrán | Tradicional · versión de J. A. Silva | Rima anónima; Silva la recoge en 1894 y murió en 1896 | 4 |
| Arrorró, mi niño | Canción de cuna tradicional | Anónima | 4 |
| Camptown Races | Stephen Foster (1850) | Foster m. 1864 | 4 |
| Home on the Range | Higley (1872) y Kelley | Higley m. 1911; Kelley m. 1905 | 4 |
| Red River Valley | Tradicional (hacia 1870) | Anónima | 4 |
| Auld Lang Syne | Robert Burns (1788), melodía tradicional | Burns m. 1796 | 4 |
| Jingle Bells | James Lord Pierpont (1857) | Pierpont m. 1893 | 4 |
| Los pollitos dicen | Ismael Parraguez (Chile, hacia 1907) | Parraguez m. 1917 (Wikipedia, «Ismael Parraguez»; Dartmouth Folklore Archive) | 5 |
| Joy to the World | Isaac Watts (1719), Lowell Mason (1839) | Watts m. 1748; Mason m. 1872 | 5 |
| We Wish You a Merry Christmas | Villancico tradicional inglés | Anónimo | 5 |
| Down by the Riverside | Espiritual tradicional | Anónimo; publicado en 1918 | 5 |
| Beautiful Dreamer | Stephen Foster (1864) | Foster m. 1864 | 5 |
| Hard Times Come Again No More | Stephen Foster (1854) | Foster m. 1864 | 5 |
| Scarborough Fair | Balada tradicional inglesa | Letra y melodía de tradición oral; no se usa nada del arreglo de Simon & Garfunkel (1966) | 6 |
| The Water Is Wide | Tradicional (versión de Cecil Sharp, 1906) | Anónima; Sharp m. 1924 | 6 |
| Ciranda, cirandinha | Ronda tradicional (Brasil) | Anónima | 6 |
| Escravos de Jó | Juego de ronda tradicional (Brasil) | Anónimo | 6 |
| Frère Jacques | Tradicional (Francia, s. XVIII) | Anónima | 6 |
| Au clair de la lune | Tradicional (Francia, s. XVIII) | Anónima | 6 |
| Sur le pont d'Avignon | Tradicional (Francia) | Anónima | 6 |
| Silent Night | Gruber y Mohr (1818), versión inglesa de J. F. Young (1859) | Young m. 1885 | 7 |
| Greensleeves | Balada tradicional inglesa (1580) | Anónima | 7 |
| The Wild Rover | Tradicional (Irlanda y Escocia) | Anónima | 7 |
| She'll Be Coming 'Round the Mountain | Tradicional (EE. UU.) | Anónima | 7 |
| À la claire fontaine | Tradicional (Francia y Quebec) | Anónima | 7 |
| Peixe vivo | Tradicional (Minas Gerais) | Anónima | 7 |
| Marcha, soldado | Tradicional (Brasil) | Anónima | 7 |
| Señora Santana | Canción de cuna tradicional (España y México) | Anónima | 8 |
| Naranja dulce | Ronda tradicional (México) | Anónima | 8 |
| Shenandoah | Saloma tradicional (EE. UU.) | Anónima | 8 |
| O Come, All Ye Faithful | Wade (hacia 1743), versión de Oakeley (1841) | Wade m. 1786; Oakeley m. 1880 | 8 |
| Hark! The Herald Angels Sing | Wesley (1739), Mendelssohn (1840), Cummings (1855) | Wesley m. 1788; Mendelssohn m. 1847; Cummings m. 1915 | 8 |
| God Rest Ye Merry, Gentlemen | Villancico tradicional inglés | Anónimo | 8 |
| La Valentina | Corrido tradicional (México) | Anónimo, de la Revolución | 9 |
| El cocherito, leré | Canción de comba tradicional (España) | Anónima | 9 |
| Debajo de un botón | Canción infantil tradicional | Anónima | 9 |
| Nobody Knows the Trouble I've Seen | Espiritual tradicional (*Slave Songs of the United States*, 1867) | Anónimo | 9 |
| Leave Her, Johnny | Saloma tradicional | Anónima | 9 |
| Twinkle, Twinkle, Little Star | Jane Taylor (1806), melodía francesa tradicional (1761) | Taylor m. 1824; melodía anónima | 9 |
| Teresinha de Jesus | Ronda tradicional (Brasil y Portugal) | Anónima | 9 |
| Alouette | Tradicional (Canadá francés) | Anónima | 9 |
| Tengo, tengo, tengo | Canción infantil tradicional | Anónima | 10 |
| Al corro de la patata | Ronda tradicional (España) | Anónima | 10 |
| Cinco lobitos | Canción de cuna tradicional (España) | Anónima | 10 |
| Mi barba tiene tres pelos | Tradicional, melodía de «El carnaval de Venecia» | Anónima; la melodía es popular napolitana (Paganini la variaba en 1829) | 10 |
| A la rueda, rueda | Ronda tradicional | Anónima | 10 |
| London Bridge Is Falling Down | Ronda tradicional inglesa (s. XVIII) | Anónima | 10 |
| Oh, Dear, What Can the Matter Be? | Tradicional inglesa (s. XVIII) | Anónima | 10 |
| Row, Row, Row Your Boat | Eliphalet Oram Lyte (1881) | Lyte m. 1913 | 10 |
| Ah ! vous dirai-je, maman | Tradicional francesa (1761) | Anónima | 10 |
| Sol, solecito | Retahíla tradicional (España) | Anónima | 11 |
| Ratón, que te pilla el gato | Juego de corro tradicional (España) | Anónimo | 11 |
| Bingo | Canción infantil tradicional (Inglaterra, s. XVIII) | Anónima | 11 |
| Yankee Doodle | Tradicional (EE. UU., s. XVIII) | Anónima | 11 |
| O cravo brigou com a rosa | Ronda tradicional (Brasil y Portugal) | Anónima | 11 |
| Sapo cururu | Canción de cuna tradicional (Brasil) | Anónima | 11 |
| El señor don Gato | Romance infantil tradicional | Anónimo | 12 |
| Home! Sweet Home! | John Howard Payne y Henry Bishop (1823) | Payne m. 1852; Bishop m. 1855 | 12 |
| My Bonnie Lies over the Ocean | Tradicional escocesa | Anónima | 12 |
| Down in the Valley | Tradicional (EE. UU.) | Anónima | 12 |
| Skip to My Lou | Canción de juego tradicional (EE. UU.) | Anónima | 12 |
| Pirulito que bate bate | Ronda tradicional (Brasil) | Anónima | 12 |
| Une souris verte | Comptine tradicional (Francia) | Anónima | 12 |
| A la rurru, niño | Canción de cuna tradicional (México) | Anónima | 13 |
| When Johnny Comes Marching Home | Patrick Gilmore (1863) | Gilmore m. 1892 | 13 |
| Mary Had a Little Lamb | Sarah Josepha Hale (1830), melodía de Lowell Mason | Hale m. 1879; Mason m. 1872 | 13 |
| The Itsy Bitsy Spider | Tradicional (EE. UU., publicada en 1910) | Anónima | 13 |
| Polly, Put the Kettle On | Tradicional (Inglaterra, s. XVIII) | Anónima | 13 |
| Cai, cai, balão | Tradicional de las fiestas juninas (Brasil) | Anónima | 13 |
| Capelinha de melão | Tradicional de las fiestas juninas (Brasil) | Anónima | 13 |
| Boi da cara preta | Canción de cuna tradicional (Brasil) | Anónima | 13 |
| Meunier, tu dors | Tradicional (Francia) | Anónima | 13 |
| Promenons-nous dans les bois | Juego de corro tradicional (Francia) | Anónimo | 13 |
| Campana sobre campana | Villancico tradicional (Andalucía) | Anónimo. Estrofa en Am y coro en C (relativo mayor), armonía propia | 14 |
| Dime, niño, ¿de quién eres? | Villancico tradicional (España) | Anónimo | 14 |
| Vamos, pastores, vamos | Villancico tradicional (Colombia y España) | Anónimo; se canta en la novena de aguinaldos | 14 |
| La paloma | Sebastián Iradier (hacia 1863), letra y música | Iradier m. 1865 | 14 |
| Romance del conde Olinos | Romance tradicional (España, s. XV–XVI) | Anónimo; versión de tradición oral (recogida por Menéndez Pidal) | 14 |
| Los cuatro muleros | Canción popular tradicional (Andalucía) | Anónima. Solo el texto tradicional (tres coplas); los acordes son propios, no la armonización de García Lorca | 14 |
| Ay, del chiquirritín | Villancico tradicional (Navarra) | Anónimo | 15 |
| Matarile | Juego de corro tradicional (España y América) | Anónimo; sin autor ni fecha conocidos (estudios de El Colegio de México lo tratan como juego tradicional) | 15 |
| Doña Ana | Juego de ronda tradicional (España y América) | Anónimo | 15 |
| Quisiera ser tan alta | Canción popular tradicional (España) | Anónima | 15 |
| Ahora que vamos despacio | Canción popular tradicional (España) | Anónima | 15 |
| Madre, en la puerta hay un niño | Villancico tradicional (España) | Anónimo; variantes de tradición oral en Castilla, Andalucía, Galicia, Aragón y Asturias (Pan-Hispanic Ballad Project) | 16 |
| El florón | Juego tradicional (Colombia) | Anónimo; recogido como canción folclórica | 16 |
| La mar estaba serena | Canción de juego tradicional | Anónima | 16 |
| Antón Pirulero | Juego de prendas tradicional | Anónimo | 16 |
| El farolero | Canción de juego tradicional (España) | Anónima; emparentada con «La farolera» de las rondas | 16 |
| Para pedir posada | Canto tradicional de las posadas (México) | Anónimo, de la tradición de las posadas (s. XIX) | 17 |
| La piñata | Canto tradicional de las posadas (México) | Anónimo | 17 |
| Al alimón | Juego de puente tradicional (España) | Anónimo | 17 |
| Pase misí, pase misá | Juego de puente tradicional | Anónimo | 17 |
| Chocolate, molinillo | Retahíla de juego tradicional (España) | Anónima | 17 |
| A mi burro | Canción infantil tradicional (España) | Anónima | 18 |
| Tres morillas me enamoran | Cancionero Musical de Palacio (hacia 1500) | Anónima, siglo XV; texto modernizado de la edición tradicional | 18 |
| Juan Pequeño baila | Canción de juego tradicional (España) | Anónima | 18 |
| El puente está quebrado | Juego de puente tradicional (Colombia) | Anónimo | 18 |
| Agua de limones | Ronda tradicional (Colombia y México) | Anónima | 18 |
| La loba parda | Romance tradicional (Extremadura y Castilla) | Anónimo, de tradición oral | 19 |
| Este niño tiene sueño | Nanas tradicionales (España y América) | Coplas de cuna anónimas; no se usa el estribillo de «A la nanita nana» (Muñoz y Pabón) | 19 |
| San Serení | Ronda tradicional (España y América) | Anónima | 19 |
| El chocolate | Juego de palmas tradicional (México) | Anónimo | 19 |
| A la rueda de San Miguel | Ronda tradicional (México) | Anónima | 19 |
| Ya viene la vieja | Villancico tradicional (México y España) | Anónimo; tres estrofas y estribillo, como en es.wikipedia «Ya viene la vieja» | 20 |
| El vito | Canción popular tradicional (Andalucía) | Anónima; coplas tradicionales (es.wikipedia «El vito») | 20 |
| Anda jaleo | Canción popular tradicional (Andalucía) | Anónima; texto tradicional (el que recogió García Lorca), con acordes propios y no su armonización | 20 |
| La viudita del conde Laurel | Ronda tradicional (España y América) | Anónima | 20 |
| ¿Dónde están las llaves? | Juego de corro tradicional (España y América) | Anónimo; variante de «Matarile» con el castillo | 20 |
| Los reyes de la baraja | Canción popular tradicional (Andalucía) | Anónima; texto tradicional (lo recogió García Lorca), acordes propios | 21 |
| El juego chirimbolo | Canción de juego tradicional | Anónima | 21 |
| Tin Marín de dos pingüé | Retahíla de sorteo tradicional (México) | Anónima | 21 |
| Gozos de la novena de aguinaldos | Bertilda Samper Acosta, Madre María Ignacia (letra); melodía tradicional (Colombia) | Samper m. 1910; las once estrofas y el estribillo «Dulce Jesús mío» | 22 |
| Estaba una pastora | Canción infantil tradicional (España y América) | Anónima | 22 |
| Una mosca parada en la pared | Canción de juego tradicional (Latinoamérica) | Anónima; vueltas con cada vocal | 22 |
| Romance del prisionero | Romance viejo (siglo XV) | Anónimo; Cancionero de romances (Amberes, h. 1550); acordes propios | 22 |
| Romance del conde Arnaldos | Romance viejo | Anónimo; Cancionero de romances (Amberes, h. 1550); acordes propios | 22 |
| Riu, riu, chiu | Villancico del Cancionero de Upsala (Venecia, 1556) | Anónimo; las siete coplas, cotejadas con es.wikisource (solo cambia la ortografía antigua) | 23 |
| Romance de Abenámar | Romance fronterizo (siglo XV) | Anónimo; cotejado con es.wikisource «Romance de Abenámar»; acordes propios | 23 |
| Romance del enamorado y la muerte | Romance tradicional (España) | Anónimo; cotejado con es.wikisource; acordes propios | 23 |
| Pajarito que cantas | Nana tradicional (España) | Anónima | 23 |
| Martinillo | Canon tradicional, versión en español de «Frère Jacques» | Anónima, sin traductor conocido | 23 |
| Romance de Fontefrida | Romance viejo (Cancionero general, 1511) | Anónimo; cotejado con es.wikisource (112 de 113 palabras); acordes propios | 24 |
| Romance de la misa de amor | Romance tradicional (España, s. XVI) | Anónimo; acordes propios | 24 |
| Romance de la pérdida de Alhama («¡Ay de mi Alhama!») | Romance fronterizo (Pérez de Hita, 1595) | Anónimo; cotejado con es.wikisource (250 de 252); acordes propios | 24 |
| Mis arreos son las armas | Romance viejo (Amberes, h. 1550) | Anónimo; cotejado con es.wikisource (un pareado en otra versión); acordes propios | 24 |
| Romance del rey don Rodrigo («Las huestes de don Rodrigo») | Romance viejo (Amberes, h. 1550) | Anónimo; cotejado con es.wikisource «La derrota de don Rodrigo» (265 de 277); acordes propios | 24 |
| Estaba la Catalina | Romance tradicional de rueda («Las señas del esposo»), España y América | Anónimo; versión de tradición oral (el romance viejo de es.wikisource es otra versión); acordes propios | 25 |
| Los peregrinitos | Romancillo tradicional andaluz | Anónimo (García Lorca lo recogió y armonizó; aquí va solo la letra popular, sin su arreglo); acordes propios | 25 |
| Nana de Sevilla («Este galapaguito») | Nana tradicional andaluza | Anónima (también recogida por García Lorca; acordes propios, no su arreglo) | 25 |
| Ya se van los pastores | Canción tradicional de la trashumancia (Castilla y Extremadura) | Anónima; solo las dos coplas tradicionales (la canción de Ismael Serrano es otra obra); acordes propios | 25 |
| Romance de la infantina («A cazar va el caballero») | Romance viejo (Primavera y flor de romances, 1856) | Anónimo; cotejado con es.wikisource (228 de 230 palabras); acordes propios | 25 |
| Romance de doña Alda («En París está doña Alda») | Romance viejo del ciclo carolingio (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI) | Anónimo; cotejado con es.wikisource (272 de 276 palabras); acordes propios | 26 |
| Romance de Rosafresca («Rosa fresca, rosa fresca») | Romance viejo (Cancionero de romances, Amberes, h. 1550) | Anónimo; cotejado con es.wikisource (103 de 104); acordes propios; nivel 2 por el B7 | 26 |
| Romance de la hija del rey de Francia («De Francia partió la niña») | Romance viejo (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI) | Anónimo; cotejado con es.wikisource (220 de 224); acordes propios; sin video bueno | 26 |
| Romance de Durandarte («Durandarte, Durandarte») | Romance viejo (Cancionero general, 1511; música de Luis de Milán, 1536) | Anónimo; cotejado con LiederNet (88 de 90; una diferencia es solo ortográfica); acordes propios, no los de Milán | 26 |

## Descartadas

| Canción | Motivo |
|---|---|
| Los pastores a Belén | Una página de letras la atribuye a Jesús Gluck (arreglista vivo) y no encontré un cancionero que la dé por anónima; ante la duda, fuera. Además, la copla «Un pastor comiendo sopas» es de otro villancico |
| Arre, borriquito | La prensa la data entre 1925 y 1930 y la acredita a Jesús Gluck; sin prueba de que sea anónima |
| Uno de enero (canción de San Fermín) | Letra de Ignacio Baleztena (1916; m. 1972): protegida |
| Kookaburra Sits in the Old Gum Tree | Marion Sinclair (1932, m. 1988): protegida |
| Himnos nacionales (Colombia, Venezuela, México y los demás) | Decisión del proyecto: el cancionero no lleva himnos. Colombia y Venezuela se quitaron después de la tanda 22; además, las leyes de símbolos patrios regulan su interpretación (la mexicana pide autorización para ediciones y prohíbe arreglos) |
| Mi burrito sabanero | Hugo Blanco (m. 2015) |
| Cielito lindo | Quirino Mendoza y Cortés (m. 1957) |
| Guantanamera | Joseíto Fernández (m. 1979) |
| Danny Boy | Letra de Frederic Weatherly (m. 1929) |
| A la nanita nana | Juan Francisco Muñoz y Pabón (m. 1920) y José Ramón Gomis (m. 1939), 1904 |
| El tamborilero | Katherine K. Davis (1941); versión en español moderna |
| Allá en el rancho grande | Silvano Ramos y Emilio Uranga (1927) |
| Estrellita | Manuel M. Ponce (m. 1948) |
| El cóndor pasa | Daniel Alomía Robles (m. 1942) |
| Alma llanera | Pedro Elías Gutiérrez (m. 1954) y Rafael Bolívar Coronado |
| Bunde tolimense | Alberto Castilla (m. 1937) |
| Pueblito viejo | José A. Morales (m. 1978) |
| Se va el caimán | José María Peñaranda (m. 2006) |
| Asa branca | Luiz Gonzaga y Humberto Teixeira (1947) |
| Clavelitos | Joaquín «Quinito» Valverde (1909); autoría de la letra sin confirmar: ante la duda, fuera |
| Himno de la alegría (letra en español) | La letra cantada es de 1970 (Miguel Ríos / Waldo de los Ríos) |
| Asturias, patria querida | Wikipedia atribuye la letra a Ignacio Piñeiro (m. 1969); la ley de 1984 la llama «popular». Ante la duda, fuera |
| Go Tell It on the Mountain | Las estrofas se atribuyen a Frederick J. Work (m. 1942); John W. Work Jr. la publicó en 1907. Ante la duda, fuera |
| Kumbaya | Marvin Frey (m. 1992) reclamó la autoría en 1936; origen discutido. Ante la duda, fuera |
| Allá en la fuente («El chorrito») | Francisco Gabilondo Soler, «Cri-Cri» (m. 1990) |
| Pimpón | Autoría sin confirmar (se le atribuyen orígenes distintos en Chile y España). Ante la duda, fuera |
| La Adelita | Autoría disputada con autores con nombre (Antonio Gil del Río, Elías Cortázar, Guadalupe Barajas). Ante la duda, fuera |
| La rielera | Las grabaciones la acreditan a Samuel M. Lozano (siglo XX). Ante la duda, fuera |
| El son de la negra | Registrada en la SACM a nombre de Rubén Fuentes y Silvestre Vargas; el texto tradicional no está deslindado. Ante la duda, fuera |
| Ojos azules | Taquirari registrado por Gilberto Rojas Enríquez (1947) |
| Tutaina | Autor desconocido, pero una fuente la atribuye a un tal Blanco (disco de Topo Gigio). Ante la duda, fuera |
