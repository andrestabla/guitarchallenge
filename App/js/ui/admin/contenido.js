// Contenido de la ruta: niveles, bloques y lecciones.
// Crear, editar, duplicar, ocultar, publicar, eliminar (con papelera), reordenar, importar y exportar en JSON,
// subir imágenes a S3 y volver a cualquier versión anterior. Las lecciones del código nunca se tocan:
// el panel guarda una capa encima (tabla «contenido») que la app aplica al arrancar.
//   #/admin/contenido[/n/N]          lista del nivel N
//   #/admin/contenido/papelera       lecciones eliminadas
//   #/admin/contenido/nivel/N        datos y bloques del nivel
//   #/admin/contenido/1.07           editar una lección
//   #/admin/contenido/nueva/N[/ID]   lección nueva en el nivel N (copia de ID si se da)
import { h, poner, pedir, API, cabecera, tarjeta, campo, entrada, area, selector, interruptor, estado, decir, accion, cargando, fallo, ico, confirmar, pestanas, haceCuanto, fechaHora } from './comun.js';
import { BASE, armarNivel } from '../../contenido/indice.js';
import * as capa from '../../contenido/capa.js';
import { bloqueEnsena, texto as conFormato } from '../leccion.js';
import { NOMBRE_COMPROBADOR } from '../retos/index.js';
import * as A from '../../aportes.js';

const ESTADO = { publicada: ['Publicada', 'bien'], oculta: ['Oculta', ''], eliminada: ['Eliminada', 'mal'] };
const TIPOS = [['h', 'Subtítulo'], ['p', 'Párrafo'], ['pasos', 'Pasos'], ['lista', 'Lista'], ['tip', 'Consejo'], ['tabla', 'Tabla'], ['img', 'Imagen'], ['fig', 'Figura'], ['oir', 'Sonido']];
const NOMBRE_TIPO = Object.fromEntries(TIPOS);
const NUEVO_BLOQUE = {
  h: () => ({ t: 'h', x: '' }), p: () => ({ t: 'p', x: '' }), tip: () => ({ t: 'tip', x: '' }),
  pasos: () => ({ t: 'pasos', x: [''] }), lista: () => ({ t: 'lista', x: [''] }),
  tabla: () => ({ t: 'tabla', cab: ['Columna 1', 'Columna 2'], filas: [['', '']] }),
  img: () => ({ t: 'img', src: '', alt: '', pie: '' }),
  fig: () => ({ t: 'fig', fig: { acorde: 'Em' }, pie: '' }),
  oir: () => ({ t: 'oir', etiqueta: 'Así suena', suena: { acorde: 'Em' } }),
};
const PLANTILLA_RETO = {
  saber: { minimo: 1, preguntas: [{ p: '', op: ['', '', ''], ok: 0, por: '' }] },
  oido: { minimo: 4, items: [{ suena: { acorde: 'Em' }, p: '¿Qué acorde suena?', op: ['Em', 'Am'], ok: 0, por: 'Em suena más oscuro.' }] },
  nota: { notas: '6-0 5-0 4-0', tolerancia: 25, sostenido: 1, modo: 'secuencia' },
  acorde: { acordes: ['Em'], racha: 3 },
  pulso: { bpm: 60, compas: 4, patron: 'D_D_D_D_', compases: 4, tolerancia: 0.1, umbral: 0.8 },
  cancion: { bpm: 60, compas: 4, patron: 'D_D_D_D_', compases: ['G', 'C', 'G', 'D'], tolerancia: 0.1, umbralRitmo: 0.8, umbralAcordes: 0.75, cuentaAtras: 1 },
  melodia: { notas: '1-0/1 1-1/1 1-3/2', bpm: 60, tolerancia: 0.12, umbral: 0.85, repeticiones: 1 },
  tecnica: { tipo: 'ligado', desde: '3-5', hasta: '3-7', repeticiones: 3 },
  ubicar: { minimo: 4, items: [{ p: 'Toca la cuerda más delgada.', meta: '1-0', por: 'La 1.ª es la más delgada.' }] },
  senalar: { minimo: 4, items: [{ p: 'Toca la parte que giras para afinar.', foto: 'clasica', zona: 'clavijas', por: 'Las clavijas tensan o aflojan cada cuerda.' }] },
  creacion: { bpm: 70, compas: 4, compases: 8, requisitos: { minAcordes: 3 }, lista: ['Mi canción tiene un ritmo que se repite.'] },
};
const AYUDA_FIG = 'Ejemplos: {"acorde":"Em"} · {"acordes":["G","C","D"]} · {"tab":"1-0/1 1-1/1"} · {"diapason":["6-0","6-3"],"etiquetas":true} · {"ritmo":"D_DU_UDU","compas":4} · {"guitarra":"partes"}';
const AYUDA_SON = 'Ejemplos: {"acorde":"Em"} · {"notas":"6-0/1 5-0/1","bpm":70} · {"ritmo":"D_DU_UDU","acorde":"G","bpm":80,"compases":2} · {"progresion":["C","G","Am","F"],"bpm":80,"patron":"D_D_D_D_"}';

const limpio = l => { const { id, nivel, estado, origen, editada, orden, oculta, ...d } = l; return structuredClone(d); };
const lineas = v => String(v || '').split('\n').map(x => x.trim()).filter(Boolean);
const jsonBonito = v => JSON.stringify(v ?? {}, null, 2);
function descargar(nombre, datos) {
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' })), download: nombre });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
const leerArchivo = (f, comoTexto) => new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => ok(comoTexto ? String(r.result) : String(r.result).split(',')[1]); r.onerror = () => mal(new Error('No se pudo leer el archivo')); comoTexto ? r.readAsText(f) : r.readAsDataURL(f); });

