// Canciones completas del cancionero en español. Las reúne js/contenido/canciones.js; el formato está en ESQUEMA.md.
// Solo dominio público (letra y música). Las candidatas, las hechas y las descartadas, con su motivo, están en REPERTORIO.md.

export const CANCIONES_ES = [
  {
    slug: 'la-cucaracha', titulo: 'La cucaracha', fuente: 'Tradicional (México)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/G3aliChMiiA',
    tono: 'C', capo: 0, compas: 3, bpm: 90, compasesPorLinea: 2, patron: 'B_R_R_', ritmo: 'Ranchera: bum, chi, chi',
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
    video: 'https://youtu.be/xzGDD4G3aV0',
    tono: 'G', capo: 0, compas: 3, bpm: 84, patron: 'D_DUDU', ritmo: 'Vals: uno, dos y tres y',
    consejos: ['Cada acorde dura mucho: aprovecha para cantar tranquilo y cambiar sin prisa.', 'G7 es G con el dedo 1 en la 1.ª cuerda, traste 1: avisa que viene C.'],
    cifrado: `[Intro]
| G | G | D7 | G |

[Estrofa 1]
De co[G]lores, de colores se visten los campos en la prima[D7]vera,
de colores, de colores son los pajaritos que vienen de a[G]fuera,
de colores, de colores es el arco iris que vemos lu[G7]cir,
y por [C]eso los grandes a[G]mores de muchos colores me [D7]gustan a [G]mí,
y por [C]eso los grandes a[G]mores de muchos colores me [D7]gustan a [G]mí.

[Estrofa 2]
Canta el [G]gallo, canta el gallo con el quiri, quiri, quiri, quiri, [D7]quiri,
la gallina, la gallina con el cara, cara, cara, cara, [G]cara,
los polluelos, los polluelos con el pío, pío, pío, pío, [G7]pí,
y por [C]eso los grandes a[G]mores de muchos colores me [D7]gustan a [G]mí,
y por [C]eso los grandes a[G]mores de muchos colores me [D7]gustan a [G]mí.
| D7 | G |`
  },
  {
    slug: 'las-mananitas', titulo: 'Las mañanitas', fuente: 'Tradicional (México)', idioma: 'es', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/D7jBZjkulHk',
    tono: 'G', capo: 0, compas: 3, bpm: 80, compasesPorLinea: 2, patron: 'B_R_R_', ritmo: 'Ranchera lenta: bum, chi, chi',
    consejos: ['Empieza a cantar en «Es-», sin golpe: el primer acorde cae en «son».', 'Si quieres cantarla más grave o más aguda, cambia el tono o usa la cejilla.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
Estas [G]son las mañanitas
que can[D7]taba el rey David;
hoy por ser día de tu santo
te las can[G]tamos a ti.
[G7]Despierta, [C]mi bien, despierta,
[G]mira que ya amaneció;
ya los pa[D7]jarillos cantan,
la luna ya se me[G]tió.

[Estrofa 2]
Qué linda [G]está la mañana
en que [D7]vengo a saludarte;
venimos todos con gusto
y placer a feli[G]citarte.
[G7]Despierta, [C]mi bien, despierta,
[G]mira que ya amaneció;
ya los pa[D7]jarillos cantan,
la luna ya se me[G]tió.
| D7 | G |`
  },
  {
    slug: 'noche-de-paz', titulo: 'Noche de paz', fuente: 'Franz Gruber y Joseph Mohr (1818) · versión tradicional en español', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/MmT6vBdxpuw',
    tono: 'G', capo: 0, compas: 3, bpm: 66, patron: 'D_DUDU', ritmo: 'Vals lento',
    consejos: ['Toca suave: un golpe abajo por compás también suena bien.', 'Todo es G, C y D7. El cambio C → G es el de cada frase.'],
    cifrado: `[Intro]
| G | G | D7 | G |

[Estrofa 1]
[G]Noche de paz, noche de amor,
[D7]todo duerme en derre[G]dor.
[C]Entre los astros que es[G]parcen su luz,
[C]bella anunciando al ni[G]ñito Jesús,
[D7]brilla la estrella de [G]paz,
[D7]brilla la estrella de [G]paz.

[Estrofa 2]
[G]Noche de paz, noche de amor,
[D7]oye humilde el fiel pas[G]tor
[C]coros celestes que a[G]nuncian salud,
[C]gracias y glorias en [G]gran plenitud,
[D7]por nuestro buen Reden[G]tor,
[D7]por nuestro buen Reden[G]tor.

[Estrofa 3]
[G]Noche de paz, noche de amor,
[D7]ved qué bello resplan[G]dor
[C]luce en el rostro del [G]niño Jesús,
[C]en el pesebre, del [G]mundo la luz,
[D7]astro de eterno ful[G]gor,
[D7]astro de eterno ful[G]gor.`
  },
  {
    slug: 'cumpleanos-feliz', titulo: 'Cumpleaños feliz', fuente: 'Tradicional · melodía de Mildred y Patty Hill (1893)', idioma: 'es', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/aSQ4gDKeJnM',
    tono: 'G', capo: 0, compas: 3, bpm: 96, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Tres golpes abajo por compás',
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
    tono: 'Am', capo: 0, compas: 4, bpm: 96, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos: abajo, abajo-arriba',
    consejos: ['La estrofa es menor (Am y E7) y el coro se aclara con G7 → C: deja que se oiga el cambio.', 'E7 es E con el dedo 3 levantado: cambia de Am a E7 moviendo todo un traste hacia arriba.', 'Respira después de «río» y de «nacido»: la frase siguiente arranca enseguida.'],
    cifrado: `[Intro]
| Am | E7 | Am |

[Estrofa 1]
La [Am]Virgen se está pei[E7]nando
entre cortina y cor[Am]tina;
los ca[Am]bellos son de [E7]oro
y el peine de plata [Am]fina.

[Coro]
Pero [Am]mira cómo beben los peces en el [E7]río,
pero mira cómo beben por ver a Dios na[Am]cido.
[G7]Beben y beben y vuelven a be[C]ber
los [E7]peces en el río por ver a Dios na[Am]cer.

[Estrofa 2]
La [Am]Virgen lava pa[E7]ñales
y los tiende en el ro[Am]mero;
los pa[Am]jarillos can[E7]tando
y el romero flore[Am]ciendo.

[Coro]
Pero [Am]mira cómo beben los peces en el [E7]río,
pero mira cómo beben por ver a Dios na[Am]cido.
[G7]Beben y beben y vuelven a be[C]ber
los [E7]peces en el río por ver a Dios na[Am]cer.

[Estrofa 3]
La [Am]Virgen está la[E7]vando
con un poquito de ja[Am]bón;
se le pi[Am]caron las [E7]manos,
manos de mi cora[Am]zón.

[Coro final]
Pero [Am]mira cómo beben los peces en el [E7]río,
pero mira cómo beben por ver a Dios na[Am]cido.
[G7]Beben y beben y vuelven a be[C]ber
los [E7]peces en el río por ver a Dios na[Am]cer.
| E7 | Am |`
  },
  {
    slug: 'la-marimorena', titulo: 'Ande, ande, ande (La marimorena)', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/PBTzI1xvQZM',
    tono: 'G', capo: 0, compas: 4, bpm: 104, patron: 'D_DUD_DU', ritmo: 'Fiesta: abajo, abajo-arriba, con palmas',
    consejos: ['Solo dos acordes: G y D7. Cada estrofa va de G a D7 y vuelve a G en «cuna».', 'El coro es el mismo cambio, más rápido: practica G → D7 → G sin mirar la mano.', 'Si cantan varios, que el grupo entre en «Ande» y tú marques el primer golpe fuerte.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
En el por[G]tal de Belén
hay es[D7]trellas, sol y luna,
la Virgen y San José
y el Niño que está en la [G]cuna.

[Coro]
[G]Ande, ande, ande, la mari[D7]morena,
ande, ande, ande, que es la Noche[G]buena.

[Estrofa 2]
En el por[G]tal de Belén
han en[D7]trado los ratones
y al bueno de San José
le han roído los cal[G]zones.

[Coro]
[G]Ande, ande, ande, la mari[D7]morena,
ande, ande, ande, que es la Noche[G]buena.

[Estrofa 3]
En el por[G]tal de Belén
gitani[D7]llos han entrado
y al Niño que está en la cuna
los pañales le han ro[G]bado.

[Coro]
[G]Ande, ande, ande, la mari[D7]morena,
ande, ande, ande, que es la Noche[G]buena.

[Estrofa 4]
Un pastor [G]comiendo sopas
en el [D7]aire divisó
un ángel que le decía:
«Ha nacido el Reden[G]tor».

[Coro final]
[G]Ande, ande, ande, la mari[D7]morena,
ande, ande, ande, que es la Noche[G]buena.
| D7 | G |`
  },
  {
    slug: 'arroz-con-leche', titulo: 'Arroz con leche', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/V2wYYQ9gDH0',
    tono: 'G', capo: 0, compas: 6, bpm: 63, patron: 'D__D__', ritmo: 'Ronda en 6/8: dos golpes por compás, uno en cada pulso',
    consejos: ['Con G y D, dos acordes del nivel 1. Cuando te salga, prueba el rasgueo abajo, abajo, arriba (DDUDDU).', 'Empieza a cantar «A-» antes del golpe: el acorde cae en «-rroz».', 'Es una ronda: se repite mientras alguien elige pareja en «con esta sí».'],
    cifrado: `[Estrofa]
A[G]rroz con leche, me quiero ca[D]sar
con una señorita de la capi[G]tal,
que sepa co[G]ser, que sepa bor[D]dar,
que sepa abrir la puerta para ir a ju[G]gar.

[Coro]
Con esta [D]sí, con esta [G]no,
con esta seño[D]rita me caso [G]yo.

[Estrofa]
A[G]rroz con leche, me quiero ca[D]sar
con una señorita de la capi[G]tal,
que sepa co[G]ser, que sepa bor[D]dar,
que sepa abrir la puerta para ir a ju[G]gar.

[Coro final]
Con esta [D]sí, con esta [G]no,
con esta seño[D]rita me caso [G]yo.`
  },
  {
    slug: 'la-vibora-de-la-mar', titulo: 'La víbora de la mar', fuente: 'Tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/sU00G9s2WiU',
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Juego de ronda, en dos y con brío',
    consejos: ['Solo C y G. El cambio llega al final de cada frase: «pa-sar», «ven-día», «mata-tena».', 'En «tras, tras, tras, tras» toca cuatro golpes abajo, secos, uno por palabra.', 'Al final, «día, día, día» se acelera mientras la fila corre: sube el pulso poco a poco.'],
    cifrado: `[Estrofa 1]
A la [C]víbora, víbora de la mar, de la mar,
por aquí pueden pa[G]sar;
los de a[G]delante corren mucho
y los de atrás se queda[C]rán,
tras, tras, tras, tras.

[Estrofa 2]
Una mexi[C]cana que fruta ven[G]día:
ciruela, chabacano, melón y san[C]día.

[Estrofa 3]
Ver[C]bena, verbena, jardín de mata[G]tena;
verbena, verbena, la virgen de la [C]cueva.

[Estrofa 4]
Campa[C]nita de oro, déjame pa[G]sar
con todos mis hijos, menos el de a[C]trás,
tras, tras, tras, tras.

[Final]
Será me[G]lón, será san[C]día,
será la [G]vieja del otro [C]día,
día, día, día, día…`
  },
  {
    slug: 'mambru-se-fue-a-la-guerra', titulo: 'Mambrú se fue a la guerra', fuente: 'Tradicional (de la francesa «Malbrough s’en va-t-en guerre», siglo XVIII)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/WJZ4vgskKQ0',
    tono: 'G', capo: 0, compas: 6, bpm: 66, patron: 'DDUDDU', ritmo: '6/8: abajo, abajo, arriba en cada pulso',
    consejos: ['Todas las estrofas se cantan igual: cuando te sepas la primera, te sabes la canción.', 'D7 llega en «pena» y en «sé»: tenlo listo antes de la sílaba.', 'La historia se pone triste hacia el final: baja el volumen en «lo llevan a enterrar».'],
    cifrado: `[Estrofa 1]
Mam[G]brú se fue a la guerra,
¡qué dolor, qué dolor, qué [D7]pena!
Mam[G]brú se fue a la guerra,
no [D7]sé cuándo ven[G]drá.
Do, re, [D7]mi; do, re, [G]fa;
no [D7]sé cuándo ven[G]drá.

[Estrofa 2]
Si ven[G]drá por la Pascua,
¡qué dolor, qué dolor, qué [D7]pena!
Si ven[G]drá por la Pascua
o [D7]por la Trini[G]dad.
Do, re, [D7]mi; do, re, [G]fa;
o [D7]por la Trini[G]dad.

[Estrofa 3]
La Trini[G]dad se pasa,
¡qué dolor, qué dolor, qué [D7]pena!
La Trini[G]dad se pasa,
Mam[D7]brú no viene [G]ya.
Do, re, [D7]mi; do, re, [G]fa;
Mam[D7]brú no viene [G]ya.

[Estrofa 4]
Por a[G]llí viene un paje,
¡qué dolor, qué dolor, qué [D7]pena!
Por a[G]llí viene un paje,
¿qué [D7]noticia trae[G]rá?
Do, re, [D7]mi; do, re, [G]fa;
¿qué [D7]noticia trae[G]rá?

[Estrofa 5]
Que Mam[G]brú ya se ha muerto,
¡qué dolor, qué dolor, qué [D7]pena!
Que Mam[G]brú ya se ha muerto,
lo [D7]llevan a ente[G]rrar.
Do, re, [D7]mi; do, re, [G]fa;
lo [D7]llevan a ente[G]rrar.

[Estrofa 6]
En [G]caja de terciopelo,
¡qué dolor, qué dolor, qué [D7]pena!
En [G]caja de terciopelo
con [D7]tapa de cris[G]tal.
Do, re, [D7]mi; do, re, [G]fa;
con [D7]tapa de cris[G]tal.

[Estrofa 7]
Y en[G]cima de la tumba,
¡qué dolor, qué dolor, qué [D7]pena!
Y en[G]cima de la tumba
un [D7]pajarito [G]va.
Do, re, [D7]mi; do, re, [G]fa;
un [D7]pajarito [G]va.

[Estrofa 8]
Can[G]tando el pío, pío,
¡qué dolor, qué dolor, qué [D7]pena!
Can[G]tando el pío, pío,
can[D7]tando el pío, [G]pa.
Do, re, [D7]mi; do, re, [G]fa;
can[D7]tando el pío, [G]pa.`
  },
  {
    slug: 'estaba-la-pajara-pinta', titulo: 'Estaba la pájara pinta', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/sixWjW8qvuY',
    tono: 'G', capo: 0, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: 'Ronda en 6/8, balanceada',
    consejos: ['G y D7 de principio a fin: el reto es cantar y mantener el balanceo del 6/8.', 'La canción cambia de juego en «Daré la media vuelta»: ahí los niños giran; marca bien el primer golpe.', 'En «pero no, pero no» puedes parar el rasgueo y tocar un solo golpe por frase.'],
    cifrado: `[Estrofa 1]
Es[G]taba la pájara pinta
sentadita en el verde li[D7]món;
con el pico recoge la rama,
con la rama recoge la [G]flor.
¡Ay, ay, ay!, ¿cuándo vendrá mi a[D7]mor?
¡Ay, ay, ay!, ¿cuándo lo veré [G]yo?

[Estrofa 2]
Me arro[G]dillo a los pies de mi amante,
me levanto constante, cons[D7]tante.
Dame una mano, dame la otra,
dame un besito sobre la [G]boca.

[Puente]
Da[G]ré la media vuelta,
da[D7]ré la vuelta entera,
con un pasito a[D7]trás
haciendo la reve[G]rencia.

[Final]
Pero no, pero no, pero [D7]no,
porque me da ver[G]güenza;
pero sí, pero sí, pero [D7]sí,
porque te quiero a [G]ti.`
  },
  {
    slug: 'la-bamba', titulo: 'La bamba', fuente: 'Tradicional (son jarocho, Veracruz, México) · coplas tradicionales', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/S466wBSxkOI',
    tono: 'C', capo: 0, compas: 4, bpm: 104, patron: 'D_DU_UDU', ritmo: 'Son alegre: el ciclo C – F – G no para nunca',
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
    tono: 'G', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos, como de pandereta',
    consejos: ['G y D7 toda la canción. El «rin, rin» siempre cae en D7.', 'El estribillo «yo me remendaba» va rápido: si se enreda la lengua, toca un golpe por acorde y canta despacio.', 'En «María, María» sube un poco el volumen: es el llamado de la canción.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
Hacia Be[G]lén va una burra, rin, [D7]rin,
yo me remen[D7]daba, yo me remen[G]dé,
yo me eché un re[G]miendo, yo me lo qui[D7]té,
cargada de choco[G]late.
Lleva su choco[G]latera, rin, [D7]rin,
yo me remen[D7]daba, yo me remen[G]dé,
yo me eché un re[G]miendo, yo me lo qui[D7]té,
su molinillo y su a[G]nafre.

[Coro]
Ma[G]ría, María, ven acá co[D7]rriendo,
que el chocola[D7]tillo se lo están co[G]miendo.
Ma[G]ría, María, ven acá co[D7]rriendo,
que el chocola[D7]tillo se lo están co[G]miendo.

[Estrofa 2]
En el por[G]tal de Belén, rin, [D7]rin,
yo me remen[D7]daba, yo me remen[G]dé,
yo me eché un re[G]miendo, yo me lo qui[D7]té,
han entrado los ra[G]tones,
y al bueno de [G]San José, rin, [D7]rin,
yo me remen[D7]daba, yo me remen[G]dé,
yo me eché un re[G]miendo, yo me lo qui[D7]té,
le han roído los cal[G]zones.

[Coro final]
Ma[G]ría, María, ven acá co[D7]rriendo,
que el chocola[D7]tillo se lo están co[G]miendo.
Ma[G]ría, María, ven acá co[D7]rriendo,
que el chocola[D7]tillo se lo están co[G]miendo.
| D7 | G |`
  },
  {
    slug: 'dona-blanca', titulo: 'Doña Blanca', fuente: 'Ronda tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/ZbwQPIEjQVA',
    tono: 'C', capo: 0, compas: 4, bpm: 96, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, tranquila',
    consejos: ['Con C y G, dos acordes del nivel 1. G llega a la mitad de cada pareja de versos.', 'En la ronda, quien hace de jicotillo intenta romper los pilares: repite la canción hasta que entre.', 'Si te cuesta C → G a tiempo, toca solo los golpes abajo (D_D_D_D_).'],
    cifrado: `[Estrofa 1]
Doña [C]Blanca está cu[G]bierta
con pilares de oro y [C]plata;
rompe[C]remos un pi[G]lar
para ver a Doña [C]Blanca.

[Estrofa 2]
¿Quién es [C]ese jico[G]tillo
que anda en pos de Doña [C]Blanca?
Yo soy [C]ese jico[G]tillo
que anda en pos de Doña [C]Blanca.

[Final]
Doña [C]Blanca está cu[G]bierta
con pilares de oro y [C]plata;
rompe[C]remos un pi[G]lar
para ver a Doña [C]Blanca.`
  },
  {
    slug: 'un-elefante-se-balanceaba', titulo: 'Un elefante se balanceaba', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/950AAFXgivk',
    tono: 'C', capo: 0, compas: 4, bpm: 92, patron: 'D_DUD_DU', ritmo: 'En dos, meciéndose como el elefante',
    consejos: ['C y G: cada estrofa va de C a G y vuelve a C en «araña» y en «elefante».', 'Cada estrofa suma un elefante: sigue contando hasta donde aguante la tela.', 'Fíjate en el plural: «se balanceaban», «veían», «fueron a llamar».'],
    cifrado: `[Estrofa 1]
Un ele[C]fante se balance[G]aba
sobre la tela de una a[C]raña;
como ve[C]ía que resis[G]tía,
fue a llamar a otro ele[C]fante.

[Estrofa 2]
Dos ele[C]fantes se balance[G]aban
sobre la tela de una a[C]raña;
como ve[C]ían que resis[G]tía,
fueron a llamar a otro ele[C]fante.

[Estrofa 3]
Tres ele[C]fantes se balance[G]aban
sobre la tela de una a[C]raña;
como ve[C]ían que resis[G]tía,
fueron a llamar a otro ele[C]fante.

[Estrofa 4]
Cuatro ele[C]fantes se balance[G]aban
sobre la tela de una a[C]raña;
como ve[C]ían que resis[G]tía,
fueron a llamar a otro ele[C]fante.

[Estrofa 5]
Cinco ele[C]fantes se balance[G]aban
sobre la tela de una a[C]raña;
como ve[C]ían que resis[G]tía,
fueron a llamar a otro ele[C]fante.`
  },
  {
    slug: 'el-patio-de-mi-casa', titulo: 'El patio de mi casa', fuente: 'Ronda tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/JU2sCEjgvXQ',
    tono: 'G', capo: 0, compas: 4, bpm: 104, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, juguetona',
    consejos: ['G y D, dos acordes del nivel 1.', 'En «agáchate» los niños se agachan: puedes parar el rasgueo y tocar un solo golpe largo.', 'El final se canta cada vez más rápido: «corre, corre, que te pillo».'],
    cifrado: `[Estrofa 1]
El [G]patio de mi casa es particu[D]lar:
cuando llueve se moja como los de[G]más.
Agá[G]chate y vuélvete a aga[D]char,
que los agachaditos no saben bai[G]lar.

[Estrofa 2]
[G]Hache, i, jota, [D]ka,
ele, elle, eme, [G]a,
que si [G]tú no me quieres,
[D]otro amigo me que[G]rrá.

[Final]
Choco[G]late, molinillo,
[D]corre, corre, que te [G]pillo;
a esti[G]rar, a estirar,
que la [D]reina va a pa[G]sar.`
  },
  {
    slug: 'tengo-una-muneca', titulo: 'Tengo una muñeca vestida de azul', fuente: 'Tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/WBRIzt4UEzY',
    tono: 'G', capo: 0, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: '6/8: abajo, abajo, arriba en cada pulso',
    consejos: ['G y D7. D7 llega al final de la primera frase de cada pareja.', 'La última parte es una tabla de sumar: canta claro cada número.', 'Si el 6/8 se te enreda, empieza con dos golpes por compás (D__D__).'],
    cifrado: `[Estrofa 1]
Tengo una mu[G]ñeca vestida de a[D7]zul,
con su camisita y su cane[G]sú.
La saqué a pa[G]seo, se me consti[D7]pó;
la tengo en la cama con mucho do[G]lor.

[Estrofa 2]
Esta maña[G]nita me dijo el doc[D7]tor
que le dé ja[D7]rabe con un tene[G]dor.

[Estrofa 3]
Dos y dos son [G]cuatro, cuatro y dos son [D7]seis,
seis y dos son ocho, y ocho, dieci[G]séis,
y ocho, veinti[G]cuatro, y ocho, treinta y [D7]dos.
Ánimas ben[D7]ditas, me arrodillo [G]yo.`
  },
  {
    slug: 'al-pasar-la-barca', titulo: 'Al pasar la barca', fuente: 'Ronda tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/fpqKLTCYxoo',
    tono: 'C', capo: 0, compas: 6, bpm: 56, patron: 'DDUDDU', ritmo: 'Barcarola en 6/8: mécete como la barca',
    consejos: ['C y G7. Cada pareja de versos va de C a G7 y la siguiente vuelve a C.', 'G7 es G con el dedo 1 en la 1.ª cuerda, traste 1: desde C es un paso corto.', 'Cuenta en voz alta «una, dos y tres» al final y para el rasgueo en el «tres».'],
    cifrado: `[Estrofa 1]
Al pasar la [C]barca
me dijo el bar[G7]quero:
las niñas bo[G7]nitas
no pagan di[C]nero.

[Estrofa 2]
Yo no soy bo[C]nita
ni lo quiero [G7]ser,
porque las bo[G7]nitas
se echan a per[C]der.

[Estrofa 3]
Al volver la [C]barca
me volvió a de[G7]cir:
las niñas bo[G7]nitas
no pagan a[C]quí.

[Final]
Yo no soy bo[C]nita
ni lo quiero [G7]ser;
arriba la [G7]barca,
una, dos y [C]tres.`
  },
  {
    slug: 'que-llueva-que-llueva', titulo: 'Que llueva, que llueva', fuente: 'Tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/8qzzWzI6ZlQ',
    tono: 'C', capo: 0, compas: 4, bpm: 100, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, como gotas',
    consejos: ['Solo C y G: la primera canción para cantar y tocar a la vez.', 'Golpes abajo, parejos, como lluvia: sin acelerar.', 'En «que sí, que no» puedes tocar un golpe por palabra.'],
    cifrado: `[Estrofa]
Que [C]llueva, que llueva,
la Virgen de la [G]Cueva;
los pajaritos [C]cantan,
las nubes se le[G]vantan.

[Final]
¡Que [C]sí, que no,
que caiga un chapa[G]rrón,
con azúcar y tu[C]rrón,
que rompa los cris[G]tales
de la esta[C]ción!`
  },
  {
    slug: 'las-golondrinas', titulo: 'Las golondrinas', fuente: 'Narciso Serradell (1862) · letra de Niceto de Zamacois, sobre un poema atribuido a Aben Humeya', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/2uadn5O_o00',
    tono: 'G', capo: 0, compas: 3, bpm: 72, patron: 'D_DUDU', ritmo: 'Vals lento, de despedida',
    consejos: ['Es la canción de despedida en México: tócala suave y sin prisa.', 'G7 en «también yo estoy» abre el camino a C: es el momento más emotivo.', 'Respira al final de cada verso: las frases son largas.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
¿A [G]dónde irá veloz y fati[D7]gada
la golondrina que de aquí se [G]va?
¡Oh, si en el [G]viento se hallará extra[C]viada,
buscando a[G]brigo y [D7]no lo encontra[G]rá!
Junto a mi [G]lecho le pondré su [D7]nido
en donde pueda la estación pa[G]sar;
también yo es[G7]toy en la región per[C]dido,
¡oh, cielo [G]santo!, y [D7]sin poder vo[G]lar.

[Estrofa 2]
De[G]jé también mi patria idola[D7]trada,
esa mansión que me miró na[G]cer;
mi vida es [G]hoy errante y angus[C]tiada
y ya no [G]puedo a [D7]mi mansión vol[G]ver.
Ave que[G]rida, amada pere[D7]grina,
mi corazón al tuyo acerca[G]ré;
voy recor[G7]dando, tierna golon[C]drina,
recorda[G]ré mi [D7]patria y llora[G]ré.
| D7 | G |`
  },
  {
    slug: 'el-barquito-chiquitito', titulo: 'El barquito chiquitito', fuente: 'Tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/_-vNV_gjBZk',
    tono: 'C', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'En dos, como olas pequeñas',
    consejos: ['C y G7. «Que no podía» se repite tres veces: la segunda cae en G7.', 'Cuenta con los dedos «una, dos, tres, cuatro, cinco, seis» mientras cantas: así no te pierdes.', 'Es una canción sin fin: al terminar, vuelve a empezar desde el principio.'],
    cifrado: `[Estrofa 1]
Había una [C]vez un barquito chiqui[G7]tito,
había una vez un barquito chiqui[C]tito,
que no po[C]día, que no po[G7]día,
que no podía nave[C]gar.

[Estrofa 2]
Pa[C]saron una, dos, tres,
cuatro, cinco, seis se[G7]manas,
pasaron una, dos, tres,
cuatro, cinco, seis se[C]manas,
y aquel bar[C]quito, y aquel bar[G7]quito,
y aquel barquito nave[C]gó.

[Final]
Y si esta [C]historia parece [G7]corta,
volveremos, volveremos a empe[C]zar:
había una [C]vez un barquito chiqui[G7]tito,
había una vez un barquito chiqui[C]tito…`
  },
  {
    slug: 'cucu-cantaba-la-rana', titulo: 'Cucú, cantaba la rana', fuente: 'Tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/7W4-3GMKy0Y',
    tono: 'G', capo: 0, compas: 6, bpm: 60, patron: 'DDUDDU', ritmo: '6/8 saltarín, como la rana',
    consejos: ['G y D7: cada pareja de versos va de G a D7 y vuelve a G.', 'El «cucú, cucú» puede ir sin rasgueo, solo con dos golpes cortos.', 'Las estrofas cuentan una historia: canta claro quién pasa por el río.'],
    cifrado: `[Estrofa 1]
Cu[G]cú, cucú, cantaba la [D7]rana,
cucú, cucú, debajo del [G]agua.
Cu[G]cú, cucú, pasó un caba[D7]llero,
cucú, cucú, con capa y som[G]brero.

[Estrofa 2]
Cu[G]cú, cucú, pasó una se[D7]ñora,
cucú, cucú, con traje de [G]cola.
Cu[G]cú, cucú, pasó un mari[D7]nero,
cucú, cucú, vendiendo ro[G]mero.

[Estrofa 3]
Cu[G]cú, cucú, le pidió un ra[D7]mito,
cucú, cucú, no le quiso [G]dar;
cu[G]cú, cucú, se metió en el [D7]agua,
cucú, cucú, y se echó a llo[G]rar.`
  },
  {
    slug: 'juguemos-en-el-bosque', titulo: 'Juguemos en el bosque', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/Jr82JhulfnY',
    tono: 'G', capo: 0, compas: 4, bpm: 100, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda en dos; se para en cada pregunta al lobo',
    consejos: ['G y D7. Después de cada vuelta, para la guitarra: es el turno del lobo.', 'Las respuestas del lobo se dicen, no se cantan; inventa más prendas antes de que salga.', 'Cuando el lobo grita, toca un golpe fuerte y para: todos corren.'],
    cifrado: `[Ronda]
Jugue[G]mos en el bosque
mientras el lobo no es[D7]tá,
porque si el lobo a[D7]parece
a todos nos come[G]rá.

[Pregunta]
—¿Lobo, estás ahí?
—Me estoy poniendo los pantalones.

[Ronda]
Jugue[G]mos en el bosque
mientras el lobo no es[D7]tá,
porque si el lobo a[D7]parece
a todos nos come[G]rá.

[Pregunta]
—¿Lobo, estás ahí?
—Me estoy poniendo la camisa.

[Ronda]
Jugue[G]mos en el bosque
mientras el lobo no es[D7]tá,
porque si el lobo a[D7]parece
a todos nos come[G]rá.

[Final]
—¿Lobo, estás ahí?
—¡Sí, y salgo a comérmelos!`
  },
  {
    slug: 'aserrin-aserran', titulo: 'Aserrín, aserrán', fuente: 'Tradicional (España y América) · versión que recoge José Asunción Silva en «Los maderos de San Juan» (1894)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/CPrxQi-Xn_A',
    tono: 'C', capo: 0, compas: 4, bpm: 96, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Vaivén, como el serrucho',
    consejos: ['C y G7. Se canta meciendo al niño en las rodillas: el rasgueo va y viene con el vaivén.', 'En «triqui, triqui, triqui, tran» toca golpes cortos y rápidos.', 'Si quieres, para la guitarra en el último «tran» y deja que el niño caiga en tus brazos.'],
    cifrado: `[Estrofa]
Ase[C]rrín, aserrán,
los maderos de San [G7]Juan
piden queso, piden pan;
los de Roque, alfan[C]doque;
los de Rique, alfe[G7]ñique;
los de Trique, trique[C]trán.

[Final]
¡Triqui, triqui, triqui, [G7]tran!
¡Triqui, triqui, triqui, [C]tran!`
  },
  {
    slug: 'arrorro-mi-nino', titulo: 'Arrorró, mi niño', fuente: 'Canción de cuna tradicional (América Latina)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/os4AdOvtHRA',
    tono: 'G', capo: 0, compas: 3, bpm: 72, patron: 'D_D_D_', ritmo: 'Arrullo en tres: un golpe suave por tiempo',
    consejos: ['G y D7, muy despacio y muy suave: es para dormir a un niño.', 'Puedes tocar con el pulgar solo, una cuerda grave por tiempo.', 'Las estrofas se pueden repetir o inventar: «este niño lindo que nació…».'],
    cifrado: `[Estrofa 1]
A[G]rrorró, mi niño, arrorró, mi [D7]sol,
arrorró, pedazo de mi cora[G]zón.

[Estrofa 2]
Este [G]niño lindo se quiere dor[D7]mir
y el pícaro sueño no quiere ve[G]nir.

[Estrofa 3]
Este [G]niño lindo que nació de [D7]día
quiere que lo lleven a la dulce[G]ría.

[Estrofa 4]
Este [G]niño lindo que nació de [D7]noche
quiere que lo lleven a pasear en [G]coche.

[Final]
A[G]rrorró, mi niño, arrorró, mi [D7]sol,
arrorró, pedazo de mi cora[G]zón.`
  },
  {
    slug: 'los-pollitos-dicen', titulo: 'Los pollitos dicen', fuente: 'Ismael Parraguez (Chile, hacia 1907)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/pm6bgSpc94I',
    tono: 'G', capo: 0, compas: 4, bpm: 84, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, tranquilos',
    consejos: ['G y D, dos acordes del nivel 1. D llega en el tercer «pío» y en «trigo».', 'Durante años se creyó anónima; es del músico chileno Ismael Parraguez.', 'En «acurrucaditos» baja el volumen: los pollitos se están durmiendo.'],
    cifrado: `[Estrofa 1]
Los po[G]llitos dicen pío, pío, [D]pío,
cuando tienen hambre, cuando tienen [G]frío.

[Estrofa 2]
La ga[G]llina busca el maíz y el [D]trigo,
les da la comida y les presta a[G]brigo.

[Estrofa 3]
Bajo [G]sus dos alas, acurruca[D]ditos,
duermen los pollitos hasta el otro [G]día.`
  },
  {
    slug: 'senora-santana', titulo: 'Señora Santana', fuente: 'Canción de cuna tradicional (España y México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/gpz8sWnwuc4',
    tono: 'G', capo: 0, compas: 3, bpm: 84, patron: 'D_D_D_', ritmo: 'Arrullo en tres, suave',
    consejos: ['G y D7. Cada pareja de versos va de G a D7 y vuelve a G al final.', 'Es una nana: rasguea suave, casi sin uñas, y deja que la voz mande.', 'En México se canta con «Señora Santa Ana»: las dos formas son tradicionales.'],
    cifrado: `[Estrofa 1]
Se[G]ñora Santana, ¿por qué llora el [D7]niño?
Por una man[D7]zana que se le ha per[G]dido.

[Estrofa 2]
Yo le daré [G]una, yo le daré [D7]dos:
una para el [D7]niño y otra para [G]vos.

[Estrofa 3]
Yo no quiero [G]una, yo no quiero [D7]dos;
yo quiero la [D7]mía, la que se per[G]dió.

[Estrofa 4]
Manzanita de [G]oro, si yo te encon[D7]trara,
se la diera al [D7]niño para que ca[G]llara.

[Estrofa 5]
Señora San[G]tana, señor San Joa[D7]quín,
arrullen al [D7]niño, que se va a dor[G]mir.`
  },
  {
    slug: 'naranja-dulce', titulo: 'Naranja dulce', fuente: 'Ronda tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/HTfgrjlgzao',
    tono: 'C', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, caminando en círculo',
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
    tono: 'G', capo: 0, compas: 3, bpm: 108, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Corrido en tres, con aire de vals ranchero',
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
    tono: 'C', capo: 0, compas: 4, bpm: 112, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Un golpe por salto de la cuerda',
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
    tono: 'C', capo: 0, compas: 4, bpm: 108, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Juguetona, en dos',
    consejos: ['C y G7. Los ecos «ton, ton» y «tín, tín» se cantan cortos, como rebotes.', 'La segunda estrofa cuenta lo mismo al revés: cántala igual de rápido.', 'Prueba a apagar las cuerdas con la mano en cada «ton, ton»: suena a pasitos de ratón.'],
    cifrado: `[Estrofa 1]
De[C]bajo de un botón, ton, ton,
que encontró Mar[G7]tín, tín, tín,
había un ra[G7]tón, ton, ton,
¡ay, qué chiqui[C]tín, tín, tín!

[Estrofa 2]
¡Ay, qué chiqui[C]tín, tín, tín,
era aquel ra[G7]tón, ton, ton,
que encontró Mar[G7]tín, tín, tín,
debajo de un bo[C]tón, ton, ton!`
  },
  {
    slug: 'tengo-tengo-tengo', titulo: 'Tengo, tengo, tengo', fuente: 'Canción infantil tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/5ifOTlKYNK8',
    tono: 'C', capo: 0, compas: 4, bpm: 96, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos',
    consejos: ['C y G7. G7 llega en «nada» y en «lana»; C vuelve al final de cada pareja de versos.', 'Es una canción de contar: puedes marcar con los dedos una, otra y otra oveja.', 'Toca suave: es una canción de pastores, no de fiesta.'],
    cifrado: `[Estrofa]
Tengo, [C]tengo, tengo, tú no tienes [G7]nada;
tengo tres o[G7]vejas en una ca[C]baña.
Una me da [C]leche, otra me da [G7]lana,
y otra me man[G7]tiene toda la se[C]mana.`
  },
  {
    slug: 'al-corro-de-la-patata', titulo: 'Al corro de la patata', fuente: 'Ronda tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/eIrgwQapB2E',
    tono: 'C', capo: 0, compas: 4, bpm: 104, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, girando',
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
    tono: 'G', capo: 0, compas: 3, bpm: 92, patron: 'D_D_D_', ritmo: 'Arrullo en tres',
    consejos: ['G y D7. Cada verso termina en D7 o en G: escucha la rima «loba / escoba».', 'Se canta moviendo la mano abierta, con los cinco dedos como lobitos.', 'Hay muchas versiones de la segunda estrofa: esta es una de las más cantadas.'],
    cifrado: `[Estrofa 1]
Cinco lo[G]bitos tiene la [D7]loba,
blancos y [D7]negros detrás de una es[G]coba.

[Estrofa 2]
Cinco te[G]nía, cinco cri[D7]aba,
y a todos [D7]ellos tetita les [G]daba.`
  },
  {
    slug: 'mi-barba-tiene-tres-pelos', titulo: 'Mi barba tiene tres pelos', fuente: 'Canción tradicional (España y América), con la melodía de «El carnaval de Venecia»', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/GF1UD__zx7k',
    tono: 'C', capo: 0, compas: 3, bpm: 104, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Vals juguetón, en tres',
    consejos: ['C y G7. G7 cae en «pelos» del segundo verso y vuelve a C en «sería».', 'Es un juego: cada vez que la repites, cambia una palabra por un gesto (barba, tres, pelos) hasta cantarla casi sin palabras.', 'Mantén el pulso aunque calles palabras: la guitarra lleva la cuenta.'],
    cifrado: `[Estrofa]
Mi [C]barba tiene tres pelos,
tres [G7]pelos tiene mi barba;
si no tu[G7]viera tres pelos,
pues no se[C]ría mi barba.`
  },
  {
    slug: 'a-la-rueda-rueda', titulo: 'A la rueda, rueda', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/5wHBRh1OB-U',
    tono: 'C', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'Ronda en dos',
    consejos: ['C y G7. G7 cae en «canela», «besito» y «acuéstate».', 'Es la ronda más sencilla: sirve para los primeros cambios C → G7 sin prisa.', 'En «acuéstate a dormir» los niños se tiran al suelo: termina con un golpe y silencio.'],
    cifrado: `[Ronda]
A la [C]rueda, rueda,
de pan y ca[G7]nela,
dame un be[G7]sito
y vete a la es[C]cuela.
Si no quieres [C]ir,
a[G7]cuéstate a dor[C]mir.`
  },
  {
    slug: 'sol-solecito', titulo: 'Sol, solecito', fuente: 'Retahíla tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/9PPUXeosDC4',
    tono: 'C', capo: 0, compas: 4, bpm: 96, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes, como palmas',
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
    tono: 'C', capo: 0, compas: 4, bpm: 112, patron: 'D_DUD_DU', ritmo: 'Rápida, como una persecución',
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
    tono: 'G', capo: 0, compas: 6, bpm: 60, patron: 'D__DUU', ritmo: 'En seis, meciéndose',
    consejos: ['G y D7. D7 entra en «tejado» y se queda en el «marramiau»; G vuelve al repetir el verso.', 'Es un romance: cuenta una historia completa, de la carta al entierro y la resurrección del gato.', 'En «marramiau, miau, miau» imita al gato con la voz y toca más suave.'],
    cifrado: `[Estrofa 1]
Estaba el señor don [G]Gato
sentadito en su te[D7]jado,
marramiau, miau, [D7]miau,
sentadito en su te[G]jado.

[Estrofa 2]
Ha recibido una [G]carta
por si quiere ser ca[D7]sado,
marramiau, miau, [D7]miau,
por si quiere ser ca[G]sado.

[Estrofa 3]
con una gatita [G]blanca,
sobrina de un gato [D7]pardo,
marramiau, miau, [D7]miau,
sobrina de un gato [G]pardo.

[Estrofa 4]
El gato, por ir a [G]verla,
se ha caído del te[D7]jado,
marramiau, miau, [D7]miau,
se ha caído del te[G]jado.

[Estrofa 5]
se ha roto siete cos[G]tillas,
el espinazo y el [D7]rabo,
marramiau, miau, [D7]miau,
el espinazo y el [G]rabo.

[Estrofa 6]
Ya lo llevan a ente[G]rrar
por la calle del pes[D7]cado,
marramiau, miau, [D7]miau,
por la calle del pes[G]cado.

[Estrofa 7]
al olor de las sar[G]dinas
el gato ha resuci[D7]tado,
marramiau, miau, [D7]miau,
el gato ha resuci[G]tado.

[Estrofa 8]
Por eso dice la [G]gente:
«siete vidas tiene un [D7]gato»;
marramiau, miau, [D7]miau,
«siete vidas tiene un [G]gato».`
  },
  {
    slug: 'a-la-rurru-nino', titulo: 'A la rurru, niño', fuente: 'Canción de cuna tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/xyS-IQweElo',
    tono: 'G', capo: 0, compas: 3, bpm: 76, patron: 'D_D_D_', ritmo: 'Arrullo en tres, muy suave',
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
    tono: 'Am', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'Estrofa en menor y coro en mayor, como campanas que repican',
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
    tono: 'G', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Alegre, de pandereta',
    consejos: ['Tres acordes: G, C y D7. Las preguntas suben a D7 y las respuestas vuelven a G.', 'En «La Nochebuena se viene» acelera un poco el rasgueo y deja que el «tururú» lo canten todos.', 'Si el cambio a C se te atrasa, deja el dedo 3 listo en la quinta cuerda desde el G.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
Dime, [G]niño, ¿de quién eres,
todo vestidito de [D7]blanco?
—Soy de la [C]Virgen Ma[G]ría
y del Espíritu [D7]San[G]to.

[Coro]
Re[G]suenen con alegría
los cánticos de mi [D7]tierra,
y [C]viva el Niño de [G]Dios
que nació en la Noche[D7]bue[G]na.

[Estribillo]
La Noche[G]buena se viene, tururú,
la Nochebuena se [D7]va,
y no[C]sotros nos iremos, tu[G]rurú,
y no volvere[D7]mos [G]más.

[Estrofa 2]
Dime, [G]niño, ¿de quién eres
y si te llamas Je[D7]sús?
—Soy a[C]mor en el pe[G]sebre
y sufrimiento en la [D7]cruz.[G]

[Coro]
Re[G]suenen con alegría
los cánticos de mi [D7]tierra,
y [C]viva el Niño de [G]Dios
que nació en la Noche[D7]bue[G]na.

[Estribillo final]
La Noche[G]buena se viene, tururú,
la Nochebuena se [D7]va,
y no[C]sotros nos iremos, tu[G]rurú,
y no volvere[D7]mos [G]más.`
  },
  {
    slug: 'vamos-pastores-vamos', titulo: 'Vamos, pastores, vamos', fuente: 'Villancico tradicional (Colombia y España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/W0ycKxemcIk',
    tono: 'G', capo: 0, compas: 3, bpm: 112, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, de camino a Belén',
    consejos: ['Es el villancico de la novena: el coro se canta entre todos después de cada estrofa.', 'El cambio G → D7 cae en «Belén» y vuelve a G en «Edén»; la última vuelta pasa por C antes de cerrar.', 'Cuenta «uno-dos-tres» con el pie: el golpe fuerte va en «Va» de «Vamos».'],
    cifrado: `[Intro]
| G | D7 | G |

[Coro]
[G]Vamos, pastores, vamos,
vamos a Be[D7]lén,
a ver en aquel niño
la gloria del E[G]dén,
a ver en aquel [C]niño
la [D7]gloria del E[G]dén.

[Estrofa 1]
Ese pre[G]cioso niño
yo me muero por [D7]él;
sus ojitos me encantan,
su boquita tam[G]bién,
sus ojitos me en[C]cantan,
su [D7]boquita tam[G]bién.

[Coro]
[G]Vamos, pastores, vamos,
vamos a Be[D7]lén,
a ver en aquel niño
la gloria del E[G]dén,
a ver en aquel [C]niño
la [D7]gloria del E[G]dén.

[Estrofa 2]
El padre lo a[G]caricia,
la madre mira en [D7]él,
y los dos extasiados
contemplan aquel [G]ser,
y los dos exta[C]siados
con[D7]templan aquel [G]ser.

[Coro final]
[G]Vamos, pastores, vamos,
vamos a Be[D7]lén,
a ver en aquel niño
la gloria del E[G]dén,
a ver en aquel [C]niño
la [D7]gloria del E[G]dén.`
  },
  {
    slug: 'la-paloma', titulo: 'La paloma', fuente: 'Sebastián Iradier (hacia 1863)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/RqD5eeEuIxY',
    tono: 'G', capo: 0, compas: 4, bpm: 72, patron: 'D__DD_D_', ritmo: 'Habanera: largo, corto-corto, lento y cadencioso',
    consejos: ['Es una habanera: el golpe largo del principio y los dos cortos le dan el vaivén. Toca despacio.', 'Las preguntas se quedan en D7 y las respuestas vuelven a G; en «¡Ay, chinita!» aparece C.', 'Respira después de «¡válgame Dios!» y de «que sí, señor»: son las pausas de la canción.'],
    cifrado: `[Intro]
| G | D7 | D7 | G |

[Estrofa 1]
Cuando salí de la [G]Habana, ¡válgame [D7]Dios!,
nadie me ha visto sa[D7]lir si no fui [G]yo,
y una linda guachi[G]nanga, allá voy [D7]yo,
que se vino tras de [D7]mí, que sí, se[G]ñor.

[Coro]
Si a tu ven[G]tana llega una pa[D7]loma,
trátala con ca[D7]riño, que es mi per[G]sona;
cuéntale tus a[G]mores, bien de mi [D7]vida,
corónala de [D7]flores, que es cosa [G]mía.
¡Ay, chi[G]nita, que [C]sí! ¡Ay, que [G]dame tu a[D7]mor!
¡Ay, que vente con[C]migo, chi[G]nita,
a [D7]donde vivo [G]yo!

[Estrofa 2]
El día que nos ca[G]semos, ¡válgame [D7]Dios!,
en la semana que hay que [D7]ver, me hace re[G]ír;
desde la iglesia jun[G]titos, que sí, se[D7]ñor,
nos iremos a dor[D7]mir, allá voy [G]yo.

[Coro final]
Si a tu ven[G]tana llega una pa[D7]loma,
trátala con ca[D7]riño, que es mi per[G]sona;
cuéntale tus a[G]mores, bien de mi [D7]vida,
corónala de [D7]flores, que es cosa [G]mía.
¡Ay, chi[G]nita, que [C]sí! ¡Ay, que [G]dame tu a[D7]mor!
¡Ay, que vente con[C]migo, chi[G]nita,
a [D7]donde vivo [G]yo!`
  },
  {
    slug: 'romance-del-conde-olinos', titulo: 'Romance del conde Olinos', fuente: 'Romance tradicional (España, s. XV–XVI)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/EaEc-_XkYQ0',
    tono: 'Am', capo: 0, compas: 3, bpm: 84, compasesPorLinea: 2, patron: 'D_D_DU', ritmo: 'En tres, como quien cuenta una historia',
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
    tono: 'Am', capo: 0, compas: 3, bpm: 120, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, ligera, con aire andaluz',
    consejos: ['La bajada Am → G → C → E7 es la cadencia andaluza: suena a flamenco aunque sean acordes abiertos.', '«Mamita mía» siempre cae en E7: deja que suene antes de volver a Am.', 'Toca rápido pero sin correr: cuenta «uno-dos-tres» y acentúa el uno.'],
    cifrado: `[Intro]
| Am | G | C | E7 |

[Estrofa 1]
De los [Am]cuatro muleros
que van al [E7]agua,
el de la [G]mula [C]torda,
ma[E7]mita mía,
me roba el [Am]alma.

[Estrofa 2]
De los [Am]cuatro muleros
que van al [E7]río,
el de la [G]mula [C]torda,
ma[E7]mita mía,
es mi ma[Am]río.

[Estrofa 3]
¿A qué [Am]buscas la lumbre
la calle ar[E7]riba,
si de tu [G]cara [C]sale,
ma[E7]mita mía,
la brasa [Am]viva?
| G | C | E7 | Am |`
  },
  {
    slug: 'ay-del-chiquirritin', titulo: 'Ay, del chiquirritín', fuente: 'Villancico tradicional (Navarra, España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/DyUo4gh-VwQ',
    tono: 'G', capo: 0, compas: 3, bpm: 116, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, saltarín, con pandereta',
    consejos: ['G y D7 hacen casi todo el villancico; C aparece solo en «queridín».', 'El estribillo es un trabalenguas: dilo primero despacio, sin guitarra, y luego súmale el rasgueo.', 'En las estrofas baja el volumen y vuelve a subirlo en cada «¡Ay!» del estribillo.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estribillo]
¡Ay, del chiqui[G]rritín, chiquirri[D7]quitín,
metidito entre [G]pajas!
¡Ay, del chiqui[G]rritín, chiquirri[D7]quitín,
que[C]ridín, que[D7]ridito del [G]alma!

[Estrofa 1]
Entre un [G]buey y una mula
Dios ha na[D7]cido,
y en un pobre pe[D7]sebre
lo han reco[G]gido.

[Estribillo]
¡Ay, del chiqui[G]rritín, chiquirri[D7]quitín,
metidito entre [G]pajas!
¡Ay, del chiqui[G]rritín, chiquirri[D7]quitín,
que[C]ridín, que[D7]ridito del [G]alma!

[Estrofa 2]
Por de[G]bajo del arco
del porta[D7]lito
se descubre a Ma[D7]ría,
José y el [G]Niño.

[Estribillo final]
¡Ay, del chiqui[G]rritín, chiquirri[D7]quitín,
metidito entre [G]pajas!
¡Ay, del chiqui[G]rritín, chiquirri[D7]quitín,
que[C]ridín, que[D7]ridito del [G]alma!`
  },
  {
    slug: 'matarile', titulo: 'Matarile', fuente: 'Juego de corro tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/Quy3RbKdmVg',
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Diálogo entre dos filas, de ida y vuelta',
    consejos: ['Solo C y G7: cada pregunta va a G7 en «rile rile» y la respuesta vuelve a C en «rile ron».', 'Se juega en dos filas que se acercan y se alejan: una canta la pregunta y la otra responde.', 'Cambia el nombre y el oficio en cada vuelta; el «¡chimpón!» del final va con un golpe seco.'],
    cifrado: `[Intro]
| C | G7 | C |

[Primera fila]
Ambo [C]ató, matarile, rile, [G7]rile,
ambo ató, matarile, rile, [C]ron.

[Segunda fila]
¿Qué quiere [C]usted? Matarile, rile, [G7]rile,
¿qué quiere usted? Matarile, rile, [C]ron.

[Primera fila]
Yo quiero un [C]paje, matarile, rile, [G7]rile,
yo quiero un paje, matarile, rile, [C]ron.

[Segunda fila]
Escoja [C]usted, matarile, rile, [G7]rile,
escoja usted, matarile, rile, [C]ron.

[Primera fila]
Escojo a [C]Ana, matarile, rile, [G7]rile,
escojo a Ana, matarile, rile, [C]ron.

[Segunda fila]
¿Qué oficio le [C]pondremos? Matarile, rile, [G7]rile,
¿qué oficio le pondremos? Matarile, rile, [C]ron.

[Primera fila]
La pondremos [C]costurera, matarile, rile, [G7]rile,
la pondremos costurera, matarile, rile, [C]ron.

[Segunda fila]
Ese oficio sí le [C]gusta, matarile, rile, [G7]rile,
ese oficio sí le gusta, matarile, rile, [C]ron.

[Todos]
Celebremos todos [C]juntos, matarile, rile, [G7]rile,
celebremos todos juntos, matarile, rile, [C]ron. ¡Chim[G7]pón! [C]`
  },
  {
    slug: 'dona-ana', titulo: 'Doña Ana', fuente: 'Juego de ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/meQYXRVFC44',
    tono: 'G', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda que gira y se detiene para preguntar',
    consejos: ['G y D7. La ronda gira mientras se canta y se detiene en cada pregunta.', 'Las respuestas de doña Ana se dicen, sin guitarra; vuelve a rasguear cuando la ronda gira otra vez.', 'Al final, cuando doña Ana sale a perseguir, termina con un golpe fuerte en G.'],
    cifrado: `[Intro]
| G | D7 | G |

[Ronda]
Vamos a la [G]huerta
del toro toron[D7]jil
a ver a doña [D7]Ana
comiendo pere[G]jil.

[Coro]
Doña Ana no está [G]aquí,
ella está en su ver[D7]gel,
abriendo la [D7]rosa
y cerrando el cla[G]vel.

[Pregunta 1]
—¿Cómo está doña [G]Ana?
—Doña Ana se está pei[D7]nando.

[Ronda]
Vamos a la [G]huerta
del toro toron[D7]jil
a ver a doña [D7]Ana
comiendo pere[G]jil.

[Pregunta 2]
—¿Cómo está doña [G]Ana?
—Doña Ana está en[D7]ferma.

[Ronda]
Vamos a la [G]huerta
del toro toron[D7]jil
a ver a doña [D7]Ana
comiendo pere[G]jil.

[Pregunta 3]
—¿Cómo está doña [G]Ana?
—Doña Ana se mu[D7]rió.

[Final]
¡Doña Ana se le[G]vanta
y sale a perse[D7]guir!
¡Corran, que doña [D7]Ana
los va a alcan[G]zar!`
  },
  {
    slug: 'quisiera-ser-tan-alta', titulo: 'Quisiera ser tan alta', fuente: 'Canción popular tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/DEvRILNG8g0',
    tono: 'G', capo: 0, compas: 3, bpm: 108, patron: 'D_DUDU', ritmo: 'En tres, como un vals de patio',
    consejos: ['Cada estrofa se canta en dos mitades iguales: la primera termina en D7 y la segunda vuelve a G.', 'Los «¡ay, ay!» y las repeticiones («como la luna, como la luna») son el eco: cántalos más suave.', 'Si el cambio a D7 llega tarde, prepara el dedo 1 en la segunda cuerda mientras cantas «¡ay, ay!».'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
Qui[G]siera ser tan alta como la [D7]luna,
¡ay, ay!, como la luna, como la [G]luna,
para ver los soldados de Cata[D7]luña,
¡ay, ay!, de Cataluña, de Cata[G]luña.

[Estrofa 2]
De [G]Cataluña vengo de servir al [D7]rey,
¡ay, ay!, de servir al rey, de servir al [G]rey,
y traigo la licencia de mi coro[D7]nel,
¡ay, ay!, de mi coronel, de mi coro[G]nel.

[Estrofa 3]
Al pa[G]sar por el puente de Santa [D7]Clara,
¡ay, ay!, de Santa Clara, de Santa [G]Clara,
se me cayó el anillo dentro del [D7]agua,
¡ay, ay!, dentro del agua, dentro del [G]agua.

[Estrofa 4]
Por sa[G]car el anillo saqué un te[D7]soro,
¡ay, ay!, saqué un tesoro, saqué un te[G]soro:
una Virgen de plata y un Cristo de [D7]oro,
¡ay, ay!, y un Cristo de oro, y un Cristo de [G]oro.`
  },
  {
    slug: 'ahora-que-vamos-despacio', titulo: 'Ahora que vamos despacio', fuente: 'Canción popular tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/V3m4OQjEZ_Q',
    tono: 'G', capo: 0, compas: 4, bpm: 112, patron: 'D_DUD_DU', ritmo: 'De marcha, para cantar caminando',
    consejos: ['G y D7. El «tralará» siempre cae en D7 y la repetición del verso vuelve a G.', 'Es la canción de las mentiras: cada estrofa dice algo al revés; exagera la voz en lo absurdo.', 'Marca el paso con el rasgueo: abajo en cada pisada.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
Ahora que vamos des[G]pacio,
vamos a contar men[D7]tiras, tralará,
vamos a contar men[G]tiras, tralará,
vamos a contar men[D7]ti[G]ras.

[Estrofa 2]
Por el mar corren las [G]liebres,
por el monte las sar[D7]dinas, tralará,
por el monte las sar[G]dinas, tralará,
por el monte las sar[D7]di[G]nas.

[Estrofa 3]
Salí de mi campa[G]mento
con hambre de seis se[D7]manas, tralará,
con hambre de seis se[G]manas, tralará,
con hambre de seis se[D7]ma[G]nas.

[Estrofa 4]
Me encontré con un al[G]mendro
cargadito de man[D7]zanas, tralará,
cargadito de man[G]zanas, tralará,
cargadito de man[D7]za[G]nas.

[Estrofa 5]
Empecé a tirarle [G]piedras
y caían ave[D7]llanas, tralará,
y caían ave[G]llanas, tralará,
y caían ave[D7]lla[G]nas.

[Estrofa 6]
Con el ruido de las [G]nueces
salió el amo del pe[D7]ral, tralará,
salió el amo del pe[G]ral, tralará,
salió el amo del pe[D7]ral.[G]

[Estrofa 7]
«Chiquillo, no tires [G]piedras,
que no es mío el melo[D7]nar», tralará,
que no es mío el melo[G]nar, tralará,
que no es mío el melo[D7]nar.[G]`
  },
  {
    slug: 'madre-en-la-puerta-hay-un-nino', titulo: 'Madre, en la puerta hay un niño', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/ZAsqkg8Svl4',
    tono: 'Am', capo: 0, compas: 3, bpm: 92, compasesPorLinea: 2, patron: 'D_D_DU', ritmo: 'En tres, sereno, como quien cuenta',
    consejos: ['Toda la canción vive en La menor: Am, Dm y E7. La estrofa pregunta con E7 y la respuesta vuelve a Am.', 'En «Pues dile que entre» el rasgueo se suaviza: es la parte más tierna.', 'Cuenta la historia: la madre, la patrona y el niño hablan; cambia el tono de voz para cada uno.'],
    cifrado: `[Intro]
| Am | Dm | E7 | Am |

[Estrofa 1]
Madre, en la [Am]puerta hay un niño
más hermoso que el sol [E7]bello,
diciendo que tiene [E7]frío
porque viene medio en [Am]cueros.

[Respuesta 1]
Pues [Dm]dile que entre
y se calen[Am]tará,
porque en esta [E7]tierra
ya no hay cari[Am]dad.

[Estrofa 2]
Entró el [Am]niño y se sentó,
y mientras se calen[E7]taba,
le pregunta la pa[E7]trona
de qué tierra y de qué [Am]patria.

[Respuesta 2]
—Mi [Dm]padre es del cielo,
mi madre tam[Am]bién;
yo bajé a la [E7]tierra
para pade[Am]cer.

[Estrofa 3]
Hazle la [Am]cama a este niño
en la alcoba y con pri[E7]mor.
—No me la haga usted, se[E7]ñora,
que mi cama es un rin[Am]cón.

[Respuesta 3]
Mi [Dm]cama es el suelo
desde que na[Am]cí,
y hasta que me [E7]muera
ha de ser a[Am]sí.`
  },
  {
    slug: 'el-floron', titulo: 'El florón', fuente: 'Juego tradicional (Colombia)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/AOjvgGFNqdI',
    tono: 'G', capo: 0, compas: 4, bpm: 100, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Mientras el florón pasa de mano en mano',
    consejos: ['G y D7: el florón (una piedrita o una flor) pasa escondido de mano en mano mientras suena la canción.', 'En «¿Dónde está el florón?» para de rasguear: quien adivine quién lo tiene, gana.', 'Canta despacio la primera vez para que los niños alcancen a pasar el florón sin que se vea.'],
    cifrado: `[Intro]
| G | D7 | G |

[Juego]
El florón está en mis [G]manos,
de mis manos ya pa[D7]só;
las monjitas carme[D7]litas
se fueron a Popa[G]yán
a buscar lo que han per[G]dido
debajo del arra[D7]yán.
¿Dónde está el flo[G]rón?

[Otra vuelta]
El florón está en mis [G]manos,
de mis manos ya pa[D7]só;
las monjitas carme[D7]litas
se fueron a Popa[G]yán
a buscar lo que han per[G]dido
debajo del arra[D7]yán.
¿Dónde está el flo[G]rón?`
  },
  {
    slug: 'la-mar-estaba-serena', titulo: 'La mar estaba serena', fuente: 'Canción de juego tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/2qF2PpxN6ug',
    tono: 'C', capo: 0, compas: 3, bpm: 104, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, mecida como las olas',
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
    tono: 'G', capo: 0, compas: 4, bpm: 112, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Rápida, mientras cada uno imita su oficio',
    consejos: ['G y D7. Cada jugador imita un instrumento u oficio; quien hace de Antón cambia de oficio y el que no lo sigue paga prenda.', 'Repite la canción subiendo un poco la velocidad en cada vuelta.', 'Marca fuerte el golpe de «Antón»: es la señal para cambiar de imitación.'],
    cifrado: `[Intro]
| G | D7 | G |

[Juego]
An[G]tón, Antón,
Antón Piru[D7]lero,
cada cual, cada [D7]cual
atienda su [G]juego,
y el que no lo a[G]tienda
paga[D7]rá una [G]prenda.

[Otra vuelta]
An[G]tón, Antón,
Antón Piru[D7]lero,
cada cual, cada [D7]cual
atienda su [G]juego,
y el que no lo a[G]tienda
paga[D7]rá una [G]prenda.`
  },
  {
    slug: 'el-farolero', titulo: 'El farolero', fuente: 'Canción de juego tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/yoDftv_SbhI',
    tono: 'C', capo: 0, compas: 4, bpm: 104, patron: 'D_DUD_DU', ritmo: 'De paso firme, subiendo la escalera',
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
    tono: 'G', capo: 0, compas: 4, bpm: 88, patron: 'D_DUD_DU', ritmo: 'Diálogo entre los de afuera y los de adentro',
    consejos: ['Se canta en dos grupos: los peregrinos afuera y los caseros adentro, separados por una puerta.', 'Todas las coplas usan G y D7; el «Entren, santos peregrinos» final pasa por C y es la parte más alegre.', 'Afuera canta suave y cansado; adentro, más duro hasta que reconocen a José y María.'],
    cifrado: `[Intro]
| G | D7 | G |

[Afuera]
En el nombre del [G]cielo
os pido po[D7]sada,
pues no puede an[D7]dar
mi esposa a[G]mada.

[Adentro]
Aquí no es me[G]són,
sigan ade[D7]lante,
yo no puedo a[D7]brir,
no sea algún tu[G]nante.

[Afuera]
No seas inhu[G]mano,
tennos cari[D7]dad,
que el Dios de los [D7]cielos
te lo premia[G]rá.

[Adentro]
Ya se pueden [G]ir
y no moles[D7]tar,
porque si me en[D7]fado
os voy a apale[G]ar.

[Afuera]
Venimos ren[G]didos
desde Naza[D7]ret;
yo soy carpin[D7]tero
de nombre Jo[G]sé.

[Adentro]
No me importa el [G]nombre,
déjenme dor[D7]mir,
pues que yo les [D7]digo
que no hemos de a[G]brir.

[Afuera]
Posada te [G]pide,
amado ca[D7]sero,
por solo una [D7]noche
la Reina del [G]Cielo.

[Adentro]
Pues si es una [G]reina
quien lo soli[D7]cita,
¿cómo es que de [D7]noche
anda tan so[G]lita?

[Afuera]
Mi esposa es Ma[G]ría,
es Reina del [D7]Cielo,
y madre va a [D7]ser
del Divino [G]Verbo.

[Adentro]
¿Eres tú, Jo[G]sé?
¿Tu esposa es Ma[D7]ría?
Entren, pere[D7]grinos,
no los cono[G]cía.

[Afuera]
Dios pague, se[G]ñores,
vuestra cari[D7]dad,
y que os colme el [D7]cielo
de felici[G]dad.

[Todos]
¡Dichosa la [G]casa
que abriga este [D7]día
a la Virgen [D7]pura,
la hermosa Ma[G]ría!

[Entren, santos peregrinos]
Entren, santos pere[G]grinos, peregrinos,
reciban este rin[D7]cón,
que aunque es pobre la mo[D7]rada, la morada,
os la doy de cora[G]zón.
| C | G | D7 | G |`
  },
  {
    slug: 'la-pinata', titulo: 'La piñata', fuente: 'Canto tradicional de las posadas (México)', idioma: 'es', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/NUbFFdAQ6dc',
    tono: 'G', capo: 0, compas: 4, bpm: 120, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Rápida, al ritmo de los palazos',
    consejos: ['G y D7, cambio en cada verso: aguanta el ritmo aunque todos griten.', 'La cuenta («ya le diste uno, ya le diste dos…») va más despacio para que quien pega sepa cuánto le queda.', 'Las dos coplas del final se cantan cuando la piñata se rompe: sube el volumen.'],
    cifrado: `[Intro]
| G | D7 | G |

[Dale, dale]
Dale, dale, [G]dale,
no pierdas el [D7]tino,
porque si lo [D7]pierdes
pierdes el ca[G]mino.

[La cuenta]
Ya le diste [G]uno,
ya le diste [D7]dos,
ya le diste [D7]tres
y tu tiempo se aca[G]bó.

[Dale, dale]
Dale, dale, [G]dale,
no pierdas el [D7]tino,
porque si lo [D7]pierdes
pierdes el ca[G]mino.

[Copla 1]
No quiero [G]oro,
ni quiero [D7]plata,
yo lo que [D7]quiero
es romper la pi[G]ñata.

[Copla 2]
Echen con[G]fites
y cane[D7]lones
pa' los mu[D7]chachos
que son muy tra[G]gones.`
  },
  {
    slug: 'al-alimon', titulo: 'Al alimón', fuente: 'Juego de puente tradicional (España)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/waEXbF7k5OA',
    tono: 'C', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Diálogo entre los dos que hacen el puente y la fila',
    consejos: ['C y G7: cada verso empieza en C y el segundo verso de cada pareja va a G7.', 'Dos niños hacen el puente con los brazos y la fila responde; turna las voces.', 'En «que pase el caballero», la fila pasa bajo el puente: sigue rasgueando y cierra en C cuando atrapen a alguien.'],
    cifrado: `[Intro]
| C | G7 | C |

[El puente]
Al ali[C]món, al alimón,
que se ha roto la [G7]fuente.

[La fila]
Al ali[C]món, al alimón,
mandadla a compo[G7]ner.

[El puente]
Al ali[C]món, al alimón,
no tenemos di[G7]nero.

[La fila]
Al ali[C]món, al alimón,
nosotros lo te[G7]nemos.

[El puente]
Al ali[C]món, al alimón,
¿de qué es el di[G7]nero?

[La fila]
Al ali[C]món, al alimón,
de cáscaras de [G7]huevo.

[El puente]
Al ali[C]món, al alimón,
que pase el caba[G7]llero.
| G7 | C |`
  },
  {
    slug: 'pase-misi', titulo: 'Pase misí, pase misá', fuente: 'Juego de puente tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/TjR7lGBA5gE',
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'De paso, mientras la fila cruza el puente',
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
    tono: 'C', capo: 0, compas: 3, bpm: 112, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, con paso de burrito',
    consejos: ['C y G7. Cada estrofa es igual: la queja va a G7 y el remedio del médico vuelve a C.', 'Señala la parte del cuerpo que le duele al burro en cada estrofa; los niños la tocan.', 'La última estrofa es la de la cura: cántala más alegre y termina con un golpe largo en C.'],
    cifrado: `[Intro]
| C | G7 | C |

[Estrofa 1]
A mi [C]burro, a mi burro
le duele la ca[G7]beza,
y el médico le ha [G7]puesto
una corbata [C]negra.

[Estrofa 2]
A mi [C]burro, a mi burro
le duele la gar[G7]ganta,
y el médico le ha [G7]puesto
una bufanda [C]blanca.

[Estrofa 3]
A mi [C]burro, a mi burro
le duelen las o[G7]rejas,
y el médico le ha [G7]puesto
una gorrita [C]negra.

[Estrofa 4]
A mi [C]burro, a mi burro
le duelen las pe[G7]zuñas,
y el médico le ha [G7]puesto
emplasto de le[C]chugas.

[Estrofa 5]
A mi [C]burro, a mi burro
le duele el cora[G7]zón,
y el médico le ha [G7]dado
gotitas de li[C]món.

[Estrofa 6]
A mi [C]burro, a mi burro
ya no le duele [G7]nada,
y el médico le ha [G7]dado
jarabe de man[C]zana.`
  },
  {
    slug: 'tres-morillas', titulo: 'Tres morillas me enamoran', fuente: 'Cancionero Musical de Palacio (hacia 1500), anónimo', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/ovR1tf1aBS4',
    tono: 'Am', capo: 0, compas: 3, bpm: 96, compasesPorLinea: 2, patron: 'D_D_DU', ritmo: 'En tres, de danza antigua',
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
    video: 'https://youtu.be/gGwWZfGCgi8',
    tono: 'C', capo: 0, compas: 4, bpm: 112, patron: 'D_DUD_DU', ritmo: 'De baile, moviendo cada parte del cuerpo',
    consejos: ['Solo C y G: el baile va en C y la parte del cuerpo cae en G.', 'En cada vuelta se baila con una parte nueva: dedo, pie, rodilla, codo, cabeza… y al final con todo el cuerpo.', 'Sube un poco la velocidad en cada vuelta y frena en la última.'],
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
Juan Pe[C]queño baila, baila, baila, baila,
Juan Pe[C]queño baila, baila con el [G]codo,
con el codo, codo, codo,
así baila Juan Pe[C]queño.

[Con la cabeza]
Juan Pe[C]queño baila, baila, baila, baila,
Juan Pe[C]queño baila, baila con la ca[G]beza,
con la cabeza, beza, beza,
así baila Juan Pe[C]queño.

[Con todo el cuerpo]
Juan Pe[C]queño baila, baila, baila, baila,
Juan Pe[C]queño baila, baila con el [G]cuerpo,
con el cuerpo, cuerpo, cuerpo,
así baila Juan Pe[C]queño.`
  },
  {
    slug: 'el-puente-esta-quebrado', titulo: 'El puente está quebrado', fuente: 'Juego de puente tradicional (Colombia)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/AOANrVViSQk',
    tono: 'G', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Mientras la fila pasa bajo el puente',
    consejos: ['G y D7. Dos niños hacen el puente con los brazos y la fila pasa por debajo mientras suena.', 'En «se ha de quedar» el puente baja los brazos y atrapa a alguien: corta el rasgueo en seco en G.', 'Es la versión colombiana del juego de «Al alimón».'],
    cifrado: `[Intro]
| G | D7 | G |

[Juego]
El puente está que[G]brado,
¿con qué lo cura[D7]remos?
Con cáscaras de [D7]huevo,
burritos al po[G]trero.
Que pase el rey,
que ha de pa[D7]sar,
que el hijo del [D7]conde
se ha de que[G]dar.

[Otra vuelta]
El puente está que[G]brado,
¿con qué lo cura[D7]remos?
Con cáscaras de [D7]huevo,
burritos al po[G]trero.
Que pase el rey,
que ha de pa[D7]sar,
que el hijo del [D7]conde
se ha de que[G]dar.`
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
    tono: 'Am', capo: 0, compas: 4, bpm: 96, patron: 'D_D_D_DU', ritmo: 'Romance de pastores, contado con calma',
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
    tono: 'G', capo: 0, compas: 3, bpm: 72, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Nana en tres, muy lenta',
    consejos: ['G, C y D7, despacio: un golpe suave por tiempo.', 'Son tres coplas de cuna que se cantan juntas; puedes repetir la primera al final hasta que el niño se duerma.', 'Baja el volumen en cada copla y termina tocando solo el bajo de G.'],
    cifrado: `[Copla 1]
Este [G]niño tiene sueño,
muy pronto se va a dor[D7]mir;
tiene un ojito ce[C]rrado
y el otro no lo puede a[G]brir.

[Copla 2]
Este [G]niño chiquito
no tiene [D7]cuna;
su padre es carpin[C]tero
y le hará [G]una.

[Copla 3]
Duérmete, [G]niño chiquito,
duérmete y no llores [D7]más,
que se irán los ange[C]litos
para no verte llo[G]rar.

[Copla 1]
Este [G]niño tiene sueño,
muy pronto se va a dor[D7]mir;
tiene un ojito ce[C]rrado
y el otro no lo puede a[G]brir.`
  },
  {
    slug: 'san-sereni', titulo: 'San Serení', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/12JIOIY5yWM',
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Ronda que se detiene para imitar cada oficio',
    consejos: ['Solo C y G: la ronda gira en C y el oficio se imita en G.', 'En «así, así, así» los niños imitan el oficio: martillar, lavar, serruchar, planchar, amasar.', 'Puedes inventar oficios nuevos al final, con la misma música.'],
    cifrado: `[Zapateros]
San Sere[C]ní de la buena, buena vida,
hacen así, así los zapa[G]teros,
así, así, así,
así me gusta a [C]mí.

[Lavanderas]
San Sere[C]ní de la buena, buena vida,
hacen así, así las lavan[G]deras,
así, así, así,
así me gusta a [C]mí.

[Carpinteros]
San Sere[C]ní de la buena, buena vida,
hacen así, así los carpin[G]teros,
así, así, así,
así me gusta a [C]mí.

[Planchadoras]
San Sere[C]ní de la buena, buena vida,
hacen así, así las plancha[G]doras,
así, así, así,
así me gusta a [C]mí.

[Panaderos]
San Sere[C]ní de la buena, buena vida,
hacen así, así los pana[G]deros,
así, así, así,
así me gusta a [C]mí.`
  },
  {
    slug: 'el-chocolate', titulo: 'El chocolate', fuente: 'Juego de palmas tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/bjIo0oaCgMg',
    tono: 'G', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Golpes parejos, como palmas',
    consejos: ['G y D: un cambio por verso, con golpes iguales hacia abajo.', 'Cada «uno, dos, tres» va con tres palmas y la sílaba se grita; acelera en cada vuelta.', 'Es un juego de palmas en pareja: toca más despacio la primera vez para que sigan las manos.'],
    cifrado: `[Palmas]
Uno, dos, tres, [G]cho;
uno, dos, tres, [D]co;
uno, dos, tres, [G]la;
uno, dos, tres, [D]te.

[Bate, bate]
Choco[G]late, chocolate,
bate, bate, choco[D]late.
Bate, [G]bate, chocolate,
tu nariz de caca[D]hua[G]te.`
  },
  {
    slug: 'la-rueda-de-san-miguel', titulo: 'A la rueda de San Miguel', fuente: 'Ronda tradicional (México)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/FYs8ubySCQs',
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Ronda que gira mientras cada uno se voltea',
    consejos: ['C y G7. Al decir el nombre, ese niño se voltea de espaldas y la ronda sigue girando.', 'Repite hasta que todos estén volteados; en la última vuelta sube el volumen.', 'El cambio a G7 cae en «miel» y en «burro»: anticípalo un tiempo antes.'],
    cifrado: `[Ronda]
A la [C]rueda, rueda
de San Miguel, San Mi[G7]guel,
todos cargan su [G7]caja de miel;
a lo ma[C]duro, a lo maduro,
que se voltee [G7]Juan de [C]burro.

[Otra vuelta]
A la [C]rueda, rueda
de San Miguel, San Mi[G7]guel,
todos cargan su [G7]caja de miel;
a lo ma[C]duro, a lo maduro,
que se voltee [G7]Ana de [C]burro.`
  },
  {
    slug: 'ya-viene-la-vieja', titulo: 'Ya viene la vieja', fuente: 'Villancico tradicional (México y España)', idioma: 'es', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/sm2WvaaZ5s0',
    tono: 'G', capo: 0, compas: 4, bpm: 108, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'De posada, alegre y saltado',
    consejos: ['G y D7: cada estrofa y el estribillo van de G a D7 y vuelven a G.', 'El estribillo («Pampanitos verdes») es igual después de cada estrofa: que lo canten todos.', 'Rasguea con energía en las estrofas y un poco más suave en el estribillo.'],
    cifrado: `[Intro]
| G | D7 | G |

[Estrofa 1]
Ya viene la [G]vieja
con el agui[D7]naldo;
le parece [D7]mucho,
le viene qui[G]tando.

[Estribillo]
Pampanitos [G]verdes,
hojas de li[D7]món,
la Virgen Ma[D7]ría,
madre del Se[G]ñor.

[Estrofa 2]
Ya vienen los [G]reyes
por los are[D7]nales,
ya le traen al [D7]niño
muy finos pa[G]ñales.

[Estribillo]
Pampanitos [G]verdes,
hojas de li[D7]món,
la Virgen Ma[D7]ría,
madre del Se[G]ñor.

[Estrofa 3]
Ya vienen los [G]reyes
por aquel ca[D7]mino,
ya le traen al [D7]niño
sopitas con [G]vino.

[Estribillo final]
Pampanitos [G]verdes,
hojas de li[D7]món,
la Virgen Ma[D7]ría,
madre del Se[G]ñor.`
  },
  {
    slug: 'el-vito', titulo: 'El vito', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/WExeYKtkf_E',
    tono: 'Am', capo: 0, compas: 3, bpm: 132, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, rápido y zapateado',
    consejos: ['La copla baja por la cadencia andaluza (Am, G y E7) y el estribillo repite E7 → Am.', 'Es muy rápida: aprende primero el estribillo despacio y luego sube el metrónomo de a poco.', 'Marca fuerte el primer tiempo de cada compás, como el taconeo del baile.'],
    cifrado: `[Intro]
| Am | G | E7 | Am |

[Copla 1]
Una [Am]vieja vale un real
y una mu[G]chacha dos cuartos,
pero [Dm]como soy tan pobre
me voy a lo más ba[E7]rato.

[Estribillo]
Con el [Am]vito, vito, vito,
con el vito, vito, [E7]va;
no me mires a la cara,
que me pongo colo[Am]rá.

[Copla 2]
Una [Am]cordobesa fue
a Se[G]villa a ver los toros,
y en la [Dm]mitad del camino
la cauti[E7]varon los moros.

[Estribillo]
Con el [Am]vito, vito, vito,
con el vito, vito, [E7]va;
no me mires a la cara,
que me pongo colo[Am]rá.

[Copla 3]
Las sol[Am]teras son de oro,
las ca[G]sadas son de plata,
las [Dm]viudas son de cobre
y las viejas, de hoja[E7]lata.

[Estribillo final]
Con el [Am]vito, vito, vito,
con el vito, vito, [E7]va;
no me haga usted cosquillas,
que me pongo colo[Am]rá.`
  },
  {
    slug: 'anda-jaleo', titulo: 'Anda jaleo', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/xobUKDoCd1Y',
    tono: 'Am', capo: 0, compas: 3, bpm: 120, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, con aire de bulería suave',
    consejos: ['La copla va de Am a E7 y el estribillo «Anda jaleo» baja por G y C antes de volver a E7 y Am.', 'Toca las palmas en el primer tiempo mientras cantas el estribillo.', 'La segunda copla tiene cinco versos: el último repite la idea del anterior; alarga E7 antes de entrar al estribillo.'],
    cifrado: `[Intro]
| Am | G | C | E7 |

[Copla 1]
Yo me su[Am]bí a un pino verde
por ver si la divi[E7]saba,
y solo di[E7]visé el polvo
del coche que la lle[Am]vaba.

[Estribillo]
Anda, ja[G]leo, jaleo;
ya se a[C]cabó el alboroto
y ahora em[E7]pieza el tiro[Am]teo.

[Copla 2]
No salgas, [Am]paloma, al campo,
mira que soy caza[E7]dor,
y si te [E7]tiro y te mato
para mí será el do[Am]lor,
para [E7]mí será el que[Am]branto.

[Estribillo]
Anda, ja[G]leo, jaleo;
ya se a[C]cabó el alboroto
y ahora em[E7]pieza el tiro[Am]teo.

[Copla 3]
En la [Am]calle de los Muros
mataron a una pa[E7]loma;
yo corta[E7]ré con mis manos
las flores de su co[Am]rona.

[Estribillo final]
Anda, ja[G]leo, jaleo;
ya se a[C]cabó el alboroto
y ahora em[E7]pieza el tiro[Am]teo.`
  },
  {
    slug: 'la-viudita-del-conde-laurel', titulo: 'La viudita del conde Laurel', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/SyL0a6Jx7PI',
    tono: 'G', capo: 0, compas: 3, bpm: 104, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, ronda de vals',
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
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Diálogo entre dos filas',
    consejos: ['C y G7, como en «Matarile»: la pregunta va a G7 y la respuesta vuelve a C.', 'Una fila tiene el castillo y la otra pregunta por las llaves; turna las voces.', 'Golpe seco en el «¡chimpón!» del final de cada verso.'],
    cifrado: `[Intro]
| C | G7 | C |

[Primera fila]
Yo tengo un cas[C]tillo, matarile, rile, [G7]rile,
yo tengo un castillo, matarile, rile, [C]ron, ¡chimpón!

[Segunda fila]
¿Dónde están las [C]llaves? Matarile, rile, [G7]rile,
¿dónde están las llaves? Matarile, rile, [C]ron, ¡chimpón!

[Primera fila]
En el fondo del [C]mar, matarile, rile, [G7]rile,
en el fondo del mar, matarile, rile, [C]ron, ¡chimpón!

[Segunda fila]
¿Quién irá a bus[C]carlas? Matarile, rile, [G7]rile,
¿quién irá a buscarlas? Matarile, rile, [C]ron, ¡chimpón!

[Primera fila]
Irá [C]Juan, matarile, rile, [G7]rile,
irá Juan, matarile, rile, [C]ron, ¡chimpón!

[Todos]
Celebremos todos [C]juntos, matarile, rile, [G7]rile,
celebremos todos juntos, matarile, rile, [C]ron, ¡chimpón!`
  },
  {
    slug: 'los-reyes-de-la-baraja', titulo: 'Los reyes de la baraja', fuente: 'Canción popular tradicional (Andalucía)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/01z52hoyNZ0',
    tono: 'Am', capo: 0, compas: 3, bpm: 126, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, rápida y juguetona',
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
    tono: 'C', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Juego de señalar el cuerpo, cada vez más rápido',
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
    tono: 'G', capo: 0, compas: 3, bpm: 100, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, como se cantan en familia cada noche de la novena',
    consejos: ['Cada gozo va de G a D7 en la primera mitad y vuelve a G al final; el estribillo «Dulce Jesús mío» se canta entre todos después de cada gozo.', 'En la novena se cantan los gozos de corrido: si son muchos, una persona canta el gozo y todos responden el estribillo.', 'No corras: deja que el golpe largo del primer tiempo marque el paso.'],
    cifrado: `[Intro]
| G | D7 | G |

[Gozo 1]
¡Oh, Sa[G]piencia suma
del Dios sobe[D7]rano,
que a infantil al[D7]cance
te rebajas [G]sacro!
¡Oh, Divino [C]Niño,
ven para ense[G]ñarnos
la prudencia [D7]que hace
verdaderos [G]sabios!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 2]
¡Oh, Ado[G]naí potente
que a Moisés ha[D7]blando,
de Israel al [D7]pueblo
diste los man[G]datos!
¡Ah!, ven pronta[C]mente
para resca[G]tarnos,
y que un niño [D7]débil
muestre fuerte el [G]brazo.

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 3]
¡Oh, raíz sa[G]grada
de Jesé, que en lo [D7]alto
presentas al [D7]orbe
tu fragante [G]nardo!
Dulcísimo [C]Niño
que has sido lla[G]mado
lirio de los [D7]valles,
bella flor del [G]campo.

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 4]
¡Llave de Da[G]vid,
que abre al deste[D7]rrado
las cerradas [D7]puertas
de regio pa[G]lacio!
¡Sácanos, oh [C]Niño,
con tu blanca [G]mano,
de la cárcel [D7]triste
que labró el pe[G]cado!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 5]
¡Oh, lumbre de O[G]riente,
sol de eternos [D7]rayos,
que entre las ti[D7]nieblas
tu esplendor vea[G]mos!
Niño tan pre[C]cioso,
dicha del cris[G]tiano,
luzca la son[D7]risa
de tus dulces [G]labios.

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 6]
¡Espejo sin [G]mancha,
santo de los [D7]santos,
sin igual i[D7]magen
del Dios sobe[G]rano!
¡Borra nuestras [C]culpas,
salva al deste[G]rrado
y en forma de [D7]niño
da al mísero am[G]paro!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 7]
¡Rey de las na[G]ciones,
Emmanuel pre[D7]claro,
de Israel an[D7]helo,
pastor del re[G]baño!
¡Niño que a[C]pacientas
con suave ca[G]yado
ya la oveja a[D7]risca,
ya el cordero [G]manso!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 8]
¡Ábranse los [G]cielos
y llueva de lo [D7]alto
bienhechor ro[D7]cío
como riego [G]santo!
¡Ven, hermoso [C]Niño!,
¡ven, Dios huma[G]nado!
¡Luce, hermosa es[D7]trella!
¡Brota, flor del [G]campo!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 9]
¡Ven, que ya Ma[G]ría
previene sus [D7]brazos,
do su niño [D7]vean
en tiempo cer[G]cano!
¡Ven, que ya Jo[C]sé,
con anhelo [G]sacro,
se dispone a [D7]hacerse
de tu amor sa[G]grario!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 10]
¡Del débil au[G]xilio,
del doliente am[D7]paro,
consuelo del [D7]triste,
luz del deste[G]rrado!
¡Vida de mi [C]vida,
mi dueño ado[G]rado,
mi constante a[D7]migo,
mi divino her[G]mano!

