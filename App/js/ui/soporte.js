// Soporte: #/soporte (formulario y mis casos) y #/soporte/<id>[/<clave>] (la conversación de un caso).
// Se puede escribir sin cuenta: entonces pide nombre y correo, y el caso se abre con la clave del enlace.
// Con cuenta, el correo para responder es el suyo por defecto y se puede cambiar solo para ese caso.
import { h, poner, ico, pedir, estado, decir, accion, fechaHora, haceCuanto, cargando, formato } from './admin/comun.js';
import { fld, entrada, alEnviar, tarjetaIngreso } from './acceso.js';
import { bloqueGoogle } from './entrar.js';
import { TIPOS, MAX_ASUNTO, MAX_MENSAJE, nombreEstado } from '../soporte-opciones.js';
import { leccion } from '../contenido/indice.js';
import * as cuenta from '../cuenta.js';

const API = '/api/sitio?r=soporte';

// Borrador en esta pestaña: si la sesión se cierra a mitad del mensaje, lo escrito no se pierde
const CLAVE = 'gc-soporte-borrador';
const borrador = {
  leer() { try { return JSON.parse(sessionStorage.getItem(CLAVE)) || {}; } catch { return {}; } },
  guardar(d) { try { sessionStorage.setItem(CLAVE, JSON.stringify(d)); } catch {} },
  borrar() { try { sessionStorage.removeItem(CLAVE); } catch {} },
};

const SECCION = { ruta: 'Mi ruta', nivel: 'Mi ruta', cancionero: 'el cancionero', acordes: 'el buscador de acordes', afinador: 'el afinador', aportes: 'Aportes', preguntas: 'Preguntas frecuentes', perfil: 'Mi perfil', clases: 'Mis clases', profesor: 'Mis clases' };
// Nombre de la página desde la que llegó, o null si no dice nada útil
function nombrePagina(ruta) {
  const m = /^#\/(\w+)(?:\/([\w.-]+))?/.exec(ruta || '');
  if (!m) return null;
  if (m[1] === 'l') { const l = leccion(m[2]); return l ? `la lección ${l.id}, ${l.titulo}` : null; }
  return SECCION[m[1]] || null;
}

export const etiquetaEstado = e => h('span.sop-estado.' + e, nombreEstado(e));
const pagina = (...hijos) => h('div.sop', ...hijos);
const banda = (titulo, bajada) => h('header.perfil-banda', h('div.ancho', h('h1', titulo), bajada ? h('p.bajada', bajada) : null));

// La conversación. quien(m) da el nombre de cada autor; extra(m), lo que solo ve el panel
export function hilo(mensajes, quien, extra = () => null) {
  return h('ol.sop-hilo', mensajes.map(m => h('li.sop-msj.' + m.autor,
    h('p.sop-msj-cab', h('b', quien(m)), h('time', { datetime: m.creado }, fechaHora(m.creado))),
    m.autor === 'equipo' ? h('div.sop-msj-txt', { html: formato(m.texto) }) : h('div.sop-msj-txt.tal-cual', m.texto),
    extra(m))));
}

const cuadro = (o = {}) => h('textarea.campo.sop-cuadro', { name: 'mensaje', rows: 7, maxlength: MAX_MENSAJE, required: true, ...o });

