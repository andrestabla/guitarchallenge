// Documentos legales: política de privacidad y condiciones del servicio, con versiones, fecha de vigencia y aviso a los usuarios.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, campo, entrada, area, interruptor, estado, decir, accion, confirmar, pestanas, fechaHora, cargando, fallo, formato } from './comun.js';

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

export default async function seccion({ resto }) {
  const el = h('div.adm-seccion'), caja = h('div');
  const tipo = (resto || '').slice(1) === 'condiciones' ? 'condiciones' : 'privacidad';
  el.append(cabecera('Política de privacidad y condiciones', 'Edita los textos legales del sitio. Cada publicación queda guardada como una versión con su fecha.'),
    pestanas(TIPOS, tipo, k => { location.hash = `#/admin/legal/${k}`; }), caja);
  documento(caja, tipo);
  return { el };
}
