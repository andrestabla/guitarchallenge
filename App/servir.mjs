#!/usr/bin/env node
// Servidor local de desarrollo: archivos estáticos sin caché y las funciones de api/ con una capa
// compatible con los ayudantes de Vercel (req.query, req.body, req.cookies, res.status().json()).
//
//   node servir.mjs 5173                          # http://localhost:5173
//   node servir.mjs 5173 --env ../ruta/.env.local  # carga variables (DATABASE_URL, GOOGLE_CLIENT_ID)
//
// El archivo de variables nunca se sube al repositorio. El micrófono solo funciona en localhost o con HTTPS.
import http from 'node:http';
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const API = path.join(RAIZ, 'api');

// Argumentos: puerto y --env <ruta>
const args = process.argv.slice(2);
let puerto = 5173, archivoEnv = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--env') archivoEnv = args[++i];
  else if (args[i].startsWith('--env=')) archivoEnv = args[i].slice(6);
  else if (/^\d+$/.test(args[i])) puerto = Number(args[i]);
}
if (archivoEnv) cargarEnv(path.resolve(process.cwd(), archivoEnv));

// Formato dotenv sencillo: CLAVE=valor, con comillas opcionales y comentarios con #
function cargarEnv(ruta) {
  let n = 0;
  for (const linea of readFileSync(ruta, 'utf8').split(/\r?\n/)) {
    const m = linea.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)?\s*$/);
    if (!m) continue;
    let v = (m[2] ?? '').trim();
    if (/^"(.*)"$/s.test(v)) v = v.slice(1, -1).replace(/\\n/g, '\n').replace(/\\"/g, '"');
    else if (/^'(.*)'$/s.test(v)) v = v.slice(1, -1);
    else v = v.replace(/\s+#.*$/, '');
    if (!(m[1] in process.env)) { process.env[m[1]] = v; n++; }
  }
  console.log(`Variables cargadas desde ${path.basename(ruta)}: ${n}`);
}

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
  '.ogg': 'audio/ogg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json',
};

const esArchivo = r => { try { return statSync(r).isFile(); } catch { return false; } };
const dentro = (base, r) => r === base || r.startsWith(base + path.sep);
// Ningún segmento oculto ni de la forma _algo (en api/), ni node_modules
const segmentosValidos = (rel, api) => rel.split('/').every(s => s && !s.startsWith('.') && !(api && s.startsWith('_')) && s !== 'node_modules');

// /api/config → api/config.js (o api/config/index.js); /api/auth/yo → api/auth/[accion].js con accion = 'yo'
function rutaApi(ruta) {
  const rel = ruta.replace(/^\/api\/?/, '').replace(/\/+$/, '').replace(/\.js$/, '');
  if (!rel || !segmentosValidos(rel, true)) return null;
  for (const c of [path.join(API, rel + '.js'), path.join(API, rel, 'index.js')]) if (dentro(API, c) && esArchivo(c)) return { archivo: c, params: {} };
  // Ruta dinámica al estilo de Vercel: api/auth/[accion].js atiende /api/auth/<lo que sea>
  const partes = rel.split('/'), ultimo = partes.pop(), dir = path.join(API, ...partes);
  if (!dentro(API, dir)) return null;
  let nombres = [];
  try { nombres = readdirSync(dir); } catch { return null; }
  const din = nombres.find(n => /^\[\w+\]\.js$/.test(n));
  return din ? { archivo: path.join(dir, din), params: { [din.slice(1, -4)]: ultimo } } : null;
}

function leerCuerpo(req, max = 1_000_000) {
  return new Promise((ok, mal) => {
    const trozos = []; let n = 0;
    req.on('data', t => { n += t.length; if (n > max) { mal(Object.assign(new Error('Cuerpo demasiado grande'), { status: 413 })); req.destroy(); } else trozos.push(t); });
    req.on('end', () => ok(Buffer.concat(trozos)));
    req.on('error', mal);
  });
}

function cookies(cab) {
  const out = {};
  for (const p of String(cab || '').split(';')) { const i = p.indexOf('='); if (i > 0) { const k = p.slice(0, i).trim(); if (!(k in out)) out[k] = p.slice(i + 1).trim(); } }
  return out;
}

