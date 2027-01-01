// Guitar Challenge · De principiante a creativo. Enrutador, barra superior, fuente de sonido y laboratorio.
import { Sonido } from './motor/entrada.js';
import { h, vaciar, cargador } from './ui/piezas.js';
import { leccion, leccionOculta } from './contenido/indice.js';
import * as capa from './contenido/capa.js';
import { vistaPortada } from './ui/portada.js';
import { vistaLeccion, MOMENTOS } from './ui/leccion.js';
import { vistaInicio } from './ui/inicio.js';
import { vistaEntrar, pintarCuenta, bloqueGoogle } from './ui/entrar.js';
import { vistaRegistro, vistaRecuperar, vistaRestablecer, vistaVerificar } from './ui/acceso.js';
import { vistaPerfil, vistaPoliticas } from './ui/perfil.js';
import { icono } from './ui/iconos.js';
import * as P from './progreso.js';
import * as cuenta from './cuenta.js';
import { vigilarInactividad } from './ui/inactividad.js';
import * as A from './aportes.js';
import { vistaAportes, vistaConAporte } from './ui/aportes.js';
import { cargarIdentidad, registrarVisita } from './sitio.js';
import { simulada } from './ui/retos/comun.js';
import { escribirWav } from './dsp/wav.js';

const sonido = new Sonido();
window.gc = { sonido };              // a mano en la consola, para calibrar
// Modo de prueba, solo para QA y desde la consola: la aplicación toca los retos por ti.
// No aparece en la interfaz y ningún estudiante lo puede elegir. gc.qa.simular('bien' | 'errores' | 'no'), gc.qa.salir()
// En canción y pulso, también 'sin-subidas', 'huecos' y 'liso' (ver js/ui/retos/comun.js).
window.gc.qa = {
  async simular(modo = 'bien') { simulada.modo = modo; await sonido.usarSimulada(); pintarFuente(); ir(); return `modo de prueba: ${modo}`; },
  modo(m) { simulada.modo = m; return m; },
  salir() { sonido.soltar(); pintarFuente(); ir(); return 'sin sonido'; }
};
const principal = document.getElementById('principal');
const ctx = { sonido, irA: hash => { location.hash = hash; }, elegirFuente: () => abrirFuente(() => ir()) };

// ---------- Iconos de la barra ----------
document.querySelectorAll('.nav a[data-i]').forEach(a => a.insertAdjacentHTML('afterbegin', icono(a.dataset.i)));
document.getElementById('tema').innerHTML = icono('tema');
document.getElementById('abrir-lab').innerHTML = icono('laboratorio');

// ---------- Tema ----------
const raiz = document.documentElement;
try { const t = localStorage.getItem('gc-tema'); if (t) raiz.dataset.theme = t; } catch {}
document.getElementById('tema').addEventListener('click', () => {
  const oscuro = raiz.dataset.theme ? raiz.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  raiz.dataset.theme = oscuro ? 'light' : 'dark';
  try { localStorage.setItem('gc-tema', raiz.dataset.theme); } catch {}
});

