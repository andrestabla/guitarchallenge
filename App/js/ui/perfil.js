// Perfil del estudiante. En el primer ingreso es obligatorio (todo menos la foto) y abre la ruta al guardarlo;
// después se edita desde «Mi perfil». También cambia o crea la contraseña.
import { h, vaciar, cargador } from './piezas.js';
import * as cuenta from '../cuenta.js';
import { fld, entrada, clave, alEnviar } from './acceso.js';
import { confirmarBorrado } from './entrar.js';
import { INTERESES, EDADES, GENEROS, NIVELES_GUITARRA, PAISES, PAISES_PRIMERO, USUARIO, CLAVE_MIN, etiqueta } from '../perfil-opciones.js';

let nombrePais = c => c;
try { const dn = new Intl.DisplayNames(['es'], { type: 'region' }); nombrePais = c => dn.of(c) || c; } catch {}

function lista(nombre, opciones, valor, vacio) {
  return h('select.campo', { name: nombre, required: true },
    h('option', { value: '', disabled: true, selected: !valor }, vacio),
    opciones.map(([k, t]) => h('option', { value: k, selected: k === valor }, t)));
}
function listaPaises(valor) {
  const orden = PAISES.filter(c => !PAISES_PRIMERO.includes(c)).sort((a, b) => nombrePais(a).localeCompare(nombrePais(b), 'es'));
  const op = c => h('option', { value: c, selected: c === valor }, nombrePais(c));
  return h('select.campo', { name: 'pais', required: true, autocomplete: 'country' },
    h('option', { value: '', disabled: true, selected: !valor }, 'Elige tu país'),
    h('optgroup', { label: 'Frecuentes' }, PAISES_PRIMERO.map(op)),
    h('optgroup', { label: 'Todos los países' }, orden.map(op)));
}

// Lista desplegable de selección múltiple: un <details> con casillas
function multiple(nombre, opciones, valores, vacio) {
  const resumen = h('span.multi-txt');
  const casillas = opciones.map(([k, t]) => h('label.multi-op', h('input', { type: 'checkbox', name: nombre, value: k, checked: valores.includes(k) }), h('span', t)));
  const pintar = () => {
    const sel = casillas.map(c => c.firstChild).filter(i => i.checked).map(i => etiqueta(opciones, i.value).split(' (')[0]);
    resumen.textContent = !sel.length ? vacio : sel.length <= 2 ? sel.join(' y ') : `${sel.slice(0, 2).join(', ')} y ${sel.length - 2} más`;
    resumen.classList.toggle('sin', !sel.length);
  };
  const det = h('details.multi', h('summary.campo', resumen), h('fieldset.multi-panel', h('legend.visualmente-oculto', 'Intereses musicales'), casillas));
  det.addEventListener('change', pintar);
  document.addEventListener('click', ev => { if (det.open && !det.contains(ev.target)) det.open = false; });
  det.addEventListener('keydown', ev => { if (ev.key === 'Escape' && det.open) { det.open = false; det.querySelector('summary').focus(); } });
  pintar();
  return det;
}