// ---------- Estado compartido de la sección ----------
let filas = [];
const niveles = () => BASE.map(b => armarNivel(b, filas));
const filaDe = clave => filas.find(f => f.clave === clave);
// Campos de una lección del código que el panel cambió (el resto sigue al código)
const CAMPO = { titulo: 'título', objetivo: 'objetivo', minutos: 'minutos', bloque: 'bloque', ensena: 'Se enseña', muestra: 'Se muestra', practica: 'Se practica', reto: 'reto', errores: 'errores frecuentes', video: 'video', insignia: 'insignia' };
const camposEditados = id => { const d = filaDe(`l:${id}`)?.datos; const k = d ? Object.keys(d).map(x => CAMPO[x] || x) : []; return k.length ? ` (${k.join(', ')})` : ''; };
async function traer() { filas = (await pedir(API('contenido'))).filas; }
async function tras(r) { if (r?.filas) filas = r.filas; await capa.cargar({ fresca: true }); return r; }
function siguienteId(n, extra = new Set()) {
  const usados = [...BASE[n - 1].lecciones.map(l => l.id), ...filas.filter(f => f.nivel === n && f.clave.startsWith('l:')).map(f => f.clave.slice(2)), ...extra];
  const max = Math.max(0, ...usados.map(x => Number(x.split('.')[1]) || 0));
  return `${n}.${String(max + 1).padStart(2, '0')}`;
}
const chipEstado = e => h('span.chip' + (ESTADO[e][1] ? '.' + ESTADO[e][1] : ''), ESTADO[e][0]);

export default async function seccion({ resto = '' }) {
  const el = h('div.adm-seccion.cnt'), caja = h('div');
  el.append(caja);
  cargando(caja);
  try { await traer(); } catch (e) { fallo(caja, e); return { el }; }
  const partes = resto.split('/').filter(Boolean);
  let v;
  if (partes[0] === 'papelera') v = papelera();
  else if (partes[0] === 'nivel' && /^[1-4]$/.test(partes[1])) v = editorNivel(Number(partes[1]));
  else if (partes[0] === 'nueva' && /^[1-4]$/.test(partes[1])) v = editorLeccion({ nivel: Number(partes[1]), desde: partes[2] || null });
  else if (/^[1-4]\.\d{2,3}$/.test(partes[0] || '')) v = editorLeccion({ id: partes[0] });
  else v = lista(partes[0] === 'n' && /^[1-4]$/.test(partes[1]) ? Number(partes[1]) : 1);
  poner(caja, v.el);
  return { el, desmontar: v.desmontar };
}

// ---------- Lista de un nivel ----------
function pestanasNivel(actual, eliminadas) {
  return pestanas([...BASE.map(b => [String(b.n), `${b.n} · ${b.insignia.replace(/^Cuerda de /, '')}`]), ['papelera', `Papelera${eliminadas ? ` (${eliminadas})` : ''}`]],
    String(actual), k => { location.hash = k === 'papelera' ? '#/admin/contenido/papelera' : `#/admin/contenido/n/${k}`; });
}