[Estribillo]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!

[Gozo 11]
¡Véante mis [G]ojos,
de ti enamo[D7]rados!
¡Bese ya tus [D7]plantas!
¡Bese ya tus [G]manos!
¡Prosternado en [C]tierra,
te tiendo los [G]brazos,
y aún más que mis [D7]frases
te dice mi [G]llanto!

[Estribillo final]
Dulce Jesús [G]mío,
mi Niño ado[D7]rado,
¡ven a nuestras [D7]almas!,
¡ven, no tardes [G]tanto!`
  },
  {
    slug: 'estaba-una-pastora', titulo: 'Estaba una pastora', fuente: 'Canción infantil tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/kjksKmwBJmo',
    tono: 'G', capo: 0, compas: 3, bpm: 108, patron: 'D_DUDU', ritmo: 'En tres, saltadito, como para contar el cuento',
    consejos: ['Toda la canción se mueve entre G y D: cambia a D en «pastora» y vuelve a G en «larán».', 'El «larán, larán, larito» va un poco más suave, como un eco de la historia.', 'Cada estrofa repite su primer verso: aprovecha la repetición para mirar la mano izquierda.'],
    cifrado: `[Intro]
| G | D | G |

[Estrofa 1]
Es[G]taba una pas[D]tora, la[G]rán, larán, la[D]rito,
es[G]taba una pas[D]tora cui[D]dando un reba[G]ñito.

