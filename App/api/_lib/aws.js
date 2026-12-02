// Firma AWS Signature Version 4 sin SDK, para SES (correo) y S3 (archivos).
//   await pedirAWS({ metodo, url, region, servicio, cuerpo, claves: { id, secreto }, cabeceras })  → Response
import { createHash, createHmac } from 'node:crypto';

const sha = d => createHash('sha256').update(d).digest('hex');
const hmac = (k, d) => createHmac('sha256', k).update(d).digest();
const codificar = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

export async function pedirAWS({ metodo = 'GET', url, region, servicio, cuerpo = '', claves, cabeceras = {} }) {
  if (!claves?.id || !claves?.secreto) throw Object.assign(new Error('Faltan las credenciales de AWS'), { status: 503 });
  const u = new URL(url);
  const fecha = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dia = fecha.slice(0, 8);
  const datos = typeof cuerpo === 'string' ? Buffer.from(cuerpo) : cuerpo;
  const hashCuerpo = sha(datos);
  const cab = { ...Object.fromEntries(Object.entries(cabeceras).map(([k, v]) => [k.toLowerCase(), String(v).trim()])),
    host: u.host, 'x-amz-date': fecha, 'x-amz-content-sha256': hashCuerpo };
  const nombres = Object.keys(cab).sort();
  const ruta = u.pathname.split('/').map(p => codificar(decodeURIComponent(p))).join('/') || '/';
  const consulta = [...u.searchParams.entries()].map(([k, v]) => [codificar(k), codificar(v)]).sort(([a, x], [b, y]) => (a < b ? -1 : a > b ? 1 : x < y ? -1 : 1)).map(([k, v]) => `${k}=${v}`).join('&');
  const canonica = [metodo, ruta, consulta, nombres.map(n => `${n}:${cab[n]}\n`).join(''), nombres.join(';'), hashCuerpo].join('\n');
  const alcance = `${dia}/${region}/${servicio}/aws4_request`;
  const aFirmar = ['AWS4-HMAC-SHA256', fecha, alcance, sha(canonica)].join('\n');
  const kFirma = hmac(hmac(hmac(hmac('AWS4' + claves.secreto, dia), region), servicio), 'aws4_request');
  const firma = createHmac('sha256', kFirma).update(aFirmar).digest('hex');
  cab.authorization = `AWS4-HMAC-SHA256 Credential=${claves.id}/${alcance}, SignedHeaders=${nombres.join(';')}, Signature=${firma}`;
  delete cab.host;
  return fetch(u, { method: metodo, headers: cab, body: metodo === 'GET' || metodo === 'HEAD' ? undefined : datos, signal: AbortSignal.timeout(15000) });
}
