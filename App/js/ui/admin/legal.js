// Documentos legales: política de privacidad y condiciones del servicio, con versiones, fecha de vigencia y aviso a los usuarios.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, campo, entrada, area, interruptor, estado, decir, accion, confirmar, pestanas, fechaHora, cargando, fallo, formato, tabla, selector, numero } from './comun.js';

const TIPOS = [['privacidad', 'Política de privacidad'], ['condiciones', 'Condiciones del servicio']];
const hoy = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

// Convierte el texto publicado hoy en la página estática (HTML) al formato del editor
function aFormato(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const art = doc.querySelector('.legal-cuerpo');
  if (!art) throw new Error('No encontré el texto en la página');
  const enLinea = n => [...n.childNodes].map(x => {
    if (x.nodeType === 3) return x.textContent.replace(/\s+/g, ' ');
    if (x.nodeType !== 1) return '';
    const t = enLinea(x);
    if (/^(B|STRONG)$/.test(x.tagName)) return `**${t.trim()}**`;
    if (x.tagName === 'A') return `[${t.trim()}](${x.getAttribute('href')})`;
    if (x.tagName === 'BR') return '\n';
    return t;
  }).join('');
  const bloques = [];
  for (const n of art.children) {
    if (n.tagName === 'H1' || n.classList.contains('legal-fecha')) continue;
    if (/^H[2-4]$/.test(n.tagName)) bloques.push(`## ${n.textContent.trim()}`);
    else if (n.tagName === 'UL' || n.tagName === 'OL') bloques.push([...n.children].map(li => `- ${enLinea(li).trim()}`).join('\n'));
    else bloques.push(enLinea(n).trim());
  }
  return bloques.filter(Boolean).join('\n\n');
}

