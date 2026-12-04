// Contenido de la ruta editado desde el panel. Las lecciones viven en el código (js/contenido/nivel-N.js);
// aquí se guarda la capa que el panel pone encima: cambios, lecciones nuevas, ocultas, eliminadas y el orden.
//
//   await capa()                         → { v, filas }   (lo que lee la app al arrancar)
//   limpiarLeccion(d) / limpiarNivel(d)  → datos validados o error 400
//   await guardar(clave, { nivel, origen, estado, orden, datos, nota }, por)
//
// De una lección o un nivel del código se guarda solo lo que el panel cambió (campo por campo, ver soloCambios):
// así los campos que no se tocaron siguen recibiendo las mejoras del código. Las lecciones nuevas se guardan enteras.
import { sql } from './bd.js';
import { BASE } from '../../js/contenido/indice.js';

const error = (status, msg) => Object.assign(new Error(msg), { status });
export const ESTADOS = ['publicada', 'oculta', 'eliminada'];
export const ID_LECCION = /^[1-4]\.\d{2,3}$/;
export const COMPROBADORES = ['saber', 'oido', 'nota', 'acorde', 'pulso', 'cancion', 'melodia', 'tecnica', 'creacion', 'ubicar', 'senalar'];
const BLOQUES = ['h', 'p', 'pasos', 'lista', 'tip', 'fig', 'oir', 'tabla', 'img'];

