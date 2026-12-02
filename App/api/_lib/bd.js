// Conexión a Postgres (Neon) y creación perezosa de las tablas de cuentas y avance.
// Las carpetas y archivos de api/ que empiezan por «_» no son rutas en Vercel.
import { neon } from '@neondatabase/serverless';

const URL_BD = process.env.DATABASE_URL || process.env.POSTGRES_URL;
export const sql = URL_BD ? neon(URL_BD) : null;

let tablasListas = null;
export const preparar = () => (tablasListas ??= (async () => {
  await sql`
    CREATE TABLE IF NOT EXISTS usuarios (
      id             bigserial   PRIMARY KEY,
      google_sub     text        NOT NULL UNIQUE,
      email          text        NOT NULL,
      nombre         text        NOT NULL DEFAULT '',
      foto           text,
      creado         timestamptz NOT NULL DEFAULT now(),
      ultimo_ingreso timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS sesiones (
      token_hash text        PRIMARY KEY,
      usuario_id bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      creada     timestamptz NOT NULL DEFAULT now(),
      expira     timestamptz NOT NULL
    )`;
  await sql`CREATE INDEX IF NOT EXISTS sesiones_usuario ON sesiones (usuario_id)`;
  await sql`
    CREATE TABLE IF NOT EXISTS avance (
      usuario_id  bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      leccion     text        NOT NULL,
      puas        smallint    NOT NULL CHECK (puas BETWEEN 1 AND 3),
      puntaje     real        NOT NULL DEFAULT 0,
      fecha       date        NOT NULL DEFAULT CURRENT_DATE,
      actualizado timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (usuario_id, leccion)
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS aportes (
      id          bigserial   PRIMARY KEY,
      usuario_id  bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      pasarela    text        NOT NULL,
      externo     text        NOT NULL,
      plan        text        NOT NULL,
      estado      text        NOT NULL,
      hasta       timestamptz,
      renueva     boolean     NOT NULL DEFAULT false,
      gestion     text,
      creado      timestamptz NOT NULL DEFAULT now(),
      actualizado timestamptz NOT NULL DEFAULT now(),
      UNIQUE (pasarela, externo)
    )`;
  await sql`CREATE INDEX IF NOT EXISTS aportes_usuario ON aportes (usuario_id)`;
})().catch(e => { tablasListas = null; throw e; }));

// Cuerpo JSON de la petición (Vercel ya lo entrega parseado si llega como application/json)
export function cuerpo(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return null; }
}

// Respuesta común cuando falta la base de datos o algo falla
export function sinBD(res) { return res.status(503).json({ error: 'Sin base de datos configurada' }); }
export function fallo(res, donde, e) {
  console.error(donde, e);
  return res.status(500).json({ error: 'Error del servidor' });
}
export function metodoNoPermitido(res, permitidos) {
  res.setHeader('Allow', permitidos);
  return res.status(405).json({ error: 'Método no permitido' });
}
