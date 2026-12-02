// Aportes: los planes que sostienen Guitar Challenge y las cuatro pasarelas que los cobran.
// Las primeras LIBRES lecciones son gratis; desde ahí se necesita un aporte activo.
//
// Cada pasarela se activa sola cuando sus variables de entorno existen (ver LEEME-APORTES.md):
//   Lemon Squeezy  LEMONSQUEEZY_ENLACES, LEMONSQUEEZY_SECRETO_AVISOS          suscripción en USD
//   PayPal         PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_PLANES       suscripción en USD
//   Mercado Pago   MP_ACCESS_TOKEN                                            suscripción en moneda local
//   Wompi          WOMPI_LLAVE_PUBLICA, WOMPI_SECRETO_INTEGRIDAD               pago por periodo, en COP
//
// La verdad sobre un pago nunca se toma del navegador: o el aviso viene firmado (Lemon Squeezy),
// o se consulta a la pasarela con nuestras credenciales (PayPal, Mercado Pago, Wompi).
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { sql } from './bd.js';
import { cargar, valor, ajuste, tieneAjuste, SITIO as sitioUrl, PLAN_CLAVES } from './ajustes.js';
import { avisar } from './correo.js';

// Los planes, las lecciones libres y los precios locales se editan en el panel (ajuste «planes»).
// Las credenciales de las pasarelas vienen del panel (cifradas) o, si no están allí, de las variables de entorno.
export let LIBRES = 10;
export let PLANES = structuredClone(ajuste('planes').planes);
// Las libres son las primeras LIBRES del nivel 1 (1.01 a 1.10 por omisión)
export const esLibre = id => { const m = /^1\.(\d{2})$/.exec(String(id)); return !!m && Number(m[1]) >= 1 && Number(m[1]) <= LIBRES; };
const ORDEN = PLAN_CLAVES;
export async function prepararAportes() {
  await cargar();
  const p = ajuste('planes');
  LIBRES = Math.max(0, Math.min(30, Math.round(Number(p.libres) || 0)));
  PLANES = p.planes;
  SITIO = sitioUrl();
  return { libres: LIBRES, planes: PLANES };
}
const planActivo = k => !!PLANES[k] && PLANES[k].activo !== false;
let SITIO = sitioUrl();
const env = k => valor(k);

// «mes=https://…,trimestre=…» → { mes: '…', trimestre: '…' }
function mapa(valor) {
  const out = {};
  for (const parte of String(valor || '').split(',')) {
    const i = parte.indexOf('=');
    if (i > 0) out[parte.slice(0, i).trim()] = parte.slice(i + 1).trim();
  }
  return out;
}
// Precios en moneda local para Mercado Pago y Wompi: los del panel; si nunca se guardaron, PRECIOS_LOCALES del entorno
function preciosLocales() {
  const v = (process.env.PRECIOS_LOCALES || '').split(',').map(x => Number(x.trim())).filter(x => x > 0);
  if (!tieneAjuste('planes') && v.length === 4) return Object.fromEntries(ORDEN.map((k, i) => [k, v[i]]));
  const p = ajuste('planes').locales;
  return Object.fromEntries(ORDEN.map(k => [k, Number(p?.[k]) > 0 ? Number(p[k]) : 20000]));
}
const MONEDA_MP = () => env('MP_MONEDA') || 'COP';

export function pasarelas() {
  const ls = mapa(env('LEMONSQUEEZY_ENLACES')), pp = mapa(env('PAYPAL_PLANES'));
  const locales = preciosLocales();
  const lista = [];
  if (ORDEN.every(k => ls[k]) && env('LEMONSQUEEZY_SECRETO_AVISOS'))
    lista.push({ id: 'lemonsqueezy', nombre: 'Tarjeta (Lemon Squeezy)', moneda: 'USD', renueva: true, precios: Object.fromEntries(ORDEN.map(k => [k, PLANES[k].usd])) });
  if (ORDEN.every(k => pp[k]) && env('PAYPAL_CLIENT_ID') && env('PAYPAL_CLIENT_SECRET'))
    lista.push({ id: 'paypal', nombre: 'PayPal', moneda: 'USD', renueva: true, precios: Object.fromEntries(ORDEN.map(k => [k, PLANES[k].usd])) });
  if (env('MP_ACCESS_TOKEN'))
    lista.push({ id: 'mercadopago', nombre: 'Mercado Pago', moneda: MONEDA_MP(), renueva: true, precios: locales });
  if (env('WOMPI_LLAVE_PUBLICA') && env('WOMPI_SECRETO_INTEGRIDAD'))
    lista.push({ id: 'wompi', nombre: 'PSE, Nequi o tarjeta (Wompi)', moneda: 'COP', renueva: false, precios: locales });
  return lista;
}

