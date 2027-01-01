// Panel de administración: #/admin/<sección>. Cada sección es un módulo que se carga al entrar.
import { h, vaciar, poner, ico, pedir, API, campo, entrada, accion, estado, decir, cargador, pendientes } from './comun.js';
import * as cuenta from '../../cuenta.js';

export const SECCIONES = [
  ['resumen', 'Resumen', 'grafica', 'Visitas, cuentas, avance y aportes'],
  ['usuarios', 'Usuarios', 'usuarios', 'Cuentas, roles y accesos'],
  ['soporte', 'Soporte', 'soporte', 'Casos y sugerencias'],
  ['contenido', 'Contenido', 'ruta', 'Niveles, bloques y lecciones de la ruta'],
  ['mensajes', 'Mensajes', 'correo', 'Plantillas, envíos y reportes'],
  ['planes', 'Planes', 'etiqueta', 'Lecciones libres y aportes'],
  ['identidad', 'Identidad', 'paleta', 'Colores, logo y textos'],
  ['integraciones', 'Integraciones', 'enchufe', 'Correo, pagos, IA, S3, YouTube'],
  ['legal', 'Privacidad', 'documento', 'Política y condiciones'],
  ['permisos', 'Permisos', 'escudo', 'Qué puede hacer cada rol'],
  ['bitacora', 'Bitácora', 'lista', 'Quién cambió qué'],
];

function sinPermiso(yo) {
  const salida = estado(), codigo = entrada({ placeholder: 'GC-XXXXXXXX', autocomplete: 'off', spellcheck: 'false' });
  return h('div.ancho.adm-sin',
    h('h1', 'Administración'),
    yo.hayAdmin
      ? h('p.bajada', 'Tu cuenta no tiene el rol de administración. Pídele a una persona administradora que te lo asigne desde Usuarios.')
      : h('div.panel.adm-reclamar',
        h('h2', 'Activa la primera cuenta de administración'),
        h('p', 'Todavía nadie administra el sitio. Escribe el código de activación (la variable CODIGO_ADMIN de Vercel). Funciona una sola vez: después, los roles se asignan desde el panel.'),
        campo('Código de activación', codigo),
        h('div.fila', accion('Activar mi cuenta como administración', async () => {
          await pedir(API('reclamar'), { codigo: codigo.value });
          await cuenta.refrescar(); location.reload();
        }, { clase: 'primario', salida })), salida));
}

// Se guarda un minuto para que cambiar de sección no repita la consulta
let cacheYo = null, cacheT = 0;
async function quienSoy() {
  if (cacheYo?.usuario?.rol === 'admin' && Date.now() - cacheT < 60_000) return cacheYo;
  cacheYo = await pedir(API('yo')); cacheT = Date.now();
  pendientes.poner(cacheYo.porAtender || 0);
  return cacheYo;
}

export async function vistaAdmin({ seccion, resto }) {
  let yo;
  try { yo = await quienSoy(); }
  catch (e) { return { el: h('div.ancho.adm-sin', h('h1', 'Administración'), h('p.bajada', e.message)) }; }
  if (yo.usuario.rol !== 'admin') return { el: sinPermiso(yo) };
  if (!SECCIONES.some(s => s[0] === seccion)) seccion = 'resumen';
  const cuerpo = h('div.adm-cuerpo', cargador());
  const nav = h('nav.adm-nav', { 'aria-label': 'Secciones de administración' },
    h('p.adm-nav-tit', h('span', 'Administración'), h('small', yo.usuario.nombre)),
    SECCIONES.map(([k, t, i, d]) => h('a', { href: `#/admin/${k}`, 'aria-current': k === seccion ? 'page' : 'false', title: d }, ico(i), h('span', t), k === 'soporte' ? pendientes.el : null)),
    h('a.adm-nav-volver', { href: '#/' }, ico('izquierda'), h('span', 'Volver al sitio')));
  const el = h('div.admin', nav, cuerpo);
  let desmontar = null;
  try {
    const mod = await import(`./${seccion}.js`);
    const v = await mod.default({ resto, yo: yo.usuario });
    poner(cuerpo, v.el ?? v);
    desmontar = v.desmontar || null;
  } catch (e) {
    console.error(e);
    poner(cuerpo, h('div.adm-error', h('b', 'No se pudo abrir esta sección.'), h('p', e.message || String(e))));
  }
  void decir;
  return { el, desmontar };
}