function lista(n) {
  const salida = estado(), cuerpo = h('div.cnt-cuerpo');
  const sel = new Set();
  let filtroTxt = '', filtroEst = '';
  const buscar = entrada({ type: 'search', placeholder: 'Buscar por código, título u objetivo', 'aria-label': 'Buscar lecciones' });
  const verEst = selector([['', 'Todas'], ['publicada', 'Publicadas'], ['oculta', 'Ocultas'], ['editada', 'Editadas'], ['nueva', 'Nuevas']], '', { 'aria-label': 'Filtrar por estado' });
  buscar.addEventListener('input', () => { filtroTxt = buscar.value.trim().toLowerCase(); pintar(); });
  verEst.addEventListener('change', () => { filtroEst = verEst.value; pintar(); });
  const archivo = h('input', { type: 'file', accept: 'application/json,.json', hidden: true });
  archivo.addEventListener('change', async () => { const f = archivo.files[0]; archivo.value = ''; if (f) await importar(f, n, salida, pintar); });

  const mover = async (l, d) => {
    const nv = niveles()[n - 1], orden = nv.todas.filter(x => x.estado !== 'eliminada'), i = orden.findIndex(x => x.id === l.id), j = i + d;
    if (j < 0 || j >= orden.length) return;
    [orden[i], orden[j]] = [orden[j], orden[i]];
    decir(salida, 'Guardando el orden…');
    try { await tras(await pedir(API('contenido_orden'), { nivel: n, ids: orden.map(x => x.id) })); decir(salida, `Orden guardado: ${l.id} ${d < 0 ? 'sube' : 'baja'} un puesto.`, 'bien'); pintar(); }
    catch (e) { decir(salida, e.message, 'mal'); }
  };
  const cambiar = async (ids, est) => {
    if (est === 'eliminada' && !(await confirmar(ids.length > 1 ? `¿Eliminar ${ids.length} lecciones?` : `¿Eliminar la lección ${ids[0]}?`,
      'Salen de la ruta y van a la papelera. Desde ahí se pueden restaurar. El avance de quien ya las superó se conserva.', { si: 'Eliminar', peligro: true }))) return;
    decir(salida, 'Un momento…');
    try {
      await tras(await pedir(API('contenido_estado'), { claves: ids.map(x => `l:${x}`), estado: est }));
      sel.clear();
      decir(salida, `${ids.length > 1 ? `${ids.length} lecciones` : `Lección ${ids[0]}`}: ${ESTADO[est][0].toLowerCase()}${ids.length > 1 ? 's' : ''}.`, 'bien'); pintar();
    } catch (e) { decir(salida, e.message, 'mal'); }
  };

  function pintar() {
    const todos = niveles(), nv = todos[n - 1], eliminadas = todos.reduce((s, x) => s + x.todas.filter(l => l.estado === 'eliminada').length, 0);
    const vivas = nv.todas.filter(l => l.estado !== 'eliminada');
    const filtrando = !!(filtroTxt || filtroEst);
    const visibles = vivas.filter(l => (!filtroTxt || `${l.id} ${l.titulo} ${l.objetivo}`.toLowerCase().includes(filtroTxt))
      && (!filtroEst || (filtroEst === 'editada' ? l.editada && l.origen === 'base' : filtroEst === 'nueva' ? l.origen === 'nueva' : l.estado === filtroEst)));
    for (const id of [...sel]) if (!vivas.some(l => l.id === id)) sel.delete(id);
    const bloques = new Map(nv.bloques.map(b => [b.id, b.titulo]));
    const cuenta = k => vivas.filter(k).length;
    let bloqueAnt = null;
    const filasEl = visibles.map((l, k) => {
      const cab = !filtrando && l.bloque !== bloqueAnt ? h('li.cnt-bloque-sep', bloques.get(l.bloque) || `Bloque «${l.bloque}» (no existe en el nivel)`) : null;
      bloqueAnt = l.bloque;
      const marca = h('input', { type: 'checkbox', 'aria-label': `Seleccionar ${l.id}` });
      marca.checked = sel.has(l.id);
      marca.addEventListener('change', () => { marca.checked ? sel.add(l.id) : sel.delete(l.id); pintarBarra(); });
      const i = vivas.indexOf(l);
      return [cab, h('li.cnt-fila' + (l.estado === 'oculta' ? '.oculta' : ''),
        marca,
        h('span.cnt-id.num-tab', l.id),
        h('div.cnt-main', h('a.cnt-tit', { href: `#/admin/contenido/${l.id}` }, l.titulo),
          h('span.cnt-meta', l.objetivo),
          h('span.cnt-marcas', l.origen === 'nueva' ? h('span.chip.cnt-nueva', 'Nueva') : l.editada ? h('span.chip', 'Editada') : null,
            A.esLibre(l.id) ? h('span.chip', 'Libre') : null, l.insignia ? h('span.chip', 'Reto de insignia') : null)),
        h('span.cnt-reto', NOMBRE_COMPROBADOR[l.reto?.comprobador] || '—', h('small', `${l.minutos} min`)),
        chipEstado(l.estado),
        h('div.cnt-acc',
          h('button.btn.mini.cnt-ico', { type: 'button', title: 'Subir un puesto', 'aria-label': `Subir ${l.id}`, disabled: filtrando || i === 0, onclick: () => mover(l, -1) }, '↑'),
          h('button.btn.mini.cnt-ico', { type: 'button', title: 'Bajar un puesto', 'aria-label': `Bajar ${l.id}`, disabled: filtrando || i === vivas.length - 1, onclick: () => mover(l, 1) }, '↓'),
          h('a.btn.mini', { href: `#/admin/contenido/${l.id}` }, 'Editar'),
          h('a.btn.mini', { href: `#/l/${l.id}/ensena`, target: '_blank', rel: 'noopener', title: 'Abrir la lección como la ve un estudiante' }, 'Ver'),
          h('button.btn.mini', { type: 'button', onclick: () => cambiar([l.id], l.estado === 'oculta' ? 'publicada' : 'oculta') }, l.estado === 'oculta' ? 'Publicar' : 'Ocultar'),
          h('button.btn.mini.cnt-borrar', { type: 'button', onclick: () => cambiar([l.id], 'eliminada') }, 'Eliminar')))];
    });
    const barra = h('div.cnt-barra-sel', { role: 'region', 'aria-label': 'Acciones sobre la selección' });
    function pintarBarra() {
      barra.hidden = !sel.size;
      poner(barra, h('b', `${sel.size} seleccionada${sel.size === 1 ? '' : 's'}`),
        h('button.btn.mini', { type: 'button', onclick: () => cambiar([...sel], 'publicada') }, 'Publicar'),
        h('button.btn.mini', { type: 'button', onclick: () => cambiar([...sel], 'oculta') }, 'Ocultar'),
        h('button.btn.mini.cnt-borrar', { type: 'button', onclick: () => cambiar([...sel], 'eliminada') }, 'Eliminar'),
        h('button.btn.mini', { type: 'button', onclick: () => { sel.clear(); pintar(); } }, 'Quitar la selección'));
    }
    pintarBarra();
    const todasMarca = h('input', { type: 'checkbox', 'aria-label': 'Seleccionar todas las que se ven' });
    todasMarca.checked = visibles.length > 0 && visibles.every(l => sel.has(l.id));
    todasMarca.addEventListener('change', () => { visibles.forEach(l => (todasMarca.checked ? sel.add(l.id) : sel.delete(l.id))); pintar(); });

    poner(cuerpo,
      pestanasNivel(n, eliminadas),
      h('section.cnt-nivel.panel', { 'data-metal': nv.metal },
        h('div', h('p.sobre', `Nivel ${n}`), h('h2', nv.insignia), h('p.cnt-lema', nv.lema), h('p.nota', nv.descripcion)),
        h('dl.cnt-cifras',
          h('div', h('dt', 'Publicadas'), h('dd', cuenta(l => l.estado === 'publicada'))),
          h('div', h('dt', 'Ocultas'), h('dd', cuenta(l => l.estado === 'oculta'))),
          h('div', h('dt', 'Editadas'), h('dd', cuenta(l => l.editada && l.origen === 'base'))),
          h('div', h('dt', 'Nuevas'), h('dd', cuenta(l => l.origen === 'nueva'))),
          h('div', h('dt', 'Bloques'), h('dd', nv.bloques.length))),
        h('div.fila', h('a.btn', { href: `#/admin/contenido/nivel/${n}` }, ico('documento'), 'Editar nivel y bloques'),
          h('a.btn.primario', { href: `#/admin/contenido/nueva/${n}` }, ico('mas'), 'Nueva lección'))),
      h('div.adm-filtros.cnt-filtros', buscar, verEst,
        h('button.btn.mini', { type: 'button', onclick: () => archivo.click(), title: 'Lecciones en JSON: una, una lista o un nivel completo' }, 'Importar JSON'),
        h('button.btn.mini', { type: 'button', onclick: () => exportar(n) }, 'Exportar nivel')),
      filtrando ? h('p.nota', `${visibles.length} de ${vivas.length} lecciones. Para cambiar el orden, quita los filtros.`) : null,
      salida, barra,
      visibles.length ? h('ul.cnt-lista', h('li.cnt-fila.cnt-cab', todasMarca, h('span', 'Código'), h('span', 'Lección'), h('span', 'Reto'), h('span', 'Estado'), h('span.cnt-acc-t', 'Acciones')), filasEl)
        : h('p.nota.adm-vacio', 'No hay lecciones con ese filtro.'),
      archivo);
  }
  pintar();
  return { el: h('div', cabecera('Contenido de la ruta', 'Niveles, bloques y lecciones. Lo que cambies aquí llega a la ruta en menos de un minuto. El contenido original del código queda intacto: siempre puedes volver a él.'), cuerpo) };
}

function exportar(n) {
  const nv = niveles()[n - 1];
  descargar(`guitarchallenge-nivel-${n}.json`, {
    formato: 'guitarchallenge/lecciones', version: 1, exportado: new Date().toISOString(),
    nivel: { n, insignia: nv.insignia, lema: nv.lema, descripcion: nv.descripcion, semanas: nv.semanas, bloques: nv.bloques },
    lecciones: nv.todas.filter(l => l.estado !== 'eliminada').map(l => ({ id: l.id, nivel: n, estado: l.estado, origen: l.origen, datos: limpio(l) })),
  });
}

