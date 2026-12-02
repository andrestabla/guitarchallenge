// Buscador de acordes público: #/acordes y #/acordes/<símbolo>.
// Ficha del acorde, rejilla para explorar, «¿Qué acorde es?» y acordes de una tonalidad.
import { h, vaciar, diagramaAcorde, botonSonido } from './piezas.js';
import { AIRE, nombreNota } from '../dsp/notas.js';
import { leerAcorde, voicings, identificar, campoArmonico, clavesDe, CALIDADES, cifradoComun, notasDeForma } from '../dsp/voicings.js';
import { LECCIONES } from '../contenido/indice.js';

// La hoja de estilos de las dos vistas se carga sola la primera vez
export function asegurarEstilos() {
  if (typeof document === 'undefined' || !document.head || document.querySelector?.('link[data-gc="buscador"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: new URL('../../css/buscador.css', import.meta.url).href, 'data-gc': 'buscador' }));
}
export const rutaAcorde = s => '#/acordes/' + encodeURIComponent(s);
const sinTildes = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const raizTexto = s => /^[A-G](##|bb|#|b)?/.exec(s)?.[0] ?? s;
// Símbolo para mostrar: C#m7b5 → C♯m7♭5
export const bonito = s => String(s).replace(/(^|\/|\+)([A-G])(#|b)/g, (m, p, l, x) => p + l + (x === '#' ? '♯' : '♭')).replace(/b(?=5|9|13)/g, '♭').replace(/#(?=5|9|11)/g, '♯');

// Lección del curso que enseña un acorde: primero la que lo pide en el reto, si no la que lo dibuja en una figura
export function leccionDeAcorde(claves) {
  if (!claves?.length) return null;
  const enReto = l => (l.reto?.acordes || []).some(k => claves.includes(k));
  const enFigura = l => (l.ensena || []).some(b => b.t === 'fig' && b.fig && (claves.includes(b.fig.acorde) || (b.fig.acordes || []).some(k => claves.includes(k))));
  return LECCIONES.find(enReto) || LECCIONES.find(enFigura) || null;
}

// Sonido: prepara el contexto dentro del clic y rasguea una forma
async function oirForma(ctx, forma, separa = 0.03) {
  const s = ctx?.sonido;
  if (!s || !forma) return;
  await s.preparar();
  s.callar();
  s.rasgueoMidis(notasDeForma(forma), { separa });
}

// ---------- Catálogo para las sugerencias ----------
const RAICES_CAT = ['C', 'C#', 'Db', 'D', 'Eb', 'D#', 'E', 'F', 'F#', 'Gb', 'G', 'Ab', 'G#', 'A', 'Bb', 'A#', 'B'];
let catalogo = null;
function obtenerCatalogo() {
  if (catalogo) return catalogo;
  catalogo = [];
  for (const r of RAICES_CAT) for (const q of CALIDADES) {
    const a = leerAcorde(r + q.k);
    if (a) catalogo.push({ simbolo: a.simbolo, es: a.es, clave: sinTildes(a.simbolo.toLowerCase()), nombre: sinTildes(a.es.toLowerCase()), comun: !/^(Db|D#|Gb|G#|A#)/.test(r) || q.menor });
  }
  return catalogo;
}
function sugerencias(txt, max = 8) {
  const q = sinTildes(txt.trim().toLowerCase()).replace(/\s+/g, ' ');
  if (!q) return [];
  const salida = [], visto = new Set();
  const poner = x => { if (x && !visto.has(x.simbolo) && salida.length < max) { visto.add(x.simbolo); salida.push(x); } };
  const leido = leerAcorde(txt);
  if (leido) poner({ simbolo: leido.simbolo, es: leido.es });
  const sinEsp = q.replace(/\s/g, '');
  const cat = obtenerCatalogo();
  cat.filter(c => c.comun && c.clave.startsWith(sinEsp)).sort((a, b) => a.clave.length - b.clave.length).forEach(poner);
  cat.filter(c => c.comun && c.nombre.startsWith(q)).sort((a, b) => a.nombre.length - b.nombre.length).forEach(poner);
  cat.filter(c => c.comun && c.nombre.includes(q)).forEach(poner);
  return salida;
}

// ---------- Cabecera con el buscador ----------
function cabecera(ctx, inicial, ir) {
  const lista = h('ul.bus-sugerencias', { id: 'bus-sugerencias', role: 'listbox', hidden: true });
  const campo = h('input.campo.bus-campo', {
    type: 'search', id: 'bus-campo', value: inicial || '', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search',
    placeholder: 'Cmaj7, F#m, «Re menor»…', role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': 'bus-sugerencias'
  });
  let activas = [], idx = -1;
  const pintar = () => {
    activas = sugerencias(campo.value);
    idx = -1;
    vaciar(lista);
    activas.forEach((s, k) => lista.append(h('li.bus-sug', {
      id: 'bus-sug-' + k, role: 'option', 'aria-selected': 'false',
      onmousedown: ev => { ev.preventDefault(); ir(s.simbolo); }
    }, h('b', bonito(s.simbolo)), h('span', s.es))));
    lista.hidden = !activas.length;
    campo.setAttribute('aria-expanded', String(!!activas.length));
    campo.removeAttribute('aria-activedescendant');
  };
  const marcar = k => {
    idx = k;
    [...lista.children].forEach((li, j) => li.setAttribute('aria-selected', String(j === k)));
    if (k >= 0) campo.setAttribute('aria-activedescendant', 'bus-sug-' + k); else campo.removeAttribute('aria-activedescendant');
  };
  campo.addEventListener('input', pintar);
  campo.addEventListener('keydown', ev => {
    if (ev.key === 'ArrowDown' && activas.length) { ev.preventDefault(); marcar((idx + 1) % activas.length); }
    else if (ev.key === 'ArrowUp' && activas.length) { ev.preventDefault(); marcar(idx <= 0 ? activas.length - 1 : idx - 1); }
    else if (ev.key === 'Escape') { lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); }
  });
  campo.addEventListener('blur', () => setTimeout(() => { lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); }, 120));
  const enviar = ev => {
    ev.preventDefault();
    if (idx >= 0 && activas[idx]) return ir(activas[idx].simbolo);
    const a = leerAcorde(campo.value);
    if (a) return ir(a.simbolo);
    if (activas[0]) return ir(activas[0].simbolo);
    if (campo.value.trim()) ir(campo.value.trim());
  };
  const rapidos = ['C', 'G', 'D', 'Am', 'Em', 'F', 'Bm', 'E7', 'Cmaj7', 'Dsus4'];
  return h('section.bus-banda.bus-cabecera', { 'aria-labelledby': 'bus-titulo' },
    h('div.ancho',
      h('p.bus-antetitulo', 'Guitar Challenge · Herramientas'),
      h('h1', { id: 'bus-titulo' }, 'Buscador de acordes'),
      h('p.bus-lema', 'Escribe el acorde como lo ves en un cifrado (Cmaj7, F#m, Bb) o como lo dices: «Re menor», «Sol séptima». Te mostramos cómo se arma, cómo suena y en qué lección lo aprendes.'),
      h('form.bus-form', { role: 'search', onsubmit: enviar },
        h('label.bus-oculto', { for: 'bus-campo' }, 'Busca un acorde'),
        h('div.bus-caja', campo, lista),
        h('button.btn.bus-ir', { type: 'submit' }, 'Buscar')),
      h('div.bus-rapidos', h('span', 'Prueba con'), rapidos.map(s => h('a.bus-rapido', { href: rutaAcorde(s) }, bonito(s)))),
      h('p.bus-al-cancionero', h('a', { href: '#/cancionero' }, 'Abre el cancionero del curso'), ' para practicar con canciones de dominio público y piezas originales.')));
}

// ---------- Ficha del acorde ----------
function ficha(ctx, a, limpiar) {
  const formas = voicings(a, 4);
  const claves = clavesDe(a);
  const lec = leccionDeAcorde(claves);
  const pista = h('ol.bus-formas', { tabindex: '0', 'aria-label': 'Formas de tocar ' + a.simbolo });
  formas.forEach((f, k) => pista.append(h('li.bus-forma', { 'aria-label': `Forma ${k + 1} de ${formas.length}` },
    h('div.bus-diagrama', { html: diagramaAcorde({ ...f, es: a.es }) }),
    h('p.bus-forma-pie', h('b', `Forma ${k + 1}`), ' · ', f.base > 1 ? `desde el traste ${f.base}` : f.t.includes(0) ? 'cerca de la cejuela' : 'trastes 1 a 4',
      f.clave ? h('span.bus-curso', 'del curso') : null))));
  const actual = () => Math.max(0, Math.min(formas.length - 1, Math.round(pista.scrollLeft / Math.max(1, pista.firstElementChild?.offsetWidth || 1))));
  const mover = d => { const w = pista.firstElementChild?.offsetWidth || 240; pista.scrollBy({ left: d * w, behavior: 'smooth' }); };
  const contador = h('span.bus-contador', { 'aria-live': 'polite' }, formas.length ? `1 / ${formas.length}` : '');
  let rafScroll = 0;
  pista.addEventListener('scroll', () => { cancelAnimationFrame(rafScroll); rafScroll = requestAnimationFrame(() => { contador.textContent = `${actual() + 1} / ${formas.length}`; }); });
  limpiar.push(() => cancelAnimationFrame(rafScroll));

  const notas = h('ul.bus-notas', a.notas.map(n => h('li.bus-nota',
    h('b', n.latina), h('span.bus-nota-cifrado', n.cifrado), h('span.bus-nota-int', n.intervalo === '1' ? 'raíz' : n.intervalo.replace('b', '♭').replace('#', '♯')))));
  if (a.bajo != null) notas.append(h('li.bus-nota.bajo', h('b', a.bajoNota.latina), h('span.bus-nota-cifrado', a.bajoNota.cifrado), h('span.bus-nota-int', 'bajo')));

  // Relacionados: misma raíz con otra calidad, relativo mayor o menor y dominante
  const raiz = raizTexto(a.simbolo);
  const misma = ['', 'm', '7', 'maj7', 'm7', 'sus2', 'sus4', 'add9', '6', '9', 'dim', 'aug'].filter(k => k !== a.calidad || a.bajo != null).map(k => raiz + k);
  const otros = [];
  if (['m', 'm7', 'm6', 'm9', 'madd9'].includes(a.calidad)) otros.push(['Relativo mayor', cifradoComun(a.raiz + 3) + (a.calidad === 'm7' ? 'maj7' : '')]);
  if (['', 'maj7', '6', 'add9'].includes(a.calidad)) otros.push(['Relativo menor', cifradoComun(a.raiz + 9, true) + (a.calidad === 'maj7' ? 'm7' : 'm')]);
  otros.push(['Su dominante', cifradoComun(a.raiz + 7) + '7']);
  if (a.bajo != null) otros.push(['Sin bajo cambiado', a.simbolo.split('/')[0]]);

  const btnOir = botonSonido('Oír el acorde', () => oirForma(ctx, formas[actual()]), 'primario');
  const btnArpegio = botonSonido('Nota por nota', () => oirForma(ctx, formas[actual()], 0.38));
  if (!ctx?.sonido) { btnOir.disabled = true; btnArpegio.disabled = true; }

  return h('section.bus-banda.bus-ficha', { 'aria-labelledby': 'bus-ficha-titulo' },
    h('div.ancho.bus-ficha-rejilla',
      h('div.bus-ficha-info',
        h('h2.bus-simbolo', { id: 'bus-ficha-titulo', 'aria-label': `${a.simbolo}: ${a.es}` }, bonito(a.simbolo)),
        h('p.bus-nombre', a.es),
        notas,
        h('p.bus-formula', h('span', 'Fórmula'), a.intervalos.map(i => h('b', i.replace('b', '♭').replace('#', '♯')))),
        h('div.fila.bus-acciones', btnOir, btnArpegio),
        lec ? h('a.bus-leccion', { href: `#/l/${lec.id}` },
          h('span.bus-leccion-num', lec.id), h('span', h('small', 'Lo aprendes en la lección'), h('b', lec.titulo)), h('span.bus-flecha', { 'aria-hidden': 'true' }, '→'))
          : null),
      h('div.bus-ficha-formas',
        formas.length ? [
          h('div.bus-carrusel', pista),
          h('div.bus-carrusel-nav',
            h('button.btn.mini.bus-flechita', { type: 'button', 'aria-label': 'Forma anterior', onclick: () => mover(-1) }, '←'),
            contador,
            h('button.btn.mini.bus-flechita', { type: 'button', 'aria-label': 'Forma siguiente', onclick: () => mover(1) }, '→'))
        ] : h('p.nota', 'No encontré una forma cómoda en los primeros 15 trastes. Prueba otra forma de escribirlo.')),
      h('div.bus-relacionados',
        h('h3', 'Acordes relacionados'),
        h('div.bus-rel-grupo', h('span.bus-rel-titulo', 'Misma raíz'), h('div.bus-rel-lista', misma.map(s => h('a.bus-rel', { href: rutaAcorde(s) }, bonito(s))))),
        otros.map(([t, s]) => h('div.bus-rel-grupo', h('span.bus-rel-titulo', t), h('div.bus-rel-lista', h('a.bus-rel.fuerte', { href: rutaAcorde(s) }, bonito(s), h('small', leerAcorde(s)?.es))))))));
}

function noEncontrado(txt) {
  const sug = sugerencias(txt, 6);
  return h('section.bus-banda.bus-ficha', h('div.ancho.bus-vacio',
    h('h2', `No reconozco «${txt}»`),
    h('p', 'Escribe la raíz en mayúscula (C, D, E, F, G, A, B o Do, Re, Mi…) y luego el tipo: m, 7, maj7, m7, sus4, add9, dim, aug, 6, 9, 13 o un bajo con barra, como G/B.'),
    sug.length ? h('div.bus-rel-lista', sug.map(s => h('a.bus-rel', { href: rutaAcorde(s.simbolo) }, bonito(s.simbolo)))) : null));
}

// ---------- Explorar ----------
const COLUMNAS = [['', 'Mayor'], ['m', 'Menor'], ['7', '7'], ['maj7', 'maj7'], ['m7', 'm7'], ['sus4', 'sus4'], ['add9', 'add9'], ['dim', 'dim']];
function explorar(actual) {
  const filas = Array.from({ length: 12 }, (_, pc) => {
    const latina = leerAcorde(cifradoComun(pc))?.raizNota.latina;
    return h('tr',
      h('th', { scope: 'row' }, latina),
      COLUMNAS.map(([k]) => {
        const s = cifradoComun(pc, k === 'm' || k === 'm7' || k === 'dim') + k, a = leerAcorde(s);
        const es = actual && a && actual.raiz === a.raiz && actual.calidad === a.calidad && actual.bajo == null;
        return h('td', h('a.bus-celda', { href: rutaAcorde(s), title: a?.es, 'aria-current': es ? 'page' : null }, bonito(s)));
      }));
  });
  return h('section.bus-banda.bus-explorar', { 'aria-labelledby': 'bus-explorar-titulo' },
    h('div.ancho',
      h('h2', { id: 'bus-explorar-titulo' }, 'Explora los acordes'),
      h('p.bus-intro', 'Doce raíces por las calidades que más vas a encontrar. Toca cualquiera para ver su ficha.'),
      h('div.bus-tabla-caja', { tabindex: '0', role: 'region', 'aria-label': 'Tabla de acordes: desliza para ver todas las columnas' },
        h('table.bus-tabla',
          h('thead', h('tr', h('th', { scope: 'col' }, h('span.bus-oculto', 'Raíz')), COLUMNAS.map(([, t]) => h('th', { scope: 'col' }, t)))),
          h('tbody', filas)))));
}

// ---------- ¿Qué acorde es? ----------
function queAcorde(ctx) {
  const trastes = [-1, -1, -1, -1, -1, -1];
  let desde = 1;
  const mastil = h('div.bus-mastil', { role: 'group', 'aria-label': 'Mástil: elige un traste por cuerda' });
  const resultado = h('div.bus-resultado', { 'aria-live': 'polite' });
  const posicion = h('span.bus-pos');
  const pintarMastil = () => {
    vaciar(mastil);
    posicion.textContent = `Trastes ${desde} a ${desde + 4}`;
    mastil.append(h('div.bus-m-fila.bus-m-cab', { 'aria-hidden': 'true' }, h('span.bus-m-cuerda'), h('span.bus-m-celda', '✕'), h('span.bus-m-celda', '0'),
      Array.from({ length: 5 }, (_, k) => h('span.bus-m-celda', String(desde + k)))));
    for (let i = 5; i >= 0; i--) {
      const fila = h('div.bus-m-fila', { role: 'group', 'aria-label': `${6 - i}.ª cuerda (${nombreNota(AIRE[i])})` }, h('span.bus-m-cuerda', h('b', 6 - i), nombreNota(AIRE[i])));
      const opciones = [-1, 0, ...Array.from({ length: 5 }, (_, k) => desde + k)];
      for (const f of opciones) {
        const on = trastes[i] === f;
        fila.append(h('button.bus-m-celda.bus-m-boton' + (f < 0 ? '.muda' : f === 0 ? '.aire' : ''), {
          type: 'button', 'aria-pressed': String(on),
          'aria-label': f < 0 ? 'Silenciada' : f === 0 ? 'Al aire' : `Traste ${f}`,
          onclick: () => { trastes[i] = on && f >= 0 ? -1 : f; pintarMastil(); pintarResultado(); }
        }, f > 0 ? h('i', { 'aria-hidden': 'true' }) : f < 0 ? '✕' : h('i.anillo', { 'aria-hidden': 'true' })));
      }
      mastil.append(fila);
    }
  };
  const pintarResultado = () => {
    vaciar(resultado);
    const ns = trastes.map((f, i) => (f < 0 ? null : AIRE[i] + f)).filter(n => n != null);
    if (!ns.length) { resultado.append(h('p.bus-res-vacio', 'Pisa trastes en el mástil o deja cuerdas al aire. Aquí aparece el nombre del acorde.')); return; }
    const clases = [...new Set(ns.map(n => n % 12))], bajo = Math.min(...ns) % 12;
    const id = identificar(clases, bajo);
    const forma = { es: id?.es || 'tu acorde', t: [...trastes], d: [] };
    const notasTxt = [...new Set(ns.sort((x, y) => x - y).map(nombreNota))].join(' · ');
    resultado.append(
      h('div.bus-res-diagrama', { html: diagramaAcorde(forma, { compacto: true }) }),
      h('div.bus-res-texto',
        id ? [h('p.bus-res-simbolo', h('a', { href: rutaAcorde(id.simbolo) }, bonito(id.simbolo))), h('p.bus-res-nombre', id.es)]
          : h('p.bus-res-nombre', clases.length < 3 ? 'Toca al menos tres notas distintas.' : 'Esas notas no forman un acorde que reconozca.'),
        h('p.nota', 'Suenan: ', notasTxt),
        id?.alternativas?.length ? h('p.nota', 'También se puede leer como ', id.alternativas.map((s, k) => [k ? ', ' : '', h('a', { href: rutaAcorde(s) }, bonito(s))])) : null,
        h('div.fila', botonSonido('Oír', () => oirForma(ctx, forma)), h('button.btn.mini', { type: 'button', onclick: () => { trastes.fill(-1); pintarMastil(); pintarResultado(); } }, 'Empezar de nuevo'))));
  };
  pintarMastil(); pintarResultado();
  const correr = d => { desde = Math.max(1, Math.min(12, desde + d)); trastes.forEach((f, i) => { if (f > 0 && (f < desde || f > desde + 4)) trastes[i] = -1; }); pintarMastil(); pintarResultado(); };
  return h('section.bus-banda.bus-que', { 'aria-labelledby': 'bus-que-titulo' },
    h('div.ancho',
      h('h2', { id: 'bus-que-titulo' }, '¿Qué acorde es?'),
      h('p.bus-intro', 'Encontraste una forma en un video o te salió una por accidente. Márcala cuerda por cuerda y te decimos cómo se llama.'),
      h('div.bus-que-rejilla',
        h('div.bus-que-mastil',
          h('div.bus-pos-nav', h('button.btn.mini', { type: 'button', 'aria-label': 'Trastes más graves', onclick: () => correr(-1) }, '←'), posicion,
            h('button.btn.mini', { type: 'button', 'aria-label': 'Trastes más agudos', onclick: () => correr(1) }, '→')),
          mastil),
        resultado)));
}

// ---------- Acordes de una tonalidad ----------
const TONICAS = { mayor: ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'], menor: ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'] };
function tonalidad(ctx, a, limpiar) {
  let pc = a ? a.raiz : 7, modo = a?.menor ? 'menor' : 'mayor', septimas = false;
  const selTonica = h('select.campo.bus-select', { 'aria-label': 'Tónica' });
  const rejilla = h('ol.bus-grados'), titulo = h('h3.bus-ton-titulo'), consejo = h('p.nota');
  const botonesModo = ['mayor', 'menor'].map(m => h('button.bus-seg', { type: 'button', 'aria-pressed': 'false', onclick: () => { modo = m; pintar(); } }, m === 'mayor' ? 'Mayor' : 'Menor'));
  const chkSept = h('input', { type: 'checkbox', onchange: e => { septimas = e.target.checked; pintar(); } });
  let campo = [];
  const pintar = () => {
    vaciar(selTonica);
    TONICAS[modo].forEach((t, k) => { const o = h('option', { value: k }, leerAcorde(t).raizNota.latina + ' (' + bonito(t) + ')'); if (k === pc) o.selected = true; selTonica.append(o); });
    botonesModo.forEach((b, k) => b.setAttribute('aria-pressed', String((k === 0) === (modo === 'mayor'))));
    campo = campoArmonico(TONICAS[modo][pc], modo, septimas);
    titulo.textContent = `Campo armónico de ${leerAcorde(TONICAS[modo][pc]).raizNota.latina} ${modo}`;
    consejo.textContent = modo === 'mayor'
      ? 'Los grados I, IV y V son los acordes mayores que más se usan; vi es el relativo menor. El vii° casi no aparece en canciones populares.'
      : `En menor, el v suele tocarse mayor (${bonito(cifradoComun(pc + 7) + (septimas ? '7' : ''))}) para que tire con fuerza hacia la tónica. Esa nota prestada viene de la menor armónica.`;
    vaciar(rejilla);
    campo.forEach(({ grado, acorde }) => {
      const f = voicings(acorde, 1)[0];
      rejilla.append(h('li.bus-grado',
        h('span.bus-grado-num', grado),
        h('a.bus-grado-acorde', { href: rutaAcorde(acorde.simbolo) }, bonito(acorde.simbolo)),
        h('span.bus-grado-nombre', acorde.es),
        f ? h('div.bus-grado-diagrama', { html: diagramaAcorde({ ...f, es: acorde.es }, { compacto: true }) }) : null));
    });
  };
  selTonica.addEventListener('change', () => { pc = Number(selTonica.value); pintar(); });
  let tempo = 0;
  limpiar.push(() => clearTimeout(tempo));
  const oirTodos = async () => {
    const s = ctx?.sonido;
    if (!s) return;
    await s.preparar(); s.callar();
    const t0 = s.ahora + 0.1;
    campo.forEach(({ acorde }, k) => { const f = voicings(acorde, 1)[0]; if (f) s.rasgueoMidis(notasDeForma(f), { en: t0 + k * 0.9, separa: 0.025 }); });
    const lis = [...rejilla.children];
    lis.forEach((li, k) => { setTimeout(() => { lis.forEach(x => x.classList.remove('sonando')); li.classList.add('sonando'); }, 100 + k * 900); });
    clearTimeout(tempo); tempo = setTimeout(() => lis.forEach(x => x.classList.remove('sonando')), 100 + campo.length * 900 + 600);
  };
  pintar();
  const btnTodos = botonSonido('Oír los siete', oirTodos);
  if (!ctx?.sonido) btnTodos.disabled = true;
  return h('section.bus-banda.bus-tonalidad', { 'aria-labelledby': 'bus-ton-h' },
    h('div.ancho',
      h('h2', { id: 'bus-ton-h' }, 'Acordes de una tonalidad'),
      h('p.bus-intro', 'Elige una tonalidad y mira los siete acordes que salen de su escala, con su grado. Así entiendes por qué ciertos acordes suenan bien juntos.'),
      h('div.bus-ton-controles',
        h('label.bus-ton-campo', h('span', 'Tónica'), selTonica),
        h('div.bus-segmentos', { role: 'group', 'aria-label': 'Modo' }, botonesModo),
        h('label.bus-check', chkSept, h('span', 'Con séptimas')),
        btnTodos),
      titulo, rejilla, consejo));
}

// ---------- Vista ----------
export function vistaAcordes(ruta = '', ctx = {}) {
  asegurarEstilos();
  const limpiar = [];
  const texto = (() => { try { return decodeURIComponent(String(ruta || '').replace(/^\//, '')).trim(); } catch { return String(ruta).replace(/^\//, ''); } })();
  const ir = s => { const destino = rutaAcorde(s); if (ctx?.irA) ctx.irA(destino); else if (typeof location !== 'undefined') location.hash = destino; };
  const a = texto ? leerAcorde(texto) : null;
  const el = h('div.bus-vista',
    cabecera(ctx, a ? a.simbolo : texto, ir),
    texto ? (a ? ficha(ctx, a, limpiar) : noEncontrado(texto)) : null,
    explorar(a),
    queAcorde(ctx),
    tonalidad(ctx, a, limpiar));
  return {
    el,
    desmontar() {
      limpiar.forEach(f => { try { f(); } catch {} });
      try { ctx?.sonido?.callar(); } catch {}
    }
  };
}