// Foto: se recorta al centro, se reduce a 320 px y se sube en JPG
function reducir(archivo) {
  return new Promise((ok, mal) => {
    if (!/^image\//.test(archivo.type)) return mal(new Error('Elige una imagen (JPG, PNG o WebP)'));
    if (archivo.size > 15e6) return mal(new Error('La imagen es demasiado grande'));
    const url = URL.createObjectURL(archivo), img = new Image();
    img.onload = () => {
      const lado = Math.min(img.naturalWidth, img.naturalHeight), L = 320, c = document.createElement('canvas');
      c.width = c.height = L;
      c.getContext('2d').drawImage(img, (img.naturalWidth - lado) / 2, (img.naturalHeight - lado) / 2, lado, lado, 0, 0, L, L);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('No pudimos leer esa imagen')); };
    img.src = url;
  });
}
function bloqueFoto(p, alCambiar) {
  const caja = h('div.perfil-foto');
  const aviso = h('p.form-aviso', { role: 'status' });
  const pintar = p => {
    const inicial = (p.nombres || p.email || '?').slice(0, 1).toUpperCase();
    const archivo = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', hidden: true, onchange: async () => {
      const f = archivo.files?.[0]; if (!f) return;
      aviso.className = 'form-aviso'; aviso.textContent = 'Subiendo tu foto…';
      try { const r = await cuenta.subirFoto(await reducir(f)); aviso.textContent = ''; alCambiar(r.perfil); pintar(r.perfil); }
      catch (e) { aviso.className = 'form-aviso mal'; aviso.textContent = e.message; }
    } });
    vaciar(caja).append(
      p.foto ? h('img.perfil-avatar', { src: p.foto, alt: 'Tu foto', width: 96, height: 96, referrerpolicy: 'no-referrer' }) : h('span.perfil-avatar.inicial', inicial),
      h('div.perfil-foto-txt',
        h('b', 'Foto de perfil'), h('span.nota', 'Opcional. La ven tus profesores si te unes a una clase.'),
        h('div.fila',
          h('button.btn.mini', { type: 'button', onclick: () => archivo.click() }, p.foto ? 'Cambiar foto' : 'Subir foto'),
          p.fotoPropia ? h('button.btn.mini.suave', { type: 'button', onclick: async () => {
            try { const r = await cuenta.quitarFoto(); alCambiar(r.perfil); pintar(r.perfil); } catch (e) { aviso.className = 'form-aviso mal'; aviso.textContent = e.message; }
          } }, 'Quitar') : null),
        aviso),
      archivo);
  };
  pintar(p);
  return caja;
}

// ---------- Privacidad y condiciones ----------
const largaFecha = v => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(v));
const fechaCorta = v => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(v));
const leer = () => h('p.perfil-legal-leer',
  h('a.btn.mini', { href: '/privacidad', target: '_blank', rel: 'noopener' }, 'Leer la política de privacidad'),
  h('a.btn.mini', { href: '/condiciones', target: '_blank', rel: 'noopener' }, 'Leer las condiciones del servicio'));