// ---------- Formulario ----------
function formulario(usuario, ruta, alCrear) {
  const d = borrador.leer(), donde = nombrePagina(ruta);
  const tipo = h('select.campo', { name: 'tipo', required: true },
    h('option', { value: '', disabled: true, selected: !d.tipo }, 'Elige una opción'),
    TIPOS.map(([k, t]) => h('option', { value: k, selected: k === d.tipo }, t)));
  const asunto = entrada('asunto', { max: MAX_ASUNTO, value: d.asunto });
  const mensaje = cuadro(); mensaje.value = d.mensaje || '';
  const nombre = usuario ? null : entrada('nombre', { autocomplete: 'name', max: 100 });
  const correo = entrada('email', { type: 'email', autocomplete: 'email', max: 254, inputmode: 'email', autocapitalize: 'none', spellcheck: 'false', value: usuario?.email });
  const conRuta = h('input', { type: 'checkbox', name: 'conRuta', checked: true });
  const pista = h('p.nota.sop-pista', { role: 'status' });
  const pintarPista = () => { pista.textContent = {
    problema: 'Cuéntanos qué estabas haciendo, qué esperabas y qué pasó. Con el caso enviamos también el nombre de tu navegador y de tu sistema, para encontrar la falla.',
    contenido: 'Dinos qué lección o canción es y qué está mal.',
    datos: 'Puedes pedir ver, corregir o borrar tus datos. Las consultas se responden en un máximo de 10 días hábiles y los reclamos en 15.',
  }[tipo.value] || ''; };
  const guardar = () => borrador.guardar({ tipo: tipo.value, asunto: asunto.value, mensaje: mensaje.value });
  const boton = h('button.btn.primario', { type: 'submit' }, 'Enviar');
  const aviso = h('p.form-aviso', { role: 'alert' });
  const form = h('form.form-cuenta', { novalidate: true },
    usuario ? fld('Tu correo', correo, 'Ahí te respondemos. Es el de tu cuenta; si escribes otro, vale solo para este caso.')
      : h('div.fld-par', fld('Tu nombre', nombre), fld('Tu correo', correo, 'Ahí te respondemos.')),
    fld('¿De qué se trata?', tipo), pista,
    fld('Asunto', asunto), fld('Mensaje', mensaje),
    donde ? h('label.casilla', conRuta, h('span', `Decir que estaba en ${donde}`)) : null,
    // Campo trampa para robots: fuera de la vista y del teclado
    h('div.sop-trampa', { 'aria-hidden': 'true' }, h('input', { name: 'web', tabindex: -1, autocomplete: 'off' })),
    h('p.nota', 'Tu mensaje le llega al equipo de Guitar Challenge y queda guardado para darle seguimiento. Podemos usar inteligencia artificial para preparar la respuesta; siempre la revisa y la envía una persona. ', h('a', { href: '/privacidad' }, 'Política de privacidad')),
    aviso, h('div.fila', boton));
  form.addEventListener('input', guardar);
  tipo.addEventListener('change', pintarPista); pintarPista();
  alEnviar(form, boton, aviso, async f => {
    const falta = [[nombre, 'Escribe tu nombre'], [correo, 'Escribe tu correo'], [tipo, 'Elige de qué se trata'], [asunto, 'Escribe un asunto'], [mensaje, 'Escribe el mensaje']].find(([c]) => c && !c.value.trim());
    if (falta) { falta[0].focus(); throw new Error(falta[1]); }
    const r = await pedir(API, { accion: 'crear', tipo: tipo.value, asunto: asunto.value, mensaje: mensaje.value, web: f.get('web') || undefined, conCuenta: !!usuario,
      ruta: donde && conRuta.checked ? ruta : null, email: correo.value, ...(usuario ? {} : { nombre: nombre.value }) });
    borrador.borrar();
    alCrear(r, correo.value.trim());
  }, { texto: 'Enviando…' });
  return form;
}

function recibido(r, correo, conCuenta) {
  const el = h('div.sop-recibido', { role: 'status', tabindex: -1 },
    h('h2', `Recibimos tu caso ${r.id}`),
    h('p', 'Te responderemos a ', h('b', correo), conCuenta ? ' y te avisaremos en la campana.' : '. El correo trae un enlace para seguir la conversación.'),
    h('div.fila', !conCuenta && !r.clave ? null : h('a.btn.primario', { href: `#/soporte/${r.id}${r.clave ? '/' + r.clave : ''}` }, 'Ver el caso'),
      h('button.btn', { type: 'button', onclick: () => window.dispatchEvent(new HashChangeEvent('hashchange')) }, 'Enviar otro')),
    r.clave ? h('p.nota', 'Guarda el enlace del caso si quieres volver antes de que te respondamos.') : null);
  return el;
}

async function misCasos(caja) {
  cargando(caja, 'Cargando tus casos…');
  try {
    const { casos } = await pedir(API);
    poner(caja, casos.length ? h('ul.sop-casos', casos.map(c => h('li', h('a', { href: `#/soporte/${c.id}` },
      h('span.sop-caso-cab', etiquetaEstado(c.estado), c.nuevo ? h('span.chip.vivo', 'Te respondimos') : null),
      h('b', c.asunto), h('small', `Caso ${c.id} · ${haceCuanto(c.actualizado)}`)))))
      : h('p.nota', 'Todavía no has enviado ninguno.'));
  } catch (e) { poner(caja, h('p.form-aviso.mal', e.message)); }
}

