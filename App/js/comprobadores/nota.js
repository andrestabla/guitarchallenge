// Comprobador Nota: notas sueltas afinadas y sostenidas (afinar, ubicar notas en el diapasón).
import { midiAFrec, frecAMidi, centsEntre, nombreNota, leerNotas } from '../dsp/notas.js';

export class ComprobadorNota {
  // cfg: { notas: '6-0 5-0 …' | objetivos: [midi…], tolerancia (cents), sostenido (s), modo: 'secuencia' | 'libre', puas }
  constructor(motor, cfg, alCambiar) {
    const objetivos = cfg.objetivos ?? leerNotas(cfg.notas).filter(n => !n.silencio).map(n => n.midi);
    cfg = { tolerancia: 20, sostenido: 1, modo: 'secuencia', ...cfg, objetivos };
    this.m = motor; this.cfg = cfg; this.alCambiar = alCambiar || (() => {});
    this.e = { idx: 0, cents: null, lejos: null, sosten: 0, hechas: cfg.objetivos.map(() => null), tiempo: 0, terminado: false, resultado: null };
  }
  iniciar() {
    this.m.emitir('reto', { comprobador: 'nota', cfg: this.cfg, cuadro0: this.m.fin });
    this.t0 = this.m.fin; this.ultimaValida = -1e12; this.reiniciarSosten();
    this.quitar = this.m.on('altura', p => this.alAltura(p));
    this.alCambiar(this.e);
  }
  detener() { this.quitar?.(); }
  reiniciarSosten() { this.cuadrosOk = 0; this.muestras = []; this.historia = []; this.e.sosten = 0; }

  alAltura(p) {
    const e = this.e, sr = this.m.sr, c = this.cfg;
    if (e.terminado) return;
    e.tiempo = (p.cuadro - this.t0) / sr;
    if (!p.frec || p.claridad < 0.82) {
      if (p.cuadro - this.ultimaValida > 0.3 * sr) { e.cents = null; e.lejos = null; this.reiniciarSosten(); }
      return this.alCambiar(e);
    }
    this.ultimaValida = p.cuadro;
    if (c.modo === 'libre') {
      let mejor = 0;
      c.objetivos.forEach((m, i) => { if (Math.abs(centsEntre(p.frec, midiAFrec(m))) < Math.abs(centsEntre(p.frec, midiAFrec(c.objetivos[mejor])))) mejor = i; });
      if (mejor !== e.idx) { e.idx = mejor; this.reiniciarSosten(); }
    }
    const cents = centsEntre(p.frec, midiAFrec(c.objetivos[e.idx]));
    if (Math.abs(cents) > 250) {
      e.cents = null; e.lejos = nombreNota(frecAMidi(p.frec)); this.reiniciarSosten();
      return this.alCambiar(e);
    }
    e.lejos = null;
    this.historia.push(cents); if (this.historia.length > 3) this.historia.shift();
    const med = [...this.historia].sort((a, b) => a - b)[this.historia.length >> 1];
    e.cents = med;
    if (Math.abs(med) <= c.tolerancia) { this.cuadrosOk += this.m.saltoAltura; this.muestras.push(med); }
    else { this.cuadrosOk = 0; this.muestras = []; }
    e.sosten = Math.min(1, this.cuadrosOk / (c.sostenido * sr));
    if (e.sosten >= 1) {
      e.hechas[e.idx] = { cents: this.muestras.reduce((a, b) => a + b, 0) / this.muestras.length };
      this.reiniciarSosten();
      if (c.modo !== 'libre') {
        e.idx++;
        if (e.idx >= c.objetivos.length) { e.idx = c.objetivos.length - 1; return this.terminar(); }
      }
    }
    this.alCambiar(e);
  }
  terminar() {
    const e = this.e, peor = Math.max(...e.hechas.map(h => Math.abs(h.cents)));
    let puas = 1;
    if (e.tiempo <= (this.cfg.puas?.rapido ?? 90)) puas = 2;
    if (peor <= (this.cfg.puas?.fino ?? 5)) puas = 3;
    e.terminado = true;
    e.resultado = { aprobado: true, puas, tiempo: e.tiempo, peor };
    this.detener(); this.alCambiar(e);
  }
}
