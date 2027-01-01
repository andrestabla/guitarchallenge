// Conecta el navegador con el motor: el micrófono, la demostración de «Se muestra», sonidos de referencia y metrónomo.
// La fuente «sim» (la aplicación toca por ti) es solo el modo de prueba de QA, desde la consola (gc.qa en app.js).
// El reloj es el del AudioContext: cuadro = currentTime × sampleRate, igual para el metrónomo y para lo que se oye.
import { Motor } from './nucleo.js';
import { cuerdaPulsada, cuerdaApagada } from '../dsp/sintesis.js';
import { midiAFrec, notasDeAcorde } from '../dsp/notas.js';
import { medirRetraso, FREC_CLIC } from '../dsp/retraso.js';

const esperar = ms => new Promise(r => setTimeout(r, ms));
const APAGA = 0.035;    // segundos: lo que tarda la mano en apagar una cuerda en un golpe corto
const MAX_TOMA = 600;   // segundos: tope de una toma de calibración (unos 115 MB en memoria a 48 kHz)

export class Sonido {
  constructor() {
    this.fuente = null;            // 'mic' | 'sim' (modo de prueba de QA)
    this.enDemo = false;
    this.simAToma = false; this.micAToma = false;
    this.voces = {}; this.cache = new Map(); this.vivas = new Set();
    const g = localStorage.getItem('gc-latencia');
    this.ajuste = g === null || !Number.isFinite(Number(g)) ? null : Number(g);   // ms, si se midió o se fijó a mano
  }
  async preparar() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      const c = this.ctx = new C({ latencyHint: 'interactive' });
      await c.audioWorklet.addModule(new URL('./derivacion.js', import.meta.url));
      this.motor = new Motor(c.sampleRate);
      this.toma = new AudioWorkletNode(c, 'derivacion');
      this.toma.port.onmessage = e => this.motor.empujar(e.data.muestras, e.data.cuadro);
      const mudo = c.createGain(); mudo.gain.value = 0; this.toma.connect(mudo); mudo.connect(c.destination);
      this.busSim = c.createGain(); this.busSim.connect(c.destination);     // lo que toca la aplicación (demostración, modo de prueba): se oye y entra al motor
      this.busRef = c.createGain(); this.busRef.connect(c.destination);     // referencia y metrónomo: solo se oyen
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
  }
  conectarSim(si) {
    if (si && !this.simAToma) { this.busSim.connect(this.toma); this.simAToma = true; }
    else if (!si && this.simAToma) { this.busSim.disconnect(this.toma); this.simAToma = false; }
  }
  conectarMic(si) {
    if (!this.mic) return;
    if (si && !this.micAToma) { this.mic.connect(this.toma); this.micAToma = true; }
    else if (!si && this.micAToma) { this.mic.disconnect(this.toma); this.micAToma = false; }
  }
  soltar() {
    this.conectarMic(false); this.conectarSim(false);
    if (this.flujo) this.flujo.getTracks().forEach(t => t.stop());
    this.mic = null; this.flujo = null; this.fuente = null; this.medida = null;
  }
  async usarMicrofono() {
    await this.preparar(); this.soltar();
    this.flujo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    this.mic = this.ctx.createMediaStreamSource(this.flujo);
    this.fuente = 'mic';
    if (!this.enDemo) this.conectarMic(true);
  }
  // El sistema puede cortar el micrófono (una llamada, otra aplicación, desconectar los audífonos) sin avisar a la página:
  // se comprueba al arrancar cada reto y se vuelve a abrir, para no validar silencio
  async revivirMicrofono() {
    const pista = this.flujo?.getAudioTracks()[0];
    if (this.fuente === 'mic' && pista?.readyState === 'ended') await this.usarMicrofono();
  }
  async usarSimulada() {
    await this.preparar(); this.soltar();
    this.motor.rmsMin = 0.002; this.motor.ataques.piso = 2e-7; this.motor.ruido = 0;
    this.fuente = 'sim';
    this.conectarSim(true);
  }
  // Demostración: lo que toca la aplicación entra al motor, pase lo que pase con el micrófono
  async demo(si) {
    await this.preparar();
    this.enDemo = si;
    if (si) { this.conectarMic(false); this.conectarSim(true); }
    else { this.conectarSim(this.fuente === 'sim'); this.conectarMic(this.fuente === 'mic'); }
  }
  get ahora() { return this.ctx.currentTime; }
  get latenciaEstimada() {
    const c = this.ctx, ent = this.flujo?.getAudioTracks()[0]?.getSettings?.().latency || 0;
    return (c.outputLatency || 0) + (c.baseLatency || 0) + ent;
  }
  // Segundos entre que suena el clic y que el motor recibe un golpe dado justo encima. Manda la fijada a mano en el Lab;
  // si no, la medida con el clic de la última cuenta atrás (medida), y si el clic no se oyó, la que estima el navegador.
  get latencia() { return this.enDemo || this.fuente !== 'mic' ? 0 : this.ajuste != null ? this.ajuste / 1000 : this.medida ?? this.latenciaEstimada; }
  // Mide la latencia con los clics ya sonados de una cuenta atrás (cuadros en que se programaron). Devuelve la que hay que usar.
  // Solo lee los últimos segundos que el motor ya tiene en memoria: no graba nada.
  latenciaConClics(cuadros) {
    if (this.enDemo || this.fuente !== 'mic') return 0;
    const m = this.motor, largo = Math.min(m.tam, Math.round(5.4 * m.sr)), ini = m.fin - largo;
    const r = medirRetraso(m.ventana(m.fin, largo), m.sr, cuadros.map(c => c - ini));
    if (r != null) this.medida = r;
    this.marcar({ tipo: 'latencia', medida: r, estimada: this.latenciaEstimada, ajuste: this.ajuste, latencia: this.latencia });
    return this.latencia;
  }
  fijarAjuste(ms) { this.ajuste = ms; if (ms == null) localStorage.removeItem('gc-latencia'); else localStorage.setItem('gc-latencia', String(Math.round(ms))); }

  // ── Tomas de calibración (solo desde el Lab y a pedido) ──
  // Guarda en memoria lo que entra al motor y, al terminar, lo entrega para descargarlo como .wav en este
  // equipo. Nunca se envía. Las marcas dicen qué reto corría, desde qué cuadro y qué resultado dio la app,
  // para repetir la toma con pruebas/medir-tomas.mjs. Tope: MAX_TOMA segundos.
  get grabando() { return !!this.toma_; }
  grabar() {
    if (!this.motor || this.toma_) return false;
    const m = this.motor, g = this.toma_ = { trozos: [], muestras: 0, marcas: [], lleno: false, desde: new Date().toISOString() };
    g.quitar = [
      m.on('muestras', ({ x, inicio }) => {
        if (g.muestras >= MAX_TOMA * m.sr) { g.lleno = true; return; }
        g.trozos.push({ inicio, x: x.slice() }); g.muestras += x.length;
      }),
      m.on('reto', d => this.marcar({ tipo: 'reto', ...d }))
    ];
    this.marcar({ tipo: 'motor', fuente: this.fuente, rmsMin: m.rmsMin, ruido: m.ruido, piso: m.ataques.piso, latencia: this.latencia });
    return true;
  }
  marcar(dato) { const g = this.toma_; if (g) g.marcas.push({ cuadro: this.motor.fin, ...dato }); }
  get segundosGrabados() { return this.toma_ ? this.toma_.muestras / this.motor.sr : 0; }
  // Termina la toma. Devuelve { sr, muestras, meta } con los cuadros de las marcas contados desde el inicio de la toma.
  terminarToma(extra = {}) {
    const g = this.toma_; if (!g) return null;
    g.quitar.forEach(q => q()); this.toma_ = null;
    if (!g.trozos.length) return null;
    const ini = g.trozos[0].inicio, fin = g.trozos.at(-1).inicio + g.trozos.at(-1).x.length;
    const muestras = new Float32Array(fin - ini);
    for (const t of g.trozos) muestras.set(t.x, t.inicio - ini);
    const rel = c => (typeof c === 'number' ? c - ini : c);
    const marcas = g.marcas.map(k => ({ ...k, cuadro: rel(k.cuadro), ...(k.cuadro0 != null ? { cuadro0: rel(k.cuadro0) } : {}) }));
    return { sr: this.motor.sr, muestras, meta: { version: 1, desde: g.desde, sr: this.motor.sr, lleno: g.lleno, navegador: navigator.userAgent, ...extra, marcas } };
  }

  // Mide el ruido del lugar y ajusta los umbrales del motor
  calibrar(seg = 1.2) {
    return new Promise(resolver => {
      const m = this.motor, niveles = [], quitar = m.on('nivel', n => niveles.push(n.rms));
      m.ataques.medirRuido();
      setTimeout(() => {
        quitar();
        const r = m.ataques.finMedida();
        // Con la mediana, un golpe o una palabra mientras se mide no deja el motor sordo. El mínimo es bajo
        // porque hay micrófonos que entregan la guitarra muy suave en un cuarto igual de silencioso.
        const rms = niveles.sort((a, b) => a - b)[niveles.length >> 1] ?? 0;
        m.ruido = rms; m.rmsMin = Math.max(0.0005, 3 * rms);
        if (r) m.ataques.piso = Math.max(2e-8, 10 * r.mediana, 3 * r.alto);
        resolver({ rms, piso: m.ataques.piso, cuadros: niveles.length });
      }, seg * 1000);
    });
  }
  // Emite seis pitidos y mide cuánto tardan en volver por la entrada. Devuelve segundos, o null si no se oyeron.
  async medirLatencia() {
    const c = this.ctx, sr = c.sampleRate, n = 6, paso = 0.45, t0 = c.currentTime + 0.3, vistos = [];
    const quitar = this.motor.on('ataque', a => vistos.push(a.cuadro / sr));
    const bus = this.fuente === 'sim' ? this.busSim : this.busRef;
    for (let k = 0; k < n; k++) {
      const t = t0 + k * paso, o = c.createOscillator(), g = c.createGain();
      o.frequency.value = 2200;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 0.002); g.gain.setValueAtTime(0.5, t + 0.03); g.gain.linearRampToValueAtTime(0, t + 0.05);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.06);
    }
    await esperar((0.3 + n * paso + 0.5) * 1000);
    quitar();
    const d = [];
    for (let k = 0; k < n; k++) { const t = t0 + k * paso, v = vistos.find(x => x >= t - 0.005 && x < t + 0.4); if (v != null) d.push(v - t); }
    if (d.length < 4) return null;
    d.sort((a, b) => a - b);
    return d[d.length >> 1];
  }

  bufer(clave, hacer) {
    let b = this.cache.get(clave);
    if (b) { this.cache.delete(clave); this.cache.set(clave, b); return b; }
    const datos = hacer(); b = this.ctx.createBuffer(1, datos.length, this.ctx.sampleRate); b.copyToChannel(datos, 0);
    this.cache.set(clave, b);
    if (this.cache.size > 48) this.cache.delete(this.cache.keys().next().value);
    return b;
  }
  buferNota(midi, cents = 0) {
    return this.bufer(`n${midi}:${cents}`, () => cuerdaPulsada(midiAFrec(midi) * Math.pow(2, cents / 1200), this.ctx.sampleRate, { gan: 0.25 }));
  }
  // Sintetiza por adelantado, sin bloquear la pantalla, las notas que se van a necesitar
  async precalentar(midis) {
    await this.preparar();
    for (const m of [...new Set(midis)]) { if (!this.cache.has(`n${m}:0`)) { this.buferNota(m); await esperar(0); } }
  }
  sonar(buf, o = {}) {
    const c = this.ctx, t = Math.max(o.en ?? c.currentTime, c.currentTime), bus = o.sim ? this.busSim : this.busRef;
    const src = c.createBufferSource(), g = c.createGain(), gan = o.gan ?? 1;
    src.buffer = buf; g.gain.value = gan; g.connect(bus); src.start(t);
    if (o.corto) {                              // la mano apaga la cuerda a los `corto` segundos (en otro nodo, para no chocar con el corte de abajo)
      const f = c.createGain(); f.gain.setValueAtTime(1, t + o.corto); f.gain.setTargetAtTime(0, t + o.corto, APAGA); src.connect(f); f.connect(g);
    } else src.connect(g);
    this.vivas.add(src); src.onended = () => this.vivas.delete(src);
    if (o.cuerda != null) {                     // la misma cuerda vuelve a sonar: corta la nota anterior
      const k = (o.sim ? 's' : 'r') + o.cuerda, ant = this.voces[k];
      if (ant) { try { ant.g.gain.setValueAtTime(ant.gan, t); ant.g.gain.linearRampToValueAtTime(0, t + 0.004); ant.src.stop(t + 0.02); } catch {} }
      this.voces[k] = { src, g, gan };
    }
    return src;
  }
  nota(midi, o = {}) { return this.sonar(this.buferNota(midi, o.cents || 0), o); }
  // Golpe apagado. o.corta: la mano cae sobre las cuerdas y calla las que sonaban en ese bus
  apagada(o = {}) {
    if (o.corta) {
      const c = this.ctx, t = Math.max(o.en ?? c.currentTime, c.currentTime), pre = o.sim ? 's' : 'r';
      for (const k of Object.keys(this.voces).filter(k => k[0] === pre)) {
        const v = this.voces[k];
        try { v.g.gain.setValueAtTime(v.gan, t); v.g.gain.linearRampToValueAtTime(0, t + 0.006); v.src.stop(t + 0.02); } catch {}
        delete this.voces[k];
      }
    }
    return this.sonar(this.bufer('apagada', () => cuerdaApagada(this.ctx.sampleRate, { gan: 0.25 })), o);
  }
  rasgueo(acorde, o = {}) {
    const notas = notasDeAcorde(acorde).map((midi, cuerda) => (midi == null ? null : { midi, cuerda })).filter(Boolean);
    const t = Math.max(o.en ?? this.ahora, this.ahora);
    notas.forEach((n, k) => this.nota(n.midi, { ...o, en: t + k * (o.separa ?? 0.012), cuerda: n.cuerda, gan: o.gan ?? 0.8 }));
  }
  // Rasgueo de una lista de notas: [{ midi, cuerda }] de grave a agudo
  rasgueoMidis(notas, o = {}) {
    const t = Math.max(o.en ?? this.ahora, this.ahora);
    notas.forEach((n, k) => this.nota(n.midi, { ...o, en: t + k * (o.separa ?? 0.012), cuerda: n.cuerda, gan: o.gan ?? 0.8 }));
  }
  // Clic agudo (7500 Hz): el detector de golpes no lo oye aunque salga por el parlante
  clic(en, acento) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.value = FREC_CLIC;
    g.gain.setValueAtTime(0, en); g.gain.linearRampToValueAtTime(acento ? 0.5 : 0.28, en + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, en + 0.03);
    o.connect(g); g.connect(this.busRef); o.start(en); o.stop(en + 0.04);
    this.vivas.add(o); o.onended = () => this.vivas.delete(o);
  }
  callar() {
    this.vivas.forEach(s => { try { s.onended = null; s.stop(); s.disconnect(); } catch {} });
    this.vivas.clear(); this.voces = {};
  }
}
