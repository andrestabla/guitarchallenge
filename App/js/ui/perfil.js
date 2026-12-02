// Perfil del estudiante. En el primer ingreso es obligatorio (todo menos la foto) y abre la ruta al guardarlo;
// después se edita desde «Mi perfil». También cambia o crea la contraseña.
import { h, vaciar, cargador } from './piezas.js';
import * as cuenta from '../cuenta.js';
import { fld, entrada, clave, alEnviar } from './acceso.js';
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
    aviso, h('div.fila', boton));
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
    const r = await cuenta.guardarPerfil(datos);
    if (primero) {
      const ir = destino && !/^#\/(perfil|entrar|crear-cuenta)/.test(destino) ? destino : '#/ruta';
      if (location.hash === ir) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = ir;
      return;
    }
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

export function vistaPerfil({ primero = false, destino = '' } = {}) {
  const cuerpo = h('div.perfil-cuerpo', cargador('Cargando tu perfil…'));
  const el = h('div.perfil',
    h('section.perfil-banda', h('div.ancho',
      h('h1', primero ? 'Cuéntanos de ti' : 'Mi perfil'),
      h('p.bajada', primero
        ? 'Antes de empezar tu ruta, completa tu perfil. Con tu nivel y tus gustos te sugerimos por dónde ir. Solo la foto es opcional.'
        : 'Tus datos, tu foto y tu contraseña.'))),
    h('div.ancho', cuerpo));
  cuenta.leerPerfil().then(({ perfil }) => {
    let p = perfil;
    vaciar(cuerpo).append(
      h('div.panel.perfil-panel', bloqueFoto(p, n => { p = n; }), formPerfil(p, { primero, destino })),
      primero ? null : h('div.panel.perfil-panel', formClave(p)));
  }).catch(e => { vaciar(cuerpo).append(h('p.form-aviso.mal', { role: 'alert' }, e.message)); });
  return { el };
}
