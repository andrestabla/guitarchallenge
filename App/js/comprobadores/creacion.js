// Comprobador Creación: graba unos compases con metrónomo y revisa requisitos medibles
// (acordes usados, ritmo, notas dentro de la escala). Lo artístico lo marca el estudiante en su lista.
import { clasesDeAcorde, clasesDeEscala, frecAMidi, ACORDES } from '../dsp/notas.js';
import { croma, compararAcordes } from '../dsp/croma.js';
import { N_FFT } from '../motor/nucleo.js';
import { medidas } from '../motor/interprete.js';
import { puasDe, margenSobre, sonidoNuevo, TRAS_ATAQUE, ROCE, conLatencia } from './comun.js';

const COMUNES = ['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'B', 'Am', 'Bm', 'Cm', 'C#m', 'Dm', 'Em', 'Fm', 'F#m', 'Gm', 'A7', 'B7', 'C7', 'D7', 'E7', 'G7', 'Am7', 'Dm7', 'Em7', 'Cmaj7', 'Fmaj7', 'Gmaj7', 'Dmaj7', 'Amaj7', 'Eb', 'Ab', 'F#7'].filter(k => k in ACORDES);

export class ComprobadorCreacion {
  // cfg: { bpm, compas, compases, requisitos: { acordesDe?, minAcordes?, escala?: { tonica, tipo }, enEscala?, ritmoMin? }, latencia }
  constructor(motor, cfg, alCambiar) {
    this.m = motor; this.cfg = cfg; this.alCambiar = alCambiar || (() => {});
    this.md = medidas(cfg); this.req = cfg.requisitos || {};
    const lista = this.req.acordesDe?.length ? this.req.acordesDe : COMUNES;
    this.candidatos = Object.fromEntries(lista.map(k => [k, clasesDeAcorde(k)]));
    this.escala = this.req.escala ? new Set(clasesDeEscala(this.req.escala.tonica, this.req.escala.tipo)) : null;
    this.e = { compases: Array.from({ length: cfg.compases }, (_, b) => ({ b, oido: null, ataques: 0 })), ataques: [], notas: [], terminado: false, resultado: null, avance: 0 };
    this.cromas = this.e.compases.map(() => new Float32Array(12));
    this.trozos = []; this.grabados = 0;
  }
  iniciar(cuadro0) {
    this.m.emitir('reto', { comprobador: 'creacion', cfg: this.cfg, cuadro0: cuadro0 ?? this.m.fin });
    this.t0 = cuadro0 ?? this.m.fin;
    conLatencia(this.m, this.cfg.latencia, this.t0, lat => { this.lat = lat; if (!this.e.terminado) this.escuchar(); });
    this.alCambiar(this.e);
  }
  escuchar() {
    const m = this.m, sr = m.sr, md = this.md;
    const desde = this.t0 + this.lat * sr, hasta = desde + this.cfg.compases * md.dBar * sr;
    this.desde = desde; this.hasta = hasta;
    const maxGrab = Math.ceil((hasta - desde) + 0.5 * sr);
    this.quitar = [
      m.on('ataque', a => {
        if (this.e.terminado || a.cuadro < desde - 0.1 * sr || a.cuadro > hasta) return;
        m.en(a.cuadro + TRAS_ATAQUE * sr, () => {                 // un roce no es un golpe: no cuenta ni a favor ni en contra
          if (this.e.terminado || sonidoNuevo(m, a.cuadro) < ROCE) return;
          // Una nota del tiempo 1 tocada un poco antes es de ese compás, no del anterior
          const t = (a.cuadro - desde) / sr, b = Math.min(this.cfg.compases - 1, Math.max(0, Math.floor((t + Math.min(0.1, md.dBar / md.L * 0.35)) / md.dBar)));
          this.e.ataques.push(t); this.e.compases[b].ataques++;
          this.alCambiar(this.e);
        });
      }),
      m.on('altura', p => {
        if (this.e.terminado || p.cuadro < desde || p.cuadro > hasta || !p.frec || p.claridad < 0.85) return;
        const midi = Math.round(frecAMidi(p.frec));
        if (midi >= 38 && midi <= 90) this.e.notas.push(midi);
      }),
      m.on('muestras', ({ x, inicio }) => {
        if (this.grabados >= maxGrab || inicio + x.length < desde) return;
        const ini = Math.max(0, desde - inicio), parte = x.slice(ini, Math.min(x.length, ini + maxGrab - this.grabados));
        this.trozos.push(parte); this.grabados += parte.length;
      })
    ];
    // Croma de cada pulso, sumada por compás
    for (let b = 0; b < this.cfg.compases; b++) for (let k = 0; k < md.pulsosPorCompas; k++) {
      const fin = desde + (b * md.dBar + (k + 0.9) * md.dBar / md.pulsosPorCompas) * sr;
      m.en(fin, () => {
        if (this.e.terminado) return;
        const cr = croma(m.espectro(fin, Math.min(0.3, md.dBar / md.pulsosPorCompas * 0.8) * sr), sr, N_FFT);
        for (let i = 0; i < 12; i++) this.cromas[b][i] += cr[i];
        this.e.avance = Math.min(1, (fin - desde) / (hasta - desde));
        if (k === md.pulsosPorCompas - 1) { this.cerrar(b); this.alCambiar(this.e); }
      });
    }
    m.en(hasta + 0.4 * sr, () => this.terminar());
  }
  detener() { this.quitar?.forEach(q => q()); this.e.terminado = true; }
  cerrar(b) {
    const c = this.e.compases[b], cr = this.cromas[b], suma = cr.reduce((x, y) => x + y, 0);
    if (c.ataques === 0 || suma <= 0) return;
    const r = compararAcordes(cr, this.candidatos);
    if (r[0].parecido >= 0.6) { c.oido = r[0].acorde; c.parecido = r[0].parecido; }
  }
  // Une los trozos grabados en un solo sonido para escucharlo
  grabacion() {
    const y = new Float32Array(this.grabados); let o = 0;
    for (const t of this.trozos) { y.set(t, o); o += t.length; }
    return y;
  }
  terminar() {
    const e = this.e, req = this.req, md = this.md;
    if (e.terminado) return;
    e.compases.forEach((_, b) => this.cerrar(b));
    const chequeos = [];
    const sonaron = e.compases.filter(c => c.ataques > 0).length;
    chequeos.push({ clave: 'toco', texto: 'Tocaste en todos los compases', valor: sonaron / e.compases.length, meta: 0.75 });
    if (req.minAcordes || req.acordesDe) {
      const distintos = new Set(e.compases.map(c => c.oido).filter(Boolean));
      const meta = req.minAcordes ?? 2;
      chequeos.push({ clave: 'acordes', texto: `Usaste al menos ${meta} acordes distintos`, valor: distintos.size / meta, meta: 1, detalle: [...distintos] });
    }
    if (req.ritmoMin != null) {
      // Ataques que caen sobre la rejilla de corcheas
      const corchea = md.dBar / md.L, tol = Math.min(0.1, corchea * 0.35);
      const enRejilla = e.ataques.filter(t => { const r = t / corchea; return Math.abs(r - Math.round(r)) * corchea <= tol; }).length;
      chequeos.push({ clave: 'ritmo', texto: 'Tus golpes cayeron a tiempo', valor: e.ataques.length ? enRejilla / e.ataques.length : 0, meta: req.ritmoMin });
    }
    if (this.escala && req.enEscala != null) {
      const dentro = e.notas.filter(n => this.escala.has(((n % 12) + 12) % 12)).length;
      chequeos.push({ clave: 'escala', texto: `Tus notas están en la escala de ${req.escala.tonica}`, valor: e.notas.length >= 8 ? dentro / e.notas.length : 0, meta: req.enEscala });
    }
    chequeos.forEach(c => { c.ok = c.valor >= c.meta; });
    const aprobado = chequeos.every(c => c.ok);
    const margen = Math.min(...chequeos.map(c => margenSobre(Math.min(1, c.valor), c.meta)));
    e.terminado = true;
    e.resultado = { aprobado, puas: puasDe(aprobado, margen), puntaje: chequeos.reduce((s, c) => s + Math.min(1, c.valor / c.meta), 0) / chequeos.length, chequeos, acordes: e.compases.map(c => c.oido), segundos: this.grabados / this.m.sr };
    this.quitar?.forEach(q => q()); this.alCambiar(e);
  }
}
