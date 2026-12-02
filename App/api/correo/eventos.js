// Avisos de Amazon SES a través de SNS: entregas, rebotes, quejas y rechazos de cada correo.
//   POST /api/correo/eventos   (suscripción HTTPS del tema SNS «guitarchallenge-correo»)
// Cada mensaje se verifica con la firma de SNS (certificado de sns.<región>.amazonaws.com) antes de usarlo.
import { createVerify } from 'node:crypto';
import { sql, preparar, cuerpo, fallo, metodoNoPermitido } from '../_lib/bd.js';

const CERT = /^https:\/\/sns\.[a-z0-9-]+\.amazonaws\.com(\.cn)?\/SimpleNotificationService-[a-f0-9]+\.pem$/;
const TEMA = /:guitarchallenge-correo$/;
const certificados = new Map();

async function firmaValida(m) {
  if (!CERT.test(String(m.SigningCertURL || '')) || !m.Signature) return false;
  const campos = m.Type === 'Notification'
    ? ['Message', 'MessageId', 'Subject', 'Timestamp', 'TopicArn', 'Type']
    : ['Message', 'MessageId', 'SubscribeURL', 'Timestamp', 'Token', 'TopicArn', 'Type'];
  const texto = campos.filter(k => m[k] !== undefined && m[k] !== null).map(k => `${k}\n${m[k]}\n`).join('');
  let pem = certificados.get(m.SigningCertURL);
  if (!pem) {
    const r = await fetch(m.SigningCertURL, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) return false;
    pem = await r.text(); certificados.set(m.SigningCertURL, pem);
  }
  return createVerify(m.SignatureVersion === '2' ? 'RSA-SHA256' : 'RSA-SHA1').update(texto, 'utf8').verify(pem, m.Signature, 'base64');
}

// Orden de los estados: un aviso nunca baja un envío a un estado anterior
const RANGO = { en_cola: 0, enviado: 1, demorado: 2, entregado: 3, rechazado: 4, fallido: 4, rebotado: 5, queja: 6 };
const ESTADO = { Send: 'enviado', Delivery: 'entregado', DeliveryDelay: 'demorado', Bounce: 'rebotado', Complaint: 'queja', Reject: 'rechazado', 'Rendering Failure': 'fallido' };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return metodoNoPermitido(res, 'POST');
  if (!sql) return res.status(503).end();
  const m = cuerpo(req);
  if (!m || typeof m !== 'object' || !TEMA.test(String(m.TopicArn || ''))) return res.status(400).json({ error: 'Aviso no válido' });
  try {
    if (!(await firmaValida(m))) return res.status(403).json({ error: 'Firma no válida' });
    if (m.Type === 'SubscriptionConfirmation') {
      const u = new URL(m.SubscribeURL);
      if (!/^sns\.[a-z0-9-]+\.amazonaws\.com$/.test(u.hostname)) return res.status(400).end();
      await fetch(u, { signal: AbortSignal.timeout(5000) });
      return res.status(200).json({ ok: true, confirmada: true });
    }
    if (m.Type !== 'Notification') return res.status(200).json({ ok: true });
    await preparar();
    const ev = JSON.parse(m.Message || '{}');
    const tipo = ev.eventType || ev.notificationType;
    const estado = ESTADO[tipo], id = ev.mail?.messageId;
    if (!estado || !id) return res.status(200).json({ ok: true });
    let detalle = null;
    if (tipo === 'Bounce') detalle = `${ev.bounce?.bounceType || ''} ${ev.bounce?.bounceSubType || ''}`.trim() + (ev.bounce?.bouncedRecipients?.[0]?.diagnosticCode ? ` · ${ev.bounce.bouncedRecipients[0].diagnosticCode}` : '');
    else if (tipo === 'Complaint') detalle = ev.complaint?.complaintFeedbackType || 'queja';
    else if (tipo === 'Reject') detalle = ev.reject?.reason || null;
    else if (tipo === 'DeliveryDelay') detalle = ev.deliveryDelay?.delayType || null;
    const rango = RANGO[estado];
    await sql`
      UPDATE envios SET estado = ${estado}, detalle = COALESCE(${detalle ? String(detalle).slice(0, 300) : null}, detalle), actualizado = now()
      WHERE mensaje_id = ${id} AND (CASE estado WHEN 'en_cola' THEN 0 WHEN 'enviado' THEN 1 WHEN 'demorado' THEN 2 WHEN 'entregado' THEN 3
        WHEN 'rechazado' THEN 4 WHEN 'fallido' THEN 4 WHEN 'rebotado' THEN 5 WHEN 'queja' THEN 6 ELSE 0 END) < ${rango}`;
    // Quien marca un correo como spam, o cuyo buzón no existe, deja de recibir correos masivos
    if (tipo === 'Complaint' || (tipo === 'Bounce' && ev.bounce?.bounceType === 'Permanent'))
      await sql`UPDATE usuarios SET correos = false WHERE id = (SELECT usuario_id FROM envios WHERE mensaje_id = ${id} LIMIT 1)`;
    return res.status(200).json({ ok: true });
  } catch (e) { return fallo(res, 'correo/eventos', e); }
}
