// Comprobador Acorde. Dos maneras de tocar:
// - cuerda por cuerda (por defecto): despacio, y se comprueba que cada cuerda nueva suene con su nota.
// - rasgueo (cfg.rasgueo): un golpe con todas las cuerdas; se separan las notas que entraron (dsp/rasgueo.js) y se
//   revisa cada cuerda que se puede comprobar sola: apagada, en otro traste, o una cuerda con X que sonó.
import { notasDeAcorde, nombreNota } from '../dsp/notas.js';
import { notaNueva } from '../dsp/nota-nueva.js';
import { N_FFT } from '../motor/nucleo.js';
import { revisarRasgueo } from '../dsp/rasgueo.js';
import { oirRasgueo, esPreparacion, sonidoNuevo, TRAS_ATAQUE, ROCE } from './comun.js';

export class ComprobadorAcorde {
  // cfg: { acordes: ['Em','Am'], racha: 4, pausa: 2.5 (s), rasgueo?: true, modo: 'validar' | 'practica', energiaMin, purezaMin }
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
    if (this.cfg.rasgueo) {
      // un rasgueo por acorde: los golpes que siguen de cerca (la vuelta de la mano, el rebote) no cuentan.
      // Un roce (la mano que se acomoda) tampoco, ni le quita el turno al rasgueo que viene enseguida.
      return this.m.en(a.cuadro + TRAS_ATAQUE * this.m.sr, () => {
        if (a.cuadro - (this.ultimoGolpe ?? -1e12) < 0.6 * this.m.sr || sonidoNuevo(this.m, a.cuadro) < ROCE) return;
        this.ultimoGolpe = a.cuadro;
        this.m.en(a.cuadro + 0.45 * this.m.sr, () => this.analizarRasgueo(a));
      });
    }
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
    if (esPreparacion(this.m, a.cuadro, sig)) return;        // el dedo o la púa se apoyó antes de pulsar: no es un intento
    if (sig && sig - 0.01 * sr < finPost) finPost = sig - 0.01 * sr;
    if (finPost - iniPost < 0.12 * sr) { e.ultimo = { estado: 'rapido' }; return this.alCambiar(e); }
    const antes = this.m.espectro(a.cuadro - 0.02 * sr, 0.30 * sr);
    const despues = this.m.espectro(finPost, finPost - iniPost);
    const r = notaNueva(antes, despues, sr, N_FFT);
    let estado;
    if (r.midi == null || r.energia < (c.energiaMin ?? 0.004) / this.m.ataques.escala || r.pureza < (c.purezaMin ?? 0.45)) estado = 'apagada';
    else if (r.midi === esperada.midi) estado = 'ok';
    else estado = 'otra';
    e.ultimo = { estado, cuerda: esperada.cuerda, sono: r.midi, nombre: r.midi != null ? nombreNota(r.midi) : null, medida: r };
    esperada.estado = estado; esperada.sono = r.midi;
    if (estado === 'ok') { e.i++; if (e.i >= e.cuerdas.length) return this.acordeCompleto(); }
    else this.limpio = false;
    this.alCambiar(e);
  }
  analizarRasgueo(a) {
    const e = this.e, sr = this.m.sr;
    if (e.terminado || a.cuadro < e.pausaHasta) return;
    const r = oirRasgueo(this.m, a.cuadro, this.vistos.find(q => q > a.cuadro + 0.15 * sr));
    if (r.rapido) { e.ultimo = { estado: 'rapido-rasgueo' }; return this.alCambiar(e); }
    if (r.energia < (this.cfg.energiaMin ?? 0.004) / this.m.ataques.escala) return;
    const rv = revisarRasgueo(r.notas, e.acorde);
    e.cuerdas = rv.cuerdas.map(c => ({ ...c, sono: c.sono ?? null }));
    this.limpio = rv.limpio;
    this.acordeCompleto(rv.cuerdas.filter(c => c.estado !== 'ok'));
  }
  acordeCompleto(problemas = null) {
    const e = this.e, c = this.cfg;
    if (this.limpio) { e.racha++; e.limpios++; this.pos++; } else { e.racha = 0; e.fallos++; }
    const aviso = { estado: this.limpio ? 'acorde-limpio' : problemas ? 'rasgueo-sucio' : 'acorde-repetir', acorde: e.acorde, problemas };
    e.ultimo = aviso;
    if (c.modo !== 'practica' && e.racha >= e.meta) {
      e.terminado = true;
      e.resultado = { aprobado: true, puas: e.fallos === 0 ? 3 : e.fallos === 1 ? 2 : 1, fallos: e.fallos };
      this.quitar?.();
      return this.alCambiar(e);
    }
    const anterior = e.cuerdas;
    this.preparar(this.m.fin + (c.pausa ?? (c.rasgueo ? 2 : 2.5)) * this.m.sr);
    e.anterior = anterior; e.ultimo = aviso;
    this.alCambiar(e);
  }
}
