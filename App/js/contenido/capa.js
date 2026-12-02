// Trae del servidor la capa del panel sobre las lecciones (ediciones, nuevas, ocultas, orden) y la aplica.
// La última capa se guarda en el navegador para que la ruta salga bien desde el primer instante.
//   aplicarGuardada()  → aplica la copia local (sin red)
//   await cargar()     → trae la capa; devuelve true si cambió algo
import { aplicarCapa, versionContenido } from './indice.js';

const CLAVE = 'gc-contenido';
export function aplicarGuardada() {
  try { const c = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (c?.filas) aplicarCapa(c); } catch {}
}
export async function cargar({ fresca = false } = {}) {
  try {
    const r = await fetch(`/api/sitio?r=contenido${fresca ? `&t=${Date.now()}` : ''}`, { signal: AbortSignal.timeout(6000) });
    if (!r.ok) return false;
    const c = await r.json();
    if (!Array.isArray(c?.filas) || (c.v === versionContenido() && !fresca)) return false;
    aplicarCapa(c);
    try { localStorage.setItem(CLAVE, JSON.stringify(c)); } catch {}
    return true;
  } catch { return false; }
}
