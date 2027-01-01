// Ajustes del sitio y credenciales de integraciones, editables desde el panel de administración.
//
//   await cargar()          lee ajustes e integraciones de la base (caché de 20 s por instancia)
//   valor('PAYPAL_CLIENT_ID')  valor de una integración: el del panel o, si no hay, la variable de entorno
//   ajuste('identidad')     ajuste con sus valores por omisión
//   permisosDe(rol)         permisos de un rol
//
// Los secretos se guardan cifrados con AES-256-GCM usando CLAVE_CIFRADO (32 bytes en base64, solo en Vercel).
// Nunca salen completos hacia el navegador: el panel solo ve sus últimos 4 caracteres.
import { createCipheriv, createDecipheriv, randomBytes, createHmac } from 'node:crypto';
import { sql } from './bd.js';

export const SITIO = () => (valor('SITIO_URL') || 'https://www.guitarchallenge.org').replace(/\/+$/, '');

// ---------- Catálogo de integraciones ----------
// t: etiqueta · req: obligatorio para considerarla activa · secreto: se cifra · tipo: 'planes' (uno por plan) | 'opciones'
export const INTEGRACIONES = {
  correo: { nombre: 'Correo saliente', proveedor: 'Amazon SES', grupo: 'Comunicación', campos: [
    { k: 'SES_REGION', t: 'Región', req: true, def: 'us-east-1' },
    { k: 'SES_REMITENTE', t: 'Remitente', req: true, ayuda: 'Nombre <correo@guitarchallenge.org>. El dominio debe estar verificado en SES.' },
    { k: 'SES_RESPONDER_A', t: 'Responder a', ayuda: 'Correo que recibe las respuestas. Sin él, las respuestas no llegan a ningún buzón.' },
    { k: 'SES_CONFIG_SET', t: 'Conjunto de configuración', def: 'guitarchallenge', ayuda: 'Publica entregas, rebotes y quejas para los reportes.' },
    { k: 'SES_ACCESS_KEY_ID', t: 'Access key ID', req: true, secreto: true },
    { k: 'SES_SECRET_ACCESS_KEY', t: 'Secret access key', req: true, secreto: true }] },
  openai: { nombre: 'Asistente de redacción', proveedor: 'OpenAI', grupo: 'Contenido', campos: [
    { k: 'OPENAI_API_KEY', t: 'API key', req: true, secreto: true },
    { k: 'OPENAI_MODELO', t: 'Modelo', def: 'gpt-4o-mini', ayuda: 'El botón «Probar» lista los modelos disponibles en tu cuenta.' }] },
  s3: { nombre: 'Archivos', proveedor: 'Amazon S3', grupo: 'Contenido', campos: [
    { k: 'S3_REGION', t: 'Región', req: true, def: 'us-east-1' },
    { k: 'S3_BUCKET', t: 'Bucket', req: true },
    { k: 'S3_URL_PUBLICA', t: 'URL pública', ayuda: 'Opcional: CloudFront o la URL pública del bucket. Sin ella se usa https://<bucket>.s3.<región>.amazonaws.com' },
    { k: 'S3_ACCESS_KEY_ID', t: 'Access key ID', req: true, secreto: true },
    { k: 'S3_SECRET_ACCESS_KEY', t: 'Secret access key', req: true, secreto: true }] },
  youtube: { nombre: 'Videos de las lecciones', proveedor: 'YouTube Data API', grupo: 'Contenido', campos: [
    { k: 'YOUTUBE_API_KEY', t: 'API key', req: true, secreto: true },
    { k: 'YOUTUBE_CANAL', t: 'Canal', req: true, ayuda: 'El id del canal (UC…) o su @nombre.' }] },
  lemonsqueezy: { nombre: 'Tarjeta en USD', proveedor: 'Lemon Squeezy', grupo: 'Pasarelas de pago', campos: [
    { k: 'LEMONSQUEEZY_ENLACES', t: 'Enlace de compra por plan', req: true, tipo: 'planes', ayuda: 'Share → Checkout link de cada variante.' },
    { k: 'LEMONSQUEEZY_SECRETO_AVISOS', t: 'Signing secret del webhook', req: true, secreto: true }] },
  paypal: { nombre: 'PayPal', proveedor: 'PayPal', grupo: 'Pasarelas de pago', campos: [
    { k: 'PAYPAL_CLIENT_ID', t: 'Client ID', req: true },
    { k: 'PAYPAL_CLIENT_SECRET', t: 'Secret', req: true, secreto: true },
    { k: 'PAYPAL_PLANES', t: 'Plan ID por plan', req: true, tipo: 'planes', ayuda: 'Los P-… de cada plan de suscripción.' },
    { k: 'PAYPAL_ENTORNO', t: 'Entorno', tipo: 'opciones', opciones: [['', 'Producción'], ['sandbox', 'Pruebas (sandbox)']] }] },
  mercadopago: { nombre: 'Mercado Pago', proveedor: 'Mercado Pago', grupo: 'Pasarelas de pago', campos: [
    { k: 'MP_ACCESS_TOKEN', t: 'Access token', req: true, secreto: true, ayuda: 'APP_USR-… en producción; TEST-… para pruebas.' },
    { k: 'MP_MONEDA', t: 'Moneda', def: 'COP' }] },
  wompi: { nombre: 'PSE, Nequi y tarjeta', proveedor: 'Wompi', grupo: 'Pasarelas de pago', campos: [
    { k: 'WOMPI_LLAVE_PUBLICA', t: 'Llave pública', req: true, ayuda: 'pub_prod_… (o pub_test_… para pruebas).' },
    { k: 'WOMPI_SECRETO_INTEGRIDAD', t: 'Secreto de integridad', req: true, secreto: true }] },
};
const CAMPOS = new Map(Object.entries(INTEGRACIONES).flatMap(([id, i]) => i.campos.map(c => [c.k, { ...c, id }])));

