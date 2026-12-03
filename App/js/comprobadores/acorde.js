// Comprobador Acorde: el estudiante toca el acorde cuerda por cuerda, despacio, y se
// comprueba que cada cuerda nueva suene con su nota. Lo usa el desafío 1.6.
import { notasDeAcorde, nombreNota } from '../dsp/notas.js';
import { notaNueva } from '../dsp/nota-nueva.js';
import { N_FFT } from '../motor/nucleo.js';

export class ComprobadorAcorde {
  // cfg: { acordes: ['Em','Am'], racha: 4, pausa: 2.5 (s), modo: 'validar' | 'practica', energiaMin, purezaMin }
  constructor(motor, cfg, alCambiar) {
    this.m = motor; this.cfg = cfg; this.alCambiar = alCambiar || (() => {});
    this.e = { acorde: null, cuerdas: [], i: 0, racha: 0, meta: cfg.racha ?? 4, fallos: 0, limpios: 0, pausaHasta: 0, ultimo: null, terminado: false, resultado: null };
    this.pos = 0; this.vistos = [];
  }
  iniciar() {
    this.m.emitir('reto', { comprobador: 'acorde', cfg: this.cfg, cuadro0: this.m.fin });
    this.preparar(this.m.fin + 0.3 * this.m.sr);
    this.quitar = this.m.on('ataque', a => this.alAtaque(a));
    this.alCambiar(this.e);
  }
  detener() { this.quitar?.(); this.e.terminado = true; }
  preparar(desde) {
    const k = this.cfg.acordes[this.pos % this.cfg.acordes.length], e = this.e;
    e.acorde = k; e.i = 0; e.ultimo = null; e.pausaHasta = desde;
    e.cuerdas = notasDeAcorde(k).map((midi, cuerda) => (midi == null ? null : { cuerda, midi, estado: 'pendiente', sono: null })).filter(Boolean);
    this.limpio = true;
  }
  alAtaque(a) {
    if (this.e.terminado || a.cuadro < this.e.pausaHasta) return;
    this.vistos.push(a.cuadro); if (this.vistos.length > 40) this.vistos.shift();
    this.m.en(a.cuadro + 0.37 * this.m.sr, () => this.analizar(a));
  }
  analizar(a) {
    const e = this.e, sr = this.m.sr, c = this.cfg;
    if (e.terminado || a.cuadro < e.pausaHasta) return;
    const esperada = e.cuerdas[e.i];
    if (!esperada) return;
    const iniPost = a.cuadro + 0.04 * sr;
    let finPost = iniPost + 0.30 * sr;
    const sig = this.vistos.find(q => q > a.cuadro);
    if (sig && sig - 0.01 * sr < finPost) finPost = sig - 0.01 * sr;
    if (finPost - iniPost < 0.12 * sr) { e.ultimo = { estado: 'rapido' }; return this.alCambiar(e); }
    const antes = this.m.espectro(a.cuadro - 0.02 * sr, 0.30 * sr);
    const despues = this.m.espectro(finPost, finPost - iniPost);
    const r = notaNueva(antes, despues, sr, N_FFT);
    let estado;
    if (r.midi == null || r.energia < (c.energiaMin ?? 0.004) || r.pureza < (c.purezaMin ?? 0.45)) estado = 'apagada';
    else if (r.midi === esperada.midi) estado = 'ok';
    else estado = 'otra';
    e.ultimo = { estado, cuerda: esperada.cuerda, sono: r.midi, nombre: r.midi != null ? nombreNota(r.midi) : null, medida: r };
    esperada.estado = estado; esperada.sono = r.midi;
    if (estado === 'ok') { e.i++; if (e.i >= e.cuerdas.length) return this.acordeCompleto(); }
    else this.limpio = false;
    this.alCambiar(e);
  }
  acordeCompleto() {
    const e = this.e, c = this.cfg;
    if (this.limpio) { e.racha++; e.limpios++; this.pos++; } else { e.racha = 0; e.fallos++; }
    const aviso = { estado: this.limpio ? 'acorde-limpio' : 'acorde-repetir', acorde: e.acorde };
    e.ultimo = aviso;
    if (c.modo !== 'practica' && e.racha >= e.meta) {
      e.terminado = true;
      e.resultado = { aprobado: true, puas: e.fallos === 0 ? 3 : e.fallos === 1 ? 2 : 1, fallos: e.fallos };
      this.quitar?.();
      return this.alCambiar(e);
    }
    const anterior = e.cuerdas;
    this.preparar(this.m.fin + (c.pausa ?? 2.5) * this.m.sr);
    e.anterior = anterior; e.ultimo = aviso;
    this.alCambiar(e);
  }
}
