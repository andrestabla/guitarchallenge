// Aportes del estudiante: las 10 primeras lecciones son libres; desde la 1.11 se necesita un aporte vigente.
//   cargar()                 → Promise<estado>   pide /api/aportes (una vez por cuenta)
//   estado()                 → { cargado, libres, planes, pasarelas, acceso }
//   esLibre(id) / puedeVer(id)
//   iniciar(pasarela, plan)  → lleva a la pasarela
//   volverDePasarela()       → si la URL trae ?aporte=…, confirma el pago y deja la URL en #/aportes/listo
import * as cuenta from './cuenta.js';

export const LIBRES = 10;
let libres = LIBRES;
export const esLibre = id => { const m = /^1\.(\d{2})$/.exec(String(id)); return !!m && Number(m[1]) >= 1 && Number(m[1]) <= libres; };

let est = { cargado: false, libres: LIBRES, planes: null, pasarelas: [], acceso: null };
let pedido = null, de = undefined;
const oyentes = new Set();
const poner = c => { est = { ...est, ...c }; for (const f of [...oyentes]) { try { f(est); } catch (e) { console.error(e); } } };
export const estado = () => est;
export const alCambiar = fn => { oyentes.add(fn); return () => oyentes.delete(fn); };

const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
export function puedeVer(id) {
  if (esLibre(id) || est.acceso?.activo) return true;
  const u = cuenta.estado().usuario;
  if (u && (u.rol === 'admin' || (u.rol === 'profesor' && u.permisos?.ruta_completa))) return true;
  if (est.cargado && !est.pasarelas.length) return true;   // mientras no haya ninguna forma de pago activa, la ruta sigue abierta
  return local && !cuenta.estado().configurado;      // en el equipo de desarrollo, sin cuentas, todo abierto
}

export function cargar(forzar = false) {
  const quien = cuenta.estado().usuario?.id ?? null;
  if (!forzar && pedido && de === quien) return pedido;
  de = quien;
  return (pedido = (async () => {
    try {
      const r = await fetch('/api/aportes', { credentials: 'same-origin', headers: { accept: 'application/json' } });
      if (r.ok) { const d = await r.json(); libres = Number.isInteger(d.libres) ? d.libres : LIBRES; poner({ cargado: true, libres: d.libres ?? LIBRES, planes: d.planes, pasarelas: d.pasarelas || [], acceso: d.acceso }); }
      else poner({ cargado: true });
    } catch { poner({ cargado: true }); }
    return est;
  })());
}
cuenta.alCambiar(e => { if (e.listo && (e.usuario?.id ?? null) !== de) cargar(true); });

async function enviar(cuerpo) {
  const r = await fetch('/api/aportes', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(cuerpo) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'No se pudo completar');
  return d;
}

export async function iniciar(pasarela, plan) {
  const { url } = await enviar({ accion: 'iniciar', pasarela, plan });
  location.assign(url);
}

// Al volver: ?aporte=paypal&subscription_id=… · ?aporte=mercadopago&preapproval_id=… · ?aporte=wompi&id=… · ?aporte=lemonsqueezy
export async function volverDePasarela() {
  const q = location.search;
  const m = /[?&]aporte=(lemonsqueezy|paypal|mercadopago|wompi)\b/.exec(q);
  if (!m) return false;
  const pasarela = m[1];
  const clave = { paypal: 'subscription_id', mercadopago: 'preapproval_id', wompi: 'id' }[pasarela];
  const id = clave ? new RegExp(`[?&]${clave}=([^&#?]+)`).exec(q)?.[1] : null;
  history.replaceState(null, '', location.pathname + '#/aportes/listo');
  await cuenta.iniciar();
  if (id && cuenta.estado().usuario) {
    try { const d = await enviar({ accion: 'confirmar', pasarela, id: decodeURIComponent(id) }); poner({ acceso: d.acceso }); } catch {}
  }
  await cargar(true);
  return true;
}
