// Portada pública: qué es Guitar Challenge, las herramientas libres como una tabla de pedales,
// cómo funciona cada lección, los cuatro niveles como sobres de cuerdas, el ingreso y las preguntas.
import { h } from './piezas.js';
import { icono } from './iconos.js';
import { NIVELES, LECCIONES } from '../contenido/indice.js';
import { actual, enlace } from './portada.js';
import { bloqueGoogle, otrasFormas } from './entrar.js';
import * as P from '../progreso.js';
import * as cuenta from '../cuenta.js';

const ico = (n, o) => h('span.ico-caja', { html: icono(n, o) });
// Calibres de un juego de cuerdas, por nivel (el sobre muestra los de la 1.ª a la 6.ª)
const CALIBRES = ['010 · 014 · 023 · 030 · 039 · 047', '011 · 015 · 022 · 032 · 042 · 052', '011 · 014 · 018 · 028 · 038 · 049', '012 · 016 · 024 · 032 · 042 · 053'];

// Un pedal de efecto. vista: el visor del pedal; perillas: rótulos de las tres perillas
function pedal({ href, nombre, sub, acabado, vista, perillas, libre }) {
  return h('a.pedal', { href, 'data-acabado': acabado },
    h('span.pedal-jack.izq'), h('span.pedal-jack.der'),
    h('span.pedal-perillas', perillas.map((p, i) => h('span.perilla', { style: `--giro:${[-50, 20, 70][i]}deg` }, h('i'), h('small', p)))),
    h('span.pedal-visor', vista),
    h('span.pedal-nombre', nombre),
    h('span.pedal-sub', sub),
    h('span.pedal-pie', h('span.led'), h('span.pisador'), h('span.pedal-libre', libre ? 'Sin cuenta' : 'Con tu cuenta')));
}

function tablaDePedales() {
  return h('div.tabla-pedales', { role: 'list', 'aria-label': 'Herramientas' },
    pedal({ href: '#/afinador', nombre: 'Afinador', sub: 'Las seis cuerdas con el micrófono', acabado: 'lago', perillas: ['Nota', 'Cents', 'Modo'], libre: true,
      vista: h('span.visor-afinador', h('b', 'E'), h('span.mini-aguja', h('i')), h('small', '82,4 Hz')) }),
    pedal({ href: '#/acordes', nombre: 'Acordes', sub: 'Cualquier acorde, todas sus formas', acabado: 'ambar', perillas: ['Raíz', 'Tipo', 'Forma'], libre: true,
      vista: h('span.visor-acorde', { html: '<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M8 6h44M8 16h44M8 26h44M8 36h44M8 6v30M16.8 6v30M25.6 6v30M34.4 6v30M43.2 6v30M52 6v30"/><circle cx="21.2" cy="11" r="3.6"/><circle cx="38.8" cy="21" r="3.6"/><circle cx="47.6" cy="21" r="3.6"/></svg>' }, h('b', 'Am')) }),
    pedal({ href: '#/cancionero', nombre: 'Cancionero', sub: 'Canciones con su cifrado completo', acabado: 'fiesta', perillas: ['Tono', 'Capo', 'Tempo'], libre: true,
      vista: h('span.visor-cifra', 'C  G  Am  F') }),
    pedal({ href: '#/ruta', nombre: 'Mi ruta', sub: '128 lecciones que te escuchan', acabado: 'golpeador', perillas: ['Nivel', 'Lección', 'Púas'], libre: false,
      vista: h('span.visor-ruta', h('b', '1.01'), h('i'), h('b', '4.32')) }));
}

function banderaIngreso() {
  const u = cuenta.estado().usuario;
  if (u) {
    const sigue = actual(), hechas = LECCIONES.filter(l => P.superada(l.id)).length;
    return h('div.ingreso.panel',
      h('p.ingreso-hola', `Hola, ${(u.nombre || '').split(' ')[0] || 'de nuevo'}.`),
      h('p', hechas ? `Llevas ${hechas} de ${LECCIONES.length} lecciones. Sigue la ${sigue.id}: ${sigue.titulo}.` : 'Tu ruta empieza en la lección 1.01.'),
      h('a.btn.primario.grande', { href: enlace(sigue) }, ico('derecha'), hechas || P.de(sigue.id) ? `Seguir en la ${sigue.id}` : 'Empezar la 1.01'),
      h('a.enlace-ruta', { href: '#/ruta' }, 'Ver toda mi ruta'));
  }
  return h('div.ingreso.panel',
    h('p.ingreso-hola', 'Empieza hoy, sin pagar'),
    h('p', 'Crea tu cuenta gratis: las 10 primeras lecciones son libres y tu avance queda guardado.'),
    bloqueGoogle({ ancho: 300 }),
    otrasFormas());
}