const txt = (v, max, campo, req = false) => {
  if (v == null || v === '') { if (req) throw error(400, `Falta ${campo}`); return ''; }
  if (typeof v !== 'string') throw error(400, `${campo} debe ser texto`);
  const s = v.trim();
  if (s.length > max) throw error(400, `${campo} es demasiado largo (máximo ${max} caracteres)`);
  if (req && !s) throw error(400, `Falta ${campo}`);
  return s;
};
const lista = (v, maxN, maxL, campo) => {
  if (!Array.isArray(v)) throw error(400, `${campo} debe ser una lista`);
  if (v.length > maxN) throw error(400, `${campo}: máximo ${maxN} elementos`);
  return v.map((x, i) => txt(x, maxL, `${campo} (${i + 1})`, true));
};
const objeto = (v, maxBytes, campo) => {
  if (v == null) return null;
  if (typeof v !== 'object' || Array.isArray(v)) throw error(400, `${campo} debe ser un objeto`);
  if (JSON.stringify(v).length > maxBytes) throw error(400, `${campo} es demasiado grande`);
  return v;
};
const urlImagen = v => {
  const s = txt(v, 600, 'la dirección de la imagen', true);
  if (!/^https:\/\/[^\s"'<>]+$/.test(s) && !/^\/img\/[\w./-]+$/.test(s)) throw error(400, 'La imagen debe ser una dirección https o un archivo de /img');
  return s;
};

function bloque(b, i) {
  if (!b || typeof b !== 'object' || !BLOQUES.includes(b.t)) throw error(400, `El bloque ${i + 1} tiene un tipo desconocido`);
  const n = `el bloque ${i + 1}`;
  switch (b.t) {
    case 'h': return { t: 'h', x: txt(b.x, 160, `${n} (subtítulo)`, true) };
    case 'p': case 'tip': return { t: b.t, x: txt(b.x, 4000, n, true) };
    case 'pasos': case 'lista': { const x = lista(b.x, 40, 600, n); if (!x.length) throw error(400, `${n} está vacío`); return { t: b.t, x }; }
    case 'tabla': {
      const celdas = (v, max, campo) => { if (!Array.isArray(v) || v.length > 16) throw error(400, `${campo}: máximo 16 columnas`); return v.map((x, i) => txt(x == null ? '' : String(x), max, `${campo} (${i + 1})`)); };
      const cab = celdas(b.cab, 120, `${n} (encabezados)`);
      if (!Array.isArray(b.filas) || b.filas.length > 80) throw error(400, `${n}: las filas deben ser una lista (máximo 80)`);
      return { t: 'tabla', cab, filas: b.filas.map((f, k) => celdas(f, 600, `${n}, fila ${k + 1}`)) };
    }
    case 'fig': return { t: 'fig', fig: objeto(b.fig, 4000, `${n} (figura)`) || (() => { throw error(400, `${n}: falta la figura`); })(), ...(b.pie ? { pie: txt(b.pie, 300, `${n} (pie)`) } : {}) };
    case 'oir': return { t: 'oir', etiqueta: txt(b.etiqueta, 120, `${n} (etiqueta)`) || 'Así suena', suena: objeto(b.suena, 4000, `${n} (sonido)`) || (() => { throw error(400, `${n}: falta el sonido`); })() };
    case 'img': return { t: 'img', src: urlImagen(b.src), alt: txt(b.alt, 300, `${n} (texto alternativo)`), ...(b.pie ? { pie: txt(b.pie, 300, `${n} (pie)`) } : {}) };
  }
}

export function limpiarLeccion(d) {
  if (!d || typeof d !== 'object') throw error(400, 'Faltan los datos de la lección');
  if (JSON.stringify(d).length > 200_000) throw error(400, 'La lección es demasiado grande');
  const minutos = Math.round(Number(d.minutos));
  if (!(minutos >= 1 && minutos <= 180)) throw error(400, 'Los minutos van de 1 a 180');
  if (!Array.isArray(d.ensena) || d.ensena.length > 80) throw error(400, '«Se enseña» debe ser una lista de bloques (máximo 80)');
  const r = objeto(d.reto, 80_000, 'El reto');
  if (!r) throw error(400, 'Falta el reto');
  if (!COMPROBADORES.includes(r.comprobador)) throw error(400, 'El reto tiene un comprobador desconocido');
  if ((r.comprobador === 'saber' || r.comprobador === 'oido')) {
    const items = r.comprobador === 'saber' ? r.preguntas : r.items;
    if (!Array.isArray(items) || !items.length) throw error(400, `El reto necesita al menos una ${r.comprobador === 'saber' ? 'pregunta' : 'pista de oído'}`);
    items.forEach((q, i) => {
      if (!q || typeof q.p !== 'string' || !q.p.trim()) throw error(400, `La pregunta ${i + 1} no tiene enunciado`);
      if (q.toca) {                                                       // se responde tocando: una nota o un acorde
        const t = q.toca;
        if (typeof t !== 'object' || !(typeof t.nota === 'string' && /^[1-6]-\d{1,2}$/.test(t.nota)) && !(typeof t.acorde === 'string' && t.acorde.trim())) throw error(400, `La pregunta ${i + 1} se responde tocando: indica la nota («5-2») o el acorde`);
        return;
      }
      if (!Array.isArray(q.op) || q.op.length < 2 || q.op.some(o => typeof o !== 'string' || !o.trim())) throw error(400, `La pregunta ${i + 1} necesita al menos dos opciones con texto`);
      if (!Number.isInteger(q.ok) || q.ok < 0 || q.ok >= q.op.length) throw error(400, `Marca la respuesta correcta de la pregunta ${i + 1}`);
    });
    const minimo = Number(r.minimo);
    if (!(Number.isInteger(minimo) && minimo >= 1 && minimo <= items.length)) throw error(400, `El mínimo de aciertos va de 1 a ${items.length}`);
  }
  let v = d.video && typeof d.video === 'object' ? d.video : null;
  // Una ficha de video vacía (sin dirección, título ni puntos) es lo mismo que no tener video
  if (v && !v.url && !String(v.titulo || '').trim() && !(Array.isArray(v.puntos) && v.puntos.some(x => String(x || '').trim()))) v = null;
  const url = v?.url ? txt(v.url, 300, 'la dirección del video') : '';
  if (url && !/^https:\/\/(www\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\//.test(url)) throw error(400, 'El video debe ser una dirección de YouTube');
  return {
    bloque: txt(d.bloque, 40, 'el bloque', true),
    titulo: txt(d.titulo, 120, 'el título', true),
    objetivo: txt(d.objetivo, 300, 'el objetivo', true),
    minutos,
    ensena: d.ensena.map(bloque),
    muestra: objeto(d.muestra, 8000, '«Se muestra»') || { texto: '' },
    practica: objeto(d.practica, 8000, '«Se practica»') || { texto: '' },
    reto: { ...r, consigna: txt(r.consigna, 600, 'la consigna del reto', true), criterio: txt(r.criterio, 300, 'el criterio del reto', true) },
    errores: lista(d.errores || [], 12, 400, 'Errores frecuentes'),
    video: v ? { titulo: txt(v.titulo, 160, 'el título del video'), minutos: Math.max(0, Math.min(60, Math.round(Number(v.minutos) || 0))), puntos: lista(v.puntos || [], 10, 300, 'Los puntos del video'), url: url || null } : null,
    ...(d.insignia ? { insignia: true } : {}),
  };
}

export function limpiarNivel(d) {
  if (!d || typeof d !== 'object') throw error(400, 'Faltan los datos del nivel');
  const semanas = Math.round(Number(d.semanas));
  if (!(semanas >= 1 && semanas <= 52)) throw error(400, 'Las semanas van de 1 a 52');
  if (!Array.isArray(d.bloques) || !d.bloques.length || d.bloques.length > 24) throw error(400, 'El nivel necesita entre 1 y 24 bloques');
  const ids = new Set();
  const bloques = d.bloques.map((b, i) => {
    const id = txt(b?.id, 40, `el id del bloque ${i + 1}`, true);
    if (!/^[a-z0-9-]+$/.test(id)) throw error(400, `El id del bloque «${id}» solo puede tener minúsculas, números y guiones`);
    if (ids.has(id)) throw error(400, `Hay dos bloques con el id «${id}»`);
    ids.add(id);
    return { id, titulo: txt(b.titulo, 80, `el título del bloque ${i + 1}`, true) };
  });
  return { insignia: txt(d.insignia, 60, 'la insignia', true), lema: txt(d.lema, 80, 'el lema', true), descripcion: txt(d.descripcion, 600, 'la descripción', true), semanas, bloques };
}

// JSON con las claves ordenadas: dos objetos iguales dan el mismo texto aunque sus claves vengan en otro orden
const canon = v => JSON.stringify(v ?? null, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(c => [c, x[c]])) : x));
function original(clave) {
  if (/^l:/.test(clave)) {
    const l = BASE.flatMap(n => n.lecciones).find(x => x.id === clave.slice(2));
    if (!l) return null;
    const { id, ...d } = l;
    try { return limpiarLeccion(d); } catch { return d; }
  }
  if (/^n:[1-4]$/.test(clave)) {
    const { insignia, lema, descripcion, semanas, bloques } = BASE[Number(clave.slice(2)) - 1];
    try { return limpiarNivel({ insignia, lema, descripcion, semanas, bloques }); } catch { return { insignia, lema, descripcion, semanas, bloques }; }
  }
  return null;
}
// De una lección o un nivel del código, deja solo los campos distintos del original (null si no cambió nada).
// Un campo que el original tiene y los datos no traen se guarda como null, para que la capa lo quite.
export function soloCambios(clave, datos) {
  const o = datos && original(clave);
  if (!o) return datos;
  const out = {};
  for (const k of new Set([...Object.keys(o), ...Object.keys(datos)])) if (canon(datos[k]) !== canon(o[k])) out[k] = datos[k] ?? null;
  return Object.keys(out).length ? out : null;
}

export async function capa() {
  const filas = await sql`SELECT clave, nivel, origen, estado, orden, datos, extract(epoch FROM actualizado)::float AS t FROM contenido`;
  return {
    v: Math.round(Math.max(0, ...filas.map(f => f.t)) * 1000),
    filas: filas.map(f => ({ clave: f.clave, nivel: f.nivel, origen: f.origen, estado: f.estado, orden: f.orden, datos: f.estado === 'eliminada' ? null : f.datos })),
  };
}

export async function guardar(clave, { nivel, origen = 'base', estado = 'publicada', orden = null, datos = null, nota = null }, por) {
  if (!ESTADOS.includes(estado)) throw error(400, 'Estado desconocido');
  if (origen === 'base') datos = soloCambios(clave, datos);
  await sql`INSERT INTO contenido (clave, nivel, origen, estado, orden, datos, por, actualizado)
    VALUES (${clave}, ${nivel}, ${origen}, ${estado}, ${orden}, ${datos ? JSON.stringify(datos) : null}::jsonb, ${por}, now())
    ON CONFLICT (clave) DO UPDATE SET nivel = EXCLUDED.nivel, estado = EXCLUDED.estado, orden = coalesce(EXCLUDED.orden, contenido.orden),
      datos = EXCLUDED.datos, por = EXCLUDED.por, actualizado = now()`;
  await sql`INSERT INTO contenido_versiones (clave, estado, datos, nota, por) VALUES (${clave}, ${estado}, ${datos ? JSON.stringify(datos) : null}::jsonb, ${nota}, ${por})`;
}