const ESENCIAL = [
  ['Tus datos son para tu ruta. ', 'Guardamos tu perfil y tu avance para mostrarte tu ruta y adaptarla. No los vendemos, no los compartimos con fines comerciales y no hay publicidad.'],
  ['El micrófono no graba. ', 'El sonido se analiza en tu equipo y nunca sale de él.'],
  ['Si escribes a Soporte, ', 'guardamos la conversación. Podemos usar inteligencia artificial para preparar la respuesta; siempre la revisa y la envía una persona.'],
  ['Las 10 primeras lecciones son libres. ', 'Desde la 1.11 la ruta sigue con un aporte; los planes se renuevan solos hasta que canceles la renovación.'],
  ['Tú decides. ', 'Ves, corriges y borras tus datos desde «Mi perfil», cuando quieras.'],
  ['Menores de edad, ', 'con el permiso y el acompañamiento de su madre, padre o acudiente.'],
];
// Para aceptar: lo esencial, los enlaces a los textos completos y la casilla
function bloqueAceptar(pol) {
  const casilla = h('input', { type: 'checkbox', name: 'acepto', id: 'perfil-acepto', required: true });
  const cambio = pol && (pol.privacidad || pol.condiciones);
  // Solo los documentos cuya versión vigente todavía no aceptó
  const nuevas = cambio ? [['privacidad', 'la política de privacidad'], ['condiciones', 'las condiciones del servicio']].filter(([k]) => !pol[k] || pol[k].version < pol.vigentes[k]) : [];
  const el = h('section.perfil-legal',
    h('h2', cambio ? `Actualizamos ${nuevas.map(x => x[1]).join(' y ')}` : 'Privacidad y condiciones'),
    h('p.nota', cambio
      ? `Hay una versión nueva de ${nuevas.map(([k, t]) => `${t}, del ${largaFecha(pol.vigentes[k])}`).join(', y de ')}. Léela y acéptala para seguir con tu ruta. Lo esencial:`
      : 'Antes de seguir, lee la política de privacidad y las condiciones del servicio. Lo esencial:'),
    h('ul.perfil-legal-lista', ESENCIAL.map(([b, t]) => h('li', h('b', b), t))),
    leer(),
    h('label.casilla.perfil-legal-casilla', casilla, h('span', 'He leído y acepto la ', h('a', { href: '/privacidad', target: '_blank', rel: 'noopener' }, 'política de privacidad'),
      ' y las ', h('a', { href: '/condiciones', target: '_blank', rel: 'noopener' }, 'condiciones del servicio'), '.')));
  return { el, casilla };
}
// Para consultar en «Mi perfil»: qué versión aceptó y cuándo
function bloqueConsultar(pol) {
  const linea = (nombre, a) => h('li', h('b', nombre), a
    ? ` · versión del ${largaFecha(a.version)}, aceptada el ${fechaCorta(a.fecha)}.`
    : ' · sin aceptar todavía.');
  return h('section.perfil-legal',
    h('h2', 'Privacidad y condiciones'),
    h('p.nota', 'Puedes volver a leerlas cuando quieras. Si cambian, te avisaremos y te pediremos aceptarlas de nuevo.'),
    h('ul.perfil-legal-lista', linea('Política de privacidad', pol.privacidad), linea('Condiciones del servicio', pol.condiciones)),
    leer());
}
const irA = destino => {
  const ir = destino && !/^#\/(perfil|entrar|crear-cuenta)/.test(destino) ? destino : '#/ruta';
  if (location.hash === ir) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = ir;
};