// Importa lecciones: una lección suelta, una lista, { lecciones: [...] } o un NIVEL del código
async function importar(f, nActual, salida, alTerminar) {
  let d;
  try { d = JSON.parse(await leerArchivo(f, true)); } catch { decir(salida, 'El archivo no es un JSON válido.', 'mal'); return; }
  const crudas = Array.isArray(d) ? d : Array.isArray(d?.lecciones) ? d.lecciones : d && typeof d === 'object' ? [d] : [];
  const nivelArchivo = Number(d?.nivel?.n || d?.n) || null;
  const todos = niveles(), reservados = new Set(), items = [], avisos = [];
  for (const x of crudas) {
    if (!x || typeof x !== 'object') continue;
    const datos = x.datos && typeof x.datos === 'object' ? structuredClone(x.datos) : limpio(x);
    let id = typeof x.id === 'string' && /^[1-4]\.\d{2,3}$/.test(x.id) ? x.id : null;
    const n = Number(x.nivel) || (id ? Number(id.split('.')[0]) : null) || nivelArchivo || nActual;
    if (id && Number(id.split('.')[0]) !== n) id = null;
    const existente = id ? todos[n - 1].todas.find(l => l.id === id) : null;
    if (!existente) { id = siguienteId(n, reservados); reservados.add(id); }
    if (!todos[n - 1].bloques.some(b => b.id === datos.bloque)) { avisos.push(`${id}: el bloque «${datos.bloque ?? ''}» no existe en el nivel ${n}; queda en «${todos[n - 1].bloques[0].titulo}».`); datos.bloque = todos[n - 1].bloques[0].id; }
    items.push({ id, nivel: n, origen: existente ? existente.origen : 'nueva', estado: existente ? (existente.estado === 'eliminada' ? 'oculta' : existente.estado) : 'oculta', datos, reemplaza: !!existente });
  }
  if (!items.length) { decir(salida, 'El archivo no trae lecciones.', 'mal'); return; }
  const reemplazos = items.filter(x => x.reemplaza), nuevas = items.filter(x => !x.reemplaza);
  const ok = await confirmar(`¿Importar ${items.length} lección${items.length === 1 ? '' : 'es'}?`, h('div',
    reemplazos.length ? h('p', `Reemplazan a las existentes: ${reemplazos.map(x => x.id).join(', ')}. Su versión actual queda en el historial.`) : null,
    nuevas.length ? h('p', `Nuevas: ${nuevas.map(x => x.id).join(', ')}. Entran ocultas: publícalas cuando las revises.`) : null,
    avisos.length ? h('ul.nota', avisos.map(a => h('li', a))) : null), { si: 'Importar' });
  if (!ok) return;
  decir(salida, 'Importando…');
  try { const r = await tras(await pedir(API('importar'), { lecciones: items.map(({ reemplaza, ...x }) => x) })); decir(salida, `Listo: ${r.n} lección${r.n === 1 ? '' : 'es'} importada${r.n === 1 ? '' : 's'}.`, 'bien'); alTerminar(); }
  catch (e) { decir(salida, e.message, 'mal'); }
}

// ---------- Papelera ----------
function papelera() {
  const salida = estado(), cuerpo = h('div.cnt-cuerpo');
  function pintar() {
    const todos = niveles(), elim = todos.flatMap(nv => nv.todas.filter(l => l.estado === 'eliminada'));
    const restaurar = async l => {
      try { await tras(await pedir(API('contenido_estado'), { claves: [`l:${l.id}`], estado: 'oculta' })); decir(salida, `Lección ${l.id} restaurada: quedó oculta en su nivel. Publícala cuando quieras.`, 'bien'); pintar(); }
      catch (e) { decir(salida, e.message, 'mal'); }
    };
    const borrar = async l => {
      const nueva = l.origen === 'nueva';
      if (!(await confirmar(nueva ? `¿Borrar del todo la lección ${l.id}?` : `¿Devolver la ${l.id} a su versión original?`,
        nueva ? 'Se borra para siempre. Sus versiones anteriores siguen en el historial, pero la lección deja de existir.' : 'Vuelve a la ruta tal como está en el código, publicada y sin tus cambios. Tus cambios quedan en el historial.',
        { si: nueva ? 'Borrar del todo' : 'Volver al original', peligro: nueva }))) return;
      try { await tras(await pedir(API('contenido_original'), { clave: `l:${l.id}` })); decir(salida, nueva ? `Lección ${l.id} borrada.` : `Lección ${l.id} de vuelta en la ruta, como en el original.`, 'bien'); pintar(); }
      catch (e) { decir(salida, e.message, 'mal'); }
    };
    poner(cuerpo, pestanasNivel('papelera', elim.length), salida,
      elim.length ? h('ul.cnt-lista.cnt-papelera', elim.map(l => h('li.cnt-fila',
        h('span'), h('span.cnt-id.num-tab', l.id),
        h('div.cnt-main', h('b.cnt-tit', l.titulo), h('span.cnt-meta', `Nivel ${l.nivel} · ${l.origen === 'nueva' ? 'lección nueva' : 'lección del código'}${filaDe(`l:${l.id}`)?.actualizado ? ` · eliminada ${haceCuanto(filaDe(`l:${l.id}`).actualizado)}` : ''}`)),
        h('span'), chipEstado('eliminada'),
        h('div.cnt-acc', h('button.btn.mini', { type: 'button', onclick: () => restaurar(l) }, 'Restaurar'),
          h('button.btn.mini' + (l.origen === 'nueva' ? '.cnt-borrar' : ''), { type: 'button', onclick: () => borrar(l) }, l.origen === 'nueva' ? 'Borrar del todo' : 'Volver al original')))))
        : h('p.nota.adm-vacio', 'La papelera está vacía.'));
  }
  pintar();
  return { el: h('div', cabecera('Contenido de la ruta', 'Lecciones eliminadas. Restaurarlas las devuelve ocultas a su nivel.'), cuerpo) };
}

