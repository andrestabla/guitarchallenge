// Iconografía propia de Guitar Challenge.
// Retícula de 24 px, trazo de 1,8 px con puntas redondas, en el color del texto (currentColor).
// Firma: cada icono de contenido lleva una sola «nota», un punto o una forma sólida (clase .nota),
// que toma el color de --icono-nota (por omisión, el mismo del trazo).
// Los iconos de sistema (menú, cerrar, flechas, check) no llevan nota.
export const ICONOS = {
  ruta: '<path d="M3.5 6.5v11M2 8.5h20M2 12h20M2 15.5h20M9 6.5v11M15 6.5v11M20.5 6.5v11"/><circle class="nota" cx="12" cy="12" r="2.1"/>',
  acordes: '<path d="M5 4h14" stroke-width="2.6"/><path d="M6 4v16M10 4v16M14 4v16M18 4v16M5 9h14M5 14h14M5 19h14"/><circle class="nota" cx="10" cy="11.5" r="2.1"/>',
  buscar: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3 21 21"/><circle class="nota" cx="10.5" cy="10.5" r="2"/>',
  cancionero: '<path d="M12 6.2C9.4 4.6 6.3 4.3 3 5.2v13.6c3.3-.9 6.4-.6 9 1V6.2ZM12 6.2c2.6-1.6 5.7-1.9 9-1v13.6c-3.3-.9-6.4-.6-9 1"/><path d="M14.8 9.6h3.6M14.8 13h3.6"/><circle class="nota" cx="7.5" cy="11" r="2"/>',
  afinador: '<path d="M3.5 17.5a8.5 8.5 0 0 1 17 0"/><path d="M12 6.5V8.2M5.6 10.1l1.2 1.2M18.4 10.1l-1.2 1.2"/><path d="M12 17.5l3.6-6.4"/><circle class="nota" cx="12" cy="17.5" r="2.1"/>',
  ensena: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8.5 20.5 10 16M15.5 20.5 14 16M6.5 8.5h6M6.5 11.5h4"/><circle class="nota" cx="16.5" cy="10" r="1.9"/>',
  muestra: '<path d="M7 5.5v13l10-6.5L7 5.5Z"/><circle class="nota" cx="20.5" cy="12" r="1.6"/>',
  practica: '<path d="M6 20.5 9.4 3.5h5.2L18 20.5H6Z"/><path d="M7.2 15.5h9.6M12 15.5l4.6-9"/><circle class="nota" cx="14.6" cy="10.4" r="1.9"/>',
  valida: '<path d="M12 21c-3.8-3.3-8-8.6-8-12.6C4 5.3 6.6 3.5 12 3.5s8 1.8 8 4.9c0 4-4.2 9.3-8 12.6Z"/><path d="m8.6 9.6 2.4 2.4 4.6-4.6"/>',
  pua: '<path class="nota" d="M12 21c-3.8-3.3-8-8.6-8-12.6C4 5.3 6.6 3.5 12 3.5s8 1.8 8 4.9c0 4-4.2 9.3-8 12.6Z"/>',
  microfono: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/><circle class="nota" cx="12" cy="7.5" r="1.4"/>',
  cuenta: '<circle class="nota" cx="12" cy="8" r="3.6"/><path d="M4.8 20.5c.8-4 3.6-6.2 7.2-6.2s6.4 2.2 7.2 6.2"/>',
  insignia: '<circle cx="12" cy="10" r="6.8"/><circle cx="12" cy="10" r="3.6"/><path d="m8.8 16 -1.6 5 4.8-2.2 4.8 2.2-1.6-5"/><circle class="nota" cx="12" cy="10" r="1.3"/>',
  sonido: '<path class="nota" d="M4 9.5h3.4L12 5.8v12.4l-4.6-3.7H4v-5Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/>',
  video: '<rect x="2.8" y="5.5" width="18.4" height="13" rx="3"/><path class="nota" d="M10.3 9.3v5.4l4.5-2.7-4.5-2.7Z"/>',
  melodia: '<path d="M9.5 17.5V5.2l9-2v11.6M9.5 9l9-2"/><circle class="nota" cx="7" cy="17.6" r="2.6"/><circle cx="16" cy="14.8" r="2.6"/>',
  rasgueo: '<path d="M2.5 7h19M2.5 11h19M2.5 15h19"/><path d="M12 3v17M8.4 16.6 12 20.2l3.6-3.6"/><circle class="nota" cx="12" cy="11" r="1.9"/>',
  transponer: '<path d="M8 20V4M4.8 7.2 8 4l3.2 3.2M16 4v16M12.8 16.8 16 20l3.2-3.2"/><circle class="nota" cx="16" cy="9" r="1.7"/>',
  cejilla: '<path d="M6 3v18M10 3v18M14 3v18M18 3v18"/><rect class="nota" x="3" y="9" width="18" height="4.2" rx="2.1"/>',
  tiempo: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><circle class="nota" cx="12" cy="12" r="1.5"/>',
  gratis: '<path d="M12 20s-8-4.7-8-10.2A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.4C20 15.3 12 20 12 20Z"/><circle class="nota" cx="12" cy="12.6" r="1.9"/>',
  entrar: '<path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14M3.5 12H14M10.5 8.5 14 12l-3.5 3.5"/><circle class="nota" cx="3.6" cy="12" r="1.3"/>',
  salir: '<path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10M9 12h11M16.5 8.5 20 12l-3.5 3.5"/><circle class="nota" cx="20.4" cy="12" r="1.3"/>',
  tema: '<path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z"/><circle class="nota" cx="17.5" cy="6.5" r="1.4"/>',
  laboratorio: '<path d="M9.5 3.5h5M10.5 3.5v5.6L5 18.6A1.6 1.6 0 0 0 6.4 21h11.2a1.6 1.6 0 0 0 1.4-2.4l-5.5-9.5V3.5"/><path d="M7.4 14.8h9.2"/><circle class="nota" cx="12.6" cy="17.6" r="1.4"/>',
  campana: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5l1.5-2Z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/><circle class="nota" cx="17.6" cy="5.6" r="2"/>',
  panel: '<path d="M5 4v16M12 4v16M19 4v16"/><rect class="nota" x="2.8" y="12.5" width="4.4" height="3.2" rx="1"/><rect x="9.8" y="6.5" width="4.4" height="3.2" rx="1"/><rect x="16.8" y="14.5" width="4.4" height="3.2" rx="1"/>',
  clases: '<circle cx="8.5" cy="8" r="3"/><path d="M3 19c.6-3.4 2.7-5.2 5.5-5.2S13.4 15.6 14 19"/><circle class="nota" cx="16.8" cy="9" r="2.4"/><path d="M15.6 13.9c2.6-.4 4.6 1.2 5.2 4.6"/>',
  correo: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.6 6.6 8.4 6.6 8.4-6.6"/><circle class="nota" cx="18.6" cy="16" r="1.6"/>',
  soporte: '<path d="M4 4.5h16v11.5h-8.2L7 20.5V16H4V4.5Z"/><circle class="nota" cx="12" cy="10.2" r="2"/>',
  grafica: '<path d="M3.5 3.5v17h17"/><path d="m7 15 3.6-4.4 3.2 2.6L19 7"/><circle class="nota" cx="19" cy="7" r="1.9"/>',
  paleta: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.4 0 1.9-.9 1.6-2-.4-1.4.3-2.5 1.8-2.5h2.1a3 3 0 0 0 3-3A8.6 8.6 0 0 0 12 3.5Z"/><circle cx="7.8" cy="11" r="1.2"/><circle cx="10.6" cy="7.4" r="1.2"/><circle class="nota" cx="15.2" cy="8" r="1.6"/>',
  enchufe: '<path d="M8 3.5V8M16 3.5V8M6 8h12v3.5a6 6 0 0 1-12 0V8Z"/><path d="M12 17.5V21"/><circle class="nota" cx="12" cy="12" r="1.6"/>',
  documento: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8L14 3.5Z"/><path d="M14 3.5V8h4.5M8.5 12.5h7M8.5 16h5"/><circle class="nota" cx="9" cy="8.5" r="1.4"/>',
  escudo: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/><circle class="nota" cx="12" cy="6.6" r="1.3"/>',
  usuarios: '<circle class="nota" cx="12" cy="7.5" r="3.2"/><path d="M5.5 20c.7-3.8 3.2-6 6.5-6s5.8 2.2 6.5 6"/><path d="M4.8 10.5a2.4 2.4 0 1 1 1.4-4.4M19.2 10.5a2.4 2.4 0 1 0-1.4-4.4"/>',
  etiqueta: '<path d="M3.5 12.2V4.8a1.3 1.3 0 0 1 1.3-1.3h7.4l8.3 8.3a1.3 1.3 0 0 1 0 1.8l-7.4 7.4a1.3 1.3 0 0 1-1.8 0l-7.8-7.8Z"/><circle class="nota" cx="8.4" cy="8.4" r="1.8"/>',
  lista: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle class="nota" cx="4.8" cy="6.5" r="1.5"/><circle cx="4.8" cy="12" r="1.5"/><circle cx="4.8" cy="17.5" r="1.5"/>',
  // De sistema, sin nota
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  derecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  izquierda: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  candado: '<rect x="5" y="10.5" width="14" height="9.5" rx="1.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><circle class="nota" cx="12" cy="15.2" r="1.6"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  copiar: '<rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>'
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Devuelve el SVG como texto. titulo: texto para lectores de pantalla (si falta, el icono es decorativo).
export function icono(nombre, { titulo, clase = '' } = {}) {
  const cuerpo = ICONOS[nombre];
  if (!cuerpo) return '';
  const acc = titulo ? `role="img" aria-label="${esc(titulo)}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="ico ico-${nombre}${clase ? ' ' + clase : ''}" viewBox="0 0 24 24" ${acc}>${cuerpo}</svg>`;
}

// Como nodo del DOM
export function iconoEl(nombre, o) {
  const t = document.createElement('template');
  t.innerHTML = icono(nombre, o);
  return t.content.firstChild;
}
