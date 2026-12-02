// Clases: la vista del profesor (sus clases, el avance de cada estudiante y mensajes) y la del estudiante (unirse con un código).
import { h, vaciar, poner, ico, pedir, tarjeta, campo, entrada, area, interruptor, estado, decir, accion, tabla, confirmar, numero, fecha, haceCuanto, cargando, fallo } from './admin/comun.js';
import { NIVELES, LECCIONES } from '../contenido/indice.js';
import * as cuenta from '../cuenta.js';

const API = r => `/api/profesor?r=${r}`;
const copiar = async (t, b, listo = 'Copiado') => { try { await navigator.clipboard.writeText(t); const o = b.lastChild.textContent; b.lastChild.textContent = listo; setTimeout(() => { b.lastChild.textContent = o; }, 1500); } catch {} };
const enlaceDe = codigo => `${location.origin}/#/unirse/${codigo}`;
const pagina = (...hijos) => h('div.clases', h('div.ancho.clases-cuerpo', ...hijos));

// Tira de 128 lecciones: cada celda se llena según las púas
function tira(puas = {}) {
  return h('span.clase-tira', { 'aria-label': `${Object.keys(puas).length} de ${LECCIONES.length} lecciones superadas` },
    NIVELES.map(n => h('span.clase-tira-nivel', n.lecciones.map(l => h('i', { class: puas[l.id] ? `p${puas[l.id]}` : '', title: `${l.id} · ${l.titulo}` })))));
}

// ---------- Profesor: lista de clases ----------
async function listaClases(caja) {
  cargando(caja);
  let d;
  try { d = await pedir(API('clases')); } catch (e) { fallo(caja, e); return; }
  const nombre = entrada({ placeholder: 'Ej.: Guitarra sábados 9 a.m.', maxlength: 80 }), salida = estado();
  const crear = async () => {
    const r = await pedir(API('clase'), { nombre: nombre.value });
    location.hash = `#/profesor/clase/${r.clase.id}`;
  };
  nombre.addEventListener('keydown', e => { if (e.key === 'Enter') crearBtn.click(); });
  const crearBtn = accion('Crear clase', crear, { clase: 'primario', salida, icono: 'mas' });
  poner(caja, 
    h('header.clases-cab', h('div', h('p.sobre', 'Profesor'), h('h1', 'Mis clases'), h('p.bajada', 'Crea una clase, comparte su código y sigue el avance de cada estudiante en la ruta.'))),
    d.permisos.crear ? tarjeta('Nueva clase', h('div.adm-linea', campo('Nombre de la clase', nombre), crearBtn), salida) : h('p.nota', 'Tu rol no permite crear clases. Pídeselo a la administración.'),
    d.clases.length
      ? h('ul.clases-lista', d.clases.map(c => h('li', h('a.clase-tarjeta.panel', { href: `#/profesor/clase/${c.id}` },
        h('div', h('b', c.nombre), h('span.nota', `Código ${c.codigo}${c.profesor && d.clases.some(x => x.profesor !== c.profesor) ? ` · ${c.profesor}` : ''}`)),
        h('div.clase-cifras', h('span', h('b', numero(c.estudiantes)), ' estudiantes'), h('span', h('b', numero(c.activos)), ' activos esta semana')),
        ico('derecha')))))
      : h('div.clases-vacio.panel', h('p', h('b', 'Todavía no tienes clases.')), h('p.nota', 'Al crear una, recibes un código de seis letras. Tus estudiantes entran con su cuenta de Google y escriben el código, o abren el enlace de invitación.')));
}

