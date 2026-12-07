// Canciones completas del cancionero en español. Las reúne js/contenido/canciones.js; el formato está en ESQUEMA.md.
// Solo dominio público (letra y música). Las candidatas, las hechas y las descartadas, con su motivo, están en REPERTORIO.md.

export const CANCIONES_ES = [
  {
    slug: 'la-cucaracha', titulo: 'La cucaracha', fuente: 'Tradicional (México)', idioma: 'es', tema: 'folclor', nivel: 2,
    tono: 'C', capo: 0, compas: 3, bpm: 90, patron: 'B_R_R_', ritmo: 'Ranchera: bum, chi, chi',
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
    tono: 'G', capo: 0, compas: 3, bpm: 80, patron: 'B_R_R_', ritmo: 'Ranchera lenta: bum, chi, chi',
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
    tono: 'G', capo: 0, compas: 3, bpm: 96, patron: 'D_D_D_', ritmo: 'Tres golpes abajo por compás',
    consejos: ['Empieza a cantar «Cum-ple-» antes del primer golpe: el acorde cae en «a-».', 'Cambia «querido amigo» por el nombre de quien cumple años.'],
    cifrado: `[Canción]
Cumple[G]años fe[D7]liz,
te de[D7]seamos a [G]ti,
cumple[G7]años, que[C]rido amigo,
cumple[G]años fe[D7]liz[G].`
  },
  {
    slug: 'los-peces-en-el-rio', titulo: 'Los peces en el río', fuente: 'Villancico tradicional (España)', idioma: 'es', tema: 'navidad', nivel: 2,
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
    tono: 'C', capo: 0, compas: 4, bpm: 96, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, tranquila',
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
    tono: 'C', capo: 0, compas: 4, bpm: 100, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, como gotas',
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
    tono: 'G', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'Ronda en dos; se para en cada pregunta al lobo',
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
    tono: 'C', capo: 0, compas: 4, bpm: 96, patron: 'D_DUD_DU', ritmo: 'Vaivén, como el serrucho',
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
    tono: 'G', capo: 0, compas: 3, bpm: 108, patron: 'D_D_D_', ritmo: 'Corrido en tres, con aire de vals ranchero',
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
    tono: 'C', capo: 0, compas: 4, bpm: 112, patron: 'D_D_D_D_', ritmo: 'Un golpe por salto de la cuerda',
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
    tono: 'C', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Juguetona, en dos',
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
    tono: 'C', capo: 0, compas: 3, bpm: 104, patron: 'D_D_D_', ritmo: 'Vals juguetón, en tres',
    consejos: ['C y G7. G7 cae en «pelos» del segundo verso y vuelve a C en «sería».', 'Es un juego: cada vez que la repites, cambia una palabra por un gesto (barba, tres, pelos) hasta cantarla casi sin palabras.', 'Mantén el pulso aunque calles palabras: la guitarra lleva la cuenta.'],
    cifrado: `[Estrofa]
Mi [C]barba tiene tres pelos,
tres [G7]pelos tiene mi barba;
si no tu[G7]viera tres pelos,
pues no se[C]ría mi barba.`
  },
  {
    slug: 'a-la-rueda-rueda', titulo: 'A la rueda, rueda', fuente: 'Ronda tradicional (España y América)', idioma: 'es', tema: 'infantil', nivel: 2,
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
  }
];