// ---------- Acceso ----------
const ACTIVOS = ['activo', 'cancelado'];          // cancelado: ya no renueva, pero sigue vigente hasta «hasta»
export async function accesoDe(usuarioId) {
  const filas = await sql`
    SELECT pasarela, plan, estado, hasta, renueva, gestion FROM aportes
    WHERE usuario_id = ${usuarioId}::bigint AND estado = ANY(${ACTIVOS}) AND (hasta IS NULL OR hasta > now())
    ORDER BY hasta DESC NULLS FIRST LIMIT 1`;
  const f = filas[0];
  if (!f) return { activo: false, libres: LIBRES };
  return { activo: true, libres: LIBRES, pasarela: f.pasarela, plan: f.plan, hasta: f.hasta ? new Date(f.hasta).toISOString() : null,
    renueva: f.renueva && f.estado === 'activo', gestion: f.gestion || null };
}

async function guardar({ usuarioId, pasarela, externo, plan, estado, hasta, renueva, gestion }) {
  const [antes] = await sql`SELECT estado, renueva FROM aportes WHERE pasarela = ${pasarela} AND externo = ${String(externo)}`;
  await sql`
    INSERT INTO aportes (usuario_id, pasarela, externo, plan, estado, hasta, renueva, gestion)
    VALUES (${usuarioId}::bigint, ${pasarela}, ${String(externo)}, ${plan}, ${estado}, ${hasta}, ${!!renueva}, ${gestion || null})
    ON CONFLICT (pasarela, externo) DO UPDATE
      SET estado = EXCLUDED.estado, hasta = EXCLUDED.hasta, renueva = EXCLUDED.renueva, plan = EXCLUDED.plan,
          gestion = COALESCE(EXCLUDED.gestion, aportes.gestion), actualizado = now()`;
  // Mensajes: aporte nuevo confirmado, o renovación cancelada (sigue vigente hasta «hasta»)
  const vars = { plan: PLANES[plan]?.nombre || plan, hasta, enlace: '/#/aportes' };
  if (estado === 'activo' && antes?.estado !== 'activo') await avisar('aporte_confirmado', usuarioId, vars);
  else if (estado === 'cancelado' && antes?.estado === 'activo') await avisar('aporte_cancelado', usuarioId, vars);
}
const existeUsuario = async id => /^\d+$/.test(String(id)) && (await sql`SELECT 1 FROM usuarios WHERE id = ${id}::bigint`).length > 0;
const sumarMeses = (desde, meses) => { const d = new Date(desde); d.setMonth(d.getMonth() + meses); return d.toISOString(); };
const planPorMeses = m => ORDEN.find(k => PLANES[k].meses === Number(m)) || null;

// ---------- Iniciar un aporte: devuelve la URL a la que se lleva a la persona ----------
export async function iniciar(pasarela, plan, usuario) {
  if (!planActivo(plan)) throw Object.assign(new Error('Plan no válido'), { status: 400 });
  if (!pasarelas().some(p => p.id === pasarela)) throw Object.assign(new Error('Pasarela no disponible'), { status: 400 });
  const volver = `${SITIO}/?aporte=${pasarela}`;
  if (pasarela === 'lemonsqueezy') return lsIniciar(plan, usuario);
  if (pasarela === 'paypal') return ppIniciar(plan, usuario, volver);
  if (pasarela === 'mercadopago') return mpIniciar(plan, usuario, volver);
  if (pasarela === 'wompi') return wpIniciar(plan, usuario, volver);
}

