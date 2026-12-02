// Cuentas con usuario y contraseña: formulario para entrar, crear la cuenta, recuperar la contraseña,
// elegir una nueva desde el enlace del correo y confirmar el correo. El ingreso con Google sigue en entrar.js.
import { h, vaciar, cargador } from './piezas.js';
import { icono } from './iconos.js';
import * as cuenta from '../cuenta.js';
import { USUARIO, CLAVE_MIN } from '../perfil-opciones.js';

const ico = n => h('span.ico-caja', { html: icono(n) });

// Campo con su etiqueta y una ayuda opcional. El control puede ser un input o una caja con .input (la contraseña).
const nuevoId = () => 'c-' + Math.random().toString(36).slice(2, 9);
export function fld(etiqueta, control, ayuda) {
  const objetivo = control.input || control;
  const id = objetivo.id || (objetivo.id = nuevoId());
  if (ayuda) objetivo.setAttribute('aria-describedby', id + '-a');
  return h('div.fld', h('label', { for: id }, etiqueta), control, ayuda ? h('small', { id: id + '-a' }, ayuda) : null);
}
export const entrada = (nombre, o = {}) => h('input.campo', { name: nombre, type: o.type || 'text', autocomplete: o.autocomplete || 'off',
  required: o.required !== false, maxlength: o.max || 120, minlength: o.min, value: o.value, inputmode: o.inputmode, autocapitalize: o.autocapitalize, spellcheck: o.spellcheck });

// Contraseña con botón para mostrarla
export function clave(nombre, { nueva = false } = {}) {
  const inp = entrada(nombre, { type: 'password', autocomplete: nueva ? 'new-password' : 'current-password', min: nueva ? CLAVE_MIN : undefined, max: 200 });
  const ver = h('button.clave-ver', { type: 'button', 'aria-label': 'Mostrar la contraseña', 'aria-pressed': 'false', onclick: () => {
    const mostrar = inp.type === 'password'; inp.type = mostrar ? 'text' : 'password';
    ver.textContent = mostrar ? 'Ocultar' : 'Mostrar'; ver.setAttribute('aria-pressed', String(mostrar));
  } }, 'Mostrar');
  return Object.assign(h('div.clave-caja', inp, ver), { input: inp });
}

// Envío con estado: deshabilita el botón, muestra el error del servidor en el aviso
export function alEnviar(form, boton, aviso, fn, { texto = 'Un momento…' } = {}) {
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    if (boton.disabled) return;
    aviso.textContent = ''; aviso.className = 'form-aviso';
    const antes = boton.textContent; boton.disabled = true; boton.textContent = texto;
    try { await fn(new FormData(form)); }
    catch (e) { aviso.textContent = e.message; aviso.className = 'form-aviso mal'; }
    finally { if (boton.isConnected) { boton.disabled = false; boton.textContent = antes; } }
  });
}

const separador = texto => h('p.separador-o', h('span', texto));

// ---------- Entrar con usuario y contraseña ----------
export function formEntrar() {
  const usuario = entrada('usuario', { autocomplete: 'username', max: 254, autocapitalize: 'none', spellcheck: 'false' });
  const pass = clave('clave');
  const boton = h('button.btn.primario.ancho-total', { type: 'submit' }, 'Entrar');
  const aviso = h('p.form-aviso', { role: 'alert' });
  const form = h('form.form-cuenta', { novalidate: true },
    fld('Usuario o correo', usuario), fld('Contraseña', pass),
    aviso, boton,
    h('p.form-enlaces', h('a', { href: '#/recuperar' }, '¿Olvidaste tu contraseña?'), h('a', { href: '#/crear-cuenta' }, 'Crear una cuenta')));
  alEnviar(form, boton, aviso, async d => {
    if (!d.get('usuario') || !d.get('clave')) throw new Error('Escribe tu usuario (o correo) y tu contraseña');
    await cuenta.entrarConClave(String(d.get('usuario')), String(d.get('clave')));
  }, { texto: 'Entrando…' });
  return form;
}

// Tarjeta de ingreso completa: Google arriba, usuario y contraseña debajo
export function tarjetaIngreso(bloqueGoogle) {
  return h('div.entrar-tarjeta.panel',
    h('img', { src: 'img/marca/marca.svg', alt: '', width: 56, height: 56 }),
    h('h2', 'Entra a tu ruta'),
    bloqueGoogle({ ancho: 320 }),
    separador('o con tu usuario'),
    formEntrar());
}