// ---------- Profesor: detalle de una clase ----------
async function detalleClase(caja, id) {
  cargando(caja);
  let d, perm;
  try { [d, perm] = await Promise.all([pedir(`${API('clase')}&id=${id}`), pedir(API('clases')).then(x => x.permisos)]); } catch (e) { fallo(caja, e); return; }
  const c = d.clase, enlace = enlaceDe(c.codigo);
  const bCodigo = h('button.btn.mini', { type: 'button', onclick: () => copiar(c.codigo, bCodigo) }, ico('copiar'), h('span', 'Copiar código'));
  const bEnlace = h('button.btn.mini', { type: 'button', onclick: () => copiar(enlace, bEnlace) }, ico('copiar'), h('span', 'Copiar enlace'));
  const salida = estado();
  // Estudiantes
  const filas = d.estudiantes.map(e => ({ ...e }));
  const total = LECCIONES.length;
  const estudiantes = tabla([
    { t: 'Estudiante', v: e => h('span.clase-persona', e.foto ? h('img', { src: e.foto, alt: '', width: 32, height: 32, referrerpolicy: 'no-referrer' }) : h('span.clase-inicial', (e.nombre || '?')[0]), h('span', h('b', e.nombre), h('br'), h('small.nota', e.email))) },
    ...(d.verAvance ? [
      { t: 'Avance', v: e => h('span.clase-avance', tira(d.detalle[e.id]), h('small.nota', `${e.lecciones} de ${total} · ${numero(e.puas)} púas`)) },
      { t: 'Última actividad', v: e => (e.ultima ? h('span', haceCuanto(e.ultima), e.ultima_leccion ? [h('br'), h('small.nota', `en la ${e.ultima_leccion}`)] : null) : h('span.nota', 'Aún no empieza')) }] : []),
    { t: 'Se unió', v: e => fecha(e.unida) },
    { t: '', v: e => h('button.btn.mini', { type: 'button', onclick: async ev => {
      ev.stopPropagation();
      if (!(await confirmar(`¿Sacar a ${e.nombre} de la clase?`, 'Su cuenta y su avance no cambian; solo deja de aparecer aquí.', { si: 'Sacar', peligro: true }))) return;
      try { await pedir(API('quitar'), { clase: c.id, usuario: e.id }); detalleClase(caja, id); } catch (er) { decir(salida, er.message, 'mal'); }
    } }, 'Sacar') }], filas, { vacio: 'Nadie se ha unido todavía. Comparte el código o el enlace.', clase: 'clase-tabla' });
  // Mensaje
  const puedeEscribir = perm.app || perm.correo;
  const asunto = entrada({ maxlength: 140, placeholder: 'Ej.: Tarea para el sábado' });
  const texto = area({ rows: 6, maxlength: 4000, placeholder: 'Escribe tu mensaje. Puedes usar **negrita** y enlaces [así](https://…).' });
  const porCorreo = interruptor('Enviarlo también por correo', perm.correo);
  const salidaMsj = estado();
  const mandar = async () => {
    if (!d.estudiantes.length) throw new Error('La clase todavía no tiene estudiantes');
    const r = await pedir(API('mensaje'), { clase: c.id, asunto: asunto.value, texto: texto.value, correo: porCorreo.control.checked });
    asunto.value = ''; texto.value = '';
    return [r.app ? `${r.app} avisos en la campana` : '', r.correos ? `${r.correos} correos` : ''].filter(Boolean).join(' y ') || 'Enviado';
  };
  poner(caja, 
    h('p', h('a.volver', { href: '#/profesor' }, ico('izquierda'), 'Mis clases')),
    h('header.clases-cab', h('div', h('p.sobre', `Clase de ${c.profesor}`), h('h1', c.nombre), h('p.bajada', `${numero(d.estudiantes.length)} estudiantes · creada el ${fecha(c.creada)}`)),
      h('div.clase-codigo.panel', h('p.sobre', 'Código para unirse'), h('p.clase-codigo-txt', c.codigo), h('div.fila', bCodigo, bEnlace),
        h('p.nota', 'Tus estudiantes entran con Google y abren el enlace, o van a «Mis clases» y escriben el código.'))),
    tarjeta('Estudiantes', estudiantes, d.verAvance ? h('p.nota.clase-leyenda', h('i.p1'), ' 1 púa ', h('i.p2'), ' 2 púas ', h('i.p3'), ' 3 púas · cada cuadro es una lección, de la 1.01 a la 4.32') : h('p.nota', 'Tu rol no permite ver el avance de tus estudiantes.')),
    puedeEscribir ? tarjeta('Escribir a la clase', campo('Asunto', asunto), campo('Mensaje', texto),
      perm.correo ? porCorreo.el : h('p.nota', 'El mensaje llega a la campana de cada estudiante dentro de la app.'),
      h('div.fila', accion('Enviar a la clase', mandar, { clase: 'primario', salida: salidaMsj, icono: 'correo', listo: r => `Listo: ${r}.` })), salidaMsj) : null,
    h('div.fila', accion('Borrar la clase', async () => {
      if (!(await confirmar('¿Borrar esta clase?', 'Los estudiantes conservan su cuenta y su avance; solo se borra el grupo y su código.', { si: 'Borrar', peligro: true }))) return '';
      await pedir(API('clase_borrar'), { id: c.id }); location.hash = '#/profesor';
    }, { clase: 'peligro', salida })), salida);
}