// ---------- Confirmar al volver de la pasarela (consulta a la pasarela, nunca confía en el navegador) ----------
export async function confirmar(pasarela, id, usuario) {
  if (!id || !/^[A-Za-z0-9_.:-]{3,120}$/.test(String(id))) return false;
  let r = null;
  if (pasarela === 'paypal') r = await ppSincronizar(id);
  else if (pasarela === 'mercadopago') r = await mpSincronizar(id);
  else if (pasarela === 'wompi') r = await wpSincronizar(id);
  return !!r && String(r.usuarioId) === String(usuario.id);
}

// ---------- Avisos (webhooks) ----------
export async function aviso(pasarela, req, crudo) {
  if (pasarela === 'lemonsqueezy') return lsAviso(req, crudo);
  const datos = (() => { try { return JSON.parse(crudo.toString('utf8') || '{}'); } catch { return {}; } })();
  if (pasarela === 'paypal') {
    const id = datos?.resource?.billing_agreement_id || (String(datos?.event_type || '').startsWith('BILLING.SUBSCRIPTION') ? datos?.resource?.id : null);
    return id ? !!(await ppSincronizar(id)) : true;
  }
  if (pasarela === 'mercadopago') {
    const tipo = datos.type || req.query?.type || req.query?.topic;
    const id = datos?.data?.id || req.query?.['data.id'] || req.query?.id;
    if (tipo === 'subscription_preapproval' || tipo === 'preapproval') return id ? !!(await mpSincronizar(id)) : true;
    if (tipo === 'subscription_authorized_payment' && id) return !!(await mpSincronizarPago(id));
    return true;                                    // otros avisos no nos interesan
  }
  if (pasarela === 'wompi') {
    const id = datos?.data?.transaction?.id;
    return id ? !!(await wpSincronizar(id)) : true;
  }
  return false;
}

// ===== Lemon Squeezy: enlaces de compra con el id de la cuenta; avisos firmados con HMAC-SHA256 =====
function lsIniciar(plan, usuario) {
  const u = new URL(mapa(env('LEMONSQUEEZY_ENLACES'))[plan]);
  u.searchParams.set('checkout[custom][usuario_id]', String(usuario.id));
  if (usuario.email) u.searchParams.set('checkout[email]', usuario.email);
  if (usuario.nombre) u.searchParams.set('checkout[name]', usuario.nombre);
  return u.toString();
}
const LS_ESTADO = { active: 'activo', on_trial: 'activo', past_due: 'activo', paused: 'pausado', cancelled: 'cancelado', expired: 'vencido', unpaid: 'vencido' };
async function lsAviso(req, crudo) {
  const firma = String(req.headers['x-signature'] || '');
  const esperada = createHmac('sha256', env('LEMONSQUEEZY_SECRETO_AVISOS')).update(crudo).digest('hex');
  if (!firma || firma.length !== esperada.length || !timingSafeEqual(Buffer.from(firma), Buffer.from(esperada))) return false;
  const d = JSON.parse(crudo.toString('utf8'));
  if (d?.data?.type !== 'subscriptions') return true;
  const usuarioId = d?.meta?.custom_data?.usuario_id, a = d.data.attributes || {};
  if (!(await existeUsuario(usuarioId))) return true;
  const enlaces = mapa(env('LEMONSQUEEZY_ENLACES'));
  const plan = ORDEN.find(k => enlaces[k]?.includes(String(a.variant_id)) || enlaces[k]?.includes(String(a.product_id))) || lsPlanPorNombre(a.variant_name) || 'mes';
  await guardar({ usuarioId, pasarela: 'lemonsqueezy', externo: d.data.id, plan, estado: LS_ESTADO[a.status] || 'vencido',
    hasta: a.ends_at || a.renews_at || null, renueva: a.status === 'active' && !a.cancelled, gestion: a.urls?.customer_portal || null });
  return true;
}
function lsPlanPorNombre(n) {
  const t = String(n || '').toLowerCase();
  return /a[ñn]o|anual|year/.test(t) ? 'anual' : /6|seis|semest/.test(t) ? 'semestre' : /3|tres|trimest/.test(t) ? 'trimestre' : /mes|month/.test(t) ? 'mes' : null;
}

