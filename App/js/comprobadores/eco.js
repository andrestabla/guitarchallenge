// Comprobador Eco: una pregunta que se responde tocando. Lo usan los ítems con `toca` de los retos «saber» y «oido»
// (lee el diagrama y toca la nota; escucha y repite la nota; toca el acorde que oíste).
// toca: { nota: '5-2' }                    → esa nota (guitarra afinada, ±50 cents), firme 0,35 s después de un golpe.
//                                            Con octava (por defecto en «oido»), vale la misma nota en otra octava.
//       { acorde: 'E', entre: ['E', 'Em'] } → un rasgueo; gana el acorde de `entre` que más se parece (croma).
// Mientras la aplicación toca el sonido del ítem no escucha (pausar / reanudar): el parlante no puede responder por ti.
// alIntento({ ok, nulo?, sono, texto }): ok = respuesta correcta; nulo = no se oyó una respuesta clara (no cuenta como intento).
import { sonidoNuevo, TRAS_ATAQUE, ROCE } from './comun.js';
import { leerNotas, frecAMidi, midiAFrec, nombreNota, clasesDeAcorde, ACORDES } from '../dsp/notas.js';
import { croma, compararAcordes } from '../dsp/croma.js';
import { N_FFT } from '../motor/nucleo.js';

const CLARIDAD = 0.82, ESTABLE = 0.35, PARECIDO_MIN = 0.6;

// Texto de la respuesta esperada, para la explicación y el ejemplo resuelto
export function textoToca(toca) {
  if (toca.acorde) return `${toca.acorde} (${ACORDES[toca.acorde]?.es ?? toca.acorde})`;
  const n = leerNotas(toca.nota)[0];
  return `${nombreNota(n.midi)}: ${['6.ª', '5.ª', '4.ª', '3.ª', '2.ª', '1.ª'][6 - n.cuerda]} cuerda, ${n.traste ? `traste ${n.traste}` : 'al aire'}`;
}

export class ComprobadorEco {
  constructor(motor, toca, o = {}) {
    this.m = motor; this.toca = toca; this.octava = o.octava ?? false;
    this.alIntento = o.alIntento || (() => {}); this.alCambiar = o.alCambiar || (() => {});
    this.meta = toca.nota ? leerNotas(toca.nota)[0] : null;
    this.candidatos = toca.acorde ? Object.fromEntries([...new Set([toca.acorde, ...(toca.entre ?? [])])].map(k => [k, clasesDeAcorde(k)])) : null;
    this.e = { frec: null, terminado: false, resultado: null, intentos: 0 };
    this.pausado = true; this.desde = Infinity;
  }
  // cuadro0: desde cuándo escuchar (por defecto, ya)
  iniciar(cuadro0) {
    this.quitar = [this.m.on('altura', p => this.alAltura(p)), this.m.on('ataque', a => this.alAtaque(a))];
    this.reanudar(0, cuadro0);
  }
  detener() { this.quitar?.forEach(q => q()); this.quitar = null; this.e.terminado = true; }
  pausar() { this.pausado = true; this.reiniciar(); }
  reanudar(retardo = 0.4, cuadro0) {
    this.desde = cuadro0 ?? this.m.fin + retardo * this.m.sr; this.pausado = false; this.reiniciar(); this.atacado = false;
    this.m.emitir('reto', { comprobador: 'eco', toca: this.toca, octava: this.octava, cuadro0: this.desde });
  }
  reiniciar() { this.hist = []; this.firme = 0; this.dicho = false; }
  oye(cuadro) { return !this.pausado && !this.e.terminado && cuadro >= this.desde; }

  alAtaque(a) {
    if (!this.oye(a.cuadro)) return;
    this.reiniciar();
    // Un roce no es una respuesta: si otra cuerda seguía sonando, se tomaría por lo que se acaba de tocar
    this.m.en(a.cuadro + TRAS_ATAQUE * this.m.sr, () => {
      if (!this.oye(a.cuadro) || sonidoNuevo(this.m, a.cuadro) < ROCE) return;
      this.atacado = true;
      if (!this.toca.acorde) return;
      if (a.cuadro - (this.ultimoGolpe ?? -1e12) < 0.6 * this.m.sr) return;      // la vuelta de la mano no es otro intento
      this.ultimoGolpe = a.cuadro;
      const fin = a.cuadro + 0.45 * this.m.sr;
      this.m.en(fin, () => { if (this.oye(a.cuadro)) this.evaluarAcorde(fin); });
    });
  }
  evaluarAcorde(fin) {
    const sr = this.m.sr, largo = 0.35 * sr, v = this.m.ventana(fin, largo);
    let e = 0; for (const x of v) e += x * x;
    if (Math.sqrt(e / v.length) < 2 * this.m.rmsMin) return this.responder({ ok: false, nulo: true, texto: 'No oí el acorde. Rasguea todas sus cuerdas, con decisión.' });
    const r = compararAcordes(croma(this.m.espectro(fin, largo), sr, N_FFT), this.candidatos)[0];
    if (!r || r.parecido < PARECIDO_MIN) return this.responder({ ok: false, nulo: true, texto: 'No sonó claro un acorde. Ármalo bien y rasguea otra vez.' });
    const ok = r.acorde === this.toca.acorde;
    this.responder({ ok, sono: r.acorde, texto: `Sonó ${r.acorde} (${ACORDES[r.acorde]?.es ?? r.acorde})` });
  }
  alAltura(p) {
    const e = this.e;
    if (this.toca.acorde || !this.oye(p.cuadro)) return;
    if (!p.frec || p.claridad < CLARIDAD) { e.frec = null; this.hist = []; this.firme = 0; return this.alCambiar(e); }
    e.frec = p.frec;
    const midi = frecAMidi(p.frec);
    if (this.hist.length && Math.abs(midi - this.hist.at(-1)) > 0.35) { this.hist = []; this.firme = 0; }
    this.hist.push(midi); this.firme += this.m.saltoAltura;
    this.alCambiar(e);
    if (!this.atacado || this.dicho || this.firme < ESTABLE * this.m.sr) return;
    this.dicho = true;
    const f = midiAFrec([...this.hist].sort((a, b) => a - b)[this.hist.length >> 1]), m = Math.round(frecAMidi(f)), meta = this.meta.midi;
    const ok = this.octava ? (m - meta) % 12 === 0 : m === meta;
    this.responder({ ok, sono: m, texto: `Sonó ${nombreNota(m)}` });
  }
  responder(r) {
    if (!r.nulo) { this.e.intentos++; if (r.ok || !this.e.resultado) this.e.resultado = { aprobado: r.ok }; }
    this.alIntento(r);
    this.alCambiar(this.e);
  }
}
