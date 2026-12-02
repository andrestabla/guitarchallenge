// Llamadas a la API propia. pedir(url) hace GET; pedir(url, datos) hace POST con JSON. Lanza Error con el mensaje del servidor.
export async function pedir(url, datos) {
  const op = { credentials: 'same-origin', headers: { accept: 'application/json' } };
  if (datos !== undefined) { op.method = 'POST'; op.headers['content-type'] = 'application/json'; op.body = JSON.stringify(datos); }
  let r;
  try { r = await fetch(url, op); } catch { throw new Error('Sin conexión con el servidor'); }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(d.error || `El servidor respondió ${r.status}`), { status: r.status });
  return d;
}
