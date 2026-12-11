// Canciones completas del cancionero en español. Las reúne js/contenido/canciones.js; el formato está en ESQUEMA.md.
// Solo dominio público (letra y música). Las candidatas, las hechas y las descartadas, con su motivo, están en REPERTORIO.md.

export const CANCIONES_ES = [
  {
    slug: 'la-cucaracha', titulo: 'La cucaracha', fuente: 'Tradicional (México)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/G3aliChMiiA',
    tono: 'C', capo: 0, compas: 6, bpm: 108, compasesPorLinea: 3, patron: 'BRRBRR', ritmo: 'Ranchera en seis: bajo y dos rasgueos en cada pulso',
    consejos: ['El bajo (B) es la cuerda más grave del acorde; el «chi, chi» es el resto del acorde, corto.', 'El cambio difícil es G7 → C → F: ensáyalo solo antes de cantar.'],
    cifrado: `[Intro]
| C | C | G7 | C |

[Coro]
La cu[C]caracha, la cucaracha,
ya no puede cami[G7]nar,
porque no tiene, porque le falta
las dos patitas de a[C]trás.

[Estrofa 1]
Ya mu[F]rió la cucaracha,
ya la [C]llevan a enterrar,
entre [G7]cuatro zopilotes
y un ra[C]tón de sacristán.

[Coro]
La cu[C]caracha, la cucaracha,
ya no puede cami[G7]nar,
porque no tiene, porque le falta
las dos patitas de a[C]trás.

[Estrofa 2]
Una [F]cosa me da risa:
Pancho [C]Villa sin camisa;
ya se [G7]van los carrancistas
porque [C]vienen los villistas.

[Coro final]
La cu[C]caracha, la cucaracha,
ya no puede cami[G7]nar,
porque no tiene, porque le falta
las dos patitas de a[C]trás.
| G7 | C |`
  },
  {
    slug: 'de-colores', titulo: 'De colores', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/cWRDu-qwvgA',
    tono: 'A', capo: 3, compas: 3, bpm: 120, patron: 'D_DUDU', ritmo: 'Vals: uno, dos y tres y',
    consejos: ['Cada acorde dura mucho: aprovecha para cantar tranquilo y cambiar sin prisa.', 'A7 es A sin el dedo de la 3.ª cuerda, que queda al aire: avisa que viene D.'],
    cifrado: `[Intro]
| A | A | E7 | A |

[Estrofa 1]
De co[A]lores, de colores se visten los campos en la prima[E7]vera,
de colores, de colores son los pajaritos que vienen de a[A]fuera,
de colores, de colores es el arco iris que vemos lu[A7]cir,
y por [D]eso los grandes a[A]mores de muchos colores me [E7]gustan a [A]mí,
y por [D]eso los grandes a[A]mores de muchos colores me [E7]gustan a [A]mí.

[Estrofa 2]
Canta el [A]gallo, canta el gallo con el quiri, quiri, quiri, quiri, [E7]quiri,
la gallina, la gallina con el cara, cara, cara, cara, [A]cara,
los polluelos, los polluelos con el pío, pío, pío, pío, [A7]pí,
y por [D]eso los grandes a[A]mores de muchos colores me [E7]gustan a [A]mí,
y por [D]eso los grandes a[A]mores de muchos colores me [E7]gustan a [A]mí.
| E7 | A |`
  },
  {
    slug: 'las-mananitas', titulo: 'Las mañanitas', fuente: 'Tradicional (México)', idioma: 'es', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/D7jBZjkulHk',
    tono: 'A', capo: 3, compas: 3, bpm: 91, compasesPorLinea: 2, patron: 'B_R_R_', ritmo: 'Ranchera lenta: bum, chi, chi',
    consejos: ['Empieza a cantar en «Es-», sin golpe: el primer acorde cae en «son».', 'Si quieres cantarla más grave o más aguda, cambia el tono o usa la cejilla.'],
    cifrado: `[Intro]
| A | E7 | A |

[Estrofa 1]
Estas [A]son las mañanitas
que can[E7]taba el rey David;
hoy por ser día de tu santo
te las can[A]tamos a ti.
[A7]Despierta, [D]mi bien, despierta,
[A]mira que ya amaneció;
ya los pa[E7]jarillos cantan,
la luna ya se me[A]tió.

[Estrofa 2]
Qué linda [A]está la mañana
en que [E7]vengo a saludarte;
venimos todos con gusto
y placer a feli[A]citarte.
[A7]Despierta, [D]mi bien, despierta,
[A]mira que ya amaneció;
ya los pa[E7]jarillos cantan,
la luna ya se me[A]tió.
| E7 | A |`
  },
  {
    slug: 'noche-de-paz', titulo: 'Noche de paz', fuente: 'Franz Gruber y Joseph Mohr (1818) · versión tradicional en español', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/MmT6vBdxpuw',
    tono: 'A', capo: 3, compas: 3, bpm: 82, patron: 'D_DUDU', ritmo: 'Vals lento',
    consejos: ['Toca suave: un golpe abajo por compás también suena bien.', 'Todo es A, D y E7. El cambio D → A es el de cada frase.'],
    cifrado: `[Intro]
| A | A | E7 | A |

[Estrofa 1]
[A]Noche de paz, noche de amor,
[E7]todo duerme en derre[A]dor.
[D]Entre los astros que es[A]parcen su luz,
[D]bella anunciando al ni[A]ñito Jesús,
[E7]brilla la estrella de [A]paz,
[E7]brilla la estrella de [A]paz.

[Estrofa 2]
[A]Noche de paz, noche de amor,
[E7]oye humilde el fiel pas[A]tor
[D]coros celestes que a[A]nuncian salud,
[D]gracias y glorias en [A]gran plenitud,
[E7]por nuestro buen Reden[A]tor,
[E7]por nuestro buen Reden[A]tor.

[Estrofa 3]
[A]Noche de paz, noche de amor,
[E7]ved qué bello resplan[A]dor
[D]luce en el rostro del [A]niño Jesús,
[D]en el pesebre, del [A]mundo la luz,
[E7]astro de eterno ful[A]gor,
[E7]astro de eterno ful[A]gor.`
  },
  {
    slug: 'cumpleanos-feliz', titulo: 'Cumpleaños feliz', fuente: 'Tradicional · melodía de Mildred y Patty Hill (1893)', idioma: 'es', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/aSQ4gDKeJnM',
    tono: 'G', capo: 0, compas: 3, bpm: 84, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Tres golpes abajo por compás',
    consejos: ['Empieza a cantar «Cum-ple-» antes del primer golpe: el acorde cae en «a-».', 'Cambia «querido amigo» por el nombre de quien cumple años.'],
    cifrado: `[Canción]
Cumple[G]años fe[D7]liz,
te de[D7]seamos a [G]ti,
cumple[G7]años, que[C]rido amigo,
cumple[G]años fe[D7]liz[G].`
  },
  {
    slug: 'los-peces-en-el-rio', titulo: 'Los peces en el río', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/PXh0hazINDw',
    tono: 'Em', capo: 4, compas: 4, bpm: 128, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos: abajo, abajo-arriba',
    consejos: ['La estrofa es menor (Em y B7) y el coro se aclara con D7 → G: deja que se oiga el cambio.', 'B7 usa cuatro dedos: el 2 en la 5.ª cuerda (traste 2), el 1 en la 4.ª (traste 1), el 3 en la 3.ª y el 4 en la 1.ª (traste 2). Practica Em → B7 sin mirar la mano.', 'Respira después de «río» y de «nacido»: la frase siguiente arranca enseguida.'],
    cifrado: `[Intro]
| Em | B7 | Em |

[Estrofa 1]
La [Em]Virgen se está pei[B7]nando
entre cortina y cor[Em]tina;
los ca[Em]bellos son de [B7]oro
y el peine de plata [Em]fina.

[Coro]
Pero [Em]mira cómo beben los peces en el [B7]río,
pero mira cómo beben por ver a Dios na[Em]cido.
[D7]Beben y beben y vuelven a be[G]ber
los [B7]peces en el río por ver a Dios na[Em]cer.

[Estrofa 2]
La [Em]Virgen lava pa[B7]ñales
y los tiende en el ro[Em]mero;
los pa[Em]jarillos can[B7]tando
y el romero flore[Em]ciendo.

[Coro]
Pero [Em]mira cómo beben los peces en el [B7]río,
pero mira cómo beben por ver a Dios na[Em]cido.
[D7]Beben y beben y vuelven a be[G]ber
los [B7]peces en el río por ver a Dios na[Em]cer.

[Estrofa 3]
La [Em]Virgen está la[B7]vando
con un poquito de ja[Em]bón;
se le pi[Em]caron las [B7]manos,
manos de mi cora[Em]zón.

[Coro final]
Pero [Em]mira cómo beben los peces en el [B7]río,
pero mira cómo beben por ver a Dios na[Em]cido.
[D7]Beben y beben y vuelven a be[G]ber
los [B7]peces en el río por ver a Dios na[Em]cer.
| B7 | Em |`
  },
  {
    slug: 'la-marimorena', titulo: 'Ande, ande, ande (La marimorena)', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/PBTzI1xvQZM',
    tono: 'A', capo: 1, compas: 4, bpm: 122, patron: 'D_DUD_DU', ritmo: 'Fiesta: abajo, abajo-arriba, con palmas',
    consejos: ['Solo dos acordes: A y E7. Cada estrofa va de A a E7 y vuelve a A en «cuna».', 'El coro es el mismo cambio, más rápido: practica A → E7 → A sin mirar la mano.', 'Si cantan varios, que el grupo entre en «Ande» y tú marques el primer golpe fuerte.'],
    cifrado: `[Intro]
| A | E7 | A |

[Estrofa 1]
En el por[A]tal de Belén
hay es[E7]trellas, sol y luna,
la Virgen y San José
y el Niño que está en la [A]cuna.

[Coro]
[A]Ande, ande, ande, la mari[E7]morena,
ande, ande, ande, que es la Noche[A]buena.

[Estrofa 2]
En el por[A]tal de Belén
han en[E7]trado los ratones
y al bueno de San José
le han roído los cal[A]zones.

[Coro]
[A]Ande, ande, ande, la mari[E7]morena,
ande, ande, ande, que es la Noche[A]buena.

[Estrofa 3]
En el por[A]tal de Belén
gitani[E7]llos han entrado
y al Niño que está en la cuna
los pañales le han ro[A]bado.

[Coro]
[A]Ande, ande, ande, la mari[E7]morena,
ande, ande, ande, que es la Noche[A]buena.

[Estrofa 4]
Un pastor [A]comiendo sopas
en el [E7]aire divisó
un ángel que le decía:
«Ha nacido el Reden[A]tor».

[Coro final]
[A]Ande, ande, ande, la mari[E7]morena,
ande, ande, ande, que es la Noche[A]buena.
| E7 | A |`
  },
  {
    slug: 'arroz-con-leche', titulo: 'Arroz con leche', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/V2wYYQ9gDH0',
    tono: 'C', capo: 0, compas: 6, bpm: 67, patron: 'D__D__', ritmo: 'Ronda en 6/8: dos golpes por compás, uno en cada pulso',
    consejos: ['Con C y G, dos acordes del nivel 1. Cuando te salga, prueba el rasgueo abajo, abajo, arriba (DDUDDU).', 'Empieza a cantar «A-» antes del golpe: el acorde cae en «-rroz».', 'Es una ronda: se repite mientras alguien elige pareja en «con esta sí».'],
    cifrado: `[Estrofa]
A[C]rroz con leche, me quiero ca[G]sar
con una señorita de la capi[C]tal,
que sepa co[C]ser, que sepa bor[G]dar,
que sepa abrir la puerta para ir a ju[C]gar.

[Coro]
Con esta [G]sí, con esta [C]no,
con esta seño[G]rita me caso [C]yo.

[Estrofa]
A[C]rroz con leche, me quiero ca[G]sar
con una señorita de la capi[C]tal,
que sepa co[C]ser, que sepa bor[G]dar,
que sepa abrir la puerta para ir a ju[C]gar.

[Coro final]
Con esta [G]sí, con esta [C]no,
con esta seño[G]rita me caso [C]yo.`
  },
  {
    slug: 'la-vibora-de-la-mar', titulo: 'La víbora de la mar', fuente: 'Tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/sU00G9s2WiU',
    tono: 'D', capo: 2, compas: 4, bpm: 120, patron: 'D_DUD_DU', ritmo: 'Juego de ronda, en dos y con brío',
    consejos: ['Solo D y A. El cambio llega al final de cada frase: «pa-sar», «ven-día», «mata-tena».', 'En «tras, tras, tras, tras» toca cuatro golpes abajo, secos, uno por palabra.', 'Al final, «día, día, día» se acelera mientras la fila corre: sube el pulso poco a poco.'],
    cifrado: `[Estrofa 1]
A la [D]víbora, víbora de la mar, de la mar,
por aquí pueden pa[A]sar;
los de a[A]delante corren mucho
y los de atrás se queda[D]rán,
tras, tras, tras, tras.

[Estrofa 2]
Una mexi[D]cana que fruta ven[A]día:
ciruela, chabacano, melón y san[D]día.

[Estrofa 3]
Ver[D]bena, verbena, jardín de mata[A]tena;
verbena, verbena, la virgen de la [D]cueva.

[Estrofa 4]
Campa[D]nita de oro, déjame pa[A]sar
con todos mis hijos, menos el de a[D]trás,
tras, tras, tras, tras.

[Final]
Será me[A]lón, será san[D]día,
será la [A]vieja del otro [D]día,
día, día, día, día…`
  },
  {
    slug: 'mambru-se-fue-a-la-guerra', titulo: 'Mambrú se fue a la guerra', fuente: 'Tradicional (de la francesa «Malbrough s’en va-t-en guerre», siglo XVIII)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/WJZ4vgskKQ0',
    tono: 'D', capo: 0, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: '6/8: abajo, abajo, arriba en cada pulso',
    consejos: ['Todas las estrofas se cantan igual: cuando te sepas la primera, te sabes la canción.', 'A7 llega en «pena» y en «sé»: tenlo listo antes de la sílaba.', 'La historia se pone triste hacia el final: baja el volumen en «lo llevan a enterrar».'],
    cifrado: `[Estrofa 1]
Mam[D]brú se fue a la guerra,
¡qué dolor, qué dolor, qué [A7]pena!
Mam[D]brú se fue a la guerra,
no [A7]sé cuándo ven[D]drá.
Do, re, [A7]mi; do, re, [D]fa;
no [A7]sé cuándo ven[D]drá.

[Estrofa 2]
Si ven[D]drá por la Pascua,
¡qué dolor, qué dolor, qué [A7]pena!
Si ven[D]drá por la Pascua
o [A7]por la Trini[D]dad.
Do, re, [A7]mi; do, re, [D]fa;
o [A7]por la Trini[D]dad.

[Estrofa 3]
La Trini[D]dad se pasa,
¡qué dolor, qué dolor, qué [A7]pena!
La Trini[D]dad se pasa,
Mam[A7]brú no viene [D]ya.
Do, re, [A7]mi; do, re, [D]fa;
Mam[A7]brú no viene [D]ya.

[Estrofa 4]
Por a[D]llí viene un paje,
¡qué dolor, qué dolor, qué [A7]pena!
Por a[D]llí viene un paje,
¿qué [A7]noticia trae[D]rá?
Do, re, [A7]mi; do, re, [D]fa;
¿qué [A7]noticia trae[D]rá?

[Estrofa 5]
Que Mam[D]brú ya se ha muerto,
¡qué dolor, qué dolor, qué [A7]pena!
Que Mam[D]brú ya se ha muerto,
lo [A7]llevan a ente[D]rrar.
Do, re, [A7]mi; do, re, [D]fa;
lo [A7]llevan a ente[D]rrar.

[Estrofa 6]
En [D]caja de terciopelo,
¡qué dolor, qué dolor, qué [A7]pena!
En [D]caja de terciopelo
con [A7]tapa de cris[D]tal.
Do, re, [A7]mi; do, re, [D]fa;
con [A7]tapa de cris[D]tal.

[Estrofa 7]
Y en[D]cima de la tumba,
¡qué dolor, qué dolor, qué [A7]pena!
Y en[D]cima de la tumba
un [A7]pajarito [D]va.
Do, re, [A7]mi; do, re, [D]fa;
un [A7]pajarito [D]va.

[Estrofa 8]
Can[D]tando el pío, pío,
¡qué dolor, qué dolor, qué [A7]pena!
Can[D]tando el pío, pío,
can[A7]tando el pío, [D]pa.
Do, re, [A7]mi; do, re, [D]fa;
can[A7]tando el pío, [D]pa.`
  },
  {
    slug: 'estaba-la-pajara-pinta', titulo: 'Estaba la pájara pinta', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/3Jk0nP7AUWY',
    tono: 'D', capo: 0, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: 'Ronda en 6/8, balanceada',
    consejos: ['D y A7 de principio a fin: el reto es cantar y mantener el balanceo del 6/8.', 'La canción cambia de juego en «Daré la media vuelta»: ahí los niños giran; marca bien el primer golpe.', 'En «pero no, pero no» puedes parar el rasgueo y tocar un solo golpe por frase.'],
    cifrado: `[Estrofa 1]
Es[D]taba la pájara pinta
sentadita en el verde li[A7]món;
con el pico recoge la rama,
con la rama recoge la [D]flor.
¡Ay, ay, ay!, ¿cuándo vendrá mi a[A7]mor?
¡Ay, ay, ay!, ¿cuándo lo veré [D]yo?

[Estrofa 2]
Me arro[D]dillo a los pies de mi amante,
me levanto constante, cons[A7]tante.
Dame una mano, dame la otra,
dame un besito sobre la [D]boca.

[Puente]
Da[D]ré la media vuelta,
da[A7]ré la vuelta entera,
con un pasito a[A7]trás
haciendo la reve[D]rencia.

[Final]
Pero no, pero no, pero [A7]no,
porque me da ver[D]güenza;
pero sí, pero sí, pero [A7]sí,
porque te quiero a [D]ti.`
  },
  {
    slug: 'la-bamba', titulo: 'La bamba', fuente: 'Tradicional (son jarocho, Veracruz, México) · coplas tradicionales', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/S466wBSxkOI',
    tono: 'C', capo: 0, compas: 4, bpm: 120, patron: 'D_DU_UDU', ritmo: 'Son alegre: el ciclo C – F – G no para nunca',
    consejos: ['Toda la canción es el mismo ciclo: C y F medio compás cada uno, G un compás entero.', 'F puede ser la forma pequeña de cuatro cuerdas del nivel 2.', 'Aprende primero el ciclo con la boca cerrada; después canta encima sin cambiar la mano derecha.'],
    cifrado: `[Intro]
| C F | G | C F | G |

[Estrofa 1]
Para bai[C]lar la [F]bamba, [G]
para bai[C]lar la [F]bamba se nece[G]sita
una [C]poca de [F]gracia, [G]
una [C]poca de [F]gracia y otra co[G]sita,
y a[C]rriba y a[F]rriba, [G]
y a[C]rriba y a[F]rriba, por ti se[G]ré,
por ti se[C]ré, [F]por ti se[G]ré.

[Estrofa 2]
Yo no soy [C]mari[F]nero, [G]
yo no soy [C]mari[F]nero, soy capi[G]tán,
soy capi[C]tán, [F]soy capi[G]tán.

[Coro]
[C]Bam[F]ba, bam[G]ba,
[C]bam[F]ba, bam[G]ba,
[C]bam[F]ba, bam[G]ba,
[C]bam[F]ba, bam[G]ba.

[Estrofa 3]
Para su[C]bir al [F]cielo, [G]
para su[C]bir al [F]cielo se nece[G]sita
una es[C]calera [F]grande, [G]
una es[C]calera [F]grande y otra chi[G]quita,
y a[C]rriba y a[F]rriba, [G]
y a[C]rriba y a[F]rriba, por ti se[G]ré,
por ti se[C]ré, [F]por ti se[G]ré.

[Estrofa 4]
Ay, te [C]pido, te [F]pido, [G]
ay, te [C]pido, te [F]pido de compa[G]sión,
que se a[C]cabe la [F]bamba [G]
y [C]venga otro [F]son, y venga otro [G]son.

[Coro final]
[C]Bam[F]ba, bam[G]ba,
[C]bam[F]ba, bam[G]ba.
| C F | G | C |`
  },
  {
    slug: 'hacia-belen-va-una-burra', titulo: 'Hacia Belén va una burra', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/lrG9Qfi_Yhw',
    tono: 'D', capo: 1, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos, como de pandereta',
    consejos: ['D y A7 toda la canción. El «rin, rin» siempre cae en A7.', 'El estribillo «yo me remendaba» va rápido: si se enreda la lengua, toca un golpe por acorde y canta despacio.', 'En «María, María» sube un poco el volumen: es el llamado de la canción.'],
    cifrado: `[Intro]
| D | A7 | D |

[Estrofa 1]
Hacia Be[D]lén va una burra, rin, [A7]rin,
yo me remen[A7]daba, yo me remen[D]dé,
yo me eché un re[D]miendo, yo me lo qui[A7]té,
cargada de choco[D]late.
Lleva su choco[D]latera, rin, [A7]rin,
yo me remen[A7]daba, yo me remen[D]dé,
yo me eché un re[D]miendo, yo me lo qui[A7]té,
su molinillo y su a[D]nafre.

[Coro]
Ma[D]ría, María, ven acá co[A7]rriendo,
que el chocola[A7]tillo se lo están co[D]miendo.
Ma[D]ría, María, ven acá co[A7]rriendo,
que el chocola[A7]tillo se lo están co[D]miendo.

[Estrofa 2]
En el por[D]tal de Belén, rin, [A7]rin,
yo me remen[A7]daba, yo me remen[D]dé,
yo me eché un re[D]miendo, yo me lo qui[A7]té,
han entrado los ra[D]tones,
y al bueno de [D]San José, rin, [A7]rin,
yo me remen[A7]daba, yo me remen[D]dé,
yo me eché un re[D]miendo, yo me lo qui[A7]té,
le han roído los cal[D]zones.

[Coro final]
Ma[D]ría, María, ven acá co[A7]rriendo,
que el chocola[A7]tillo se lo están co[D]miendo.
Ma[D]ría, María, ven acá co[A7]rriendo,
que el chocola[A7]tillo se lo están co[D]miendo.
| A7 | D |`
  },
  {
    slug: 'dona-blanca', titulo: 'Doña Blanca', fuente: 'Ronda tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/ZbwQPIEjQVA',
    tono: 'G', capo: 0, compas: 4, bpm: 101, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, tranquila',
    consejos: ['Con G y D, dos acordes del nivel 1. D llega a la mitad de cada pareja de versos.', 'En la ronda, quien hace de jicotillo intenta romper los pilares: repite la canción hasta que entre.', 'Si te cuesta G → D a tiempo, toca solo los golpes abajo (D_D_D_D_).'],
    cifrado: `[Estrofa 1]
Doña [G]Blanca está cu[D]bierta
con pilares de oro y [G]plata;
rompe[G]remos un pi[D]lar
para ver a Doña [G]Blanca.

[Estrofa 2]
¿Quién es [G]ese jico[D]tillo
que anda en pos de Doña [G]Blanca?
Yo soy [G]ese jico[D]tillo
que anda en pos de Doña [G]Blanca.

[Final]
Doña [G]Blanca está cu[D]bierta
con pilares de oro y [G]plata;
rompe[G]remos un pi[D]lar
para ver a Doña [G]Blanca.`
  },
  {
    slug: 'un-elefante-se-balanceaba', titulo: 'Un elefante se balanceaba', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/950AAFXgivk',
    tono: 'A', capo: 1, compas: 4, bpm: 121, patron: 'D_DUD_DU', ritmo: 'En dos, meciéndose como el elefante',
    consejos: ['A y E: cada estrofa va de A a E y vuelve a A en «araña» y en «elefante».', 'Cada estrofa suma un elefante: sigue contando hasta donde aguante la tela.', 'Fíjate en el plural: «se balanceaban», «veían», «fueron a llamar».'],
    cifrado: `[Estrofa 1]
Un ele[A]fante se balance[E]aba
sobre la tela de una a[A]raña;
como ve[A]ía que resis[E]tía,
fue a llamar a otro ele[A]fante.

[Estrofa 2]
Dos ele[A]fantes se balance[E]aban
sobre la tela de una a[A]raña;
como ve[A]ían que resis[E]tía,
fueron a llamar a otro ele[A]fante.

[Estrofa 3]
Tres ele[A]fantes se balance[E]aban
sobre la tela de una a[A]raña;
como ve[A]ían que resis[E]tía,
fueron a llamar a otro ele[A]fante.

[Estrofa 4]
Cuatro ele[A]fantes se balance[E]aban
sobre la tela de una a[A]raña;
como ve[A]ían que resis[E]tía,
fueron a llamar a otro ele[A]fante.

[Estrofa 5]
Cinco ele[A]fantes se balance[E]aban
sobre la tela de una a[A]raña;
como ve[A]ían que resis[E]tía,
fueron a llamar a otro ele[A]fante.`
  },
  {
    slug: 'el-patio-de-mi-casa', titulo: 'El patio de mi casa', fuente: 'Ronda tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/JU2sCEjgvXQ',
    tono: 'D', capo: 1, compas: 4, bpm: 130, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, juguetona',
    consejos: ['D y A, dos acordes del nivel 1.', 'En «agáchate» los niños se agachan: puedes parar el rasgueo y tocar un solo golpe largo.', 'El final se canta cada vez más rápido: «corre, corre, que te pillo».'],
    cifrado: `[Estrofa 1]
El [D]patio de mi casa es particu[A]lar:
cuando llueve se moja como los de[D]más.
Agá[D]chate y vuélvete a aga[A]char,
que los agachaditos no saben bai[D]lar.

[Estrofa 2]
[D]Hache, i, jota, [A]ka,
ele, elle, eme, [D]a,
que si [D]tú no me quieres,
[A]otro amigo me que[D]rrá.

[Final]
Choco[D]late, molinillo,
[A]corre, corre, que te [D]pillo;
a esti[D]rar, a estirar,
que la [A]reina va a pa[D]sar.`
  },
  {
    slug: 'tengo-una-muneca', titulo: 'Tengo una muñeca vestida de azul', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/WBRIzt4UEzY',
    tono: 'C', capo: 0, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: '6/8: abajo, abajo, arriba en cada pulso',
    consejos: ['C y G7. G7 llega al final de la primera frase de cada pareja.', 'La última parte es una tabla de sumar: canta claro cada número.', 'Si el 6/8 se te enreda, empieza con dos golpes por compás (D__D__).'],
    cifrado: `[Estrofa 1]
Tengo una mu[C]ñeca vestida de a[G7]zul,
con su camisita y su cane[C]sú.
La saqué a pa[C]seo, se me consti[G7]pó;
la tengo en la cama con mucho do[C]lor.

[Estrofa 2]
Esta maña[C]nita me dijo el doc[G7]tor
que le dé ja[G7]rabe con un tene[C]dor.

[Estrofa 3]
Dos y dos son [C]cuatro, cuatro y dos son [G7]seis,
seis y dos son ocho, y ocho, dieci[C]séis,
y ocho, veinti[C]cuatro, y ocho, treinta y [G7]dos.
Ánimas ben[G7]ditas, me arrodillo [C]yo.`
  },
  {
    slug: 'al-pasar-la-barca', titulo: 'Al pasar la barca', fuente: 'Ronda tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/fpqKLTCYxoo',
    tono: 'A', capo: 1, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: 'Barcarola en 6/8: mécete como la barca',
    consejos: ['A y E7. Cada pareja de versos va de A a E7 y la siguiente vuelve a A.', 'E7 es E con el dedo 3 levantado (la 4.ª cuerda queda al aire): desde A es un cambio corto.', 'Cuenta en voz alta «una, dos y tres» al final y para el rasgueo en el «tres».'],
    cifrado: `[Estrofa 1]
Al pasar la [A]barca
me dijo el bar[E7]quero:
las niñas bo[E7]nitas
no pagan di[A]nero.

[Estrofa 2]
Yo no soy bo[A]nita
ni lo quiero [E7]ser,
porque las bo[E7]nitas
se echan a per[A]der.

[Estrofa 3]
Al volver la [A]barca
me volvió a de[E7]cir:
las niñas bo[E7]nitas
no pagan a[A]quí.

[Final]
Yo no soy bo[A]nita
ni lo quiero [E7]ser;
arriba la [E7]barca,
una, dos y [A]tres.`
  },
  {
    slug: 'que-llueva-que-llueva', titulo: 'Que llueva, que llueva', fuente: 'Tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/8qzzWzI6ZlQ',
    tono: 'A', capo: 2, compas: 4, bpm: 120, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, como gotas',
    consejos: ['Solo A y E: la primera canción para cantar y tocar a la vez.', 'Golpes abajo, parejos, como lluvia: sin acelerar.', 'En «que sí, que no» puedes tocar un golpe por palabra.'],
    cifrado: `[Estrofa]
Que [A]llueva, que llueva,
la Virgen de la [E]Cueva;
los pajaritos [A]cantan,
las nubes se le[E]vantan.

[Final]
¡Que [A]sí, que no,
que caiga un chapa[E]rrón,
con azúcar y tu[A]rrón,
que rompa los cris[E]tales
de la esta[A]ción!`
  },
  {
    slug: 'las-golondrinas', titulo: 'Las golondrinas', fuente: 'Narciso Serradell (1862) · letra de Niceto de Zamacois, sobre un poema atribuido a Aben Humeya', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/2uadn5O_o00',
    tono: 'D', capo: 0, compas: 3, bpm: 86, patron: 'D_DUDU', ritmo: 'Vals lento, de despedida',
    consejos: ['Es la canción de despedida en México: tócala suave y sin prisa.', 'D7 en «también yo estoy» abre el camino a G: es el momento más emotivo.', 'Respira al final de cada verso: las frases son largas.'],
    cifrado: `[Intro]
| D | A7 | D |

[Estrofa 1]
¿A [D]dónde irá veloz y fati[A7]gada
la golondrina que de aquí se [D]va?
¡Oh, si en el [D]viento se hallará extra[G]viada,
buscando a[D]brigo y [A7]no lo encontra[D]rá!
Junto a mi [D]lecho le pondré su [A7]nido
en donde pueda la estación pa[D]sar;
también yo es[D7]toy en la región per[G]dido,
¡oh, cielo [D]santo!, y [A7]sin poder vo[D]lar.

[Estrofa 2]
De[D]jé también mi patria idola[A7]trada,
esa mansión que me miró na[D]cer;
mi vida es [D]hoy errante y angus[G]tiada
y ya no [D]puedo a [A7]mi mansión vol[D]ver.
Ave que[D]rida, amada pere[A7]grina,
mi corazón al tuyo acerca[D]ré;
voy recor[D7]dando, tierna golon[G]drina,
recorda[D]ré mi [A7]patria y llora[D]ré.
| A7 | D |`
  },
  {
    slug: 'el-barquito-chiquitito', titulo: 'El barquito chiquitito', fuente: 'Tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/_-vNV_gjBZk',
    tono: 'D', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'En dos, como olas pequeñas',
    consejos: ['D y A7. «Que no podía» se repite tres veces: la segunda cae en A7.', 'Cuenta con los dedos «una, dos, tres, cuatro, cinco, seis» mientras cantas: así no te pierdes.', 'Es una canción sin fin: al terminar, vuelve a empezar desde el principio.'],
    cifrado: `[Estrofa 1]
Había una [D]vez un barquito chiqui[A7]tito,
había una vez un barquito chiqui[D]tito,
que no po[D]día, que no po[A7]día,
que no podía nave[D]gar.

[Estrofa 2]
Pa[D]saron una, dos, tres,
cuatro, cinco, seis se[A7]manas,
pasaron una, dos, tres,
cuatro, cinco, seis se[D]manas,
y aquel bar[D]quito, y aquel bar[A7]quito,
y aquel barquito nave[D]gó.

[Final]
Y si esta [D]historia parece [A7]corta,
volveremos, volveremos a empe[D]zar:
había una [D]vez un barquito chiqui[A7]tito,
había una vez un barquito chiqui[D]tito…`
  },
  {
    slug: 'cucu-cantaba-la-rana', titulo: 'Cucú, cantaba la rana', fuente: 'Tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/7W4-3GMKy0Y',
    tono: 'C', capo: 0, compas: 6, bpm: 74, patron: 'DDUDDU', ritmo: '6/8 saltarín, como la rana',
    consejos: ['C y G7: cada pareja de versos va de C a G7 y vuelve a C.', 'El «cucú, cucú» puede ir sin rasgueo, solo con dos golpes cortos.', 'Las estrofas cuentan una historia: canta claro quién pasa por el río.'],
    cifrado: `[Estrofa 1]
Cu[C]cú, cucú, cantaba la [G7]rana,
cucú, cucú, debajo del [C]agua.
Cu[C]cú, cucú, pasó un caba[G7]llero,
cucú, cucú, con capa y som[C]brero.

[Estrofa 2]
Cu[C]cú, cucú, pasó una se[G7]ñora,
cucú, cucú, con traje de [C]cola.
Cu[C]cú, cucú, pasó un mari[G7]nero,
cucú, cucú, vendiendo ro[C]mero.

[Estrofa 3]
Cu[C]cú, cucú, le pidió un ra[G7]mito,
cucú, cucú, no le quiso [C]dar;
cu[C]cú, cucú, se metió en el [G7]agua,
cucú, cucú, y se echó a llo[C]rar.`
  },
  {
    slug: 'juguemos-en-el-bosque', titulo: 'Juguemos en el bosque', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/Jr82JhulfnY',
    tono: 'C', capo: 0, compas: 4, bpm: 100, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda en dos; se para en cada pregunta al lobo',
    consejos: ['C y G7. Después de cada vuelta, para la guitarra: es el turno del lobo.', 'Las respuestas del lobo se dicen, no se cantan; inventa más prendas antes de que salga.', 'Cuando el lobo grita, toca un golpe fuerte y para: todos corren.'],
    cifrado: `[Ronda]
Jugue[C]mos en el bosque
mientras el lobo no es[G7]tá,
porque si el lobo a[G7]parece
a todos nos come[C]rá.

[Pregunta]
—¿Lobo, estás ahí?
—Me estoy poniendo los pantalones.

[Ronda]
Jugue[C]mos en el bosque
mientras el lobo no es[G7]tá,
porque si el lobo a[G7]parece
a todos nos come[C]rá.

[Pregunta]
—¿Lobo, estás ahí?
—Me estoy poniendo la camisa.

[Ronda]
Jugue[C]mos en el bosque
mientras el lobo no es[G7]tá,
porque si el lobo a[G7]parece
a todos nos come[C]rá.

[Final]
—¿Lobo, estás ahí?
—¡Sí, y salgo a comérmelos!`
  },
  {
    slug: 'aserrin-aserran', titulo: 'Aserrín, aserrán', fuente: 'Tradicional (España y América) · versión que recoge José Asunción Silva en «Los maderos de San Juan» (1894)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/CPrxQi-Xn_A',
    tono: 'A', capo: 0, compas: 4, bpm: 111, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Vaivén, como el serrucho',
    consejos: ['A y E7. Se canta meciendo al niño en las rodillas: el rasgueo va y viene con el vaivén.', 'En «triqui, triqui, triqui, tran» toca golpes cortos y rápidos.', 'Si quieres, para la guitarra en el último «tran» y deja que el niño caiga en tus brazos.'],
    cifrado: `[Estrofa]
Ase[A]rrín, aserrán,
los maderos de San [E7]Juan
piden queso, piden pan;
los de Roque, alfan[A]doque;
los de Rique, alfe[E7]ñique;
los de Trique, trique[A]trán.

[Final]
¡Triqui, triqui, triqui, [E7]tran!
¡Triqui, triqui, triqui, [A]tran!`
  },
  {
    slug: 'arrorro-mi-nino', titulo: 'Arrorró, mi niño', fuente: 'Canción de cuna tradicional (América Latina)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/08MGTBoiOdM',
    tono: 'A', capo: 1, compas: 3, bpm: 100, patron: 'D_D_D_', ritmo: 'Arrullo en tres: un golpe suave por tiempo',
    consejos: ['A y E7, muy despacio y muy suave: es para dormir a un niño.', 'Puedes tocar con el pulgar solo, una cuerda grave por tiempo.', 'Las estrofas se pueden repetir o inventar: «este niño lindo que nació…».'],
    cifrado: `[Estrofa 1]
A[A]rrorró, mi niño, arrorró, mi [E7]sol,
arrorró, pedazo de mi cora[A]zón.

[Estrofa 2]
Este [A]niño lindo se quiere dor[E7]mir
y el pícaro sueño no quiere ve[A]nir.

[Estrofa 3]
Este [A]niño lindo que nació de [E7]día
quiere que lo lleven a la dulce[A]ría.

[Estrofa 4]
Este [A]niño lindo que nació de [E7]noche
quiere que lo lleven a pasear en [A]coche.

[Final]
A[A]rrorró, mi niño, arrorró, mi [E7]sol,
arrorró, pedazo de mi cora[A]zón.`
  },
  {
    slug: 'los-pollitos-dicen', titulo: 'Los pollitos dicen', fuente: 'Ismael Parraguez (Chile, hacia 1907)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/qcOiqtMsjes',
    tono: 'A', capo: 2, compas: 4, bpm: 102, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, tranquilos',
    consejos: ['A y E, dos acordes del nivel 1. E llega en el tercer «pío» y en «trigo».', 'Durante años se creyó anónima; es del músico chileno Ismael Parraguez.', 'En «acurrucaditos» baja el volumen: los pollitos se están durmiendo.'],
    cifrado: `[Estrofa 1]
Los po[A]llitos dicen pío, pío, [E]pío,
cuando tienen hambre, cuando tienen [A]frío.

[Estrofa 2]
La ga[A]llina busca el maíz y el [E]trigo,
les da la comida y les presta a[A]brigo.

[Estrofa 3]
Bajo [A]sus dos alas, acurruca[E]ditos,
duermen los pollitos hasta el otro [A]día.`
  },
  {
    slug: 'senora-santana', titulo: 'Señora Santana', fuente: 'Canción de cuna tradicional (España y México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/gpz8sWnwuc4',
    tono: 'A', capo: 0, compas: 3, bpm: 105, patron: 'D_D_D_', ritmo: 'Arrullo en tres, suave',
    consejos: ['A y E7. Cada pareja de versos va de A a E7 y vuelve a A al final.', 'Es una nana: rasguea suave, casi sin uñas, y deja que la voz mande.', 'En México se canta con «Señora Santa Ana»: las dos formas son tradicionales.'],
    cifrado: `[Estrofa 1]
Se[A]ñora Santana, ¿por qué llora el [E7]niño?
Por una man[E7]zana que se le ha per[A]dido.

[Estrofa 2]
Yo le daré [A]una, yo le daré [E7]dos:
una para el [E7]niño y otra para [A]vos.

[Estrofa 3]
Yo no quiero [A]una, yo no quiero [E7]dos;
yo quiero la [E7]mía, la que se per[A]dió.

[Estrofa 4]
Manzanita de [A]oro, si yo te encon[E7]trara,
se la diera al [E7]niño para que ca[A]llara.

[Estrofa 5]
Señora San[A]tana, señor San Joa[E7]quín,
arrullen al [E7]niño, que se va a dor[A]mir.`
  },
  {
    slug: 'naranja-dulce', titulo: 'Naranja dulce', fuente: 'Ronda tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/HTfgrjlgzao',
    tono: 'C', capo: 1, compas: 4, bpm: 130, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, caminando en círculo',
    consejos: ['C y G7. G7 cae en «partido», en «abrazo» y en «llora».', 'Se juega en círculo: quien está en el centro escoge a alguien en «dame un abrazo».', 'La despedida va un poco más lenta, como una marcha que se aleja.'],
    cifrado: `[Ronda]
Na[C]ranja dulce, li[G7]món partido,
dame un a[G7]brazo que yo te [C]pido.
Si fueran [C]falsos mis jura[G7]mentos,
en otros [G7]tiempos se olvida[C]rán.

[Despedida]
Toca la [C]marcha, mi pecho [G7]llora;
adiós, se[G7]ñora, yo ya me [C]voy.`
  },
  {
    slug: 'la-valentina', titulo: 'La Valentina', fuente: 'Corrido tradicional (México, Revolución, hacia 1914)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/5S3VF73asWI',
    tono: 'G', capo: 0, compas: 3, bpm: 154, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Corrido en tres, con aire de vals ranchero',
    consejos: ['G y D7. Cada copla va de G a D7 en el segundo verso y vuelve a G al final.', 'Es un corrido de la Revolución: cántalo con decisión, como quien no tiene miedo.', 'Marca el primer tiempo de cada compás con un golpe más fuerte: un, dos, tres.'],
    cifrado: `[Copla 1]
Valen[G]tina, Valentina,
yo te qui[D7]siera decir
que una pa[D7]sión me domina,
y es la que me hizo ve[G]nir.

[Copla 2]
Dicen que [G]por tus amores
un mal me [D7]van a seguir;
no le hace que [D7]sean el diablo,
yo también me sé mo[G]rir.

[Copla 3]
Si porque [G]tomo tequila
mañana [D7]tomo jerez;
si porque me [D7]ves borracho,
mañana ya no me [G]ves.

[Copla 4]
Valen[G]tina, Valentina,
rendido es[D7]toy a tus pies;
si me han de ma[D7]tar mañana,
que me maten de una [G]vez.`
  },
  {
    slug: 'el-cocherito-lere', titulo: 'El cocherito, leré', fuente: 'Canción de comba tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/U3fIbqQ_hCU',
    tono: 'C', capo: 0, compas: 4, bpm: 105, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Un golpe por salto de la cuerda',
    consejos: ['C y G7. G7 cae en el «leré» de los versos pares y C vuelve en el último.', 'Se canta saltando a la cuerda: el pulso es el salto, no lo apures.', 'En «la M, la A, la R…» para el rasgueo y marca cada letra con un golpe seco.'],
    cifrado: `[Estrofa 1]
El coche[C]rito, leré,
me dijo a[G7]noche, leré,
que si que[G7]ría, leré,
montar en [C]coche, leré.

[Estrofa 2]
Y yo le [C]dije, leré,
con gran sa[G7]lero, leré:
«No quiero [G7]coche, leré,
que me ma[C]reo, leré».

[Final]
El nombre de Ma[C]ría,
que cinco letras [G7]tiene:
la M, la A, la [G7]R, la I, la A,
Ma-[C]rí-a.`
  },
  {
    slug: 'debajo-de-un-boton', titulo: 'Debajo de un botón', fuente: 'Canción infantil tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/DYIgMm8-nac',
    tono: 'E', capo: 0, compas: 4, bpm: 108, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Juguetona, en dos',
    consejos: ['E y B7. Los ecos «ton, ton» y «tín, tín» se cantan cortos, como rebotes.', 'La segunda estrofa cuenta lo mismo al revés: cántala igual de rápido.', 'Prueba a apagar las cuerdas con la mano en cada «ton, ton»: suena a pasitos de ratón.'],
    cifrado: `[Estrofa 1]
De[E]bajo de un botón, ton, ton,
que encontró Mar[B7]tín, tín, tín,
había un ra[B7]tón, ton, ton,
¡ay, qué chiqui[E]tín, tín, tín!

[Estrofa 2]
¡Ay, qué chiqui[E]tín, tín, tín,
era aquel ra[B7]tón, ton, ton,
que encontró Mar[B7]tín, tín, tín,
debajo de un bo[E]tón, ton, ton!`
  },
  {
    slug: 'tengo-tengo-tengo', titulo: 'Tengo, tengo, tengo', fuente: 'Canción infantil tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/5ifOTlKYNK8',
    tono: 'D', capo: 0, compas: 4, bpm: 129, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos',
    consejos: ['D y A7. A7 llega en «nada» y en «lana»; D vuelve al final de cada pareja de versos.', 'Es una canción de contar: puedes marcar con los dedos una, otra y otra oveja.', 'Toca suave: es una canción de pastores, no de fiesta.'],
    cifrado: `[Estrofa]
Tengo, [D]tengo, tengo, tú no tienes [A7]nada;
tengo tres o[A7]vejas en una ca[D]baña.
Una me da [D]leche, otra me da [A7]lana,
y otra me man[A7]tiene toda la se[D]mana.`
  },
  {
    slug: 'al-corro-de-la-patata', titulo: 'Al corro de la patata', fuente: 'Ronda tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/eIrgwQapB2E',
    tono: 'C', capo: 0, compas: 4, bpm: 115, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, girando',
    consejos: ['C y G7. G7 cae en «ensalada» y «señores»; en «achupé» vuelve C.', 'Se canta en círculo, de la mano: en «sentadita me quedé» todos se agachan.', 'En «achupé, achupé» para el rasgueo y marca dos golpes secos, como estornudos.'],
    cifrado: `[Ronda]
Al [C]corro de la patata
comere[G7]mos ensalada,
como comen los se[G7]ñores,
naranjitas y li[C]mones.
¡Achu[C]pé, achupé,
senta[G7]dita me que[C]dé!`
  },
  {
    slug: 'cinco-lobitos', titulo: 'Cinco lobitos', fuente: 'Canción de cuna tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/-x3_3UXxF00',
    tono: 'A', capo: 0, compas: 3, bpm: 92, patron: 'D_D_D_', ritmo: 'Arrullo en tres',
    consejos: ['A y E7. Cada verso termina en E7 o en A: escucha la rima «loba / escoba».', 'Se canta moviendo la mano abierta, con los cinco dedos como lobitos.', 'Hay muchas versiones de la segunda estrofa: esta es una de las más cantadas.'],
    cifrado: `[Estrofa 1]
Cinco lo[A]bitos tiene la [E7]loba,
blancos y [E7]negros detrás de una es[A]coba.

[Estrofa 2]
Cinco te[A]nía, cinco cri[E7]aba,
y a todos [E7]ellos tetita les [A]daba.`
  },
  {
    slug: 'mi-barba-tiene-tres-pelos', titulo: 'Mi barba tiene tres pelos', fuente: 'Canción tradicional (España y América), con la melodía de «El carnaval de Venecia»', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/GF1UD__zx7k',
    tono: 'E', capo: 0, compas: 3, bpm: 97, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Vals juguetón, en tres',
    consejos: ['E y B7. B7 cae en «pelos» del segundo verso y vuelve a E en «sería».', 'Es un juego: cada vez que la repites, cambia una palabra por un gesto (barba, tres, pelos) hasta cantarla casi sin palabras.', 'Mantén el pulso aunque calles palabras: la guitarra lleva la cuenta.'],
    cifrado: `[Estrofa]
Mi [E]barba tiene tres pelos,
tres [B7]pelos tiene mi barba;
si no tu[B7]viera tres pelos,
pues no se[E]ría mi barba.`
  },
  {
    slug: 'a-la-rueda-rueda', titulo: 'A la rueda, rueda', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/5wHBRh1OB-U',
    tono: 'A', capo: 0, compas: 4, bpm: 115, patron: 'D_DUD_DU', ritmo: 'Ronda en dos',
    consejos: ['A y E7. E7 cae en «canela», «besito» y «acuéstate».', 'Es la ronda más sencilla: sirve para los primeros cambios A → E7 sin prisa.', 'En «acuéstate a dormir» los niños se tiran al suelo: termina con un golpe y silencio.'],
    cifrado: `[Ronda]
A la [A]rueda, rueda,
de pan y ca[E7]nela,
dame un be[E7]sito
y vete a la es[A]cuela.
Si no quieres [A]ir,
a[E7]cuéstate a dor[A]mir.`
  },
  {
    slug: 'sol-solecito', titulo: 'Sol, solecito', fuente: 'Retahíla tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/9PPUXeosDC4',
    tono: 'C', capo: 0, compas: 4, bpm: 118, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes, como palmas',
    consejos: ['C y G7. G7 llega en «caliéntame» y se queda hasta «mañana».', 'Se canta en los días fríos, mirando al cielo: repítela varias veces seguidas.', 'Es buena para practicar el cambio C → G7 sin mirar la mano.'],
    cifrado: `[Retahíla]
[C]Sol, solecito,
calién[G7]tame un poquito,
por hoy, por ma[G7]ñana,
por toda la se[C]mana.`
  },
  {
    slug: 'raton-que-te-pilla-el-gato', titulo: 'Ratón, que te pilla el gato', fuente: 'Juego de corro tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/QEvmAB0Fag4',
    tono: 'C', capo: 0, compas: 4, bpm: 92, patron: 'D_DUD_DU', ritmo: 'Rápida, como una persecución',
    consejos: ['C y G7. G7 cae en el segundo «ratón» y C vuelve en «pillará».', 'Es un juego de persecución en corro: el gato corre detrás del ratón mientras cantan los demás.', 'Cada vuelta puedes tocarla un poco más rápido, como si el gato se acercara.'],
    cifrado: `[Juego]
[C]Ratón, que te pilla el gato,
ra[G7]tón, que te va a pillar;
si no te [G7]pilla esta noche,
mañana te pilla[C]rá.`
  },
  {
    slug: 'el-senor-don-gato', titulo: 'El señor don Gato', fuente: 'Romance infantil tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/OacfGfxtvJM',
    tono: 'E', capo: 1, compas: 6, bpm: 57, patron: 'D__DUU', ritmo: 'En seis, meciéndose',
    consejos: ['E y B7. B7 entra en «tejado» y se queda en el «marramiau»; E vuelve al repetir el verso.', 'Es un romance: cuenta una historia completa, de la carta al entierro y la resurrección del gato.', 'En «marramiau, miau, miau» imita al gato con la voz y toca más suave.'],
    cifrado: `[Estrofa 1]
Estaba el señor don [E]Gato
sentadito en su te[B7]jado,
marramiau, miau, [B7]miau,
sentadito en su te[E]jado.

[Estrofa 2]
Ha recibido una [E]carta
por si quiere ser ca[B7]sado,
marramiau, miau, [B7]miau,
por si quiere ser ca[E]sado.

[Estrofa 3]
con una gatita [E]blanca,
sobrina de un gato [B7]pardo,
marramiau, miau, [B7]miau,
sobrina de un gato [E]pardo.

[Estrofa 4]
El gato, por ir a [E]verla,
se ha caído del te[B7]jado,
marramiau, miau, [B7]miau,
se ha caído del te[E]jado.

[Estrofa 5]
se ha roto siete cos[E]tillas,
el espinazo y el [B7]rabo,
marramiau, miau, [B7]miau,
el espinazo y el [E]rabo.

[Estrofa 6]
Ya lo llevan a ente[E]rrar
por la calle del pes[B7]cado,
marramiau, miau, [B7]miau,
por la calle del pes[E]cado.

[Estrofa 7]
al olor de las sar[E]dinas
el gato ha resuci[B7]tado,
marramiau, miau, [B7]miau,
el gato ha resuci[E]tado.

[Estrofa 8]
Por eso dice la [E]gente:
«siete vidas tiene un [B7]gato»;
marramiau, miau, [B7]miau,
«siete vidas tiene un [E]gato».`
  },
  {
    slug: 'a-la-rurru-nino', titulo: 'A la rurru, niño', fuente: 'Canción de cuna tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/xyS-IQweElo',
    tono: 'G', capo: 1, compas: 3, bpm: 94, patron: 'D_D_D_', ritmo: 'Arrullo en tres, muy suave',
    consejos: ['G y D7. Cada pareja de versos va de G a D7 y vuelve a G al final.', 'Es una nana: rasguea con el pulgar, despacio, y baja el volumen en cada estrofa.', 'El niño que nació de día va a la dulcería y el de noche, a pasear en coche: cambia la voz para cada uno.'],
    cifrado: `[Arrullo]
A la ru[G]rru, niño, a la rurru [D7]ya,
duérmase, mi [D7]niño, duérmase [G]ya.

[Estrofa 1]
Este niño [G]lindo que nació de [D7]día
quiere que lo [D7]lleven a la dulce[G]ría.

[Estrofa 2]
Este niño [G]lindo que nació de [D7]noche
quiere que lo [D7]lleven a pasear en [G]coche.

[Arrullo final]
A la ru[G]rru, niño, a la rurru [D7]ya,
duérmase, mi [D7]niño, duérmase [G]ya.`
  },
  {
    slug: 'campana-sobre-campana', titulo: 'Campana sobre campana', fuente: 'Villancico tradicional (Andalucía)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/HefqDlURayo',
    tono: 'Am', capo: 4, compas: 4, bpm: 116, patron: 'D_DUD_DU', ritmo: 'Estrofa en menor y coro en mayor, como campanas que repican',
    consejos: ['La estrofa va en La menor (Am, Dm, E7) y el coro salta a Do mayor (C, G7): ese cambio de color es la gracia del villancico.', 'Al final del coro, E7 en «traéis» te devuelve a Am para la estrofa siguiente.', 'En el coro, marca fuerte el primer golpe de «Belén»: imita la campana.'],
    cifrado: `[Intro]
| Am | E7 | Am |

[Estrofa 1]
Cam[Am]pana sobre campana
y sobre campana [E7]una,
a[Dm]sómate a la ven[E7]tana,
verás al Niño en la [Am]cuna.

[Coro]
Be[C]lén, campanas de Be[G7]lén,
que los ángeles to[C]can,
¿qué nuevas me tra[E7]éis?

[Estrofa 2]
Reco[Am]gido tu rebaño,
¿a dónde vas, pastor[E7]cillo?
—Voy a [Dm]llevar al por[E7]tal
requesón, manteca y [Am]vino.

[Coro]
Be[C]lén, campanas de Be[G7]lén,
que los ángeles to[C]can,
¿qué nuevas me tra[E7]éis?

[Estrofa 3]
Cam[Am]pana sobre campana
y sobre campana [E7]dos,
a[Dm]sómate a esa ven[E7]tana,
porque está naciendo [Am]Dios.

[Coro]
Be[C]lén, campanas de Be[G7]lén,
que los ángeles to[C]can,
¿qué nuevas me tra[E7]éis?

[Estrofa 4]
Cami[Am]nando a medianoche,
¿dónde caminas, pas[E7]tor?
—Le [Dm]llevo al Niño que [E7]nace,
como a Dios, mi cora[Am]zón.

[Coro final]
Be[C]lén, campanas de Be[G7]lén,
que los ángeles to[C]can,
¿qué nuevas me tra[E7]éis?
| E7 | Am |`
  },
  {
    slug: 'dime-nino-de-quien-eres', titulo: 'Dime, niño, ¿de quién eres?', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/esAdlK7TJzs',
    tono: 'A', capo: 1, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Alegre, de pandereta',
    consejos: ['Tres acordes: A, D y E7. Las preguntas suben a E7 y las respuestas vuelven a A.', 'En «La Nochebuena se viene» acelera un poco el rasgueo y deja que el «tururú» lo canten todos.', 'Si el cambio a D se te atrasa, piensa primero en el dedo 3: va a la 2.ª cuerda, traste 3, y los otros dos caen a su lado.'],
    cifrado: `[Intro]
| A | E7 | A |

[Estrofa 1]
Dime, [A]niño, ¿de quién eres,
todo vestidito de [E7]blanco?
—Soy de la [D]Virgen Ma[A]ría
y del Espíritu [E7]San[A]to.

[Coro]
Re[A]suenen con alegría
los cánticos de mi [E7]tierra,
y [D]viva el Niño de [A]Dios
que nació en la Noche[E7]bue[A]na.

[Estribillo]
La Noche[A]buena se viene, tururú,
la Nochebuena se [E7]va,
y no[D]sotros nos iremos, tu[A]rurú,
y no volvere[E7]mos [A]más.

[Estrofa 2]
Dime, [A]niño, ¿de quién eres
y si te llamas Je[E7]sús?
—Soy a[D]mor en el pe[A]sebre
y sufrimiento en la [E7]cruz.[A]

[Coro]
Re[A]suenen con alegría
los cánticos de mi [E7]tierra,
y [D]viva el Niño de [A]Dios
que nació en la Noche[E7]bue[A]na.

[Estribillo final]
La Noche[A]buena se viene, tururú,
la Nochebuena se [E7]va,
y no[D]sotros nos iremos, tu[A]rurú,
y no volvere[E7]mos [A]más.`
  },
  {
    slug: 'vamos-pastores-vamos', titulo: 'Vamos, pastores, vamos', fuente: 'Villancico tradicional (Colombia y España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/W0ycKxemcIk',
    tono: 'E', capo: 0, compas: 3, bpm: 89, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, de camino a Belén',
    consejos: ['Es el villancico de la novena: el coro se canta entre todos después de cada estrofa.', 'El cambio E → B7 cae en «Belén» y vuelve a E en «Edén»; la última vuelta pasa por A antes de cerrar.', 'Cuenta «uno-dos-tres» con el pie: el golpe fuerte va en «Va» de «Vamos».'],
    cifrado: `[Intro]
| E | B7 | E |

[Coro]
[E]Vamos, pastores, vamos,
vamos a Be[B7]lén,
a ver en aquel niño
la gloria del E[E]dén,
a ver en aquel [A]niño
la [B7]gloria del E[E]dén.

[Estrofa 1]
Ese pre[E]cioso niño
yo me muero por [B7]él;
sus ojitos me encantan,
su boquita tam[E]bién,
sus ojitos me en[A]cantan,
su [B7]boquita tam[E]bién.

[Coro]
[E]Vamos, pastores, vamos,
vamos a Be[B7]lén,
a ver en aquel niño
la gloria del E[E]dén,
a ver en aquel [A]niño
la [B7]gloria del E[E]dén.

[Estrofa 2]
El padre lo a[E]caricia,
la madre mira en [B7]él,
y los dos extasiados
contemplan aquel [E]ser,
y los dos exta[A]siados
con[B7]templan aquel [E]ser.

[Coro final]
[E]Vamos, pastores, vamos,
vamos a Be[B7]lén,
a ver en aquel niño
la gloria del E[E]dén,
a ver en aquel [A]niño
la [B7]gloria del E[E]dén.`
  },
  {
    slug: 'la-paloma', titulo: 'La paloma', fuente: 'Sebastián Iradier (hacia 1863)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/RqD5eeEuIxY',
    tono: 'E', capo: 2, compas: 4, bpm: 88, patron: 'D__DD_D_', ritmo: 'Habanera: largo, corto-corto, lento y cadencioso',
    consejos: ['Es una habanera: el golpe largo del principio y los dos cortos le dan el vaivén. Toca despacio.', 'Las preguntas se quedan en B7 y las respuestas vuelven a E; en «¡Ay, chinita!» aparece A.', 'Respira después de «¡válgame Dios!» y de «que sí, señor»: son las pausas de la canción.'],
    cifrado: `[Intro]
| E | B7 | B7 | E |

[Estrofa 1]
Cuando salí de la [E]Habana, ¡válgame [B7]Dios!,
nadie me ha visto sa[B7]lir si no fui [E]yo,
y una linda guachi[E]nanga, allá voy [B7]yo,
que se vino tras de [B7]mí, que sí, se[E]ñor.

[Coro]
Si a tu ven[E]tana llega una pa[B7]loma,
trátala con ca[B7]riño, que es mi per[E]sona;
cuéntale tus a[E]mores, bien de mi [B7]vida,
corónala de [B7]flores, que es cosa [E]mía.
¡Ay, chi[E]nita, que [A]sí! ¡Ay, que [E]dame tu a[B7]mor!
¡Ay, que vente con[A]migo, chi[E]nita,
a [B7]donde vivo [E]yo!

[Estrofa 2]
El día que nos ca[E]semos, ¡válgame [B7]Dios!,
en la semana que hay que [B7]ver, me hace re[E]ír;
desde la iglesia jun[E]titos, que sí, se[B7]ñor,
nos iremos a dor[B7]mir, allá voy [E]yo.

[Coro final]
Si a tu ven[E]tana llega una pa[B7]loma,
trátala con ca[B7]riño, que es mi per[E]sona;
cuéntale tus a[E]mores, bien de mi [B7]vida,
corónala de [B7]flores, que es cosa [E]mía.
¡Ay, chi[E]nita, que [A]sí! ¡Ay, que [E]dame tu a[B7]mor!
¡Ay, que vente con[A]migo, chi[E]nita,
a [B7]donde vivo [E]yo!`
  },
  {
    slug: 'romance-del-conde-olinos', titulo: 'Romance del conde Olinos', fuente: 'Romance tradicional (España, s. XV–XVI)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/EaEc-_XkYQ0',
    tono: 'Am', capo: 0, compas: 3, bpm: 98, compasesPorLinea: 2, patron: 'D_D_DU', ritmo: 'En tres, como quien cuenta una historia',
    consejos: ['Todas las estrofas usan la misma vuelta: Am, E7, G, C y E7 de regreso a Am. Apréndela una vez y te sirve para todo el romance.', 'Es una historia larga: cambia la voz para la reina y para la infantina, y baja el volumen cuando llegan las muertes.', 'Si te cansas, toca solo el bajo y un golpe por compás en las estrofas del medio.'],
    cifrado: `[Intro]
| Am | E7 | Am |

[Estrofa 1]
Madru[Am]gaba el conde Olinos,
mañanita de San [E7]Juan,
a dar [G]agua a su ca[C]ballo
a las o[E7]rillas del [Am]mar.

[Estrofa 2]
Mientras [Am]el caballo bebe
canta un hermoso can[E7]tar;
las [G]aves que iban vo[C]lando
se pa[E7]raban a escu[Am]char.

[Estrofa 3]
Desde la [Am]torre más alta
la reina le oyó can[E7]tar:
—Mira, [G]hija, cómo [C]canta
la si[E7]rena de la [Am]mar.

[Estrofa 4]
—No es la si[Am]renita, madre,
que esa tiene otro can[E7]tar;
es la [G]voz del conde O[C]linos,
que por [E7]mí penando es[Am]tá.

[Estrofa 5]
—Si por tus a[Am]mores pena,
yo le mandaré ma[E7]tar,
que para ca[G]sar con[C]tigo
le falta [E7]sangre re[Am]al.

[Estrofa 6]
—No le [Am]mande matar, madre,
no le mande usted ma[E7]tar,
que si [G]mata al conde O[C]linos
a mí la [E7]muerte me [Am]da.

[Estrofa 7]
Guardias man[Am]daba la reina
al conde Olinos bus[E7]car,
que le [G]maten a lan[C]zadas
y echen su [E7]cuerpo a la [Am]mar.

[Estrofa 8]
La in[Am]fantina, con gran pena,
no cesaba de llo[E7]rar;
él mu[G]rió a la media[C]noche,
y ella a los [E7]gallos can[Am]tar.

[Estrofa 9]
A ella, como [Am]hija de reyes,
la entierran en el al[E7]tar,
y a él, [G]como hijo de [C]condes,
unos [E7]pasos más a[Am]trás.

[Estrofa 10]
De ella [Am]nació un rosal blanco,
de él nació un espino al[E7]bar;
crece el [G]uno, crece el [C]otro,
los dos se [E7]van a jun[Am]tar.

[Estrofa 11]
La reina, [Am]llena de envidia,
ambos los mandó cor[E7]tar;
el ga[G]lán que los cor[C]taba
no ce[E7]saba de llo[Am]rar.

[Estrofa 12]
De ella na[Am]ció una garza,
de él un fuerte gavi[E7]lán;
juntos [G]vuelan por el [C]cielo,
juntos [E7]vuelan, par a [Am]par.`
  },
  {
    slug: 'los-cuatro-muleros', titulo: 'Los cuatro muleros', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/EHaeKyhW9aQ',
    tono: 'Em', capo: 4, compas: 3, bpm: 127, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, ligera, con aire andaluz',
    consejos: ['La bajada Em → D → G → B7 es la cadencia andaluza: suena a flamenco aunque sean acordes abiertos.', '«Mamita mía» siempre cae en B7: deja que suene antes de volver a Em.', 'Toca rápido pero sin correr: cuenta «uno-dos-tres» y acentúa el uno.'],
    cifrado: `[Intro]
| Em | D | G | B7 |

[Estrofa 1]
De los [Em]cuatro muleros
que van al [B7]agua,
el de la [D]mula [G]torda,
ma[B7]mita mía,
me roba el [Em]alma.

[Estrofa 2]
De los [Em]cuatro muleros
que van al [B7]río,
el de la [D]mula [G]torda,
ma[B7]mita mía,
es mi ma[Em]río.

[Estrofa 3]
¿A qué [Em]buscas la lumbre
la calle ar[B7]riba,
si de tu [D]cara [G]sale,
ma[B7]mita mía,
la brasa [Em]viva?
| D | G | B7 | Em |`
  },
  {
    slug: 'ay-del-chiquirritin', titulo: 'Ay, del chiquirritín', fuente: 'Villancico tradicional (Navarra, España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/DyUo4gh-VwQ',
    tono: 'A', capo: 2, compas: 3, bpm: 94, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, saltarín, con pandereta',
    consejos: ['A y E7 hacen casi todo el villancico; D aparece solo en «queridín».', 'El estribillo es un trabalenguas: dilo primero despacio, sin guitarra, y luego súmale el rasgueo.', 'En las estrofas baja el volumen y vuelve a subirlo en cada «¡Ay!» del estribillo.'],
    cifrado: `[Intro]
| A | E7 | A |

[Estribillo]
¡Ay, del chiqui[A]rritín, chiquirri[E7]quitín,
metidito entre [A]pajas!
¡Ay, del chiqui[A]rritín, chiquirri[E7]quitín,
que[D]ridín, que[E7]ridito del [A]alma!

[Estrofa 1]
Entre un [A]buey y una mula
Dios ha na[E7]cido,
y en un pobre pe[E7]sebre
lo han reco[A]gido.

[Estribillo]
¡Ay, del chiqui[A]rritín, chiquirri[E7]quitín,
metidito entre [A]pajas!
¡Ay, del chiqui[A]rritín, chiquirri[E7]quitín,
que[D]ridín, que[E7]ridito del [A]alma!

[Estrofa 2]
Por de[A]bajo del arco
del porta[E7]lito
se descubre a Ma[E7]ría,
José y el [A]Niño.

[Estribillo final]
¡Ay, del chiqui[A]rritín, chiquirri[E7]quitín,
metidito entre [A]pajas!
¡Ay, del chiqui[A]rritín, chiquirri[E7]quitín,
que[D]ridín, que[E7]ridito del [A]alma!`
  },
  {
    slug: 'matarile', titulo: 'Matarile', fuente: 'Juego de corro tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/Quy3RbKdmVg',
    tono: 'E', capo: 1, compas: 4, bpm: 130, patron: 'D_DUD_DU', ritmo: 'Diálogo entre dos filas, de ida y vuelta',
    consejos: ['Solo E y B7: cada pregunta va a B7 en «rile rile» y la respuesta vuelve a E en «rile ron».', 'Se juega en dos filas que se acercan y se alejan: una canta la pregunta y la otra responde.', 'Cambia el nombre y el oficio en cada vuelta; el «¡chimpón!» del final va con un golpe seco.'],
    cifrado: `[Intro]
| E | B7 | E |

[Primera fila]
Ambo [E]ató, matarile, rile, [B7]rile,
ambo ató, matarile, rile, [E]ron.

[Segunda fila]
¿Qué quiere [E]usted? Matarile, rile, [B7]rile,
¿qué quiere usted? Matarile, rile, [E]ron.

[Primera fila]
Yo quiero un [E]paje, matarile, rile, [B7]rile,
yo quiero un paje, matarile, rile, [E]ron.

[Segunda fila]
Escoja [E]usted, matarile, rile, [B7]rile,
escoja usted, matarile, rile, [E]ron.

[Primera fila]
Escojo a [E]Ana, matarile, rile, [B7]rile,
escojo a Ana, matarile, rile, [E]ron.

[Segunda fila]
¿Qué oficio le [E]pondremos? Matarile, rile, [B7]rile,
¿qué oficio le pondremos? Matarile, rile, [E]ron.

[Primera fila]
La pondremos [E]costurera, matarile, rile, [B7]rile,
la pondremos costurera, matarile, rile, [E]ron.

[Segunda fila]
Ese oficio sí le [E]gusta, matarile, rile, [B7]rile,
ese oficio sí le gusta, matarile, rile, [E]ron.

[Todos]
Celebremos todos [E]juntos, matarile, rile, [B7]rile,
celebremos todos juntos, matarile, rile, [E]ron. ¡Chim[B7]pón! [E]`
  },
  {
    slug: 'dona-ana', titulo: 'Doña Ana', fuente: 'Juego de ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/meQYXRVFC44',
    tono: 'C', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Ronda que gira y se detiene para preguntar',
    consejos: ['C y G7. La ronda gira mientras se canta y se detiene en cada pregunta.', 'Las respuestas de doña Ana se dicen, sin guitarra; vuelve a rasguear cuando la ronda gira otra vez.', 'Al final, cuando doña Ana sale a perseguir, termina con un golpe fuerte en C.'],
    cifrado: `[Intro]
| C | G7 | C |

[Ronda]
Vamos a la [C]huerta
del toro toron[G7]jil
a ver a doña [G7]Ana
comiendo pere[C]jil.

[Coro]
Doña Ana no está [C]aquí,
ella está en su ver[G7]gel,
abriendo la [G7]rosa
y cerrando el cla[C]vel.

[Pregunta 1]
—¿Cómo está doña [C]Ana?
—Doña Ana se está pei[G7]nando.

[Ronda]
Vamos a la [C]huerta
del toro toron[G7]jil
a ver a doña [G7]Ana
comiendo pere[C]jil.

[Pregunta 2]
—¿Cómo está doña [C]Ana?
—Doña Ana está en[G7]ferma.

[Ronda]
Vamos a la [C]huerta
del toro toron[G7]jil
a ver a doña [G7]Ana
comiendo pere[C]jil.

[Pregunta 3]
—¿Cómo está doña [C]Ana?
—Doña Ana se mu[G7]rió.

[Final]
¡Doña Ana se le[C]vanta
y sale a perse[G7]guir!
¡Corran, que doña [G7]Ana
los va a alcan[C]zar!`
  },
  {
    slug: 'quisiera-ser-tan-alta', titulo: 'Quisiera ser tan alta', fuente: 'Canción popular tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/DEvRILNG8g0',
    tono: 'E', capo: 0, compas: 3, bpm: 136, patron: 'D_DUDU', ritmo: 'En tres, como un vals de patio',
    consejos: ['Cada estrofa se canta en dos mitades iguales: la primera termina en B7 y la segunda vuelve a E.', 'Los «¡ay, ay!» y las repeticiones («como la luna, como la luna») son el eco: cántalos más suave.', 'Si el cambio a B7 llega tarde, prepara el dedo 1 en la 4.ª cuerda, traste 1, mientras cantas «¡ay, ay!».'],
    cifrado: `[Intro]
| E | B7 | E |

[Estrofa 1]
Qui[E]siera ser tan alta como la [B7]luna,
¡ay, ay!, como la luna, como la [E]luna,
para ver los soldados de Cata[B7]luña,
¡ay, ay!, de Cataluña, de Cata[E]luña.

[Estrofa 2]
De [E]Cataluña vengo de servir al [B7]rey,
¡ay, ay!, de servir al rey, de servir al [E]rey,
y traigo la licencia de mi coro[B7]nel,
¡ay, ay!, de mi coronel, de mi coro[E]nel.

[Estrofa 3]
Al pa[E]sar por el puente de Santa [B7]Clara,
¡ay, ay!, de Santa Clara, de Santa [E]Clara,
se me cayó el anillo dentro del [B7]agua,
¡ay, ay!, dentro del agua, dentro del [E]agua.

[Estrofa 4]
Por sa[E]car el anillo saqué un te[B7]soro,
¡ay, ay!, saqué un tesoro, saqué un te[E]soro:
una Virgen de plata y un Cristo de [B7]oro,
¡ay, ay!, y un Cristo de oro, y un Cristo de [E]oro.`
  },
  {
    slug: 'ahora-que-vamos-despacio', titulo: 'Ahora que vamos despacio', fuente: 'Canción popular tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/V3m4OQjEZ_Q',
    tono: 'C', capo: 0, compas: 4, bpm: 120, patron: 'D_DUD_DU', ritmo: 'De marcha, para cantar caminando',
    consejos: ['C y G7. El «tralará» siempre cae en G7 y la repetición del verso vuelve a C.', 'Es la canción de las mentiras: cada estrofa dice algo al revés; exagera la voz en lo absurdo.', 'Marca el paso con el rasgueo: abajo en cada pisada.'],
    cifrado: `[Intro]
| C | G7 | C |

[Estrofa 1]
Ahora que vamos des[C]pacio,
vamos a contar men[G7]tiras, tralará,
vamos a contar men[C]tiras, tralará,
vamos a contar men[G7]ti[C]ras.

[Estrofa 2]
Por el mar corren las [C]liebres,
por el monte las sar[G7]dinas, tralará,
por el monte las sar[C]dinas, tralará,
por el monte las sar[G7]di[C]nas.

[Estrofa 3]
Salí de mi campa[C]mento
con hambre de seis se[G7]manas, tralará,
con hambre de seis se[C]manas, tralará,
con hambre de seis se[G7]ma[C]nas.

[Estrofa 4]
Me encontré con un al[C]mendro
cargadito de man[G7]zanas, tralará,
cargadito de man[C]zanas, tralará,
cargadito de man[G7]za[C]nas.

[Estrofa 5]
Empecé a tirarle [C]piedras
y caían ave[G7]llanas, tralará,
y caían ave[C]llanas, tralará,
y caían ave[G7]lla[C]nas.

[Estrofa 6]
Con el ruido de las [C]nueces
salió el amo del pe[G7]ral, tralará,
salió el amo del pe[C]ral, tralará,
salió el amo del pe[G7]ral.[C]

[Estrofa 7]
«Chiquillo, no tires [C]piedras,
que no es mío el melo[G7]nar», tralará,
que no es mío el melo[C]nar, tralará,
que no es mío el melo[G7]nar.[C]`
  },
  {
    slug: 'madre-en-la-puerta-hay-un-nino', titulo: 'Madre, en la puerta hay un niño', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/ZAsqkg8Svl4',
    tono: 'Em', capo: 0, compas: 3, bpm: 98, compasesPorLinea: 2, patron: 'D_D_DU', ritmo: 'En tres, sereno, como quien cuenta',
    consejos: ['Toda la canción vive en Mi menor: Em, Am y B7. La estrofa pregunta con B7 y la respuesta vuelve a Em.', 'En «Pues dile que entre» el rasgueo se suaviza: es la parte más tierna.', 'Cuenta la historia: la madre, la patrona y el niño hablan; cambia el tono de voz para cada uno.'],
    cifrado: `[Intro]
| Em | Am | B7 | Em |

[Estrofa 1]
Madre, en la [Em]puerta hay un niño
más hermoso que el sol [B7]bello,
diciendo que tiene [B7]frío
porque viene medio en [Em]cueros.

[Respuesta 1]
Pues [Am]dile que entre
y se calen[Em]tará,
porque en esta [B7]tierra
ya no hay cari[Em]dad.

[Estrofa 2]
Entró el [Em]niño y se sentó,
y mientras se calen[B7]taba,
le pregunta la pa[B7]trona
de qué tierra y de qué [Em]patria.

[Respuesta 2]
—Mi [Am]padre es del cielo,
mi madre tam[Em]bién;
yo bajé a la [B7]tierra
para pade[Em]cer.

[Estrofa 3]
Hazle la [Em]cama a este niño
en la alcoba y con pri[B7]mor.
—No me la haga usted, se[B7]ñora,
que mi cama es un rin[Em]cón.

[Respuesta 3]
Mi [Am]cama es el suelo
desde que na[Em]cí,
y hasta que me [B7]muera
ha de ser a[Em]sí.`
  },
  {
    slug: 'el-floron', titulo: 'El florón', fuente: 'Juego tradicional (Colombia)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/AOjvgGFNqdI',
    tono: 'C', capo: 0, compas: 4, bpm: 120, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Mientras el florón pasa de mano en mano',
    consejos: ['C y G7: el florón (una piedrita o una flor) pasa escondido de mano en mano mientras suena la canción.', 'En «¿Dónde está el florón?» para de rasguear: quien adivine quién lo tiene, gana.', 'Canta despacio la primera vez para que los niños alcancen a pasar el florón sin que se vea.'],
    cifrado: `[Intro]
| C | G7 | C |

[Juego]
El florón está en mis [C]manos,
de mis manos ya pa[G7]só;
las monjitas carme[G7]litas
se fueron a Popa[C]yán
a buscar lo que han per[C]dido
debajo del arra[G7]yán.
¿Dónde está el flo[C]rón?

[Otra vuelta]
El florón está en mis [C]manos,
de mis manos ya pa[G7]só;
las monjitas carme[G7]litas
se fueron a Popa[C]yán
a buscar lo que han per[C]dido
debajo del arra[G7]yán.
¿Dónde está el flo[C]rón?`
  },
  {
    slug: 'la-mar-estaba-serena', titulo: 'La mar estaba serena', fuente: 'Canción de juego tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/2qF2PpxN6ug',
    tono: 'C', capo: 0, compas: 3, bpm: 86, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, mecida como las olas',
    consejos: ['Solo C y G7, siempre en el mismo lugar: cuando aprendes la primera estrofa ya sabes toda la canción.', 'El juego es cambiar todas las vocales por una sola: a, e, i, o, u. Ve despacio en la «i» y la «u», que son las más difíciles.', 'Rasguea suave y largo, como una ola que va y viene.'],
    cifrado: `[Intro]
| C | G7 | C |

[Estrofa]
La mar es[C]taba serena,
serena estaba la [G7]mar,
la mar estaba se[G7]rena,
serena estaba la [C]mar.

[Con a]
La mar as[C]taba sarana,
sarana astaba la [G7]mar,
la mar astaba sa[G7]rana,
sarana astaba la [C]mar.

[Con e]
Le mer es[C]tebe serene,
serene estebe le [G7]mer,
le mer estebe se[G7]rene,
serene estebe le [C]mer.

[Con i]
Li mir is[C]tibi sirini,
sirini istibi li [G7]mir,
li mir istibi si[G7]rini,
sirini istibi li [C]mir.

[Con o]
Lo mor os[C]tobo sorono,
sorono ostobo lo [G7]mor,
lo mor ostobo so[G7]rono,
sorono ostobo lo [C]mor.

[Con u]
Lu mur us[C]tubu surunu,
surunu ustubu lu [G7]mur,
lu mur ustubu su[G7]runu,
surunu ustubu lu [C]mur.`
  },
  {
    slug: 'anton-pirulero', titulo: 'Antón Pirulero', fuente: 'Juego de prendas tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/z5oX6VLizYk',
    tono: 'C', capo: 1, compas: 4, bpm: 125, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Rápida, mientras cada uno imita su oficio',
    consejos: ['C y G7. Cada jugador imita un instrumento u oficio; quien hace de Antón cambia de oficio y el que no lo sigue paga prenda.', 'Repite la canción subiendo un poco la velocidad en cada vuelta.', 'Marca fuerte el golpe de «Antón»: es la señal para cambiar de imitación.'],
    cifrado: `[Intro]
| C | G7 | C |

[Juego]
An[C]tón, Antón,
Antón Piru[G7]lero,
cada cual, cada [G7]cual
atienda su [C]juego,
y el que no lo a[C]tienda
paga[G7]rá una [C]prenda.

[Otra vuelta]
An[C]tón, Antón,
Antón Piru[G7]lero,
cada cual, cada [G7]cual
atienda su [C]juego,
y el que no lo a[C]tienda
paga[G7]rá una [C]prenda.`
  },
  {
    slug: 'el-farolero', titulo: 'El farolero', fuente: 'Canción de juego tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/yoDftv_SbhI',
    tono: 'C', capo: 0, compas: 4, bpm: 121, patron: 'D_D_D_D_', ritmo: 'De paso firme, subiendo la escalera',
    consejos: ['C y G7. En «Dos y dos son cuatro» los acordes cambian cada verso: es la cuenta del farolero.', 'La cuenta va de ocho en ocho (16, 24, 32): cántala más despacio la primera vez.', 'Termina en C con un golpe largo en «me arrodillo yo».'],
    cifrado: `[Intro]
| C | G7 | C |

[Estrofa]
Yo soy el fa[C]rolero
de la Puerta del [G7]Sol;
cojo la es[G7]calera
y enciendo el fa[C]rol.
Después de encen[C]derlo
me pongo a con[G7]tar,
y siempre me [G7]sale
la cuenta ca[C]bal.

[La cuenta]
Dos y dos son [C]cuatro,
cuatro y dos son [G7]seis,
seis y dos son [G7]ocho,
y ocho, dieci[C]séis,
y ocho, veinti[C]cuatro,
y ocho, treinta y [G7]dos;
ánimas ben[G7]ditas,
me arrodillo [C]yo.`
  },
  {
    slug: 'para-pedir-posada', titulo: 'Para pedir posada', fuente: 'Canto tradicional de las posadas (México)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/DMdwwlho39k',
    tono: 'A', capo: 3, compas: 4, bpm: 88, patron: 'D_DUD_DU', ritmo: 'Diálogo entre los de afuera y los de adentro',
    consejos: ['Se canta en dos grupos: los peregrinos afuera y los caseros adentro, separados por una puerta.', 'Todas las coplas usan A y E7; el «Entren, santos peregrinos» final pasa por D y es la parte más alegre.', 'Afuera canta suave y cansado; adentro, más duro hasta que reconocen a José y María.'],
    cifrado: `[Intro]
| A | E7 | A |

[Afuera]
En el nombre del [A]cielo
os pido po[E7]sada,
pues no puede an[E7]dar
mi esposa a[A]mada.

[Adentro]
Aquí no es me[A]són,
sigan ade[E7]lante,
yo no puedo a[E7]brir,
no sea algún tu[A]nante.

[Afuera]
No seas inhu[A]mano,
tennos cari[E7]dad,
que el Dios de los [E7]cielos
te lo premia[A]rá.

[Adentro]
Ya se pueden [A]ir
y no moles[E7]tar,
porque si me en[E7]fado
os voy a apale[A]ar.

[Afuera]
Venimos ren[A]didos
desde Naza[E7]ret;
yo soy carpin[E7]tero
de nombre Jo[A]sé.

[Adentro]
No me importa el [A]nombre,
déjenme dor[E7]mir,
pues que yo les [E7]digo
que no hemos de a[A]brir.

[Afuera]
Posada te [A]pide,
amado ca[E7]sero,
por solo una [E7]noche
la Reina del [A]Cielo.

[Adentro]
Pues si es una [A]reina
quien lo soli[E7]cita,
¿cómo es que de [E7]noche
anda tan so[A]lita?

[Afuera]
Mi esposa es Ma[A]ría,
es Reina del [E7]Cielo,
y madre va a [E7]ser
del Divino [A]Verbo.

[Adentro]
¿Eres tú, Jo[A]sé?
¿Tu esposa es Ma[E7]ría?
Entren, pere[E7]grinos,
no los cono[A]cía.

[Afuera]
Dios pague, se[A]ñores,
vuestra cari[E7]dad,
y que os colme el [E7]cielo
de felici[A]dad.

[Todos]
¡Dichosa la [A]casa
que abriga este [E7]día
a la Virgen [E7]pura,
la hermosa Ma[A]ría!

[Entren, santos peregrinos]
Entren, santos pere[A]grinos, peregrinos,
reciban este rin[E7]cón,
que aunque es pobre la mo[E7]rada, la morada,
os la doy de cora[A]zón.
| D | A | E7 | A |`
  },
  {
    slug: 'la-pinata', titulo: 'La piñata', fuente: 'Canto tradicional de las posadas (México)', idioma: 'es', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/NUbFFdAQ6dc',
    tono: 'E', capo: 1, compas: 4, bpm: 120, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Rápida, al ritmo de los palazos',
    consejos: ['E y B7, cambio en cada verso: aguanta el ritmo aunque todos griten.', 'La cuenta («ya le diste uno, ya le diste dos…») va más despacio para que quien pega sepa cuánto le queda.', 'Las dos coplas del final se cantan cuando la piñata se rompe: sube el volumen.'],
    cifrado: `[Intro]
| E | B7 | E |

[Dale, dale]
Dale, dale, [E]dale,
no pierdas el [B7]tino,
porque si lo [B7]pierdes
pierdes el ca[E]mino.

[La cuenta]
Ya le diste [E]uno,
ya le diste [B7]dos,
ya le diste [B7]tres
y tu tiempo se aca[E]bó.

[Dale, dale]
Dale, dale, [E]dale,
no pierdas el [B7]tino,
porque si lo [B7]pierdes
pierdes el ca[E]mino.

[Copla 1]
No quiero [E]oro,
ni quiero [B7]plata,
yo lo que [B7]quiero
es romper la pi[E]ñata.

[Copla 2]
Echen con[E]fites
y cane[B7]lones
pa' los mu[B7]chachos
que son muy tra[E]gones.`
  },
  {
    slug: 'al-alimon', titulo: 'Al alimón', fuente: 'Juego de puente tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/waEXbF7k5OA',
    tono: 'E', capo: 1, compas: 4, bpm: 123, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Diálogo entre los dos que hacen el puente y la fila',
    consejos: ['E y B7: cada verso empieza en E y el segundo verso de cada pareja va a B7.', 'Dos niños hacen el puente con los brazos y la fila responde; turna las voces.', 'En «que pase el caballero», la fila pasa bajo el puente: sigue rasgueando y cierra en E cuando atrapen a alguien.'],
    cifrado: `[Intro]
| E | B7 | E |

[El puente]
Al ali[E]món, al alimón,
que se ha roto la [B7]fuente.

[La fila]
Al ali[E]món, al alimón,
mandadla a compo[B7]ner.

[El puente]
Al ali[E]món, al alimón,
no tenemos di[B7]nero.

[La fila]
Al ali[E]món, al alimón,
nosotros lo te[B7]nemos.

[El puente]
Al ali[E]món, al alimón,
¿de qué es el di[B7]nero?

[La fila]
Al ali[E]món, al alimón,
de cáscaras de [B7]huevo.

[El puente]
Al ali[E]món, al alimón,
que pase el caba[B7]llero.
| B7 | E |`
  },
  {
    slug: 'pase-misi', titulo: 'Pase misí, pase misá', fuente: 'Juego de puente tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/TjR7lGBA5gE',
    tono: 'C', capo: 1, compas: 4, bpm: 120, patron: 'D_DUD_DU', ritmo: 'De paso, mientras la fila cruza el puente',
    consejos: ['Solo C y G: buena para empezar a cambiar acordes con una canción completa.', 'Repítela hasta que el puente atrape a alguien; el último «quedarán» va lento.', 'Mientras pasa la fila, rasguea solo hacia abajo y deja el abajo-arriba para la última vuelta.'],
    cifrado: `[Intro]
| C | G | C |

[Juego]
Pase mi[C]sí, pase misá,
por la puerta de Alca[G]lá;
los de a[C]delante corren mucho,
los de a[G]trás se queda[C]rán.

[Otra vuelta]
Pase mi[C]sí, pase misá,
por la puerta de Alca[G]lá;
los de a[C]delante corren mucho,
los de a[G]trás se queda[C]rán.`
  },
  {
    slug: 'chocolate-molinillo', titulo: 'Chocolate, molinillo', fuente: 'Retahíla de juego tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    tono: 'G', capo: 0, compas: 4, bpm: 112, patron: 'D_D_D_D_', ritmo: 'Golpes parejos, como el molinillo que bate',
    consejos: ['G y D: un cambio por verso.', 'Al decir «a estirar», los niños estiran los brazos; detén el rasgueo y retómalo en «que el demonio va a pasar».', 'Repítela cada vez más rápido, como el molinillo.'],
    cifrado: `[Juego]
Choco[G]late, molinillo,
corre, corre, que te [D]pillo;
a esti[G]rar, a estirar,
que el de[D]monio va a pa[G]sar.

[Más rápido]
Choco[G]late, molinillo,
corre, corre, que te [D]pillo;
a esti[G]rar, a estirar,
que el de[D]monio va a pa[G]sar.`
  },
  {
    slug: 'a-mi-burro', titulo: 'A mi burro', fuente: 'Canción infantil tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/gKkrMgGzN7E',
    tono: 'E', capo: 2, compas: 3, bpm: 97, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, con paso de burrito',
    consejos: ['E y B7. Cada estrofa es igual: la queja va a B7 y el remedio del médico vuelve a E.', 'Señala la parte del cuerpo que le duele al burro en cada estrofa; los niños la tocan.', 'La última estrofa es la de la cura: cántala más alegre y termina con un golpe largo en E.'],
    cifrado: `[Intro]
| E | B7 | E |

[Estrofa 1]
A mi [E]burro, a mi burro
le duele la ca[B7]beza,
y el médico le ha [B7]puesto
una corbata [E]negra.

[Estrofa 2]
A mi [E]burro, a mi burro
le duele la gar[B7]ganta,
y el médico le ha [B7]puesto
una bufanda [E]blanca.

[Estrofa 3]
A mi [E]burro, a mi burro
le duelen las o[B7]rejas,
y el médico le ha [B7]puesto
una gorrita [E]negra.

[Estrofa 4]
A mi [E]burro, a mi burro
le duelen las pe[B7]zuñas,
y el médico le ha [B7]puesto
emplasto de le[E]chugas.

[Estrofa 5]
A mi [E]burro, a mi burro
le duele el cora[B7]zón,
y el médico le ha [B7]dado
gotitas de li[E]món.

[Estrofa 6]
A mi [E]burro, a mi burro
ya no le duele [B7]nada,
y el médico le ha [B7]dado
jarabe de man[E]zana.`
  },
  {
    slug: 'tres-morillas', titulo: 'Tres morillas me enamoran', fuente: 'Cancionero Musical de Palacio (hacia 1500), anónimo', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/ovR1tf1aBS4',
    tono: 'Am', capo: 5, compas: 3, bpm: 96, compasesPorLinea: 2, patron: 'D_D_DU', ritmo: 'En tres, de danza antigua',
    consejos: ['Es una canción de hace más de quinientos años: suena antigua porque gira alrededor de Am y G, sin dominante séptima.', 'El estribillo «Axa y Fátima y Marién» se repite después de cada estrofa; pronuncia «Axa» como «Aja».', 'Rasguea con el pulgar, suave y parejo, como un laúd.'],
    cifrado: `[Intro]
| Am | G | Am |

[Estribillo]
Tres mo[Am]rillas me ena[G]moran
en Ja[Am]én:
Axa y [C]Fátima y Ma[G]ri[Am]én.

[Estrofa 1]
Tres mo[Am]rillas tan gar[G]ridas
iban a co[C]ger o[G]livas,
y ha[Am]llábanlas co[G]gidas
en Ja[Am]én:
Axa y [C]Fátima y Ma[G]ri[Am]én.

[Estrofa 2]
Y ha[Am]llábanlas co[G]gidas,
y tor[C]naban des[G]maídas,
y las [Am]colores per[G]didas
en Ja[Am]én:
Axa y [C]Fátima y Ma[G]ri[Am]én.

[Estrofa 3]
Tres mo[Am]ricas tan lo[G]zanas,
tres mo[C]ricas tan lo[G]zanas,
iban a co[Am]ger man[G]zanas
a Ja[Am]én:
Axa y [C]Fátima y Ma[G]ri[Am]én.`
  },
  {
    slug: 'juan-pequeno-baila', titulo: 'Juan Pequeño baila', fuente: 'Canción de juego tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/GK-6HqJxHdg',
    tono: 'C', capo: 2, compas: 4, bpm: 138, patron: 'D_D_D_D_', ritmo: 'De baile, moviendo cada parte del cuerpo',
    consejos: ['Con cejilla en el 2.º traste. Las tres primeras vueltas van en C y G; desde el codo la canción sube un tono y pasa a D y A, sin mover la cejilla. El baile va en el primer acorde y la parte del cuerpo cae en el segundo.', 'En cada vuelta se baila con una parte nueva: dedo, pie, rodilla, codo, cabeza… y al final con todo el cuerpo.', 'Sube un poco la velocidad en cada vuelta y frena en la última.'],
    cifrado: `[Intro]
| C | G | C |

[Con el dedo]
Juan Pe[C]queño baila, baila, baila, baila,
Juan Pe[C]queño baila, baila con el [G]dedo,
con el dedo, dedo, dedo,
así baila Juan Pe[C]queño.

[Con el pie]
Juan Pe[C]queño baila, baila, baila, baila,
Juan Pe[C]queño baila, baila con el [G]pie,
con el pie, pie, pie,
así baila Juan Pe[C]queño.

[Con la rodilla]
Juan Pe[C]queño baila, baila, baila, baila,
Juan Pe[C]queño baila, baila con la ro[G]dilla,
con la rodilla, dilla, dilla,
así baila Juan Pe[C]queño.

[Con el codo]
Juan Pe[D]queño baila, baila, baila, baila,
Juan Pe[D]queño baila, baila con el [A]codo,
con el codo, codo, codo,
así baila Juan Pe[D]queño.

[Con la cabeza]
Juan Pe[D]queño baila, baila, baila, baila,
Juan Pe[D]queño baila, baila con la ca[A]beza,
con la cabeza, beza, beza,
así baila Juan Pe[D]queño.

[Con todo el cuerpo]
Juan Pe[D]queño baila, baila, baila, baila,
Juan Pe[D]queño baila, baila con el [A]cuerpo,
con el cuerpo, cuerpo, cuerpo,
así baila Juan Pe[D]queño.`
  },
  {
    slug: 'el-puente-esta-quebrado', titulo: 'El puente está quebrado', fuente: 'Juego de puente tradicional (Colombia)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/X6cbU1Y6m4w',
    tono: 'C', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Mientras la fila pasa bajo el puente',
    consejos: ['C y G7. Dos niños hacen el puente con los brazos y la fila pasa por debajo mientras suena.', 'En «se ha de quedar» el puente baja los brazos y atrapa a alguien: corta el rasgueo en seco en C.', 'Es la versión colombiana del juego de «Al alimón».'],
    cifrado: `[Intro]
| C | G7 | C |

[Juego]
El puente está que[C]brado,
¿con qué lo cura[G7]remos?
Con cáscaras de [G7]huevo,
burritos al po[C]trero.
Que pase el rey,
que ha de pa[G7]sar,
que el hijo del [G7]conde
se ha de que[C]dar.

[Otra vuelta]
El puente está que[C]brado,
¿con qué lo cura[G7]remos?
Con cáscaras de [G7]huevo,
burritos al po[C]trero.
Que pase el rey,
que ha de pa[G7]sar,
que el hijo del [G7]conde
se ha de que[C]dar.`
  },
  {
    slug: 'agua-de-limones', titulo: 'Agua de limones', fuente: 'Ronda tradicional (Colombia y México)', idioma: 'es', tema: 'infantil', nivel: 1,
    tono: 'C', capo: 0, compas: 4, bpm: 112, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda que gira y se para en el «¡hey!»',
    consejos: ['Solo C y G: un cambio por verso.', 'En el «¡hey!» la ronda se detiene y los niños se agrupan; el que queda solo sale de la ronda. Para el rasgueo en seco.', 'Vuelve a empezar cada vez un poco más rápido.'],
    cifrado: `[Ronda]
Agua de li[C]mones,
vamos a ju[G]gar;
el que quede [G]solo,
solo queda[C]rá. ¡Hey!

[Otra vuelta]
Agua de li[C]mones,
vamos a ju[G]gar;
el que quede [G]solo,
solo queda[C]rá. ¡Hey!`
  },
  {
    slug: 'la-loba-parda', titulo: 'La loba parda', fuente: 'Romance tradicional (Extremadura y Castilla)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/VS3gsK63DY8',
    tono: 'Am', capo: 5, compas: 6, bpm: 97, patron: 'DDUDDU', ritmo: 'Romance en seis, con vaivén: abajo, abajo, arriba en cada pulso',
    consejos: ['Todas las estrofas usan la misma vuelta: Am y E7 en la primera mitad, G y C en la segunda, y E7 de vuelta a Am.', 'Es una historia con personajes: el pastor, la loba y los perros. Cambia la voz cuando habla cada uno.', 'Toma aire al final de cada estrofa: el último verso cae en Am y ahí descansas.'],
    cifrado: `[Intro]
| Am | E7 | Am |

[Estrofa 1]
Estando [Am]yo en la mi choza
pintando la mi ca[E7]yada,
las ca[G]brillas altas [C]iban
y la [E7]luna reba[Am]jada.

[Estrofa 2]
Mal bar[Am]runtan las ovejas,
no paran en la ma[E7]jada.
Vide ve[G]nir siete [C]lobos
por una os[E7]cura ca[Am]ñada.

[Estrofa 3]
Venían e[Am]chando suertes
cuál entrará a la ma[E7]jada;
le tocó a [G]una loba [C]vieja,
pati[E7]tuerta, cana y [Am]parda,

[Estrofa 4]
que te[Am]nía los colmillos
como puntas de na[E7]vaja.
Dio tres [G]vueltas al re[C]dil
y no pudo [E7]sacar [Am]nada;

[Estrofa 5]
a la [Am]otra vuelta que dio
sacó la borrega [E7]blanca,
hija de [G]la oveja [C]churra,
nieta [E7]de la oveja [Am]cana.

[Estrofa 6]
—¡Aquí, mis [Am]siete cachorros,
aquí, mi perra tru[E7]jillana!
¡Aquí, el [G]perro truji[C]llano!
¡A co[E7]rrer la loba [Am]parda!

[Estrofa 7]
Si me co[Am]bráis la borrega,
cenaréis leche y ho[E7]gaza;
y si [G]no me la co[C]bráis,
cena[E7]réis de mi ca[Am]yada.

[Estrofa 8]
Los perros [Am]tras de la loba
las uñas se desga[E7]rraban;
siete [G]leguas la co[C]rrieron
por unas [E7]sierras muy [Am]agrias.

[Estrofa 9]
Al su[Am]bir un cotorrito
la loba ya va can[E7]sada:
—Tomad, [G]perros, la bo[C]rrega,
sana y [E7]buena como es[Am]taba.

[Estrofa 10]
—No que[Am]remos la borrega
de tu boca alo[E7]bada,
que que[G]remos tu pe[C]llejo
pa'l pas[E7]tor una za[Am]marra;

[Estrofa 11]
el [Am]rabo para correas
para atacarse las [E7]bragas,
de la ca[G]beza un zu[C]rrón
para me[E7]ter las cu[Am]charas,

[Estrofa 12]
y las [Am]tripas para vihuelas
para que bailen las [E7]damas.
| G | C | E7 | Am |`
  },
  {
    slug: 'este-nino-tiene-sueno', titulo: 'Este niño tiene sueño', fuente: 'Nanas tradicionales (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/fFDuNssfm1Q',
    tono: 'D', capo: 0, compas: 3, bpm: 77, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Nana en tres, muy lenta',
    consejos: ['D, G y A7, despacio: un golpe suave por tiempo.', 'Son tres coplas de cuna que se cantan juntas; puedes repetir la primera al final hasta que el niño se duerma.', 'Baja el volumen en cada copla y termina tocando solo el bajo de D.'],
    cifrado: `[Copla 1]
Este [D]niño tiene sueño,
muy pronto se va a dor[A7]mir;
tiene un ojito ce[G]rrado
y el otro no lo puede a[D]brir.

[Copla 2]
Este [D]niño chiquito
no tiene [A7]cuna;
su padre es carpin[G]tero
y le hará [D]una.

[Copla 3]
Duérmete, [D]niño chiquito,
duérmete y no llores [A7]más,
que se irán los ange[G]litos
para no verte llo[D]rar.

[Copla 1]
Este [D]niño tiene sueño,
muy pronto se va a dor[A7]mir;
tiene un ojito ce[G]rrado
y el otro no lo puede a[D]brir.`
  },
  {
    slug: 'san-sereni', titulo: 'San Serení', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/12JIOIY5yWM',
    tono: 'G', capo: 0, compas: 4, bpm: 86, patron: 'D_DUD_DU', ritmo: 'Ronda que se detiene para imitar cada oficio',
    consejos: ['Solo G y D: la ronda gira en G y el oficio se imita en D.', 'En «así, así, así» los niños imitan el oficio: martillar, lavar, serruchar, planchar, amasar.', 'Puedes inventar oficios nuevos al final, con la misma música.'],
    cifrado: `[Zapateros]
San Sere[G]ní de la buena, buena vida,
hacen así, así los zapa[D]teros,
así, así, así,
así me gusta a [G]mí.

[Lavanderas]
San Sere[G]ní de la buena, buena vida,
hacen así, así las lavan[D]deras,
así, así, así,
así me gusta a [G]mí.

[Carpinteros]
San Sere[G]ní de la buena, buena vida,
hacen así, así los carpin[D]teros,
así, así, así,
así me gusta a [G]mí.

[Planchadoras]
San Sere[G]ní de la buena, buena vida,
hacen así, así las plancha[D]doras,
así, así, así,
así me gusta a [G]mí.

[Panaderos]
San Sere[G]ní de la buena, buena vida,
hacen así, así los pana[D]deros,
así, así, así,
así me gusta a [G]mí.`
  },
  {
    slug: 'el-chocolate', titulo: 'El chocolate', fuente: 'Juego de palmas tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/bjIo0oaCgMg',
    tono: 'D', capo: 0, compas: 4, bpm: 136, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Golpes parejos, como palmas',
    consejos: ['D y A: un cambio por verso, con golpes iguales hacia abajo.', 'Cada «uno, dos, tres» va con tres palmas y la sílaba se grita; acelera en cada vuelta.', 'Es un juego de palmas en pareja: toca más despacio la primera vez para que sigan las manos.'],
    cifrado: `[Palmas]
Uno, dos, tres, [D]cho;
uno, dos, tres, [A]co;
uno, dos, tres, [D]la;
uno, dos, tres, [A]te.

[Bate, bate]
Choco[D]late, chocolate,
bate, bate, choco[A]late.
Bate, [D]bate, chocolate,
tu nariz de caca[A]hua[D]te.`
  },
  {
    slug: 'la-rueda-de-san-miguel', titulo: 'A la rueda de San Miguel', fuente: 'Ronda tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/FYs8ubySCQs',
    tono: 'E', capo: 0, compas: 4, bpm: 120, patron: 'D_DUD_DU', ritmo: 'Ronda que gira mientras cada uno se voltea',
    consejos: ['E y B7. Al decir el nombre, ese niño se voltea de espaldas y la ronda sigue girando.', 'Repite hasta que todos estén volteados; en la última vuelta sube el volumen.', 'El cambio a B7 cae en «miel» y en «burro»: anticípalo un tiempo antes.'],
    cifrado: `[Ronda]
A la [E]rueda, rueda
de San Miguel, San Mi[B7]guel,
todos cargan su [B7]caja de miel;
a lo ma[E]duro, a lo maduro,
que se voltee [B7]Juan de [E]burro.

[Otra vuelta]
A la [E]rueda, rueda
de San Miguel, San Mi[B7]guel,
todos cargan su [B7]caja de miel;
a lo ma[E]duro, a lo maduro,
que se voltee [B7]Ana de [E]burro.`
  },
  {
    slug: 'ya-viene-la-vieja', titulo: 'Ya viene la vieja', fuente: 'Villancico tradicional (México y España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/sm2WvaaZ5s0',
    tono: 'C', capo: 0, compas: 4, bpm: 99, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'De posada, alegre y saltado',
    consejos: ['C y G7: cada estrofa y el estribillo van de C a G7 y vuelven a C.', 'El estribillo («Pampanitos verdes») es igual después de cada estrofa: que lo canten todos.', 'Rasguea con energía en las estrofas y un poco más suave en el estribillo.'],
    cifrado: `[Intro]
| C | G7 | C |

[Estrofa 1]
Ya viene la [C]vieja
con el agui[G7]naldo;
le parece [G7]mucho,
le viene qui[C]tando.

[Estribillo]
Pampanitos [C]verdes,
hojas de li[G7]món,
la Virgen Ma[G7]ría,
madre del Se[C]ñor.

[Estrofa 2]
Ya vienen los [C]reyes
por los are[G7]nales,
ya le traen al [G7]niño
muy finos pa[C]ñales.

[Estribillo]
Pampanitos [C]verdes,
hojas de li[G7]món,
la Virgen Ma[G7]ría,
madre del Se[C]ñor.

[Estrofa 3]
Ya vienen los [C]reyes
por aquel ca[G7]mino,
ya le traen al [G7]niño
sopitas con [C]vino.

[Estribillo final]
Pampanitos [C]verdes,
hojas de li[G7]món,
la Virgen Ma[G7]ría,
madre del Se[C]ñor.`
  },
  {
    slug: 'el-vito', titulo: 'El vito', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/WExeYKtkf_E',
    tono: 'Em', capo: 0, compas: 3, bpm: 107, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, rápido y zapateado',
    consejos: ['La copla baja por la cadencia andaluza (Em, D y B7) y el estribillo repite B7 → Em.', 'Es muy rápida: aprende primero el estribillo despacio y luego sube el metrónomo de a poco.', 'Marca fuerte el primer tiempo de cada compás, como el taconeo del baile.'],
    cifrado: `[Intro]
| Em | D | B7 | Em |

[Copla 1]
Una [Em]vieja vale un real
y una mu[D]chacha dos cuartos,
pero [Am]como soy tan pobre
me voy a lo más ba[B7]rato.

[Estribillo]
Con el [Em]vito, vito, vito,
con el vito, vito, [B7]va;
no me mires a la cara,
que me pongo colo[Em]rá.

[Copla 2]
Una [Em]cordobesa fue
a Se[D]villa a ver los toros,
y en la [Am]mitad del camino
la cauti[B7]varon los moros.

[Estribillo]
Con el [Em]vito, vito, vito,
con el vito, vito, [B7]va;
no me mires a la cara,
que me pongo colo[Em]rá.

[Copla 3]
Las sol[Em]teras son de oro,
las ca[D]sadas son de plata,
las [Am]viudas son de cobre
y las viejas, de hoja[B7]lata.

[Estribillo final]
Con el [Em]vito, vito, vito,
con el vito, vito, [B7]va;
no me haga usted cosquillas,
que me pongo colo[Em]rá.`
  },
  {
    slug: 'anda-jaleo', titulo: 'Anda jaleo', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/xobUKDoCd1Y',
    tono: 'Em', capo: 3, compas: 3, bpm: 120, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, con aire de bulería suave',
    consejos: ['La copla va de Em a B7 y el estribillo «Anda jaleo» baja por D y G antes de volver a B7 y Em.', 'Toca las palmas en el primer tiempo mientras cantas el estribillo.', 'La segunda copla tiene cinco versos: el último repite la idea del anterior; alarga B7 antes de entrar al estribillo.'],
    cifrado: `[Intro]
| Em | D | G | B7 |

[Copla 1]
Yo me su[Em]bí a un pino verde
por ver si la divi[B7]saba,
y solo di[B7]visé el polvo
del coche que la lle[Em]vaba.

[Estribillo]
Anda, ja[D]leo, jaleo;
ya se a[G]cabó el alboroto
y ahora em[B7]pieza el tiro[Em]teo.

[Copla 2]
No salgas, [Em]paloma, al campo,
mira que soy caza[B7]dor,
y si te [B7]tiro y te mato
para mí será el do[Em]lor,
para [B7]mí será el que[Em]branto.

[Estribillo]
Anda, ja[D]leo, jaleo;
ya se a[G]cabó el alboroto
y ahora em[B7]pieza el tiro[Em]teo.

[Copla 3]
En la [Em]calle de los Muros
mataron a una pa[B7]loma;
yo corta[B7]ré con mis manos
las flores de su co[Em]rona.

[Estribillo final]
Anda, ja[D]leo, jaleo;
ya se a[G]cabó el alboroto
y ahora em[B7]pieza el tiro[Em]teo.`
  },
  {
    slug: 'la-viudita-del-conde-laurel', titulo: 'La viudita del conde Laurel', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/SyL0a6Jx7PI',
    tono: 'G', capo: 0, compas: 3, bpm: 150, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, ronda de vals',
    consejos: ['G y D7, en tres. La viudita canta en el centro y la ronda le responde.', 'En «Elijo a…» se dice el nombre de quien escoge; ese niño pasa al centro.', 'Canta despacio la parte de «Contigo sí, contigo no»: es el momento de escoger.'],
    cifrado: `[Intro]
| G | D7 | G |

[La viudita]
Yo soy la viu[G]dita
del conde Lau[D7]rel,
que quiero ca[D7]sarme
y no tengo con [G]quién.

[La ronda]
Pues siendo tan [G]bella
no tienes con [D7]quién,
elige a tu [D7]gusto,
que aquí tienes [G]cien.

[La viudita]
Contigo [G]sí, contigo [D7]no,
contigo, mi [D7]vida, me casaré [G]yo.
Elijo a [G]Ana
por ser la más [D7]bella,
la blanca azu[D7]cena
de todo el jar[G]dín.

[La ronda]
Y ahora que ha[G]llaste
la prenda que[D7]rida,
feliz a su [D7]lado
pasarás la [G]vida.`
  },
  {
    slug: 'donde-estan-las-llaves', titulo: '¿Dónde están las llaves?', fuente: 'Juego de corro tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/m6PrAScx0N0',
    tono: 'D', capo: 1, compas: 4, bpm: 120, patron: 'D_DUD_DU', ritmo: 'Diálogo entre dos filas',
    consejos: ['D y A7, como en «Matarile»: la pregunta va a A7 y la respuesta vuelve a D.', 'Una fila tiene el castillo y la otra pregunta por las llaves; turna las voces.', 'Golpe seco en el «¡chimpón!» del final de cada verso.'],
    cifrado: `[Intro]
| D | A7 | D |

[Primera fila]
Yo tengo un cas[D]tillo, matarile, rile, [A7]rile,
yo tengo un castillo, matarile, rile, [D]ron, ¡chimpón!

[Segunda fila]
¿Dónde están las [D]llaves? Matarile, rile, [A7]rile,
¿dónde están las llaves? Matarile, rile, [D]ron, ¡chimpón!

[Primera fila]
En el fondo del [D]mar, matarile, rile, [A7]rile,
en el fondo del mar, matarile, rile, [D]ron, ¡chimpón!

[Segunda fila]
¿Quién irá a bus[D]carlas? Matarile, rile, [A7]rile,
¿quién irá a buscarlas? Matarile, rile, [D]ron, ¡chimpón!

[Primera fila]
Irá [D]Juan, matarile, rile, [A7]rile,
irá Juan, matarile, rile, [D]ron, ¡chimpón!

[Todos]
Celebremos todos [D]juntos, matarile, rile, [A7]rile,
celebremos todos juntos, matarile, rile, [D]ron, ¡chimpón!`
  },
  {
    slug: 'los-reyes-de-la-baraja', titulo: 'Los reyes de la baraja', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/01z52hoyNZ0',
    tono: 'Am', capo: 4, compas: 3, bpm: 107, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, rápida y juguetona',
    consejos: ['Am, G, C y E7. La primera copla enumera los cuatro reyes: un acorde por rey.', 'El «Corre que te pillo» es un juego de persecución: acelera un poco y vuelve al tempo en la última copla.', 'Termina en Am con un golpe seco, como quien atrapa a alguien.'],
    cifrado: `[Intro]
| Am | G | C | E7 |

[Copla 1]
Si tu [Am]madre quiere un rey,
la ba[G]raja tiene cuatro:
rey de [C]oros, rey de copas,
rey de es[E7]padas, rey de [Am]bastos.

[Corre que te pillo]
Corre que te [Am]pillo,
corre que te a[E7]garro,
mira que te [E7]lleno
la cara de [Am]barro.

[Copla 2]
Del o[Am]livo me retiro,
del es[G]parto yo me aparto,
del sar[C]miento me arrepiento
de ha[E7]berte querido [Am]tanto.

[Corre que te pillo]
Corre que te [Am]pillo,
corre que te a[E7]garro,
mira que te [E7]lleno
la cara de [Am]barro.`
  },
  {
    slug: 'el-juego-chirimbolo', titulo: 'El juego chirimbolo', fuente: 'Canción de juego tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/FxWMhA_nMDc',
    tono: 'C', capo: 0, compas: 4, bpm: 120, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Juego de señalar el cuerpo, cada vez más rápido',
    consejos: ['Solo C y G. Mientras cantas, los niños tocan la parte del cuerpo que nombra la canción.', 'Cada vuelta va más rápido; la última, lo más rápido que puedas sin perder el cambio a G.', 'Si se enredan, para el rasgueo en «el gorro» y empieza otra vez.'],
    cifrado: `[Juego]
El juego chi[C]rimbolo,
¡qué bonito [G]es!
Con un pie, otro pie,
una mano, otra [C]mano,
un codo, otro codo,
la na[G]riz y el [C]gorro.

[Más rápido]
El juego chi[C]rimbolo,
¡qué bonito [G]es!
Con un pie, otro pie,
una mano, otra [C]mano,
un codo, otro codo,
la na[G]riz y el [C]gorro.`
  },
  {
    slug: 'tin-marin', titulo: 'Tin Marín de dos pingüé', fuente: 'Retahíla de sorteo tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    tono: 'G', capo: 0, compas: 4, bpm: 100, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Un golpe por sílaba fuerte, señalando a cada niño',
    consejos: ['G y D. Es la retahíla para escoger quién empieza: en cada golpe se señala a un niño.', 'Al que le toca el «que ella fue» sale del juego; repite hasta que quede uno.', 'Golpes iguales hacia abajo: lo importante es que el pulso no cambie.'],
    cifrado: `[Sorteo]
Tin Ma[G]rín de dos pingüé,
cúcara, mácara, títere [D]fue;
yo no [G]fui, fue Teté;
pégale, [D]pégale, que ella [G]fue.

[Otra vez]
Tin Ma[G]rín de dos pingüé,
cúcara, mácara, títere [D]fue;
yo no [G]fui, fue Teté;
pégale, [D]pégale, que ella [G]fue.`
  },
  {
    slug: 'gozos-de-la-novena', titulo: 'Gozos de la novena de aguinaldos', fuente: 'Bertilda Samper Acosta, Madre María Ignacia (letra, hacia 1900); melodía tradicional (Colombia)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/FYFqpn3qUPg',
    tono: 'A', capo: 0, compas: 3, bpm: 100, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, como se cantan en familia cada noche de la novena',
    consejos: ['Cada gozo va de A a E7 en la primera mitad y vuelve a A al final; el estribillo «Dulce Jesús mío» se canta entre todos después de cada gozo.', 'En la novena se cantan los gozos de corrido: si son muchos, una persona canta el gozo y todos responden el estribillo.', 'No corras: deja que el golpe largo del primer tiempo marque el paso.'],
    cifrado: `[Intro]
| A | E7 | A |

[Gozo 1]
¡Oh, Sa[A]piencia suma
del Dios sobe[E7]rano,
que a infantil al[E7]cance
te rebajas [A]sacro!
¡Oh, Divino [D]Niño,
ven para ense[A]ñarnos
la prudencia [E7]que hace
verdaderos [A]sabios!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 2]
¡Oh, Ado[A]naí potente
que a Moisés ha[E7]blando,
de Israel al [E7]pueblo
diste los man[A]datos!
¡Ah!, ven pronta[D]mente
para resca[A]tarnos,
y que un niño [E7]débil
muestre fuerte el [A]brazo.

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 3]
¡Oh, raíz sa[A]grada
de Jesé, que en lo [E7]alto
presentas al [E7]orbe
tu fragante [A]nardo!
Dulcísimo [D]Niño
que has sido lla[A]mado
lirio de los [E7]valles,
bella flor del [A]campo.

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 4]
¡Llave de Da[A]vid,
que abre al deste[E7]rrado
las cerradas [E7]puertas
de regio pa[A]lacio!
¡Sácanos, oh [D]Niño,
con tu blanca [A]mano,
de la cárcel [E7]triste
que labró el pe[A]cado!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 5]
¡Oh, lumbre de O[A]riente,
sol de eternos [E7]rayos,
que entre las ti[E7]nieblas
tu esplendor vea[A]mos!
Niño tan pre[D]cioso,
dicha del cris[A]tiano,
luzca la son[E7]risa
de tus dulces [A]labios.

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 6]
¡Espejo sin [A]mancha,
santo de los [E7]santos,
sin igual i[E7]magen
del Dios sobe[A]rano!
¡Borra nuestras [D]culpas,
salva al deste[A]rrado
y en forma de [E7]niño
da al mísero am[A]paro!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 7]
¡Rey de las na[A]ciones,
Emmanuel pre[E7]claro,
de Israel an[E7]helo,
pastor del re[A]baño!
¡Niño que a[D]pacientas
con suave ca[A]yado
ya la oveja a[E7]risca,
ya el cordero [A]manso!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 8]
¡Ábranse los [A]cielos
y llueva de lo [E7]alto
bienhechor ro[E7]cío
como riego [A]santo!
¡Ven, hermoso [D]Niño!,
¡ven, Dios huma[A]nado!
¡Luce, hermosa es[E7]trella!
¡Brota, flor del [A]campo!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 9]
¡Ven, que ya Ma[A]ría
previene sus [E7]brazos,
do su niño [E7]vean
en tiempo cer[A]cano!
¡Ven, que ya Jo[D]sé,
con anhelo [A]sacro,
se dispone a [E7]hacerse
de tu amor sa[A]grario!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 10]
¡Del débil au[A]xilio,
del doliente am[E7]paro,
consuelo del [E7]triste,
luz del deste[A]rrado!
¡Vida de mi [D]vida,
mi dueño ado[A]rado,
mi constante a[E7]migo,
mi divino her[A]mano!

[Estribillo]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!

[Gozo 11]
¡Véante mis [A]ojos,
de ti enamo[E7]rados!
¡Bese ya tus [E7]plantas!
¡Bese ya tus [A]manos!
¡Prosternado en [D]tierra,
te tiendo los [A]brazos,
y aún más que mis [E7]frases
te dice mi [A]llanto!

[Estribillo final]
Dulce Jesús [A]mío,
mi Niño ado[E7]rado,
¡ven a nuestras [E7]almas!,
¡ven, no tardes [A]tanto!`
  },
  {
    slug: 'estaba-una-pastora', titulo: 'Estaba una pastora', fuente: 'Canción infantil tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/kjksKmwBJmo',
    tono: 'D', capo: 4, compas: 3, bpm: 100, patron: 'D_DUDU', ritmo: 'En tres, saltadito, como para contar el cuento',
    consejos: ['Toda la canción se mueve entre D y A: cambia a A en «pastora» y vuelve a D en «larán».', 'El «larán, larán, larito» va un poco más suave, como un eco de la historia.', 'Cada estrofa repite su primer verso: aprovecha la repetición para mirar la mano izquierda.'],
    cifrado: `[Intro]
| D | A | D |

[Estrofa 1]
Es[D]taba una pas[A]tora, la[D]rán, larán, la[A]rito,
es[D]taba una pas[A]tora cui[A]dando un reba[D]ñito.

[Estrofa 2]
Con [D]leche de sus [A]cabras, la[D]rán, larán, la[A]rito,
con [D]leche de sus [A]cabras ha[A]cía un que[D]sito.

[Estrofa 3]
El [D]gato la mi[A]raba, la[D]rán, larán, la[A]rito,
el [D]gato la mi[A]raba con [A]ojos golo[D]sitos.

[Estrofa 4]
Si [D]tú me hincas la [A]uña, la[D]rán, larán, la[A]rito,
si [D]tú me hincas la [A]uña, te [A]corto el ra[D]bito.

[Estrofa 5]
La [D]uña se la [A]hincó, la[D]rán, larán, la[A]rito,
la [D]uña se la [A]hincó y el [A]rabo le cor[D]tó.

[Estrofa 6]
A con[D]fesar su [A]culpa, la[D]rán, larán, la[A]rito,
a con[D]fesar su [A]culpa se [A]fue al frai[D]lecito.

[Estrofa 7]
Yo me a[D]cuso, pa[A]dre, la[D]rán, larán, la[A]rito,
yo me a[D]cuso, pa[A]dre, que le [A]corté el ra[D]bito.

[Estrofa 8]
De peni[D]tencia te [A]echo, la[D]rán, larán, la[A]rito,
de peni[D]tencia te [A]echo que le [A]des un be[D]sito.

[Estrofa 9]
El [D]beso se lo [A]dio, la[D]rán, larán, la[A]rito,
el [D]beso se lo [A]dio a su [A]pobre ga[D]tito.`
  },
  {
    slug: 'una-mosca-parada-en-la-pared', titulo: 'Una mosca parada en la pared', fuente: 'Canción infantil tradicional (Latinoamérica)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/l05OAi3BXgA',
    tono: 'D', capo: 0, compas: 4, bpm: 101, patron: 'D_D_DUDU', ritmo: 'Marcadito, para jugar a cambiar las vocales',
    consejos: ['Son solo D y A: el cambio cae siempre en «pared».', 'Cada vuelta se canta con una sola vocal: primero normal y luego con a, e, i, o y u.', 'Mantén el rasgueo parejo aunque te dé risa: el juego está en la boca, no en la mano.'],
    cifrado: `[Intro]
| D | A | D |

[Normal]
Una [D]mosca parada en la pa[A]red, en la pa[D]red, en la pa[A]red,
una [D]mosca parada en la pa[A]red, en la pa[D]red.

[Con a]
Ana [D]masca parada an la pa[A]rad, an la pa[D]rad, an la pa[A]rad,
ana [D]masca parada an la pa[A]rad, an la pa[D]rad.

[Con e]
Ene [D]mesque perede en le pe[A]red, en le pe[D]red, en le pe[A]red,
ene [D]mesque perede en le pe[A]red, en le pe[D]red.

[Con i]
Ini [D]misqui piridi in li pi[A]rid, in li pi[D]rid, in li pi[A]rid,
ini [D]misqui piridi in li pi[A]rid, in li pi[D]rid.

[Con o]
Ono [D]mosco porodo on lo po[A]rod, on lo po[D]rod, on lo po[A]rod,
ono [D]mosco porodo on lo po[A]rod, on lo po[D]rod.

[Con u]
Unu [D]muscu purudu un lu pu[A]rud, un lu pu[D]rud, un lu pu[A]rud,
unu [D]muscu purudu un lu pu[A]rud, un lu pu[D]rud.`
  },
  {
    slug: 'romance-del-prisionero', titulo: 'Romance del prisionero', fuente: 'Romance viejo anónimo (siglo XV; Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/KiuIOTUAPIQ',
    tono: 'Am', capo: 4, compas: 4, bpm: 85, patron: 'D_D_DUDU', ritmo: 'Lento y contado, como quien narra desde la celda',
    consejos: ['El romance va en La menor: Am, G, C, Dm y E. El E del final de cada parte prepara la vuelta a Am.', 'Los versos son de ocho sílabas; deja que el acorde cambie al final de cada verso y respira ahí.', 'Las últimas dos líneas cambian el tono de la historia: tócalas más suave y más despacio.'],
    cifrado: `[Intro]
| Am | G | Am | E |

[Parte 1]
Que por [Am]mayo era, por [G]mayo,
cuando hace la ca[Am]lor,
cuando los trigos en[Dm]cañan
y están los campos en [E]flor,

[Parte 2]
cuando [Am]canta la ca[G]landria
y responde el rui[C]señor,
cuando los enamo[Dm]rados
van a servir al a[E]mor;

[Parte 3]
sino [Am]yo, triste, cui[G]tado,
que vivo en esta pri[Am]sión;
que ni sé cuándo es de [Dm]día
ni cuándo las noches [E]son,

[Parte 4]
sino [Am]por una ave[G]cilla
que me cantaba al al[C]bor.
Matómela un balles[Dm]tero;
¡déle Dios mal galar[E]dón! [Am]

[Final]
| Dm | E | Am |`
  },
  {
    slug: 'romance-del-conde-arnaldos', titulo: 'Romance del conde Arnaldos', fuente: 'Romance viejo anónimo (Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'mar', nivel: 1,
    video: 'https://youtu.be/Y9k3fGb6BNo',
    tono: 'Em', capo: 0, compas: 3, bpm: 109, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, meciéndose como una galera sobre el agua',
    consejos: ['Se toca solo con acordes abiertos: Em, D, G, C y Am. El D al final de cada parte te devuelve a Em.', 'Cada pareja de versos termina en Em o en G; escucha cuál pide la melodía antes de cambiar.', 'El final queda abierto a propósito: el marinero no canta su canción. Termina en Em y deja sonar.'],
    cifrado: `[Intro]
| Em | D | Em |

[Parte 1]
¡Quién hu[Em]biera tal ven[D]tura
sobre las aguas del [Em]mar
como hubo el conde Ar[C]naldos
la mañana de San [D]Juan! [Em]

[Parte 2]
Andando a [Em]buscar la [D]caza
para su falcón ce[Em]bar,
vio venir una ga[C]lera
que a tierra quiere lle[D]gar; [Em]

[Parte 3]
las velas [G]trae de [D]seda,
la ejarcia de oro tor[Em]zal,
áncoras tiene de [C]plata,
tablas de fino co[D]ral. [Em]

[Parte 4]
Marinero que la [Em]guía,
diciendo viene un can[D]tar,
que la mar ponía en [C]calma,
los vientos hace amai[Em]nar;

[Parte 5]
los peces que andan al [Em]hondo,
arriba los hace an[D]dar;
las aves que van vo[C]lando,
al mástil vienen po[Em]sar.

[Parte 6]
Allí ha[G]bló el conde Ar[D]naldos,
bien oiréis lo que di[Em]rá:
—Por tu vida, el mari[C]nero,
dígasme ahora ese can[D]tar. [Em]

[Parte 7]
Respon[G]dióle el mari[D]nero,
tal respuesta le fue a [Em]dar:
—Yo no digo mi can[Am]ción
sino a quien con[D]migo [Em]va.`
  },
  {
    slug: 'riu-riu-chiu', titulo: 'Riu, riu, chiu', fuente: 'Villancico anónimo del Cancionero de Upsala (Venecia, 1556)', idioma: 'es', tema: 'navidad', nivel: 1,
    video: 'https://youtu.be/PxfGW6zJdO0',
    tono: 'Am', capo: 6, compas: 4, bpm: 137, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Animado y marcado, como una danza de pastores',
    consejos: ['El estribillo va entre Am y G y cierra con E para volver a Am. Cántalo fuerte y entre todos.', 'Las coplas son de seis sílabas por verso: cambia de acorde cada dos versos y no te apures.', 'El villancico tiene más de cuatrocientos años; suena bien con un golpe seco en el primer tiempo, como un tambor.'],
    cifrado: `[Intro]
| Am | G | Am | E |

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 1]
El lobo ra[Am]bioso
la quiso mor[G]der,
mas Dios pode[C]roso
la supo de[G]fender;
quísola ha[Am]cer
que no pudiese pe[G]car,
ni aun origi[C]nal
esta Virgen no tu[E]viera.

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 2]
Este que es na[Am]cido
es el gran mo[G]narca,
Cristo pa[C]triarca
de carne ves[G]tido;
hanos redi[Am]mido
con se hacer chi[G]quito,
aunque es in[C]finito,
finito se hi[E]ciera.

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 3]
Muchas profe[Am]cías
lo han profeti[G]zado,
y aun en nuestros [C]días
lo hemos alcan[G]zado.
A Dios huma[Am]nado
vemos en el [G]suelo,
y al hombre en el [C]cielo
porque él le qui[E]siera.

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 4]
Yo vi mil gar[Am]zones
que andaban can[G]tando,
por aquí vo[C]lando,
haciendo mil [G]sones,
diciendo a gas[Am]cones:
«Gloria sea en el [G]cielo,
y paz en el [C]suelo»,
pues Jesús na[E]ciera.

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 5]
Este viene a [Am]dar
a los muertos [G]vida,
y viene a repa[C]rar
de todos la ca[G]ída;
es la luz del [Am]día
aqueste mo[G]zuelo;
este es el cor[C]dero
que San Juan di[E]jera.

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 6]
Mirad bien que os [Am]cuadre,
que así lo o[G]yera,
que Dios no pu[C]diera
hacerla más que [G]madre;
el que era su [Am]padre
hoy de ella na[G]ció,
y el que la cri[C]ó
su hijo se di[E]jera.

[Estribillo]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]

[Copla 7]
Pues que ya te[Am]nemos
lo que desea[G]mos,
todos juntos [C]vamos,
presentes lle[G]vemos;
todos le da[Am]remos
nuestra volun[G]tad,
pues a se igua[C]lar
con el hombre vi[E]niera.

[Estribillo final]
[Am]Riu, riu, [G]chiu,
la guarda ri[Am]bera;
Dios guardó el [G]lobo
de nuestra cor[E]dera. [Am]`
  },
  {
    slug: 'romance-de-abenamar', titulo: 'Romance de Abenámar', fuente: 'Romance fronterizo anónimo (siglo XV; Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/6v2IMwD0mfc',
    tono: 'Dm', capo: 2, compas: 4, bpm: 80, patron: 'D_D_DUDU', ritmo: 'Pausado, como un diálogo contado en voz alta',
    consejos: ['El romance gira en Re menor con Dm, C, Am y A. El A al final de cada parte llama de vuelta a Dm.', 'Es un diálogo: el rey pregunta, el moro responde y al final habla la ciudad. Cambia un poco la voz en cada personaje.', 'Los versos van de dos en dos; el acorde cambia al final de cada pareja y ahí respiras.'],
    cifrado: `[Intro]
| Dm | C | Dm | A |

[Parte 1]
¡Abená[Dm]mar, Abenámar,
moro de la more[C]ría,
el día que tú na[Dm]ciste
grandes señales ha[A]bía! [Dm]

[Parte 2]
Estaba la mar en [Dm]calma,
la luna estaba cre[C]cida;
moro que en tal signo [Dm]nace
no debe decir men[A]tira. [Dm]

[Parte 3]
Allí respondiera el [Dm]moro,
bien oiréis lo que de[C]cía:
—Yo te la diré, se[Dm]ñor,
aunque me cueste la [A]vida, [Dm]

[Parte 4]
porque soy hijo de un [Dm]moro
y una cristiana cau[C]tiva;
siendo yo niño y mu[Dm]chacho
mi madre me lo de[A]cía: [Dm]

[Parte 5]
que mentira no di[Dm]jese,
que era grande villa[C]nía;
por tanto pregunta, [Dm]rey,
que la verdad te di[A]ría. [Dm]

[Parte 6]
—Yo te agradezco, Abe[Dm]námar,
aquesa tu corte[C]sía.
¿Qué castillos son a[Dm]quéllos?
¡Altos son y relu[A]cían! [Dm]

[Parte 7]
—El Alhambra era, se[Dm]ñor,
y la otra la mez[C]quita;
los otros los Ali[Dm]jares,
labrados a mara[A]villa. [Dm]

[Parte 8]
El moro que los la[Dm]braba
cien doblas ganaba al [C]día,
y el día que no los [Dm]labra
otras tantas se per[A]día. [Dm]

[Parte 9]
El otro es Genera[Dm]life,
huerta que par no te[C]nía;
el otro Torres Ber[Dm]mejas,
castillo de gran va[A]lía. [Dm]

[Parte 10]
Allí habló el rey don [Dm]Juan,
bien oiréis lo que de[C]cía:
—Si tú quisieses, Gra[Dm]nada,
contigo me casa[A]ría; [Dm]

[Parte 11]
daréte en arras y [Am]dote
a Córdoba y a Se[C]villa.
—Casada soy, rey don [Dm]Juan,
casada soy, que no [A]viuda; [Dm]

[Parte 12]
el moro que a mí me [Dm]tiene
muy grande bien me que[A]ría. [Dm]

[Final]
| C | A | Dm |`
  },
  {
    slug: 'romance-del-enamorado-y-la-muerte', titulo: 'Romance del enamorado y la muerte', fuente: 'Romance tradicional anónimo (España)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/e5uWLVfUZGs',
    tono: 'Em', capo: 1, compas: 3, bpm: 89, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, lento y con misterio, como un cuento de noche',
    consejos: ['Toda la historia va con acordes abiertos: Em, D y C, y un Am en el cierre.', 'Cada pareja de versos cierra en Em; el D y el C del medio llevan la pregunta y la respuesta.', 'Hay tres voces: el enamorado, la Muerte y la amada. Baja el volumen cuando habla la Muerte.'],
    cifrado: `[Intro]
| Em | D | C | Em |

[Parte 1]
Un sueño so[Em]ñaba anoche,
soñito del alma [D]mía,
soñaba con mis a[C]mores,
que en mis brazos los te[Em]nía.

[Parte 2]
Vi entrar se[Em]ñora tan blanca,
muy más que la nieve [D]fría.
—¿Por dónde has en[C]trado, amor?
¿Cómo has entrado, mi [Em]vida?

[Parte 3]
Las puertas es[Em]tán cerradas,
ventanas y celo[D]sías.
—No soy el a[C]mor, amante:
la Muerte que Dios te en[Em]vía.

[Parte 4]
—¡Ay, Muerte tan [Em]rigurosa,
déjame vivir un [D]día!
—Un día no [C]puede ser,
una hora tienes de [Em]vida.

[Parte 5]
Muy deprisa [Em]se calzaba,
más deprisa se ves[D]tía;
ya se va para la [C]calle,
en donde su amor vi[Em]vía.

[Parte 6]
—¡Ábreme la [Em]puerta, blanca,
ábreme la puerta, [D]niña!
—¿Cómo te podré yo a[C]brir
si la ocasión no es ve[Em]nida?

[Parte 7]
Mi padre no [Em]fue al palacio,
mi madre no está dor[D]mida.
—Si no me abres esta [C]noche,
ya no me abrirás, que[Em]rida;

[Parte 8]
la Muerte me [Em]está buscando,
junto a ti vida se[D]ría.
—Vete bajo la ven[C]tana
donde labraba y co[Em]sía,

[Parte 9]
te echaré cor[Em]dón de seda
para que subas a[D]rriba,
y si el cordón no al[C]canzare,
mis trenzas añadi[Em]ría.

[Parte 10]
La fina [Em]seda se rompe;
la Muerte que allí ve[D]nía:
—Vamos, el ena[C]morado,
que la hora ya está cum[Em]plida. [Am] [Em]`
  },
  {
    slug: 'pajarito-que-cantas', titulo: 'Pajarito que cantas', fuente: 'Nana tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/8aA6hZhwAho',
    tono: 'Am', capo: 1, compas: 3, bpm: 66, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, muy suave, meciendo como una cuna',
    consejos: ['Toca solo bajando, sin golpes hacia arriba, y casi sin volumen: es para dormir a alguien.', 'Am, Dm, E y C: el E del final de cada copla pide volver a Am.', 'El «Ea, la nana» se canta más despacio todavía; deja que la última nota se apague sola.'],
    cifrado: `[Intro]
| Am | Dm | E | Am |

[Copla 1]
Pajarito que [Am]cantas
en la la[Dm]guna,
no despiertes al [E]niño
que está en la [Am]cuna.

[Estribillo]
Ea, la [C]nana,
ea, la [Dm]nana,
duérmete, lu[E]cerito
de la ma[Am]ñana.

[Copla 2]
Duérmete, niño [Am]mío,
que viene el [Dm]coco
y se lleva a los [E]niños
que duermen [Am]poco.

[Estribillo final]
Ea, la [C]nana,
ea, la [Dm]nana,
duérmete, lu[E]cerito
de la ma[Am]ñana.`
  },
  {
    slug: 'martinillo', titulo: 'Martinillo', fuente: 'Canon tradicional (versión en español de «Frère Jacques», anónima)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/bbTFtCSxg04',
    tono: 'C', capo: 0, compas: 4, bpm: 110, patron: 'D_D_DUDU', ritmo: 'Parejo, para cantarlo en canon con otra persona',
    consejos: ['Toda la canción funciona con C y G: el G cae en la segunda mitad de cada verso.', 'Es un canon: cuando tú vayas en «¿Dónde estás?», la otra persona empieza desde el principio.', 'Las campanas «din, don, dan» van más lentas y marcadas.'],
    cifrado: `[Intro]
| C | G | C |

[Canon]
Marti[C]nillo, Marti[G]nillo,
¿dónde es[C]tás?, ¿dónde es[G]tás?
Toca la cam[C]pana, toca la cam[G]pana,
din, don, [C]dan, din, don, [C]dan.

[Otra vez]
Marti[C]nillo, Marti[G]nillo,
¿dónde es[C]tás?, ¿dónde es[G]tás?
Toca la cam[C]pana, toca la cam[G]pana,
din, don, [C]dan, din, don, [C]dan.`
  },
  {
    slug: 'romance-de-fontefrida', titulo: 'Romance de Fontefrida', fuente: 'Romance viejo anónimo (Cancionero general, 1511)', idioma: 'es', tema: 'folclor', nivel: 1,
    tono: 'Em', capo: 0, compas: 3, bpm: 84, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, tranquilo, como el agua de una fuente',
    consejos: ['Em, D, C y Am, todos abiertos. Cada pareja de versos vuelve a Em.', 'La segunda mitad es la respuesta de la tórtola: cántala con más fuerza, porque está rechazando al ruiseñor.', 'Si el tres se te enreda, cuenta en voz baja «UN-dos-tres» mientras rasgueas.'],
    cifrado: `[Intro]
| Em | D | Em |

[Parte 1]
Fonte[Em]frida, Fonte[D]frida,
Fontefrida y con a[Em]mor,
do todas las ave[C]cicas
van tomar conso[D]lación, [Em]

[Parte 2]
sino es la [Em]tortoli[D]ca,
que está viuda y con do[Em]lor.
Por ahí fuera a pa[C]sar
el traidor del rui[D]señor; [Em]

[Parte 3]
las pa[Em]labras que le [D]dice
llenas son de trai[Em]ción:
—Si tú quisieses, se[C]ñora,
yo sería tu servi[D]dor. [Em]

[Parte 4]
—Vete de [Em]ahí, ene[D]migo,
malo, falso, enga[Em]ñador,
que ni poso en ramo [C]verde,
ni en prado que tenga [D]flor; [Em]

[Parte 5]
que si el [Em]agua hallo [D]clara,
turbia la bebiera [Em]yo;
que no quiero haber ma[C]rido,
porque hijos no haya, [D]no; [Em]

[Parte 6]
no quiero pla[Em]cer con [D]ellos,
ni menos conso[Em]lación.
¡Déjame, triste ene[Am]migo,
malo, falso, mal trai[D]dor,

[Final]
que no quiero [Em]ser tu a[D]miga
ni casar con[D]tigo, [Em]no!`
  },
  {
    slug: 'romance-de-la-misa-de-amor', titulo: 'Romance de la misa de amor', fuente: 'Romance tradicional anónimo (España, siglo XVI)', idioma: 'es', tema: 'folclor', nivel: 1,
    tono: 'Am', capo: 0, compas: 4, bpm: 96, patron: 'D_D_DUDU', ritmo: 'Andando, con picardía, como quien cuenta un chisme del pueblo',
    consejos: ['Am, G, C y E. El E al final de cada parte deja la frase en el aire y vuelve a Am.', 'La gracia del romance está al final: en «amor, amor» frena el rasgueo y deja sonar el último Am.', 'Los versos son de ocho sílabas y riman en «-or»: marca con el acorde esa última sílaba.'],
    cifrado: `[Intro]
| Am | G | Am | E |

[Parte 1]
Mañanita de San [Am]Juan,
mañanita de pri[G]mor,
cuando damas y ga[C]lanes
van a oír misa ma[E]yor. [Am]

[Parte 2]
Allá va la mi se[Am]ñora,
entre todas la me[G]jor;
viste saya sobre [C]saya,
mantellín de torna[E]sol, [Am]

[Parte 3]
camisa con oro y [Am]perla
bordada en el cabe[G]zón.
En la su boca muy [C]linda
lleva un poco de dul[E]zor; [Am]

[Parte 4]
en la su cara tan [Am]blanca,
un poquito de arre[G]bol,
y en los sus ojuelos [C]garzos
lleva un poco de al[E]cohol; [Am]

[Parte 5]
así entraba por la i[Am]glesia
relumbrando como el [G]sol.
Las damas mueren de en[C]vidia,
y los galanes de a[E]mor. [Am]

[Parte 6]
El que cantaba en el [Am]coro,
en el credo se per[G]dió;
el abad que dice [C]misa,
ha trocado la li[E]ción; [Am]

[Parte 7]
monacillos que le a[Am]yudan,
no aciertan responder, [G]non,
por decir amén, a[E]mén,
decían amor, a[Am]mor.

[Final]
| G | E | Am |`
  },
  {
    slug: 'romance-de-la-perdida-de-alhama', titulo: 'Romance de la pérdida de Alhama («¡Ay de mi Alhama!»)', fuente: 'Romance fronterizo anónimo (siglo XV; recogido por Ginés Pérez de Hita, 1595)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/Y0_XPZpb_VY',
    tono: 'Am', capo: 0, compas: 4, bpm: 102, patron: 'D_D_DUDU', ritmo: 'Firme y triste, como un lamento que se repite',
    consejos: ['Am, G y E. El «¡Ay de mi Alhama!» siempre baja de E a Am: es el lamento que todos repiten.', 'Cada estrofa son cuatro versos y el estribillo; después del estribillo haz una pausa corta antes de seguir.', 'El romance cuenta una noticia que va empeorando: sube un poco la intensidad en cada estrofa.'],
    cifrado: `[Intro]
| Am | G | E | Am |

[Estrofa 1]
Paseábase el rey [Am]moro
por la ciudad de Gra[G]nada,
desde la puerta de El[Am]vira
hasta la de Viva[E]rrambla.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 2]
Cartas le fueron ve[Am]nidas
que Alhama era ga[G]nada:
las cartas echó en el [Am]fuego
y al mensajero ma[E]tara.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 3]
Descabalga de una [Am]mula
y en un caballo ca[G]balga;
por el Zacatín a[Am]rriba
subido se había al Al[E]hambra.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 4]
Como en el Alhambra es[Am]tuvo,
al mismo punto man[G]daba
que se toquen sus trom[Am]petas,
sus añafiles de [E]plata.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 5]
Y que las cajas de [Am]guerra
apriesa toquen al [G]arma,
porque lo oigan sus [Am]moros,
los de la Vega y Gra[E]nada.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 6]
Los moros que el son o[Am]yeron
que al sangriento Marte [G]llama,
uno a uno y dos a [Am]dos
juntado se ha gran ba[E]talla.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 7]
Allí habló un moro [Am]viejo,
de esta manera ha[G]blara:
—¿Para qué nos llamas, [Am]rey,
para qué es esta lla[E]mada?
¡Ay de mi Al[E]hama! [Am]

[Estrofa 8]
—Habéis de saber, a[Am]migos,
una nueva desdi[G]chada:
que cristianos de bra[Am]veza
ya nos han ganado Al[E]hama.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 9]
Allí habló un alfa[Am]quí
de barba crecida y [G]cana:
—Bien se te emplea, buen [Am]rey,
buen rey, bien se te em[E]pleara.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 10]
Mataste los Bence[Am]rrajes,
que eran la flor de Gra[G]nada;
cogiste los torna[Am]dizos
de Córdoba la nom[E]brada.
¡Ay de mi Al[E]hama! [Am]

[Estrofa 11]
Por eso mereces, [Am]rey,
una pena muy do[G]blada:
que te pierdas tú y el [Am]reino,
y aquí se pierda Gra[E]nada.
¡Ay de mi Al[E]hama! [Am]`
  },
  {
    slug: 'mis-arreos-son-las-armas', titulo: 'Mis arreos son las armas', fuente: 'Romance viejo anónimo (Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 1,
    tono: 'Am', capo: 0, compas: 4, bpm: 88, patron: 'D_D_DUDU', ritmo: 'Marcado, como el paso de un caballero que no se rinde',
    consejos: ['Am, G, C y E: los mismos cuatro acordes en cada pareja de versos.', 'Es corto: tócalo dos veces, la segunda más suave.', 'El cierre «todo se ha de comportar» es la promesa del caballero; termina en Am y deja sonar.'],
    cifrado: `[Intro]
| Am | G | Am | E |

[Parte 1]
Mis arreos son las [Am]armas,
mi descanso el pele[G]ar,
mi cama las duras [C]peñas,
mi dormir siempre ve[E]lar. [Am]

[Parte 2]
Las manidas son [Am]oscuras,
los caminos por [G]usar,
el cielo con sus [C]mudanzas
ha por bien de me [E]dañar, [Am]

[Parte 3]
andando de sierra en [C]sierra
por orillas de la [E]mar,
por probar si en mi [Am]ventura
hay lugar donde [G]avadar. [Am]

[Final]
Pero por vos, mi se[Am]ñora,
todo se ha de compor[E]tar. [Am]`
  },
  {
    slug: 'romance-del-rey-don-rodrigo', titulo: 'Romance del rey don Rodrigo («Las huestes de don Rodrigo»)', fuente: 'Romance viejo anónimo (Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 1,
    tono: 'Em', capo: 0, compas: 4, bpm: 80, patron: 'D_D_DUDU', ritmo: 'Lento y grave, como quien cuenta una derrota',
    consejos: ['Em, D, C y Am, todos abiertos. Cada cuatro versos el D te devuelve a Em.', 'La segunda mitad es el lamento del rey en primera persona: baja el volumen y canta más despacio.', 'Es largo: si te cansas, para al final de una parte y respira; la historia aguanta la pausa.'],
    cifrado: `[Intro]
| Em | D | C | Em |

[Parte 1]
Las huestes de don Ro[Em]drigo
desmayaban y hu[D]ían
cuando en la octava ba[C]talla
sus enemigos ven[Em]cían.

[Parte 2]
Rodrigo deja sus [Em]tiendas
y del real se sa[D]lía;
solo va el desventu[C]rado,
que no lleva compa[Em]ñía.

[Parte 3]
El caballo, de can[Em]sado,
ya mudar no se po[D]día;
camina por donde [C]quiere,
que no le estorba la [Em]vía.

[Parte 4]
El rey va tan desma[Em]yado
que sentido no te[D]nía;
muerto va de sed y [C]hambre,
que de velle era man[Em]cilla;

[Parte 5]
iba tan tinto de [Em]sangre
que una brasa pare[D]cía.
Las armas lleva abo[C]lladas,
que eran de gran pedre[Em]ría;

[Parte 6]
la espada lleva hecha [Em]sierra
de los golpes que te[D]nía;
el almete, de abo[C]llado,
en la cabeza se le hun[Em]día;

[Parte 7]
la cara llevaba hin[Em]chada
del trabajo que su[D]fría.
Subiose encima de un [C]cerro,
el más alto que ve[Em]ía;

[Parte 8]
dende allí mira su [Em]gente
cómo iba de ven[D]cida;
de allí mira sus ban[C]deras
y estandartes que te[Em]nía,

[Parte 9]
cómo están todos pi[Em]sados
que la tierra los cu[D]bría;
mira por los capi[C]tanes,
que ninguno pares[Em]cía;

[Parte 10]
mira el campo tinto en [Em]sangre,
la cual arroyos co[D]rría.
Él, triste de ver a[C]questo,
gran mancilla en sí te[Em]nía;

[Parte 11]
llorando de los sus [Em]ojos
de esta manera de[D]cía:
«Ayer era rey de Es[C]paña,
hoy no lo soy de una [Em]villa;

[Parte 12]
ayer villas y cas[Em]tillos,
hoy ninguno po[D]seía;
ayer tenía cri[C]ados
y gente que me ser[Em]vía;

[Parte 13]
hoy no tengo ni una al[Em]mena
que pueda decir que es [D]mía.
¡Desdichada fue la [C]hora,
desdichado fue aquel [Em]día

[Parte 14]
en que nací y he[Em]redé
la tan grande seño[D]ría,
pues lo había de per[C]der
todo junto y en un [Em]día!

[Parte 15]
¡Oh muerte!, ¿por qué no [Em]vienes
y llevas esta alma [D]mía
de aqueste cuerpo mez[Am]quino,
pues se te agrade[D]cería?» [Em]`
  },
  {
    slug: 'estaba-la-catalina', titulo: 'Estaba la Catalina', fuente: 'Romance tradicional de rueda («Las señas del esposo»), anónimo; versión que se canta en España y América', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/FFmBlj3RgsM',
    tono: 'D', capo: 2, compas: 3, bpm: 140, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Mecido, de ronda, con el uno bien marcado',
    consejos: ['Solo D y A: el A llega al final del segundo verso y el D vuelve al cerrar la estrofa.', 'Es un diálogo: cambia un poco la voz entre Catalina y el soldado para que se entienda quién habla.', 'La última estrofa es la sorpresa: baja la velocidad y deja sonar el D del final.'],
    cifrado: `[Intro]
| D | A | D |

[Estrofa 1]
Es[D]taba la Catalina
sentadita bajo un lau[A]rel,
con los pies en la frescura,
viendo el agua co[D]rrer.

[Estrofa 2]
Pa[D]só por allí un soldado
y lo hizo dete[A]ner:
—Deténgase usted, soldado,
que una pregunta le quiero ha[D]cer.

[Estrofa 3]
—¿Ha [D]visto usted a mi marido
en la guerra alguna [A]vez?
—Si lo he visto, no me acuerdo:
deme usted las señas de [D]él.

[Estrofa 4]
—Mi ma[D]rido es alto y rubio,
alto, rubio, arago[A]nés,
y en la punta de la espada
lleva un pañuelo fran[D]cés,

[Estrofa 5]
que le [D]bordé cuando niña,
cuando niña le bor[A]dé,
y otro que le estoy bordando
y otro que le borda[D]ré.

[Estrofa 6]
—Por las [D]señas que usted da,
su marido muerto [A]es,
y en el testamento dice
que me case con us[D]ted.

[Estrofa 7]
—Eso [D]sí que no lo hago,
eso sí que no lo ha[A]ré:
siete años le he esperado
y otros siete espera[D]ré.
Si a los catorce no [A]viene,
monjita me mete[D]ré.

[Estrofa 8]
—Calla, [D]calla, Catalina,
calla, calla de una [A]vez,
que estás hablando con tu marido
y no lo sabes cono[D]cer.`
  },
  {
    slug: 'los-peregrinitos', titulo: 'Los peregrinitos', fuente: 'Romancillo tradicional andaluz, anónimo', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/VJd9x7F1ABk',
    tono: 'G', capo: 0, compas: 3, bpm: 118, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Alegre y saltado, como una historia que se cuenta en corro',
    consejos: ['G, D y C, todos abiertos. Cada copla va de G a D y vuelve a G en el último verso.', 'Son once coplas cortas con la misma música: cuando te sepas la primera, te sabes todas.', 'Las preguntas del Papa se cantan con picardía; deja un respiro antes de cada respuesta.'],
    cifrado: `[Intro]
| G | D | G |

[Copla 1]
Hacia [G]Roma caminan
dos pere[D]grinos,
a que los case el Papa,
porque son [G]primos.

[Copla 2]
Somb[G]rerito de hule
lleva el mo[D]zuelo,
y la peregrinita,
de tercio[G]pelo.

[Copla 3]
Al pa[G]sar por el puente
de la Vic[D]toria,
tropezó la ma[C]drina,
cayó la [G]novia.

[Copla 4]
Han lle[G]gado a palacio,
suben a[D]rriba,
y en la sala del Papa
los desa[G]minan.

[Copla 5]
Le ha pre[G]guntado el Papa
cómo se [D]llaman.
Él le dice que Pedro
y ella que [G]Ana.

[Copla 6]
Le ha pre[G]guntado el Papa
que qué edad [D]tienen.
Ella dice que quince
y él dieci[G]siete.

[Copla 7]
Le ha pre[G]guntado el Papa
de dónde [D]eran.
Ella dice de Cabra
y él de Ante[G]quera.

[Copla 8]
Le ha pre[G]guntado el Papa
si han pe[D]cado.
Él le dice que un beso
que le había [G]dado.

[Copla 9]
Y la pe[G]regrinita,
que es vergon[D]zosa,
se le ha puesto la [C]cara
como una [G]rosa.

[Copla 10]
Y ha res[G]pondido el Papa
desde su [D]cuarto:
—¡Quién fuera peregrino
para otro [G]tanto!

[Copla 11]
Las cam[G]panas de Roma
ya repi[D]caron,
porque los peregrinos
ya se ca[G]saron.`
  },
  {
    slug: 'nana-de-sevilla', titulo: 'Nana de Sevilla («Este galapaguito»)', fuente: 'Nana tradicional andaluza, anónima', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/ojHpEcYWrnU',
    tono: 'Em', capo: 5, compas: 3, bpm: 86, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Muy lento y meciendo, como para dormir a un bebé',
    consejos: ['Em, D, C y B7: es la cadencia andaluza que baja paso a paso hasta el B7.', 'El B7 deja la frase en suspenso; el Em del final la cierra. No lo apures.', 'Rasguea suave, casi rozando las cuerdas, o puntea el bajo de cada acorde.'],
    cifrado: `[Intro]
| Em | D | C | B7 |

[Copla 1]
[Em]Este galapa[D]guito
no tiene [C]ma[B7]re,
lo pa[Em]rió una gi[D]tana,
lo echó a la [C]ca[B7]lle.

[Estribillo]
No tiene [Em]mare, sí,
no tiene [D]mare, no,
no tiene [C]ma[B7]re,
lo echó a la [Em]calle.

[Copla 2]
[Em]Este niño chi[D]quito
no tiene [C]cu[B7]na;
su padre es car[Em]pin[D]tero
y le hará [C]u[B7]na.

[Final]
| Em | D | C | B7 | Em |`
  },
  {
    slug: 'ya-se-van-los-pastores', titulo: 'Ya se van los pastores', fuente: 'Canción tradicional de la trashumancia (Castilla y Extremadura), anónima', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/XXd5qBMRrR0',
    tono: 'Em', capo: 0, compas: 3, bpm: 103, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Pausado y nostálgico, como una despedida',
    consejos: ['Em, D y C: la misma vuelta para las dos coplas.', 'Es una canción de despedida: los pastores bajan con el ganado a Extremadura para pasar el invierno.', 'Canta cada copla dos veces, la segunda más suave.'],
    cifrado: `[Intro]
| Em | D | C | Em |

[Copla 1]
[Em]Ya se van los pas[D]tores
a la Extrema[Em]dura,
ya se queda la [C]sierra
triste y os[Em]cura.

[Copla 2]
[Em]Ya se van los pas[D]tores,
ya se van mar[Em]chando,
más de cuatro za[C]galas
quedan llo[Em]rando.`
  },
  {
    slug: 'romance-de-la-infantina', titulo: 'Romance de la infantina («A cazar va el caballero»)', fuente: 'Romance viejo anónimo (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/aIUxk8k1QIw',
    tono: 'Em', capo: 3, compas: 6, bpm: 91, patron: 'DDUDDU', ritmo: 'En seis, narrado y sin prisa, como un cuento antiguo',
    consejos: ['Em, D, Am y B7, todos abiertos. Las cuatro líneas de cada estrofa repiten la misma vuelta y el B7 siempre cae antes del Em final.', 'Palabras viejas: «fadas» son hadas, «montiña» es monte, «grima» es miedo y «desque» quiere decir «desde que».', 'El final es la sentencia del caballero contra sí mismo: cántalo más lento y deja sonar el Em.'],
    cifrado: `[Intro]
| Em | D | Am | B7 | Em |

[Estrofa 1]
[Em]A cazar va el caba[D]llero,
a cazar como so[Em]lía;
los [Am]perros lleva can[Em]sados,
el hal[B7]cón perdido ha[Em]bía.

[Estrofa 2]
[Em]Arrimárase a un [D]roble,
alto es a mara[Em]villa;
en una [Am]rama más [Em]alta
vido es[B7]tar una in[Em]fantina;

[Estrofa 3]
[Em]cabellos de su ca[D]beza
todo el roble cu[Em]brían.
—No te es[Am]pantes, caba[Em]llero,
ni ten[B7]gas tamaña [Em]grima.

[Estrofa 4]
[Em]Fija soy yo del buen [D]rey
y de la reina de Cas[Em]tilla;
siete [Am]fadas me fa[Em]daron
en bra[B7]zos de una ama [Em]mía,

[Estrofa 5]
[Em]que andase los siete [D]años
sola en esta mon[Em]tiña.
Hoy se cum[Am]plían los siete [Em]años,
o ma[B7]ñana en aquel [Em]día.

[Estrofa 6]
[Em]Por Dios te ruego, caba[D]llero,
llévesme en tu compa[Em]ñía,
si qui[Am]sieres por mu[Em]jer,
si no, [B7]sea por a[Em]miga.

[Estrofa 7]
[Em]—Esperáisme vos, se[D]ñora,
hasta mañana, aquel [Em]día;
iré yo [Am]tomar con[Em]sejo
de una [B7]madre que te[Em]nía.

[Estrofa 8]
[Em]La niña le respon[D]diera
y estas palabras de[Em]cía:
—¡Oh, mal [Am]haya el caba[Em]llero
que sola [B7]deja la [Em]niña!

[Estrofa 9]
[Em]Él se va a tomar con[D]sejo,
y ella queda en la mon[Em]tiña.
Aconse[Am]jóle su [Em]madre
que la to[B7]mase por a[Em]miga.

[Estrofa 10]
[Em]Cuando volvió el caba[D]llero
no la hallara en la mon[Em]tiña;
vídola [Am]que la lle[Em]vaban
con muy [B7]gran caballe[Em]ría.

[Estrofa 11]
[Em]El caballero, desque la [D]vido,
en el suelo se ca[Em]ía;
desque en [Am]sí hubo tor[Em]nado,
estas pa[B7]labras de[Em]cía:

[Estrofa 12]
[Em]—Caballero que tal [D]pierde,
muy grande pena mere[Em]cía;
yo mismo [Am]seré el al[Em]calde,
yo me [B7]seré la jus[Em]ticia:
que me [Am]corten pies y [Em]manos
y me a[B7]rrastren por la [Em]villa.`
  },
  {
    slug: 'romance-de-dona-alda', titulo: 'Romance de doña Alda («En París está doña Alda»)', fuente: 'Romance viejo anónimo del ciclo carolingio (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/ATezMIP94bk',
    tono: 'Em', capo: 2, compas: 4, bpm: 84, patron: 'D_D_DUDU', ritmo: 'Narrado, que se oiga la historia; más lento en el sueño',
    consejos: ['Em, D, Am y B7, todos abiertos: la misma vuelta en cada estrofa, con el B7 justo antes del Em final.', 'Doña Alda es la esposa de Roldán, el héroe que murió en Roncesvalles. El sueño del azor y el águila anuncia la noticia del final.', 'Es largo: puedes dividirlo en tres partes (la corte, el sueño, la carta) y respirar entre ellas.'],
    cifrado: `[Intro]
| Em | D | Am | B7 | Em |

[Estrofa 1]
[Em]En París está doña [D]Alda,
la esposa de don Ro[Em]ldán,
tres[Am]cientas damas con [Em]ella
para la acompa[B7]ñar[Em]:

[Estrofa 2]
[Em]todas visten un ves[D]tido,
todas calzan un cal[Em]zar,
todas [Am]comen a una [Em]mesa,
todas co[B7]mían de un [Em]pan,

[Estrofa 3]
[Em]sino era doña [D]Alda,
que era la mayo[Em]ral.
Las [Am]ciento hilaban [Em]oro,
las ciento [B7]tejen cen[Em]dal,

[Estrofa 4]
[Em]las ciento instrumentos [D]tañen
para doña Alda hol[Em]gar.
Al [Am]son de los instru[Em]mentos
doña Alda [B7]dormido se [Em]ha;

[Estrofa 5]
[Em]ensoñado había un [D]sueño,
un sueño de gran pe[Em]sar.
Recor[Am]dó despavo[Em]rida
y con un pa[B7]vor muy [Em]grande,

[Estrofa 6]
[Em]los gritos daba tan [D]grandes
que se oían en la ciu[Em]dad.
Allí ha[Am]blaron sus don[Em]cellas,
bien oi[B7]réis lo que di[Em]rán:

[Estrofa 7]
[Em]—¿Qué es aquesto, mi se[D]ñora?
¿Quién es el que os hizo [Em]mal?
—Un [Am]sueño soñé, don[Em]cellas,
que me ha [B7]dado gran pe[Em]sar:

[Estrofa 8]
[Em]que me veía en un [D]monte
en un desierto lu[Em]gar;
do so los [Am]montes muy [Em]altos
un a[B7]zor vide vo[Em]lar,

[Estrofa 9]
[Em]tras de él viene un a[D]guililla
que lo ahínca muy [Em]mal.
El a[Am]zor con grande [Em]cuita
metióse [B7]so mi bri[Em]al;

[Estrofa 10]
[Em]el aguililla con grande [D]ira
de allí lo iba a sa[Em]car;
con las [Am]uñas lo des[Em]pluma,
con el [B7]pico lo des[Em]hace.

[Estrofa 11]
[Em]Allí habló su cama[D]rera,
bien oiréis lo que di[Em]rá:
—A[Am]quese sueño, se[Em]ñora,
bien os lo en[B7]tiendo sol[Em]tar:

[Estrofa 12]
[Em]el azor es vuestro es[D]poso,
que viene de allén la [Em]mar;
el [Am]águila sodes [Em]vos,
con la cual ha [B7]de ca[Em]sar,

[Estrofa 13]
[Em]y aquel monte es la i[D]glesia
donde os han de ve[Em]lar.
—Si así [Am]es, mi came[Em]rera,
bien te lo en[B7]tiendo pa[Em]gar.

[Estrofa 14]
[Em]Otro día de ma[D]ñana
cartas de fuera le [Em]traen;
tintas ve[Am]nían de [Em]dentro,
de fuera es[B7]critas con [Em]sangre,
que su Ro[Am]ldán era [Em]muerto
en la caza de [B7]Ronces[Em]valles.`
  },
  {
    slug: 'romance-de-rosafresca', titulo: 'Romance de Rosafresca («Rosa fresca, rosa fresca»)', fuente: 'Romance viejo anónimo (Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/Hpm0ILXnhwI',
    tono: 'Em', capo: 5, compas: 4, bpm: 85, patron: 'D_D_DUDU', ritmo: 'Lento y conversado: es un diálogo entre dos enamorados',
    consejos: ['Em, D, C y B7 en el final de cada estrofa: si el B7 te cuesta, cámbialo por un B7 simplificado o quédate en Em.', 'Son dos voces: el caballero habla en la primera estrofa y la última; la dama, en las del medio.', 'Las palabras antiguas («garrida» es hermosa; «érades», erais; «vos», os) se cantan tal cual.'],
    cifrado: `[Intro]
| Em | D | C | B7 | Em |

[Estrofa 1]
[Em]—Rosafresca, rosa[D]fresca,
tan garrida y con a[Em]mor,
cuando [C]yo os tuve en mis [Em]brazos
no vos [B7]supe servir, [Em]no;

[Estrofa 2]
[Em]y ahora que os servi[D]ría
no vos puedo ha[Em]ber, no.
—Vuestra [C]fue la culpa, a[Em]migo,
vuestra [B7]fue, que mía [Em]no;

[Estrofa 3]
[Em]enviásteme una [D]carta
con un vuestro servi[Em]dor,
y en lu[C]gar de recau[Em]dar
él di[B7]jera otra ra[Em]zón:

[Estrofa 4]
[Em]que érades casado, a[D]migo,
allá en tierras de Le[Em]ón;
que te[C]néis mujer her[Em]mosa
y hijos [B7]como una [Em]flor.

[Estrofa 5]
[Em]—Quien vos lo dijo, se[D]ñora,
no vos dijo verdad, [Em]no;
que yo [C]nunca entré en Cas[Em]tilla
ni allá en [B7]tierras de Le[Em]ón,
sino [C]cuando era pe[Em]queño,
que no sa[B7]bía de a[Em]mor.`
  },
  {
    slug: 'romance-de-la-hija-del-rey-de-francia', titulo: 'Romance de la hija del rey de Francia («De Francia partió la niña»)', fuente: 'Romance viejo anónimo (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI)', idioma: 'es', tema: 'folclor', nivel: 1,
    tono: 'G', capo: 0, compas: 3, bpm: 100, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Ligero y con picardía: la niña se burla del caballero',
    consejos: ['G, C, D y Em, todos abiertos. Cada estrofa sale de G y vuelve a G con el D.', 'Palabras viejas: «guarnida» es bien vestida, «malato» es enfermo de lepra, «catarle cortesía» es tratarla con respeto.', 'La niña se inventa que es hija de enfermos para que el caballero la deje en paz; la sorpresa del final es que es la hija del rey.'],
    cifrado: `[Intro]
| G | C | D | G |

[Estrofa 1]
[G]De Francia partió la [C]niña,
de Francia la bien guar[G]nida;
íbase [Em]para Pa[C]rís,
do padre y [D]madre te[G]nía.

[Estrofa 2]
[G]Errado lleva el ca[C]mino,
errada lleva la [G]vía;
arrimá[Em]rase a un [C]roble
por espe[D]rar compa[G]ñía.

[Estrofa 3]
[G]Vio venir un caba[C]llero
que a París lleva la [G]guía.
La niña, [Em]desque lo [C]vido,
de esta [D]suerte le de[G]cía:

[Estrofa 4]
[G]—Si te place, caba[C]llero,
llévesme en tu compa[G]ñía.
—Pláceme [Em]—dijo—, se[C]ñora;
pláceme [D]—dijo—, mi [G]vida.

[Estrofa 5]
[G]Apeóse del ca[C]ballo
por hacerle corte[G]sía;
puso la [Em]niña en las [C]ancas
y él subié[D]rase en la [G]silla.

[Estrofa 6]
[G]En el medio del ca[C]mino
de amores la reque[G]ría.
La niña, [Em]desque lo o[C]yera,
díjole [D]con osa[G]día:

[Estrofa 7]
[G]—Tate, tate, caba[C]llero,
no hagáis tal villa[G]nía:
hija soy [Em]de un ma[C]lato
y de [D]una mala[G]tía;

[Estrofa 8]
[G]el hombre que a mí lle[C]gase
malato se torna[G]ría.
Con te[Em]mor el caba[C]llero
palabra [D]no respon[G]día.

[Estrofa 9]
[G]A la entrada de Pa[C]rís
la niña se sonre[G]ía.
—¿De qué [Em]vos reís, se[C]ñora?
¿De qué vos [D]reís, mi [G]vida?

[Estrofa 10]
[G]—Ríome del caba[C]llero
y de su gran cobar[G]día:
¡tener la [Em]niña en el [C]campo
y catarle [D]corte[G]sía!

[Estrofa 11]
[G]Caballero con ver[C]güenza
estas palabras de[G]cía:
—Vuelta, [Em]vuelta, mi se[C]ñora,
que una cosa [D]se me ol[G]vida.

[Estrofa 12]
[G]La niña, como dis[C]creta,
dijo: —Yo no volve[G]ría,
ni per[Em]sona, aunque vol[C]viese,
en mi [D]cuerpo toca[G]ría:

[Estrofa 13]
[G]hija soy del rey de [C]Francia
y la reina Constan[G]tina;
el hombre [Em]que a mí lle[C]gase
muy caro [D]le costa[G]ría.`
  },
  {
    slug: 'romance-de-durandarte', titulo: 'Romance de Durandarte («Durandarte, Durandarte»)', fuente: 'Romance viejo anónimo (Cancionero general, 1511; lo puso en música Luis de Milán en 1536)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/OAEApBhwdfY',
    tono: 'A', capo: 0, compas: 3, bpm: 102, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Lento y noble, como un reproche cantado',
    consejos: ['A, D y E, como suena la versión de Luis de Milán del video: la misma vuelta en cada estrofa, con el E antes del A final.', 'Habla primero la dama (tres estrofas) y luego responde Durandarte: cambia un poco el color de la voz.', 'Rasguea suave, nota por golpe, como si fuera una vihuela del siglo XVI.'],
    cifrado: `[Intro]
| A | A | E | E | A |

[Estrofa 1]
[A]—Durandarte, Duran[A]darte,
[E]buen caballero pro[A]bado,
[D]yo te ruego que ha[A]blemos
[E]en aquel tiempo pa[A]sado,

[Estrofa 2]
[A]y dime si se te a[A]cuerda
[E]cuando fuiste enamo[A]rado,
[D]cuando en galas e inven[A]ciones
[E]publicabas tu cui[A]dado,

[Estrofa 3]
[A]cuando venciste a los [A]moros
[E]en campo por mí apla[A]zado;
[D]agora, desconoc[A]ido,
[E]di, ¿por qué me has olvi[A]dado?

[Estrofa 4]
[A]—Palabras son lison[A]jeras,
[E]señora, de vuestro [A]grado,
[D]que si yo mudanza [A]hice
[E]vos lo habéis todo cau[A]sado,

[Estrofa 5]
[A]pues amasteis a Gai[A]feros
[E]cuando yo fui deste[A]rrado;
[D]que si amor queréis con[A]migo
[E]tenéislo muy mal pen[A]sado,

[Estrofa 6]
[A]que por no sufrir ul[A]traje
[E]moriré desespe[A]rado.`
  }
];
