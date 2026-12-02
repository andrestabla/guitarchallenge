// Fotos reales con zonas tocables para el reto «señalar» (toca en la foto la parte que se pide).
// Coordenadas en píxeles de la imagen. Formas: r = [x, y, ancho, alto], c = [cx, cy, radio], p = [x1, y1, x2, y2, …].
// Si un toque cae en varias zonas, gana la más pequeña (la cejuela sobre la pala, un traste sobre el mástil).
// grupo: la zona cuenta también como su grupo («toca el mástil» acepta cualquier traste).
// girar: en pantallas angostas la foto se muestra de pie (la pala arriba) para que las partes no queden diminutas.
// Fotos de Magnific (licencias en el banco de medios del proyecto).

// Barras de los trastes en la foto de la clásica: la cejuela y los trastes 1 a 12
const BARRAS = [231, 287, 340, 389, 436, 481, 523, 563, 602, 638, 673, 706, 737];
const arriba = x => Math.round(290 - (8 * (x - 231)) / 699), abajo = x => Math.round(386 + (9 * (x - 231)) / 699);
const casilla = n => { const a = BARRAS[n - 1], b = BARRAS[n]; return [a, arriba(a), b, arriba(b), b, abajo(b), a, abajo(a)]; };
const TRASTES = Array.from({ length: 12 }, (_, i) => i + 1).map(n => ({
  id: `traste-${n}`, nombre: `el traste ${n}`, grupo: 'mastil', formas: [{ p: casilla(n) }],
  info: n === 1 ? 'El traste 1 es el más cercano a la cejuela: los trastes se cuentan desde la pala hacia el cuerpo.'
    : n === 12 ? 'En el traste 12 la cuerda suena una octava más aguda que al aire. Suele llevar un marcador doble.'
    : [3, 5, 7, 9].includes(n) ? `Traste ${n}: en muchas guitarras lleva un marcador para ubicarte.` : `Traste ${n}, contando desde la cejuela.`
}));