// ---------- Crear la cuenta ----------
export function vistaRegistro(bloqueGoogle) {
  const nombres = entrada('nombres', { autocomplete: 'given-name', max: 80 });
  const apellidos = entrada('apellidos', { autocomplete: 'family-name', max: 80 });
  const email = entrada('email', { type: 'email', autocomplete: 'email', max: 254, autocapitalize: 'none', spellcheck: 'false' });
  const usuario = entrada('usuario', { autocomplete: 'username', max: 30, autocapitalize: 'none', spellcheck: 'false' });
  const pass = clave('clave', { nueva: true });
  const acepto = h('input', { type: 'checkbox', name: 'acepto', id: 'reg-acepto', required: true });
  const boton = h('button.btn.primario.ancho-total', { type: 'submit' }, 'Crear mi cuenta');
  const aviso = h('p.form-aviso', { role: 'alert' });
  usuario.addEventListener('input', () => { const v = usuario.value.toLowerCase().replace(/\s+/g, ''); if (v !== usuario.value) usuario.value = v; });
  const form = h('form.form-cuenta', { novalidate: true },
    h('div.fld-par', fld('Nombres', nombres), fld('Apellidos', apellidos)),
    fld('Correo', email, 'Para confirmar tu cuenta y recuperar la contraseña si la olvidas.'),
    fld('Usuario', usuario, 'De 3 a 30 caracteres: letras sin tilde, números, punto, guion o guion bajo.'),
    fld('Contraseña', pass, `Al menos ${CLAVE_MIN} caracteres. Mejor una frase que solo tú recuerdes.`),
    h('label.casilla', acepto, h('span', 'Acepto las ', h('a', { href: '/condiciones', target: '_blank', rel: 'noopener' }, 'condiciones del servicio'),
      ' y la ', h('a', { href: '/privacidad', target: '_blank', rel: 'noopener' }, 'política de privacidad'), '.')),
    aviso, boton,
    h('p.form-enlaces', h('span', '¿Ya tienes cuenta? ', h('a', { href: '#/entrar' }, 'Entra'))));
  alEnviar(form, boton, aviso, async d => {
    const u = String(d.get('usuario') || '');
    if (!String(d.get('nombres') || '').trim() || !String(d.get('apellidos') || '').trim()) throw new Error('Escribe tus nombres y tus apellidos');
    if (!email.checkValidity()) throw new Error('Escribe un correo válido');
    if (!USUARIO.test(u)) throw new Error('El usuario va de 3 a 30 caracteres: letras sin tilde, números, punto, guion o guion bajo');
    if (String(d.get('clave') || '').length < CLAVE_MIN) throw new Error(`La contraseña necesita al menos ${CLAVE_MIN} caracteres`);
    if (!acepto.checked) throw new Error('Para crear la cuenta acepta las condiciones y la política de privacidad');
    await cuenta.registrar({ nombres: d.get('nombres'), apellidos: d.get('apellidos'), email: d.get('email'), usuario: u, clave: d.get('clave'), acepto: true });
  }, { texto: 'Creando tu cuenta…' });

  const el = h('div.entrar',
    h('section.entrar-banda', h('div.ancho.entrar-rejilla',
      h('div.entrar-txt',
        h('h1', 'Crea tu cuenta'),
        h('p.bajada', 'Con tu cuenta guardas tu avance, tus púas y tus insignias, y las ves en cualquier equipo. Crearla no cuesta nada.'),
        h('ul.entrar-lista',
          h('li', ico('gratis'), h('span', h('b', 'Las 10 primeras lecciones son libres. '), 'Después, un aporte desde 2,50 USD al mes sostiene este proyecto sin ánimo de lucro.')),
          h('li', ico('cuenta'), h('span', h('b', 'Después te pedimos tu perfil: '), 'país, rango de edad, nivel con la guitarra e intereses. Con eso adaptamos la ruta. La foto es opcional.')),
          h('li', ico('microfono'), h('span', h('b', 'El micrófono no graba. '), 'El sonido se analiza en tu equipo y nunca sale de él.')))),
      h('div.entrar-tarjeta.panel',
        h('h2', 'Crear cuenta'),
        bloqueGoogle({ ancho: 320 }),
        separador('o con usuario y contraseña'),
        form))));
  return { el };
}