// ---------- Ajustes por omisión ----------
export const PLAN_CLAVES = ['mes', 'trimestre', 'semestre', 'anual'];
export const DEFECTOS = {
  identidad: {
    nombre: 'Guitar Challenge', lema: 'De principiante a creativo',
    colores: { acento: '#d3392a', campo: '#9ed9c3', apoyo: '#1f4fa3', tinta: '#1c1613' },
    logo: null, contacto: '', pie: 'Guitar Challenge es un proyecto sin ánimo de lucro de Rico Producciones.',
    redes: { youtube: '', instagram: '', tiktok: '', facebook: '' },
    aviso: { activo: false, texto: '', enlace: '' },
  },
  planes: {
    libres: 10,
    planes: {
      mes: { nombre: 'Mensual', usd: 5, meses: 1, activo: true },
      trimestre: { nombre: 'Tres meses', usd: 10, meses: 3, activo: true },
      semestre: { nombre: 'Seis meses', usd: 18, meses: 6, activo: true },
      anual: { nombre: 'Un año', usd: 30, meses: 12, activo: true },
    },
    locales: { mes: 20000, trimestre: 40000, semestre: 72000, anual: 120000 },
  },
  permisos: {
    profesor: { ruta_completa: true, crear_clases: true, ver_avance: true, mensajes_app: true, mensajes_correo: false },
    estudiante: { unirse_clases: true },
  },
  videos: {},
  soporte: { correo: 'proyectos@algoritmot.com' },        // buzón del equipo al que se deriva cada caso (api/_lib/soporte.js)
};
export const PERMISOS = {
  profesor: [
    ['ruta_completa', 'Ver toda la ruta sin aporte', 'Para preparar las clases.'],
    ['crear_clases', 'Crear clases', 'Cada clase tiene un código para que sus estudiantes se unan.'],
    ['ver_avance', 'Ver el avance de sus estudiantes', 'Púas, lecciones superadas y última actividad.'],
    ['mensajes_app', 'Enviar avisos dentro de la app', 'Llegan a la campana de sus estudiantes.'],
    ['mensajes_correo', 'Enviar correos a su clase', 'Salen con la marca del sitio, desde el remitente configurado.'],
  ],
  estudiante: [['unirse_clases', 'Unirse a clases con un código', 'Si se apaga, solo los administradores pueden agregar estudiantes.']],
};

// ---------- Caché ----------
let cache = null, cacheT = 0, cargando = null;
export function cargar(forzar = false) {
  if (!sql) { cache ??= { aj: {}, int: {}, filas: {} }; return Promise.resolve(cache); }
  if (!forzar && cache && Date.now() - cacheT < 20_000) return Promise.resolve(cache);
  return (cargando ??= (async () => {
    try {
      const [aj, int] = await Promise.all([sql`SELECT clave, valor FROM ajustes`, sql`SELECT * FROM integraciones`]);
      const c = { aj: {}, int: {}, filas: {} };
      for (const f of aj) c.aj[f.clave] = f.valor;
      for (const f of int) {
        c.filas[f.id] = f;
        Object.assign(c.int, f.publicos || {});
        if (f.secretos) { try { Object.assign(c.int, JSON.parse(descifrar(f.secretos))); } catch (e) { console.error('descifrar', f.id, e.message); } }
      }
      cache = c; cacheT = Date.now();
      return c;
    } finally { cargando = null; }
  })());
}
export const olvidar = () => { cacheT = 0; };

export function valor(k) {
  const v = cache?.int?.[k];
  if (typeof v === 'string' && v.trim()) return v.trim();
  const e = process.env[k];
  if (typeof e === 'string' && e.trim()) return e.trim();
  return CAMPOS.get(k)?.def || '';
}

const esObj = v => v && typeof v === 'object' && !Array.isArray(v);
function mezclar(base, extra) {
  if (!esObj(base) || !esObj(extra)) return extra === undefined ? base : extra;
  const out = { ...base };
  for (const [k, v] of Object.entries(extra)) out[k] = esObj(base[k]) ? mezclar(base[k], v) : v;
  return out;
}
export const ajuste = clave => mezclar(structuredClone(DEFECTOS[clave] ?? {}), cache?.aj?.[clave]);