// ---------- Fuente de sonido ----------
const pastilla = document.getElementById('fuente'), nivelBarra = document.getElementById('nivel');
let rms = 0, escuchando = false;
function pintarFuente() {
  pastilla.querySelector('b').textContent = (sonido.fuente === 'mic' ? 'Micrófono' : sonido.fuente === 'sim' ? 'Prueba' : 'Sin sonido') + (sonido.grabando ? ' · grabando' : '');
  pastilla.dataset.f = sonido.fuente || '';
  if (sonido.motor && !escuchando) { escuchando = true; sonido.motor.on('nivel', n => { rms = Math.max(rms * 0.8, n.rms); }); setInterval(() => { nivelBarra.style.width = Math.min(100, Math.sqrt(rms) * 220) + '%'; }, 80); }
}
const dialogo = document.getElementById('dialogo');
function abrirFuente(alListo) {
  const estado = h('p.dlg-estado', { role: 'status' });
  const cerrar = () => { dialogo.close(); pintarFuente(); alListo?.(); };
  const conMic = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('inseguro');
      estado.textContent = 'Pidiendo permiso para el micrófono…';
      await sonido.usarMicrofono();
      estado.textContent = 'Guarda silencio un momento: estoy midiendo el ruido del lugar…';
      const r = await sonido.calibrar(1.4);
      const cuanto = r.rms < 0.004 ? 'bajo' : r.rms < 0.015 ? 'medio' : 'alto';
      estado.textContent = `Listo. Ruido del lugar: ${cuanto}.${cuanto === 'alto' ? ' Busca un sitio más silencioso o acerca la guitarra al micrófono.' : ''}`;
      setTimeout(cerrar, cuanto === 'alto' ? 2600 : 900);
    } catch (err) {
      estado.textContent = err.message === 'inseguro' ? 'El navegador solo abre el micrófono en una página segura (https).'
        : err.name === 'NotAllowedError' ? 'No hay permiso para el micrófono. Actívalo en el candado de la barra de direcciones y vuelve a intentar.'
          : err.name === 'NotFoundError' ? 'No encontré ningún micrófono conectado.' : `No pude abrir el micrófono (${err.name || err.message}).`;
      pintarFuente();
    }
  };
  vaciar(dialogo).append(h('form', { method: 'dialog' },
    h('h2', '¿Con qué vas a sonar?'),
    h('div.opciones',
      h('button.opcion', { type: 'button', onclick: conMic }, h('b', 'Mi guitarra, con el micrófono'), h('span', 'La aplicación escucha tu guitarra. El sonido se analiza en este equipo: no se graba ni se envía.'))),
    estado, h('div.fila.fin', h('button.btn', { value: 'cancelar' }, 'Cerrar'))));
  dialogo.showModal();
}
pastilla.addEventListener('click', () => abrirFuente(() => ir()));

