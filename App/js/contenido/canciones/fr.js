// Canciones completas del cancionero en francés. Las reúne js/contenido/canciones.js; el formato está en ESQUEMA.md.
// Solo dominio público (letra y música). Las candidatas, las hechas y las descartadas, con su motivo, están en REPERTORIO.md.

export const CANCIONES_FR = [
  {
    slug: 'frere-jacques', titulo: 'Frère Jacques', fuente: 'Tradicional (Francia, siglo XVIII)', idioma: 'fr', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/BC6rvbxdywg',
    tono: 'C', capo: 1, compas: 4, bpm: 93, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, como campanas',
    consejos: ['Casi todo es C; G solo suena en el «daing» de las campanas.', 'Es un canon: cuando la primera voz llega a «dormez-vous», entra la segunda desde el principio. Con C todo encaja.', 'En español se canta como «Martinillo»: puedes alternar los dos idiomas.'],
    cifrado: `[Canon]
[C]Frère Jacques, frère Jacques,
[C]dormez-vous ? Dormez-vous ?
[C]Sonnez les matines, sonnez les matines :
[C]ding, [G]daing, [C]dong ; ding, [G]daing, [C]dong.`
  },
  {
    slug: 'au-clair-de-la-lune', titulo: 'Au clair de la lune', fuente: 'Tradicional (Francia, siglo XVIII)', idioma: 'fr', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/IYLTc3tGdzc',
    tono: 'D', capo: 0, compas: 4, bpm: 82, patron: 'D_D_D_D_', ritmo: 'Tranquila, cuatro golpes por compás',
    consejos: ['D, A y Em: tres acordes del nivel 1.', 'La tercera frase («Ma chandelle est morte») cambia de color con Em: es la única parte distinta.', 'Pierrot, Lubin y la vecina se cuentan una historia: cada estrofa sigue la anterior.'],
    cifrado: `[Estrofa 1]
Au [D]clair de la [A]lune,
mon a[A]mi Pier[D]rot,
prête-[D]moi ta [A]plume
pour é[A]crire un [D]mot.
Ma chan[Em]delle est morte,
je n'ai [A]plus de feu ;
ouvre-[D]moi ta [A]porte
pour l'a[A]mour de [D]Dieu.

[Estrofa 2]
Au [D]clair de la [A]lune,
Pierrot ré[A]pon[D]dit :
« Je n'ai [D]pas de [A]plume,
je suis [A]dans mon [D]lit.
Va chez [Em]la voisine,
je crois [A]qu'elle y est,
car dans [D]sa cui[A]sine
on bat [A]le bri[D]quet. »

[Estrofa 3]
Au [D]clair de la [A]lune,
l'aimable Lu[D]bin
frappe [D]chez la [A]brune ;
elle ré[A]pond sou[D]dain :
« Qui frappe [Em]de la sorte ? »
Il dit [A]à son tour :
« Ouvrez [D]votre [A]porte
pour le [A]dieu d'A[D]mour. »

[Estrofa 4]
Au [D]clair de la [A]lune,
on n'y [A]voit qu'un [D]peu.
On cher[D]cha la [A]plume,
on cher[A]cha du [D]feu.
En cher[Em]chant d'la sorte,
je n'sais [A]c'qu'on trouva ;
mais je [D]sais qu'la [A]porte
sur eux [A]se fer[D]ma.`
  },
  {
    slug: 'sur-le-pont-d-avignon', titulo: 'Sur le pont d’Avignon', fuente: 'Tradicional (Francia, siglo XV en adelante)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/uJKfxtYAt0s',
    tono: 'D', capo: 0, compas: 4, bpm: 90, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda bailable, en dos',
    consejos: ['D y A7. A7 cae en «-gnon» y en cada «danse» impar.', 'En «font comme ça» los niños imitan un gesto: para el rasgueo y deja que se vea.', 'Inventa estrofas: «les guitaristes font comme ça».'],
    cifrado: `[Coro]
Sur le [D]pont d'Avi[A7]gnon,
l'on y [D]danse, l'on y [A7]danse,
sur le [D]pont d'Avi[A7]gnon,
l'on y [A7]danse tous en [D]rond.

[Estrofa 1]
Les beaux mes[D]sieurs font comme [A7]ça,
et puis en[A7]core comme [D]ça.

[Coro]
Sur le [D]pont d'Avi[A7]gnon,
l'on y [D]danse, l'on y [A7]danse,
sur le [D]pont d'Avi[A7]gnon,
l'on y [A7]danse tous en [D]rond.

[Estrofa 2]
Les belles [D]dames font comme [A7]ça,
et puis en[A7]core comme [D]ça.

[Coro]
Sur le [D]pont d'Avi[A7]gnon,
l'on y [D]danse, l'on y [A7]danse,
sur le [D]pont d'Avi[A7]gnon,
l'on y [A7]danse tous en [D]rond.

[Estrofa 3]
Les musi[D]ciens font comme [A7]ça,
et puis en[A7]core comme [D]ça.

[Coro final]
Sur le [D]pont d'Avi[A7]gnon,
l'on y [D]danse, l'on y [A7]danse,
sur le [D]pont d'Avi[A7]gnon,
l'on y [A7]danse tous en [D]rond.`
  },
  {
    slug: 'a-la-claire-fontaine', titulo: 'À la claire fontaine', fuente: 'Tradicional (Francia y Quebec, siglo XVII)', idioma: 'fr', tema: 'folclor', nivel: 2,
    video: 'https://youtu.be/olCl1O1FRuU',
    tono: 'D', capo: 0, compas: 4, bpm: 86, compasesPorLinea: 1, patron: 'D_D_DUDU', ritmo: 'Tranquila, como agua que corre',
    consejos: ['D, A7 y G. El estribillo «Il y a longtemps que je t’aime» se canta después de cada estrofa.', 'Es una de las canciones más antiguas de Quebec: cántala sin prisa.', 'Respira en cada coma: los versos son cortos.'],
    cifrado: `[Estrofa 1]
À la [D]claire fon[A7]taine
m'en al[D]lant prome[G]ner,
j'ai trou[D]vé l'eau si [A7]belle
que je m'y suis bai[D]gné.

[Estribillo]
Il y a [D]longtemps que je [G]t'aime,
ja[D]mais je ne [A7]t'oubli[D]erai.

[Estrofa 2]
Sous les [D]feuilles d'un [A7]chêne
je me [D]suis fait sé[G]cher ;
sur la [D]plus haute [A7]branche
un rossignol chan[D]tait.

[Estribillo]
Il y a [D]longtemps que je [G]t'aime,
ja[D]mais je ne [A7]t'oubli[D]erai.

[Estrofa 3]
Chante, [D]rossignol, [A7]chante,
toi qui [D]as le cœur [G]gai ;
tu as [D]le cœur à [A7]rire,
moi je l'ai à pleu[D]rer.

[Estribillo]
Il y a [D]longtemps que je [G]t'aime,
ja[D]mais je ne [A7]t'oubli[D]erai.

[Estrofa 4]
J'ai per[D]du mon a[A7]mie
sans l'a[D]voir méri[G]té,
pour un [D]bouquet de [A7]roses
que je lui refu[D]sai.

[Estribillo]
Il y a [D]longtemps que je [G]t'aime,
ja[D]mais je ne [A7]t'oubli[D]erai.

[Estrofa 5]
Je vou[D]drais que la [A7]rose
fût en[D]core au ro[G]sier,
et que [D]ma douce a[A7]mie
fût encore à m'ai[D]mer.

[Estribillo final]
Il y a [D]longtemps que je [G]t'aime,
ja[D]mais je ne [A7]t'oubli[D]erai.`
  },
  {
    slug: 'alouette', titulo: 'Alouette', fuente: 'Canción tradicional (Canadá francés, siglo XIX)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/xM0UyNqrS0o',
    tono: 'E', capo: 0, compas: 4, bpm: 89, patron: 'D_DUD_DU', ritmo: 'Alegre, de pregunta y respuesta',
    consejos: ['E y B7. Las estrofas se quedan en E y el «oh!» final cae en B7 para volver al estribillo.', 'Es acumulativa: cada estrofa suma una parte y repite las anteriores al revés.', 'Una voz dice cada «et la tête» y el grupo lo repite: es un juego de eco.'],
    cifrado: `[Estribillo]
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 1]
[E]Je te plumerai la tête, [E]je te plumerai la tête,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 2]
[E]Je te plumerai le bec, [E]je te plumerai le bec,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 3]
[E]Je te plumerai les yeux, [E]je te plumerai les yeux,
[E]et les yeux, et les yeux,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 4]
[E]Je te plumerai le cou, [E]je te plumerai le cou,
[E]et le cou, et le cou,
[E]et les yeux, et les yeux,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 5]
[E]Je te plumerai les ailes, [E]je te plumerai les ailes,
[E]et les ailes, et les ailes,
[E]et le cou, et le cou,
[E]et les yeux, et les yeux,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 6]
[E]Je te plumerai les pattes, [E]je te plumerai les pattes,
[E]et les pattes, et les pattes,
[E]et les ailes, et les ailes,
[E]et le cou, et le cou,
[E]et les yeux, et les yeux,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 7]
[E]Je te plumerai la queue, [E]je te plumerai la queue,
[E]et la queue, et la queue,
[E]et les pattes, et les pattes,
[E]et les ailes, et les ailes,
[E]et le cou, et le cou,
[E]et les yeux, et les yeux,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.

[Estrofa 8]
[E]Je te plumerai le dos, [E]je te plumerai le dos,
[E]et le dos, et le dos,
[E]et la queue, et la queue,
[E]et les pattes, et les pattes,
[E]et les ailes, et les ailes,
[E]et le cou, et le cou,
[E]et les yeux, et les yeux,
[E]et le bec, et le bec,
[E]et la tête, et la tête,
[E]alouette, alouette, [B7]oh!
Alou[E]ette, gentille alou[B7]ette,
alou[B7]ette, je te plume[E]rai.`
  },
  {
    slug: 'ah-vous-dirai-je-maman', titulo: 'Ah ! vous dirai-je, maman', fuente: 'Canción tradicional (Francia, 1761)', idioma: 'fr', tema: 'infantil', nivel: 1,
    video: 'https://youtu.be/OLNgMEBTI5o',
    tono: 'G', capo: 0, compas: 4, bpm: 68, patron: 'D_D_D_D_', ritmo: 'Cuatro golpes abajo, tranquilos',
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
    tono: 'E', capo: 0, compas: 4, bpm: 116, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Juguetona, en dos',
    consejos: ['E y B7. B7 llega en «herbe» y en «huile».', 'Es una «comptine», una canción para contar y escoger quién sale en un juego.', 'En «ça fera un escargot tout chaud» frena un poco: es el remate del chiste.'],
    cifrado: `[Estrofa]
Une [E]souris verte
qui courait dans l'[B7]herbe,
je l'at[B7]trape par la queue,
je la montre à ces mes[E]sieurs.
Ces mes[E]sieurs me disent :
« Trempez-la dans l'[B7]huile,
trempez-[B7]la dans l'eau,
ça fera un escargot tout [E]chaud. »`
  },
  {
    slug: 'meunier-tu-dors', titulo: 'Meunier, tu dors', fuente: 'Canción infantil tradicional (Francia)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/kaOwxEsPvx0',
    tono: 'D', capo: 1, compas: 4, bpm: 120, patron: 'D_DUD_DU', ritmo: 'En dos, como un molino que gira',
    consejos: ['D y A7. A7 cae en «vite» y D vuelve en «fort».', 'Se canta cada vez más rápido, como un molino que se acelera.', 'Gira las manos una sobre otra mientras cantas: es el gesto del molino.'],
    cifrado: `[Estrofa]
Meu[D]nier, tu dors, ton moulin, ton moulin va trop [A7]vite;
meu[A7]nier, tu dors, ton moulin, ton moulin va trop [D]fort.
Ton mou[D]lin, ton moulin va trop [A7]vite,
ton mou[A7]lin, ton moulin va trop [D]fort.`
  },
  {
    slug: 'promenons-nous-dans-les-bois', titulo: 'Promenons-nous dans les bois', fuente: 'Juego de corro tradicional (Francia)', idioma: 'fr', tema: 'infantil', nivel: 2,
    video: 'https://youtu.be/KrLuJchq294',
    tono: 'C', capo: 0, compas: 4, bpm: 110, compasesPorLinea: 1, patron: 'D_DUD_DU', ritmo: 'Ronda en dos, con suspenso',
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