function inicio(ctx) {
  const usuario = cuenta.estado().usuario, zona = h('section.panel.sop-panel'), casos = h('div');
  poner(zona, h('h2', 'Escríbenos'), formulario(usuario, ctx?.rutaAnterior, (r, correo) => {
    const el = recibido(r, correo, !!usuario); poner(zona, el); el.focus();
    if (usuario) misCasos(casos);
  }));
  if (usuario) misCasos(casos);
  return { el: pagina(banda('Soporte', 'Cuéntanos qué no funciona, qué le falta o qué mejorarías. Aquí queda cada caso con su respuesta.'),
    h('div.ancho.sop-cuerpo', zona,
      h('aside.sop-lado',
        usuario ? h('section', h('h2', 'Tus casos'), casos)
          : h('section', h('h2', '¿Tienes cuenta?'), h('p', 'Si entras, tus casos quedan reunidos aquí y te avisamos en la campana.'), h('p', h('a.btn.mini', { href: '#/entrar' }, 'Entrar'))),
        h('section', h('h2', 'Quizá ya está resuelto'), h('p', 'El micrófono, los pagos y las cuentas tienen respuesta en las ', h('a', { href: '#/preguntas' }, 'preguntas frecuentes'), '.'))))) };
}

// ---------- Un caso ----------
async function unCaso(id, clave) {
  const caja = h('div.ancho.sop-uno'), titulo = h('h1', `Caso ${id}`);
  const volver = h('a.volver', { href: '#/soporte' }, ico('izquierda'), 'Soporte');
  const pintar = d => {
    const c = d.caso, salida = estado(), cerrado = c.estado === 'cerrado';
    titulo.textContent = c.asunto;
    const texto = cuadro({ rows: 5, id: 'sop-respuesta' });
    poner(caja, volver,
      h('div.fila', etiquetaEstado(c.estado), h('span.nota', `Caso ${c.id} · ${TIPOS.find(t => t[0] === c.tipo)?.[1] || ''}`)),
      hilo(d.mensajes, m => (m.autor === 'equipo' ? 'Guitar Challenge' : 'Tú')),
      h('section.sop-responder',
        h('label', { for: 'sop-respuesta' }, cerrado ? 'Este caso está cerrado. Si escribes, se abre de nuevo.' : d.mensajes.at(-1)?.autor === 'equipo' ? 'Tu respuesta' : '¿Quieres agregar algo?'), texto, salida,
        h('div.fila',
          accion('Enviar', async () => {
            if (!texto.value.trim()) { texto.focus(); throw new Error('Escribe el mensaje'); }
            pintar(await pedir(API, { accion: 'responder', id, t: clave, mensaje: texto.value }));
            decir(caja.querySelector('.adm-estado'), 'Mensaje enviado.', 'bien');
          }, { clase: 'primario', salida }),
          cerrado ? null : accion('Ya quedó resuelto', async () => {
            pintar(await pedir(API, { accion: 'cerrar', id, t: clave }));
            decir(caja.querySelector('.adm-estado'), 'Caso cerrado. Gracias por avisarnos.', 'bien');
          }, { salida }))));
  };
  const el = pagina(h('header.perfil-banda', h('div.ancho', titulo)), caja);
  // Un caso enviado con cuenta: al entrar, app.js vuelve a pintar esta misma dirección
  if (!clave && !cuenta.estado().usuario) {
    poner(caja, volver, h('p', 'Entra con la cuenta desde la que escribiste para ver la conversación.'), h('div.entrar-sola.sop-entrar', tarjetaIngreso(bloqueGoogle)));
    return { el };
  }
  cargando(caja);
  pedir(`${API}&id=${id}${clave ? `&t=${encodeURIComponent(clave)}` : ''}`).then(pintar).catch(e => {
    titulo.textContent = 'Soporte';
    poner(caja, volver, h('p.form-aviso.mal', e.message));
  });
  return { el };
}

export async function vistaSoporte(resto, ctx) {
  await cuenta.iniciar();
  const m = /^\/(\d{1,18})(?:\/([\w-]{32}))?$/.exec(resto || '');
  return m ? unCaso(m[1], m[2]) : inicio(ctx);
}
