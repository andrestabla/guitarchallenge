// Canciones completas del cancionero en inglés. Las reúne js/contenido/canciones.js; el formato está en ESQUEMA.md.
// Solo dominio público (letra y música). Las candidatas, las hechas y las descartadas, con su motivo, están en REPERTORIO.md.

export const CANCIONES_EN = [
  {
    slug: 'when-the-saints-go-marching-in', titulo: 'When the Saints Go Marching In', fuente: 'Tradicional (espiritual afroamericano)', idioma: 'en', tema: 'espiritual', nivel: 1,
    video: 'https://youtu.be/USpYJB6rdRs',
    tono: 'A', capo: 0, compas: 4, bpm: 60, patron: 'DDDDDDDD', ritmo: 'Corcheas: ocho golpes abajo por compás',
    consejos: ['Con tres acordes del nivel 1: A, D y E.', 'El cambio a D llega con «be in that number»: prepárate un compás antes.'],
    cifrado: `[Intro]
| A | A | E | A |

[Estrofa 1]
Oh, when the [A]saints go marching in,
oh, when the saints go marching [E]in,
oh, Lord, I [A]want to be [D]in that number,
when the [A]saints go [E]marching [A]in.

[Estrofa 2]
Oh, when the [A]sun refuse to shine,
oh, when the sun refuse to [E]shine,
oh, Lord, I [A]want to be [D]in that number,
when the [A]sun re[E]fuse to [A]shine.

[Estrofa 3]
Oh, when the [A]saints go marching in,
oh, when the saints go marching [E]in,
oh, Lord, I [A]want to be [D]in that number,
when the [A]saints go [E]marching [A]in.`
  },
  {
    slug: 'oh-susanna', titulo: 'Oh! Susanna', fuente: 'Stephen Foster (1848)', idioma: 'en', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/Rvy-AZMk1yY',
    tono: 'G', capo: 0, compas: 4, bpm: 66, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo por compás',
    consejos: ['G, C y D: los tres acordes del círculo en Sol.', 'En el coro, C llega con «Su-»: cámbialo justo al cantar esa sílaba.'],
    cifrado: `[Estrofa 1]
I [G]come from Alabama with a [D]banjo on my [G]knee,
I'm going to Louisiana, my [D]true love for to [G]see.
It rained all night the day I left, the [D]weather it was [G]dry,
the sun so hot I froze to death; Su[D]sanna, don't you [G]cry.

[Coro]
Oh, Su[C]sanna, oh, [G]don't you cry for [D]me,
for I [G]come from Alabama with a [D]banjo on my [G]knee.

[Estrofa 2]
I [G]had a dream the other night, when [D]everything was [G]still;
I thought I saw Susanna dear, a-[D]coming down the [G]hill.
The buckwheat cake was in her mouth, the [D]tear was in her [G]eye;
says I, "I'm coming from the south, Su[D]sanna, don't you [G]cry."

[Coro]
Oh, Su[C]sanna, oh, [G]don't you cry for [D]me,
for I [G]come from Alabama with a [D]banjo on my [G]knee.`
  },
  {
    slug: 'amazing-grace', titulo: 'Amazing Grace', fuente: 'John Newton (1779) · melodía «New Britain» (EE. UU., 1835)', idioma: 'en', tema: 'espiritual', nivel: 2,
    video: 'https://youtu.be/C2arm5ydeJc',
    tono: 'G', capo: 0, compas: 3, bpm: 72, patron: 'D_DUDU', ritmo: 'Vals: uno, dos y tres y',
    consejos: ['G7 avisa que viene C: el dedo 1 pasa a la 1.ª cuerda, traste 1.', 'Canta despacio: cada acorde dura uno o dos compases.'],
    cifrado: `[Estrofa 1]
A[G]mazing grace! How [G7]sweet the [C]sound
that [G]saved a wretch like [D]me!
I [G]once was lost, but [G7]now am [C]found;
was [G]blind, but [D]now I [G]see.

[Estrofa 2]
'Twas [G]grace that taught my [G7]heart to [C]fear,
and [G]grace my fears re[D]lieved;
how [G]precious did that [G7]grace ap[C]pear
the [G]hour I [D]first be[G]lieved!

[Estrofa 3]
Through [G]many dangers, [G7]toils and [C]snares,
I [G]have already [D]come;
'tis [G]grace hath brought me [G7]safe thus [C]far,
and [G]grace will [D]lead me [G]home.`
  },
  {
    slug: 'drunken-sailor', titulo: 'Drunken Sailor', fuente: 'Tradicional (saloma marinera, siglo XIX)', idioma: 'en', tema: 'mar', nivel: 1,
    video: 'https://youtu.be/V12FuCX9xJM',
    tono: 'Dm', capo: 0, compas: 4, bpm: 64, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, con fuerza',
    consejos: ['Solo dos acordes: Dm y C. El reto es no perder el pulso al cantar.', 'Marca fuerte el primer golpe de cada compás, como un remo.'],
    cifrado: `[Estrofa 1]
[Dm]What will we do with a drunken sailor?
[C]What will we do with a drunken sailor?
[Dm]What will we do with a drunken sailor,
[C]early in the [Dm]morning?

[Coro]
[Dm]Way hay and up she rises,
[C]way hay and up she rises,
[Dm]way hay and up she rises,
[C]early in the [Dm]morning.

[Estrofa 2]
[Dm]Put him in the longboat till he's sober,
[C]put him in the longboat till he's sober,
[Dm]put him in the longboat till he's sober,
[C]early in the [Dm]morning.

[Coro]
[Dm]Way hay and up she rises,
[C]way hay and up she rises,
[Dm]way hay and up she rises,
[C]early in the [Dm]morning.`
  },
  {
    slug: 'swing-low-sweet-chariot', titulo: 'Swing Low, Sweet Chariot', fuente: 'Espiritual afroamericano tradicional (Wallace Willis, hacia 1865)', idioma: 'en', tema: 'espiritual', nivel: 2,
    video: 'https://youtu.be/ASUjzszcRws',
    tono: 'G', capo: 0, compas: 4, bpm: 66, patron: 'D_D_DUDU', ritmo: 'Lento y profundo, como un canto de grupo',
    consejos: ['G, C y D7. El C dura poco: cae en «sweet» y vuelve a G en «-ot».', 'Es canto de llamada y respuesta: alguien canta el verso y todos contestan «coming for to carry me home».', 'Toca suave en las estrofas y más lleno en el coro.'],
    cifrado: `[Coro]
Swing [G]low, sweet [C]chari[G]ot,
coming for to carry me [D7]home;
swing [G]low, sweet [C]chari[G]ot,
coming for to [D7]carry me [G]home.

[Estrofa 1]
I [G]looked over Jordan, and [C]what did I [G]see,
coming for to carry me [D7]home?
A [G]band of angels [C]coming after [G]me,
coming for to [D7]carry me [G]home.

[Coro]
Swing [G]low, sweet [C]chari[G]ot,
coming for to carry me [D7]home;
swing [G]low, sweet [C]chari[G]ot,
coming for to [D7]carry me [G]home.

[Estrofa 2]
If [G]you get there be[C]fore I [G]do,
coming for to carry me [D7]home,
tell [G]all my friends I'm [C]coming too,[G]
coming for to [D7]carry me [G]home.

[Estrofa 3]
Some[G]times I'm up, and [C]sometimes I'm [G]down,
coming for to carry me [D7]home,
but [G]still my soul feels [C]heavenly [G]bound,
coming for to [D7]carry me [G]home.

[Coro final]
Swing [G]low, sweet [C]chari[G]ot,
coming for to carry me [D7]home;
swing [G]low, sweet [C]chari[G]ot,
coming for to [D7]carry me [G]home.`
  },
  {
    slug: 'hes-got-the-whole-world', titulo: 'He\'s Got the Whole World in His Hands', fuente: 'Espiritual afroamericano tradicional', idioma: 'en', tema: 'espiritual', nivel: 2,
    video: 'https://youtu.be/5oSz45MKQxI',
    tono: 'G', capo: 0, compas: 4, bpm: 92, patron: 'D_DUD_DU', ritmo: 'Con palmas en 2 y 4',
    consejos: ['Solo G y D7, siempre en el mismo orden: G, D7, G, D7 → G.', 'D7 llega en «hands» al final del segundo verso; vuelve a G en el tercero.', 'Cada estrofa cambia una sola idea: inventa una más para tu grupo.'],
    cifrado: `[Estrofa 1]
He's got the [G]whole world in his hands,
he's got the whole wide world in his [D7]hands,
he's got the [G]whole world in his hands,
he's got the [D7]whole world in his [G]hands.

[Estrofa 2]
He's got the [G]wind and the rain in his hands,
he's got the wind and the rain in his [D7]hands,
he's got the [G]wind and the rain in his hands,
he's got the [D7]whole world in his [G]hands.

[Estrofa 3]
He's got the [G]little bitty baby in his hands,
he's got the little bitty baby in his [D7]hands,
he's got the [G]little bitty baby in his hands,
he's got the [D7]whole world in his [G]hands.

[Estrofa 4]
He's got [G]you and me, brother, in his hands,
he's got you and me, sister, in his [D7]hands,
he's got [G]you and me, brother, in his hands,
he's got the [D7]whole world in his [G]hands.

[Estrofa 5]
He's got [G]everybody here in his hands,
he's got everybody here in his [D7]hands,
he's got [G]everybody here in his hands,
he's got the [D7]whole world in his [G]hands.`
  },
  {
    slug: 'clementine', titulo: 'Oh My Darling, Clementine', fuente: 'Tradicional (Estados Unidos, hacia 1884)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/k7H-sOrj-Nk',
    tono: 'G', capo: 0, compas: 3, bpm: 104, patron: 'B_R_R_', ritmo: 'Vals de vaqueros: bum, chi, chi',
    consejos: ['G y D7. D7 llega en «mine» y en «lost»; vuelve a G en «-tine».', 'El bajo (B) es la cuerda más grave del acorde: la 6.ª en G y la 4.ª en D7.', 'Es una parodia de la fiebre del oro de 1849: canta la tragedia con cara seria.'],
    cifrado: `[Estrofa 1]
In a [G]cavern, in a canyon, excavating for a [D7]mine,
dwelt a [D7]miner forty-[G]niner, and his [D7]daughter Clemen[G]tine.

[Coro]
Oh, my [G]darling, oh, my darling, oh, my darling Clemen[D7]tine,
you are [D7]lost and gone for[G]ever, dreadful [D7]sorry, Clemen[G]tine.

[Estrofa 2]
Light she [G]was and like a fairy, and her shoes were number [D7]nine,
herring [D7]boxes, without [G]topses, sandals [D7]were for Clemen[G]tine.

[Coro]
Oh, my [G]darling, oh, my darling, oh, my darling Clemen[D7]tine,
you are [D7]lost and gone for[G]ever, dreadful [D7]sorry, Clemen[G]tine.

[Estrofa 3]
Drove she [G]ducklings to the water every morning just at [D7]nine,
hit her [D7]foot against a [G]splinter, fell in[D7]to the foaming [G]brine.

[Coro]
Oh, my [G]darling, oh, my darling, oh, my darling Clemen[D7]tine,
you are [D7]lost and gone for[G]ever, dreadful [D7]sorry, Clemen[G]tine.

[Estrofa 4]
Ruby [G]lips above the water, blowing bubbles soft and [D7]fine,
but, a[D7]las, I was no [G]swimmer, so I [D7]lost my Clemen[G]tine.

[Coro]
Oh, my [G]darling, oh, my darling, oh, my darling Clemen[D7]tine,
you are [D7]lost and gone for[G]ever, dreadful [D7]sorry, Clemen[G]tine.

[Estrofa 5]
How I [G]missed her! How I missed her! How I missed my Clemen[D7]tine,
but I [D7]kissed her little [G]sister, and for[D7]got my Clemen[G]tine.`
  },
  {
    slug: 'camptown-races', titulo: 'Camptown Races', fuente: 'Stephen Foster (1850)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/fwgSrbs0WBE',
    tono: 'G', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'Galope alegre',
    consejos: ['G, C y D7. Cada verso va de G a D7 en el «doo-dah» y vuelve a G en «day».', 'Que el grupo conteste «doo-dah! doo-dah!»: es canción de llamada y respuesta.', 'El C del coro dura poco: cae en «all day» y vuelve a G.'],
    cifrado: `[Estrofa 1]
The [G]Camptown ladies sing this song, doo-dah! doo-[D7]dah!
The [G]Camptown racetrack's five miles long, oh, [D7]doo-dah [G]day!
I [G]come down there with my hat caved in, doo-dah! doo-[D7]dah!
I [G]go back home with a pocket full of tin, oh, [D7]doo-dah [G]day!

[Coro]
[G]Goin' to run all night! [C]Goin' to run all [G]day!
I'll bet my money on the bob-tail nag, some[D7]body bet on the [G]bay.

[Estrofa 2]
The [G]long-tail filly and the big black horse, doo-dah! doo-[D7]dah!
They [G]fly the track and they both cut across, oh, [D7]doo-dah [G]day!
The [G]blind horse sticking in a big mud hole, doo-dah! doo-[D7]dah!
Can't [G]touch the bottom with a ten-foot pole, oh, [D7]doo-dah [G]day!

[Coro]
[G]Goin' to run all night! [C]Goin' to run all [G]day!
I'll bet my money on the bob-tail nag, some[D7]body bet on the [G]bay.

[Estrofa 3]
See them [G]flying on a ten-mile heat, doo-dah! doo-[D7]dah!
Round the [G]racetrack, then repeat, oh, [D7]doo-dah [G]day!
I [G]win my money on the bob-tail nag, doo-dah! doo-[D7]dah!
I [G]keep my money in an old tow-bag, oh, [D7]doo-dah [G]day!

[Coro final]
[G]Goin' to run all night! [C]Goin' to run all [G]day!
I'll bet my money on the bob-tail nag, some[D7]body bet on the [G]bay.`
  },
  {
    slug: 'home-on-the-range', titulo: 'Home on the Range', fuente: 'Brewster Higley (letra, 1872) y Daniel Kelley (música)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/cIRI81ZRaw4',
    tono: 'G', capo: 0, compas: 3, bpm: 96, patron: 'B_R_R_', ritmo: 'Vals de vaqueros, abierto y lento',
    consejos: ['G, G7, C y D7. G7 avisa que viene C: dedo 1 a la 1.ª cuerda, traste 1.', 'El coro empieza en D7 («Home, home»): tenlo listo al final de la estrofa.', 'Toca el bajo (B) en la cuerda más grave de cada acorde y deja sonar.'],
    cifrado: `[Estrofa 1]
Oh, give me a [G]home where the [G7]buffalo [C]roam,
where the [G]deer and the antelope [D7]play,
where [G]seldom is [G7]heard a dis[C]couraging word,
and the [G]skies are [D7]not cloudy all [G]day.

[Coro]
[D7]Home, home on the [G]range,
where the deer and the antelope [D7]play;
where [G]seldom is [G7]heard a dis[C]couraging word,
and the [G]skies are [D7]not cloudy all [G]day.

[Estrofa 2]
How often at [G]night when the [G7]heavens are [C]bright
with the [G]light from the glittering [D7]stars,
have I [G]stood here a[G7]mazed and [C]asked as I gazed
if their [G]glory ex[D7]ceeds that of [G]ours.

[Coro]
[D7]Home, home on the [G]range,
where the deer and the antelope [D7]play;
where [G]seldom is [G7]heard a dis[C]couraging word,
and the [G]skies are [D7]not cloudy all [G]day.

[Estrofa 3]
Where the air is so [G]pure, and the [G7]zephyrs so [C]free,
and the [G]breezes so balmy and [D7]light,
that I [G]would not ex[G7]change my [C]home on the range
for [G]all of the [D7]cities so [G]bright.

[Coro final]
[D7]Home, home on the [G]range,
where the deer and the antelope [D7]play;
where [G]seldom is [G7]heard a dis[C]couraging word,
and the [G]skies are [D7]not cloudy all [G]day.`
  },
  {
    slug: 'red-river-valley', titulo: 'Red River Valley', fuente: 'Tradicional (Norteamérica, hacia 1870)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/hrCK_EVjcZ0',
    tono: 'G', capo: 0, compas: 4, bpm: 84, patron: 'B_DUB_DU', ritmo: 'Country: bajo y rasgueo',
    consejos: ['G, G7, C y D7. La estrofa solo usa G y D7; el coro suma G7 → C.', 'En el patrón, B es el bajo del acorde y D-U el rasgueo: bum, chi-ca, bum, chi-ca.', 'Canta despacio: es una despedida.'],
    cifrado: `[Estrofa 1]
From this [G]valley they say you are going,
we will miss your bright eyes and sweet [D7]smile,
for they say you are taking the sunshine
that has brightened our pathway a [G]while.

[Coro]
Come and [G]sit by my side if you [G7]love me,
do not [C]hasten to bid me a[G]dieu,
but re[G]member the Red River [D7]Valley
and the cowboy who loved you so [G]true.

[Estrofa 2]
Won't you [G]think of the valley you're leaving?
Oh, how lonely, how sad it will [D7]be!
Oh, think of the fond heart you're breaking
and the grief you are causing to [G]me.

[Coro]
Come and [G]sit by my side if you [G7]love me,
do not [C]hasten to bid me a[G]dieu,
but re[G]member the Red River [D7]Valley
and the cowboy who loved you so [G]true.

[Estrofa 3]
As you [G]go to your home by the ocean,
may you never forget those sweet [D7]hours
that we spent in the Red River Valley
and the love we exchanged mid the [G]flowers.

[Coro final]
Come and [G]sit by my side if you [G7]love me,
do not [C]hasten to bid me a[G]dieu,
but re[G]member the Red River [D7]Valley
and the cowboy who loved you so [G]true.`
  },
  {
    slug: 'auld-lang-syne', titulo: 'Auld Lang Syne', fuente: 'Robert Burns (1788) · melodía tradicional escocesa', idioma: 'en', tema: 'fiesta', nivel: 2,
    video: 'https://youtu.be/i_eoiRvdp-A',
    tono: 'G', capo: 0, compas: 4, bpm: 72, patron: 'D_D_DUDU', ritmo: 'Lento y abrazado: se canta en ronda al terminar el año',
    consejos: ['G, D7 y C. El verso empieza con «Should» antes del primer golpe: el acorde cae en «auld».', 'Está en escocés: «auld lang syne» es «hace mucho tiempo»; «a cup o’ kindness», un brindis por los amigos.', 'En el último coro todos se toman de las manos cruzadas: baja el rasgueo y deja que canten.'],
    cifrado: `[Estrofa 1]
Should [G]auld acquaintance [D7]be forgot,
and [G]never brought to [C]mind?
Should [G]auld acquaintance [D7]be forgot,
and [C]auld [D7]lang [G]syne?

[Coro]
For [G]auld lang syne, my [D7]dear,
for [G]auld lang [C]syne,
we'll [G]tak a cup o' [D7]kindness yet,
for [C]auld [D7]lang [G]syne.

[Estrofa 2]
And [G]surely ye'll be [D7]your pint-stowp,
and [G]surely I'll be [C]mine!
And [G]we'll tak a cup o' [D7]kindness yet,
for [C]auld [D7]lang [G]syne.

[Estrofa 3]
We [G]twa hae run a[D7]bout the braes,
and [G]pou'd the gowans [C]fine;
but [G]we've wander'd mony a [D7]weary fit,
sin' [C]auld [D7]lang [G]syne.

[Estrofa 4]
We [G]twa hae paidl'd [D7]in the burn,
frae [G]morning sun till [C]dine;
but [G]seas between us [D7]braid hae roar'd
sin' [C]auld [D7]lang [G]syne.

[Estrofa 5]
And [G]there's a hand, my [D7]trusty fiere!
And [G]gie's a hand o' [C]thine!
And [G]we'll tak a right gude-[D7]willie waught,
for [C]auld [D7]lang [G]syne.

[Coro final]
For [G]auld lang syne, my [D7]dear,
for [G]auld lang [C]syne,
we'll [G]tak a cup o' [D7]kindness yet,
for [C]auld [D7]lang [G]syne.`
  },
  {
    slug: 'jingle-bells', titulo: 'Jingle Bells', fuente: 'James Lord Pierpont (1857)', idioma: 'en', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/eZrjtdRkwDA',
    tono: 'G', capo: 0, compas: 4, bpm: 112, patron: 'D_DUD_DU', ritmo: 'Trote de caballo, con cascabeles',
    consejos: ['G, C, D7 y A7. A7 aparece una sola vez en cada coro, en «one-horse open sleigh, hey!».', 'La estrofa termina en D7 («tonight») para lanzar el coro: no vuelvas a G ahí.', 'Si tienes cascabeles, que alguien los toque en los golpes abajo.'],
    cifrado: `[Estrofa 1]
Dashing [G]through the snow
in a one-horse open [C]sleigh,
o'er the fields we [D7]go,
laughing all the [G]way;
bells on bobtail [G]ring,
making spirits [C]bright;
what fun it is to [D7]ride and sing
a sleighing song tonight! Oh!

[Coro]
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!

[Estrofa 2]
A day or [G]two ago
I thought I'd take a [C]ride,
and soon Miss Fanny [D7]Bright
was seated by my [G]side;
the horse was lean and [G]lank,
misfortune seemed his [C]lot;
he got into a [D7]drifted bank,
and we, we got upsot! Oh!

[Coro]
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!

[Estrofa 3]
Now the ground is [G]white,
go it while you're [C]young;
take the girls to[D7]night
and sing this sleighing [G]song;
just get a bobtailed [G]bay,
two-forty as his [C]speed,
hitch him to an [D7]open sleigh
and crack! you'll take the lead! Oh!

[Coro final]
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [A7]one-horse open [D7]sleigh, hey!
[G]Jingle bells, jingle bells,
jingle all the way!
[C]Oh, what fun it [G]is to ride
in a [D7]one-horse open [G]sleigh!`
  },
  {
    slug: 'joy-to-the-world', titulo: 'Joy to the World', fuente: 'Isaac Watts (1719) · melodía «Antioch», arreglo de Lowell Mason (1839)', idioma: 'en', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/w4ksf-MWSwY',
    tono: 'D', capo: 0, compas: 4, bpm: 84, patron: 'D_D_D_DU', ritmo: 'Solemne y alegre, como campanas',
    consejos: ['D, G y A7. La primera frase es una escala que baja: un acorde por palabra fuerte (Joy, world, Lord, come).', 'El final de cada estrofa repite la última frase tres veces: la tercera es la que cierra con A7 → D.', 'Si A7 te cuesta, usa A.'],
    cifrado: `[Estrofa 1]
[D]Joy to the [G]world! The [A7]Lord is [D]come;
let [G]earth re[A7]ceive her [D]King;
let every heart prepare him room,
and heaven and nature sing,
and [A7]heaven and nature sing,
and [D]heaven, and [G]heaven, and [D]na[A7]ture [D]sing.

[Estrofa 2]
[D]Joy to the [G]earth! The [A7]Savior [D]reigns;
let [G]men their [A7]songs em[D]ploy;
while fields and floods, rocks, hills, and plains
repeat the sounding joy,
re[A7]peat the sounding joy,
re[D]peat, re[G]peat the [D]sound[A7]ing [D]joy.

[Estrofa 3]
[D]No more let [G]sins and [A7]sorrows [D]grow,
nor [G]thorns in[A7]fest the [D]ground;
he comes to make his blessings flow
far as the curse is found,
far [A7]as the curse is found,
far [D]as, far [G]as the [D]curse [A7]is [D]found.

[Estrofa 4]
[D]He rules the [G]world with [A7]truth and [D]grace,
and [G]makes the [A7]nations [D]prove
the glories of his righteousness,
and wonders of his love,
and [A7]wonders of his love,
and [D]wonders, [G]wonders [D]of [A7]his [D]love.`
  },
  {
    slug: 'we-wish-you-a-merry-christmas', titulo: 'We Wish You a Merry Christmas', fuente: 'Villancico tradicional (Inglaterra, Oeste del país)', idioma: 'en', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/SNXWtunvyjg',
    tono: 'G', capo: 0, compas: 3, bpm: 108, compasesPorLinea: 2, patron: 'D_DUDU', ritmo: 'Vals rápido y alegre',
    consejos: ['G, C, A7, D7, B7 y Em: la frase sube de acorde en acorde y cierra en G.', 'B7 → Em es el cambio nuevo: el dedo 2 de B7 se queda casi donde está para Em.', 'Si un acorde no te sale aún, toca solo el bajo de esa cuerda y sigue.'],
    cifrado: `[Coro]
We [G]wish you a merry [C]Christmas,
we [A7]wish you a merry [D7]Christmas,
we [B7]wish you a merry [Em]Christmas
and a [C]happy [D7]new [G]year.

[Estribillo]
Good [D7]tidings we bring
to [G]you and your kin;
good [D7]tidings for Christmas
and a [C]happy [D7]new [G]year.

[Estrofa 1]
Oh, [G]bring us a figgy [C]pudding,
oh, [A7]bring us a figgy [D7]pudding,
oh, [B7]bring us a figgy [Em]pudding
and a [C]cup of [D7]good [G]cheer.

[Estribillo]
Good [D7]tidings we bring
to [G]you and your kin;
good [D7]tidings for Christmas
and a [C]happy [D7]new [G]year.

[Estrofa 2]
We [G]won't go until we [C]get some,
we [A7]won't go until we [D7]get some,
we [B7]won't go until we [Em]get some,
so [C]bring some [D7]out [G]here.

[Coro final]
We [G]wish you a merry [C]Christmas,
we [A7]wish you a merry [D7]Christmas,
we [B7]wish you a merry [Em]Christmas
and a [C]happy [D7]new [G]year.`
  },
  {
    slug: 'down-by-the-riverside', titulo: 'Down by the Riverside', fuente: 'Espiritual afroamericano tradicional (publicado en 1918)', idioma: 'en', tema: 'espiritual', nivel: 2,
    video: 'https://youtu.be/nQ1gHm8v3ek',
    tono: 'G', capo: 0, compas: 4, bpm: 104, patron: 'D_DUD_DU', ritmo: 'Con ánimo, palmas en 2 y 4',
    consejos: ['G, D7 y C. La estrofa casi entera es G; D7 llega en el segundo «riverside».', 'El coro empieza en C: «I ain’t gonna study war no more».', 'Inventa estrofas con lo que dejas a la orilla del río: es canción de grupo.'],
    cifrado: `[Estrofa 1]
Gonna lay [G]down my burden, down by the riverside,
down by the [D7]riverside, down by the [G]riverside;
gonna lay down my burden, down by the riverside,
[D7]ain't gonna study war no [G]more.

[Coro]
I ain't gonna [C]study war no more,
[G]ain't gonna study war no more,
[D7]ain't gonna study war no [G]more;
I ain't gonna [C]study war no more,
[G]ain't gonna study war no more,
[D7]ain't gonna study war no [G]more.

[Estrofa 2]
Gonna lay [G]down my sword and shield, down by the riverside,
down by the [D7]riverside, down by the [G]riverside;
gonna lay down my sword and shield, down by the riverside,
[D7]ain't gonna study war no [G]more.

[Coro]
I ain't gonna [C]study war no more,
[G]ain't gonna study war no more,
[D7]ain't gonna study war no [G]more;
I ain't gonna [C]study war no more,
[G]ain't gonna study war no more,
[D7]ain't gonna study war no [G]more.

[Estrofa 3]
Gonna put [G]on my long white robe, down by the riverside,
down by the [D7]riverside, down by the [G]riverside;
gonna put on my long white robe, down by the riverside,
[D7]ain't gonna study war no [G]more.

[Coro final]
I ain't gonna [C]study war no more,
[G]ain't gonna study war no more,
[D7]ain't gonna study war no [G]more;
I ain't gonna [C]study war no more,
[G]ain't gonna study war no more,
[D7]ain't gonna study war no [G]more.`
  },
  {
    slug: 'beautiful-dreamer', titulo: 'Beautiful Dreamer', fuente: 'Stephen Foster (1864)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/SENxN_khaDE',
    tono: 'C', capo: 0, compas: 3, bpm: 72, compasesPorLinea: 2, patron: 'B_R_R_', ritmo: 'Serenata lenta, mecida',
    consejos: ['C, Am, Dm, G7, D7, G, C7 y F: la canción más rica en acordes de esta tanda.', 'Dm → G7 → C se repite en las dos primeras frases: apréndelo como un solo movimiento.', 'F puede ser la forma pequeña de cuatro cuerdas. C7 en «gone» prepara a F.'],
    cifrado: `[Estrofa 1]
Beautiful [C]dreamer, wake unto [Am]me,
[Dm]starlight and [G7]dewdrops are waiting for [C]thee;
sounds of the rude world heard in the [Am]day,
[Dm]lulled by the [G7]moonlight have all passed a[C]way!
Beautiful [G7]dreamer, queen of my [C]song,
list while I [D7]woo thee with soft melo[G]dy;[G7]
[C]gone are the [C7]cares of [F]life's busy throng,
[C]beautiful [G7]dreamer, a[C]wake unto me!
[C]Beautiful [G7]dreamer, a[C]wake unto me!

[Estrofa 2]
Beautiful [C]dreamer, out on the [Am]sea
[Dm]mermaids are [G7]chaunting the wild Lore[C]lei;
over the streamlet vapors are [Am]borne,
[Dm]waiting to [G7]fade at the bright coming [C]morn.
Beautiful [G7]dreamer, beam on my [C]heart,
e'en as the [D7]morn on the streamlet and [G]sea;[G7]
[C]then will all [C7]clouds of [F]sorrow depart,
[C]beautiful [G7]dreamer, a[C]wake unto me!
[C]Beautiful [G7]dreamer, a[C]wake unto me!`
  },
  {
    slug: 'hard-times-come-again-no-more', titulo: 'Hard Times Come Again No More', fuente: 'Stephen Foster (1854)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/5Fddr0CTflQ',
    tono: 'D', capo: 0, compas: 4, bpm: 66, patron: 'D_D_D_DU', ritmo: 'Lento, como un himno',
    consejos: ['D, G, Em y A7. Cada frase sale de D, pasa por G y vuelve a D.', 'En el coro, «hard times, hard times» se canta largo: deja sonar el acorde.', 'Es una canción sobre los que sufren: tócala con calma, sin adornos.'],
    cifrado: `[Estrofa 1]
Let us [D]pause in life's [G]pleasures and [D]count its many tears,
while we [D]all sup [Em]sorrow [A7]with the poor;
there's a [D]song that will [G]linger for[D]ever in our ears;
oh, [D]hard times, [A7]come again no [D]more.

[Coro]
'Tis the [D]song, the [G]sigh of the [D]weary;
hard times, hard times, [A7]come again no more:
many [D]days you have [G]lingered a[D]round my cabin door;
oh, [D]hard times, [A7]come again no [D]more.

[Estrofa 2]
While we [D]seek mirth and [G]beauty and [D]music light and gay,
there are [D]frail forms [Em]fainting [A7]at the door;
though their [D]voices are [G]silent, their [D]pleading looks will say,
oh, [D]hard times, [A7]come again no [D]more.

[Coro]
'Tis the [D]song, the [G]sigh of the [D]weary;
hard times, hard times, [A7]come again no more:
many [D]days you have [G]lingered a[D]round my cabin door;
oh, [D]hard times, [A7]come again no [D]more.

[Estrofa 3]
'Tis a [D]sigh that is [G]wafted a[D]cross the troubled wave,
'tis a [D]wail that is [Em]heard up[A7]on the shore,
'tis a [D]dirge that is [G]murmured a[D]round the lowly grave:
oh, [D]hard times, [A7]come again no [D]more.

[Coro final]
'Tis the [D]song, the [G]sigh of the [D]weary;
hard times, hard times, [A7]come again no more:
many [D]days you have [G]lingered a[D]round my cabin door;
oh, [D]hard times, [A7]come again no [D]more.`
  },
  {
    slug: 'scarborough-fair', titulo: 'Scarborough Fair', fuente: 'Balada tradicional inglesa (letra y melodía de tradición oral)', idioma: 'en', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/kGteFmYgNKM',
    tono: 'Am', capo: 0, compas: 3, bpm: 84, patron: 'D_DUDU', ritmo: 'Vals lento y antiguo',
    consejos: ['Am, G, C y D: cuatro acordes del nivel 1. El D mayor le da su color antiguo (modo dórico).', 'Arpegia en vez de rasguear: pulgar en el bajo y luego las tres cuerdas agudas, una por tiempo.', 'Es la letra tradicional; no es el arreglo de Simon & Garfunkel, que tiene partes propias.'],
    cifrado: `[Estrofa 1]
Are you [Am]going to [G]Scarborough [Am]Fair?
[C]Parsley, [Am]sage, rose[D]mary and [Am]thyme;
remember [C]me to one who lives [G]there,
[Am]she once was a [G]true love of [Am]mine.

[Estrofa 2]
Tell her to [Am]make me a [G]cambric [Am]shirt,
[C]parsley, [Am]sage, rose[D]mary and [Am]thyme,
without no [C]seams nor needle[G]work,
[Am]then she'll be a [G]true love of [Am]mine.

[Estrofa 3]
Tell her to [Am]wash it in [G]yonder [Am]well,
[C]parsley, [Am]sage, rose[D]mary and [Am]thyme,
where never sprung [C]water nor rain ever [G]fell,
[Am]and then she'll be a [G]true love of [Am]mine.

[Estrofa 4]
Tell her to [Am]find me an [G]acre of [Am]land,
[C]parsley, [Am]sage, rose[D]mary and [Am]thyme,
between the salt [C]water and the sea [G]strand,
[Am]then she'll be a [G]true love of [Am]mine.

[Estrofa 5]
Tell her to [Am]reap it with a [G]sickle of [Am]leather,
[C]parsley, [Am]sage, rose[D]mary and [Am]thyme,
and gather it [C]all in a bunch of [G]heather,
[Am]then she'll be a [G]true love of [Am]mine.`
  },
  {
    slug: 'the-water-is-wide', titulo: 'The Water Is Wide', fuente: 'Tradicional (Inglaterra y Escocia; versión publicada por Cecil Sharp, 1906)', idioma: 'en', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/VCR0MllrO-4',
    tono: 'G', capo: 0, compas: 4, bpm: 66, patron: 'D_D_DUDU', ritmo: 'Balada lenta',
    consejos: ['G, Em, C, Am y D: todos del nivel 1.', 'G → Em es un cambio corto: solo cambian dos dedos.', 'Canta largo cada final de verso y deja sonar el acorde un compás entero.'],
    cifrado: `[Estrofa 1]
The [G]water is [Em]wide, I [C]cannot get [G]o'er,
and [Em]neither [Am]have I [D]wings to fly;
[G]give me a [Em]boat that can [C]carry [G]two,
and [Em]both shall [C]row, my [D]love and [G]I.

[Estrofa 2]
A [G]ship there [Em]is and she [C]sails the [G]sea,
she's [Em]loaded [Am]deep as [D]deep can be,
but [G]not so [Em]deep as the [C]love I'm [G]in;
I [Em]know not [C]if I [D]sink or [G]swim.

[Estrofa 3]
I [G]leaned my [Em]back a[C]gainst an [G]oak,
thinking [Em]it was a [Am]trusty [D]tree,
but [G]first it [Em]bent and [C]then it [G]broke;
so [Em]did my [C]love prove [D]false to [G]me.

[Estrofa 4]
O [G]love is [Em]handsome and [C]love is [G]fine,
and [Em]gay as a [Am]jewel when [D]first it's new,
but [G]love grows [Em]old and [C]waxes [G]cold,
and [Em]fades a[C]way like the [D]morning [G]dew.`
  },
  {
    slug: 'silent-night', titulo: 'Silent Night', fuente: 'Franz Gruber y Joseph Mohr (1818) · versión inglesa de John Freeman Young (1859)', idioma: 'en', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/Ez9BT-yoDZc',
    tono: 'G', capo: 0, compas: 3, bpm: 66, patron: 'D_DUDU', ritmo: 'Vals lento',
    consejos: ['Es «Noche de paz» en inglés, con los mismos acordes: G, D7 y C.', 'Toca suave; un solo golpe abajo por compás también funciona.', 'El cambio C → G de la mitad de la estrofa se repite dos veces seguidas.'],
    cifrado: `[Estrofa 1]
[G]Silent night, holy night!
[D7]All is calm, [G]all is bright
[C]round yon virgin [G]mother and child.
[C]Holy infant so [G]tender and mild,
[D7]sleep in heavenly [G]peace,
[G]sleep in [D7]heavenly [G]peace.

[Estrofa 2]
[G]Silent night, holy night!
[D7]Shepherds quake [G]at the sight;
[C]glories stream from [G]heaven afar,
[C]heavenly hosts sing [G]alleluia!
[D7]Christ the Savior is [G]born!
[G]Christ the [D7]Savior is [G]born!

[Estrofa 3]
[G]Silent night, holy night!
[D7]Son of God, [G]love's pure light
[C]radiant beams from thy [G]holy face
[C]with the dawn of re[G]deeming grace,
[D7]Jesus, Lord, at thy [G]birth,
[G]Jesus, [D7]Lord, at thy [G]birth.`
  },
  {
    slug: 'greensleeves', titulo: 'Greensleeves', fuente: 'Balada tradicional inglesa (registrada en 1580)', idioma: 'en', tema: 'folclor', nivel: 1,
    video: 'https://youtu.be/gNaZFmyycA4',
    tono: 'Am', capo: 0, compas: 6, bpm: 50, patron: 'D__DUU', ritmo: '6/8 lento, como una danza antigua',
    consejos: ['Am, G, E y C: todos del nivel 1. El E mayor (no Em) es el que le da el sabor antiguo.', 'Prueba arpegiar: pulgar en el bajo y tres cuerdas agudas, una por corchea.', 'Cada frase termina en E: deja que quede en el aire antes de volver a Am.'],
    cifrado: `[Estrofa 1]
A[Am]las, my [G]love, you [Am]do me [E]wrong
to [Am]cast me [G]off dis[Am]courteous[E]ly;
and [Am]I have [G]loved [Am]you so [E]long,
de[Am]lighting [E]in your [Am]company.

[Coro]
[C]Greensleeves was [G]all my [Am]joy,
and [E]Greensleeves was my de[E]light;
[C]Greensleeves was my [G]heart of [Am]gold,
and [Am]who but my [E]lady [Am]Greensleeves?

[Estrofa 2]
I [Am]have been [G]ready [Am]at your [E]hand
to [Am]grant what[G]ever [Am]you would [E]crave;
I [Am]have both [G]wagèd [Am]life and [E]land,
your [Am]love and [E]good will for to [Am]have.

[Coro]
[C]Greensleeves was [G]all my [Am]joy,
and [E]Greensleeves was my de[E]light;
[C]Greensleeves was my [G]heart of [Am]gold,
and [Am]who but my [E]lady [Am]Greensleeves?

[Estrofa 3]
Green[Am]sleeves, now [G]farewell, a[Am]dieu,
God [Am]I pray [G]to [Am]prosper [E]thee;
for [Am]I am [G]still thy [Am]lover [E]true,
come [Am]once a[E]gain and [Am]love me.

[Coro final]
[C]Greensleeves was [G]all my [Am]joy,
and [E]Greensleeves was my de[E]light;
[C]Greensleeves was my [G]heart of [Am]gold,
and [Am]who but my [E]lady [Am]Greensleeves?`
  },
  {
    slug: 'the-wild-rover', titulo: 'The Wild Rover', fuente: 'Tradicional (Irlanda y Escocia, siglo XIX)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/oDgyPD-HCsw',
    tono: 'G', capo: 0, compas: 3, bpm: 104, patron: 'B_R_R_', ritmo: 'Vals de taberna: bum, chi, chi',
    consejos: ['G, C y D7. Cada estrofa va G → C, G → D7 → G.', 'En el coro, después de «no, nay, never» se dan cuatro palmadas: para el rasgueo y que suenen.', 'Es una canción de arrepentimiento con humor: el último verso promete portarse bien.'],
    cifrado: `[Estrofa 1]
I've been a wild [G]rover for many a [C]year,
and I [G]spent all my [D7]money on whiskey and [G]beer,
but now I'm re[G]turning with gold in great [C]store,
and I [G]never will [D7]play the wild rover no [G]more.

[Coro]
And it's [D7]no, nay, never,
[G]no, nay, never, no [C]more,
will I [G]play the wild [C]rover,
no [D7]never, no [G]more.

[Estrofa 2]
I went to an [G]alehouse I used to fre[C]quent,
and I [G]told the land[D7]lady my money was [G]spent.
I asked her for [G]credit, she answered me “[C]Nay!
Such a [G]custom as [D7]yours I could have any [G]day.”

[Coro]
And it's [D7]no, nay, never,
[G]no, nay, never, no [C]more,
will I [G]play the wild [C]rover,
no [D7]never, no [G]more.

[Estrofa 3]
I took from my [G]pocket ten sovereigns [C]bright,
and the [G]landlady's [D7]eyes opened wide with de[G]light.
She said, “I have [G]whiskeys and wines of the [C]best,
and the [G]words that I [D7]spoke were only in [G]jest.”

[Coro]
And it's [D7]no, nay, never,
[G]no, nay, never, no [C]more,
will I [G]play the wild [C]rover,
no [D7]never, no [G]more.

[Estrofa 4]
I'll go home to my [G]parents, confess what I've [C]done,
and I'll [G]ask them to [D7]pardon their prodigal [G]son;
and if they for[G]give me, as oft-times be[C]fore,
sure I [G]never will [D7]play the wild rover no [G]more.

[Coro final]
And it's [D7]no, nay, never,
[G]no, nay, never, no [C]more,
will I [G]play the wild [C]rover,
no [D7]never, no [G]more.`
  },
  {
    slug: 'coming-round-the-mountain', titulo: 'She\'ll Be Coming \'Round the Mountain', fuente: 'Tradicional (Estados Unidos, siglo XIX)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/CeXXT2MRlv8',
    tono: 'G', capo: 0, compas: 4, bpm: 108, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos, como un tren',
    consejos: ['G, D7, G7 y C. D7 llega al final del segundo verso; G7 → C, en el tercero.', 'Cada estrofa cambia solo unas palabras: inventa más con tu grupo.', 'Puedes cantar «yee-haw» o hacer un gesto al final de cada verso, como en el campamento.'],
    cifrado: `[Estrofa 1]
She'll be coming 'round the [G]mountain when she comes,
she'll be coming 'round the mountain when she [D7]comes,
she'll be coming 'round the [G]mountain, she'll be [G7]coming 'round the [C]mountain,
she'll be [D7]coming 'round the mountain when she [G]comes.

[Estrofa 2]
She'll be driving six white [G]horses when she comes,
she'll be driving six white horses when she [D7]comes,
she'll be driving six white [G]horses, she'll be [G7]driving six white [C]horses,
she'll be [D7]driving six white horses when she [G]comes.

[Estrofa 3]
Oh, we'll all go out to [G]meet her when she comes,
oh, we'll all go out to meet her when she [D7]comes,
oh, we'll all go out to [G]meet her, oh, we'll [G7]all go out to [C]meet her,
oh, we'll [D7]all go out to meet her when she [G]comes.

[Estrofa 4]
She'll be wearing red pa[G]jamas when she comes,
she'll be wearing red pajamas when she [D7]comes,
she'll be wearing red pa[G]jamas, she'll be [G7]wearing red pa[C]jamas,
she'll be [D7]wearing red pajamas when she [G]comes.

[Estrofa 5]
Oh, we'll all have chicken and [G]dumplings when she comes,
oh, we'll all have chicken and dumplings when she [D7]comes,
oh, we'll all have chicken and [G]dumplings, oh, we'll [G7]all have chicken and [C]dumplings,
oh, we'll [D7]all have chicken and dumplings when she [G]comes.`
  },
  {
    slug: 'shenandoah', titulo: 'Shenandoah', fuente: 'Saloma tradicional (EE. UU., siglo XIX)', idioma: 'en', tema: 'mar', nivel: 1,
    video: 'https://youtu.be/khxx3sCVhtE',
    tono: 'G', capo: 0, compas: 4, bpm: 66, patron: 'D_D_D_D_', ritmo: 'Lenta y amplia, como un río',
    consejos: ['G, C, Em y D: cuatro acordes del nivel 1.', 'Los marineros la cantaban jalando el ancla: no la apures y alarga «away».', 'El último verso baja despacio a G en «Missouri»: deja sonar ese acorde.'],
    cifrado: `[Estrofa 1]
Oh, Shenan[G]doah, I [C]long to [G]see you,
a[Em]way, you [C]rolling [G]river.
Oh, Shenan[Em]doah, I [C]long to [G]see you,
a[D]way, I'm [G]bound a[Em]way
'cross the [C]wide Mis[D]sou[G]ri.

[Estrofa 2]
Oh, Shenan[G]doah, I [C]love your [G]daughter,
a[Em]way, you [C]rolling [G]river.
For her I'd [Em]cross your [C]roaming [G]waters,
a[D]way, I'm [G]bound a[Em]way
'cross the [C]wide Mis[D]sou[G]ri.

[Estrofa 3]
'Tis seven [G]long years [C]since last I [G]saw you,
a[Em]way, you [C]rolling [G]river.
'Tis seven [Em]long years [C]since last I [G]saw you,
a[D]way, I'm [G]bound a[Em]way
'cross the [C]wide Mis[D]sou[G]ri.

[Estrofa 4]
Oh, Shenan[G]doah, I'm [C]bound to [G]leave you,
a[Em]way, you [C]rolling [G]river.
Oh, Shenan[Em]doah, I'll [C]not de[G]ceive you,
a[D]way, I'm [G]bound a[Em]way
'cross the [C]wide Mis[D]sou[G]ri.`
  },
  {
    slug: 'o-come-all-ye-faithful', titulo: 'O Come, All Ye Faithful', fuente: 'John Francis Wade (hacia 1743), versión inglesa de Frederick Oakeley (1841)', idioma: 'en', tema: 'navidad', nivel: 1,
    video: 'https://youtu.be/FPteDfK9W2c',
    tono: 'G', capo: 0, compas: 4, bpm: 84, patron: 'D_D_D_DU', ritmo: 'Solemne, en cuatro',
    consejos: ['G, D, C, Em y A, todos del nivel 1. La A aparece en «to Bethlehem», donde la melodía sube.', 'Es el «Adeste fideles»: en español se canta como «Venid, fieles todos».', 'El coro crece tres veces: toca más fuerte en cada «O come, let us adore him».'],
    cifrado: `[Estrofa 1]
O [G]come, all ye [D]faithful, [G]joyful [C]and tri[D]umphant,
O [Em]come ye, O [D]come [A]ye to [D]Bethlehem;
[G]come and be[D]hold him, [G]born the [C]King of [D]angels:

[Coro]
O [G]come, let us a[D]dore him, O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [D]him, [G]Christ [D]the [G]Lord.

[Estrofa 2]
[G]God of [D]God, [G]Light of [C]Light,
lo, he ab[Em]hors not the [D]Vir[A]gin's [D]womb;
[G]very [D]God, be[G]gotten, [C]not cre[D]ated:

[Coro]
O [G]come, let us a[D]dore him, O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [D]him, [G]Christ [D]the [G]Lord.

[Estrofa 3]
[G]Sing, choirs of [D]angels, [G]sing in [C]exul[D]tation,
[Em]sing, all ye [D]citizens [A]of heav'n a[D]bove!
[G]Glory to [D]God [G]in [C]the [D]highest:

[Coro]
O [G]come, let us a[D]dore him, O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [D]him, [G]Christ [D]the [G]Lord.

[Estrofa 4]
[G]Yea, Lord, we [D]greet thee, [G]born this [C]happy [D]morning;
[Em]Jesus, to [D]thee be [A]glory [D]giv'n;
[G]Word of the [D]Father, [G]now in [C]flesh ap[D]pearing:

[Coro final]
O [G]come, let us a[D]dore him, O [G]come, let us a[D]dore him,
O [G]come, let us a[C]dore [D]him, [G]Christ [D]the [G]Lord.`
  },
  {
    slug: 'hark-the-herald-angels-sing', titulo: 'Hark! The Herald Angels Sing', fuente: 'Charles Wesley (1739); música de Felix Mendelssohn (1840) adaptada por W. H. Cummings (1855)', idioma: 'en', tema: 'navidad', nivel: 1,
    video: 'https://youtu.be/Ob3AtxjgJZo',
    tono: 'G', capo: 0, compas: 4, bpm: 96, patron: 'D_D_D_DU', ritmo: 'Alegre y firme, en cuatro',
    consejos: ['G, D, C, Em, A y Am: todo del nivel 1.', 'En “Joyful, all ye nations, rise” la canción pasa a D con A: es el momento más brillante.', 'El estribillo se repite al final de cada estrofa: es la parte que todos cantan.'],
    cifrado: `[Estrofa 1]
Hark! the [G]herald angels [D]sing,
“[G]Glory [C]to the [G]newborn [D]King;
[G]peace on [Em]earth and [A]mercy [D]mild,
[G]God and [A]sinners recon[D]ciled!”
[D]Joyful, all ye nations [A]rise,
[D]join the triumph [A]of the [D]skies;
with th'an[C]gelic [Am]host pro[D]claim,
“[G]Christ is [C]born in [D]Bethle[G]hem!”
Hark! the [C]herald [Am]angels [D]sing,
“[G]Glory [C]to the [D]newborn [G]King!”

[Estrofa 2]
Christ, by [G]highest heav'n a[D]dored,
[G]Christ, the [C]ever[G]lasting [D]Lord!
[G]Late in [Em]time be[A]hold him [D]come,
[G]offspring [A]of a virgin's [D]womb.
[D]Veiled in flesh the Godhead [A]see;
[D]hail th'incarnate [A]Dei[D]ty,
pleased as [C]man with [Am]men to [D]dwell,
[G]Jesus, [C]our Em[D]manu[G]el.
Hark! the [C]herald [Am]angels [D]sing,
“[G]Glory [C]to the [D]newborn [G]King!”

[Estrofa 3]
Hail the [G]heav'n-born Prince of [D]Peace!
[G]Hail the [C]Sun of [G]Righteous[D]ness!
[G]Light and [Em]life to [A]all he [D]brings,
[G]ris'n with [A]healing in his [D]wings.
[D]Mild he lays his glory [A]by,
[D]born that man no [A]more may [D]die,
born to [C]raise the [Am]sons of [D]earth,
[G]born to [C]give them [D]second [G]birth.
Hark! the [C]herald [Am]angels [D]sing,
“[G]Glory [C]to the [D]newborn [G]King!”`
  },
  {
    slug: 'god-rest-ye-merry-gentlemen', titulo: 'God Rest Ye Merry, Gentlemen', fuente: 'Villancico tradicional inglés (siglo XVIII)', idioma: 'en', tema: 'navidad', nivel: 2,
    video: 'https://youtu.be/07CSu_IgL5A',
    tono: 'Em', capo: 0, compas: 4, bpm: 100, patron: 'D_D_D_DU', ritmo: 'En cuatro, con paso de villancico antiguo',
    consejos: ['Em, C, B7, Am, G y D. B7 es el único acorde del nivel 2: cae al final de la primera y la segunda frase.', 'Está en menor, pero el estribillo “tidings of comfort and joy” se abre a G: marca ese cambio.', '“God rest ye merry” quiere decir “Dios os guarde alegres”, no “descansen”.'],
    cifrado: `[Estrofa 1]
God [Em]rest ye merry, gentlemen, let [C]nothing you dis[B7]may;
re[Em]member Christ our Saviour was [C]born on Christmas [B7]Day,
to [Am]save us all from [G]Satan's power when [Em]we were gone a[D]stray.
O [G]tidings of [Em]comfort and [B7]joy, comfort and joy;
O [G]tidings of [Em]comfort [B7]and [Em]joy.

[Estrofa 2]
In [Em]Bethlehem, in Israel, this [C]blessed babe was [B7]born,
and [Em]laid within a manger upon [C]this blessed [B7]morn;
the [Am]which his mother [G]Mary did [Em]nothing take in [D]scorn.
O [G]tidings of [Em]comfort and [B7]joy, comfort and joy;
O [G]tidings of [Em]comfort [B7]and [Em]joy.

[Estrofa 3]
From [Em]God our heavenly Father a [C]blessed angel [B7]came,
and [Em]unto certain shepherds brought [C]tidings of the [B7]same,
how [Am]that in Bethlehem [G]was born the [Em]Son of God by [D]name.
O [G]tidings of [Em]comfort and [B7]joy, comfort and joy;
O [G]tidings of [Em]comfort [B7]and [Em]joy.

[Estrofa 4]
“Fear [Em]not”, then said the angel, “let [C]nothing you af[B7]fright;
this [Em]day is born a Saviour of a [C]pure virgin [B7]bright,
to [Am]free all those who [G]trust in him from [Em]Satan's power and [D]might.”
O [G]tidings of [Em]comfort and [B7]joy, comfort and joy;
O [G]tidings of [Em]comfort [B7]and [Em]joy.

[Estrofa 5]
The [Em]shepherds at those tidings re[C]joicèd much in [B7]mind,
and [Em]left their flocks a-feeding in [C]tempest, storm and [B7]wind,
and [Am]went to Bethlehem [G]straightway this [Em]blessed babe to [D]find.
O [G]tidings of [Em]comfort and [B7]joy, comfort and joy;
O [G]tidings of [Em]comfort [B7]and [Em]joy.

[Estrofa 6]
Now [Em]to the Lord sing praises, all [C]you within this [B7]place,
and [Em]with true love and brotherhood each [C]other now em[B7]brace;
this [Am]holy tide of [G]Christmas all [Em]other doth de[D]face.
O [G]tidings of [Em]comfort and [B7]joy, comfort and joy;
O [G]tidings of [Em]comfort [B7]and [Em]joy.`
  },
  {
    slug: 'nobody-knows-the-trouble', titulo: "Nobody Knows the Trouble I've Seen", fuente: 'Espiritual tradicional (EE. UU.; publicado en «Slave Songs of the United States», 1867)', idioma: 'en', tema: 'espiritual', nivel: 2,
    video: 'https://youtu.be/O977l4bkv-U',
    tono: 'G', capo: 0, compas: 4, bpm: 72, patron: 'D_D_D_DU', ritmo: 'Lenta, con peso en cada tiempo',
    consejos: ['G, C y D7. C cae en «trouble» y en «sometimes»; D7 en «Jesus» y en «Lord».', 'Es un espiritual: el coro se canta entre todos y las estrofas las dice una sola voz.', 'En «glory, hallelujah» la voz sube: deja que la guitarra la sostenga sin apurar.'],
    cifrado: `[Coro]
[G]Nobody knows the [C]trouble I've [G]seen,
nobody knows but [D7]Jesus;
[G]nobody knows the [C]trouble I've [G]seen,
[D7]glory, halle[G]lujah!

[Estrofa 1]
[G]Sometimes I'm up, some[C]times I'm [G]down,
oh, yes, [D7]Lord;
[G]sometimes I'm almost [C]to the [G]ground,
[D7]oh, yes, [G]Lord.

[Coro]
[G]Nobody knows the [C]trouble I've [G]seen,
nobody knows but [D7]Jesus;
[G]nobody knows the [C]trouble I've [G]seen,
[D7]glory, halle[G]lujah!

[Estrofa 2]
[G]Although you see me [C]goin' a[G]long so,
oh, yes, [D7]Lord;
[G]I have my trials [C]here be[G]low,
[D7]oh, yes, [G]Lord.

[Coro final]
[G]Nobody knows the [C]trouble I've [G]seen,
nobody knows but [D7]Jesus;
[G]nobody knows the [C]trouble I've [G]seen,
[D7]glory, halle[G]lujah!`
  },
  {
    slug: 'leave-her-johnny', titulo: 'Leave Her, Johnny', fuente: 'Saloma tradicional (siglo XIX)', idioma: 'en', tema: 'mar', nivel: 2,
    video: 'https://youtu.be/8Fow61Zsn2s',
    tono: 'G', capo: 0, compas: 4, bpm: 80, patron: 'D_D_D_DU', ritmo: 'Pausada, de fin de viaje',
    consejos: ['G, C y D7. Las respuestas «leave her, Johnny, leave her» y «it’s time for us to leave her» son el coro: las canta todo el grupo.', 'Se cantaba al terminar el viaje, al bombear el barco por última vez: es cansada, no triste.', 'Una voz canta el primer y el tercer verso; el grupo responde los otros dos.'],
    cifrado: `[Estrofa 1]
Oh, the [G]times are hard and the [C]wages [G]low,
leave her, [D7]Johnny, leave [G]her;
I'll [G]pack my bag and [C]go be[G]low;
it's [D7]time for us to [G]leave her.

[Estrofa 2]
I [G]thought I heard the [C]Old Man [G]say,
leave her, [D7]Johnny, leave [G]her,
“To[G]morrow you will [C]get your [G]pay”;
it's [D7]time for us to [G]leave her.

[Estrofa 3]
The [G]rats have gone, and [C]we the [G]crew,
leave her, [D7]Johnny, leave [G]her;
it's [G]time, by God, that [C]we went [G]too;
it's [D7]time for us to [G]leave her.

[Estrofa 4]
Oh, the [G]sails are furled and our [C]work is [G]done,
leave her, [D7]Johnny, leave [G]her;
and [G]now on shore we'll [C]have our [G]fun;
it's [D7]time for us to [G]leave her.`
  },
  {
    slug: 'twinkle-twinkle-little-star', titulo: 'Twinkle, Twinkle, Little Star', fuente: 'Jane Taylor (1806), con la melodía tradicional francesa «Ah! vous dirai-je, maman» (1761)', idioma: 'en', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/yCjJyiqpAuU',
    tono: 'G', capo: 0, compas: 4, bpm: 88, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, tranquilos',
    consejos: ['G, C y D: tres acordes del nivel 1. Cambian cada dos tiempos.', 'La melodía es la misma del abecedario en inglés y de «Estrellita, ¿dónde estás?».', 'Jane Taylor escribió cinco estrofas: casi nadie conoce más que la primera.'],
    cifrado: `[Estrofa 1]
[G]Twinkle, twinkle, [C]little [G]star,
[C]how I [G]wonder [D]what you [G]are!
[G]Up a[C]bove the [G]world so [D]high,
[G]like a [C]diamond [G]in the [D]sky.
[G]Twinkle, twinkle, [C]little [G]star,
[C]how I [G]wonder [D]what you [G]are!

[Estrofa 2]
[G]When the blazing [C]sun is [G]gone,
[C]when he [G]nothing [D]shines up[G]on,
[G]then you [C]show your [G]little [D]light,
[G]twinkle, [C]twinkle, [G]all the [D]night.
[G]Twinkle, twinkle, [C]little [G]star,
[C]how I [G]wonder [D]what you [G]are!

[Estrofa 3]
[G]Then the traveller [C]in the [G]dark
[C]thanks you [G]for your [D]tiny [G]spark;
[G]he could [C]not see [G]which way to [D]go,
[G]if you [C]did not [G]twinkle [D]so.
[G]Twinkle, twinkle, [C]little [G]star,
[C]how I [G]wonder [D]what you [G]are!

[Estrofa 4]
[G]In the dark blue [C]sky you [G]keep,
[C]and often [G]through my [D]curtains [G]peep,
[G]for you [C]never [G]shut your [D]eye
[G]till the [C]sun is [G]in the [D]sky.
[G]Twinkle, twinkle, [C]little [G]star,
[C]how I [G]wonder [D]what you [G]are!

[Estrofa 5]
[G]As your bright and [C]tiny [G]spark
[C]lights the [G]traveller [D]in the [G]dark,
[G]though I [C]know not [G]what you [D]are,
[G]twinkle, [C]twinkle, [G]little [D]star.
[G]Twinkle, twinkle, [C]little [G]star,
[C]how I [G]wonder [D]what you [G]are!`
  },
  {
    slug: 'london-bridge', titulo: 'London Bridge Is Falling Down', fuente: 'Canción de ronda tradicional (Inglaterra, siglo XVIII)', idioma: 'en', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/pUu0FWlMpgk',
    tono: 'C', capo: 0, compas: 4, bpm: 104, patron: 'D_D_D_D_', ritmo: 'Ronda en cuatro, caminando',
    consejos: ['C y G7. Cada estrofa repite el mismo dibujo: C, G7, C, y G7 → C en «my fair lady».', 'Dos niños hacen el puente con los brazos y el resto pasa por debajo; en «my fair lady» el puente cae.', 'Cada estrofa propone una forma de arreglar el puente y la siguiente explica por qué no sirve.'],
    cifrado: `[Estrofa 1]
[C]London Bridge is falling down,
[G7]falling down, [C]falling down;
[C]London Bridge is falling down,
[G7]my fair [C]lady.

[Estrofa 2]
[C]Build it up with wood and clay,
[G7]wood and clay, [C]wood and clay;
[C]Build it up with wood and clay,
[G7]my fair [C]lady.

[Estrofa 3]
[C]Wood and clay will wash away,
[G7]wash away, [C]wash away;
[C]Wood and clay will wash away,
[G7]my fair [C]lady.

[Estrofa 4]
[C]Build it up with bricks and mortar,
[G7]bricks and mortar, [C]bricks and mortar;
[C]Build it up with bricks and mortar,
[G7]my fair [C]lady.

[Estrofa 5]
[C]Bricks and mortar will not stay,
[G7]will not stay, [C]will not stay;
[C]Bricks and mortar will not stay,
[G7]my fair [C]lady.

[Estrofa 6]
[C]Build it up with iron and steel,
[G7]iron and steel, [C]iron and steel;
[C]Build it up with iron and steel,
[G7]my fair [C]lady.

[Estrofa 7]
[C]Iron and steel will bend and bow,
[G7]bend and bow, [C]bend and bow;
[C]Iron and steel will bend and bow,
[G7]my fair [C]lady.

[Estrofa 8]
[C]Build it up with silver and gold,
[G7]silver and gold, [C]silver and gold;
[C]Build it up with silver and gold,
[G7]my fair [C]lady.

[Estrofa 9]
[C]Silver and gold will be stolen away,
[G7]stolen away, [C]stolen away;
[C]Silver and gold will be stolen away,
[G7]my fair [C]lady.

[Estrofa 10]
[C]Set a man to watch all night,
[G7]watch all night, [C]watch all night;
[C]Set a man to watch all night,
[G7]my fair [C]lady.

[Estrofa 11]
[C]Suppose the man should fall asleep,
[G7]fall asleep, [C]fall asleep;
[C]Suppose the man should fall asleep,
[G7]my fair [C]lady.

[Estrofa 12]
[C]Give him a pipe to smoke all night,
[G7]smoke all night, [C]smoke all night;
[C]Give him a pipe to smoke all night,
[G7]my fair [C]lady.`
  },
  {
    slug: 'oh-dear-what-can-the-matter-be', titulo: 'Oh, Dear, What Can the Matter Be?', fuente: 'Canción tradicional inglesa (siglo XVIII)', idioma: 'en', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/qfCzl1WBCr4',
    tono: 'G', capo: 0, compas: 6, bpm: 60, patron: 'D__DUU', ritmo: 'En seis, meciéndose',
    consejos: ['G y D7. El coro alterna un verso en G y uno en D7.', 'Está en 6/8: cuenta «un, dos, tres, cuatro, cinco, seis» con acento en el uno y en el cuatro.', 'La chica espera a Johnny, que se demoró en la feria: el coro es una queja, cántalo con gracia.'],
    cifrado: `[Coro]
Oh, [G]dear, what can the matter be?
[D7]Dear, dear, what can the matter be?
Oh, [G]dear, what can the matter be?
[D7]Johnny's so long at the [G]fair.

[Estrofa 1]
He [G]promised he'd buy me a fairing should please me,
and [D7]then for a kiss, oh, he vowed he would tease me;
he [G]promised he'd bring me a bunch of blue ribbons
to [D7]tie up my bonny brown [G]hair.

[Coro]
Oh, [G]dear, what can the matter be?
[D7]Dear, dear, what can the matter be?
Oh, [G]dear, what can the matter be?
[D7]Johnny's so long at the [G]fair.

[Estrofa 2]
He [G]promised to buy me a basket of posies,
a [D7]garland of lilies, a garland of roses,
a [G]little straw hat to set off the blue ribbons
that [D7]tie up my bonny brown [G]hair.

[Coro final]
Oh, [G]dear, what can the matter be?
[D7]Dear, dear, what can the matter be?
Oh, [G]dear, what can the matter be?
[D7]Johnny's so long at the [G]fair.`
  },
  {
    slug: 'row-row-row-your-boat', titulo: 'Row, Row, Row Your Boat', fuente: 'Eliphalet Oram Lyte (1881), canon', idioma: 'en', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/7otAJa3jui8',
    tono: 'C', capo: 0, compas: 4, bpm: 88, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, como remos',
    consejos: ['Casi todo es C; G solo suena en «life is but a».', 'Es un canon: cuando la primera voz llega a «gently», entra la segunda desde el principio.', 'En «merrily» la melodía baja por las notas de C: escúchala sobre el acorde quieto.'],
    cifrado: `[Canon]
[C]Row, row, row your boat
[C]gently down the stream;
[C]merrily, merrily, merrily, merrily,
[G]life is but a [C]dream.`
  },
  {
    slug: 'bingo', titulo: 'Bingo', fuente: 'Canción infantil tradicional (Inglaterra, siglo XVIII)', idioma: 'en', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/9mmF8zOlh_g',
    tono: 'G', capo: 0, compas: 4, bpm: 104, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, con palmas',
    consejos: ['G, C y D: tres acordes del nivel 1.', 'En cada estrofa se cambia una letra más por una palmada: la guitarra sigue el pulso aunque nadie cante.', 'Deja de rasguear en las palmas solo si el grupo ya sabe contar sin ayuda.'],
    cifrado: `[Estrofa 1]
There [G]was a farmer [C]had a dog,
and [G]Bingo was his [D]name-o:
[G]B-I-N-G-O,
[C]B-I-N-G-O,
[D]B-I-N-G-O,
and [D]Bingo was his [G]name-o.

[Estrofa 2]
There [G]was a farmer [C]had a dog,
and [G]Bingo was his [D]name-o:
[G](palma)-I-N-G-O,
[C](palma)-I-N-G-O,
[D](palma)-I-N-G-O,
and [D]Bingo was his [G]name-o.

[Estrofa 3]
There [G]was a farmer [C]had a dog,
and [G]Bingo was his [D]name-o:
[G](palma)-(palma)-N-G-O,
[C](palma)-(palma)-N-G-O,
[D](palma)-(palma)-N-G-O,
and [D]Bingo was his [G]name-o.

[Estrofa 4]
There [G]was a farmer [C]had a dog,
and [G]Bingo was his [D]name-o:
[G](palma)-(palma)-(palma)-G-O,
[C](palma)-(palma)-(palma)-G-O,
[D](palma)-(palma)-(palma)-G-O,
and [D]Bingo was his [G]name-o.

[Estrofa 5]
There [G]was a farmer [C]had a dog,
and [G]Bingo was his [D]name-o:
[G](palma)-(palma)-(palma)-(palma)-O,
[C](palma)-(palma)-(palma)-(palma)-O,
[D](palma)-(palma)-(palma)-(palma)-O,
and [D]Bingo was his [G]name-o.

[Estrofa 6]
There [G]was a farmer [C]had a dog,
and [G]Bingo was his [D]name-o:
[G](palma)-(palma)-(palma)-(palma)-(palma),
[C](palma)-(palma)-(palma)-(palma)-(palma),
[D](palma)-(palma)-(palma)-(palma)-(palma),
and [D]Bingo was his [G]name-o.`
  },
  {
    slug: 'yankee-doodle', titulo: 'Yankee Doodle', fuente: 'Canción tradicional (EE. UU., siglo XVIII)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/33gKq--rbJg',
    tono: 'G', capo: 0, compas: 4, bpm: 112, compasesPorLinea: 1, patron: 'D_D_D_D_', ritmo: 'Marcha alegre, un golpe por paso',
    consejos: ['G y D7 en las estrofas; el coro empieza en C.', 'Nació como burla de los soldados ingleses a los colonos, y los colonos la adoptaron como himno propio.', '«Macaroni» era la palabra de la época para alguien a la moda: el chiste es que una pluma no lo vuelve elegante.'],
    cifrado: `[Estrofa 1]
[G]Yankee Doodle went to town,
[D7]a-riding on a pony,
[G]stuck a feather in his cap
and [D7]called it maca[G]roni.

[Coro]
[C]Yankee Doodle, keep it up,
[G]Yankee Doodle dandy;
[C]mind the music and the step,
and [D7]with the girls be [G]handy.

[Estrofa 2]
[G]Father and I went down to camp,
[D7]along with Captain Gooding,
and [G]there we saw the men and boys
as [D7]thick as hasty [G]pudding.

[Coro]
[C]Yankee Doodle, keep it up,
[G]Yankee Doodle dandy;
[C]mind the music and the step,
and [D7]with the girls be [G]handy.

[Estrofa 3]
And [G]there was Captain Washington
[D7]upon a slapping stallion,
a-[G]giving orders to his men;
I [D7]guess there was a [G]million.

[Coro final]
[C]Yankee Doodle, keep it up,
[G]Yankee Doodle dandy;
[C]mind the music and the step,
and [D7]with the girls be [G]handy.`
  },
  {
    slug: 'home-sweet-home', titulo: 'Home! Sweet Home!', fuente: 'John Howard Payne (letra) y Henry Bishop (música), 1823', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/CELNj5ivVCM',
    tono: 'G', capo: 0, compas: 4, bpm: 72, patron: 'D_D_D_DU', ritmo: 'Lenta y cálida',
    consejos: ['G, C y D7. D7 cae siempre antes del último «home» o «where».', 'El coro es corto: en «Home, home, sweet, sweet home» alarga cada palabra.', 'Fue una de las canciones más cantadas del siglo XIX: es buena para cantar en grupo.'],
    cifrado: `[Estrofa 1]
'Mid [G]pleasures and palaces [C]though we may [G]roam,
be it [G]ever so humble, there's [D7]no place like [G]home;
a [G]charm from the skies seems to [C]hallow us [G]there,
which, [G]seek through the world, is ne'er [D7]met with else[G]where.

[Coro]
[G]Home, [C]home, [G]sweet, sweet [D7]home!
There's [G]no place like home, oh, there's [D7]no place like [G]home!

[Estrofa 2]
An [G]exile from home, splendour [C]dazzles in [G]vain;
oh, [G]give me my lowly thatched [D7]cottage a[G]gain!
The [G]birds singing gaily, that [C]came at my [G]call,
give me [G]them, and the peace of mind, [D7]dearer than [G]all!

[Coro final]
[G]Home, [C]home, [G]sweet, sweet [D7]home!
There's [G]no place like home, oh, there's [D7]no place like [G]home!`
  },
  {
    slug: 'my-bonnie', titulo: 'My Bonnie Lies over the Ocean', fuente: 'Canción tradicional escocesa (siglo XIX)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/g2Ilw-qXboI',
    tono: 'G', capo: 0, compas: 3, bpm: 104, patron: 'D_D_D_', ritmo: 'Vals tranquilo, en tres',
    consejos: ['G, C, A7 y D7. A7 aparece una vez, en «over the sea», y lleva a D7.', 'En el coro «bring back, bring back» hay un acorde por cada «bring back»: G, luego C.', 'Es un vals: cuenta un, dos, tres con el primero más fuerte.'],
    cifrado: `[Estrofa 1]
My [G]Bonnie lies [C]over the [G]ocean,
my [G]Bonnie lies [A7]over the [D7]sea,
my [G]Bonnie lies [C]over the [G]ocean,
oh, [C]bring back my [D7]Bonnie to [G]me.

[Coro]
[G]Bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me, to me;
[G]bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me.

[Estrofa 2]
Last [G]night as I [C]lay on my [G]pillow,
last [G]night as I [A7]lay on my [D7]bed,
last [G]night as I [C]lay on my [G]pillow,
I [C]dreamt that my [D7]Bonnie was [G]dead.

[Coro]
[G]Bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me, to me;
[G]bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me.

[Estrofa 3]
Oh, [G]blow, ye winds, [C]over the [G]ocean,
and [G]blow, ye winds, [A7]over the [D7]sea,
oh, [G]blow, ye winds, [C]over the [G]ocean,
and [C]bring back my [D7]Bonnie to [G]me.

[Coro]
[G]Bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me, to me;
[G]bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me.

[Estrofa 4]
The [G]winds have blown [C]over the [G]ocean,
the [G]winds have blown [A7]over the [D7]sea,
the [G]winds have blown [C]over the [G]ocean,
and [C]brought back my [D7]Bonnie to [G]me.

[Coro final]
[G]Bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me, to me;
[G]bring back, [C]bring back,
oh, [D7]bring back my Bonnie to [G]me.`
  },
  {
    slug: 'down-in-the-valley', titulo: 'Down in the Valley', fuente: 'Canción tradicional (EE. UU., Kentucky)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/zHbE2sywTkM',
    tono: 'G', capo: 0, compas: 3, bpm: 92, patron: 'D_D_D_', ritmo: 'Vals lento, en tres',
    consejos: ['G y D7. Cada estrofa repite el mismo dibujo: G, D7, G y otra vez.', 'La segunda mitad de cada estrofa repite la primera con un cambio pequeño: canta como respondiéndote a ti mismo.', 'Es buena para el primer vals: dos acordes y tiempo para cambiar.'],
    cifrado: `[Estrofa 1]
[G]Down in the valley, the valley so [D7]low,
hang your head over, hear the wind [G]blow.
[G]Hear the wind blow, dear, hear the wind [D7]blow;
hang your head over, hear the wind [G]blow.

[Estrofa 2]
[G]Roses love sunshine, violets love [D7]dew;
angels in heaven know I love [G]you.
[G]Know I love you, dear, know I love [D7]you;
angels in heaven know I love [G]you.

[Estrofa 3]
[G]If you don't love me, love whom you [D7]please;
throw your arms 'round me, give my heart [G]ease.
[G]Give my heart ease, love, give my heart [D7]ease;
throw your arms 'round me, give my heart [G]ease.

[Estrofa 4]
[G]Write me a letter, send it by [D7]mail;
send it in care of the Birmingham [G]jail.
[G]Birmingham jail, love, Birmingham [D7]jail;
send it in care of the Birmingham [G]jail.

[Estrofa 5]
[G]Build me a castle forty feet [D7]high,
so I can see him as he rides [G]by.
[G]As he rides by, love, as he rides [D7]by,
so I can see him as he rides [G]by.`
  },
  {
    slug: 'skip-to-my-lou', titulo: 'Skip to My Lou', fuente: 'Canción de juego tradicional (EE. UU., siglo XIX)', idioma: 'en', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/GAjiqFEH6Wo',
    tono: 'G', capo: 0, compas: 4, bpm: 116, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Rápida, para bailar en pareja',
    consejos: ['G y D7, un acorde por verso.', 'Era un juego de baile: en «lost my partner» cada quien busca nueva pareja.', 'Inventa estrofas: la regla es que rimen con «Lou».'],
    cifrado: `[Coro]
[G]Lou, Lou, skip to my Lou,
[D7]Lou, Lou, skip to my Lou,
[G]Lou, Lou, skip to my Lou,
[D7]skip to my Lou, my [G]darling.

[Estrofa 1]
[G]Fly's in the buttermilk, shoo, fly, shoo,
[D7]fly's in the buttermilk, shoo, fly, shoo,
[G]fly's in the buttermilk, shoo, fly, shoo,
[D7]skip to my Lou, my [G]darling.

[Coro]
[G]Lou, Lou, skip to my Lou,
[D7]Lou, Lou, skip to my Lou,
[G]Lou, Lou, skip to my Lou,
[D7]skip to my Lou, my [G]darling.

[Estrofa 2]
[G]Lost my partner, what'll I do?,
[D7]lost my partner, what'll I do?,
[G]lost my partner, what'll I do?,
[D7]skip to my Lou, my [G]darling.

[Coro]
[G]Lou, Lou, skip to my Lou,
[D7]Lou, Lou, skip to my Lou,
[G]Lou, Lou, skip to my Lou,
[D7]skip to my Lou, my [G]darling.

[Estrofa 3]
[G]I'll get another one, prettier than you,
[D7]I'll get another one, prettier than you,
[G]I'll get another one, prettier than you,
[D7]skip to my Lou, my [G]darling.

[Coro]
[G]Lou, Lou, skip to my Lou,
[D7]Lou, Lou, skip to my Lou,
[G]Lou, Lou, skip to my Lou,
[D7]skip to my Lou, my [G]darling.

[Estrofa 4]
[G]Little red wagon, painted blue,
[D7]little red wagon, painted blue,
[G]little red wagon, painted blue,
[D7]skip to my Lou, my [G]darling.

[Coro]
[G]Lou, Lou, skip to my Lou,
[D7]Lou, Lou, skip to my Lou,
[G]Lou, Lou, skip to my Lou,
[D7]skip to my Lou, my [G]darling.`
  },
  {
    slug: 'when-johnny-comes-marching-home', titulo: 'When Johnny Comes Marching Home', fuente: 'Patrick Gilmore (1863)', idioma: 'en', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/RbQK-L5uFl8',
    tono: 'Em', capo: 0, compas: 6, bpm: 104, compasesPorLinea: 4, patron: 'D__D__', ritmo: 'En seis, como una marcha',
    consejos: ['Em, G, D y B7. B7 prepara la vuelta a Em al final de cada estrofa.', 'Está en 6/8: dos pasos de marcha por compás, con acento en el uno y en el cuatro.', 'Los «hurrah!» se cantan cortos y fuertes, como un grito de bienvenida.'],
    cifrado: `[Estrofa 1]
When [Em]Johnny comes marching home again, hur[G]rah! Hur[G]rah!
We'll [Em]give him a hearty welcome then, hur[G]rah! Hur[B7]rah!
The [Em]men will cheer and the [D]boys will shout,
the [Em]ladies they will [D]all turn out,
and we'll [G]all feel [B7]gay when [Em]Johnny comes [B7]marching [Em]home.

[Estrofa 2]
The [Em]old church bell will peal with joy, hur[G]rah! Hur[G]rah!
to [Em]welcome home our darling boy, hur[G]rah! Hur[B7]rah!
The [Em]village lads and [D]lassies say
with [Em]roses they will [D]strew the way,
and we'll [G]all feel [B7]gay when [Em]Johnny comes [B7]marching [Em]home.

[Estrofa 3]
Get [Em]ready for the Jubilee, hur[G]rah! Hur[G]rah!
We'll [Em]give the hero three times three, hur[G]rah! Hur[B7]rah!
The [Em]laurel wreath is [D]ready now
to [Em]place upon his [D]loyal brow,
and we'll [G]all feel [B7]gay when [Em]Johnny comes [B7]marching [Em]home.

[Estrofa 4]
Let [Em]love and friendship on that day, hur[G]rah! Hur[G]rah!
their [Em]choicest pleasures then display, hur[G]rah! Hur[B7]rah!
And [Em]let each one per[D]form some part,
to [Em]fill with joy the [D]warrior's heart,
and we'll [G]all feel [B7]gay when [Em]Johnny comes [B7]marching [Em]home.`
  },
  {
    slug: 'mary-had-a-little-lamb', titulo: 'Mary Had a Little Lamb', fuente: 'Sarah Josepha Hale (1830), melodía de Lowell Mason', idioma: 'en', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/YE7PiTwhTQk',
    tono: 'G', capo: 0, compas: 4, bpm: 96, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, tranquilos',
    consejos: ['G y D, dos acordes del nivel 1.', 'Cada verso del poema se canta repitiendo sus últimas palabras: «little lamb, little lamb».', 'Sarah Josepha Hale escribió el poema completo: casi nadie conoce la parte de la escuela.'],
    cifrado: `[Estrofa 1]
[G]Mary had a little lamb,
[D]little lamb, [G]little lamb;
[G]Mary had a little lamb,
its [D]fleece was white as [G]snow.

[Estrofa 2]
[G]And everywhere that Mary went,
[D]Mary went, [G]Mary went;
[G]And everywhere that Mary went,
the [D]lamb was sure to [G]go.

[Estrofa 3]
[G]It followed her to school one day,
[D]school one day, [G]school one day;
[G]It followed her to school one day,
which [D]was against the [G]rule;

[Estrofa 4]
[G]It made the children laugh and play,
[D]laugh and play, [G]laugh and play;
[G]It made the children laugh and play,
to [D]see a lamb at [G]school.

[Estrofa 5]
[G]And so the teacher turned it out,
[D]turned it out, [G]turned it out;
[G]And so the teacher turned it out,
but [D]still it lingered [G]near,

[Estrofa 6]
[G]And waited patiently about,
[D]patiently, [G]patiently;
[G]And waited patiently about,
till [D]Mary did ap[G]pear.

[Estrofa 7]
[G]“Why does the lamb love Mary so?”,
[D]Mary so, [G]Mary so;
[G]“Why does the lamb love Mary so?”,
the [D]eager children [G]cry;

[Estrofa 8]
[G]“Why, Mary loves the lamb, you know,”,
[D]lamb, you know, [G]lamb, you know;
[G]“Why, Mary loves the lamb, you know,”,
the [D]teacher did re[G]ply.`
  },
  {
    slug: 'itsy-bitsy-spider', titulo: 'The Itsy Bitsy Spider', fuente: 'Canción infantil tradicional (EE. UU., publicada en 1910)', idioma: 'en', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/bne3Ix_tJL8',
    tono: 'G', capo: 0, compas: 4, bpm: 96, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes, con los dedos haciendo de araña',
    consejos: ['G, D7 y C. C entra en «out came the sun».', 'Se canta haciendo los gestos: la araña sube, la lluvia cae, el sol sale.', 'Repítela un poco más lenta en la segunda vuelta para que los gestos alcancen.'],
    cifrado: `[Estrofa]
The [G]itsy bitsy spider climbed [D7]up the water [G]spout;
[G]down came the rain and [D7]washed the spider [G]out;
[C]out came the sun and [G]dried up all the rain,
and the [G]itsy bitsy spider climbed [D7]up the spout a[G]gain.`
  },
  {
    slug: 'polly-put-the-kettle-on', titulo: 'Polly, Put the Kettle On', fuente: 'Canción infantil tradicional (Inglaterra, siglo XVIII)', idioma: 'en', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/aLktKNC7tvI',
    tono: 'G', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'Alegre, en dos',
    consejos: ['G y D7. D7 cae en el segundo verso y en «all have».', 'Polly prepara el té y Sukey lo quita: cada estrofa es una mitad del juego.', 'Es buena para practicar el cambio G → D7 a tempo.'],
    cifrado: `[Estrofa 1]
[G]Polly, put the kettle on,
[D7]Polly, put the kettle on,
[G]Polly, put the kettle on,
[D7]we'll all have [G]tea.

[Estrofa 2]
[G]Sukey, take it off again,
[D7]Sukey, take it off again,
[G]Sukey, take it off again,
[D7]they've all gone a[G]way.`
  }
];