// ---------- Recuperar la contraseña ----------
function tarjetaSola(titulo, ...hijos) {
  return h('div.entrar', h('section.entrar-banda', h('div.ancho.entrar-sola', h('div.entrar-tarjeta.panel', h('img', { src: 'img/marca/marca.svg', alt: '', width: 56, height: 56 }), h('h1', titulo), ...hijos))));
}

export function vistaRecuperar() {
  const usuario = entrada('usuario', { autocomplete: 'username', max: 254, autocapitalize: 'none', spellcheck: 'false' });
  const boton = h('button.btn.primario.ancho-total', { type: 'submit' }, 'Enviarme el enlace');
  const aviso = h('p.form-aviso', { role: 'alert' });
  const form = h('form.form-cuenta', { novalidate: true }, fld('Usuario o correo', usuario), aviso, boton,
    h('p.form-enlaces', h('a', { href: '#/entrar' }, 'Volver a entrar')));
  const caja = h('div.form-caja', form);
  alEnviar(form, boton, aviso, async d => {
    const v = String(d.get('usuario') || '').trim();
    if (!v) throw new Error('Escribe tu usuario o tu correo');
    await cuenta.recuperar(v);
    vaciar(caja).append(
      h('p.form-aviso.bien', { role: 'status' }, 'Si hay una cuenta con ese usuario o correo, te enviamos un enlace para elegir una contraseña nueva.'),
      h('p.nota', 'Revisa tu correo, también la carpeta de spam o de promociones. El enlace vale una hora y sirve una sola vez.'),
      h('p.form-enlaces', h('a', { href: '#/entrar' }, 'Volver a entrar')));
  }, { texto: 'Enviando…' });
  return { el: tarjetaSola('Recupera tu contraseña',
    h('p.nota', 'Escribe tu usuario o el correo de tu cuenta y te enviamos un enlace para elegir una contraseña nueva. Si entrabas con Google, así también puedes crear una contraseña.'),
    caja) };
}

export function vistaRestablecer(token) {
  const pass = clave('clave', { nueva: true }), otra = clave('otra', { nueva: true });
  const boton = h('button.btn.primario.ancho-total', { type: 'submit' }, 'Guardar y entrar');
  const aviso = h('p.form-aviso', { role: 'alert' });
  const form = h('form.form-cuenta', { novalidate: true },
    fld('Contraseña nueva', pass, `Al menos ${CLAVE_MIN} caracteres.`), fld('Escríbela otra vez', otra), aviso, boton);
  alEnviar(form, boton, aviso, async d => {
    const c = String(d.get('clave') || '');
    if (c.length < CLAVE_MIN) throw new Error(`La contraseña necesita al menos ${CLAVE_MIN} caracteres`);
    if (c !== String(d.get('otra') || '')) throw new Error('Las dos contraseñas no coinciden');
    await cuenta.restablecer(token, c);
    location.replace('#/ruta');
  }, { texto: 'Guardando…' });
  return { el: tarjetaSola('Elige una contraseña nueva',
    h('p.nota', 'Al guardarla se cierran las sesiones abiertas en otros equipos y entras con la nueva.'), form,
    h('p.form-enlaces', h('a', { href: '#/recuperar' }, 'Pedir otro enlace'))) };
}

// ---------- Confirmar el correo ----------
export function vistaVerificar(token) {
  const caja = h('div.form-caja', cargador('Confirmando tu correo…', { ya: true }));
  cuenta.verificar(token).then(async r => {
    await cuenta.refrescar();
    vaciar(caja).append(
      h('p.form-aviso.bien', { role: 'status' }, r.tipo === 'correo' ? `Listo: tu cuenta ahora usa ${r.email}.` : 'Listo: tu correo quedó confirmado.'),
      h('a.btn.primario', { href: cuenta.estado().usuario ? '#/ruta' : '#/entrar' }, cuenta.estado().usuario ? 'Ir a mi ruta' : 'Entrar'));
  }).catch(e => {
    vaciar(caja).append(h('p.form-aviso.mal', { role: 'alert' }, e.message),
      h('p.form-enlaces', h('a', { href: cuenta.estado().usuario ? '#/perfil' : '#/entrar' }, cuenta.estado().usuario ? 'Ir a mi perfil' : 'Entrar')));
  });
  return { el: tarjetaSola('Tu correo', caja) };
}
