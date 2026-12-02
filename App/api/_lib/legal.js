// Versiones vigentes de la política de privacidad y de las condiciones, y su aceptación por cada cuenta.
// La versión de un documento es su fecha de vigencia: la de la página del sitio (BASE) o la de la última
// publicada desde el panel que ya esté en vigor. Quien no aceptó la versión vigente de las dos la acepta antes de seguir.
import { sql } from './bd.js';

export const TIPOS = ['privacidad', 'condiciones'];
export const BASE = { privacidad: '2026-12-02', condiciones: '2026-12-02' };     // fecha de privacidad.html y condiciones.html

let guardadas = null, cuando = 0;
export async function vigencias() {
  if (guardadas && Date.now() - cuando < 60_000) return guardadas;
  const filas = await sql`SELECT tipo, to_char(max(vigente), 'YYYY-MM-DD') AS v FROM documentos WHERE vigente <= current_date GROUP BY tipo`;
  const v = { ...BASE };
  for (const f of filas) if (TIPOS.includes(f.tipo) && f.v > v[f.tipo]) v[f.tipo] = f.v;
  guardadas = v; cuando = Date.now();
  return v;
}
export const olvidarVigencias = () => { guardadas = null; };

// Fechas de la última versión aceptada de cada documento, y si están al día
export async function aceptacionDe(usuarioId) {
  const v = await vigencias();
  const filas = await sql`SELECT DISTINCT ON (tipo) tipo, to_char(vigente, 'YYYY-MM-DD') AS vigente, creado, origen
    FROM aceptaciones WHERE usuario_id = ${usuarioId} ORDER BY tipo, vigente DESC, creado DESC`;
  const por = Object.fromEntries(filas.map(f => [f.tipo, { version: f.vigente, fecha: f.creado, origen: f.origen }]));
  return { vigentes: v, privacidad: por.privacidad || null, condiciones: por.condiciones || null,
    alDia: TIPOS.every(t => por[t] && por[t].version >= v[t]) };
}

// Registra la aceptación de las versiones vigentes de los dos documentos
export async function aceptar(usuarioId, origen = 'perfil') {
  const v = await vigencias();
  await sql`INSERT INTO aceptaciones (usuario_id, tipo, vigente, origen)
    VALUES (${usuarioId}, 'privacidad', ${v.privacidad}::date, ${origen}), (${usuarioId}, 'condiciones', ${v.condiciones}::date, ${origen})`;
  return v;
}
