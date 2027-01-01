// Conexión a Postgres (Neon) y creación perezosa de las tablas de cuentas y avance.
// Las carpetas y archivos de api/ que empiezan por «_» no son rutas en Vercel.
// La base vive en la organización propia de Neon (proyecto proud-dream, base `guitarchallenge`) y su
// cadena va en `GC_DATABASE_URL`, puesta a mano en Vercel. `DATABASE_URL` y `POSTGRES_URL` son de la
// integración vieja de Neon en Vercel: solo quedan de reserva mientras se retira.
import { neon } from '@neondatabase/serverless';

const URL_BD = process.env.GC_DATABASE_URL || process.env.DATABASE_URL || process.env.POSTGRES_URL;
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
  // Última actividad de la sesión: sin actividad en INACTIVIDAD_S (api/_lib/sesion.js) deja de valer
  await sql`ALTER TABLE sesiones ADD COLUMN IF NOT EXISTS actividad timestamptz NOT NULL DEFAULT now()`;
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

  // ---------- Roles y administración ----------
  // rol: estudiante | profesor | admin · estado: activo | suspendido · correos: acepta mensajes masivos
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS rol text NOT NULL DEFAULT 'estudiante'`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS estado text NOT NULL DEFAULT 'activo'`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS correos boolean NOT NULL DEFAULT true`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS notas text`;
  await sql`ALTER TABLE aportes ADD COLUMN IF NOT EXISTS aviso_vence timestamptz`;
  // ---------- Avance por partes (js/progreso-reglas.js) ----------
  // pasos: { ensena, muestra, practica, video } con la fecha de la primera vez · intentos y practica: rondas de práctica
  // y su mejor puntaje · puas nulo: el reto aún no se aprueba · superada_en: cuando la lección quedó al 100 %
  await sql`ALTER TABLE avance ADD COLUMN IF NOT EXISTS pasos jsonb NOT NULL DEFAULT '{}'::jsonb`;
  await sql`ALTER TABLE avance ADD COLUMN IF NOT EXISTS intentos integer NOT NULL DEFAULT 0`;
  await sql`ALTER TABLE avance ADD COLUMN IF NOT EXISTS practica real`;
  await sql`ALTER TABLE avance ADD COLUMN IF NOT EXISTS superada_en timestamptz`;
  await sql`
    DO $$ BEGIN
      IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'avance' AND column_name = 'puas' AND is_nullable = 'NO')
      THEN ALTER TABLE avance ALTER COLUMN puas DROP NOT NULL; END IF;
    END $$`;
  // Ajustes del sitio (identidad, planes, permisos, videos…) como JSON por clave
  await sql`
    CREATE TABLE IF NOT EXISTS ajustes (
      clave       text        PRIMARY KEY,
      valor       jsonb       NOT NULL,
      actualizado timestamptz NOT NULL DEFAULT now(),
      por         bigint
    )`;
  // Integraciones: valores públicos en claro y secretos cifrados con AES-256-GCM (CLAVE_CIFRADO)
  await sql`
    CREATE TABLE IF NOT EXISTS integraciones (
      id          text        PRIMARY KEY,
      publicos    jsonb       NOT NULL DEFAULT '{}',
      secretos    text,
      probado     timestamptz,
      resultado   text,
      ok          boolean,
      actualizado timestamptz NOT NULL DEFAULT now()
    )`;
  // Plantillas de mensajes (correo y notificación en la app)
  await sql`
    CREATE TABLE IF NOT EXISTS plantillas (
      id          text        PRIMARY KEY,
      nombre      text        NOT NULL,
      asunto      text        NOT NULL,
      cuerpo      text        NOT NULL,
      canal       text        NOT NULL DEFAULT 'ambos',
      activa      boolean     NOT NULL DEFAULT true,
      sistema     boolean     NOT NULL DEFAULT false,
      actualizado timestamptz NOT NULL DEFAULT now()
    )`;
  // Lotes (envíos masivos) y cada envío de correo con su estado según los avisos de SES
  await sql`
    CREATE TABLE IF NOT EXISTS lotes (
      id        bigserial   PRIMARY KEY,
      asunto    text        NOT NULL,
      plantilla text,
      segmento  jsonb       NOT NULL DEFAULT '{}',
      cuerpo    text        NOT NULL DEFAULT '',
      canal     text        NOT NULL DEFAULT 'correo',
      total     integer     NOT NULL DEFAULT 0,
      por       bigint,
      creado    timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS envios (
      id          bigserial   PRIMARY KEY,
      lote_id     bigint      REFERENCES lotes(id) ON DELETE SET NULL,
      plantilla   text,
      usuario_id  bigint      REFERENCES usuarios(id) ON DELETE SET NULL,
      destino     text        NOT NULL,
      asunto      text        NOT NULL,
      estado      text        NOT NULL DEFAULT 'en_cola',
      mensaje_id  text,
      detalle     text,
      creado      timestamptz NOT NULL DEFAULT now(),
      actualizado timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS envios_mensaje ON envios (mensaje_id)`;
  await sql`CREATE INDEX IF NOT EXISTS envios_creado ON envios (creado DESC)`;
  // Notificaciones dentro de la app
  await sql`
    CREATE TABLE IF NOT EXISTS notificaciones (
      id         bigserial   PRIMARY KEY,
      usuario_id bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      titulo     text        NOT NULL,
      cuerpo     text        NOT NULL DEFAULT '',
      enlace     text,
      de         text,
      leida      timestamptz,
      creada     timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS notificaciones_usuario ON notificaciones (usuario_id, creada DESC)`;
  // Clases de profesores
  await sql`
    CREATE TABLE IF NOT EXISTS clases (
      id          bigserial   PRIMARY KEY,
      profesor_id bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      nombre      text        NOT NULL,
      codigo      text        NOT NULL UNIQUE,
      creada      timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS clase_miembros (
      clase_id   bigint      NOT NULL REFERENCES clases(id) ON DELETE CASCADE,
      usuario_id bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      unida      timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (clase_id, usuario_id)
    )`;
  // Analítica propia, sin cookies: visitante = hash diario e irreversible de IP + navegador
  await sql`
    CREATE TABLE IF NOT EXISTS visitas (
      id         bigserial   PRIMARY KEY,
      fecha      timestamptz NOT NULL DEFAULT now(),
      ruta       text        NOT NULL,
      visitante  text        NOT NULL,
      usuario_id bigint      REFERENCES usuarios(id) ON DELETE SET NULL,
      referente  text,
      dispositivo text,
      pais       text
    )`;
  await sql`CREATE INDEX IF NOT EXISTS visitas_fecha ON visitas (fecha)`;
  // Política de privacidad y condiciones: versiones publicadas
  await sql`
    CREATE TABLE IF NOT EXISTS documentos (
      id        bigserial   PRIMARY KEY,
      tipo      text        NOT NULL,
      contenido text        NOT NULL,
      vigente   date        NOT NULL,
      nota      text,
      por       bigint,
      creado    timestamptz NOT NULL DEFAULT now()
    )`;
  // Bitácora de acciones de administración
  await sql`
    CREATE TABLE IF NOT EXISTS bitacora (
      id         bigserial   PRIMARY KEY,
      usuario_id bigint,
      accion     text        NOT NULL,
      detalle    jsonb,
      fecha      timestamptz NOT NULL DEFAULT now()
    )`;
  // Contenido de la ruta editado desde el panel: capa sobre las lecciones del código (js/contenido).
  //   clave 'l:1.07' (lección) o 'n:1' (datos del nivel) · origen 'base' (existe en el código) | 'nueva'
  //   estado 'publicada' | 'oculta' | 'eliminada' · datos null = se usa la del código tal cual
  await sql`
    CREATE TABLE IF NOT EXISTS contenido (
      clave       text        PRIMARY KEY,
      nivel       int         NOT NULL,
      origen      text        NOT NULL DEFAULT 'base',
      estado      text        NOT NULL DEFAULT 'publicada',
      orden       real,
      datos       jsonb,
      por         bigint,
      actualizado timestamptz NOT NULL DEFAULT now()
    )`;
  // Cada guardado deja una versión para poder volver atrás
  await sql`
    CREATE TABLE IF NOT EXISTS contenido_versiones (
      id     bigserial   PRIMARY KEY,
      clave  text        NOT NULL,
      estado text,
      datos  jsonb,
      nota   text,
      por    bigint,
      creado timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS contenido_versiones_clave ON contenido_versiones (clave, creado DESC)`;
  // Cuentas con usuario y contraseña (además de Google) y perfil del estudiante
  await sql`ALTER TABLE usuarios ALTER COLUMN google_sub DROP NOT NULL`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS usuario text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS clave_hash text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS email_verificado boolean NOT NULL DEFAULT false`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS nombres text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS apellidos text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS pais text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS rango_edad text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS genero text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS nivel_guitarra text`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS intereses text[] NOT NULL DEFAULT '{}'`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS perfil_completo boolean NOT NULL DEFAULT false`;
  await sql`ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS foto_propia boolean NOT NULL DEFAULT false`;
  await sql`UPDATE usuarios SET email_verificado = true WHERE google_sub IS NOT NULL AND NOT email_verificado`;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS usuarios_usuario ON usuarios (lower(usuario)) WHERE usuario IS NOT NULL`;
  await sql`CREATE INDEX IF NOT EXISTS usuarios_email ON usuarios (lower(email))`;
  // Enlaces de un solo uso: recuperar la contraseña, verificar el correo, confirmar un correo nuevo. Solo se guarda el SHA-256.
  await sql`
    CREATE TABLE IF NOT EXISTS enlaces (
      token_hash text        PRIMARY KEY,
      usuario_id bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      tipo       text        NOT NULL,
      dato       text,
      creado     timestamptz NOT NULL DEFAULT now(),
      expira     timestamptz NOT NULL
    )`;
  // Intentos fallidos de ingreso y peticiones sensibles, para frenar ataques por fuerza bruta
  await sql`
    CREATE TABLE IF NOT EXISTS intentos (
      id     bigserial   PRIMARY KEY,
      clave  text        NOT NULL,
      creado timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS intentos_clave ON intentos (clave, creado)`;
  await sql`
    CREATE TABLE IF NOT EXISTS fotos (
      usuario_id bigint      PRIMARY KEY REFERENCES usuarios(id) ON DELETE CASCADE,
      tipo       text        NOT NULL,
      datos      text        NOT NULL,
      actualizado timestamptz NOT NULL DEFAULT now()
    )`;
  // Aceptación de la política de privacidad y de las condiciones: una fila por documento y versión aceptada
  await sql`
    CREATE TABLE IF NOT EXISTS aceptaciones (
      id         bigserial   PRIMARY KEY,
      usuario_id bigint      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
      tipo       text        NOT NULL,
      vigente    date        NOT NULL,
      origen     text        NOT NULL DEFAULT 'perfil',
      creado     timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS aceptaciones_usuario ON aceptaciones (usuario_id, tipo, vigente DESC)`;
  // Soporte (api/_lib/soporte.js): un caso por asunto, con o sin cuenta, y su conversación. Al borrar la cuenta se borran sus casos
  await sql`
    CREATE TABLE IF NOT EXISTS soporte_casos (
      id            bigserial   PRIMARY KEY,
      usuario_id    bigint      REFERENCES usuarios(id) ON DELETE CASCADE,
      nombre        text        NOT NULL,
      email         text        NOT NULL,
      tipo          text        NOT NULL,
      asunto        text        NOT NULL,
      estado        text        NOT NULL DEFAULT 'abierto',
      prioridad     text        NOT NULL DEFAULT 'normal',
      ruta          text,
      equipo        text,
      registrado    bigint      REFERENCES usuarios(id) ON DELETE SET NULL,
      nuevo_equipo  boolean     NOT NULL DEFAULT true,
      nuevo_usuario boolean     NOT NULL DEFAULT false,
      creado        timestamptz NOT NULL DEFAULT now(),
      actualizado   timestamptz NOT NULL DEFAULT now(),
      cerrado       timestamptz
    )`;
  await sql`CREATE INDEX IF NOT EXISTS soporte_casos_estado ON soporte_casos (estado, actualizado DESC)`;
  await sql`CREATE INDEX IF NOT EXISTS soporte_casos_usuario ON soporte_casos (usuario_id)`;
  // autor: usuario, equipo o nota (interna, la persona no la ve). envio_id: el correo que llevó el mensaje
  await sql`
    CREATE TABLE IF NOT EXISTS soporte_mensajes (
      id       bigserial   PRIMARY KEY,
      caso_id  bigint      NOT NULL REFERENCES soporte_casos(id) ON DELETE CASCADE,
      autor    text        NOT NULL,
      por      bigint      REFERENCES usuarios(id) ON DELETE SET NULL,
      texto    text        NOT NULL,
      envio_id bigint      REFERENCES envios(id) ON DELETE SET NULL,
      creado   timestamptz NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS soporte_mensajes_caso ON soporte_mensajes (caso_id, id)`;
  // Propuestas de Claude (api/_lib/soporte-claude.js): la vigente es la última de cada caso. hasta: último mensaje que leyó
  await sql`
    CREATE TABLE IF NOT EXISTS soporte_propuestas (
      id          bigserial   PRIMARY KEY,
      caso_id     bigint      NOT NULL REFERENCES soporte_casos(id) ON DELETE CASCADE,
      estado      text        NOT NULL DEFAULT 'pedida',
      indicacion  text,
      pidio       bigint      REFERENCES usuarios(id) ON DELETE SET NULL,
      situacion   text,
      diagnostico text,
      correccion  text,
      respuesta   text,
      hasta       bigint,
      creada      timestamptz NOT NULL DEFAULT now(),
      lista       timestamptz
    )`;
  await sql`CREATE INDEX IF NOT EXISTS soporte_propuestas_caso ON soporte_propuestas (caso_id, id DESC)`;
})().catch(e => { tablasListas = null; throw e; }));

export async function anotar(usuarioId, accion, detalle = null) {
  try { await sql`INSERT INTO bitacora (usuario_id, accion, detalle) VALUES (${usuarioId ?? null}, ${accion}, ${detalle ? JSON.stringify(detalle) : null}::jsonb)`; }
  catch (e) { console.error('bitacora', e); }
}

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
