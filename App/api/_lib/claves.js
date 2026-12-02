// Contraseñas, enlaces de un solo uso y freno a la fuerza bruta.
//
//   await cifrarClave(clave)            → 'scrypt$N$r$p$sal$hash'   (sal aleatoria de 16 bytes, clave derivada de 64)
//   await claveCorrecta(clave, guardada) → boolean   (comparación en tiempo constante)
//   await crearEnlace(usuarioId, tipo, { dato, minutos }) → token   (en la base solo queda su SHA-256)
//   await usarEnlace(token, tipo)       → { usuario_id, dato } | null   (lo borra: sirve una sola vez)
//   await frenado(clave, max, minutos)  → true si ya hubo demasiados intentos · anotarIntento(clave) · limpiarIntentos(clave)
import { scrypt, randomBytes, timingSafeEqual } from 'node:crypto';
import { sql } from './bd.js';
import { hash } from './sesion.js';

const N = 16384, R = 8, P = 1, LARGO = 64;
const derivar = (clave, sal, n = N, r = R, p = P) => new Promise((ok, mal) =>
  scrypt(clave.normalize('NFKC'), sal, LARGO, { N: n, r, p, maxmem: 64 * 1024 * 1024 }, (e, k) => (e ? mal(e) : ok(k))));

export async function cifrarClave(clave) {
  const sal = randomBytes(16);
  const k = await derivar(clave, sal);
  return `scrypt$${N}$${R}$${P}$${sal.toString('base64url')}$${k.toString('base64url')}`;
}

// Para no revelar si el usuario existe, cuando no hay clave guardada se compara igual contra una falsa
const FALSA = `scrypt$${N}$${R}$${P}$${randomBytes(16).toString('base64url')}$${randomBytes(LARGO).toString('base64url')}`;
export async function claveCorrecta(clave, guardada) {
  const partes = String(guardada || FALSA).split('$');
  if (partes.length !== 6 || partes[0] !== 'scrypt') return false;
  const [, n, r, p, sal, esperado] = partes;
  const k = await derivar(String(clave), Buffer.from(sal, 'base64url'), Number(n), Number(r), Number(p));
  const e = Buffer.from(esperado, 'base64url');
  return !!guardada && e.length === k.length && timingSafeEqual(e, k);
}

export const TOKEN_ENLACE = /^[A-Za-z0-9_-]{43}$/;
export async function crearEnlace(usuarioId, tipo, { dato = null, minutos = 60 } = {}) {
  const token = randomBytes(32).toString('base64url');
  await sql`DELETE FROM enlaces WHERE expira < now() OR (usuario_id = ${usuarioId} AND tipo = ${tipo})`;
  await sql`INSERT INTO enlaces (token_hash, usuario_id, tipo, dato, expira)
            VALUES (${hash(token)}, ${usuarioId}, ${tipo}, ${dato}, now() + make_interval(mins => ${minutos}))`;
  return token;
}
export async function usarEnlace(token, tipo) {
  if (typeof token !== 'string' || !TOKEN_ENLACE.test(token)) return null;
  const [f] = await sql`DELETE FROM enlaces WHERE token_hash = ${hash(token)} AND tipo = ${tipo} RETURNING usuario_id, dato, expira > now() AS vigente`;
  return f && f.vigente ? { usuario_id: f.usuario_id, dato: f.dato } : null;
}

export async function frenado(clave, max, minutos) {
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM intentos WHERE clave = ${clave} AND creado > now() - make_interval(mins => ${minutos})`;
  return n >= max;
}
export async function anotarIntento(clave) {
  await sql`INSERT INTO intentos (clave) VALUES (${clave})`;
  if (Math.random() < 0.05) await sql`DELETE FROM intentos WHERE creado < now() - interval '1 day'`;
}
export const limpiarIntentos = clave => sql`DELETE FROM intentos WHERE clave = ${clave}`;

// IP de la petición (Vercel la pone primera en x-forwarded-for)
export const ipDe = req => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim().slice(0, 64) || 'sin-ip';