export const FOTOS = {
  clasica: {
    titulo: 'La guitarra',
    src: 'img/lecciones/toca-clasica.webp', ancho: 1600, alto: 674, girar: true,
    alt: 'Guitarra clásica de frente, acostada: la pala a la izquierda y el cuerpo a la derecha.',
    zonas: [
      { id: 'tapa', nombre: 'la tapa', info: 'La cara de la caja. Vibra con las cuerdas y amplifica el sonido.',
        formas: [{ p: [744, 282, 748, 230, 765, 180, 795, 135, 840, 108, 900, 98, 965, 108, 1030, 125, 1075, 118, 1130, 90, 1200, 55, 1280, 28, 1370, 12, 1460, 15, 1530, 45, 1572, 110, 1592, 220, 1596, 337, 1592, 455, 1572, 565, 1530, 630, 1460, 662, 1370, 665, 1280, 648, 1200, 615, 1130, 580, 1075, 555, 1030, 550, 965, 568, 900, 578, 840, 568, 795, 540, 765, 495, 748, 445, 744, 392] }] },
      { id: 'mastil', nombre: 'el mástil y su diapasón', info: 'La pieza larga donde trabaja tu mano izquierda. Su cara, la que pisas, es el diapasón.',
        formas: [{ p: [236, 289, 930, 281, 930, 395, 236, 386] }] },
      { id: 'pala', nombre: 'la pala', info: 'La punta de la guitarra, también llamada clavijero. Sostiene las clavijas.',
        formas: [{ r: [17, 280, 209, 112] }] },
      { id: 'boca', nombre: 'la boca', grupo: 'tapa', info: 'El hueco redondo de la tapa. Por ahí sale el sonido de la caja.',
        formas: [{ c: [989, 337, 108] }] },
      { id: 'puente', nombre: 'el puente', info: 'Sujeta las cuerdas sobre la tapa y le pasa su vibración.',
        formas: [{ r: [1278, 178, 62, 328] }] },
      { id: 'cuerdas', nombre: 'las cuerdas', info: 'Seis cuerdas: la 1.ª es la más delgada y la 6.ª la más gruesa. Al terminar de tocar, pásales un paño seco por encima y por debajo.',
        formas: [{ p: [1097, 284, 1278, 284, 1278, 398, 1097, 396] }] },
      { id: 'clavijas', nombre: 'las clavijas', grupo: 'pala', info: 'Las llaves de la pala. Al girarlas tensas o aflojas cada cuerda: así se afina.',
        formas: [{ r: [68, 246, 162, 44] }, { r: [68, 384, 162, 40] }] },
      ...TRASTES,
      { id: 'cejuela', nombre: 'la cejuela', info: 'La pieza blanca entre la pala y el mástil. Guía las cuerdas y marca dónde empieza la parte que vibra.',
        formas: [{ r: [219, 286, 24, 104] }] },
      { id: 'selleta', nombre: 'la selleta', grupo: 'puente', info: 'La pieza blanca del puente sobre la que se apoyan las cuerdas. Marca dónde termina la parte que vibra.',
        formas: [{ r: [1276, 260, 22, 158] }] }
    ]
  },
  lugares: {
    titulo: 'Dónde dejarla',
    src: 'img/lecciones/toca-lugares.webp', ancho: 1610, alto: 1076,
    alt: 'Cuatro fotos: una guitarra en su estuche, guitarras en soportes, una guitarra recostada en una silla al sol y una guitarra en el asiento de un carro.',
    zonas: [
      { id: 'estuche', nombre: 'la guitarra en su estuche', info: 'El estuche la protege de golpes, polvo y cambios de humedad. Es la mejor opción para viajar.', formas: [{ r: [0, 0, 800, 533] }] },
      { id: 'soporte', nombre: 'las guitarras en soportes', info: 'Un soporte la mantiene de pie y estable, lista para tocar. Ponlo lejos de la ventana.', formas: [{ r: [810, 0, 800, 533] }] },
      { id: 'sol', nombre: 'la guitarra recostada en una silla al sol', info: 'Recostada se puede caer, y el sol directo la calienta, la desafina y puede rajar la madera.', formas: [{ r: [0, 543, 800, 533] }] },
      { id: 'carro', nombre: 'la guitarra en el carro', info: 'Un carro cerrado al sol se calienta muchísimo: la madera se puede rajar y el puente despegar.', formas: [{ r: [810, 543, 800, 533] }] }
    ]
  },
  guitarras: {
    titulo: 'Nailon o metal',
    src: 'img/lecciones/toca-guitarras.webp', ancho: 1250, alto: 1200,
    alt: 'Dos guitarras de pie: a la izquierda una clásica, con la pala calada y el puente de amarre; a la derecha una acústica con golpeador.',
    zonas: [
      { id: 'clasica', nombre: 'la guitarra clásica', info: 'Lleva cuerdas de nailon: mástil ancho, pala calada y las cuerdas amarradas al puente. Nunca le pongas cuerdas de metal.', formas: [{ r: [0, 0, 620, 1200] }] },
      { id: 'acustica', nombre: 'la guitarra acústica', info: 'Lleva cuerdas de metal, más tensas y brillantes. Tiene golpeador junto a la boca y pines en el puente.', formas: [{ r: [630, 0, 620, 1200] }] }
    ]
  }
};

// ── Geometría ──
const area = f => f.r ? f.r[2] * f.r[3] : f.c ? Math.PI * f.c[2] ** 2
  : Math.abs(f.p.reduce((s, _, i, p) => i % 2 ? s : s + p[i] * p[(i + 3) % p.length] - p[(i + 2) % p.length] * p[i + 1], 0)) / 2;
function dentro(f, x, y) {
  if (f.r) return x >= f.r[0] && x <= f.r[0] + f.r[2] && y >= f.r[1] && y <= f.r[1] + f.r[3];
  if (f.c) return (x - f.c[0]) ** 2 + (y - f.c[1]) ** 2 <= f.c[2] ** 2;
  let si = false; const p = f.p, n = p.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = p[2 * i], yi = p[2 * i + 1], xj = p[2 * j], yj = p[2 * j + 1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) si = !si;
  }
  return si;
}
export const areaZona = z => z.formas.reduce((s, f) => s + area(f), 0);

// Zona tocada en (x, y), en píxeles de la foto: la más pequeña que contiene el punto, o null
export function zonaEn(foto, x, y) {
  let mejor = null, a = Infinity;
  for (const z of foto.zonas) if (z.formas.some(f => dentro(f, x, y))) { const b = areaZona(z); if (b < a) { mejor = z; a = b; } }
  return mejor;
}
// Zonas que valen como respuesta de un ítem: { zona: 'x' } o { zonas: ['x', 'y'] }
export const metasDe = item => item.zonas || [item.zona];
export const acierta = (item, z) => !!z && metasDe(item).some(m => m === z.id || m === z.grupo);
export const fotoDe = (item, cfg = {}) => FOTOS[item.foto || cfg.foto];
