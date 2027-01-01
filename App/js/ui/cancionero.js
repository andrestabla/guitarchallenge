// Cancionero público: #/cancionero, #/cancionero/<slug>, #/cancionero/cifrado/<slug>, #/cancionero/pegar[/<id>] y #/cancionero/mio/<id>.
// - Canciones completas (js/contenido/canciones.js): letra con acordes de principio a fin, solo dominio público.
//   Se dibujan con la guía de cancion-guia.js. En el índice: «Canción completa».
// - Cifrados comerciales (js/contenido/cifrados.js): canciones con derechos, solo los acordes por secciones, sin letra,
//   con el video oficial y el aviso de derechos. La misma guía, en #/cancionero/cifrado/<slug> (así la analítica los cuenta
//   aparte). En el índice: «Cifrado», con filtro por género. Los que llevan borrador: true solo se ven en localhost o con
//   localStorage gc-borradores = 1 (para revisarlos en la vista previa de una rama).
// - Piezas del curso (retos de canción o melodía con título): cifrado por compases o tablatura, sin letra.
//   Si una pieza del curso se llama igual que una canción completa, su dirección termina en «-curso».
// - Mis cifrados: lo que el estudiante pega, convertido en guía. Se queda en su navegador.
import { h, vaciar, diagramaAcorde, botonSonido } from './piezas.js';
import { icono } from './iconos.js';
import { ACORDES, leerNotas, leerCompases } from '../dsp/notas.js';
import { leerAcorde, voicings, transponer, clavesDe, notasDeForma } from '../dsp/voicings.js';
import { LECCIONES, NIVELES } from '../contenido/indice.js';
import { tocar, golpeConForma as golpeForma } from './reproductor.js';
import { partitura, rejilla, medidas } from '../motor/interprete.js';
import { asegurarEstilos, rutaAcorde, bonito } from './buscador.js';
import { CANCIONES, IDIOMAS, TEMAS, cancionCompleta } from '../contenido/canciones.js';
import { CIFRADOS, GENEROS, textoDeCifrado, seccionesDe, segundos, acordesDe } from '../contenido/cifrados.js';
import { paginaGuia, vistaPegar, misCifrados, miCifrado, patronDibujo, LEYENDA, enlacePegado, pegarDesdeEnlace, avisoEnlace } from './cancion-guia.js';
import { leerCifrado } from '../dsp/cifrado.js';
import { leerTimbre } from '../dsp/sintesis.js';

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
    if (cancionCompleta(slug)) slug += '-curso';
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
// Pieza del curso que se llama igual que una canción completa
const piezaDelCurso = titulo => canciones().find(c => normal(c.titulo) === normal(titulo)) ?? null;
// Canciones completas como fichas del índice
let guias = null;
function fichasGuia() {
  if (guias) return guias;
  guias = CANCIONES.map(g => {
    const nivel = NIVELES[(g.nivel || 1) - 1];
    return { slug: g.slug, titulo: g.titulo, fuente: g.fuente, nivel: g.nivel || 1, metal: nivel?.metal || 'bronce', insignia: nivel?.insignia || '',
      tipo: 'completa', bpm: g.bpm ?? null, compas: g.compas ?? 4, patron: g.patron ?? null, ritmo: g.ritmo || '', idioma: g.idioma, tema: g.tema,
      acordes: leerCifrado(g.cifrado).acordes, pieza: piezaDelCurso(g.titulo) };
  });
  return guias;
}