[Estrofa 2]
Con [G]leche de sus [D]cabras, la[G]rán, larán, la[D]rito,
con [G]leche de sus [D]cabras ha[D]cía un que[G]sito.

[Estrofa 3]
El [G]gato la mi[D]raba, la[G]rán, larán, la[D]rito,
el [G]gato la mi[D]raba con [D]ojos golo[G]sitos.

[Estrofa 4]
Si [G]tú me hincas la [D]uña, la[G]rán, larán, la[D]rito,
si [G]tú me hincas la [D]uña, te [D]corto el ra[G]bito.

[Estrofa 5]
La [G]uña se la [D]hincó, la[G]rán, larán, la[D]rito,
la [G]uña se la [D]hincó y el [D]rabo le cor[G]tó.

[Estrofa 6]
A con[G]fesar su [D]culpa, la[G]rán, larán, la[D]rito,
a con[G]fesar su [D]culpa se [D]fue al frai[G]lecito.

[Estrofa 7]
Yo me a[G]cuso, pa[D]dre, la[G]rán, larán, la[D]rito,
yo me a[G]cuso, pa[D]dre, que le [D]corté el ra[G]bito.

[Estrofa 8]
De peni[G]tencia te [D]echo, la[G]rán, larán, la[D]rito,
de peni[G]tencia te [D]echo que le [D]des un be[G]sito.