// ---------- Laboratorio ----------
const lab = document.getElementById('lab');
let labTimer = 0, labQuitar = [];
function abrirLab() {
  const datos = h('dl.lab-datos'), registro = h('ol.lab-registro'), aviso = h('p.lab-aviso', { role: 'status' });
  const ult = { altura: null, ataques: 0, fuerza: 0 };
  const fila = (k, v) => [h('dt', k), h('dd', v)];
  const pintar = () => {
    const m = sonido.motor;
    datos.replaceChildren(...(!m ? fila('Motor', 'sin iniciar: elige una fuente de sonido') : [
      fila('Fuente', sonido.fuente || 'ninguna'), fila('Muestreo', m.sr + ' Hz'),
      fila('Ruido (RMS)', m.ruido ? m.ruido.toExponential(2) : 'sin medir'), fila('Umbral de nota', m.rmsMin.toExponential(2)), fila('Piso de golpes', m.ataques.piso.toExponential(2)),
      fila('Latencia estimada', Math.round(sonido.latenciaEstimada * 1000) + ' ms'), fila('Latencia en uso', Math.round(sonido.latencia * 1000) + ' ms' + (sonido.ajuste != null ? ' (fijada)' : '')),
      fila('Última nota', ult.altura?.frec ? `${ult.altura.frec.toFixed(1)} Hz · claridad ${ult.altura.claridad.toFixed(2)}` : '–'), fila('Golpes', `${ult.ataques}` + (ult.fuerza ? ` · último ${ult.fuerza.toFixed(1)}` : ''))
    ]).flat());
  };
  const engancha = () => {
    if (!sonido.motor || labQuitar.length) return;
    labQuitar = [sonido.motor.on('altura', p => { ult.altura = p; }), sonido.motor.on('ataque', a => { ult.ataques++; ult.fuerza = a.fuerza; registro.prepend(h('li', `golpe · ${(a.cuadro / sonido.motor.sr).toFixed(2)} s · ${a.fuerza.toFixed(1)}`)); while (registro.children.length > 8) registro.lastChild.remove(); })];
  };
  const desliz = h('input', { type: 'range', min: 0, max: 400, step: 5, value: sonido.ajuste ?? 0, 'aria-label': 'Latencia fijada en milisegundos', oninput: ev => { sonido.fijarAjuste(Number(ev.target.value)); pintar(); } });
  // Tomas de calibración: graba lo que oye el motor mientras haces retos con tu guitarra y lo descarga en este equipo
  const tomas = h('section.lab-tomas'), tomaEstado = h('p.nota', { role: 'status' });
  const pintarTomas = () => {
    const botones = !sonido.grabando
      ? [h('button.btn.mini', { type: 'button', onclick: () => {
          if (sonido.fuente !== 'mic') { tomaEstado.textContent = 'Primero elige «Mi guitarra, con el micrófono».'; return; }
          sonido.grabar(); tomaEstado.textContent = 'Grabando. Ve a un reto y tócalo; vuelve aquí para guardar.'; pintarFuente(); pintarTomas();
        } }, 'Grabar una toma')]
      : [['bien', 'Guardar: toqué bien'], ['errores', 'Guardar: toqué con errores']].map(([etiqueta, t]) => h('button.btn.mini', { type: 'button', onclick: () => guardarToma(etiqueta) }, t))
        .concat(h('button.btn.mini', { type: 'button', onclick: () => { sonido.terminarToma(); tomaEstado.textContent = 'Toma descartada.'; pintarFuente(); pintarTomas(); } }, 'Descartar'));
    tomas.replaceChildren(h('h3', 'Tomas para calibrar'),
      h('p.nota', 'Graba lo que oye el motor mientras haces retos con tu guitarra. La toma se descarga en este equipo como archivo .wav, con el reto y el resultado adentro, y no se envía a ningún lado. Sirve para medir dónde falla el reconocimiento.'),
      h('div.fila', botones), tomaEstado);
  };
  const guardarToma = etiqueta => {
    const t = sonido.terminarToma({ etiqueta });
    pintarFuente(); pintarTomas();
    if (!t) { tomaEstado.textContent = 'La toma quedó vacía.'; return; }
    const lec = t.meta.marcas.find(k => k.tipo === 'leccion' || k.tipo === 'resultado'), fecha = t.meta.desde.slice(0, 16).replace(/[-:]/g, '').replace('T', '-');
    const nombre = ['toma', lec?.id, lec?.momento, etiqueta, fecha].filter(Boolean).join('-') + '.wav';
    const url = URL.createObjectURL(new Blob([escribirWav(t.muestras, t.sr, t.meta)], { type: 'audio/wav' }));
    const a = h('a', { href: url, download: nombre }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    tomaEstado.textContent = `Guardada ${nombre} (${Math.round(t.muestras.length / t.sr)} s${t.meta.lleno ? ', llegó al tope de 10 minutos' : ''}).`;
  };
  pintarTomas();
  const u = P.usuario();
  vaciar(lab).append(
    h('div.lab-cab', h('h2', 'Laboratorio'), h('button.btn.mini', { type: 'button', onclick: cerrarLab }, 'Cerrar')),
    h('p.nota', 'Medidas del motor para calibrarlo con tu guitarra y tu equipo.'), datos,
    h('div.fila',
      h('button.btn.mini', { type: 'button', onclick: async () => { if (!sonido.motor) return; aviso.textContent = 'Midiendo ruido: guarda silencio…'; const r = await sonido.calibrar(1.4); aviso.textContent = `Ruido ${r.rms.toExponential(2)}.`; } }, 'Medir ruido'),
      h('button.btn.mini', { type: 'button', onclick: async () => { if (!sonido.motor || !sonido.fuente) { aviso.textContent = 'Primero elige una fuente de sonido.'; return; } aviso.textContent = 'Sonarán seis pitidos por el parlante…'; const s = await sonido.medirLatencia(); if (s == null) aviso.textContent = 'No oí los pitidos. Sube el volumen o acerca el micrófono al parlante.'; else if (sonido.fuente !== 'mic') aviso.textContent = `En el modo de prueba no hay retraso de equipo. Retraso propio del detector: ${Math.round(s * 1000)} ms.`; else { sonido.fijarAjuste(Math.round(s * 1000)); desliz.value = sonido.ajuste; aviso.textContent = `Latencia medida: ${Math.round(s * 1000)} ms. Queda fijada.`; } } }, 'Medir latencia')),
    h('label.lab-desliz', 'Latencia fijada', desliz, h('button.btn.mini', { type: 'button', onclick: () => { sonido.fijarAjuste(null); desliz.value = 0; pintar(); } }, 'Automática')),
    aviso, h('h3', 'Últimos golpes'), registro,
    tomas,
    h('h3', 'Tu progreso'),
    h('p.nota', u ? `Tu avance se guarda en tu cuenta (${u.email}) y viaja contigo a cualquier equipo.` : 'Entra a tu cuenta para guardar tu avance.'),
    h('div.fila', u ? h('button.btn.mini', { type: 'button', onclick: async () => { aviso.textContent = (await P.sincronizar()) ? 'Avance sincronizado con tu cuenta.' : 'No hubo conexión con el servidor.'; } }, 'Sincronizar ahora') : h('a.btn.mini', { href: '#/entrar' }, 'Entrar'),
      h('button.btn.mini', { type: 'button', onclick: () => { P.borrar(); aviso.textContent = 'Borrada la copia de este navegador.'; ir(); } }, 'Borrar la copia local')));
  lab.hidden = false; document.body.classList.add('con-lab');
  labTimer = setInterval(() => { engancha(); pintar(); if (sonido.grabando) tomaEstado.textContent = `Grabando: ${Math.round(sonido.segundosGrabados)} s. Ve a un reto y tócalo; vuelve aquí para guardar.`; }, 300); engancha(); pintar();
}
function cerrarLab() { clearInterval(labTimer); labQuitar.forEach(q => q()); labQuitar = []; lab.hidden = true; document.body.classList.remove('con-lab'); }
document.getElementById('abrir-lab').addEventListener('click', () => (lab.hidden ? abrirLab() : cerrarLab()));

// ---------- Rutas ----------
let desmontar = null;
async function vistaExterna(modulo, fn, resto) {
  try { const m = await import(modulo); return m[fn](resto, ctx); }
  catch (e) { console.error(e); return { el: h('div.ancho.vacio', h('h1', 'Muy pronto'), h('p', 'Esta sección todavía se está construyendo.')) }; }
}
// Lo que pide cuenta: la ruta, los niveles, las lecciones y el perfil
const PRIVADA = /^#\/(ruta|nivel|l|admin|profesor|clases|unirse|perfil)\b/;
// Páginas de acceso: con la sesión abierta no tienen sentido y llevan a la ruta
const ACCESO = /^#\/(entrar|crear-cuenta|recuperar)$/;
// Primer ingreso: hasta completar el perfil y aceptar la privacidad y las condiciones vigentes, las páginas privadas muestran ese paso
const sinPerfil = () => { const u = cuenta.estado().usuario; return !!u && (!u.perfilCompleto || !u.politicasAlDia); };
const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
function puedeEntrar() {
  const e = cuenta.estado();
  if (e.usuario) return true;
  return local && !e.configurado;            // en el equipo de desarrollo, sin client id, no hay puerta
}
// Lección por código; quien administra también abre las ocultas (vista previa)
const esAdmin = () => cuenta.estado().usuario?.rol === 'admin';
const lecc = id => leccion(id) || (esAdmin() ? leccionOculta(id) : null);
// Si una vista tarda más de 300 ms (cuenta, contenido, módulo por cargar), se muestra el loader en su lugar.
// Cada navegación tiene su número: el temporizador de una navegación vieja no borra la vista de una nueva.
let navegacion = 0;
async function ir() {
  const n = ++navegacion, hash = location.hash || '#/';
  const espera = setTimeout(() => {
    if (n === navegacion && hash === (location.hash || '#/') && !principal.querySelector(':scope > .cargador')) vaciar(principal).append(cargador(/^#\/(l|ruta|nivel)\b/.test(hash) ? 'Cargando tu ruta…' : 'Cargando…', { grande: true, ya: true }));
  }, 300);
  try { await irA(hash); } finally { clearTimeout(espera); }
}
async function irA(hash) {
  if (!/^#\/(soporte|entrar|admin)\b/.test(hash)) ctx.rutaAnterior = hash;          // soporte la usa para decir de dónde venía la persona
  if (/^#\/(l|ruta|nivel)\b/.test(hash)) await capaLista;
  try { desmontar?.(); } catch {}
  desmontar = null; sonido.callar?.();
  let v, seccion = '', m, ancla = null;
  if (PRIVADA.test(hash)) await cuenta.iniciar();
  if (PRIVADA.test(hash) && !puedeEntrar()) {
    seccion = 'ruta'; v = vistaEntrar(hash, ctx); document.title = 'Entrar · Guitar Challenge';
  } else if (PRIVADA.test(hash) && sinPerfil()) {
    if (!cuenta.estado().usuario.perfilCompleto) { v = vistaPerfil({ primero: true, destino: hash }); document.title = 'Tu perfil · Guitar Challenge'; }
    else { v = vistaPoliticas({ destino: hash }); document.title = 'Privacidad y condiciones · Guitar Challenge'; }
  } else if (/^#\/perfil$/.test(hash)) {
    v = vistaPerfil(); document.title = 'Mi perfil · Guitar Challenge';
  } else if ((m = /^#\/l\/([\d.]+)(?:\/(\w+))?$/.exec(hash)) && lecc(m[1]) && MOMENTOS.some(x => x[0] === (m[2] ??= 'ensena'))) {
    seccion = 'ruta';
    if (!A.esLibre(m[1])) await A.cargar();
    if (hash !== (location.hash || '#/')) return;          // cambió la ruta mientras se esperaba
    const L = lecc(m[1]);
    v = L.oculta || A.puedeVer(m[1]) ? vistaLeccion(L, m[2], ctx) : vistaConAporte(L);
    document.title = `${m[1]} · ${L.titulo} · Guitar Challenge`;
  } else if ((m = /^#\/(ruta|nivel\/([1-4]))$/.exec(hash))) {
    A.cargar();
    seccion = 'ruta'; v = vistaPortada(m[2] ? Number(m[2]) : null, ctx); if (m[2]) ancla = 'niveles';
    document.title = 'Mi ruta · Guitar Challenge';
  } else if ((m = /^#\/acordes(\/.*)?$/.exec(hash))) {
    seccion = 'acordes'; v = await vistaExterna('./ui/buscador.js', 'vistaAcordes', m[1] || ''); document.title = 'Buscador de acordes · Guitar Challenge';
  } else if ((m = /^#\/cancionero(\/.*)?$/.exec(hash))) {
    seccion = 'cancionero'; v = await vistaExterna('./ui/cancionero.js', 'vistaCancionero', m[1] || ''); document.title = 'Cancionero · Guitar Challenge';
  } else if ((m = /^#\/soporte(\/.*)?$/.exec(hash))) {
    v = await vistaExterna('./ui/soporte.js', 'vistaSoporte', m[1] || ''); document.title = 'Soporte · Guitar Challenge';
  } else if ((m = /^#\/aportes(\/listo)?$/.exec(hash))) {
    await cuenta.iniciar();
    seccion = 'aportes'; v = vistaAportes(m[1] || ''); document.title = 'Aportes · Guitar Challenge';
  } else if ((m = /^#\/admin(?:\/([\w-]+))?(\/.*)?$/.exec(hash))) {
    seccion = 'admin'; v = await vistaExterna('./ui/admin/panel.js', 'vistaAdmin', { seccion: m[1] || 'resumen', resto: m[2] || '' }); document.title = 'Administración · Guitar Challenge';
  } else if ((m = /^#\/profesor(?:\/clase\/(\d+))?$/.exec(hash))) {
    seccion = 'profesor'; v = await vistaExterna('./ui/profesor.js', 'vistaProfesor', m[1] || ''); document.title = 'Mis clases · Guitar Challenge';
  } else if ((m = /^#\/(?:clases|unirse(?:\/([A-Za-z0-9]{4,12}))?)$/.exec(hash))) {
    seccion = 'ruta'; v = await vistaExterna('./ui/profesor.js', 'vistaClases', m[1] || ''); document.title = 'Mis clases · Guitar Challenge';
  } else if (/^#\/afinador$/.test(hash)) {
    seccion = 'afinador'; v = await vistaExterna('./ui/afinador.js', 'vistaAfinador', ''); document.title = 'Afinador · Guitar Challenge';
  } else if (ACCESO.test(hash)) {
    await cuenta.iniciar();
    if (cuenta.estado().usuario) { location.replace('#/ruta'); return; }
    if (hash === '#/crear-cuenta') { v = vistaRegistro(bloqueGoogle); document.title = 'Crear cuenta · Guitar Challenge'; }
    else if (hash === '#/recuperar') { v = vistaRecuperar(); document.title = 'Recuperar la contraseña · Guitar Challenge'; }
    else { v = vistaEntrar('#/ruta', ctx); document.title = 'Entrar · Guitar Challenge'; }
  } else if ((m = /^#\/clave\/([A-Za-z0-9_-]{43})$/.exec(hash))) {
    v = vistaRestablecer(m[1]); document.title = 'Contraseña nueva · Guitar Challenge';
  } else if ((m = /^#\/verificar\/([A-Za-z0-9_-]{43})$/.exec(hash))) {
    await cuenta.iniciar();
    v = vistaVerificar(m[1]); document.title = 'Confirmar el correo · Guitar Challenge';
  } else {
    v = vistaInicio(ctx); document.title = 'Guitar Challenge · Aprende guitarra a tu ritmo';
    if (/^#\/(preguntas|niveles-curso|como)$/.test(hash)) ancla = hash.slice(2);
  }
  if (hash !== (location.hash || '#/')) return;          // cambió la ruta mientras se cargaba la vista
  vaciar(principal).append(v.el);
  desmontar = v.desmontar || null;
  document.body.classList.toggle('en-admin', seccion === 'admin');
  registrarVisita(hash);
  document.querySelectorAll('.nav a').forEach(a => a.setAttribute('aria-current', a.dataset.s === seccion ? 'page' : 'false'));
  pintarFuente();
  if (ancla) document.getElementById(ancla)?.scrollIntoView({ block: 'start' });
  else window.scrollTo(0, 0);
  principal.focus({ preventScroll: true });
}
window.addEventListener('hashchange', ir);
const ranura = document.getElementById('cuenta');
let antes = null;
cuenta.alCambiar(e => {
  pintarCuenta(ranura, e, ctx);
  const ahora = e.usuario?.id ?? null;
  if (e.listo && ahora !== antes) {
    const entro = ahora && !antes; antes = ahora;
    if (entro && ACCESO.test(location.hash)) location.replace('#/ruta');
    else if (PRIVADA.test(location.hash) || /^#\/soporte\/\d+$/.test(location.hash) || /^#\/?$/.test(location.hash || '#/')) ir();
  }
});
pintarCuenta(ranura, cuenta.estado(), ctx);
vigilarInactividad();     // cierra la sesión tras 1 hora sin actividad y lo avisa
// Si cambia el acceso (aporte confirmado o vencido), se repinta la ruta o la lección con aporte
let teniaAcceso;
A.alCambiar(e => {
  if (!e.cargado) return;
  const ahora = !!e.acceso?.activo, primera = teniaAcceso === undefined, cambio = !primera && ahora !== teniaAcceso;
  teniaAcceso = ahora;
  if (cambio && ahora) P.reofrecer();
  const hs = location.hash, lec = /^#\/l\/([\d.]+)/.exec(hs);
  if ((/^#\/(ruta|nivel)/.test(hs) && (primera || cambio)) || (cambio && lec && !A.esLibre(lec[1]))) ir();
});
cargarIdentidad();
// Contenido editado desde el panel: la copia local se aplica ya; la del servidor, en cuanto llega
capa.aplicarGuardada();
const capaLista = capa.cargar().then(cambio => {
  if (cambio && /^(#\/?|#\/(preguntas|niveles-curso|como))?$/.test(location.hash)) ir();     // la portada cuenta las lecciones
});
if (/[?&]aporte=/.test(location.search)) A.volverDePasarela();   // deja la URL en #/aportes/listo antes de pintar
ir();
cuenta.iniciar();
P.alCambiar(() => { if (/^#\/(ruta|nivel)/.test(location.hash)) ir(); });
P.sincronizar();