// ===== PayPal: la suscripción se crea en el servidor con custom_id = cuenta; se verifica consultándola =====
const PP_API = () => env('PAYPAL_ENTORNO') === 'sandbox' ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';
async function ppToken() {
  const r = await fetch(`${PP_API()}/v1/oauth2/token`, { method: 'POST', body: 'grant_type=client_credentials',
    headers: { authorization: 'Basic ' + Buffer.from(`${env('PAYPAL_CLIENT_ID')}:${env('PAYPAL_CLIENT_SECRET')}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' } });
  if (!r.ok) throw new Error(`PayPal token ${r.status}`);
  return (await r.json()).access_token;
}
async function ppIniciar(plan, usuario, volver) {
  const r = await fetch(`${PP_API()}/v1/billing/subscriptions`, { method: 'POST',
    headers: { authorization: `Bearer ${await ppToken()}`, 'content-type': 'application/json', prefer: 'return=representation' },
    body: JSON.stringify({ plan_id: mapa(env('PAYPAL_PLANES'))[plan], custom_id: String(usuario.id),
      application_context: { brand_name: 'Guitar Challenge', locale: 'es-ES', shipping_preference: 'NO_SHIPPING', user_action: 'SUBSCRIBE_NOW',
        return_url: volver, cancel_url: `${SITIO}/#/aportes` } }) });
  if (!r.ok) throw new Error(`PayPal suscripción ${r.status}`);
  const s = await r.json();
  const url = s.links?.find(l => l.rel === 'approve')?.href;
  if (!url) throw new Error('PayPal no devolvió el enlace de aprobación');
  return url;
}
const PP_ESTADO = { ACTIVE: 'activo', APPROVED: 'pendiente', APPROVAL_PENDING: 'pendiente', SUSPENDED: 'pausado', CANCELLED: 'cancelado', EXPIRED: 'vencido' };
async function ppSincronizar(id) {
  const r = await fetch(`${PP_API()}/v1/billing/subscriptions/${encodeURIComponent(id)}`, { headers: { authorization: `Bearer ${await ppToken()}` } });
  if (!r.ok) return null;
  const s = await r.json(), usuarioId = s.custom_id;
  if (!(await existeUsuario(usuarioId))) return null;
  const planes = mapa(env('PAYPAL_PLANES')), plan = ORDEN.find(k => planes[k] === s.plan_id);
  if (!plan) return null;
  // Vigente hasta el próximo cobro; si se canceló, hasta el final del periodo pagado
  const ultimo = s.billing_info?.last_payment?.time;
  const hasta = s.billing_info?.next_billing_time || (ultimo ? sumarMeses(ultimo, PLANES[plan].meses) : null);
  const estado = PP_ESTADO[s.status] || 'vencido';
  await guardar({ usuarioId, pasarela: 'paypal', externo: s.id, plan, estado, hasta, renueva: s.status === 'ACTIVE',
    gestion: 'https://www.paypal.com/myaccount/autopay/' });
  return { usuarioId };
}

// ===== Mercado Pago: suscripción (preapproval) sin plan asociado, en moneda local =====
const MP_API = 'https://api.mercadopago.com';
const mpCabeceras = () => ({ authorization: `Bearer ${env('MP_ACCESS_TOKEN')}`, 'content-type': 'application/json' });
async function mpIniciar(plan, usuario, volver) {
  const r = await fetch(`${MP_API}/preapproval`, { method: 'POST', headers: mpCabeceras(),
    body: JSON.stringify({ reason: `Guitar Challenge · aporte ${PLANES[plan].nombre.toLowerCase()}`, external_reference: `${usuario.id}:${plan}`,
      payer_email: usuario.email, back_url: volver, status: 'pending',
      auto_recurring: { frequency: PLANES[plan].meses, frequency_type: 'months', transaction_amount: preciosLocales()[plan], currency_id: MONEDA_MP() } }) });
  if (!r.ok) throw new Error(`Mercado Pago ${r.status}`);
  const s = await r.json();
  if (!s.init_point) throw new Error('Mercado Pago no devolvió el enlace de pago');
  return s.init_point;
}
const MP_ESTADO = { authorized: 'activo', paused: 'pausado', cancelled: 'cancelado', pending: 'pendiente' };
async function mpSincronizar(id) {
  const r = await fetch(`${MP_API}/preapproval/${encodeURIComponent(id)}`, { headers: mpCabeceras() });
  if (!r.ok) return null;
  const s = await r.json();
  const [usuarioId, plan] = String(s.external_reference || '').split(':');
  if (!PLANES[plan] || !(await existeUsuario(usuarioId))) return null;
  const hasta = s.next_payment_date || (s.status === 'authorized' ? sumarMeses(Date.now(), PLANES[plan].meses) : null);
  await guardar({ usuarioId, pasarela: 'mercadopago', externo: s.id, plan, estado: MP_ESTADO[s.status] || 'vencido', hasta,
    renueva: s.status === 'authorized', gestion: 'https://www.mercadopago.com/subscriptions' });
  return { usuarioId };
}
async function mpSincronizarPago(id) {
  const r = await fetch(`${MP_API}/authorized_payments/${encodeURIComponent(id)}`, { headers: mpCabeceras() });
  if (!r.ok) return null;
  const p = await r.json();
  return p.preapproval_id ? mpSincronizar(p.preapproval_id) : null;
}

// ===== Wompi: pago por periodo (sin renovación automática) con firma de integridad; se verifica consultando la transacción =====
const WP_API = () => env('WOMPI_LLAVE_PUBLICA').startsWith('pub_test_') ? 'https://sandbox.wompi.co/v1' : 'https://production.wompi.co/v1';
function wpIniciar(plan, usuario, volver) {
  const centavos = Math.round(preciosLocales()[plan] * 100);
  const referencia = `gc-${usuario.id}-${plan}-${Date.now().toString(36)}`;
  const firma = createHash('sha256').update(`${referencia}${centavos}COP${env('WOMPI_SECRETO_INTEGRIDAD')}`).digest('hex');
  const u = new URL('https://checkout.wompi.co/p/');
  u.searchParams.set('public-key', env('WOMPI_LLAVE_PUBLICA'));
  u.searchParams.set('currency', 'COP');
  u.searchParams.set('amount-in-cents', String(centavos));
  u.searchParams.set('reference', referencia);
  u.searchParams.set('signature:integrity', firma);
  u.searchParams.set('redirect-url', volver);
  if (usuario.email) u.searchParams.set('customer-data:email', usuario.email);
  if (usuario.nombre) u.searchParams.set('customer-data:full-name', usuario.nombre);
  return u.toString();
}
async function wpSincronizar(id) {
  const r = await fetch(`${WP_API()}/transactions/${encodeURIComponent(id)}`);
  if (!r.ok) return null;
  const t = (await r.json())?.data;
  const m = /^gc-(\d+)-(mes|trimestre|semestre|anual)-[a-z0-9]+$/.exec(String(t?.reference || ''));
  if (!m || t.currency !== 'COP') return null;
  const [, usuarioId, plan] = m;
  if (t.amount_in_cents !== Math.round(preciosLocales()[plan] * 100) || !(await existeUsuario(usuarioId))) return null;
  if (t.status !== 'APPROVED') return { usuarioId };
  // Ya registrada: no se vuelve a sumar el periodo
  const ya = await sql`SELECT 1 FROM aportes WHERE pasarela = 'wompi' AND externo = ${String(t.id)}`;
  if (!ya.length) {
    // El periodo empieza al final del aporte vigente, si hay uno
    const [v] = await sql`SELECT max(hasta) AS hasta FROM aportes WHERE usuario_id = ${usuarioId}::bigint AND estado = ANY(${ACTIVOS}) AND hasta > now()`;
    const desde = v?.hasta ? new Date(v.hasta) : new Date();
    await guardar({ usuarioId, pasarela: 'wompi', externo: t.id, plan, estado: 'activo', hasta: sumarMeses(desde, PLANES[plan].meses), renueva: false });
  }
  return { usuarioId };
}