[Estrofa 9]
El [G]beso se lo [D]dio, la[G]rán, larán, la[D]rito,
el [G]beso se lo [D]dio a su [D]pobre ga[G]tito.`
  },
  {
    slug: 'una-mosca-parada-en-la-pared', titulo: 'Una mosca parada en la pared', fuente: 'Canción infantil tradicional (Latinoamérica)', idioma: 'es', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/l05OAi3BXgA',
    tono: 'G', capo: 0, compas: 4, bpm: 112, patron: 'D_D_DUDU', ritmo: 'Marcadito, para jugar a cambiar las vocales',
    consejos: ['Son solo G y D: el cambio cae siempre en «pared».', 'Cada vuelta se canta con una sola vocal: primero normal y luego con a, e, i, o y u.', 'Mantén el rasgueo parejo aunque te dé risa: el juego está en la boca, no en la mano.'],
    cifrado: `[Intro]
| G | D | G |

[Normal]
Una [G]mosca parada en la pa[D]red, en la pa[G]red, en la pa[D]red,
una [G]mosca parada en la pa[D]red, en la pa[G]red.

[Con a]
Ana [G]masca parada an la pa[D]rad, an la pa[G]rad, an la pa[D]rad,
ana [G]masca parada an la pa[D]rad, an la pa[G]rad.

