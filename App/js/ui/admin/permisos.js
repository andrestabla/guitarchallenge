// Permisos por rol. La administración siempre lo puede todo; aquí se decide qué pueden hacer profesores y estudiantes.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, interruptor, estado, accion, cargando, fallo, ico } from './comun.js';

const ROLES = [
  ['estudiante', 'Estudiante', 'Aprende por su cuenta o en una clase. Ve las lecciones libres y, con un aporte vigente, toda la ruta.'],
  ['profesor', 'Profesor', 'Acompaña a un grupo: crea clases, sigue el avance de sus estudiantes y les escribe.'],
  ['admin', 'Administración', 'Todo lo anterior, más este panel: identidad, mensajes, usuarios, planes, integraciones y textos legales.'],
];

export default async function seccion() {
  const el = h('div.adm-seccion'), caja = h('div');
  el.append(cabecera('Roles y permisos', 'Tres roles. El rol de cada cuenta se cambia en Usuarios.'), caja);
  cargando(caja);
  let d;
  try { d = await pedir(API('ajustes')); } catch (e) { fallo(caja, e); return { el }; }
  const sw = {};
  const salida = estado();
  poner(caja, 
    h('div.adm-roles', ROLES.map(([rol, t, desc]) => h('section.adm-tarjeta.panel.adm-rol', { 'data-rol': rol },
      h('header', h('span.adm-rol-chip.' + rol, t), h('p.nota', desc)),
      rol === 'admin'
        ? h('ul.adm-permisos-fijos', ['Todos los permisos de profesor', 'Panel de administración completo', 'Ver toda la ruta sin aporte'].map(x => h('li', ico('check'), x)))
        : h('div.adm-permisos', (d.catalogoPermisos[rol] || []).map(([k, nombre, ayuda]) => {
          const s = interruptor(nombre, d.permisos[rol]?.[k]);
          (sw[rol] ??= {})[k] = s.control;
          return h('div.adm-permiso', s.el, h('p.adm-ayuda', ayuda));
        })),
      rol === 'estudiante' ? h('p.nota', 'Las lecciones libres y los aportes se ajustan en Planes.') : null))),
    h('div.fila', accion('Guardar permisos', async () => {
      const valor = Object.fromEntries(Object.entries(sw).map(([rol, xs]) => [rol, Object.fromEntries(Object.entries(xs).map(([k, c]) => [k, c.checked]))]));
      await pedir(API('ajustes'), { clave: 'permisos', valor });
    }, { clase: 'primario', salida, listo: 'Permisos guardados. Se aplican en menos de un minuto.' }), salida),
    tarjeta('Cómo se asigna cada rol', h('ul.adm-lista-simple',
      h('li', 'Toda cuenta nueva empieza como ', h('b', 'estudiante'), '.'),
      h('li', 'En ', h('a', { href: '#/admin/usuarios' }, 'Usuarios'), ' abre la ficha de una persona y cámbiale el rol.'),
      h('li', 'No se puede quitar el rol de administración a la última cuenta que lo tiene.'))));
  return { el };
}