export async function guardarAjuste(clave, val, por) {
  await sql`INSERT INTO ajustes (clave, valor, por) VALUES (${clave}, ${JSON.stringify(val)}::jsonb, ${por ?? null})
            ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor, por = EXCLUDED.por, actualizado = now()`;
  if (cache) cache.aj[clave] = val;
}

export function permisosDe(rol) {
  if (rol === 'admin') return Object.fromEntries(Object.values(PERMISOS).flat().map(([k]) => [k, true]).concat([['admin', true]]));
  const p = ajuste('permisos');
  return { ...(rol === 'profesor' ? p.profesor : {}), ...p.estudiante };
}
export const puede = (usuario, permiso) => !!usuario && (usuario.rol === 'admin' || !!permisosDe(usuario.rol)[permiso]);
export const verTodaLaRuta = usuario => !!usuario && (usuario.rol === 'admin' || (usuario.rol === 'profesor' && !!permisosDe('profesor').ruta_completa));

// ---------- Cifrado ----------
function clave() {
  const b = Buffer.from(process.env.CLAVE_CIFRADO || '', 'base64');
  if (b.length !== 32) throw Object.assign(new Error('Falta CLAVE_CIFRADO (32 bytes en base64) en el servidor'), { status: 503 });
  return b;
}
export function cifrar(texto) {
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', clave(), iv);
  const ct = Buffer.concat([c.update(texto, 'utf8'), c.final()]);
  return 'v1:' + Buffer.concat([iv, c.getAuthTag(), ct]).toString('base64');
}
export function descifrar(s) {
  const b = Buffer.from(String(s).replace(/^v1:/, ''), 'base64');
  const d = createDecipheriv('aes-256-gcm', clave(), b.subarray(0, 12));
  d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
}
// Firma corta para enlaces (darse de baja de correos)
export const firmar = texto => createHmac('sha256', clave()).update(texto).digest('base64url').slice(0, 32);

// ---------- Integraciones: estado para el panel y guardado ----------
const enmascarar = v => (v ? `••••${String(v).slice(-4)}` : '');
export function estadoIntegraciones() {
  const out = {};
  for (const [id, i] of Object.entries(INTEGRACIONES)) {
    const fila = cache?.filas?.[id];
    const campos = i.campos.map(c => {
      const enPanel = typeof cache?.int?.[c.k] === 'string' && cache.int[c.k].trim() !== '';
      const enEntorno = !enPanel && !!(process.env[c.k] || '').trim();
      const v = valor(c.k);
      return { k: c.k, t: c.t, ayuda: c.ayuda || null, req: !!c.req, secreto: !!c.secreto, tipo: c.tipo || 'texto', opciones: c.opciones || null,
        def: c.def || '', valor: c.secreto ? enmascarar(enPanel || enEntorno ? v : '') : v, origen: enPanel ? 'panel' : enEntorno ? 'entorno' : (c.def ? 'defecto' : null) };
    });
    out[id] = { id, nombre: i.nombre, proveedor: i.proveedor, grupo: i.grupo, campos,
      activa: i.campos.filter(c => c.req).every(c => valor(c.k)),
      probado: fila?.probado || null, resultado: fila?.resultado || null, ok: fila?.ok ?? null };
  }
  return out;
}

// campos: { CLAVE: 'valor' } · un secreto vacío se conserva · null borra el valor del panel
export async function guardarIntegracion(id, campos) {
  const def = INTEGRACIONES[id];
  if (!def) throw Object.assign(new Error('Integración desconocida'), { status: 400 });
  await cargar(true);
  const fila = cache.filas[id];
  const publicos = { ...(fila?.publicos || {}) };
  let secretos = {};
  if (fila?.secretos) { try { secretos = JSON.parse(descifrar(fila.secretos)); } catch {} }
  for (const c of def.campos) {
    if (!(c.k in campos)) continue;
    const v = campos[c.k];
    if (v !== null && typeof v !== 'string') continue;
    const limpio = v === null ? null : v.trim().slice(0, 4000);
    const destino = c.secreto ? secretos : publicos;
    if (limpio === null) delete destino[c.k];
    else if (limpio === '' && c.secreto) continue;
    else if (limpio === '') delete destino[c.k];
    else destino[c.k] = limpio;
  }
  const cif = Object.keys(secretos).length ? cifrar(JSON.stringify(secretos)) : null;
  await sql`INSERT INTO integraciones (id, publicos, secretos) VALUES (${id}, ${JSON.stringify(publicos)}::jsonb, ${cif})
            ON CONFLICT (id) DO UPDATE SET publicos = EXCLUDED.publicos, secretos = EXCLUDED.secretos, actualizado = now()`;
  await cargar(true);
}
export async function anotarPrueba(id, ok, resultado) {
  await sql`INSERT INTO integraciones (id, probado, ok, resultado) VALUES (${id}, now(), ${ok}, ${String(resultado).slice(0, 500)})
            ON CONFLICT (id) DO UPDATE SET probado = now(), ok = EXCLUDED.ok, resultado = EXCLUDED.resultado`;
  await cargar(true);
}
export const tieneAjuste = clave => !!cache?.aj && clave in cache.aj;