[Con e]
Ene [G]mesque perede en le pe[D]red, en le pe[G]red, en le pe[D]red,
ene [G]mesque perede en le pe[D]red, en le pe[G]red.

[Con i]
Ini [G]misqui piridi in li pi[D]rid, in li pi[G]rid, in li pi[D]rid,
ini [G]misqui piridi in li pi[D]rid, in li pi[G]rid.

[Con o]
Ono [G]mosco porodo on lo po[D]rod, on lo po[G]rod, on lo po[D]rod,
ono [G]mosco porodo on lo po[D]rod, on lo po[G]rod.

[Con u]
Unu [G]muscu purudu un lu pu[D]rud, un lu pu[G]rud, un lu pu[D]rud,
unu [G]muscu purudu un lu pu[D]rud, un lu pu[G]rud.`
  },
  {
    slug: 'romance-del-prisionero', titulo: 'Romance del prisionero', fuente: 'Romance viejo anónimo (siglo XV; Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/KiuIOTUAPIQ',
    tono: 'Am', capo: 0, compas: 4, bpm: 76, patron: 'D_D_DUDU', ritmo: 'Lento y contado, como quien narra desde la celda',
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
    tono: 'Em', capo: 0, compas: 3, bpm: 92, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, meciéndose como una galera sobre el agua',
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
    tono: 'Am', capo: 0, compas: 4, bpm: 112, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Animado y marcado, como una danza de pastores',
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
    tono: 'Dm', capo: 0, compas: 4, bpm: 80, patron: 'D_D_DUDU', ritmo: 'Pausado, como un diálogo contado en voz alta',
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
    tono: 'Em', capo: 0, compas: 3, bpm: 84, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, lento y con misterio, como un cuento de noche',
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
    video: 'https://youtu.be/w9TQ6N6U8z0',
    tono: 'Am', capo: 0, compas: 3, bpm: 72, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'En tres, muy suave, meciendo como una cuna',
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
    tono: 'G', capo: 0, compas: 4, bpm: 100, patron: 'D_D_DUDU', ritmo: 'Parejo, para cantarlo en canon con otra persona',
    consejos: ['Toda la canción funciona con G y D: el D cae en la segunda mitad de cada verso.', 'Es un canon: cuando tú vayas en «¿Dónde estás?», la otra persona empieza desde el principio.', 'Las campanas «din, don, dan» van más lentas y marcadas.'],
    cifrado: `[Intro]