function formPerfil(p, { primero, destino }) {
  const nombres = entrada('nombres', { autocomplete: 'given-name', max: 80, value: p.nombres });
  const apellidos = entrada('apellidos', { autocomplete: 'family-name', max: 80, value: p.apellidos });
  const email = entrada('email', { type: 'email', autocomplete: 'email', max: 254, value: p.email, autocapitalize: 'none', spellcheck: 'false' });
  const usuario = entrada('usuario', { autocomplete: 'username', max: 30, value: p.usuario || '', required: !!p.usuario, autocapitalize: 'none', spellcheck: 'false' });
  const edad = lista('rango_edad', EDADES, p.rango_edad, 'Elige tu rango de edad');
  const menor = h('p.nota.perfil-menor', { hidden: true }, 'Si eres menor de edad, usa Guitar Challenge con el permiso y el acompañamiento de tu madre, padre o acudiente.');
  const verMenor = () => { menor.hidden = !['menos-13', '13-17'].includes(edad.value); };
  edad.addEventListener('change', verMenor); verMenor();
  const estadoCorreo = p.correoPendiente
    ? `Te enviamos un enlace a ${p.correoPendiente} para confirmarlo. Mientras tanto seguimos usando ${p.email}.`
    : p.emailVerificado ? null : 'Este correo aún no está confirmado. ';
  const reenviar = !p.emailVerificado && !p.correoPendiente ? h('button.enlace-btn', { type: 'button', onclick: async ev => {
    const b = ev.currentTarget; b.disabled = true;
    try { await cuenta.reenviarVerificacion(); b.replaceWith('Te enviamos el enlace: revisa tu correo.'); } catch (e) { b.replaceWith(e.message); }
  } }, 'Enviarme el enlace otra vez') : null;

  const acepta = p.politicas && !p.politicas.alDia ? bloqueAceptar(p.politicas) : null;
  const boton = h('button.btn.primario.grande', { type: 'submit' }, primero ? 'Guardar y empezar' : 'Guardar cambios');
  const aviso = h('p.form-aviso', { role: 'alert' });
  const form = h('form.form-cuenta.perfil-form', { novalidate: true },
    h('h2', 'Tus datos'),
    h('div.fld-par', fld('Nombres', nombres), fld('Apellidos', apellidos)),
    fld('Correo', email, estadoCorreo || reenviar ? h('span', estadoCorreo, reenviar) : (p.conGoogle ? 'El de tu cuenta de Google. Si lo cambias, te pediremos confirmarlo.' : null)),
    p.usuario || !p.conGoogle ? fld('Usuario', usuario, 'Con él (o con tu correo) entras usando tu contraseña.') : null,
    h('h2', 'Sobre ti'),
    h('div.fld-par', fld('País', listaPaises(p.pais)), fld('Rango de edad', edad)),
    menor,
    h('div.fld-par', fld('Género', lista('genero', GENEROS, p.genero, 'Elige una opción')),
      fld('Nivel con la guitarra', lista('nivel_guitarra', NIVELES_GUITARRA, p.nivel_guitarra, 'Elige tu nivel'))),
    fld('Intereses musicales', multiple('intereses', INTERESES, p.intereses, 'Elige uno o varios estilos')),
    acepta?.el, aviso, h('div.fila', boton));
  alEnviar(form, boton, aviso, async d => {
    const datos = { nombres: d.get('nombres'), apellidos: d.get('apellidos'), email: d.get('email'), pais: d.get('pais') || '', rango_edad: d.get('rango_edad') || '',
      genero: d.get('genero') || '', nivel_guitarra: d.get('nivel_guitarra') || '', intereses: d.getAll('intereses') };
    if (d.has('usuario') && String(d.get('usuario')).trim()) {
      datos.usuario = String(d.get('usuario')).trim().toLowerCase();
      if (!USUARIO.test(datos.usuario)) throw new Error('El usuario va de 3 a 30 caracteres: letras sin tilde, números, punto, guion o guion bajo');
    }
    const falta = [['nombres', 'tus nombres'], ['apellidos', 'tus apellidos'], ['pais', 'tu país'], ['rango_edad', 'tu rango de edad'], ['genero', 'tu género'], ['nivel_guitarra', 'tu nivel con la guitarra']]
      .find(([k]) => !String(datos[k] || '').trim());
    if (falta) throw new Error(`Falta ${falta[1]}`);
    if (!datos.intereses.length) throw new Error('Elige al menos un interés musical');
    if (acepta) {
      if (!acepta.casilla.checked) throw new Error('Para continuar, lee y acepta la política de privacidad y las condiciones del servicio');
      datos.acepto = true;
    }
    const r = await cuenta.guardarPerfil(datos);
    if (primero) { irA(destino); return; }
    aviso.className = 'form-aviso bien';
    aviso.textContent = r.correoPendiente ? `Guardado. Te enviamos un enlace a ${r.correoPendiente} para confirmar el correo nuevo.` : 'Guardado.';
  }, { texto: 'Guardando…' });
  return form;
}

function formClave(p) {
  const actual = p.conClave ? clave('actual') : null, nueva = clave('nueva', { nueva: true });
  const boton = h('button.btn', { type: 'submit' }, p.conClave ? 'Cambiar contraseña' : 'Crear contraseña');
  const aviso = h('p.form-aviso', { role: 'alert' });
  const form = h('form.form-cuenta.perfil-form', { novalidate: true },
    h('h2', 'Contraseña'),
    h('p.nota', p.conClave ? 'Al cambiarla se cierran tus sesiones en otros equipos.' : 'Entras con Google. Si creas una contraseña, también podrás entrar con tu correo o tu usuario.'),
    actual ? fld('Contraseña actual', actual) : null,
    fld(p.conClave ? 'Contraseña nueva' : 'Contraseña', nueva, `Al menos ${CLAVE_MIN} caracteres.`),
    aviso, h('div.fila', boton));
  alEnviar(form, boton, aviso, async d => {
    if (String(d.get('nueva') || '').length < CLAVE_MIN) throw new Error(`La contraseña necesita al menos ${CLAVE_MIN} caracteres`);
    await cuenta.cambiarClave(d.get('actual') || '', d.get('nueva'));
    form.reset(); aviso.className = 'form-aviso bien'; aviso.textContent = 'Listo: tu contraseña quedó guardada.';
  }, { texto: 'Guardando…' });
  return form;
}