// Capa al estilo de @vercel/node
function adaptar(res) {
  res.status = code => { res.statusCode = code; return res; };
  res.json = obj => { if (!res.getHeader('content-type')) res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); return res; };
  res.send = cuerpo => {
    if (cuerpo === undefined || cuerpo === null) { res.end(); return res; }
    if (typeof cuerpo === 'object' && !Buffer.isBuffer(cuerpo)) return res.json(cuerpo);
    if (!res.getHeader('content-type')) res.setHeader('Content-Type', Buffer.isBuffer(cuerpo) ? 'application/octet-stream' : 'text/html; charset=utf-8');
    res.end(cuerpo); return res;
  };
  res.redirect = (a, b) => { const [code, url] = typeof a === 'number' ? [a, b] : [307, a]; res.statusCode = code; res.setHeader('Location', url); res.end(); return res; };
  return res;
}

async function atenderApi(req, res, url, { archivo, params }) {
  adaptar(res);
  req.query = { ...Object.fromEntries(url.searchParams), ...params };
  req.cookies = cookies(req.headers.cookie);
  const crudo = await leerCuerpo(req);
  req.rawBody = crudo;                       // las firmas de los avisos de pago se calculan sobre el cuerpo tal cual llegó
  const tipo = String(req.headers['content-type'] || '');
  if (!crudo.length) req.body = undefined;
  else if (tipo.includes('application/json')) {
    try { req.body = JSON.parse(crudo.toString('utf8')); }
    catch { return res.status(400).json({ error: 'JSON no válido' }); }
  } else if (tipo.includes('application/x-www-form-urlencoded')) req.body = Object.fromEntries(new URLSearchParams(crudo.toString('utf8')));
  else if (tipo.startsWith('text/')) req.body = crudo.toString('utf8');
  else req.body = crudo;
  // Se vuelve a importar si el archivo cambió, para no reiniciar el servidor al editar la función
  // (los módulos de api/_lib/ quedan en caché hasta reiniciar)
  const mod = await import(pathToFileURL(archivo).href + '?v=' + statSync(archivo).mtimeMs);
  const manejador = mod.default;
  if (typeof manejador !== 'function') return res.status(500).json({ error: 'La función no exporta un manejador' });
  await manejador(req, res);
}

async function atenderEstatico(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end(); }
  rel = rel.replace(/^\/+/, '');
  if (rel && !segmentosValidos(rel.replace(/\/+$/, ''), false)) { res.writeHead(404); return res.end('No encontrado'); }
  const base = path.join(RAIZ, rel);
  // cleanUrls: /pagina → pagina.html, /carpeta/ → carpeta/index.html
  const candidatos = rel === '' || rel.endsWith('/') ? [path.join(base, 'index.html')] : [base, base + '.html', path.join(base, 'index.html')];
  const archivo = candidatos.find(c => dentro(RAIZ, c) && esArchivo(c));
  if (!archivo || dentro(API, archivo) || /\.(env|py|mjs)$|^\.env/.test(path.basename(archivo)) && path.dirname(archivo) === RAIZ) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end('No encontrado');
  }
  const datos = await readFile(archivo);
  res.writeHead(200, {
    'Content-Type': TIPOS[path.extname(archivo).toLowerCase()] || 'application/octet-stream',
    'Content-Length': datos.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(req.method === 'HEAD' ? undefined : datos);
}

const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      const archivo = rutaApi(url.pathname);
      if (!archivo) { res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end('{"error":"No encontrado"}'); }
      return await atenderApi(req, res, url, archivo);
    }
    return await atenderEstatico(req, res, url);
  } catch (e) {
    console.error(req.method, url.pathname, e);
    if (!res.headersSent) { res.writeHead(e.status || 500, { 'Content-Type': 'application/json; charset=utf-8' }); res.end('{"error":"Error del servidor"}'); }
    else res.end();
  }
});

servidor.listen(puerto, '127.0.0.1', () => console.log(`Guitar Challenge en http://localhost:${puerto}`));