| G | D | G |

[Canon]
Marti[G]nillo, Marti[D]nillo,
¿dónde es[G]tás?, ¿dónde es[D]tás?
Toca la cam[G]pana, toca la cam[D]pana,
din, don, [G]dan, din, don, [G]dan.

[Otra vez]
Marti[G]nillo, Marti[D]nillo,
¿dónde es[G]tás?, ¿dónde es[D]tás?
Toca la cam[G]pana, toca la cam[D]pana,
din, don, [G]dan, din, don, [G]dan.`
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
    tono: 'Dm', capo: 0, compas: 4, bpm: 84, patron: 'D_D_DUDU', ritmo: 'Firme y triste, como un lamento que se repite',
    consejos: ['Dm, C, A y Am. El «¡Ay de mi Alhama!» siempre baja de A a Dm: es el lamento que todos repiten.', 'Cada estrofa son cuatro versos y el estribillo; después del estribillo haz una pausa corta antes de seguir.', 'El romance cuenta una noticia que va empeorando: sube un poco la intensidad en cada estrofa.'],
    cifrado: `[Intro]
| Dm | C | A | Dm |

[Estrofa 1]
Paseábase el rey [Dm]moro
por la ciudad de Gra[C]nada,
desde la puerta de El[Dm]vira
hasta la de Viva[A]rrambla.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 2]
Cartas le fueron ve[Dm]nidas
que Alhama era ga[C]nada:
las cartas echó en el [Dm]fuego
y al mensajero ma[A]tara.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 3]
Descabalga de una [Dm]mula
y en un caballo ca[C]balga;
por el Zacatín a[Dm]rriba
subido se había al Al[A]hambra.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 4]
Como en el Alhambra es[Dm]tuvo,
al mismo punto man[C]daba
que se toquen sus trom[Dm]petas,
sus añafiles de [A]plata.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 5]
Y que las cajas de [Dm]guerra
apriesa toquen al [C]arma,
porque lo oigan sus [Dm]moros,
los de la Vega y Gra[A]nada.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 6]
Los moros que el son o[Dm]yeron
que al sangriento Marte [C]llama,
uno a uno y dos a [Dm]dos
juntado se ha gran ba[A]talla.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 7]
Allí habló un moro [Dm]viejo,
de esta manera ha[C]blara:
—¿Para qué nos llamas, [Dm]rey,
para qué es esta lla[A]mada?
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 8]
—Habéis de saber, a[Dm]migos,
una nueva desdi[C]chada:
que cristianos de bra[Dm]veza
ya nos han ganado Al[A]hama.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 9]
Allí habló un alfa[Dm]quí
de barba crecida y [C]cana:
—Bien se te emplea, buen [Dm]rey,
buen rey, bien se te em[A]pleara.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 10]
Mataste los Bence[Dm]rrajes,
que eran la flor de Gra[C]nada;
cogiste los torna[Dm]dizos
de Córdoba la nom[A]brada.
¡Ay de mi Al[A]hama! [Dm]