// ---------- Nivel: datos y bloques ----------
function editorNivel(n) {
  const nv = niveles()[n - 1], salida = estado();
  const insignia = entrada({ value: nv.insignia, maxlength: 60 }), lema = entrada({ value: nv.lema, maxlength: 80 });
  const descripcion = area({ rows: 3, maxlength: 600 }); descripcion.value = nv.descripcion;
  const semanas = entrada({ type: 'number', min: 1, max: 52, value: nv.semanas });
  let bloques = nv.bloques.map(b => ({ ...b }));
  const usados = id => nv.todas.filter(l => l.bloque === id && l.estado !== 'eliminada').length;
  const caja = h('div.cnt-bloques-nivel');
  function pintarBloques() {
    poner(caja, bloques.map((b, i) => {
      const t = entrada({ value: b.titulo, maxlength: 80, 'aria-label': `Título del bloque ${i + 1}` });
      t.addEventListener('input', () => { b.titulo = t.value; });
      const idc = entrada({ value: b.id, maxlength: 40, spellcheck: 'false', 'aria-label': `Id del bloque ${i + 1}`, disabled: !b.nuevo });
      idc.addEventListener('input', () => { b.id = idc.value.trim().toLowerCase(); });
      const n = usados(b.id);
      return h('div.cnt-bloque-fila', h('span.num-tab.nota', String(i + 1)), t, idc, h('span.nota', `${n} lección${n === 1 ? '' : 'es'}`),
        h('div.cnt-acc',
          h('button.btn.mini.cnt-ico', { type: 'button', 'aria-label': 'Subir', disabled: i === 0, onclick: () => { [bloques[i - 1], bloques[i]] = [bloques[i], bloques[i - 1]]; pintarBloques(); } }, '↑'),
          h('button.btn.mini.cnt-ico', { type: 'button', 'aria-label': 'Bajar', disabled: i === bloques.length - 1, onclick: () => { [bloques[i + 1], bloques[i]] = [bloques[i], bloques[i + 1]]; pintarBloques(); } }, '↓'),
          h('button.btn.mini.cnt-borrar', { type: 'button', disabled: n > 0, title: n > 0 ? 'Mueve o elimina primero sus lecciones' : 'Quitar el bloque', onclick: () => { bloques.splice(i, 1); pintarBloques(); } }, 'Quitar')));
    }), h('button.btn.mini', { type: 'button', onclick: () => { bloques.push({ id: `bloque-${bloques.length + 1}`, titulo: '', nuevo: true }); pintarBloques(); } }, ico('mas'), 'Agregar bloque'));
  }
  pintarBloques();
  const guardar = async () => {
    await tras(await pedir(API('nivel'), { n, datos: { insignia: insignia.value, lema: lema.value, descripcion: descripcion.value, semanas: Number(semanas.value), bloques: bloques.map(({ id, titulo }) => ({ id, titulo })) } }));
    bloques.forEach(b => delete b.nuevo); pintarBloques();
  };
  const fila = filaDe(`n:${n}`);
  return { el: h('div', cabecera(`Nivel ${n} · ${nv.insignia}`, 'El nombre de la insignia, el lema y los bloques temáticos en que se agrupan las lecciones.', h('a.btn', { href: `#/admin/contenido/n/${n}` }, ico('izquierda'), 'Volver a las lecciones')),
    h('div.adm-rejilla-2',
      tarjeta('Datos del nivel', campo('Insignia', insignia, 'Aparece en la ruta y en el reto final.'), campo('Lema', lema), campo('Descripción', descripcion, 'Qué sabe hacer quien termina el nivel.'), campo('Semanas sugeridas', semanas)),
      tarjeta('Bloques', h('p.nota', 'El orden de los bloques es el de los títulos de la ruta. Un bloque con lecciones no se puede quitar. El id de un bloque existente no cambia, para no dejar lecciones sin bloque.'), caja)),
    h('div.fila', accion('Guardar el nivel', guardar, { clase: 'primario', salida, listo: 'Nivel guardado. Ya se ve en la ruta.' }),
      fila ? accion('Volver al original', async () => {
        if (!(await confirmar('¿Devolver el nivel a su versión original?', 'La insignia, el lema, la descripción y los bloques vuelven a los del código.', { si: 'Volver al original' }))) return;
        await tras(await pedir(API('contenido_original'), { clave: `n:${n}` })); location.reload();
      }, { salida }) : null), salida) };
}

