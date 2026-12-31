// Comprobador Ubicar: toca en tu guitarra la parte por la que se pregunta (una cuerda, un traste, un marcador, una clavija).
// No exige guitarra afinada: la cuerda se reconoce por su registro y el traste se mide contra la cuerda al aire.
import { sonidoNuevo, TRAS_ATAQUE, ROCE } from './comun.js';
import { AIRE, ORDINAL, midiAFrec, frecAMidi, centsEntre, leerNotas } from '../dsp/notas.js';

const CLARIDAD = 0.82, ESTABLE = 0.35, CUERDA_MAX = 230, TRASTE_MARGEN = 0.5, GIRO = 40;

// Cuerda al aire más cercana a una frecuencia: { cuerda (1..6), cents }
export function cuerdaMasCercana(frec) {
  let mejor = null;
  AIRE.forEach((m, i) => { const c = centsEntre(frec, midiAFrec(m)); if (!mejor || Math.abs(c) < Math.abs(mejor.cents)) mejor = { cuerda: 6 - i, cents: c }; });
  return mejor;
}
export const nombreCuerda = c => `la ${ORDINAL[6 - c]} cuerda`;
export const lugar = n => `${nombreCuerda(n.cuerda)}${n.traste ? `, traste ${n.traste}` : ' al aire'}`;

// Pasos de un ítem: { p, ref?: '1-0', meta: '1-5', gira?: true }
export function pasosDe(item) {
  const meta = leerNotas(item.meta)[0], ref = item.ref ? leerNotas(item.ref)[0] : null;
  if (item.gira) return [{ tipo: 'cuerda', nota: meta }, { tipo: 'gira', nota: meta }];
  return ref ? [{ tipo: 'cuerda', nota: ref, ref: true }, { tipo: 'traste', nota: meta, desde: ref }] : [{ tipo: 'cuerda', nota: meta }];
}

export class ComprobadorUbicar {
  // alIntento({ paso, ok, sono, texto }) se llama con cada nota firme que se evalúa; alCambiar(estado) con la lectura en vivo
  constructor(motor, item, { alIntento, alCambiar } = {}) {
    this.m = motor; this.item = item; this.pasos = pasosDe(item); this.alIntento = alIntento || (() => {}); this.alCambiar = alCambiar || (() => {});
    this.e = { paso: 0, frec: null, terminado: false };
  }
  iniciar() {
    this.m.emitir('reto', { comprobador: 'ubicar', item: this.item, cuadro0: this.m.fin });
    this.atacado = false; this.reiniciar();
    this.quitar = [this.m.on('altura', p => this.alAltura(p)), this.m.on('ataque', a => this.alAtaque(a))];
    this.alCambiar(this.e);
  }
  detener() { this.quitar?.forEach(q => q()); this.quitar = null; }
  reiniciar() { this.hist = []; this.firme = 0; this.dicho = false; }
  // Solo abre un intento un ataque que deja sonido nuevo: un roce haría juzgar la cuerda que todavía suena de antes
  alAtaque(a) {
    this.reiniciar(); const paso = this.e.paso;
    this.m.en(a.cuadro + TRAS_ATAQUE * this.m.sr, () => { if (!this.e.terminado && this.e.paso === paso && sonidoNuevo(this.m, a.cuadro) >= ROCE) this.atacado = true; });
  }

  alAltura(p) {
    const e = this.e, sr = this.m.sr;
    if (e.terminado) return;
    if (!p.frec || p.claridad < CLARIDAD) { e.frec = null; this.reiniciar(); return this.alCambiar(e); }
    const paso = this.pasos[e.paso];
    e.frec = p.frec;
    if (paso.tipo === 'gira') {                                          // la nota tiene que subir o bajar mientras suena
      const c = centsEntre(p.frec, this.base);
      e.giro = c;
      if (Math.abs(c) >= GIRO && Math.abs(c) < 400) { this.cerrar(paso, true, `La nota ${c > 0 ? 'subió' : 'bajó'}`); }
      return this.alCambiar(e);
    }
    // nota firme: misma altura (±35 cents) durante ESTABLE segundos, después de un golpe nuevo
    const midi = frecAMidi(p.frec);
    if (this.hist.length && Math.abs(midi - this.hist.at(-1)) > 0.35) this.reiniciar();
    this.hist.push(midi); this.firme += this.m.saltoAltura;
    this.alCambiar(e);
    if (!this.atacado || this.dicho || this.firme < ESTABLE * sr) return;
    this.dicho = true;
    const f = midiAFrec([...this.hist].sort((a, b) => a - b)[this.hist.length >> 1]);
    this.evaluar(paso, f);
  }

  evaluar(paso, f) {
    if (paso.tipo === 'cuerda') {
      const c = cuerdaMasCercana(f), ok = c.cuerda === paso.nota.cuerda && Math.abs(c.cents) <= CUERDA_MAX;
      const sono = Math.abs(c.cents) <= CUERDA_MAX ? nombreCuerda(c.cuerda) : 'una nota pisada';
      if (ok) { this.base = f; return this.cerrar(paso, true, `Sonó ${sono}`); }
      return this.alIntento({ paso: this.e.paso, ok: false, sono, texto: `Sonó ${sono}.` });
    }
    // traste: distancia en semitonos contra la cuerda al aire que tocaste antes
    const semis = centsEntre(f, this.base) / 100, pedido = paso.nota.traste - paso.desde.traste;
    if (Math.abs(semis) < TRASTE_MARGEN) return;                       // sigue sonando la cuerda al aire
    const traste = Math.round(semis) + paso.desde.traste;
    if (Math.abs(semis - pedido) <= TRASTE_MARGEN) return this.cerrar(paso, true, `Sonó el traste ${traste}`);
    this.alIntento({ paso: this.e.paso, ok: false, sono: traste > 0 ? `el traste ${traste}` : 'otra cuerda',
      texto: traste > 0 && traste <= 19 ? `Sonó el traste ${traste} de esa cuerda.` : 'Sonó otra cuerda: pisa la misma que tocaste al aire.' });
  }

  cerrar(paso, ok, texto) {
    const e = this.e;
    this.alIntento({ paso: e.paso, ok, texto, parcial: e.paso < this.pasos.length - 1 });
    e.paso++; this.atacado = paso.tipo === 'cuerda' && this.pasos[e.paso]?.tipo === 'gira'; this.reiniciar();
    if (e.paso >= this.pasos.length) { e.terminado = true; this.detener(); }
    this.alCambiar(e);
  }
}