[Estrofa 11]
Por eso mereces, [Dm]rey,
una pena muy do[C]blada:
que te pierdas tú y el [Dm]reino,
y aquí se pierda Gra[A]nada.
¡Ay de mi Al[A]hama! [Dm]`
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
    tono: 'D', capo: 0, compas: 3, bpm: 108, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Mecido, de ronda, con el uno bien marcado',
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
    tono: 'G', capo: 0, compas: 3, bpm: 112, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Alegre y saltado, como una historia que se cuenta en corro',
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
    tono: 'Em', capo: 0, compas: 3, bpm: 72, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Muy lento y meciendo, como para dormir a un bebé',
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
    tono: 'Em', capo: 0, compas: 3, bpm: 92, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Pausado y nostálgico, como una despedida',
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
    slug: 'romance-de-la-infantina', titulo: 'Romance de la infantina («A cazar va el caballero»)', fuente: 'Romance viejo anónimo (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/aIUxk8k1QIw',
    tono: 'Am', capo: 0, compas: 4, bpm: 84, patron: 'D_D_DUDU', ritmo: 'Narrado y sin prisa, como un cuento antiguo',
    consejos: ['Am, G, Dm y E, todos abiertos. Las cuatro líneas de cada estrofa repiten la misma vuelta y el E siempre cae antes del Am final.', 'Palabras viejas: «fadas» son hadas, «montiña» es monte, «grima» es miedo y «desque» quiere decir «desde que».', 'El final es la sentencia del caballero contra sí mismo: cántalo más lento y deja sonar el Am.'],
    cifrado: `[Intro]