// ---------- Editor de una lección ----------
function editorLeccion({ id, nivel: nNueva, desde }) {
  const todos = niveles();
  let actual = id ? todos.flatMap(nv => nv.todas).find(l => l.id === id) : null;
  if (id && !actual) return { el: h('div', cabecera('Lección no encontrada', `No existe la lección ${id}.`, h('a.btn', { href: '#/admin/contenido' }, 'Volver al contenido'))) };
  const esNueva = !actual;
  const n = actual ? actual.nivel : nNueva, nv = todos[n - 1];
  const nuevoId = esNueva ? siguienteId(n) : null;
  const copia = desde ? todos.flatMap(x => x.todas).find(l => l.id === desde) : null;
  const d = actual ? limpio(actual) : copia ? { ...limpio(copia), titulo: `${copia.titulo} (copia)`, insignia: undefined } : {
    bloque: nv.bloques[0].id, titulo: '', objetivo: '', minutos: 15,
    ensena: [{ t: 'h', x: 'Por qué importa' }, { t: 'p', x: '' }],
    muestra: { texto: '' }, practica: { texto: '', ajustes: {} },
    reto: { comprobador: 'saber', consigna: '', criterio: '', ...structuredClone(PLANTILLA_RETO.saber) },
    errores: [], video: { titulo: '', minutos: 3, puntos: [], url: null },
  };
  if (copia && !nv.bloques.some(b => b.id === d.bloque)) d.bloque = nv.bloques[0].id;
  const lid = actual?.id || nuevoId;
  const salida = estado(), previa = h('div.cnt-previa-cuerpo');
  let estadoSel = actual?.estado === 'eliminada' ? 'oculta' : actual?.estado || 'oculta';
  const errores = new Map();          // campos JSON con error: no se guarda hasta corregirlos
  let tPrevia;
  const refrescar = () => { clearTimeout(tPrevia); tPrevia = setTimeout(pintarPrevia, 250); };

  // Datos básicos
  const titulo = entrada({ value: d.titulo, maxlength: 120 }), objetivo = area({ rows: 2, maxlength: 300 }); objetivo.value = d.objetivo;
  const minutos = entrada({ type: 'number', min: 1, max: 180, value: d.minutos });
  const bloque = selector(nv.bloques.map(b => [b.id, b.titulo]), d.bloque);
  const visible = interruptor('Publicada: la ven los estudiantes', estadoSel === 'publicada');
  visible.control.addEventListener('change', () => { estadoSel = visible.control.checked ? 'publicada' : 'oculta'; });
  const insignia = interruptor('Es el reto final del nivel (da la insignia)', d.insignia);
  [titulo, objetivo, minutos].forEach(x => x.addEventListener('input', () => { d.titulo = titulo.value; d.objetivo = objetivo.value; d.minutos = Number(minutos.value); refrescar(); }));
  bloque.addEventListener('change', () => { d.bloque = bloque.value; refrescar(); });

  // Campo JSON con validación en vivo
  function campoJSON(etq, valor, alCambiar, ayuda, clave) {
    const a = area({ rows: 4, spellcheck: 'false', class: 'cnt-json' }); a.value = jsonBonito(valor);
    const err = h('p.adm-ayuda.cnt-json-err');
    a.addEventListener('input', () => {
      try { const v = a.value.trim() ? JSON.parse(a.value) : null; alCambiar(v); errores.delete(clave); err.textContent = ''; a.removeAttribute('aria-invalid'); refrescar(); }
      catch (e) { errores.set(clave, etq); err.textContent = `JSON con error: ${e.message}`; a.setAttribute('aria-invalid', 'true'); }
    });
    return h('div', campo(etq, a, ayuda), err);
  }

  // «Se enseña»: bloques
  const cajaBloques = h('div.cnt-ensena');
  let uid = 0;
  function pintarBloques() {
    poner(cajaBloques, d.ensena.map((b, i) => {
      const k = `b${++uid}`;
      const mover = (j) => { [d.ensena[i], d.ensena[j]] = [d.ensena[j], d.ensena[i]]; pintarBloques(); refrescar(); };
      const cab = h('div.cnt-bq-cab', h('b', NOMBRE_TIPO[b.t] || b.t), h('div.cnt-acc',
        h('button.btn.mini.cnt-ico', { type: 'button', 'aria-label': 'Subir el bloque', disabled: i === 0, onclick: () => mover(i - 1) }, '↑'),
        h('button.btn.mini.cnt-ico', { type: 'button', 'aria-label': 'Bajar el bloque', disabled: i === d.ensena.length - 1, onclick: () => mover(i + 1) }, '↓'),
        h('button.btn.mini.cnt-borrar', { type: 'button', onclick: () => { d.ensena.splice(i, 1); [...errores.keys()].filter(x => x.startsWith(k)).forEach(x => errores.delete(x)); pintarBloques(); refrescar(); } }, 'Quitar')));
      let cuerpo;
      const txt = (prop, attrs = {}) => { const a = attrs.rows ? area(attrs) : entrada(attrs); a.value = b[prop] ?? ''; a.addEventListener('input', () => { b[prop] = a.value; refrescar(); }); return a; };
      switch (b.t) {
        case 'h': cuerpo = txt('x', { maxlength: 160, 'aria-label': 'Subtítulo' }); break;
        case 'p': case 'tip': cuerpo = h('div', txt('x', { rows: 4, 'aria-label': NOMBRE_TIPO[b.t] }), h('p.adm-ayuda', 'Usa **así** para la negrita.')); break;
        case 'pasos': case 'lista': {
          const a = area({ rows: 4, 'aria-label': NOMBRE_TIPO[b.t] }); a.value = (b.x || []).join('\n');
          a.addEventListener('input', () => { b.x = lineas(a.value); refrescar(); });
          cuerpo = h('div', a, h('p.adm-ayuda', 'Un elemento por línea.')); break;
        }
        case 'tabla': {
          const a = area({ rows: 5, spellcheck: 'false', 'aria-label': 'Tabla' }); a.value = [b.cab, ...b.filas].map(f => f.join(' | ')).join('\n');
          a.addEventListener('input', () => { const [cab = [], ...resto] = lineas(a.value).map(l => l.split('|').map(c => c.trim())); b.cab = cab; b.filas = resto; refrescar(); });
          cuerpo = h('div', a, h('p.adm-ayuda', 'La primera línea son los encabezados. Separa las columnas con «|».')); break;
        }
        case 'img': {
          const vista = h('div.cnt-img-vista'), est = estado();
          const url = txt('src', { type: 'url', placeholder: 'https://…', 'aria-label': 'Dirección de la imagen' });
          const pintarVista = () => poner(vista, /^(https:\/\/|\/img\/)/.test(b.src || '') ? h('img', { src: b.src, alt: '' }) : h('p.nota', 'Sin imagen todavía.'));
          url.addEventListener('input', pintarVista);
          const f = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', hidden: true });
          f.addEventListener('change', async () => {
            const x = f.files[0]; f.value = ''; if (!x) return;
            try { decir(est, 'Subiendo…'); const r = await pedir(API('subir'), { tipo: x.type, datos: await leerArchivo(x), carpeta: 'contenido' }); b.src = r.url; url.value = r.url; pintarVista(); refrescar(); decir(est, r.almacen === 's3' ? 'Imagen subida.' : 'Imagen guardada en la base (sin S3, máximo 300 KB).', 'bien'); }
            catch (e) { decir(est, e.message, 'mal'); }
          });
          pintarVista();
          cuerpo = h('div.cnt-img', vista, h('div', h('div.fila', h('button.btn.mini', { type: 'button', onclick: () => f.click() }, ico('mas'), 'Subir imagen'), f), campo('Dirección', url),
            campo('Texto alternativo', txt('alt', { maxlength: 300 }), 'Describe la imagen para quien no la ve.'), campo('Pie (opcional)', txt('pie', { maxlength: 300 })), est));
          break;
        }
        case 'fig': cuerpo = h('div', campoJSON('Figura', b.fig, v => { b.fig = v; }, AYUDA_FIG, `${k}f`), campo('Pie (opcional)', txt('pie', { maxlength: 300 }))); break;
        case 'oir': cuerpo = h('div', campo('Texto del botón', txt('etiqueta', { maxlength: 120 })), campoJSON('Sonido', b.suena, v => { b.suena = v; }, AYUDA_SON, `${k}s`)); break;
        default: cuerpo = campoJSON('Bloque', b, v => { Object.assign(b, v); }, '', `${k}x`);
      }
      return h('div.cnt-bq', cab, cuerpo);
    }), h('div.cnt-agregar', h('span.nota', 'Agregar:'), TIPOS.map(([t, nombre]) => h('button.btn.mini', { type: 'button', onclick: () => { d.ensena.push(NUEVO_BLOQUE[t]()); pintarBloques(); refrescar(); } }, nombre))));
  }
  pintarBloques();

  // Momentos
  const muestraTxt = area({ rows: 2 }); muestraTxt.value = d.muestra?.texto || '';
  muestraTxt.addEventListener('input', () => { d.muestra = { ...d.muestra, texto: muestraTxt.value }; });
  const { texto: _m, ...muestraExtra } = d.muestra || {};
  const practicaTxt = area({ rows: 2 }); practicaTxt.value = d.practica?.texto || '';
  practicaTxt.addEventListener('input', () => { d.practica = { ...d.practica, texto: practicaTxt.value }; });

  // Reto
  const cajaReto = h('div.cnt-reto-cuerpo');
  const comp = selector(Object.entries(NOMBRE_COMPROBADOR), d.reto.comprobador, { 'aria-label': 'Comprobador' });
  const consigna = area({ rows: 2 }); consigna.value = d.reto.consigna || '';
  const criterio = entrada({ value: d.reto.criterio || '' });
  consigna.addEventListener('input', () => { d.reto.consigna = consigna.value; });
  criterio.addEventListener('input', () => { d.reto.criterio = criterio.value; });
  comp.addEventListener('change', async () => {
    const nuevo = comp.value;
    if (!(await confirmar('¿Cambiar el tipo de reto?', `Los parámetros del reto se cambian por una plantilla de «${NOMBRE_COMPROBADOR[nuevo]}». La consigna y el criterio se conservan.`, { si: 'Cambiar' }))) { comp.value = d.reto.comprobador; return; }
    d.reto = { comprobador: nuevo, consigna: d.reto.consigna, criterio: d.reto.criterio, ...structuredClone(PLANTILLA_RETO[nuevo]) };
    errores.delete('reto'); pintarReto();
  });
  function pintarReto() {
    const c = d.reto.comprobador;
    if (c !== 'saber' || (d.reto.preguntas || []).some(q => q.toca)) {      // las preguntas que se responden tocando se editan en JSON
      const { comprobador, consigna: _c, criterio: _k, ...params } = d.reto;
      poner(cajaReto, campoJSON('Parámetros del reto', params, v => { d.reto = { comprobador, consigna: d.reto.consigna, criterio: d.reto.criterio, ...(v || {}) }; },
        'Los parámetros de cada comprobador están en js/contenido/ESQUEMA.md.', 'reto'));
      return;
    }
    const qs = d.reto.preguntas ||= [];
    const minimo = entrada({ type: 'number', min: 1, max: Math.max(1, qs.length), value: d.reto.minimo ?? qs.length });
    minimo.addEventListener('input', () => { d.reto.minimo = Number(minimo.value); });
    poner(cajaReto, qs.map((q, i) => {
      const p = entrada({ value: q.p, 'aria-label': `Pregunta ${i + 1}` });
      const op = area({ rows: 3, 'aria-label': `Opciones de la pregunta ${i + 1}` }); op.value = (q.op || []).join('\n');
      const ok = selector((q.op || []).map((o, j) => [String(j), o || `Opción ${j + 1}`]), String(q.ok ?? 0), { 'aria-label': 'Respuesta correcta' });
      const por = entrada({ value: q.por || '', 'aria-label': 'Por qué' });
      p.addEventListener('input', () => { q.p = p.value; });
      op.addEventListener('input', () => { q.op = lineas(op.value); poner(ok, q.op.map((o, j) => h('option', { value: String(j) }, o))); ok.value = String(Math.min(q.ok ?? 0, Math.max(0, q.op.length - 1))); q.ok = Number(ok.value); });
      ok.addEventListener('change', () => { q.ok = Number(ok.value); });
      por.addEventListener('input', () => { q.por = por.value; });
      return h('div.cnt-pregunta', h('div.cnt-bq-cab', h('b', `Pregunta ${i + 1}`), h('button.btn.mini.cnt-borrar', { type: 'button', disabled: qs.length === 1, onclick: () => { qs.splice(i, 1); pintarReto(); } }, 'Quitar')),
        campo('Enunciado', p), h('div.adm-rejilla-2', campo('Opciones', op, 'Una por línea.'), h('div', campo('Correcta', ok), campo('Por qué', por, 'Se muestra al responder.')))) ;
    }), h('div.fila', h('button.btn.mini', { type: 'button', onclick: () => { qs.push({ p: '', op: ['', '', ''], ok: 0, por: '' }); pintarReto(); } }, ico('mas'), 'Agregar pregunta'),
      campo('Aciertos para aprobar', minimo)));
  }
  pintarReto();

  // Errores frecuentes y video
  const erroresTxt = area({ rows: 4 }); erroresTxt.value = (d.errores || []).join('\n');
  erroresTxt.addEventListener('input', () => { d.errores = lineas(erroresTxt.value); });
  d.video ||= { titulo: '', minutos: 3, puntos: [], url: null };
  const vTit = entrada({ value: d.video.titulo || '' }), vMin = entrada({ type: 'number', min: 0, max: 60, value: d.video.minutos ?? 3 });
  const vPts = area({ rows: 3 }); vPts.value = (d.video.puntos || []).join('\n');
  const vUrl = entrada({ type: 'url', value: d.video.url || '', placeholder: 'https://youtu.be/…' });
  [vTit, vMin, vPts, vUrl].forEach(x => x.addEventListener('input', () => { d.video = { titulo: vTit.value, minutos: Number(vMin.value), puntos: lineas(vPts.value), url: vUrl.value.trim() || null }; }));

  // Vista previa
  const sonido = window.gc?.sonido;
  function pintarPrevia() {
    const marco = [];
    poner(previa,
      h('div.cnt-previa-cab', h('span.lec-id.num-tab', lid), h('div', h('h2', d.titulo || 'Sin título'), d.objetivo ? conFormato('p.objetivo', d.objetivo) : null),
        h('div.fila', h('span.chip', `${d.minutos || '?'} min`), h('span.chip', NOMBRE_COMPROBADOR[d.reto.comprobador]))),
      h('article.ensena', d.ensena.map(b => { try { return bloqueEnsena(b, { sonido, alSalir: f => marco.push(f) }); } catch { return h('p.nota', `No se puede mostrar el bloque «${NOMBRE_TIPO[b.t] || b.t}» todavía.`); } })));
  }
  pintarPrevia();

  // Guardar y demás acciones
  const datos = () => {
    d.titulo = titulo.value; d.objetivo = objetivo.value; d.minutos = Number(minutos.value); d.bloque = bloque.value;
    d.muestra = { ...muestraExtra, ...(d.muestra || {}), texto: muestraTxt.value };
    d.practica = { ...(d.practica || {}), texto: practicaTxt.value };
    const x = structuredClone(d);
    if (insignia.control.checked) x.insignia = true; else delete x.insignia;
    return x;
  };
  const guardar = async () => {
    if (errores.size) throw new Error(`Corrige el JSON de: ${[...new Set(errores.values())].join(', ')}.`);
    const r = await tras(await pedir(API('leccion'), { id: lid, nivel: n, origen: esNueva ? 'nueva' : actual.origen, crear: esNueva, estado: estadoSel, datos: datos() }));
    if (esNueva) setTimeout(() => { location.hash = `#/admin/contenido/${r.id}`; }, 600);
    else pintarHistorial();
  };
  const historial = h('div.cnt-historial');
  async function pintarHistorial() {
    if (esNueva) { poner(historial, h('p.nota', 'El historial empieza cuando guardes la lección.')); return; }
    try {
      const { versiones } = await pedir(`${API('versiones')}&clave=${encodeURIComponent(`l:${lid}`)}`);
      const f = filaDe(`l:${lid}`);
      poner(historial,
        versiones.length ? h('ul.cnt-versiones', versiones.map(v => h('li', h('span', h('b', fechaHora(v.creado)), h('small.nota', ` · ${v.quien || 'alguien'} · ${v.nota || (v.estado ? ESTADO[v.estado]?.[0] : '')}`)),
          v.con_datos ? accion('Recuperar', async () => {
            if (!(await confirmar('¿Recuperar esta versión?', 'El contenido actual pasa al historial y esta versión queda como la vigente.', { si: 'Recuperar' }))) return;
            await tras(await pedir(API('version'), { id: v.id, estado: estadoSel })); location.reload();
          }, { salida }) : null))) : h('p.nota', actual.origen === 'base' ? 'Sin cambios: se usa el texto original del código.' : 'Sin versiones.'),
        actual.origen === 'base' && f?.datos ? h('div.fila', accion('Volver al original', async () => {
          if (!(await confirmar('¿Volver al texto original?', 'La lección vuelve a como está en el código, publicada. Tus cambios quedan en el historial.', { si: 'Volver al original' }))) return;
          await tras(await pedir(API('contenido_original'), { clave: `l:${lid}` })); location.reload();
        }, { salida })) : null);
    } catch (e) { poner(historial, h('p.nota', e.message)); }
  }
  pintarHistorial();

  const libre = A.esLibre(lid);
  const acciones = h('div.cnt-guardar',
    accion(esNueva ? 'Crear la lección' : 'Guardar cambios', guardar, { clase: 'primario', salida, listo: () => (esNueva ? `Lección ${lid} creada${estadoSel === 'oculta' ? '. Está oculta: publícala cuando esté lista.' : ' y publicada.'}` : estadoSel === 'oculta' ? 'Guardado. Sigue oculta: solo la ve quien administra.' : 'Guardado. Ya se ve en la ruta.') }),
    esNueva ? null : h('a.btn', { href: `#/l/${lid}/ensena`, target: '_blank', rel: 'noopener' }, ico('externo'), 'Ver como estudiante'),
    esNueva ? null : h('a.btn', { href: `#/admin/contenido/nueva/${n}/${lid}` }, ico('copiar'), 'Duplicar'),
    h('button.btn', { type: 'button', onclick: () => descargar(`guitarchallenge-${lid}.json`, { formato: 'guitarchallenge/lecciones', version: 1, lecciones: [{ id: lid, nivel: n, datos: datos() }] }) }, 'Exportar JSON'),
    esNueva ? null : accion('Eliminar', async () => {
      if (!(await confirmar(`¿Eliminar la lección ${lid}?`, 'Sale de la ruta y va a la papelera, desde donde se puede restaurar.', { si: 'Eliminar', peligro: true }))) return;
      await tras(await pedir(API('contenido_estado'), { claves: [`l:${lid}`], estado: 'eliminada' })); location.hash = `#/admin/contenido/n/${n}`;
    }, { clase: 'cnt-borrar', salida }),
    salida);

  const el = h('div',
    cabecera(esNueva ? `Nueva lección ${lid}` : `Lección ${lid}`, esNueva ? `Nivel ${n} · ${nv.insignia}. Entra oculta: publícala cuando esté lista.` : `Nivel ${n} · ${nv.insignia}${actual.origen === 'nueva' ? ' · lección nueva' : actual.editada ? ` · editada desde el panel${camposEditados(lid)}` : ' · texto original del código'}${libre ? ' · libre' : ''}`,
      h('a.btn', { href: `#/admin/contenido/n/${n}` }, ico('izquierda'), 'Volver a la lista')),
    actual?.estado === 'eliminada' ? h('p.adm-aviso', 'Esta lección está en la papelera. Si la guardas, vuelve a su nivel (oculta o publicada, según marques).') : null,
    h('div.cnt-editor',
      h('div.cnt-editor-izq',
        tarjeta('Datos', campo('Título', titulo, 'Corto, en frase normal.'), campo('Objetivo', objetivo, 'Segunda persona, presente, una frase: «Afinas tu guitarra con…».'),
          h('div.adm-rejilla-2', campo('Bloque', bloque), campo('Minutos', minutos)), visible.el, insignia.el),
        tarjeta('Se enseña', h('p.nota', 'Lo que hace falta para aprender: qué es, por qué importa, cómo se hace, cómo se ve y cómo suena.'), cajaBloques),
        tarjeta('Se muestra y se practica', campo('Qué mirar en la demostración', muestraTxt), campo('Consigna de práctica', practicaTxt),
          campoJSON('Ajustes de la práctica', d.practica?.ajustes || {}, v => { d.practica = { ...d.practica, ajustes: v || {} }; }, 'Cambian parámetros del reto solo en la práctica. Ej.: {"bpm":50} o {"minimo":5}.', 'practica')),
        tarjeta('Reto', h('div.adm-rejilla-2', campo('Tipo de reto', comp), campo('Criterio', criterio, 'Cómo se aprueba, con cifras.')), campo('Consigna', consigna), cajaReto),
        tarjeta('Errores frecuentes', campo('Uno por línea', erroresTxt, 'Error frecuente: cómo se corrige.')),
        tarjeta('Video de la lección', h('div.adm-rejilla-2', campo('Título', vTit), campo('Minutos', vMin)), campo('Puntos que muestra', vPts, 'Uno por línea.'),
          campo('Enlace de YouTube', vUrl, 'Si en Integraciones → YouTube asignaste un video a esta lección, ese manda.')),
        tarjeta('Historial', historial)),
      h('aside.cnt-editor-der', h('div.cnt-previa', h('p.sobre', 'Vista previa · Se enseña'), previa))),
    acciones);
  return { el, desmontar: () => { clearTimeout(tPrevia); sonido?.callar?.(); } };
}