async function documento(caja, tipo) {
  cargando(caja);
  let d;
  try { d = await pedir(`${API('documentos')}&t=${tipo}`); } catch (e) { fallo(caja, e); return; }
  const actual = d.versiones[0];
  const texto = area({ rows: 24, spellcheck: 'true' }); texto.value = actual?.contenido || '';
  const vigente = entrada({ type: 'date', value: hoy() });
  const nota = entrada({ maxlength: 300, placeholder: 'Ej.: agregamos la analítica sin cookies y los correos' });
  const notificar = interruptor('Avisar a todos los usuarios (campana y correo, con la plantilla «Documento actualizado»)', false);
  const vista = h('article.legal-cuerpo.adm-legal-vista');
  const salida = estado();
  let t = 0;
  const pintar = () => { vista.innerHTML = `<h1>${TIPOS.find(x => x[0] === tipo)[1]}</h1><p class="legal-fecha">Vigente desde ${vigente.value ? new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(vigente.value)) : '—'}</p>${formato(texto.value)}`; };
  texto.addEventListener('input', () => { clearTimeout(t); t = setTimeout(pintar, 250); });
  vigente.addEventListener('input', pintar);
  const cargarPublicado = async () => {
    if (texto.value.trim() && !(await confirmar('¿Reemplazar el texto del editor?', 'Se cargará el texto que hoy muestra la página pública.'))) return '';
    const r = await fetch(`/${tipo}.html`, { cache: 'no-store' });
    if (!r.ok) throw new Error(`La página respondió ${r.status}`);
    texto.value = aFormato(await r.text()); pintar();
    return 'Texto cargado. Revísalo y publícalo cuando esté listo.';
  };
  const publicar = async () => {
    if (texto.value.trim().length < 200) throw new Error('El texto es muy corto (mínimo 200 caracteres)');
    const aviso = notificar.control.checked;
    if (!(await confirmar('¿Publicar esta versión?', `Reemplaza el texto de /${tipo} desde ya.${aviso ? ' Además se avisará a todos los usuarios.' : ''}`, { si: 'Publicar' }))) return '';
    const r = await pedir(API('documento'), { tipo, contenido: texto.value, vigente: vigente.value, nota: nota.value, notificar: aviso });
    setTimeout(() => documento(caja, tipo), 1200);
    return `Publicada.${r.avisados ? ` Avisamos a ${r.avisados} personas.` : ''}`;
  };
  poner(caja, 
    h('p.nota', actual ? `Versión publicada desde el panel: vigente desde ${actual.vigente}, por ${actual.por || '—'}.` : 'Todavía no hay versiones publicadas desde el panel: la página muestra el texto original del sitio. Puedes cargarlo aquí para editarlo.'),
    h('div.adm-legal',
      h('div',
        tarjeta('Texto', campo('Contenido', texto, '## para títulos, **negrita**, [enlace](https://…) y listas con «- » al comienzo de cada línea. El título principal y la fecha se ponen solos.'),
          h('div.fila', accion('Cargar el texto publicado', cargarPublicado, { salida, listo: r => r }))),
        tarjeta('Publicar', h('div.adm-linea', campo('Vigente desde', vigente), campo('Nota interna del cambio', nota)), notificar.el,
          h('div.fila', accion('Publicar versión', publicar, { clase: 'primario', salida, listo: r => r })), salida)),
      h('div.adm-pegajoso', h('p.sobre', 'Vista previa'), h('div.adm-legal-marco', vista))),
    tarjeta('Versiones', d.versiones.length ? h('ol.adm-versiones', d.versiones.map(v => h('li',
      h('b', `Vigente desde ${v.vigente}`), h('span.nota', ` · publicada ${fechaHora(v.creado)} por ${v.por || '—'}`), v.nota ? h('p.nota', v.nota) : null,
      h('button.btn.mini', { type: 'button', onclick: () => { texto.value = v.contenido; pintar(); decir(salida, `Cargada la versión del ${v.vigente}. Publícala para restaurarla.`); texto.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 'Cargar en el editor'))))
      : h('p.nota', 'Sin versiones todavía.')));
  pintar();
}

// ---------- Reporte de aceptaciones ----------
const largaFecha = v => (v ? new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(v)) : '—');
const ORIGEN = { registro: 'al crear la cuenta', 'primer-ingreso': 'en el primer ingreso', actualizacion: 'al cambiar la versión', perfil: 'desde el perfil' };
const cifra = (t, v, nota) => h('div.adm-cifra', h('span.adm-cifra-t', t), h('b', v), nota ? h('span.adm-cifra-nota', nota) : null);
function celdaAcepto(version, fechaA, origen, vigente) {
  if (!version) return h('span.adm-legal-estado.pendiente', 'Sin aceptar');
  const alDia = version >= vigente;
  return h('span.adm-legal-celda',
    h('span.adm-legal-estado' + (alDia ? '.al-dia' : '.pendiente'), alDia ? 'Vigente' : 'Versión anterior'),
    h('span.nota', `v. ${largaFecha(version)} · ${fechaHora(fechaA)}${ORIGEN[origen] ? ' · ' + ORIGEN[origen] : ''}`));
}
const csv = filas => [['Nombre', 'Correo', 'Rol', 'Al día', 'Privacidad (versión)', 'Privacidad (aceptada)', 'Condiciones (versión)', 'Condiciones (aceptada)'],
  ...filas.map(f => [f.nombre, f.email, f.rol, f.al_dia ? 'sí' : 'no', f.p_version || '', f.p_fecha || '', f.c_version || '', f.c_fecha || ''])]
  .map(r => r.map(x => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');

async function reporte(caja, filtros = { f: '', q: '', pag: 0 }) {
  cargando(caja, 'Cargando las aceptaciones…');
  const params = f => `${API('aceptaciones')}&f=${encodeURIComponent(f.f)}&q=${encodeURIComponent(f.q)}&pag=${f.pag || 0}`;
  let d;
  try { d = await pedir(params(filtros)); } catch (e) { fallo(caja, e); return; }
  const v = d.vigentes, pct = d.cuentas ? Math.round((d.alDia / d.cuentas) * 100) : 0;
  const filtro = selector([['', 'Todas las cuentas'], ['pendiente', 'Con aceptación pendiente'], ['al-dia', 'Al día']], filtros.f);
  const buscar = entrada({ type: 'search', value: filtros.q, placeholder: 'Buscar por nombre o correo', 'aria-label': 'Buscar por nombre o correo' });
  const ir = cambio => reporte(caja, { ...filtros, pag: 0, ...cambio });
  filtro.addEventListener('change', () => ir({ f: filtro.value }));
  let t = 0; buscar.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => ir({ q: buscar.value.trim() }), 350); });
  const salida = estado();
  const exportar = accion('Exportar CSV', async () => {
    const todo = await pedir(params(filtros) + '&todo=1');
    const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + csv(todo.filas)], { type: 'text/csv;charset=utf-8' })), download: `aceptaciones-${new Date().toISOString().slice(0, 10)}.csv` });
    document.body.append(a); a.click(); a.remove();
    return `${numero(todo.filas.length)} filas exportadas.`;
  }, { salida, listo: r => r });
  poner(caja,
    h('p.nota', `Versiones vigentes: política de privacidad del ${largaFecha(v.privacidad)} y condiciones del servicio del ${largaFecha(v.condiciones)}. Cada cuenta las acepta al crearse o en su primer ingreso; cuando publicas una versión nueva, se le pide aceptarla otra vez al entrar a su ruta.`),
    h('div.adm-cifras',
      cifra('Cuentas activas', numero(d.cuentas)),
      cifra('Aceptaron lo vigente', numero(d.alDia), `${pct} % de las cuentas`),
      cifra('Pendientes', numero(d.pendientes), 'se les pide al entrar a la ruta')),
    tarjeta('Cuentas',
      h('div.adm-filtros', filtro, buscar, exportar), salida,
      tabla([
        { t: 'Cuenta', v: f => h('span.adm-legal-celda', h('b', f.nombre || '—'), h('span.nota', f.email)) },
        { t: 'Política de privacidad', v: f => celdaAcepto(f.p_version, f.p_fecha, f.p_origen, v.privacidad) },
        { t: 'Condiciones del servicio', v: f => celdaAcepto(f.c_version, f.c_fecha, f.c_origen, v.condiciones) },
      ], d.filas.map(f => ({ ...f, __click: () => { location.hash = `#/admin/usuarios/${f.id}`; } })), { vacio: 'No hay cuentas con ese filtro.', clase: 'adm-tabla-legal' }),
      d.pag || d.hayMas ? h('div.fila.adm-pag',
        d.pag ? h('button.btn.mini', { type: 'button', onclick: () => reporte(caja, { ...filtros, pag: d.pag - 1 }) }, 'Anteriores') : null,
        d.hayMas ? h('button.btn.mini', { type: 'button', onclick: () => reporte(caja, { ...filtros, pag: d.pag + 1 }) }, 'Siguientes') : null) : null),
    h('div.adm-legal-pie',
      tarjeta('Por versión', tabla([
        { t: 'Documento', v: f => TIPOS.find(x => x[0] === f.tipo)?.[1] || f.tipo },
        { t: 'Versión', v: f => cortaFecha(f.version) },
        { t: 'Cuentas', num: true, v: f => numero(f.cuentas) },
        { t: 'Última aceptación', v: f => fechaHora(f.ultima) },
      ], d.porVersion, { vacio: 'Nadie ha aceptado todavía.', clase: 'adm-tabla-corta' })),
      tarjeta('Últimas aceptaciones', tabla([
        { t: 'Cuenta', v: f => h('span.adm-legal-celda', h('b', f.nombre || '—'), h('span.nota', f.email)) },
        { t: 'Documento', v: f => `${f.tipo === 'privacidad' ? 'Privacidad' : 'Condiciones'} · ${cortaFecha(f.version)}` },
        { t: 'Cuándo', v: f => h('span.adm-legal-celda', fechaHora(f.creado), h('span.nota', ORIGEN[f.origen] || '')) },
      ], d.recientes, { vacio: 'Nadie ha aceptado todavía.', clase: 'adm-tabla-corta' }))));
  if (filtros.q) { const b = caja.querySelector('input[type=search]'); b.focus(); b.setSelectionRange(b.value.length, b.value.length); }
}

const cortaFecha = v => v ? new Date(v + 'T12:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

const PESTANAS = [...TIPOS, ['aceptaciones', 'Aceptaciones']];
export default async function seccion({ resto }) {
  const el = h('div.adm-seccion'), caja = h('div');
  const pedida = (resto || '').slice(1);
  const tipo = PESTANAS.some(p => p[0] === pedida) ? pedida : 'privacidad';
  el.append(cabecera('Política de privacidad y condiciones', 'Edita los textos legales del sitio y revisa quién los aceptó. Cada publicación queda guardada como una versión con su fecha.'),
    pestanas(PESTANAS, tipo, k => { location.hash = `#/admin/legal/${k}`; }), caja);
  if (tipo === 'aceptaciones') reporte(caja); else documento(caja, tipo);
  return { el };
}
