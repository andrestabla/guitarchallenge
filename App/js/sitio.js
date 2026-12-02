// Lo que el panel de administración controla del sitio público: colores, logo, nombre, pie, aviso global y videos.
// También la analítica propia (sin cookies) y las notificaciones de la campana.
//   identidad() · alIdentidad(fn) · cargarIdentidad() · videoDe(id) · registrarVisita(hash)
//   notis.estado() · notis.cargar() · notis.leer(ids|'todas') · notis.alCambiar(fn)
import { pedir } from './api.js';
import * as cuenta from './cuenta.js';

const CLAVE = 'gc-identidad';
let id = null;
const oyentesId = new Set();
try { id = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch {}
export const identidad = () => id;
export const alIdentidad = fn => { oyentesId.add(fn); return () => oyentesId.delete(fn); };

// Mezcla un color con blanco (t>0) o negro (t<0)
function mezclar(hex, t) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255];
  const m = c.map(v => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)));
  return '#' + m.map(v => v.toString(16).padStart(2, '0')).join('');
}
const HEX = /^#[0-9a-f]{6}$/i;
export function aplicarColores(col, raiz = document) {
  let st = raiz.getElementById?.('gc-identidad') || document.getElementById('gc-identidad');
  if (!st) { st = document.createElement('style'); st.id = 'gc-identidad'; document.head.append(st); }
  if (!col || !['acento', 'campo', 'apoyo', 'tinta'].every(k => HEX.test(col[k] || ''))) { st.textContent = ''; return; }
  // Solo el tema claro: el oscuro tiene su propia paleta, más específica
  st.textContent = `:root{--fiesta:${col.acento};--fiesta-2:${mezclar(col.acento, -0.16)};--surf:${col.campo};--surf-2:${mezclar(col.campo, 0.45)};--surf-hondo:${mezclar(col.campo, -0.55)};--lago:${col.apoyo};--lago-2:${mezclar(col.apoyo, -0.2)};--ebano:${col.tinta};--tinta:${col.tinta}}`;
  document.querySelector('meta[name="theme-color"][media*="light"]')?.setAttribute('content', col.campo);
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function aplicar(d) {
  if (!d) return;
  aplicarColores(d.colores);
  // Logo y nombre
  const marca = document.querySelector('.barra .marca');
  if (marca) {
    const img = marca.querySelector('img.m');
    if (img) { img.dataset.original ??= img.getAttribute('src'); img.src = d.logo || img.dataset.original; }
    const propio = d.nombre && d.nombre !== 'Guitar Challenge';
    marca.querySelector('svg.p')?.toggleAttribute('hidden', propio);
    let txt = marca.querySelector('.marca-txt');
    if (propio) { if (!txt) { txt = document.createElement('span'); txt.className = 'marca-txt'; marca.append(txt); } txt.textContent = d.nombre; }
    else txt?.remove();
    marca.setAttribute('aria-label', `${d.nombre || 'Guitar Challenge'}, inicio`);
  }
  // Pie
  const pie = document.querySelector('.pie-marca div');
  if (pie) {
    const p = pie.querySelector('p');
    if (p && d.pie) p.textContent = d.pie;
    pie.querySelector('.pie-extra')?.remove();
    const redes = Object.entries(d.redes || {}).filter(([, u]) => /^https:\/\//.test(u || ''));
    if (d.contacto || redes.length) {
      const x = document.createElement('p'); x.className = 'nota pie-extra';
      x.innerHTML = [d.contacto ? `Escríbenos a <a href="mailto:${esc(d.contacto)}">${esc(d.contacto)}</a>` : '',
        redes.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(k[0].toUpperCase() + k.slice(1))}</a>`).join(' · ')].filter(Boolean).join(' · ');
      pie.append(x);
    }
  }
  // Aviso global (se puede cerrar; vuelve si cambia el texto)
  document.querySelector('.aviso-global')?.remove();
  const a = d.aviso;
  if (a?.activo && a.texto) {
    let cerrado = null; try { cerrado = localStorage.getItem('gc-aviso-cerrado'); } catch {}
    if (cerrado !== a.texto) {
      const div = document.createElement('div'); div.className = 'aviso-global'; div.setAttribute('role', 'region'); div.setAttribute('aria-label', 'Aviso');
      div.innerHTML = `<div class="ancho"><p>${esc(a.texto)}${a.enlace ? ` <a href="${esc(a.enlace)}">Ver más</a>` : ''}</p><button type="button" class="btn-tema" aria-label="Cerrar el aviso"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`;
      div.querySelector('button').onclick = () => { try { localStorage.setItem('gc-aviso-cerrado', a.texto); } catch {} div.remove(); };
      document.querySelector('.barra')?.after(div);
    }
  }
}

let pedido = null;
export function cargarIdentidad(forzar = false) {
  if (id && !forzar && !pedido) aplicar(id);
  if (pedido && !forzar) return pedido;
  return (pedido = pedir('/api/sitio?r=identidad').then(d => {
    id = d; try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch {}
    aplicar(d); for (const f of [...oyentesId]) { try { f(d); } catch (e) { console.error(e); } }
    return d;
  }).catch(() => id));
}
export const videoDe = lec => id?.videos?.[lec] || null;

// ---------- Analítica: una visita por cambio de ruta, sin cookies ni identificadores guardados ----------
let ultima = null;
export function registrarVisita(hash) {
  try {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
    if (['localhost', '127.0.0.1'].includes(location.hostname)) return;
    const ruta = (hash || '#/').split('?')[0];
    if (ruta === ultima) return;
    const ref = ultima === null ? document.referrer : '';
    ultima = ruta;
    const cuerpo = JSON.stringify({ ruta, ref });
    if (!navigator.sendBeacon?.('/api/sitio?r=v', new Blob([cuerpo], { type: 'application/json' })))
      fetch('/api/sitio?r=v', { method: 'POST', body: cuerpo, headers: { 'content-type': 'application/json' }, keepalive: true }).catch(() => {});
  } catch {}
}

// ---------- Notificaciones ----------
let nEst = { lista: [], sinLeer: 0, cargada: false }, temporizador = 0;
const nOyentes = new Set();
const ponerN = c => { nEst = { ...nEst, ...c }; for (const f of [...nOyentes]) { try { f(nEst); } catch (e) { console.error(e); } } };
export const notis = {
  estado: () => nEst,
  alCambiar: fn => { nOyentes.add(fn); return () => nOyentes.delete(fn); },
  async cargar() {
    if (!cuenta.estado().usuario) { ponerN({ lista: [], sinLeer: 0, cargada: false }); return; }
    try { const d = await pedir('/api/sitio?r=notificaciones'); ponerN({ ...d, cargada: true }); } catch {}
  },
  async leer(leer) {
    try { const d = await pedir('/api/sitio?r=notificaciones', { leer }); ponerN({ ...d, cargada: true }); } catch {}
  },
};
cuenta.alCambiar(e => {
  clearInterval(temporizador);
  if (e.usuario) { notis.cargar(); temporizador = setInterval(() => { if (!document.hidden) notis.cargar(); }, 120000); }
  else ponerN({ lista: [], sinLeer: 0, cargada: false });
});
