// Comprobador Melodía: punteo, escalas, arpegios y riffs. Cada ataque se analiza para saber qué nota entró.
// Con bpm: cada nota tiene su momento y se mide si llegó a tiempo. Sin bpm: solo cuenta el orden.
// Sin bpm, si una nota no se reconoce pero las dos siguientes llegan bien, esa queda como error y el reto sigue desde ahí.
// Un roce justo antes de otro ataque (el dedo que se apoya) no gasta un intento ni marca la nota como equivocada.
import { nombreNota } from '../dsp/notas.js';
import { notasConTiempo } from '../motor/interprete.js';
import { oirNota, mismaNota, puasDe, margenSobre, Ataques, esPreparacion, conLatencia } from './comun.js';

export class ComprobadorMelodia {
  // cfg: { notas, bpm|null, tolerancia, umbral, repeticiones, latencia }
  constructor(motor, cfg, alCambiar) {
    this.m = motor; this.cfg = cfg; this.alCambiar = alCambiar || (() => {});
    const { notas, duracion } = notasConTiempo(cfg);
    this.duracion = duracion; this.conTiempo = cfg.bpm != null;
    this.e = { notas: notas.map((n, k) => ({ ...n, k, estado: 'pendiente', oida: null, error: null, intentos: 0 })), i: 0, ultimo: null, terminado: false, resultado: null };
    this.ataques = new Ataques();
  }
  iniciar(cuadro0) {
    this.m.emitir('reto', { comprobador: 'melodia', cfg: this.cfg, cuadro0: cuadro0 ?? this.m.fin });
    const sr = this.m.sr;
    this.t0 = cuadro0 ?? this.m.fin; this.tol = this.cfg.tolerancia ?? 0.12;
    this.quitar = this.m.on('ataque', a => this.alAtaque(a));
    if (!this.conTiempo) this.lat = 0;
    else conLatencia(this.m, this.cfg.latencia, this.t0, lat => {
      this.lat = lat;
      if (this.e.terminado) return;
      this.e.notas.forEach(n => this.m.en(this.t0 + (n.t + this.tol + this.lat + 0.45) * sr, () => {
        if (this.e.terminado) return;
        if (n.estado === 'pendiente') { n.estado = 'falta'; this.alCambiar(this.e); }
      }));
      this.m.en(this.t0 + (this.duracion + this.lat + 1) * sr, () => this.terminar());
    });
    this.alCambiar(this.e);
  }
  detener() { this.quitar?.(); this.e.terminado = true; }
  alAtaque(a) {
    if (this.e.terminado || this.lat == null) return;          // todavía en la cuenta atrás
    this.ataques.sumar(a.cuadro);
    this.m.en(a.cuadro + 0.34 * this.m.sr, () => this.analizar(a));
  }
  analizar(a) {
    const e = this.e, sr = this.m.sr;
    if (e.terminado) return;
    const sig = this.ataques.despues(a.cuadro);
    if (esPreparacion(this.m, a.cuadro, sig)) return;        // el dedo o la púa se apoyó antes de pulsar: no es un intento
    const r = oirNota(this.m, a.cuadro, sig, { energiaMin: 0.003, purezaMin: 0.4 });
    if (r.rapido) return;
    if (!this.conTiempo) {
      const n = e.notas[e.i];
      if (!n) return;
      n.intentos++;
      const es = (x, midi) => x && midi != null && x.midis.some(m => mismaNota(midi, m)), oida = r.limpia ? r.midi : null, antes = this.anterior;
      this.anterior = null;
      if (r.limpia && n.midis.some(m => mismaNota(r.midi, m))) {
        n.estado = 'ok'; n.oida = r.midi; e.ultimo = { estado: 'ok', k: n.k }; e.i++;
        if (e.i >= e.notas.length) return this.terminar();
      } else if (es(e.notas[e.i + 1], antes) && es(e.notas[e.i + 2], oida)) {   // quien toca ya siguió: no se queda esperando la nota perdida
        n.estado = 'otra';
        [antes, oida].forEach((midi, j) => Object.assign(e.notas[e.i + 1 + j], { estado: 'ok', oida: midi, intentos: 1 }));
        e.ultimo = { estado: 'ok', k: n.k + 2 }; e.i += 3;
        if (e.i >= e.notas.length) return this.terminar();
      } else {
        this.anterior = oida;
        n.estado = 'otra'; n.oida = r.limpia ? r.midi : null;
        e.ultimo = { estado: r.limpia ? 'otra' : 'apagada', k: n.k, nombre: r.limpia ? nombreNota(r.midi) : null };
      }
      return this.alCambiar(e);
    }
    // Con tiempo: la nota esperada más cercana que siga pendiente
    const t = (a.cuadro - this.t0) / sr - this.lat;
    let mejor = null, dist = Infinity;
    for (const n of e.notas) { if (n.estado === 'ok' || n.estado === 'destiempo') continue; const d = Math.abs(t - n.t); if (d < dist) { dist = d; mejor = n; } }
    const ventana = Math.max(this.tol * 2.5, 0.2);
    if (!mejor || dist > ventana) return;
    const bien = r.limpia && mejor.midis.some(m => mismaNota(r.midi, m));
    mejor.oida = r.limpia ? r.midi : null; mejor.error = t - mejor.t;
    if (bien) mejor.estado = dist <= this.tol ? 'ok' : 'destiempo';
    else if (mejor.estado === 'pendiente') mejor.estado = 'otra';
    e.ultimo = { estado: mejor.estado, k: mejor.k, nombre: r.limpia ? nombreNota(r.midi) : null };
    this.alCambiar(e);
  }
  terminar() {
    const e = this.e;
    if (e.terminado) return;
    e.notas.forEach(n => { if (n.estado === 'pendiente') n.estado = 'falta'; });
    const total = e.notas.length;
    let puntaje;
    if (this.conTiempo) puntaje = e.notas.reduce((s, n) => s + (n.estado === 'ok' ? 1 : n.estado === 'destiempo' ? 0.5 : 0), 0) / total;
    else puntaje = e.notas.filter(n => n.estado === 'ok' && n.intentos === 1).length / total;
    const u = this.cfg.umbral ?? 0.85, aprobado = puntaje >= u;
    const a = e.notas.filter(n => n.estado === 'ok' && n.error != null);
    const sesgo = a.length ? a.reduce((s, n) => s + n.error, 0) / a.length : 0;
    e.terminado = true;
    e.resultado = {
      aprobado, puas: puasDe(aprobado, margenSobre(puntaje, u)), puntaje, total,
      ok: e.notas.filter(n => n.estado === 'ok').length, destiempo: e.notas.filter(n => n.estado === 'destiempo').length,
      otras: e.notas.filter(n => n.estado === 'otra').length, faltan: e.notas.filter(n => n.estado === 'falta').length,
      repetidas: e.notas.filter(n => n.intentos > 1).length, sesgo, conTiempo: this.conTiempo
    };
    this.quitar?.(); this.alCambiar(e);
  }
}