// Cifrados comerciales que se ven: los borradores solo en localhost o con gc-borradores = 1
const verBorradores = () => { try { return ['localhost', '127.0.0.1'].includes(location.hostname) || localStorage.getItem('gc-borradores') === '1'; } catch { return false; } };
// Melodía cantada o tarareada de una canción con derechos: la melodía es de sus autores, así que vive en App/local/, que no está en git ni se
// publica. Solo se busca en localhost, para ensayar y decidir; en el sitio no existe.
const vozLocal = slug => (['localhost', '127.0.0.1'].includes(location.hostname) ? Promise.all([`voz-${slug}`, 'timbre'].map(a => fetch(`/local/${a}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null)))
  .then(([voz, timbre]) => voz && { ...voz, timbre: timbre && leerTimbre(timbre) }) : null);
const cifradosVisibles = () => CIFRADOS.filter(c => !c.borrador || verBorradores());
const cifradoVisible = slug => cifradosVisibles().find(c => c.slug === slug) ?? null;
function fichasCifrado() {
  return cifradosVisibles().map(g => {
    const nivel = NIVELES[(g.nivel || 1) - 1];
    return { slug: 'cifrado/' + g.slug, titulo: g.titulo, fuente: g.artista, nivel: g.nivel || 1, metal: nivel?.metal || 'bronce', insignia: nivel?.insignia || '',
      tipo: 'cifrado', bpm: g.bpm ?? null, compas: g.compas ?? 4, patron: g.patron ?? null, ritmo: g.ritmo || '', idioma: g.idioma, genero: g.genero,
      acordes: acordesDe(g), borrador: !!g.borrador };
  });
}

// Texto en el que busca el índice: título, fuente, acordes y ritmo
function pajar(c) {
  const ritmo = [c.patron || '', c.compas ? compasTxt(c.compas) : '', c.compas === 3 ? 'vals ternario' : '', c.compas === 6 ? 'seis por ocho' : '',
    /B/.test(c.patron || '') ? 'bajo arpegio' : '', /X/.test(c.patron || '') ? 'chasquido apagado' : '', /U/.test(c.patron || '') ? 'rasgueo arriba' : '',
    c.tipo === 'melodia' ? 'melodia punteo tablatura' : c.tipo === 'completa' ? `letra cancion completa ${c.ritmo} ${IDIOMAS[c.idioma] || ''} ${TEMAS[c.tema] || ''}`
      : c.tipo === 'cifrado' ? `cifrado sin letra video oficial ${c.ritmo} ${IDIOMAS[c.idioma] || ''} ${GENEROS[c.genero] || ''}` : 'acompanamiento rasgueo cifrado'].join(' ');
  return normal([c.titulo, c.fuente, c.acordes.join(' '), c.acordes.map(a => leerAcorde(a)?.simbolo || a).join(' '), ritmo, `nivel ${c.nivel}`, c.insignia].join(' '));
}

// ---------- Índice ----------
function indice(ctx) {
  const cifrados = fichasCifrado();
  const todas = [...fichasGuia(), ...cifrados, ...canciones()];
  const estado = { q: '', nivel: 0, tipo: '', idioma: '', tema: '', genero: '' };
  const lista = h('ul.can-lista'), cuenta = h('p.can-cuenta', { 'aria-live': 'polite' }), externos = h('div.can-externos');
  // Un enlace pegado en el buscador no es una búsqueda: se explica qué hacer con él, debajo de la caja
  const enlaceAviso = h('div.can-enlace-caja', { 'aria-live': 'polite' });
  const llevarEnlace = () => pegarDesdeEnlace(enlacePegado(estado.q));
  const pajares = new Map(todas.map(c => [c.slug, pajar(c)]));
  const campo = h('input.campo.bus-campo', { type: 'search', id: 'can-buscar', placeholder: 'Canción, artista, acorde (Am) o ritmo (bolero)', autocomplete: 'off', enterkeyhint: 'search',
    oninput: e => { estado.q = e.target.value; pintar(); } });
  const chipsNivel = [[0, 'Todos'], ...NIVELES.map(n => [n.n, (n.insignia || `Nivel ${n.n}`).replace(/^Cuerda de /, '')])].map(([n, t]) => h('button.can-filtro' + (n ? `.metal-${NIVELES[n - 1].metal}` : ''), {
    type: 'button', 'aria-pressed': String(n === 0), onclick: () => { estado.nivel = n; pintar(); }
  }, n ? h('i.can-punto', { 'aria-hidden': 'true' }) : null, t));
  // «Canción completa»: dominio público, con letra. «Cifrado»: canción comercial, solo acordes y el video oficial
  const TIPOS = [['', 'Todo'], ['completa', 'Canción completa'], ...(cifrados.length ? [['cifrado', 'Cifrado']] : []), ['acompanamiento', 'Acompañamiento'], ['melodia', 'Melodía']];
  const chipsTipo = TIPOS.map(([k, t]) => h('button.can-filtro', {
    type: 'button', 'aria-pressed': String(k === ''), onclick: () => { estado.tipo = k; pintar(); }
  }, t));
  // Idioma de la canción: solo las canciones completas y los cifrados lo tienen, así que elegir uno deja fuera las piezas del curso
  const LENGUAS = [['', 'Todos los idiomas'], ...Object.entries(IDIOMAS).filter(([k]) => CANCIONES.some(g => g.idioma === k) || cifrados.some(g => g.idioma === k))];
  const chipsIdioma = LENGUAS.map(([k, t]) => h('button.can-filtro', {
    type: 'button', 'aria-pressed': String(k === ''), onclick: () => { estado.idioma = k; pintar(); }
  }, t));
  // Tema (infantiles, Navidad…): igual que el idioma, solo lo tienen las canciones completas
  const TEMAS_HAY = [['', 'Todos los temas'], ...Object.entries(TEMAS).filter(([k]) => CANCIONES.some(g => g.tema === k))];
  const chipsTema = TEMAS_HAY.map(([k, t]) => h('button.can-filtro', {
    type: 'button', 'aria-pressed': String(k === ''), onclick: () => { estado.tema = k; pintar(); }
  }, t));
  // Género (rock en español, balada, bolero…): solo lo tienen los cifrados comerciales
  const GENEROS_HAY = [['', 'Todos los géneros'], ...Object.entries(GENEROS).filter(([k]) => cifrados.some(g => g.genero === k))];
  const chipsGenero = GENEROS_HAY.map(([k, t]) => h('button.can-filtro', {
    type: 'button', 'aria-pressed': String(k === ''), onclick: () => { estado.genero = k; pintar(); }
  }, t));
  const tarjeta = c => h('li', h('a.can-tarjeta.metal-' + c.metal, { href: '#/cancionero/' + c.slug },
    h('span.can-tarjeta-nivel', `Nivel ${c.nivel} · ${c.insignia}`),
    c.tipo === 'completa' ? h('span.can-tarjeta-tipo', 'Canción completa') : c.tipo === 'cifrado' ? h('span.can-tarjeta-tipo.cifrado', c.borrador ? 'Cifrado · borrador' : 'Cifrado') : null,
    h('h3', c.titulo),
    h('p.can-tarjeta-fuente', c.fuente),
    c.tipo === 'completa' ? h('p.can-tarjeta-letra', 'Letra y acordes, de principio a fin') : null,
    c.tipo === 'cifrado' ? h('p.can-tarjeta-letra', 'Acordes por secciones y video oficial, sin letra') : null,
    c.tipo !== 'melodia'
      ? h('p.can-tarjeta-acordes', c.acordes.slice(0, 7).map(a => h('span', bonito(leerAcorde(a)?.simbolo || a))), c.acordes.length > 7 ? h('span.mas', `+${c.acordes.length - 7}`) : null)
      : h('p.can-tarjeta-acordes.melodia', h('span', 'Melodía en tablatura')),
    h('p.can-tarjeta-pie', c.bpm ? `${Math.round(c.bpm)} ppm` : 'A tu ritmo', c.tipo !== 'melodia' ? ` · ${compasTxt(c.compas)}` : '',
      c.tipo === 'completa' ? (c.pieza ? ` · lección ${c.pieza.id}` : '') : c.tipo === 'cifrado' ? ` · ${GENEROS[c.genero] || ''}` : ` · lección ${c.id}`)));
  function pintar() {
    chipsNivel.forEach((b, k) => b.setAttribute('aria-pressed', String((k === 0 ? 0 : NIVELES[k - 1].n) === estado.nivel)));
    chipsTipo.forEach((b, k) => b.setAttribute('aria-pressed', String(TIPOS[k][0] === estado.tipo)));
    chipsIdioma.forEach((b, k) => b.setAttribute('aria-pressed', String(LENGUAS[k][0] === estado.idioma)));
    chipsTema.forEach((b, k) => b.setAttribute('aria-pressed', String(TEMAS_HAY[k][0] === estado.tema)));
    chipsGenero.forEach((b, k) => b.setAttribute('aria-pressed', String(GENEROS_HAY[k][0] === estado.genero)));
    const enlace = enlacePegado(estado.q);
    vaciar(enlaceAviso);
    if (enlace) {
      enlaceAviso.append(avisoEnlace(enlace, { conPegar: true, alPegar: llevarEnlace }));
      vaciar(lista); cuenta.textContent = ''; pintarMios(); pintarExternos('');
      return;
    }
    // Una palabra que es un acorde escrito con mayúscula (Am, G7, F#m) busca ese acorde; las demás buscan texto
    const palabras = estado.q.trim().split(/\s+/).filter(Boolean).map(p => {
      const a = /^[A-G]/.test(p) ? leerAcorde(p) : null;
      return a ? { acorde: a.simbolo } : { texto: normal(p) };
    });
    const cumple = (c, p) => (p.acorde ? c.acordes.some(k => leerAcorde(k)?.simbolo === p.acorde) : pajares.get(c.slug).includes(p.texto));
    const vistas = todas.filter(c => (!estado.nivel || c.nivel === estado.nivel) && (!estado.tipo || c.tipo === estado.tipo) && (!estado.idioma || c.idioma === estado.idioma) && (!estado.tema || c.tema === estado.tema) && (!estado.genero || c.genero === estado.genero) && palabras.every(p => cumple(c, p)));
    vaciar(lista).append(...vistas.map(tarjeta));
    const nG = vistas.filter(c => c.tipo === 'completa').length, nC = vistas.filter(c => c.tipo === 'cifrado').length, nP = vistas.length - nG - nC;
    const cuantas = [nG ? `${nG} canci${nG > 1 ? 'ones' : 'ón'} completa${nG > 1 ? 's' : ''}` : '', nC ? `${nC} cifrado${nC > 1 ? 's' : ''}` : '', nP ? `${nP} pieza${nP > 1 ? 's' : ''} del curso` : ''].filter(Boolean);
    cuenta.textContent = cuantas.length > 1 ? `${cuantas.slice(0, -1).join(', ')} y ${cuantas.at(-1)}` : cuantas.join('');
    if (!vistas.length) lista.append(h('li.can-vacio', h('p', 'Ninguna canción del cancionero coincide con esa búsqueda.'), h('p.nota', 'Prueba con un acorde (Am, G7), un ritmo (vals, bolero, cumbia), quita algún filtro, búscala en el sitio de arriba o ', h('a', { href: '#/cancionero/pegar' }, 'pega su cifrado'), '.')));
    pintarMios();
    pintarExternos(estado.q.trim());
  }
  // Mis cifrados: los que pegó el estudiante en este navegador
  const mios = h('div.cif-mios');
  function pintarMios() {
    const q = normal(estado.q), lista = misCifrados().filter(c => !q || normal(`${c.titulo} ${c.artista}`).includes(q));
    vaciar(mios); mios.hidden = !lista.length;
    if (!lista.length) return;
    mios.append(h('h2.cif-mios-titulo', 'Mis cifrados'), h('p.nota', 'Solo en este navegador.'),
      h('ul.cif-mios-lista', lista.map(c => h('li', h('a.cif-mio', { href: '#/cancionero/mio/' + c.id }, h('b', c.titulo), c.artista ? h('span', c.artista) : null)))));
  }
  // Metabuscador: la misma búsqueda en sitios especializados (abren en otra pestaña; aquí no se copian letras)
  function pintarExternos(q) {
    vaciar(externos); externos.hidden = !q;
    if (!q) return;
    const e = encodeURIComponent(q), con = true;
    const fuentes = [
      ['Ultimate Guitar', 'El archivo de acordes más grande, en inglés', `https://www.ultimate-guitar.com/search.php?search_type=title&value=${e}`, 'https://www.ultimate-guitar.com/']
    ];
    vaciar(externos).append(
      h('div.can-ext-cab', h('h2', con ? `«${q}» en otro cancionero` : 'Busca cualquier canción en otros cancioneros'),
        h('p.nota', con ? 'Abre la búsqueda con sus acordes completos en un sitio especializado.' : 'Escribe arriba el título o el artista y te llevamos a sus acordes completos en sitios especializados.')),
      h('ul.can-ext-lista', fuentes.map(([n, d, url, raiz]) => h('li', h('a.can-ext' + (con ? '' : '.sin-q'), { href: con ? url : raiz, target: '_blank', rel: 'noopener noreferrer' },
        h('b', n), h('span', d), h('span.ico-caja', { html: icono('externo', { clase: 's' }) }))))));
  }
  pintar();
  return h('div.bus-vista.can-vista',
    h('section.bus-banda.bus-cabecera.can-cabecera', { 'aria-labelledby': 'can-titulo' },
      h('div.ancho',
        h('h1', { id: 'can-titulo' }, 'Cancionero'),
        h('p.bus-lema', 'Toca una canción de principio a fin: la letra con sus acordes encima, el ritmo, los diagramas que suenan, transpositor, cejilla, metrónomo y desplazamiento automático. Sin cuenta.'),
        h('form.bus-form', { role: 'search', onsubmit: e => e.preventDefault() },
          h('label.bus-oculto', { for: 'can-buscar' }, 'Busca en el cancionero'),
          h('div.bus-caja', campo)),
        enlaceAviso,
        h('div.fila.cif-cab-acciones', h('a.btn.primario', { href: '#/cancionero/pegar', onclick: llevarEnlace }, 'Pega tu cifrado'),
          h('p.bus-al-cancionero', '¿Tienes una canción con sus acordes? Copia el texto, pégalo aquí y tócala con todas las herramientas. ¿Buscas un acorde suelto? ', h('a', { href: '#/acordes' }, 'Abre el buscador de acordes'), '.')))),
    h('section.bus-banda.can-indice',
      h('div.ancho',
        h('div.can-filtros',
          h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Nivel' }, chipsNivel),
          h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Tipo' }, chipsTipo),
          h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Idioma de la letra' }, chipsIdioma),
          h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Tema' }, chipsTema),
          GENEROS_HAY.length > 1 ? h('div.can-filtro-grupo', { role: 'group', 'aria-label': 'Género' }, chipsGenero) : null),
        mios, cuenta, externos, lista,
        h('p.can-legal', 'Las canciones completas, con letra, son tradicionales o de dominio público, y las piezas del curso, de dominio público o escritas para el curso. ',
          cifrados.length ? 'De las canciones con derechos solo mostramos el cifrado, hecho y revisado de oído por el equipo, sin letra y con el enlace a su video oficial: la obra es de sus autores. ' : 'Aquí no se publican obras protegidas. ',
          'Para otras canciones, búscalas en los cancioneros de la red o pega su cifrado, que se queda en tu navegador y no se publica.'))));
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
        h('li', c.bpm ? `${Math.round(c.bpm)} ppm` : 'A tu ritmo'),
        esCancion ? h('li', `${c.compases.length} compases`) : h('li', `${tokens.filter(n => !n.silencio).length} notas${c.repeticiones > 1 ? ` · ×${c.repeticiones}` : ''}`),
        nota ? h('li.can-sin-letra', nota) : null),
      h('div.fila.can-cab-acciones',
        h('a.btn.primario.can-validar', { href: `#/l/${c.id}/valida` }, 'Validar con mi guitarra'),
        h('a.btn.can-leccion', { href: `#/l/${c.id}` }, `Ver la lección ${c.id}`)),
      cancionCompleta(c.slug.replace(/-curso$/, '')) ? h('p.can-otras', h('a', { href: '#/cancionero/' + c.slug.replace(/-curso$/, '') }, 'Ver la canción completa, con letra'), '.') : null,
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
            h('ul.can-leyenda', LEYENDA.filter(([letras]) => [...letras].some(x => c.patron.includes(x))).map(([, sim, t]) => h('li', h('b', sim), ' ', t)))) : null,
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
  const callar = () => { try { ctx?.sonido?.callar(); } catch {} };
  if (slug === 'pegar' || slug.startsWith('pegar/')) return { el: vistaPegar(slug.slice(6) || null) };
  if (slug.startsWith('mio/')) {
    const m = miCifrado(slug.slice(4));
    if (!m) return { el: noEncontrada(slug) };
    const p = paginaGuia(ctx, { titulo: m.titulo, fuente: m.artista, video: m.video, texto: m.texto, propia: { id: m.id } });
    return { el: p.el, desmontar() { p.desmontar(); callar(); } };
  }
  if (slug.startsWith('cifrado/')) {
    const c = cifradoVisible(slug.slice(8));
    if (!c) return { el: noEncontrada(slug) };
    const ss = seccionesDe(c);
    const p = paginaGuia(ctx, { ...c, fuente: c.artista, texto: textoDeCifrado(c), voz: vozLocal(c.slug), ritmos: ss.map(x => ({ patron: x.patron, acentos: x.acentos, piano: x.piano, maracas: x.maracas })),
      comercial: { autores: c.autores, letraEn: c.letraEn, genero: GENEROS[c.genero], transcrito: c.transcrito, inicios: ss.map(x => segundos(x.inicio)) } });
    return { el: p.el, desmontar() { p.desmontar(); callar(); } };
  }
  const g = cancionCompleta(slug);
  if (g) {
    const pieza = piezaDelCurso(g.titulo);
    const p = paginaGuia(ctx, { ...g, texto: g.cifrado, curso: pieza ? { slug: pieza.slug, id: pieza.id } : null });
    return { el: p.el, desmontar() { p.desmontar(); callar(); } };
  }
  const c = cancionPorSlug(slug);
  if (!c) return { el: noEncontrada(slug) };
  const p = pagina(ctx, c);
  return { el: p.el, desmontar() { p.desmontar(); try { ctx?.sonido?.callar(); } catch {} } };
}
