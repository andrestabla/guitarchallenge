// Afinador cromático, público y sin cuenta. Escucha por el micrófono con el mismo
// detector de altura (YIN) de las lecciones. Modo automático: busca la cuerda más cercana; o fija una cuerda.
import { h } from './piezas.js';
import { icono } from './iconos.js';
import { frecAMidi, nombreNota, cifradoNota } from '../dsp/notas.js';

const ico = (n, o) => h('span.ico-caja', { html: icono(n, o) });
// Afinaciones de la 6.ª a la 1.ª, en MIDI
const AFINACIONES = [
  ['estandar', 'Estándar · E A D G B E', [40, 45, 50, 55, 59, 64]],
  ['dropd', 'Drop D · D A D G B E', [38, 45, 50, 55, 59, 64]],
  ['medio', 'Medio tono abajo · E♭ A♭ D♭ G♭ B♭ E♭', [39, 44, 49, 54, 58, 63]],
  ['dadgad', 'DADGAD · D A D G A D', [38, 45, 50, 55, 57, 62]],
  ['openg', 'Sol abierto · D G D G B D', [38, 43, 50, 55, 59, 62]],
  ['opend', 'Re abierto · D A D F♯ A D', [38, 45, 50, 54, 57, 62]]
];
const ORD = ['6.ª', '5.ª', '4.ª', '3.ª', '2.ª', '1.ª'];
const TOL = 5;                // cents: «afinada»
const SOSTENER = 0.8;         // segundos en punto para dar la cuerda por afinada
const LEJOS = 1.5;            // semitonos: más allá se habla de trastes, no de cents

// Consejo cuando la cuerda suena lejos de su nota (más de LEJOS semitonos). Da por hecho que es la cuerda
// correcta y dice qué hacer: tensar o aflojar, y cuánto, en trastes (un traste = medio tono).
// Una octava justa por encima suele ser un armónico que oyó el detector, no la cuerda desafinada.
// midiReal: altura oída (con decimales); objetivo: MIDI de la cuerda; i: 0 = 6.ª … 5 = 1.ª; auto: modo automático.
export function consejoLejos(midiReal, objetivo, i, auto = false) {
  const d = midiReal - objetivo, n = Math.round(Math.abs(d)), oida = cifradoNota(Math.round(midiReal)), meta = cifradoNota(objetivo);
  const cuerda = `la ${ORD[i]} cuerda`, otra = auto ? ' ¿Es otra cuerda? Fíjala abajo.' : '';
  if (d > 0 && n % 12 === 0 && Math.abs(d - n) < 0.5)
    return `Suena ${oida}, la nota de ${cuerda} pero ${n === 12 ? 'una octava' : n === 24 ? 'dos octavas' : 'varias octavas'} más aguda: el afinador captó un armónico. Tócala más suave, con la yema, y déjala sonar.`;
  const trastes = `${n === 1 ? 'un traste' : `unos ${n} trastes`}`;
  return d < 0
    ? `Está muy baja: suena ${oida}, ${trastes} por debajo de ${meta}. Tensa ${cuerda}: gira la clavija despacio y mira cómo la nota sube hasta ${meta}.${otra}`
    : `Está muy alta: suena ${oida}, ${trastes} por encima de ${meta}. Afloja ${cuerda} hasta quedar por debajo de ${meta} y vuelve a subir despacio hasta la nota.${otra}`;
}