// Zona para borrar la cuenta, al final de «Mi perfil»
const bloqueBorrar = () => h('div.panel.perfil-panel.perfil-peligro',
  h('h2', 'Borrar mi cuenta'),
  h('p.nota', 'Se borran tu perfil, tu foto, todo tu avance (púas, lecciones e insignias), tus clases y el registro de tus aportes. No se puede deshacer. Si tu aporte se renueva solo, cancela antes la renovación: borrar la cuenta no la cancela.'),
  h('div.fila', h('button.btn.peligro', { type: 'button', onclick: () => confirmarBorrado() }, 'Borrar mi cuenta')));

// Cuando el perfil ya está completo pero cambió la versión de la privacidad o de las condiciones
export function vistaPoliticas({ destino = '' } = {}) {
  const cuerpo = h('div.perfil-cuerpo', cargador('Cargando…'));
  const el = h('div.perfil',
    h('section.perfil-banda', h('div.ancho', h('h1', 'Antes de seguir'), h('p.bajada', 'Lee y acepta la política de privacidad y las condiciones del servicio para continuar con tu ruta.'))),
    h('div.ancho', cuerpo));
  cuenta.leerPerfil().then(({ perfil }) => {
    if (perfil.politicas?.alDia) { irA(destino); return; }
    const acepta = bloqueAceptar(perfil.politicas);
    const boton = h('button.btn.primario.grande', { type: 'submit' }, 'Aceptar y seguir');
    const aviso = h('p.form-aviso', { role: 'alert' });
    const form = h('form.form-cuenta.perfil-form', { novalidate: true }, acepta.el, aviso, h('div.fila', boton));
    alEnviar(form, boton, aviso, async () => {
      if (!acepta.casilla.checked) throw new Error('Marca la casilla para aceptar la política de privacidad y las condiciones');
      await cuenta.aceptarPoliticas(); irA(destino);
    }, { texto: 'Guardando…' });
    vaciar(cuerpo).append(h('div.panel.perfil-panel', form));
  }).catch(e => { vaciar(cuerpo).append(h('p.form-aviso.mal', { role: 'alert' }, e.message)); });
  return { el };
}

export function vistaPerfil({ primero = false, destino = '' } = {}) {
  const cuerpo = h('div.perfil-cuerpo', cargador('Cargando tu perfil…'));
  const el = h('div.perfil',
    h('section.perfil-banda', h('div.ancho',
      h('h1', primero ? 'Cuéntanos de ti' : 'Mi perfil'),
      h('p.bajada', primero
        ? 'Antes de empezar tu ruta, completa tu perfil. Con tu nivel y tus gustos te sugerimos por dónde ir. Solo la foto es opcional.'
        : 'Tus datos, tu foto, tu contraseña y las políticas que aceptaste.'))),
    h('div.ancho', cuerpo));
  cuenta.leerPerfil().then(({ perfil }) => {
    let p = perfil;
    vaciar(cuerpo).append(
      h('div.panel.perfil-panel', bloqueFoto(p, n => { p = n; }), formPerfil(p, { primero, destino })),
      primero ? null : h('div.panel.perfil-panel', formClave(p)),
      primero || !p.politicas?.alDia ? null : h('div.panel.perfil-panel', bloqueConsultar(p.politicas)),
      primero ? null : bloqueBorrar());
  }).catch(e => { vaciar(cuerpo).append(h('p.form-aviso.mal', { role: 'alert' }, e.message)); });
  return { el };
}
