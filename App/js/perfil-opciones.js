// Opciones del perfil del estudiante. Las usan el formulario (js/ui/perfil.js) y la API (api/_lib/perfil.js),
// así que el navegador y el servidor validan contra la misma lista. Se guarda la clave; se muestra la etiqueta.

export const INTERESES = [
  ['rock', 'Rock'], ['pop', 'Pop'], ['baladas', 'Baladas'], ['colombiana', 'Música colombiana (bambuco, pasillo, vallenato)'],
  ['latina', 'Música latinoamericana y folclor'], ['tropical', 'Salsa y tropical'], ['boleros', 'Boleros y trova'],
  ['blues', 'Blues'], ['jazz', 'Jazz y bossa nova'], ['clasica', 'Guitarra clásica'], ['flamenco', 'Flamenco y rumba'],
  ['folk', 'Folk y canción de autor'], ['metal', 'Metal'], ['reggae', 'Reggae'], ['urbana', 'Música urbana'],
  ['cristiana', 'Música cristiana'], ['composicion', 'Componer mis canciones'], ['otros', 'Otros'],
];

export const EDADES = [
  ['menos-13', 'Menos de 13 años'], ['13-17', '13 a 17 años'], ['18-24', '18 a 24 años'], ['25-34', '25 a 34 años'],
  ['35-44', '35 a 44 años'], ['45-54', '45 a 54 años'], ['55-64', '55 a 64 años'], ['65-mas', '65 años o más'],
];

export const GENEROS = [
  ['femenino', 'Femenino'], ['masculino', 'Masculino'], ['no-binario', 'No binario'], ['otro', 'Otro'], ['no-decir', 'Prefiero no decirlo'],
];

export const NIVELES_GUITARRA = [
  ['nunca', 'Nunca he tocado'],
  ['principiante', 'Principiante: sé algunos acordes'],
  ['intermedio', 'Intermedio: cambio acordes y rasgueo canciones'],
  ['avanzado', 'Avanzado: punteo, cejilla e improviso'],
];

// Países (ISO 3166-1 alfa-2). El nombre en español lo da Intl.DisplayNames en el navegador.
export const PAISES_PRIMERO = ['CO', 'MX', 'AR', 'ES', 'CL', 'PE', 'EC', 'VE', 'US'];
export const PAISES = ('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ '
  + 'CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF '
  + 'GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW '
  + 'KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL '
  + 'NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST '
  + 'SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW').split(' ');

export const claves = lista => lista.map(([k]) => k);
export const etiqueta = (lista, k) => lista.find(([c]) => c === k)?.[1] ?? '';

// Usuario: 3 a 30 caracteres, minúsculas, números, punto, guion o guion bajo; empieza por letra o número
export const USUARIO = /^[a-z0-9][a-z0-9._-]{2,29}$/;
export const CLAVE_MIN = 8;
