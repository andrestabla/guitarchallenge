// Canciones completas del cancionero en francés. Las reúne js/contenido/canciones.js; el formato está en ESQUEMA.md.
// Solo dominio público (letra y música). Las candidatas, las hechas y las descartadas, con su motivo, están en REPERTORIO.md.

export const CANCIONES_FR = [
  {
    slug: 'frere-jacques', titulo: 'Frère Jacques', fuente: 'Tradicional (Francia, siglo XVIII)', idioma: 'fr', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/BC6rvbxdywg',
    tono: 'G', capo: 0, compas: 4, bpm: 88, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, como campanas',
    consejos: ['Casi todo es G; D solo suena en el «daing» de las campanas.', 'Es un canon: cuando la primera voz llega a «dormez-vous», entra la segunda desde el principio. Con G todo encaja.', 'En español se canta como «Martinillo»: puedes alternar los dos idiomas.'],
    cifrado: `[Canon]
[G]Frère Jacques, frère Jacques,
[G]dormez-vous ? Dormez-vous ?
[G]Sonnez les matines, sonnez les matines :
[G]ding, [D]daing, [G]dong ; ding, [D]daing, [G]dong.`
  },
  {
    slug: 'au-clair-de-la-lune', titulo: 'Au clair de la lune', fuente: 'Tradicional (Francia, siglo XVIII)', idioma: 'fr', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/IYLTc3tGdzc',
    tono: 'C', capo: 0, compas: 4, bpm: 72, patron: 'D_D_D_D_', ritmo: 'Tranquila, cuatro golpes por compás',
    consejos: ['C, G y Dm: tres acordes del nivel 1.', 'La tercera frase («Ma chandelle est morte») cambia de color con Dm: es la única parte distinta.', 'Pierrot, Lubin y la vecina se cuentan una historia: cada estrofa sigue la anterior.'],
    cifrado: `[Estrofa 1]
Au [C]clair de la [G]lune,
mon a[G]mi Pier[C]rot,
prête-[C]moi ta [G]plume
pour é[G]crire un [C]mot.
Ma chan[Dm]delle est morte,
je n'ai [G]plus de feu ;
ouvre-[C]moi ta [G]porte
pour l'a[G]mour de [C]Dieu.

[Estrofa 2]
Au [C]clair de la [G]lune,
Pierrot ré[G]pon[C]dit :
« Je n'ai [C]pas de [G]plume,
je suis [G]dans mon [C]lit.
Va chez [Dm]la voisine,
je crois [G]qu'elle y est,
car dans [C]sa cui[G]sine
on bat [G]le bri[C]quet. »

[Estrofa 3]
Au [C]clair de la [G]lune,
l'aimable Lu[C]bin
frappe [C]chez la [G]brune ;
elle ré[G]pond sou[C]dain :
« Qui frappe [Dm]de la sorte ? »
Il dit [G]à son tour :
« Ouvrez [C]votre [G]porte
pour le [G]dieu d'A[C]mour. »

[Estrofa 4]
Au [C]clair de la [G]lune,
on n'y [G]voit qu'un [C]peu.
On cher[C]cha la [G]plume,
on cher[G]cha du [C]feu.
En cher[Dm]chant d'la sorte,
je n'sais [G]c'qu'on trouva ;
mais je [C]sais qu'la [G]porte
sur eux [G]se fer[C]ma.`
  },
  {
    slug: 'sur-le-pont-d-avignon', titulo: 'Sur le pont d’Avignon', fuente: 'Tradicional (Francia, siglo XV en adelante)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/uJKfxtYAt0s',
    tono: 'C', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda bailable, en dos',
    consejos: ['C y G7. G7 cae en «-gnon» y en cada «danse» impar.', 'En «font comme ça» los niños imitan un gesto: para el rasgueo y deja que se vea.', 'Inventa estrofas: «les guitaristes font comme ça».'],
    cifrado: `[Coro]
Sur le [C]pont d'Avi[G7]gnon,
l'on y [C]danse, l'on y [G7]danse,
sur le [C]pont d'Avi[G7]gnon,
l'on y [G7]danse tous en [C]rond.

[Estrofa 1]
Les beaux mes[C]sieurs font comme [G7]ça,
et puis en[G7]core comme [C]ça.

[Coro]
Sur le [C]pont d'Avi[G7]gnon,
l'on y [C]danse, l'on y [G7]danse,
sur le [C]pont d'Avi[G7]gnon,
l'on y [G7]danse tous en [C]rond.

[Estrofa 2]
Les belles [C]dames font comme [G7]ça,
et puis en[G7]core comme [C]ça.

[Coro]
Sur le [C]pont d'Avi[G7]gnon,
l'on y [C]danse, l'on y [G7]danse,
sur le [C]pont d'Avi[G7]gnon,
l'on y [G7]danse tous en [C]rond.

[Estrofa 3]
Les musi[C]ciens font comme [G7]ça,
et puis en[G7]core comme [C]ça.

[Coro final]
Sur le [C]pont d'Avi[G7]gnon,
l'on y [C]danse, l'on y [G7]danse,
sur le [C]pont d'Avi[G7]gnon,
l'on y [G7]danse tous en [C]rond.`
  },
  {
    slug: 'a-la-claire-fontaine', titulo: 'À la claire fontaine', fuente: 'Tradicional (Francia y Quebec, siglo XVII)', idioma: 'fr', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/olCl1O1FRuU',
    tono: 'G', capo: 0, compas: 4, bpm: 72, compasesPorLinea: 1, patron: 'D_D_DUDU', ritmo: 'Tranquila, como agua que corre',
    consejos: ['G, D7 y C. El estribillo «Il y a longtemps que je t’aime» se canta después de cada estrofa.', 'Es una de las canciones más antiguas de Quebec: cántala sin prisa.', 'Respira en cada coma: los versos son cortos.'],
    cifrado: `[Estrofa 1]
À la [G]claire fon[D7]taine
m'en al[G]lant prome[C]ner,
j'ai trou[G]vé l'eau si [D7]belle
que je m'y suis bai[G]gné.

[Estribillo]
Il y a [G]longtemps que je [C]t'aime,
ja[G]mais je ne [D7]t'oubli[G]erai.

[Estrofa 2]
Sous les [G]feuilles d'un [D7]chêne
je me [G]suis fait sé[C]cher ;
sur la [G]plus haute [D7]branche
un rossignol chan[G]tait.

[Estribillo]
Il y a [G]longtemps que je [C]t'aime,
ja[G]mais je ne [D7]t'oubli[G]erai.

[Estrofa 3]
Chante, [G]rossignol, [D7]chante,
toi qui [G]as le cœur [C]gai ;
tu as [G]le cœur à [D7]rire,
moi je l'ai à pleu[G]rer.

[Estribillo]
Il y a [G]longtemps que je [C]t'aime,
ja[G]mais je ne [D7]t'oubli[G]erai.

[Estrofa 4]
J'ai per[G]du mon a[D7]mie
sans l'a[G]voir méri[C]té,
pour un [G]bouquet de [D7]roses
que je lui refu[G]sai.

[Estribillo]
Il y a [G]longtemps que je [C]t'aime,
ja[G]mais je ne [D7]t'oubli[G]erai.

[Estrofa 5]
Je vou[G]drais que la [D7]rose
fût en[G]core au ro[C]sier,
et que [G]ma douce a[D7]mie
fût encore à m'ai[G]mer.

[Estribillo final]
Il y a [G]longtemps que je [C]t'aime,
ja[G]mais je ne [D7]t'oubli[G]erai.`
  },
  {
    slug: 'alouette', titulo: 'Alouette', fuente: 'Canción tradicional (Canadá francés, siglo XIX)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/xM0UyNqrS0o',
    tono: 'C', capo: 0, compas: 4, bpm: 112, patron: 'D_DUD_DU', ritmo: 'Alegre, de pregunta y respuesta',
    consejos: ['C y G7. Las estrofas se quedan en C y el «oh!» final cae en G7 para volver al estribillo.', 'Es acumulativa: cada estrofa suma una parte y repite las anteriores al revés.', 'Una voz dice cada «et la tête» y el grupo lo repite: es un juego de eco.'],
    cifrado: `[Estribillo]
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 1]
[C]Je te plumerai la tête, [C]je te plumerai la tête,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 2]
[C]Je te plumerai le bec, [C]je te plumerai le bec,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 3]
[C]Je te plumerai les yeux, [C]je te plumerai les yeux,
[C]et les yeux, et les yeux,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 4]
[C]Je te plumerai le cou, [C]je te plumerai le cou,
[C]et le cou, et le cou,
[C]et les yeux, et les yeux,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 5]
[C]Je te plumerai les ailes, [C]je te plumerai les ailes,
[C]et les ailes, et les ailes,
[C]et le cou, et le cou,
[C]et les yeux, et les yeux,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 6]
[C]Je te plumerai les pattes, [C]je te plumerai les pattes,
[C]et les pattes, et les pattes,
[C]et les ailes, et les ailes,
[C]et le cou, et le cou,
[C]et les yeux, et les yeux,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 7]
[C]Je te plumerai la queue, [C]je te plumerai la queue,
[C]et la queue, et la queue,
[C]et les pattes, et les pattes,
[C]et les ailes, et les ailes,
[C]et le cou, et le cou,
[C]et les yeux, et les yeux,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.

[Estrofa 8]
[C]Je te plumerai le dos, [C]je te plumerai le dos,
[C]et le dos, et le dos,
[C]et la queue, et la queue,
[C]et les pattes, et les pattes,
[C]et les ailes, et les ailes,
[C]et le cou, et le cou,
[C]et les yeux, et les yeux,
[C]et le bec, et le bec,
[C]et la tête, et la tête,
[C]alouette, alouette, [G7]oh!
Alou[C]ette, gentille alou[G7]ette,
alou[G7]ette, je te plume[C]rai.`
  },
  {
    slug: 'ah-vous-dirai-je-maman', titulo: 'Ah ! vous dirai-je, maman', fuente: 'Canción tradicional (Francia, 1761)', idioma: 'fr', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/OLNgMEBTI5o',
    tono: 'G', capo: 0, compas: 4, bpm: 88, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, tranquilos',
    consejos: ['G, C y D, igual que «Twinkle, Twinkle»: es la misma melodía.', 'Mozart escribió doce variaciones sobre esta canción.', 'La niña le cuenta a su mamá que los dulces valen más que la razón: cántala con picardía.'],
    cifrado: `[Estrofa]
[G]Ah ! vous dirai-[C]je, ma[G]man,
[C]ce qui [G]cause [D]mon tour[G]ment ?
[G]Papa [C]veut que [G]je rai[D]sonne
[G]comme une [C]grande per[G]son[D]ne ;
[G]moi je dis que [C]les bon[G]bons
[C]valent [G]mieux que [D]la rai[G]son.`
  },
  {
    slug: 'une-souris-verte', titulo: 'Une souris verte', fuente: 'Comptine tradicional (Francia)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/XvTQJM7mh28',
    tono: 'C', capo: 0, compas: 4, bpm: 104, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Juguetona, en dos',
    consejos: ['C y G7. G7 llega en «herbe» y en «huile».', 'Es una «comptine», una canción para contar y escoger quién sale en un juego.', 'En «ça fera un escargot tout chaud» frena un poco: es el remate del chiste.'],
    cifrado: `[Estrofa]
Une [C]souris verte
qui courait dans l'[G7]herbe,
je l'at[G7]trape par la queue,
je la montre à ces mes[C]sieurs.
Ces mes[C]sieurs me disent :
« Trempez-la dans l'[G7]huile,
trempez-[G7]la dans l'eau,
ça fera un escargot tout [C]chaud. »`
  },
  {
    slug: 'meunier-tu-dors', titulo: 'Meunier, tu dors', fuente: 'Canción infantil tradicional (Francia)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/kaOwxEsPvx0',
    tono: 'C', capo: 0, compas: 4, bpm: 100, patron: 'D_DUD_DU', ritmo: 'En dos, como un molino que gira',
    consejos: ['C y G7. G7 cae en «vite» y C vuelve en «fort».', 'Se canta cada vez más rápido, como un molino que se acelera.', 'Gira las manos una sobre otra mientras cantas: es el gesto del molino.'],
    cifrado: `[Estrofa]
Meu[C]nier, tu dors, ton moulin, ton moulin va trop [G7]vite;
meu[G7]nier, tu dors, ton moulin, ton moulin va trop [C]fort.
Ton mou[C]lin, ton moulin va trop [G7]vite,
ton mou[G7]lin, ton moulin va trop [C]fort.`
  },
  {
    slug: 'promenons-nous-dans-les-bois', titulo: 'Promenons-nous dans les bois', fuente: 'Juego de corro tradicional (Francia)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/KrLuJchq294',
    tono: 'C', capo: 0, compas: 4, bpm: 100, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, con suspenso',
    consejos: ['C y G7. La ronda va de C a G7 y vuelve; las preguntas al lobo van en G7.', 'Entre cada respuesta del lobo se repite la ronda: el lobo se viste prenda por prenda.', 'En «j’arrive!» el lobo sale a atrapar a los demás: termina con un golpe fuerte y para.'],
    cifrado: `[Ronda]
Prome[C]nons-nous dans les bois
pendant que le [G7]loup n'y est pas.
Si le loup y [C]était,
il nous mange[G7]rait,
mais comme il n'y est [G7]pas,
il nous mange[C]ra pas.

[Preguntas al lobo]
[G7]Loup, y es-tu ? Que fais-tu ? Entends-tu ?
« Je mets ma chemise ! »
[G7]Loup, y es-tu ? Que fais-tu ? Entends-tu ?
« Je mets ma culotte ! »
[G7]Loup, y es-tu ? Que fais-tu ? Entends-tu ?
« Je mets mes chaussettes ! »
[G7]Loup, y es-tu ? Que fais-tu ? Entends-tu ?
« Je mets mes bottes ! »
[G7]Loup, y es-tu ? Que fais-tu ? Entends-tu ?
« Je mets mon chapeau ! »
[G7]Loup, y es-tu ? Que fais-tu ? Entends-tu ?
« [C]J'arrive ! Sauve qui peut ! »`
  }
];
