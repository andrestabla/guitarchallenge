// Avisos de las pasarelas (webhooks): POST /api/aportes/aviso?pasarela=lemonsqueezy|paypal|mercadopago|wompi
// Lemon Squeezy firma el cuerpo; con las demás se consulta a la pasarela antes de dar acceso.
import { sql, preparar, sinBD, fallo } from '../_lib/bd.js';
import { aviso, prepararAportes } from '../_lib/aportes.js';

export const config = { api: { bodyParser: false } };     // la firma se calcula sobre el cuerpo tal cual llegó

async function cuerpoCrudo(req) {
  if (Buffer.isBuffer(req.rawBody)) return req.rawBody;
  if (req.readable && !req.readableEnded) {
    const trozos = []; let n = 0;
    for await (const t of req) { n += t.length; if (n > 1_000_000) throw new Error('Cuerpo demasiado grande'); trozos.push(t); }
    return Buffer.concat(trozos);
  }
  if (Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return Buffer.from(req.body);
  return Buffer.from(req.body ? JSON.stringify(req.body) : '');
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  // Mercado Pago a veces avisa por GET con ?topic=…&id=…
  if (req.method !== 'POST' && req.method !== 'GET') { res.setHeader('Allow', 'POST, GET'); return res.status(405).json({ error: 'Método no permitido' }); }
  if (!sql) return sinBD(res);
  const pasarela = String(req.query?.pasarela || '');
  if (!['lemonsqueezy', 'paypal', 'mercadopago', 'wompi'].includes(pasarela)) return res.status(404).json({ error: 'Pasarela desconocida' });
  try {
    await preparar(); await prepararAportes();
    const ok = await aviso(pasarela, req, req.method === 'POST' ? await cuerpoCrudo(req) : Buffer.from(''));
    return ok ? res.status(200).json({ ok: true }) : res.status(400).json({ error: 'Aviso no válido' });
  } catch (e) { return fallo(res, `aviso ${pasarela}`, e); }
}
