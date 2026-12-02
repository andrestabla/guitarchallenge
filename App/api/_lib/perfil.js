// Perfil del estudiante: validación de los datos y lectura. Las listas de opciones son las mismas del formulario.
import { INTERESES, EDADES, GENEROS, NIVELES_GUITARRA, PAISES, claves, USUARIO, CLAVE_MIN } from '../../js/perfil-opciones.js';

const error = (status, msg) => Object.assign(new Error(msg), { status });
export { USUARIO, CLAVE_MIN };
export const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,62}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,62}[A-Za-z0-9])?)+$/;

export const texto = (v, max) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '');
const una = (v, lista, campo) => { const k = texto(v, 40); if (!claves(lista).includes(k)) throw error(400, `Elige ${campo}`); return k; };

export function limpiarNombres(b) {
  const nombres = texto(b.nombres, 80), apellidos = texto(b.apellidos, 80);
  if (!nombres) throw error(400, 'Escribe tu nombre');
  if (!apellidos) throw error(400, 'Escribe tus apellidos');
  return { nombres, apellidos, nombre: `${nombres} ${apellidos}` };
}
export function limpiarCorreo(v) {
  const email = texto(v, 254).toLowerCase();
  if (!EMAIL.test(email)) throw error(400, 'Escribe un correo válido');
  return email;
}
export function limpiarUsuario(v) {
  const u = texto(v, 40).toLowerCase();
  if (!USUARIO.test(u)) throw error(400, 'El usuario va de 3 a 30 caracteres: letras sin tilde, números, punto, guion o guion bajo');
  return u;
}
export function revisarClave(clave, { usuario, email } = {}) {
  if (typeof clave !== 'string' || clave.length < CLAVE_MIN) throw error(400, `La contraseña necesita al menos ${CLAVE_MIN} caracteres`);
  if (clave.length > 200) throw error(400, 'La contraseña es demasiado larga');
  const c = clave.toLowerCase();
  if ((usuario && c.includes(usuario)) || (email && c.includes(email.split('@')[0])) || /^(.)\1+$/.test(clave) || /^(12345678|password|contraseña|guitarra)/.test(c))
    throw error(400, 'Esa contraseña es muy fácil de adivinar: usa otra');
  return clave;
}

// Perfil completo del primer ingreso: todo menos la foto
export function limpiarPerfil(b) {
  if (!b || typeof b !== 'object') throw error(400, 'Faltan los datos del perfil');
  const pais = texto(b.pais, 2).toUpperCase();
  if (!PAISES.includes(pais)) throw error(400, 'Elige tu país');
  const intereses = Array.isArray(b.intereses) ? [...new Set(b.intereses.map(x => texto(x, 40)))].filter(k => claves(INTERESES).includes(k)) : [];
  if (!intereses.length) throw error(400, 'Elige al menos un interés musical');
  return {
    ...limpiarNombres(b),
    email: limpiarCorreo(b.email),
    pais,
    rango_edad: una(b.rango_edad, EDADES, 'tu rango de edad'),
    genero: una(b.genero, GENEROS, 'tu género (o «Prefiero no decirlo»)'),
    nivel_guitarra: una(b.nivel_guitarra, NIVELES_GUITARRA, 'tu nivel con la guitarra'),
    intereses,
  };
}

export const perfilDe = f => ({
  nombres: f.nombres || (f.perfil_completo ? '' : (f.nombre || '').split(' ').slice(0, 1).join(' ')),
  apellidos: f.apellidos || (f.perfil_completo ? '' : (f.nombre || '').split(' ').slice(1).join(' ')),
  email: f.email, usuario: f.usuario || null, foto: f.foto || null, fotoPropia: !!f.foto_propia,
  pais: f.pais || '', rango_edad: f.rango_edad || '', genero: f.genero || '', nivel_guitarra: f.nivel_guitarra || '', intereses: f.intereses || [],
  perfilCompleto: !!f.perfil_completo, emailVerificado: !!f.email_verificado, conGoogle: !!f.google_sub, conClave: !!f.clave_hash,
  correoPendiente: f.correo_pendiente || null,
});
