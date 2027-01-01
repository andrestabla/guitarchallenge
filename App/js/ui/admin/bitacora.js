// Bitácora: quién cambió qué y cuándo en el panel.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, tabla, fechaHora, cargando, fallo } from './comun.js';

const ACCIONES = {
  'admin.reclamar': 'Activó la cuenta de administración', 'admin.reclamar_fallido': 'Intentó activar la administración con un código errado',
  'ajustes.identidad': 'Cambió la identidad del sitio', 'ajustes.planes': 'Cambió los planes', 'ajustes.permisos': 'Cambió los permisos', 'ajustes.videos': 'Cambió los videos de las lecciones',
  'integracion.guardar': 'Guardó una integración', 'plantilla.guardar': 'Guardó una plantilla', 'plantilla.borrar': 'Borró una plantilla',
  'mensajes.masivo': 'Envió un mensaje a un grupo', 'documento.publicar': 'Publicó un documento legal',
  'usuario.rol': 'Cambió el rol de una cuenta', 'usuario.estado': 'Suspendió o reactivó una cuenta', 'usuario.sesiones': 'Cerró las sesiones de una cuenta',
  'usuario.cortesia': 'Dio un acceso de cortesía', 'usuario.quitar_cortesia': 'Quitó un acceso de cortesía', 'usuario.mensaje': 'Escribió a una persona',
  'usuario.borrar': 'Borró una cuenta', 'usuario.correos': 'Cambió la preferencia de correos', 'usuario.notas': 'Editó las notas de una cuenta',
  'contenido.guardar': 'Guardó una lección', 'contenido.estado': 'Publicó, ocultó o eliminó lecciones', 'contenido.original': 'Devolvió contenido al original o lo borró',
  'contenido.orden': 'Cambió el orden de las lecciones', 'contenido.nivel': 'Cambió los datos de un nivel', 'contenido.importar': 'Importó lecciones', 'contenido.version': 'Recuperó una versión de una lección',
  'soporte.responder': 'Respondió un caso de soporte', 'soporte.estado': 'Cambió el estado de un caso de soporte', 'soporte.borrar': 'Borró un caso de soporte', 'soporte.registrar': 'Registró un caso de soporte', 'soporte.claude_conectar': 'Creó la conexión de Claude con soporte', 'soporte.claude_desconectar': 'Quitó la conexión de Claude con soporte', 'soporte.claude_auto': 'Cambió las propuestas automáticas de Claude', 'ajustes.soporte': 'Cambió el correo que recibe los casos de soporte',
  'clase.crear': 'Creó una clase', 'clase.borrar': 'Borró una clase', 'clase.mensaje': 'Escribió a su clase',
};
const detalle = d => (d && typeof d === 'object' ? Object.entries(d).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : typeof v === 'object' ? JSON.stringify(v) : v}`).join(' · ') : '');

export default async function seccion() {
  const el = h('div.adm-seccion'), caja = h('div'), pie = h('div.fila.adm-pag');
  el.append(cabecera('Bitácora', 'Cada cambio hecho en el panel o por un profesor queda anotado con su autor y su fecha.'), tarjeta(null, caja, pie));
  let pag = 0;
  const cargar = async () => {
    cargando(caja);
    let d;
    try { d = await pedir(`${API('bitacora')}&pag=${pag}`); } catch (e) { fallo(caja, e); return; }
    poner(caja, tabla([
      { t: 'Fecha', v: e => fechaHora(e.fecha) },
      { t: 'Quién', v: e => h('span', e.nombre || 'Sistema', e.email ? [h('br'), h('small.nota', e.email)] : null) },
      { t: 'Qué', v: e => h('span', ACCIONES[e.accion] || e.accion, detalle(e.detalle) ? [h('br'), h('small.nota', detalle(e.detalle))] : null) }],
      d.eventos, { vacio: 'Todavía no hay cambios anotados.' }));
    poner(pie, 
      h('button.btn.mini', { type: 'button', disabled: pag === 0, onclick: () => { pag--; cargar(); } }, 'Más recientes'),
      h('span.nota', `Página ${pag + 1}`),
      h('button.btn.mini', { type: 'button', disabled: d.eventos.length < 60, onclick: () => { pag++; cargar(); } }, 'Anteriores'));
  };
  cargar();
  return { el };
}