export async function vistaProfesor(id) {
  const caja = h('div');
  const u = cuenta.estado().usuario;
  if (!u || !['profesor', 'admin'].includes(u.rol)) return vistaClases('');
  if (id) detalleClase(caja, id); else listaClases(caja);
  return { el: pagina(caja) };
}

// ---------- Estudiante: mis clases y unirse con código ----------
export async function vistaClases(codigo) {
  const caja = h('div');
  const pintar = async () => {
    cargando(caja);
    let mias = [], previa = null, errPrevia = null;
    try {
      [mias, previa] = await Promise.all([pedir(API('mis_clases')).then(d => d.clases),
        codigo ? pedir(`${API('ver')}&codigo=${encodeURIComponent(codigo)}`).then(d => d.clase).catch(e => { errPrevia = e.message; return null; }) : null]);
    } catch (e) { fallo(caja, e); return; }
    const salida = estado();
    const campoCodigo = entrada({ placeholder: 'ABC234', maxlength: 12, autocapitalize: 'characters', spellcheck: 'false', class: 'campo clase-campo-codigo', value: codigo || '' });
    const unirse = async cod => {
      const r = await pedir(API('unirse'), { codigo: cod });
      codigo = ''; history.replaceState(null, '', '#/clases');
      await pintar();
      return `Te uniste a «${r.clase.nombre}».`;
    };
    const u = cuenta.estado().usuario;
    poner(caja, 
      h('header.clases-cab', h('div', h('p.sobre', 'Clases'), h('h1', 'Mis clases'), h('p.bajada', 'Si estudias con un profesor, únete a su clase con el código que te dio. Así puede ver tu avance y enviarte mensajes.'))),
      previa ? h('section.clase-invitacion.panel',
        h('p.sobre', 'Invitación'), h('h2', previa.nombre), h('p', `Clase de ${previa.profesor}`),
        previa.dentro ? h('p.chip.vivo', ico('check'), 'Ya estás en esta clase')
          : [h('p.nota', `Al unirte, ${previa.profesor} podrá ver tu nombre, tu correo y tu avance en la ruta, y enviarte mensajes. Puedes salirte cuando quieras.`),
            h('div.fila', accion('Unirme a la clase', () => unirse(codigo), { clase: 'primario grande', salida, listo: r => r }))], salida)
        : errPrevia ? h('p.adm-aviso', errPrevia) : null,
      tarjeta('Unirme con un código', h('div.adm-linea', campo('Código de la clase', campoCodigo), accion('Unirme', async () => {
        const cod = campoCodigo.value.trim().toUpperCase();
        if (!cod) throw new Error('Escribe el código');
        const r = await pedir(`${API('ver')}&codigo=${encodeURIComponent(cod)}`);
        if (!(await confirmar(`¿Unirte a «${r.clase.nombre}»?`, `Clase de ${r.clase.profesor}. Podrá ver tu nombre, tu correo y tu avance en la ruta, y enviarte mensajes.`, { si: 'Unirme' }))) return '';
        return unirse(cod);
      }, { clase: 'primario', salida, listo: r => r })), salida),
      mias.length ? tarjeta('Tus clases', h('ul.clases-mias', mias.map(c => h('li',
        h('div', h('b', c.nombre), h('br'), h('span.nota', `Clase de ${c.profesor} · desde el ${fecha(c.unida)}`)),
        accion('Salir', async () => {
          if (!(await confirmar(`¿Salir de «${c.nombre}»?`, 'Tu profesor dejará de ver tu avance. Puedes volver a unirte con el código.', { si: 'Salir', peligro: true }))) return '';
          await pedir(API('salir'), { clase: c.id }); await pintar(); return '';
        }, { clase: 'mini', salida }))))) : h('p.nota', 'Todavía no estás en ninguna clase. La ruta funciona igual sin clase.'),
      u && ['profesor', 'admin'].includes(u.rol) ? h('p', h('a.btn', { href: '#/profesor' }, ico('clases'), 'Ir a las clases que doy')) : null);
  };
  pintar();
  return { el: pagina(caja) };
}
