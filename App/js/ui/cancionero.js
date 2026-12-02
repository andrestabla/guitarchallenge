// Cancionero público: #/cancionero y #/cancionero/<slug>.
// Solo el repertorio del curso (dominio público u original). Se muestra cifrado por compases o tablatura: nunca letra.
import { h, vaciar, diagramaAcorde, botonSonido } from './piezas.js';
import { icono } from './iconos.js';
import { ACORDES, leerNotas, leerCompases } from '../dsp/notas.js';
import { leerAcorde, voicings, transponer, clavesDe, notasDeForma } from '../dsp/voicings.js';
import { LECCIONES, NIVELES } from '../contenido/indice.js';
import { tocar } from './reproductor.js';
import { partitura, rejilla, medidas } from '../motor/interprete.js';
import { asegurarEstilos, rutaAcorde, bonito } from './buscador.js';

const sinTildes = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
const normal = s => sinTildes(s).toLowerCase().replace(/\s+/g, ' ').trim();
const slugDe = s => normal(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const esOriginal = c => /original/i.test(c.fuente || '');
const compasTxt = c => (c === 6 ? '6/8' : `${c}/4`);
const partes = tok => (tok === '%' || tok === '-' ? [] : tok.split('+'));

// ---------- Lista de canciones ----------
let cache = null;
// Retos de canción o melodía con título, sin duplicados por título, en el orden del curso
export function canciones() {
  if (cache) return cache;
  const porTitulo = new Map(), slugs = new Set();
  for (const l of LECCIONES) {
    const r = l.reto;
    if (!r || !r.titulo || (r.comprobador !== 'cancion' && r.comprobador !== 'melodia')) continue;
    const k = normal(r.titulo);
    if (porTitulo.has(k)) { porTitulo.get(k).otras.push(l.id); continue; }
    let slug = slugDe(r.titulo) || l.id.replace('.', '-');
    for (let n = 2; slugs.has(slug); n++) slug = `${slugDe(r.titulo)}-${n}`;
    slugs.add(slug);
    const nivel = NIVELES[l.nivel - 1], tipo = r.comprobador === 'cancion' ? 'acompanamiento' : 'melodia';
    const compases = tipo === 'acompanamiento' ? [...(r.compases || [])] : null;
    const acordes = compases ? [...new Set(compases.flatMap(partes))] : [];
    porTitulo.set(k, {
      slug, titulo: r.titulo, fuente: r.fuente || 'Original Guitar Challenge',
      id: l.id, leccion: l.titulo, nivel: l.nivel, metal: nivel?.metal || 'bronce', insignia: nivel?.insignia || '',
      tipo, bpm: r.bpm ?? null, compas: r.compas ?? 4, patron: r.patron ?? null,
      compases, secciones: (r.secciones || []).map(s => ({ ...s })), notas: r.notas ?? null, repeticiones: r.repeticiones ?? 1,
      acordes, reto: { ...r }, otras: []
    });
  }
  cache = [...porTitulo.values()];
  return cache;
}
export const cancionPorSlug = slug => canciones().find(c => c.slug === slug) ?? null;

// Texto en el que busca el índice: título, fuente, acordes y ritmo
function pajar(c) {
  const ritmo = [c.patron || '', c.compas ? compasTxt(c.compas) : '', c.compas === 3 ? 'vals ternario' : '', c.compas === 6 ? 'seis por ocho' : '',
    /B/.test(c.patron || '') ? 'bajo arpegio' : '', /X/.test(c.patron || '') ? 'chasquido apagado' : '', /U/.test(c.patron || '') ? 'rasgueo arriba' : '',
    c.tipo === 'melodia' ? 'melodia punteo tablatura' : 'acompanamiento rasgueo cifrado'].join(' ');
  return normal([c.titulo, c.fuente, c.acordes.join(' '), c.acordes.map(a => leerAcorde(a)?.simbolo || a).join(' '), ritmo, `nivel ${c.nivel}`, c.insignia].join(' '));
}

// ---------- Piezas ----------
const ICONO = {
  D: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 3v34M4 28l8 10 8-10"/></svg>',
  U: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 41V7M4 16l8-10 8 10"/></svg>',
  R: '<svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 13v24M5 29l7 9 7-9"/></svg>'
};
const NOMBRE_GOLPE = { D: 'abajo', U: 'arriba', X: 'golpe apagado', B: 'bajo del acorde', R: 'resto del acorde', _: 'la mano pasa sin tocar' };
function patronDibujo(patron, compas) {
  const L = patron.length, cuentas = compas === 6 ? ['1', '2', '3', '4', '5', '6'] : Array.from({ length: L }, (_, k) => (k % 2 ? 'y' : String(k / 2 + 1)));
  return h('ol.can-patron', { 'aria-label': 'Patrón de rasgueo: ' + [...patron].map(x => NOMBRE_GOLPE[x] || x).join(', ') },
    [...patron].map((x, k) => h('li.can-golpe' + (x === '_' ? '.nada' : '') + (k % (compas === 6 ? 3 : 2) === 0 ? '.tiempo' : ''), { 'aria-hidden': 'true' },
      h('span.can-golpe-ico', x === 'D' || x === 'U' || x === 'R' ? { html: ICONO[x] } : null, x === 'X' ? '✕' : x === 'B' ? 'B' : x === '_' ? '·' : null),
      x === 'R' ? h('span.can-golpe-letra', 'R') : null,
      h('span.can-golpe-cuenta', cuentas[k] ?? ''))));
}
const LEYENDA = [['D', '↓', 'abajo'], ['U', '↑', 'arriba'], ['X', '✕', 'golpe apagado'], ['B', 'B', 'bajo del acorde'], ['R', 'R', 'resto del acorde']];

// Golpe de mano derecha con las notas de una forma (de grave a agudo), igual que golpe() del intérprete
function golpeForma(c, letra, t) {
  switch (letra) {
    case 'D': return c.map((n, k) => ({ t: t + k * 0.012, ...n, gan: 0.2 }));
    case 'U': return c.slice(-4).reverse().map((n, k) => ({ t: t + k * 0.011, ...n, gan: 0.14 }));
    case 'X': return [{ t, apagada: true, gan: 0.25 }];
    case 'B': return c.length ? [{ t, ...c[0], gan: 0.25 }] : [];
    case 'R': return c.slice(1).map((n, k) => ({ t: t + k * 0.015, ...n, gan: 0.17 }));
    default: return [];
  }
}

// ---------- Índice ----------
function indice(ctx) {
  const todas = canciones();
  const estado = { q: '', nivel: 0, tipo: '' };
  const lista = h('ul.can-lista'), cuenta = h('p.can-cuenta', { 'aria-live': 'polite' }), externos = h('div.can-externos');
  const pajares = new Map(todas.map(c => [c.slug, pajar(c)]));
  const campo = h('input.campo.bus-campo', { type: 'search', id: 'can-buscar', placeholder: 'Canción, artista, acorde (Am) o ritmo (bolero)', autocomplete: 'off', enterkeyhint: 'search',
    oninput: e => { estado.q = e.target.value; pintar(); } });
  const chipsNivel = [[0, 'Todos'], ...NIVELES.map(n => [n.n, (n.insignia || `Nivel ${n.n}`).replace(/^Cuerda de /, '')])].map(([n, t]) => h('button.can-filtro' + (n ? `.metal-${NIVELES[n - 1].metal}` : ''), {
    type: 'button', 'aria-pressed': String(n === 0), onclick: () => { estado.nivel = n; pintar(); }
  }, n ? h('i.can-punto', { 'aria-hidden': 'true' }) : null, t));
  const chipsTipo = [['', 'Todo'], ['acompanamiento', 'Acompañamiento'], ['melodia', 'Melodía']].map(([k, t]) => h('button.can-filtro', {
    type: 'button', 'aria-pressed': String(k === ''), onclick: () => { estado.tipo = k; pintar(); }
  }, t));
  const tarjeta = c => h('li', h('a.can-tarjeta.metal-' + c.metal, { href: '#/cancionero/' + c.slug },
    h('span.can-tarjeta-nivel', `Nivel ${c.nivel} · ${c.insignia}`),
    h('h3', c.titulo),
    h('p.can-tarjeta-fuente', c.fuente),
    c.tipo === 'acompanamiento'
      ? h('p.can-tarjeta-acordes', c.acordes.slice(0, 7).map(a => h('span', bonito(leerAcorde(a)?.simbolo || a))), c.acordes.length > 7 ? h('span.mas', `+${c.acordes.length - 7}`) : null)
      : h('p.can-tarjeta-acordes.melodia', h('span', 'Melodía en tablatura')),
    h('p.can-tarjeta-pie', c.bpm ? `${c.bpm} ppm` : 'A tu ritmo', c.tipo === 'acompanamiento' ? ` · ${compasTxt(c.compas)}` : '', ` · lección ${c.id}`)));
  function pintar() {
    chipsNivel.forEach((b, k) => b.setAttribute('aria-pressed', String((k === 0 ? 0 : NIVELES[k - 1].n) === estado.nivel)));
    chipsTipo.forEach((b, k) => b.setAttribute('aria-pressed', String(['', 'acompanamiento', 'melodia'][k] === estado.tipo)));
    // Una palabra que es un acorde escrito con mayúscula (Am, G7, F#m) busca ese acorde; las demás buscan texto
    const palabras = estado.q.trim().split(/\s+/).filter(Boolean).map(p => {
      const a = /^[A-G]/.test(p) ? leerAcorde(p) : null;
      return a ? { acorde: a.simbolo } : { texto: normal(p) };
    });
    const cumple = (c, p) => (p.acorde ? c.acordes.some(k => leerAcorde(k)?.simbolo === p.acorde) : pajares.get(c.slug).includes(p.texto));
    const vistas = todas.filter(c => (!estado.nivel || c.nivel === estado.nivel) && (!estado.tipo || c.tipo === estado.tipo) && palabras.every(p => cumple(c, p)));
    vaciar(lista).append(...vistas.map(tarjeta));
    cuenta.textContent = vistas.length === todas.length ? `${todas.length} piezas del curso` : vistas.length ? `${vistas.length} de ${todas.length} piezas` : '';
    if (!vistas.length) lista.append(h('li.can-vacio', h('p', 'Ninguna pieza del curso coincide con esa búsqueda.'), h('p.nota', 'Prueba con un acorde (Am, G7), un ritmo (bolero, cumbia, blues), quita algún filtro o busca la canción en los sitios de abajo.')));
    pintarExternos(estado.q.trim());
  }
  // Metabuscador: la misma búsqueda en sitios especializados (abren en otra pestaña; aquí no se copian letras)
  function pintarExternos(q) {
    vaciar(externos); externos.hidden = !q;
    if (!q) return;
    const e = encodeURIComponent(q), con = true;
    const fuentes = [
      ['LaCuerda.net', 'Acordes y tablaturas en español', `https://acordes.lacuerda.net/busca.php?exp=${e}`, 'https://lacuerda.net/'],
      ['Ultimate Guitar', 'El archivo de acordes más grande, en inglés', `https://www.ultimate-guitar.com/search.php?search_type=title&value=${e}`, 'https://www.ultimate-guitar.com/'],
      ['Cifra Club', 'Cifrados con video y afinación', `https://www.google.com/search?q=${encodeURIComponent('site:cifraclub.com ' + q)}`, 'https://www.cifraclub.com/']
    ];
    vaciar(externos).append(
      h('div.can-ext-cab', h('h2', con ? `«${q}» en otros cancioneros` : 'Busca cualquier canción en otros cancioneros'),
        h('p.nota', con ? 'Abre la búsqueda con sus acordes completos en sitios especializados.' : 'Escribe arriba el título o el artista y te llevamos a sus acordes completos en sitios especializados.')),
      h('ul.can-ext-lista', fuentes.map(([n, d, url, raiz]) => h('li', h('a.can-ext' + (con ? '' : '.sin-q'), { href: con ? url : raiz, target: '_blank', rel: 'noopener noreferrer' },
        h('b', n), h('span', d), h('span.ico-caja', { html: icono('externo', { clase: 's' }) }))))));
  }
  pintar();
  return h('div.bus-vista.can-vista',
    h('section.bus-banda.bus-cabecera.can-cabecera', { 'aria-labelledby': 'can-titulo' },
      h('div.ancho',
        h('h1', { id: 'can-titulo' }, 'Cancionero'),
        h('p.bus-lema', 'Busca una canción y tócala con sus acordes completos: las piezas del curso, con transpositor, cejilla y metrónomo, y cualquier otra canción en los grandes cancioneros de la red. Sin cuenta.'),
        h('form.bus-form', { role: 'search', onsubmit: e => e.preventDefault() },
          h('label.bus-oculto', { for: 'can-buscar' }, 'Busca en el cancionero'),
          h('div.bus-caja', campo)),
        h('p.bus-al-cancionero', '¿Buscas un acorde suelto? ', h('a', { href: '#/acordes' }, 'Abre el buscador de acordes'), '.'))),
    h('section.bus-banda.can-indice',
      h('div.ancho',
        h('div.can-filtros',
          h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Nivel' }, chipsNivel),
          h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Tipo' }, chipsTipo)),
        cuenta, externos, lista,
        h('p.can-legal', 'Solo cifrado y tablatura: aquí no se publican letras de canciones ni obras protegidas. Todo el repertorio es tradicional, de dominio público o escrito para el curso.'))));
}

// ---------- Página de una canción ----------
function pagina(ctx, c) {
  const limpiar = [];
  const s = ctx?.sonido;
  const esCancion = c.tipo === 'acompanamiento';
  let semis = 0, capo = 0, tempo = c.bpm || 66;
  let sonando = null, reproduccion = null, raf = 0, t0 = 0, marcado = -1;

  // ----- Transposición -----
  const bemolesPara = n => {
    if (!n || !c.acordes.length) return undefined;
    const a = leerAcorde(transponer(c.acordes[0], n));
    if (!a) return undefined;
    return (a.menor ? [2, 7, 0, 5, 10, 3] : [5, 10, 3, 8, 1]).includes(a.raiz);
  };
  // Un acorde del cifrado, transpuesto n semitonos: símbolo, clave de ACORDES (si la hay) y forma para dibujar
  const memo = new Map();
  function acordeDe(tok, n) {
    const id = tok + '|' + n;
    if (memo.has(id)) return memo.get(id);
    let r;
    if (!n && ACORDES[tok]) {
      const a = leerAcorde(tok);
      r = { simbolo: a?.simbolo || tok, es: a?.es || ACORDES[tok].es, clave: tok, forma: { ...ACORDES[tok], es: a?.es || ACORDES[tok].es } };
    } else {
      const sim = n ? transponer(tok, n, bemolesPara(n)) : tok, a = leerAcorde(sim);
      const forma = a ? voicings(a, 1)[0] : null;
      r = { simbolo: a?.simbolo || sim, es: a?.es || sim, clave: (a && clavesDe(a)[0]) || null, forma };
    }
    memo.set(id, r);
    return r;
  }

  // ----- Controles de reproducción -----
  const estado = h('p.can-estado', { 'aria-live': 'polite' });
  const btnTocar = h('button.btn.primario.can-tocar', { type: 'button', onclick: () => (sonando ? parar() : empezar(true)) }, 'Tocar conmigo');
  const btnOir = !esCancion ? botonSonido('Oír la melodía', () => (sonando ? parar() : empezar(false))) : null;
  if (!s) { btnTocar.disabled = true; if (btnOir) btnOir.disabled = true; }
  const minT = Math.max(30, Math.round(tempo * 0.5)), maxT = Math.round(tempo * 1.5);
  const etiquetaTempo = h('output.can-tempo-valor');
  const pintarTempo = () => { etiquetaTempo.textContent = `${tempo} ppm`; };
  const deslizador = h('input.can-tempo', { type: 'range', min: minT, max: maxT, step: 1, value: tempo, 'aria-label': 'Tempo en pulsos por minuto',
    oninput: e => { tempo = Number(e.target.value); pintarTempo(); },
    onchange: () => { const seguia = sonando; if (seguia) { parar(); empezar(seguia === 'metro'); } } });
  pintarTempo();

  // ----- Cifrado -----
  const cifrado = h('div.can-cifrado');
  const celdas = [];
  function pintarCifrado() {
    vaciar(cifrado); celdas.length = 0;
    const secciones = c.secciones.length ? c.secciones : [{ nombre: '', desde: 0 }];
    secciones.forEach((sec, k) => {
      const hasta = secciones[k + 1]?.desde ?? c.compases.length;
      const fila = h('ol.can-compases', { start: sec.desde + 1 });
      for (let b = sec.desde; b < hasta; b++) {
        const tok = c.compases[b];
        let dentro;
        if (tok === '%') dentro = h('span.can-repite', { 'aria-label': 'Repite el compás anterior', title: 'Repite el compás anterior' }, '%');
        else if (tok === '-') dentro = h('span.can-silencio', { 'aria-label': 'Compás en silencio', title: 'Compás en silencio' }, 'silencio');
        else {
          const ps = partes(tok).map(p => acordeDe(p, semis));
          dentro = ps.length > 1
            ? h('span.can-medios', { 'aria-label': ps.map(p => p.simbolo).join(' y ') + ', medio compás cada uno' }, ps.map(p => h('b', bonito(p.simbolo))))
            : h('b.can-acorde', bonito(ps[0].simbolo));
        }
        const li = h('li.can-compas', h('span.can-num', { 'aria-hidden': 'true' }, String(b + 1)), dentro);
        celdas[b] = li; fila.append(li);
      }
      cifrado.append(h('div.can-seccion', sec.nombre ? h('h3.can-seccion-nombre', sec.nombre) : null, fila));
    });
    marcado = -1;
  }

  // ----- Diagramas de los acordes usados -----
  const diagramas = h('ul.can-diagramas');
  function pintarDiagramas() {
    vaciar(diagramas);
    const vistos = new Set();
    for (const tok of c.acordes) {
      const a = acordeDe(tok, semis);
      if (vistos.has(a.simbolo)) continue;
      vistos.add(a.simbolo);
      diagramas.append(h('li.can-diag',
        a.forma ? h('button.can-diag-boton', { type: 'button', 'aria-label': `Oír ${a.es}`, title: 'Oír', html: diagramaAcorde(a.forma, { compacto: true }), disabled: !s,
          onclick: async () => { if (!s) return; await s.preparar(); s.callar(); s.rasgueoMidis(notasDeForma(a.forma), { separa: 0.03 }); } }) : h('p.nota', 'Sin forma'),
        h('a.can-diag-nombre', { href: rutaAcorde(a.simbolo) }, bonito(a.simbolo))));
    }
  }

  // ----- Transpositor -----
  const tonoTxt = h('output.can-tono-valor');
  const btnMenos = h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Bajar un semitono', onclick: () => cambiarTono(-1) }, '−');
  const btnMas = h('button.btn.mini.can-paso', { type: 'button', 'aria-label': 'Subir un semitono', onclick: () => cambiarTono(1) }, '+');
  const btnOriginal = h('button.btn.mini.suave', { type: 'button', onclick: () => cambiarTono(-semis) }, 'Original');
  function pintarTono() {
    const tonica = c.acordes.length ? acordeDe(c.acordes[0], semis) : null;
    tonoTxt.textContent = (semis ? `${semis > 0 ? '+' : '−'}${Math.abs(semis)} st` : 'Original') + (tonica ? ` · en ${bonito(tonica.simbolo)}` : '');
    tonoTxt.title = semis ? `${Math.abs(semis)} semitono${Math.abs(semis) > 1 ? 's' : ''} ${semis > 0 ? 'arriba' : 'abajo'}` : 'Tono original';
    btnOriginal.disabled = !semis; btnMenos.disabled = semis <= -6; btnMas.disabled = semis >= 6;
  }
  function cambiarTono(d) {
    semis = Math.max(-6, Math.min(6, semis + d));
    const seguia = sonando; if (seguia) parar();
    pintarTono(); pintarCifrado(); pintarDiagramas(); pintarCejilla();
    if (seguia) empezar(seguia === 'metro');
  }

  // ----- Calculadora de cejilla -----
  const selCapo = h('select.campo.can-capo-sel', { id: 'can-capo', onchange: e => { capo = Number(e.target.value); pintarCejilla(); } },
    Array.from({ length: 10 }, (_, n) => h('option', { value: n }, n ? `Traste ${n}` : 'Sin cejilla')));
  const capoSalida = h('div.can-capo-salida', { 'aria-live': 'polite' });
  const abiertas = new Set(Object.keys(ACORDES).filter(k => !/_c$/.test(k) && ACORDES[k].t.includes(0) && Math.max(...ACORDES[k].t) <= 3));
  const unicos = () => [...new Set(c.acordes.map(tok => acordeDe(tok, semis).simbolo))];
  const formasConCapo = n => unicos().map(sim => { const forma = n ? transponer(sim, -n) : sim, a = leerAcorde(forma); return { suena: sim, forma: a?.simbolo || forma, clave: a ? clavesDe(a)[0] : null, dibujo: a ? voicings(a, 1)[0] : null }; });
  function sugerirCapo() {
    let mejor = 0, puntos = -1;
    for (let n = 0; n <= 7; n++) {
      const p = formasConCapo(n).filter(f => f.clave && abiertas.has(f.clave)).length;
      if (p > puntos) { puntos = p; mejor = n; }
    }
    return { n: mejor, todas: puntos === unicos().length };
  }
  function pintarCejilla() {
    vaciar(capoSalida);
    selCapo.value = String(capo);
    const fs = formasConCapo(capo);
    capoSalida.append(
      h('p.can-capo-frase', capo ? `Con cejilla en el traste ${capo}, tocas estas formas:` : 'Sin cejilla, tocas las formas tal como están escritas:'),
      h('ul.can-capo-lista', fs.map(f => h('li',
        f.dibujo ? h('div.can-capo-diagrama', { html: diagramaAcorde({ ...f.dibujo, es: f.forma }, { compacto: true }) }) : null,
        h('p', h('b', bonito(f.forma)), capo ? h('small', `suena ${bonito(f.suena)}`) : null)))));
    const sug = sugerirCapo();
    if (sug.n !== capo && sug.n > 0) capoSalida.append(h('p.can-capo-sugerencia',
      `Más cómodo: cejilla en el traste ${sug.n}${sug.todas ? ', con todas las formas abiertas' : ''}. `,
      h('button.btn.mini', { type: 'button', onclick: () => { capo = sug.n; pintarCejilla(); } }, 'Usar esa')));
  }

  // ----- Tablatura (melodías) -----
  const tokens = esCancion ? [] : leerNotas(c.notas);
  const columnas = [];
  function tablatura() {
    const caja = h('div.can-tab', { role: 'img', 'aria-label': `Tablatura de ${c.titulo}: ${tokens.length} notas` });
    caja.append(h('div.can-tab-col.can-tab-claves', { 'aria-hidden': 'true' }, ['e', 'B', 'G', 'D', 'A', 'E'].map(x => h('span', x))));
    tokens.forEach((n, k) => {
      const slots = Array.from({ length: 6 }, () => h('span'));
      if (!n.silencio) for (const p of n.juntas || [n]) { const sl = slots[p.cuerda - 1]; if (sl) { sl.textContent = String(p.traste); sl.className = 'f'; } }
      else slots[2].append(h('i.can-tab-silencio', { title: 'Silencio' }, '𝄽'));
      const col = h('div.can-tab-col', { style: `--ancho:${Math.min(3.2, Math.max(1, n.pulsos * 1.4)).toFixed(2)}` }, slots);
      columnas[k] = col; caja.append(col);
    });
    return caja;
  }

  // ----- Reproducción -----
  const cfg = () => ({ bpm: tempo, compas: esCancion ? c.compas : 4 });
  function construir() {
    if (!esCancion) return { part: partitura({ ...c.reto, bpm: tempo }), aviso: '' };
    const comp = c.compases.map(tok => (tok === '%' || tok === '-' ? tok : partes(tok).map(p => acordeDe(p, semis)).map(a => a.clave || a.simbolo).join('+')));
    const conClave = c.compases.every(tok => partes(tok).every(p => acordeDe(p, semis).clave));
    if (conClave) return { part: partitura({ ...c.reto, bpm: tempo, compases: comp }), aviso: '' };
    // Algún acorde transpuesto no está en ACORDES: suena con la forma de su diagrama
    const formas = new Map();
    for (const tok of c.compases) for (const p of partes(tok)) { const a = acordeDe(p, semis); formas.set(a.clave || a.simbolo, a.forma ? notasDeForma(a.forma) : []); }
    const rj = rejilla({ ...c.reto, bpm: tempo, compases: comp });
    const eventos = rj.golpes.flatMap(g => golpeForma(formas.get(g.acorde) || [], g.letra, g.t));
    return { part: { eventos, duracion: rj.duracion }, aviso: 'Suena con las formas de los diagramas.' };
  }
  // Tiempos de cada nota de la melodía (para iluminarla)
  const linea = () => {
    const pulso = 60 / tempo, salida = [];
    let t = 0;
    for (let r = 0; r < (c.repeticiones || 1); r++) tokens.forEach((n, k) => { salida.push({ k, t, fin: t + n.pulsos * pulso }); t += n.pulsos * pulso; });
    return salida;
  };
  async function empezar(conMetro) {
    if (!s) return;
    await s.preparar();
    s.callar();
    const { part, aviso } = construir();
    const m = medidas(cfg());
    t0 = s.ahora + 0.2 + (conMetro ? m.dBar : 0);
    sonando = conMetro ? 'metro' : 'oir';
    const r = tocar(s, part, t0, conMetro ? { metronomo: cfg(), cuenta: 1, alFin: () => parar() } : { alFin: () => parar() });
    reproduccion = r;
    btnTocar.textContent = conMetro ? 'Parar' : 'Tocar conmigo';
    if (btnOir) btnOir.lastChild.textContent = conMetro ? 'Oír la melodía' : 'Parar';
    estado.textContent = aviso;
    const tiempos = esCancion ? null : linea();
    const paso = () => {
      if (!sonando) return;
      const t = s.ahora - t0;
      if (t < 0) {
        const pulsos = m.pulsosPorCompas, beat = Math.min(pulsos, Math.floor((t + m.dBar) / (m.dBar / pulsos)) + 1);
        estado.textContent = `Cuenta: ${Array.from({ length: beat }, (_, k) => k + 1).join(' … ')}`;
        marcar(-1);
      } else {
        if (estado.textContent.startsWith('Cuenta')) estado.textContent = aviso;
        if (esCancion) marcar(Math.floor(t / m.dBar) < c.compases.length ? Math.floor(t / m.dBar) : -1);
        else { const x = tiempos.find(q => t >= q.t && t < q.fin); marcar(x ? x.k : -1); }
      }
      raf = requestAnimationFrame(paso);
    };
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(paso);
  }
  function marcar(k) {
    if (k === marcado) return;
    const lista = esCancion ? celdas : columnas;
    lista[marcado]?.classList.remove('actual');
    marcado = k;
    const el = lista[k];
    if (el) { el.classList.add('actual'); if (esCancion) el.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); else el.scrollIntoView?.({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
  }
  function parar() {
    const r = reproduccion;
    reproduccion = null; sonando = null;
    cancelAnimationFrame(raf);
    try { r?.parar(); } catch {}
    marcar(-1);
    btnTocar.textContent = 'Tocar conmigo';
    if (btnOir) btnOir.lastChild.textContent = 'Oír la melodía';
    if (estado.textContent.startsWith('Cuenta')) estado.textContent = '';
  }
  limpiar.push(parar);

  // ----- Armado -----
  const nota = !esOriginal(c) ? (esCancion ? 'Solo cifrado: sin letra.' : 'Solo la melodía en tablatura: sin letra.') : null;
  const cabecera = h('section.bus-banda.bus-cabecera.can-cabecera.can-cab-cancion.metal-' + c.metal, { 'aria-labelledby': 'can-cancion-titulo' },
    h('div.ancho',
      h('a.can-volver', { href: '#/cancionero' }, '← Cancionero'),
      h('p.bus-antetitulo', `Nivel ${c.nivel} · ${c.insignia} · Lección ${c.id}`),
      h('h1', { id: 'can-cancion-titulo' }, c.titulo),
      h('p.can-fuente', c.fuente),
      h('ul.can-datos',
        h('li', esCancion ? 'Acompañamiento' : 'Melodía'),
        esCancion ? h('li', `Compás ${compasTxt(c.compas)}`) : null,
        h('li', c.bpm ? `${c.bpm} ppm` : 'A tu ritmo'),
        esCancion ? h('li', `${c.compases.length} compases`) : h('li', `${tokens.filter(n => !n.silencio).length} notas${c.repeticiones > 1 ? ` · ×${c.repeticiones}` : ''}`),
        nota ? h('li.can-sin-letra', nota) : null),
      h('div.fila.can-cab-acciones',
        h('a.btn.primario.can-validar', { href: `#/l/${c.id}/valida` }, 'Validar con mi guitarra'),
        h('a.btn.can-leccion', { href: `#/l/${c.id}` }, `Ver la lección ${c.id}`)),
      c.otras.length ? h('p.can-otras', 'También aparece en ', c.otras.map((id, k) => [k ? ', ' : '', h('a', { href: `#/l/${id}` }, `la lección ${id}`)]), '.') : null));

  const reproductor = h('div.can-reproductor',
    h('div.fila', btnTocar, btnOir),
    h('label.can-tempo-caja', h('span', 'Tempo'), deslizador, etiquetaTempo),
    estado);

  let cuerpo;
  if (esCancion) {
    pintarTono(); pintarCifrado(); pintarDiagramas(); pintarCejilla();
    cuerpo = h('section.bus-banda.can-cuerpo',
      h('div.ancho.can-rejilla',
        h('div.can-principal',
          reproductor,
          h('div.can-tono', h('span.can-etiqueta', 'Transponer'), h('div.can-tono-grupo', btnMenos, tonoTxt, btnMas), btnOriginal),
          h('h2.can-h2', 'Cifrado'),
          h('p.nota.can-ayuda', 'Un acorde por compás. ', h('b', '%'), ' repite el compás anterior; dos acordes en un compás se reparten mitad y mitad.'),
          cifrado),
        h('aside.can-lado',
          h('div.can-bloque', h('h2.can-h2', 'Acordes'), h('p.nota', 'Toca un diagrama para oírlo.'), diagramas),
          c.patron ? h('div.can-bloque', h('h2.can-h2', 'Patrón de rasgueo'), patronDibujo(c.patron, c.compas),
            h('ul.can-leyenda', LEYENDA.filter(([letra]) => c.patron.includes(letra)).map(([, sim, t]) => h('li', h('b', sim), ' ', t)))) : null,
          h('div.can-bloque', h('h2.can-h2', 'Calculadora de cejilla'),
            h('label.can-capo-campo', { for: 'can-capo' }, 'Pon la cejilla (capo) en'), selCapo, capoSalida))));
  } else {
    cuerpo = h('section.bus-banda.can-cuerpo',
      h('div.ancho',
        reproductor,
        h('h2.can-h2', 'Tablatura'),
        h('p.nota.can-ayuda', 'Cada número es el traste que pisas en esa cuerda; la línea de arriba es la 1.ª cuerda (Mi agudo). Las notas más anchas duran más.'),
        h('div.can-tab-caja', tablatura())));
  }
  return { el: h('div.bus-vista.can-vista', cabecera, cuerpo), desmontar: () => limpiar.forEach(f => { try { f(); } catch {} }) };
}

function noEncontrada(slug) {
  return h('div.bus-vista.can-vista',
    h('section.bus-banda.bus-cabecera.can-cabecera', h('div.ancho',
      h('a.can-volver', { href: '#/cancionero' }, '← Cancionero'),
      h('h1', 'No encontré esa pieza'),
      h('p.bus-lema', `No hay ninguna pieza del curso con la dirección «${slug}». Vuelve al índice y búscala por título, acorde o ritmo.`))));
}

// ---------- Vista ----------
export function vistaCancionero(ruta = '', ctx = {}) {
  asegurarEstilos();
  const slug = (() => { try { return decodeURIComponent(String(ruta || '').replace(/^\//, '')).trim(); } catch { return ''; } })();
  if (!slug) return { el: indice(ctx), desmontar() { try { ctx?.sonido?.callar(); } catch {} } };
  const c = cancionPorSlug(slug);
  if (!c) return { el: noEncontrada(slug) };
  const p = pagina(ctx, c);
  return { el: p.el, desmontar() { p.desmontar(); try { ctx?.sonido?.callar(); } catch {} } };
}