export function vistaAfinador(_, ctx) {
  const { sonido } = ctx;
  let afin = AFINACIONES[0], fija = null, ref = 440, quitar = null, ultima = 0, enPunto = 0, ultT = 0;
  const hechas = new Set(), lecturas = [];
  try { const g = JSON.parse(localStorage.getItem('gc-afinador') || '{}'); afin = AFINACIONES.find(a => a[0] === g.afin) || afin; ref = Number(g.ref) >= 430 && Number(g.ref) <= 450 ? Number(g.ref) : 440; } catch {}
  const guardar = () => { try { localStorage.setItem('gc-afinador', JSON.stringify({ afin: afin[0], ref })); } catch {} };
  const frecDe = m => ref * Math.pow(2, (m - 69) / 12);

  // Escala de la aguja: −50 a +50 cents en 100° de arco
  const marcas = [];
  for (let c = -50; c <= 50; c += 5) {
    const a = (c / 50) * 50 * Math.PI / 180, l = c % 25 === 0 ? 26 : c % 10 === 0 ? 18 : 11;
    marcas.push(`<line x1="${200 + Math.sin(a) * 168}" y1="${210 - Math.cos(a) * 168}" x2="${200 + Math.sin(a) * (168 - l)}" y2="${210 - Math.cos(a) * (168 - l)}" class="${c === 0 ? 'cero' : ''}"/>`);
  }
  const rotulos = [-50, -25, 25, 50].map(c => { const a = (c / 50) * 50 * Math.PI / 180; return `<text x="${200 + Math.sin(a) * 186}" y="${210 - Math.cos(a) * 186 + 5}">${c > 0 ? '+' : '−'}${Math.abs(c)}</text>`; }).join('');
  const dial = h('div.af-dial', { html: `<svg viewBox="0 0 400 230" aria-hidden="true">
    <path d="M${200 - Math.sin(50 * Math.PI / 180) * 168} ${210 - Math.cos(50 * Math.PI / 180) * 168}A168 168 0 0 1 ${200 + Math.sin(50 * Math.PI / 180) * 168} ${210 - Math.cos(50 * Math.PI / 180) * 168}" class="af-arco"/>
    <path d="M${200 - Math.sin(5 * Math.PI / 180) * 168} ${210 - Math.cos(5 * Math.PI / 180) * 168}A168 168 0 0 1 ${200 + Math.sin(5 * Math.PI / 180) * 168} ${210 - Math.cos(5 * Math.PI / 180) * 168}" class="af-zona"/>
    <g class="af-marcas">${marcas.join('')}</g><g class="af-rotulos">${rotulos}</g>
    <g class="af-aguja"><line x1="200" y1="210" x2="200" y2="56"/><circle cx="200" cy="210" r="11"/></g></svg>` });
  const notaEl = h('b.af-gran', '–'), octEl = h('sub', ''), centsEl = h('span.af-cents.num-tab', 'Toca una cuerda'), hzEl = h('span.af-hz.num-tab', '');
  const consejo = h('p.af-consejo', { role: 'status', 'aria-live': 'polite' }, 'Elige con qué vas a sonar y toca una cuerda al aire.');
  const sostener = h('div.af-sostener', h('i'));
  const cuerdas = h('div.af-cuerdas', { role: 'group', 'aria-label': 'Cuerdas' });
  const modoAuto = h('button.btn.mini', { type: 'button', 'aria-pressed': 'true', onclick: () => { fija = null; pintarCuerdas(); } }, 'Automático');

  function pintarCuerdas() {
    modoAuto.setAttribute('aria-pressed', String(fija == null));
    cuerdas.replaceChildren(...afin[2].map((m, i) => h('button.af-cuerda' + (fija === i ? '.fija' : '') + (hechas.has(i) ? '.hecha' : ''), {
      type: 'button', 'data-i': i, 'aria-pressed': String(fija === i), title: `Fijar la ${ORD[i]} cuerda`,
      onclick: () => { fija = fija === i ? null : i; pintarCuerdas(); }
    }, h('span.af-c-ord', ORD[i]), h('b', cifradoNota(m)), h('span.af-c-hz.num-tab', `${frecDe(m).toFixed(1).replace('.', ',')} Hz`), h('i.af-c-hilo', { style: `--grosor:${(3.4 - i * 0.45).toFixed(2)}px` }), h('span.af-c-ok', { html: icono('check', { clase: 's' }) }))));
  }

  function pintar(frec) {
    const panel = el.querySelector('.af-pantalla');
    if (!frec) { panel.classList.add('quieto'); return; }
    panel.classList.remove('quieto');
    const midiReal = frecAMidi(frec * 440 / ref);
    // Cuerda objetivo: la fijada o la más cercana de la afinación
    let i = fija;
    if (i == null) { let mejor = Infinity; afin[2].forEach((m, k) => { const d = Math.abs(midiReal - m); if (d < mejor) { mejor = d; i = k; } }); }
    const objetivo = afin[2][i], lejos = Math.abs(midiReal - objetivo) > LEJOS;
    // Si está muy lejos de la cuerda, se muestra la nota cromática más cercana
    const midiNota = lejos ? Math.round(midiReal) : objetivo;
    const cents = (midiReal - midiNota) * 100;
    notaEl.textContent = cifradoNota(midiNota); octEl.textContent = String(Math.floor(midiNota / 12) - 1);
    // Lejos, los cents se medirían contra la nota oída y la aguja quedaría al centro: va pegada al lado
    // hacia el que está la cuerda, y la lectura dice cuántos trastes faltan.
    const trastes = Math.round(midiReal - objetivo);
    centsEl.textContent = lejos ? `${Math.abs(trastes)} ${Math.abs(trastes) === 1 ? 'traste' : 'trastes'} ${trastes < 0 ? 'abajo' : 'arriba'}`
      : `${cents > 0.5 ? '+' : cents < -0.5 ? '−' : ''}${Math.abs(Math.round(cents))} cents`;
    hzEl.textContent = `${frec.toFixed(1).replace('.', ',')} Hz · ${nombreNota(midiNota)}`;
    const ang = lejos ? (midiReal < objetivo ? -52 : 52) : Math.max(-52, Math.min(52, cents / 50 * 50));
    dial.querySelector('.af-aguja').style.transform = `rotate(${ang}deg)`;
    const bien = !lejos && Math.abs(cents) <= TOL;
    panel.classList.toggle('en-punto', bien);
    cuerdas.querySelectorAll('.af-cuerda').forEach(b => b.classList.toggle('ahora', Number(b.dataset.i) === i));
    const ahora = performance.now() / 1000, dt = Math.min(0.2, ahora - (ultT || ahora)); ultT = ahora;
    enPunto = bien ? enPunto + dt : Math.max(0, enPunto - dt * 2);
    sostener.firstChild.style.width = `${Math.min(1, enPunto / SOSTENER) * 100}%`;
    if (enPunto >= SOSTENER && !hechas.has(i)) { hechas.add(i); pintarCuerdas(); }
    consejo.textContent = lejos ? consejoLejos(midiReal, objetivo, i, fija == null)
      : bien ? (hechas.size === 6 ? 'Las seis cuerdas quedaron afinadas.' : `${ORD[i]} cuerda afinada. Sigue con otra.`)
        : cents < 0 ? `Está baja: tensa la ${ORD[i]} cuerda poco a poco.` : `Está alta: afloja la ${ORD[i]} cuerda y vuelve a subir hasta la nota.`;
  }

  function escuchar() {
    if (quitar || !sonido.motor) return;
    quitar = sonido.motor.on('altura', p => {
      if (!p?.frec || (p.claridad ?? 1) < 0.8 || p.frec < 60 || p.frec > 1200) {
        if (performance.now() - ultima > 400) { lecturas.length = 0; pintar(null); }
        return;
      }
      ultima = performance.now();
      lecturas.push(p.frec); if (lecturas.length > 5) lecturas.shift();
      pintar([...lecturas].sort((a, b) => a - b)[lecturas.length >> 1]);   // mediana: menos saltos
    });
  }
  const fuenteTxt = h('span');
  const pintarFuente = () => { fuenteTxt.parentNode && (fuenteTxt.parentNode.dataset.f = sonido.fuente || ''); fuenteTxt.textContent = sonido.fuente === 'mic' ? 'Escuchando el micrófono' : sonido.fuente === 'sim' ? 'Modo de prueba' : 'Sin sonido'; };
  const empezar = h('button.btn.primario.grande', { type: 'button', onclick: () => ctx.elegirFuente() }, ico('microfono'), 'Afinar con el micrófono');
  const sel = h('select.campo', { id: 'af-afinacion', onchange: ev => { afin = AFINACIONES.find(a => a[0] === ev.target.value); hechas.clear(); guardar(); pintarCuerdas(); } },
    AFINACIONES.map(a => h('option', { value: a[0], selected: a === afin }, a[1])));
  const refTxt = h('output.num-tab', `${ref} Hz`);
  const cambiarRef = d => { ref = Math.max(430, Math.min(450, ref + d)); refTxt.textContent = `${ref} Hz`; guardar(); pintarCuerdas(); };
  let osc = null;
  const oirRef = h('button.btn', { type: 'button', onclick: async () => {
    await sonido.preparar(); const i = fija ?? 0;
    sonido.nota(afin[2][i], { cents: 1200 * Math.log2(ref / 440), cuerda: 'ref' });
    oirRef.querySelector('span:last-child').textContent = `Oír la ${ORD[i]} (${cifradoNota(afin[2][i])})`;
  } }, ico('sonido'), h('span', 'Oír la nota de referencia'));

  const el = h('div.vista-afinador',
    h('section.af-banda', h('div.ancho.af-rejilla',
      h('div.af-pantalla.quieto',
        h('div.af-cab', h('h1', 'Afinador'), h('p.af-fuente', h('span.punto'), fuenteTxt)),
        dial,
        h('div.af-lectura', h('span.af-nota-caja', notaEl, octEl), h('div.af-datos', centsEl, hzEl)),
        sostener),
      h('div.af-lado',
        h('div.af-empezar', empezar),
        consejo,
        h('div.af-ajustes.panel',
          h('label', { for: 'af-afinacion' }, 'Afinación'), sel,
          h('div.af-ref', h('span', 'Referencia La4'), h('div.fila', h('button.btn.mini', { type: 'button', 'aria-label': 'Bajar la referencia', onclick: () => cambiarRef(-1) }, '−'), refTxt, h('button.btn.mini', { type: 'button', 'aria-label': 'Subir la referencia', onclick: () => cambiarRef(1) }, '+'))),
          h('div.af-modo', h('span', 'Cuerda'), h('div.fila', modoAuto, h('span.nota', 'o toca una cuerda abajo para fijarla'))),
          oirRef)))),
    h('section.ancho.af-cuerdas-sec', h('h2', 'Las seis cuerdas'), cuerdas,
      h('div.af-ayuda',
        h('div', h('h3', 'Cómo afinar'), h('ol',
          h('li', 'Pulsa una cuerda al aire y déjala sonar. Si la aguja va a la izquierda, la cuerda está baja.'),
          h('li', 'Gira la clavija despacio. Es mejor llegar a la nota desde abajo: la cuerda se queda en su sitio.'),
          h('li', 'Cuando la barra verde se llena, esa cuerda quedó afinada. Repasa todas al final: al tensar una, las otras se mueven un poco.'))),
        h('div', h('h3', '¿La aguja salta?'), h('p', 'Toca más suave y con la yema, lejos de otros ruidos. Si la cuerda está muy lejos de la nota, el afinador te dice qué nota oye, si hay que tensar o aflojar y cuántos trastes faltan.')),
        h('div', h('h3', 'Sin cuenta, sin grabar'), h('p', 'El afinador es libre. El sonido se analiza en tu equipo y no se guarda. Si quieres aprender a afinar de oído, está en la lección 1.07 de tu ruta.')))));
  pintarCuerdas(); pintarFuente();
  const vigia = setInterval(() => { pintarFuente(); escuchar(); empezar.hidden = !!sonido.fuente; }, 300);
  escuchar(); empezar.hidden = !!sonido.fuente;
  return { el, desmontar: () => { clearInterval(vigia); quitar?.(); osc?.stop?.(); } };
}