| Am | G | Dm | E | Am |

[Estrofa 1]
[Am]A cazar va el caba[G]llero,
a cazar como so[Am]lía;
los [Dm]perros lleva can[Am]sados,
el hal[E]cón perdido ha[Am]bía.

[Estrofa 2]
[Am]Arrimárase a un [G]roble,
alto es a mara[Am]villa;
en una [Dm]rama más [Am]alta
vido es[E]tar una in[Am]fantina;

[Estrofa 3]
[Am]cabellos de su ca[G]beza
todo el roble cu[Am]brían.
—No te es[Dm]pantes, caba[Am]llero,
ni ten[E]gas tamaña [Am]grima.

[Estrofa 4]
[Am]Fija soy yo del buen [G]rey
y de la reina de Cas[Am]tilla;
siete [Dm]fadas me fa[Am]daron
en bra[E]zos de una ama [Am]mía,

[Estrofa 5]
[Am]que andase los siete [G]años
sola en esta mon[Am]tiña.
Hoy se cum[Dm]plían los siete [Am]años,
o ma[E]ñana en aquel [Am]día.

[Estrofa 6]
[Am]Por Dios te ruego, caba[G]llero,
llévesme en tu compa[Am]ñía,
si qui[Dm]sieres por mu[Am]jer,
si no, [E]sea por a[Am]miga.

[Estrofa 7]
[Am]—Esperáisme vos, se[G]ñora,
hasta mañana, aquel [Am]día;
iré yo [Dm]tomar con[Am]sejo
de una [E]madre que te[Am]nía.

[Estrofa 8]
[Am]La niña le respon[G]diera
y estas palabras de[Am]cía:
—¡Oh, mal [Dm]haya el caba[Am]llero
que sola [E]deja la [Am]niña!

[Estrofa 9]
[Am]Él se va a tomar con[G]sejo,
y ella queda en la mon[Am]tiña.
Aconse[Dm]jóle su [Am]madre
que la to[E]mase por a[Am]miga.

[Estrofa 10]
[Am]Cuando volvió el caba[G]llero
no la hallara en la mon[Am]tiña;
vídola [Dm]que la lle[Am]vaban
con muy [E]gran caballe[Am]ría.

[Estrofa 11]
[Am]El caballero, desque la [G]vido,
en el suelo se ca[Am]ía;
desque en [Dm]sí hubo tor[Am]nado,
estas pa[E]labras de[Am]cía:

[Estrofa 12]
[Am]—Caballero que tal [G]pierde,
muy grande pena mere[Am]cía;
yo mismo [Dm]seré el al[Am]calde,
yo me [E]seré la jus[Am]ticia:
que me [Dm]corten pies y [Am]manos
y me a[E]rrastren por la [Am]villa.`
  },
  {
    slug: 'romance-de-dona-alda', titulo: 'Romance de doña Alda («En París está doña Alda»)', fuente: 'Romance viejo anónimo del ciclo carolingio (Primavera y flor de romances, 1856, sobre pliegos del siglo XVI)', idioma: 'es', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/ATezMIP94bk',
    tono: 'Am', capo: 0, compas: 4, bpm: 84, patron: 'D_D_DUDU', ritmo: 'Narrado, que se oiga la historia; más lento en el sueño',
    consejos: ['Am, G, Dm y E, todos abiertos: la misma vuelta en cada estrofa, con el E justo antes del Am final.', 'Doña Alda es la esposa de Roldán, el héroe que murió en Roncesvalles. El sueño del azor y el águila anuncia la noticia del final.', 'Es largo: puedes dividirlo en tres partes (la corte, el sueño, la carta) y respirar entre ellas.'],
    cifrado: `[Intro]
| Am | G | Dm | E | Am |

[Estrofa 1]
[Am]En París está doña [G]Alda,
la esposa de don Ro[Am]ldán,
tres[Dm]cientas damas con [Am]ella
para la acompa[E]ñar[Am]:

[Estrofa 2]
[Am]todas visten un ves[G]tido,
todas calzan un cal[Am]zar,
todas [Dm]comen a una [Am]mesa,
todas co[E]mían de un [Am]pan,

[Estrofa 3]
[Am]sino era doña [G]Alda,
que era la mayo[Am]ral.
Las [Dm]ciento hilaban [Am]oro,
las ciento [E]tejen cen[Am]dal,

[Estrofa 4]
[Am]las ciento instrumentos [G]tañen
para doña Alda hol[Am]gar.
Al [Dm]son de los instru[Am]mentos
doña Alda [E]dormido se [Am]ha;

[Estrofa 5]
[Am]ensoñado había un [G]sueño,
un sueño de gran pe[Am]sar.
Recor[Dm]dó despavo[Am]rida
y con un pa[E]vor muy [Am]grande,

[Estrofa 6]
[Am]los gritos daba tan [G]grandes
que se oían en la ciu[Am]dad.
Allí ha[Dm]blaron sus don[Am]cellas,
bien oi[E]réis lo que di[Am]rán:

[Estrofa 7]
[Am]—¿Qué es aquesto, mi se[G]ñora?
¿Quién es el que os hizo [Am]mal?
—Un [Dm]sueño soñé, don[Am]cellas,
que me ha [E]dado gran pe[Am]sar:

[Estrofa 8]
[Am]que me veía en un [G]monte
en un desierto lu[Am]gar;
do so los [Dm]montes muy [Am]altos
un a[E]zor vide vo[Am]lar,

[Estrofa 9]
[Am]tras de él viene un a[G]guililla
que lo ahínca muy [Am]mal.
El a[Dm]zor con grande [Am]cuita
metióse [E]so mi bri[Am]al;

[Estrofa 10]
[Am]el aguililla con grande [G]ira
de allí lo iba a sa[Am]car;
con las [Dm]uñas lo des[Am]pluma,
con el [E]pico lo des[Am]hace.

[Estrofa 11]
[Am]Allí habló su cama[G]rera,
bien oiréis lo que di[Am]rá:
—A[Dm]quese sueño, se[Am]ñora,
bien os lo en[E]tiendo sol[Am]tar:

[Estrofa 12]
[Am]el azor es vuestro es[G]poso,
que viene de allén la [Am]mar;
el [Dm]águila sodes [Am]vos,
con la cual ha [E]de ca[Am]sar,

[Estrofa 13]
[Am]y aquel monte es la i[G]glesia
donde os han de ve[Am]lar.
—Si así [Dm]es, mi came[Am]rera,
bien te lo en[E]tiendo pa[Am]gar.

[Estrofa 14]
[Am]Otro día de ma[G]ñana
cartas de fuera le [Am]traen;
tintas ve[Dm]nían de [Am]dentro,
de fuera es[E]critas con [Am]sangre,
que su Ro[Dm]ldán era [Am]muerto
en la caza de [E]Ronces[Am]valles.`
  },
  {
    slug: 'romance-de-rosafresca', titulo: 'Romance de Rosafresca («Rosa fresca, rosa fresca»)', fuente: 'Romance viejo anónimo (Cancionero de romances, Amberes, hacia 1550)', idioma: 'es', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/Hpm0ILXnhwI',
    tono: 'Em', capo: 0, compas: 4, bpm: 80, patron: 'D_D_DUDU', ritmo: 'Lento y conversado: es un diálogo entre dos enamorados',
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
    tono: 'Am', capo: 0, compas: 3, bpm: 84, compasesPorLinea: 2, patron: 'D_D_D_', ritmo: 'Lento y noble, como un reproche cantado',
    consejos: ['Am, C, G, Dm y E: la misma vuelta en cada estrofa, con el E antes del Am final.', 'Habla primero la dama (tres estrofas) y luego responde Durandarte: cambia un poco el color de la voz.', 'Rasguea suave, nota por golpe, como si fuera una vihuela del siglo XVI.'],
    cifrado: `[Intro]
| Am | C | G | E | Am |

[Estrofa 1]
[Am]—Durandarte, Duran[C]darte,
[G]buen caballero pro[Am]bado,
[Dm]yo te ruego que ha[Am]blemos
[E]en aquel tiempo pa[Am]sado,

[Estrofa 2]
[Am]y dime si se te a[C]cuerda
[G]cuando fuiste enamo[Am]rado,
[Dm]cuando en galas e inven[Am]ciones
[E]publicabas tu cui[Am]dado,

[Estrofa 3]
[Am]cuando venciste a los [C]moros
[G]en campo por mí apla[Am]zado;
[Dm]agora, desconoc[Am]ido,
[E]di, ¿por qué me has olvi[Am]dado?

[Estrofa 4]
[Am]—Palabras son lison[C]jeras,
[G]señora, de vuestro [Am]grado,
[Dm]que si yo mudanza [Am]hice
[E]vos lo habéis todo cau[Am]sado,

[Estrofa 5]
[Am]pues amasteis a Gai[C]feros
[G]cuando yo fui deste[Am]rrado;
[Dm]que si amor queréis con[Am]migo
[E]tenéislo muy mal pen[Am]sado,

[Estrofa 6]
[Am]que por no sufrir ul[C]traje
[E]moriré desespe[Am]rado.`
  }
];