export function vistaInicio() {
  const el = h('div.inicio',
    // 1. Banda verde surf: título, ingreso y la tabla de pedales
    h('section.portada-banda',
      h('div.ancho.portada-cab',
        h('div.portada-txt',
          h('p.firma', 'Un proyecto sin ánimo de lucro de ', h('b', 'Rico Producciones')),
          h('h1', 'Aprende guitarra a tu ritmo, con una app que te escucha tocar.'),
          h('p.bajada', 'Para quienes aprenden por su cuenta: 128 lecciones de principiante a creativo, y una aplicación que oye tu guitarra por el micrófono y te dice qué sonó bien.')),
        banderaIngreso()),
      h('div.ancho', tablaDePedales())),

    // 2. Qué es
    h('section.que-es.ancho',
      h('div.que-es-txt',
        h('h2', 'Hecho para autodidactas. Empiezas sin pagar.'),
        h('p', 'Guitar Challenge nace en Rico Producciones para quien quiere tocar y no tiene profesor a mano. Cada lección te enseña algo concreto, te lo muestra sonando, te deja practicarlo y luego escucha cómo lo tocas tú.'),
        h('p', 'Creas tu cuenta (con Google o con tu correo) y haces las 10 primeras lecciones sin pagar. Desde la 1.11 la ruta sigue con un aporte pequeño, desde 2,50 USD al mes, que paga servidores, videos y nuevas lecciones. Sin publicidad y sin vender tus datos.'),
        h('p', h('a', { href: '#/aportes' }, 'Ver los aportes'))),
      h('dl.cifras-sitio',
        h('div', h('dt', 'lecciones, en cuatro niveles'), h('dd', '128')),
        h('div', h('dt', 'canciones con su cifrado'), h('dd', '59')),
        h('div', h('dt', 'lecciones libres para empezar'), h('dd', '10')))),

    // 3. Cómo funciona
    h('section.como', { id: 'como' }, h('div.ancho',
      h('h2', 'Cada lección tiene cuatro momentos'),
      h('ol.como-pasos',
        [['ensena', 'Se enseña', 'Qué es, por qué importa y cómo se hace, con figuras, tablaturas y ejemplos que puedes escuchar.'],
          ['muestra', 'Se muestra', 'La aplicación toca el ejemplo y lo pasa por el mismo comprobador que usarás tú.'],
          ['practica', 'Se practica', 'Más lento y sin presión. Ves en vivo cada golpe, cada nota y cada acorde.'],
          ['valida', 'Se valida', 'El reto: la app escucha tu guitarra y te da de una a tres púas.']]
          .map(([i, t, d], k) => h('li', h('span.como-traste', `${k + 1}`), ico(i, { clase: 'l' }), h('h3', t), h('p', d)))),
      h('p.nota.como-nota', ico('microfono', { clase: 's' }), 'El sonido se analiza en tu equipo y no se graba. Si no tienes la guitarra a mano, una guitarra simulada toca por ti.'))),

    // 4. Niveles: sobres de cuerdas
    h('section.niveles-curso.ancho', { id: 'niveles-curso' },
      h('div.seccion-cab', h('h2', 'Cuatro juegos de cuerdas, de principiante a creativo'), h('p', 'Cada nivel es una cuerda de metal. Al superarlo, la ganas como insignia.')),
      h('div.sobres', NIVELES.map((n, i) => h('article.sobre-cuerdas', { 'data-metal': n.metal },
        h('div.sobre-tapa', h('span.sobre-nivel', `Nivel ${n.n}`), h('span.bobina'), h('span.sobre-calibre.mono', { 'aria-label': `Calibres ${CALIBRES[i]}` }, CALIBRES[i].split(' · ').reduce((a, c, k) => (a[k > 2 ? 1 : 0].push(c), a), [[], []]).map(g => h('span', g.join(' '))))),
        h('h3', n.insignia), h('p.sobre-lema', n.lema),
        h('p.sobre-desc', n.descripcion),
        h('ul.sobre-temas', n.bloques.slice(0, 5).map(b => h('li', b.titulo)), n.bloques.length > 5 ? h('li', `y ${n.bloques.length - 5} temas más`) : null),
        h('p.sobre-datos.num-tab', `${n.lecciones.length} lecciones · unas ${n.semanas} semanas`))))),

    // 5. Ingreso
    h('section.banda-entrar', h('div.ancho.banda-entrar-rejilla',
      h('div', h('h2', 'Solo necesitas una cuenta gratis'),
        h('p', 'Entra con Google en un clic o crea tu cuenta con tu correo y una contraseña. Al entrar ves tu ruta, tus púas y tus insignias, y tu avance te sigue a cualquier equipo. Nunca vendemos tus datos.')),
      cuenta.estado().usuario ? h('a.btn.primario.grande', { href: '#/ruta' }, ico('ruta'), 'Ir a mi ruta') : h('div.google', bloqueGoogle({ ancho: 300 }), otrasFormas()))),

    // 6. Preguntas
    h('section.preguntas.ancho', { id: 'preguntas' },
      h('h2', 'Preguntas frecuentes'),
      h('div.preguntas-lista', [
        ['¿Cuánto cuesta?', 'Crear la cuenta y las 10 primeras lecciones no cuestan nada, igual que el cancionero, el buscador de acordes y el afinador. Desde la lección 1.11 la ruta sigue con un aporte: 5 USD al mes, 10 USD por tres meses, 18 USD por seis meses o 30 USD al año.'],
        ['¿Por qué un aporte, si es sin ánimo de lucro?', 'Porque mantener la plataforma cuesta: servidores, base de datos, grabación de videos y nuevas lecciones. Rico Producciones no reparte ganancias; los aportes se usan para sostener y hacer crecer el proyecto. No mostramos publicidad.'],
        ['¿Cómo pago y cómo cancelo?', 'Con tarjeta, PayPal, Mercado Pago o Wompi (PSE, Nequi y tarjetas en Colombia), según lo que esté disponible en tu país. Los planes se renuevan solos y puedes cancelar la renovación cuando quieras; conservas el acceso hasta el final del periodo pagado. Con Wompi pagas cada periodo, sin cobros automáticos.'],
        ['¿Cómo creo mi cuenta?', 'Con tu cuenta de Google en un clic, o con tu correo, un usuario y una contraseña. Si olvidas la contraseña, te enviamos un enlace al correo para elegir una nueva. El cancionero, el buscador de acordes y el afinador se usan sin cuenta.'],
        ['¿Qué datos guardan de mí?', 'Los de tu perfil: nombres, correo, país, rango de edad, género, nivel con la guitarra e intereses musicales, y tu foto si decides subirla. También las púas que ganas en cada lección. Los cambias cuando quieras desde «Mi perfil». No compartimos ni vendemos nada.'],
        ['¿El micrófono graba lo que toco?', 'No. El navegador analiza el sonido en tu propio equipo para reconocer notas, acordes y golpes. Ningún audio se guarda ni se envía.'],
        ['¿Necesito saber algo de música?', 'No. El nivel 1 empieza por las partes de la guitarra, cómo sentarte y cómo afinar. Llegarás a componer en el nivel 4.'],
        ['¿Qué guitarra necesito?', 'Cualquiera: acústica, clásica o eléctrica. Con una eléctrica sin amplificador, acerca el micrófono a las cuerdas o usa el amplificador a volumen bajo.'],
        ['¿Por qué el cancionero no tiene letras?', 'Por respeto a los derechos de autor mostramos solo el cifrado de piezas de dominio público y ejercicios originales. Para otras canciones te enlazamos a sitios especializados.'],
        ['¿Funciona en el celular?', 'Sí, en el navegador de cualquier celular, tableta o computador con micrófono. En un lugar silencioso funciona mejor.']
      ].map(([q, r]) => h('details.pregunta', h('summary', q, h('span.ico-caja', { html: icono('mas', { clase: 's' }) })), h('p', r))))));
  return { el };
}
