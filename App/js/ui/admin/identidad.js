// Identidad del sitio: nombre, colores (con vista previa en vivo sobre el propio panel), logo, contacto, pie, redes y aviso global.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, campo, entrada, area, interruptor, estado, decir, accion, cargando, fallo, ico } from './comun.js';
import { aplicarColores, identidad, cargarIdentidad } from '../../sitio.js';

const COLORES = [
  ['acento', 'Acento', 'Botones principales, enlaces fuertes y la barra roja de los correos.'],
  ['campo', 'Campo', 'El fondo de color de la portada y de las cabeceras.'],
  ['apoyo', 'Apoyo', 'Segundo color: enlaces, gráficas y detalles.'],
  ['tinta', 'Tinta', 'Texto principal y barra de navegación oscura.'],
];
const DEF = { acento: '#d3392a', campo: '#9ed9c3', apoyo: '#1f4fa3', tinta: '#1c1613' };
const REDES = [['youtube', 'YouTube'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['facebook', 'Facebook']];

// Contraste WCAG entre dos colores
const lum = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); };
const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const HEX = /^#[0-9a-f]{6}$/i;

const leerArchivo = f => new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = () => mal(new Error('No se pudo leer el archivo')); r.readAsDataURL(f); });

export default async function seccion() {
  const el = h('div.adm-seccion'), caja = h('div');
  el.append(cabecera('Identidad del sitio', 'Nombre, colores, logo y datos de contacto. Se aplican al sitio, al panel y a todos los correos.'), caja);
  cargando(caja);
  let d;
  try { d = (await pedir(API('ajustes'))).identidad; } catch (e) { fallo(caja, e); return { el }; }
  let guardado = structuredClone(d), logo = d.logo;

  // ----- Colores -----
  const controles = {};
  const avisos = h('ul.adm-avisos-color');
  const muestra = h('div.adm-muestra', { 'aria-label': 'Vista previa de los colores' });
  const colores = () => Object.fromEntries(COLORES.map(([k]) => [k, controles[k].hex.value]));
  const pintar = () => {
    const c = colores();
    if (!COLORES.every(([k]) => HEX.test(c[k]))) return;
    aplicarColores(c);
    poner(muestra, 
      h('div.adm-muestra-barra', { style: `background:${c.tinta}` }, logo ? h('img', { src: logo, alt: '' }) : h('span.adm-muestra-pua', { style: `background:${c.acento}` }), h('b', { style: 'color:#fff' }, nombre.value || 'Guitar Challenge')),
      h('div.adm-muestra-campo', { style: `background:${c.campo};color:${c.tinta}` },
        h('p.adm-muestra-sobre', lema.value || 'De principiante a creativo'),
        h('p.adm-muestra-titulo', 'Lección 1.08 · Rasgueo en cuatro'),
        h('p', h('span.adm-muestra-btn', { style: `background:${c.acento}` }, 'Empezar'), ' ', h('span', { style: `color:${c.apoyo};font-weight:700;text-decoration:underline` }, 'Ver la ruta'))));
    const reglas = [
      [contraste('#ffffff', c.acento), 4.5, 'Texto blanco sobre el acento (botones)'],
      [contraste(c.tinta, c.campo), 4.5, 'Tinta sobre el campo (portada)'],
      [contraste(c.apoyo, '#ffffff'), 4.5, 'Apoyo sobre blanco (enlaces)'],
      [contraste('#ffffff', c.tinta), 7, 'Texto blanco sobre la tinta (barra)'],
    ];
    poner(avisos, ...reglas.map(([r, min, t]) => h('li' + (r >= min ? '.bien' : '.mal'), h('b', `${r.toFixed(1)}:1`), ` ${t}`, r >= min ? '' : ` · conviene al menos ${min}:1`)));
  };
  const filasColor = COLORES.map(([k, t, ayuda]) => {
    const v = d.colores[k] || DEF[k];
    const sel = h('input.adm-color', { type: 'color', value: v, 'aria-label': `${t}: elegir color` });
    const hex = entrada({ value: v, maxlength: 7, spellcheck: 'false', class: 'campo adm-hex' });
    sel.addEventListener('input', () => { hex.value = sel.value; pintar(); });
    hex.addEventListener('input', () => { if (HEX.test(hex.value)) { sel.value = hex.value; pintar(); } });
    controles[k] = { sel, hex };
    return h('div.adm-fila-color', sel, campo(t, hex, ayuda));
  });

  // ----- Nombre y logo -----
  const nombre = entrada({ value: d.nombre, maxlength: 60 }), lema = entrada({ value: d.lema, maxlength: 90 });
  [nombre, lema].forEach(x => x.addEventListener('input', pintar));
  const vistaLogo = h('div.adm-logo');
  const salidaLogo = estado();
  const archivo = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', hidden: true });
  const pintarLogo = () => poner(vistaLogo, logo ? h('img', { src: logo, alt: 'Logo actual' }) : h('p.nota', 'Se usa la púa de Guitar Challenge.'));
  archivo.addEventListener('change', async () => {
    const f = archivo.files[0]; archivo.value = '';
    if (!f) return;
    try {
      decir(salidaLogo, 'Subiendo…');
      const r = await pedir(API('subir'), { tipo: f.type, datos: await leerArchivo(f) });
      logo = r.url; pintarLogo(); pintar();
      decir(salidaLogo, r.almacen === 's3' ? 'Logo subido a S3. Guarda para aplicarlo.' : 'Logo listo (guardado en la base de datos). Guarda para aplicarlo.', 'bien');
    } catch (e) { decir(salidaLogo, e.message, 'mal'); }
  });
  pintarLogo();

  // ----- Contacto, pie, redes, aviso -----
  const contacto = entrada({ type: 'email', value: d.contacto, placeholder: 'hola@guitarchallenge.org' });
  const pie = area({ rows: 2, maxlength: 300 }); pie.value = d.pie;
  const redes = Object.fromEntries(REDES.map(([k]) => [k, entrada({ type: 'url', value: d.redes?.[k] || '', placeholder: 'https://…' })]));
  const avisoActivo = interruptor('Mostrar el aviso debajo de la barra', d.aviso?.activo);
  const avisoTexto = entrada({ value: d.aviso?.texto || '', maxlength: 220, placeholder: 'Ej.: Nuevas lecciones del nivel 3 esta semana' });
  const avisoEnlace = entrada({ value: d.aviso?.enlace || '', placeholder: '#/ruta o https://…' });

  const salida = estado();
  const valor = () => ({ nombre: nombre.value, lema: lema.value, colores: colores(), logo, contacto: contacto.value.trim(), pie: pie.value,
    redes: Object.fromEntries(REDES.map(([k]) => [k, redes[k].value.trim()])), aviso: { activo: avisoActivo.control.checked, texto: avisoTexto.value, enlace: avisoEnlace.value.trim() } });
  const guardar = async () => {
    const r = await pedir(API('ajustes'), { clave: 'identidad', valor: valor() });
    guardado = r.valor;
    await cargarIdentidad(true);
  };
  const restablecer = () => {
    for (const [k] of COLORES) { controles[k].sel.value = DEF[k]; controles[k].hex.value = DEF[k]; }
    pintar(); decir(salida, 'Colores originales puestos. Guarda para aplicarlos.');
  };

  poner(caja, 
    h('div.adm-identidad',
      h('div.adm-identidad-izq',
        tarjeta('Nombre', h('div.adm-linea', campo('Nombre del sitio', nombre), campo('Lema', lema))),
        tarjeta('Colores', ...filasColor, h('div.fila', h('button.btn.mini', { type: 'button', onclick: restablecer }, 'Volver a los colores originales')),
          h('p.nota', 'El tema oscuro conserva su propia paleta para que siempre se lea bien.')),
        tarjeta('Logo', vistaLogo, h('div.fila', h('button.btn', { type: 'button', onclick: () => archivo.click() }, ico('mas'), 'Subir logo'),
          logo || d.logo ? h('button.btn.mini', { type: 'button', onclick: () => { logo = null; pintarLogo(); pintar(); } }, 'Quitar el logo') : null), archivo, salidaLogo,
          h('p.nota', 'PNG o SVG con fondo transparente, cuadrado, de al menos 160 px. Con S3 configurado puede pesar hasta 2 MB; sin S3, hasta 300 KB.')),
        tarjeta('Contacto y pie', campo('Correo de contacto', contacto, 'Aparece en el pie del sitio y en los correos.'), campo('Texto del pie', pie),
          h('div.adm-rejilla-2', REDES.map(([k, t]) => campo(t, redes[k])))),
        tarjeta('Aviso global', avisoActivo.el, campo('Texto', avisoTexto), campo('Enlace (opcional)', avisoEnlace),
          h('p.nota', 'Quien lo cierra no lo vuelve a ver hasta que cambies el texto.'))),
      h('div.adm-identidad-der',
        h('div.adm-pegajoso', h('p.sobre', 'Vista previa'), muestra, h('p.sobre', 'Contraste'), avisos,
          h('p.nota', 'Mientras editas, el panel entero toma los colores nuevos. Si sales sin guardar, vuelven los de antes.'),
          h('div.fila', accion('Guardar identidad', guardar, { clase: 'primario', salida, listo: 'Identidad guardada. Ya se ve en todo el sitio.' })), salida))));
  pintar();
  // Al salir sin guardar, se devuelven los colores guardados
  return { el, desmontar: () => aplicarColores((identidad() || guardado).colores) };
}
