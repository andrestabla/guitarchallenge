// Resumen: analítica propia (visitas sin cookies), cuentas, avance por lección y aportes.
import { h, vaciar, poner, pedir, API, cabecera, tarjeta, numero, dinero, cargando, fallo } from './comun.js';
import { LECCIONES, NIVELES, leccion } from '../../contenido/indice.js';

const RANGOS = [[7, '7 días'], [30, '30 días'], [90, '90 días'], [365, 'Un año']];
const fechaEje = d => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z'));

function cambio(act, ant) {
  if (!ant && !act) return h('span.adm-cambio', 'sin datos antes');
  if (!ant) return h('span.adm-cambio.sube', 'nuevo');
  const p = Math.round(((act - ant) / ant) * 100);
  return h('span.adm-cambio' + (p > 0 ? '.sube' : p < 0 ? '.baja' : ''), `${p > 0 ? '▲' : p < 0 ? '▼' : '■'} ${Math.abs(p)} % vs. periodo anterior`);
}
const cifra = (t, v, ant, nota) => h('div.adm-cifra', h('span.adm-cifra-t', t), h('b', v), ant, nota ? h('span.adm-cifra-nota', nota) : null);

// Gráfica de una serie diaria (línea o barras) dibujada al tamaño real, con guía y globo al pasar el puntero
function serieDiaria(serie, clave, { tipo = 'linea', color = 'var(--acento)', nombre }) {
  const caja = h('div.adm-graf'), globo = h('div.adm-globo', { hidden: true });
  const svgNS = 'http://www.w3.org/2000/svg';
  const fig = h('div.adm-fig', caja, globo);
  const dibujar = () => {
    const W = caja.clientWidth, H = caja.clientHeight;
    if (!W || !H) return;
    const m = { i: 40, d: 12, a: 14, b: 26 }, iw = W - m.i - m.d, ih = H - m.a - m.b;
    const max = Math.max(4, ...serie.map(d => d[clave]));
    const paso = Math.pow(10, Math.floor(Math.log10(max))), techo = Math.ceil(max / paso) * paso;
    const y = v => m.a + ih - (v / techo) * ih, n = serie.length;
    const x = i => m.i + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
    const bw = Math.max(2, Math.min(28, iw / n - 3));
    const xb = i => m.i + (i + 0.5) * (iw / n);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${nombre} por día">`;
    for (let k = 0; k <= 4; k++) { const v = (techo / 4) * k, yy = y(v); s += `<line x1="${m.i}" x2="${W - m.d}" y1="${yy}" y2="${yy}" class="g-rejilla"/><text x="${m.i - 8}" y="${yy + 4}" class="g-eje" text-anchor="end">${numero(Math.round(v))}</text>`; }
    const salto = Math.ceil(n / Math.max(2, Math.floor(iw / 70)));
    serie.forEach((d, i) => { if (i % salto === 0 || i === n - 1) s += `<text x="${tipo === 'linea' ? x(i) : xb(i)}" y="${H - 6}" class="g-eje" text-anchor="middle">${fechaEje(d.dia)}</text>`; });
    if (tipo === 'linea') {
      const pts = serie.map((d, i) => `${x(i).toFixed(1)},${y(d[clave]).toFixed(1)}`);
      s += `<path d="M${m.i},${m.a + ih} L${pts.join(' L')} L${x(n - 1)},${m.a + ih} Z" fill="${color}" opacity=".12"/>`;
      s += `<path d="M${pts.join(' L')}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
      const u = serie.at(-1);
      s += `<circle cx="${x(n - 1)}" cy="${y(u[clave])}" r="4.5" fill="${color}" stroke="var(--superficie)" stroke-width="2"/>`;
    } else {
      serie.forEach((d, i) => { if (d[clave] > 0) { const yy = y(d[clave]), hh = m.a + ih - yy; s += `<path d="M${xb(i) - bw / 2},${m.a + ih} V${yy + Math.min(3, hh)} q0,-${Math.min(3, hh)} ${Math.min(3, bw / 2)},-${Math.min(3, hh)} H${xb(i) + bw / 2 - Math.min(3, bw / 2)} q${Math.min(3, bw / 2)},0 ${Math.min(3, bw / 2)},${Math.min(3, hh)} V${m.a + ih} Z" fill="${color}"/>`; } });
    }
    s += `<line class="g-guia" x1="0" x2="0" y1="${m.a}" y2="${m.a + ih}" visibility="hidden"/></svg>`;
    caja.innerHTML = s;
    const guia = caja.querySelector('.g-guia');
    caja.onpointermove = ev => {
      const r = caja.getBoundingClientRect(), px = ev.clientX - r.left;
      const i = Math.max(0, Math.min(n - 1, tipo === 'linea' ? Math.round(((px - m.i) / iw) * (n - 1)) : Math.floor((px - m.i) / (iw / n))));
      const d = serie[i], gx = tipo === 'linea' ? x(i) : xb(i);
      guia.setAttribute('x1', gx); guia.setAttribute('x2', gx); guia.setAttribute('visibility', 'visible');
      globo.hidden = false; globo.innerHTML = '';
      globo.append(h('b', fechaEje(d.dia)), h('span', `${nombre}: ${numero(d[clave])}`));
      globo.style.left = Math.min(W - 150, Math.max(0, gx + 12)) + 'px'; globo.style.top = '8px';
    };
    caja.onpointerleave = () => { guia.setAttribute('visibility', 'hidden'); globo.hidden = true; };
  };
  const ro = new ResizeObserver(dibujar); ro.observe(caja);
  void svgNS;
  return fig;
}

// La ruta lección por lección: cuántas cuentas superaron cada una (una barra por lección, agrupadas por nivel)
function graficaRuta(datos, libres) {
  const por = Object.fromEntries(datos.map(d => [d.k, d]));
  const caja = h('div.adm-graf.ruta'), globo = h('div.adm-globo', { hidden: true });
  const fig = h('div.adm-fig', caja, globo);
  const dibujar = () => {
    const W = caja.clientWidth, H = caja.clientHeight;
    if (!W || !H) return;
    const m = { i: 40, d: 8, a: 22, b: 30 }, iw = W - m.i - m.d, ih = H - m.a - m.b, n = LECCIONES.length;
    const max = Math.max(2, ...LECCIONES.map(l => por[l.id]?.n || 0)), techo = Math.ceil(max / 2) * 2;
    const ancho = iw / n, y = v => m.a + ih - (v / techo) * ih;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Cuentas que superaron cada lección">`;
    for (let k = 0; k <= 2; k++) { const v = (techo / 2) * k; s += `<line x1="${m.i}" x2="${W - m.d}" y1="${y(v)}" y2="${y(v)}" class="g-rejilla"/><text x="${m.i - 8}" y="${y(v) + 4}" class="g-eje" text-anchor="end">${numero(v)}</text>`; }
    let i0 = 0;
    NIVELES.forEach(nv => {
      const x0 = m.i + i0 * ancho, x1 = m.i + (i0 + nv.lecciones.length) * ancho;
      s += `<rect x="${x0}" y="${H - m.b + 6}" width="${x1 - x0 - 2}" height="4" rx="2" fill="var(--${nv.metal}-s)"/><text x="${x0}" y="${H - 6}" class="g-eje">Nivel ${nv.n}</text>`;
      i0 += nv.lecciones.length;
    });
    LECCIONES.forEach((l, i) => {
      const v = por[l.id]?.n || 0; if (!v) return;
      const yy = y(v), xx = m.i + i * ancho + 0.5, w = Math.max(1, ancho - 1);
      s += `<rect x="${xx}" y="${yy}" width="${w}" height="${m.a + ih - yy}" rx="${Math.min(2, w / 2)}" fill="var(--apoyo)"/>`;
    });
    const corte = LECCIONES.findIndex(l => l.id === `1.${String(libres + 1).padStart(2, '0')}`);
    if (corte > 0) { const xc = m.i + corte * ancho; s += `<line x1="${xc}" x2="${xc}" y1="${m.a - 14}" y2="${m.a + ih}" class="g-corte"/><text x="${xc + 6}" y="${m.a - 6}" class="g-eje fuerte">Desde aquí, con aporte</text>`; }
    s += `<rect class="g-hover" x="0" y="${m.a}" width="0" height="${ih}" visibility="hidden"/></svg>`;
    caja.innerHTML = s;
    const marca = caja.querySelector('.g-hover');
    caja.onpointermove = ev => {
      const r = caja.getBoundingClientRect(), i = Math.floor((ev.clientX - r.left - m.i) / ancho);
      const l = LECCIONES[i]; if (!l) { caja.onpointerleave(); return; }
      const d = por[l.id];
      marca.setAttribute('x', m.i + i * ancho); marca.setAttribute('width', Math.max(2, ancho)); marca.setAttribute('visibility', 'visible');
      globo.hidden = false; globo.innerHTML = '';
      globo.append(h('b', `${l.id} · ${l.titulo}`), h('span', d ? `${numero(d.n)} cuentas · ${String(d.puas).replace('.', ',')} púas en promedio` : 'Nadie la ha superado todavía'));
      globo.style.left = Math.min(W - 230, Math.max(0, m.i + i * ancho + 10)) + 'px'; globo.style.top = '4px';
    };
    caja.onpointerleave = () => { marca.setAttribute('visibility', 'hidden'); globo.hidden = true; };
  };
  new ResizeObserver(dibujar).observe(caja);
  return fig;
}

// Filas con barra (HTML): para listas cortas de categorías
function filas(lista, { etiqueta = d => d.k, valor = d => d.n, sufijo = '' } = {}) {
  if (!lista.length) return h('p.nota.adm-vacio', 'Sin datos en este periodo.');
  const max = Math.max(...lista.map(valor), 1);
  return h('ul.adm-filas', lista.map(d => h('li', h('span.adm-filas-k', etiqueta(d)), h('span.adm-filas-barra', h('i', { style: `width:${(valor(d) / max) * 100}%` })), h('b.num-tab', numero(valor(d)) + sufijo))));
}

const NOMBRE_RUTA = { '#/': 'Portada', '#/ruta': 'Mi ruta', '#/cancionero': 'Cancionero', '#/acordes': 'Buscador de acordes', '#/afinador': 'Afinador', '#/entrar': 'Entrar', '#/aportes': 'Aportes', '#/aportes/listo': 'Aporte: regreso de la pasarela', '#/preguntas': 'Preguntas frecuentes', '#/profesor': 'Mis clases (profesor)', '#/clases': 'Mis clases', '#/soporte': 'Soporte' };
function nombreRuta(r) {
  if (NOMBRE_RUTA[r]) return NOMBRE_RUTA[r];
  let m;
  if ((m = /^#\/l\/([\d.]+)/.exec(r)) && leccion(m[1])) return `Lección ${m[1]} · ${leccion(m[1]).titulo}`;
  if ((m = /^#\/nivel\/(\d)/.exec(r))) return `Nivel ${m[1]}`;
  if (r.startsWith('#/admin')) return 'Administración';
  if (r.startsWith('#/cancionero/')) return 'Canción del cancionero';
  if (r.startsWith('#/acordes/')) return 'Acorde';
  return r;
}
const DISPOSITIVO = { movil: 'Celular', escritorio: 'Computador', tableta: 'Tableta' };
const PASARELA = { lemonsqueezy: 'Lemon Squeezy', paypal: 'PayPal', mercadopago: 'Mercado Pago', wompi: 'Wompi', cortesia: 'Cortesía' };
const ESTADO = { enviado: 'Enviados', entregado: 'Entregados', rebotado: 'Rebotados', queja: 'Marcados como spam', fallido: 'Fallidos', rechazado: 'Rechazados', demorado: 'Demorados', en_cola: 'En cola', omitido: 'Omitidos' };
let pais;
try { pais = new Intl.DisplayNames(['es'], { type: 'region' }); } catch {}

export default async function seccion() {
  const el = h('div.adm-seccion');
  let dias = 30;
  try { const g = Number(sessionStorage.getItem('gc-adm-dias')); if ([7, 30, 90, 365].includes(g)) dias = g; } catch {}
  const selector = h('div.adm-segmentos', { role: 'group', 'aria-label': 'Periodo' });
  const contenido = h('div.adm-resumen');
  el.append(cabecera('Resumen', 'Lo que pasa en el sitio. Las visitas se cuentan sin cookies: cada visitante es un código que cambia cada día y no guarda la IP.', selector), contenido);
  const pintarSel = () => poner(selector, ...RANGOS.map(([d, t]) => h('button.btn.mini' + (d === dias ? '.activo' : ''), { type: 'button', 'aria-pressed': String(d === dias), onclick: () => { dias = d; try { sessionStorage.setItem('gc-adm-dias', d); } catch {} pintarSel(); cargar(); } }, t)));
  const cargar = async () => {
    cargando(contenido);
    let d;
    try { d = await pedir(`${API('analitica')}&dias=${dias}`); } catch (e) { fallo(contenido, e); return; }
    const t = d.totales, e = d.embudo;
    const pasos = [['Cuentas creadas', e.cuentas], ['Superaron al menos una lección', e.empezaron], [`Llegaron a la ${e.ultimaLibre} (fin del tramo libre)`, e.libres], ['Hicieron algún aporte', e.aportaron], ['Tienen un aporte vigente', e.vigentes]];
    poner(contenido, 
      h('div.adm-cifras',
        cifra('Visitantes', numero(t.visitantes), cambio(t.visitantes, t.visitantes_ant), 'únicos por día, sumados'),
        cifra('Páginas vistas', numero(t.vistas), cambio(t.vistas, t.vistas_ant)),
        cifra('Cuentas nuevas', numero(t.cuentas), cambio(t.cuentas, t.cuentas_ant), `${numero(t.cuentas_total)} en total`),
        cifra('Estudiantes activos', numero(t.activos), cambio(t.activos, t.activos_ant), 'superaron algún reto'),
        cifra('Lecciones superadas', numero(t.superadas), cambio(t.superadas, t.superadas_ant)),
        cifra('Aportes nuevos', numero(t.aportes), cambio(t.aportes, t.aportes_ant), `≈ ${dinero(t.ingresos)} USD estimados`)),
      h('div.adm-rejilla-2',
        tarjeta('Visitantes por día', serieDiaria(d.serie, 'visitantes', { nombre: 'Visitantes' })),
        tarjeta('Cuentas nuevas por día', serieDiaria(d.serie, 'cuentas', { tipo: 'barras', color: 'var(--apoyo)', nombre: 'Cuentas nuevas' }))),
      tarjeta('La ruta, lección por lección', h('p.nota', 'Cuántas cuentas superaron cada una de las 128 lecciones (desde siempre). Una caída brusca señala una lección que conviene revisar.'), graficaRuta(d.lecciones, e.ultimaLibre ? Number(e.ultimaLibre.split('.')[1]) : 10)),
      h('div.adm-rejilla-2',
        tarjeta('Del registro al aporte', h('ol.adm-embudo', pasos.map(([k, v], i) => h('li',
          h('span.adm-embudo-k', k), h('span.adm-filas-barra', h('i', { style: `width:${e.cuentas ? (v / e.cuentas) * 100 : 0}%` })),
          h('b.num-tab', numero(v)), h('span.adm-embudo-p', i === 0 ? '' : pasos[i - 1][1] ? `${Math.round((v / pasos[i - 1][1]) * 100)} % del paso anterior` : '—'))))),
        tarjeta('Aportes vigentes', filas(d.vigentes.map(v => ({ k: `${PASARELA[v.pasarela] || v.pasarela} · ${v.plan}`, n: v.n }))),
          h('h3', 'Cuentas por rol'), filas(d.roles.map(r => ({ k: { estudiante: 'Estudiantes', profesor: 'Profesores', admin: 'Administración' }[r.k] || r.k, n: r.n }))))),
      h('div.adm-rejilla-2',
        tarjeta('Páginas más vistas', filas(d.rutas, { etiqueta: r => nombreRuta(r.k) })),
        tarjeta('De dónde llegan', filas(d.referentes, { etiqueta: r => (r.k === 'directo' ? 'Directo o sin dato' : r.k) }))),
      h('div.adm-rejilla-3',
        tarjeta('Dispositivos', filas(d.dispositivos, { etiqueta: r => DISPOSITIVO[r.k] || r.k })),
        tarjeta('Países', filas(d.paises, { etiqueta: r => (r.k.length === 2 && pais ? pais.of(r.k) : r.k) })),
        tarjeta('Correos del periodo', filas(d.correo.map(c => ({ k: ESTADO[c.k] || c.k, n: c.n }))), h('p', h('a', { href: '#/admin/mensajes/reportes' }, 'Ver el reporte de envíos')))));
  };
  pintarSel(); cargar();
  return { el };
}
