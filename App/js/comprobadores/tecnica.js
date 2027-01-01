// Comprobador Técnica: bend, vibrato, ligado (hammer-on y pull-off), slide, palm mute y armónicos.
// Sigue la altura de la nota en el tiempo y la compara con la forma que debe tener cada técnica.
import { leerNotas, frecAMidi } from '../dsp/notas.js';
import { midiArmonico } from '../motor/interprete.js';
import { puasDe } from './comun.js';

const mediana = v => { const s = [...v].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : null; };

export class ComprobadorTecnica {
  // cfg: { tipo, desde, hasta, repeticiones }
  constructor(motor, cfg, alCambiar) {
    this.m = motor; this.cfg = cfg; this.alCambiar = alCambiar || (() => {});
    const d = leerNotas(cfg.desde)[0], h = cfg.hasta ? leerNotas(cfg.hasta)[0] : null;
    this.base = cfg.tipo === 'armonico' ? midiArmonico(d.cuerda, d.traste) : d.midi;
    this.meta = h ? h.midi : null;
    this.e = { tipo: cfg.tipo, base: this.base, meta: this.meta, pista: [], exitos: 0, intentos: 0, meta_n: cfg.repeticiones ?? 3, ultimo: null, terminado: false, resultado: null };
    this.intento = null;
  }
  iniciar() {
    this.m.emitir('reto', { comprobador: 'tecnica', cfg: this.cfg, cuadro0: this.m.fin });
    const m = this.m, sr = m.sr;
    this.saltoPrevio = m.saltoAltura; m.saltoAltura = 1024;
    this.quitar = [
      m.on('altura', p => this.alAltura(p)),
      m.on('nivel', n => { if (this.intento) this.intento.niveles.push({ t: n.cuadro / sr, rms: n.rms }); }),
      m.on('ataque', a => this.alAtaque(a))
    ];
    this.alCambiar(this.e);
  }
  detener() { this.quitar?.forEach(q => q()); this.m.saltoAltura = this.saltoPrevio ?? 2048; this.e.terminado = true; }
  nuevo(t) { this.intento = { t0: t, puntos: [], niveles: [], ataques: [t], silencio: 0 }; }
  alAtaque(a) {
    if (this.e.terminado) return;
    const t = a.cuadro / this.m.sr, porNota = this.cfg.tipo === 'palm' || this.cfg.tipo === 'armonico' || this.cfg.tipo === 'bend' || this.cfg.tipo === 'vibrato';
    if (this.intento && (porNota || t - this.intento.t0 > 1)) this.cerrar();
    if (!this.intento) this.nuevo(t); else this.intento.ataques.push(t);
  }
  alAltura(p) {
    if (this.e.terminado) return;
    const t = p.cuadro / this.m.sr, midi = p.frec && p.claridad >= 0.75 ? frecAMidi(p.frec) : null;
    this.e.pista.push({ t, midi }); if (this.e.pista.length > 160) this.e.pista.shift();
    // Un armónico casi no tiene ataque: también empieza un intento cuando aparece una nota tras el silencio
    if (!this.intento && midi != null && this.previo == null) this.nuevo(t);
    this.previo = midi;
    const it = this.intento;
    if (it) {
      it.puntos.push({ t: t - it.t0, midi });
      if (midi == null) it.silencio += 1024 / this.m.sr; else it.silencio = 0;
      if (it.silencio > 0.3 || t - it.t0 > 3.2) this.cerrar();
    }
    this.alCambiar(this.e);
  }
  cerrar() {
    const it = this.intento; this.intento = null;
    if (!it) return;
    const pts = it.puntos.filter(p => p.midi != null);
    if (pts.length < 4) return;                    // un golpe sin nota: no cuenta como intento
    const r = this.evaluar(pts, it);
    this.e.intentos++;
    if (r.ok) this.e.exitos++;
    this.e.ultimo = r;
    if (this.e.exitos >= this.e.meta_n) this.terminar();
    this.alCambiar(this.e);
  }
  evaluar(pts, it) {
    const b = this.base, h = this.meta, cerca = (m, ref, tol) => Math.abs(m - ref) <= tol;
    const inicio = mediana(pts.filter(p => p.t < 0.18).map(p => p.midi)) ?? pts[0].midi;
    const sostenido = (ref, tol) => { let mejor = 0, ini = null; for (const p of pts) { if (cerca(p.midi, ref, tol)) { if (ini == null) ini = p.t; mejor = Math.max(mejor, p.t - ini); } else ini = null; } return mejor; };
    switch (this.cfg.tipo) {
      case 'bend': {
        if (!cerca(inicio, b, 0.6)) return { ok: false, motivo: 'empieza', cents: Math.round((inicio - b) * 100) };
        const max = Math.max(...pts.map(p => p.midi)), falta = Math.round((h - max) * 100);
        if (falta > 30) return { ok: false, motivo: 'corto', cents: falta };
        if (max - h > 0.45) return { ok: false, motivo: 'largo', cents: Math.round((max - h) * 100) };
        if (sostenido(h, 0.3) < 0.2) return { ok: false, motivo: 'sostener' };
        return { ok: true, cents: -falta };
      }
      case 'vibrato': {
        const cerca1 = pts.filter(p => cerca(p.midi, b, 1));
        const dur = cerca1.length ? cerca1.at(-1).t - cerca1[0].t : 0;
        if (!cerca(inicio, b, 0.6)) return { ok: false, motivo: 'empieza', cents: Math.round((inicio - b) * 100) };
        if (dur < 0.9) return { ok: false, motivo: 'corto-tiempo' };
        const v = cerca1.map(p => p.midi), media = (i) => { let s = 0, n = 0; for (let j = Math.max(0, i - 6); j <= Math.min(v.length - 1, i + 6); j++) { s += v[j]; n++; } return s / n; };
        const dev = v.map((x, i) => (x - media(i)) * 100).slice(4, -4);
        if (dev.length < 8) return { ok: false, motivo: 'corto-tiempo' };
        const ord = [...dev].sort((a, c) => a - c), amp = ord[Math.floor(ord.length * 0.95)] - ord[Math.floor(ord.length * 0.05)];
        let cruces = 0; for (let i = 1; i < dev.length; i++) if (Math.sign(dev[i]) !== Math.sign(dev[i - 1])) cruces++;
        const vel = cruces / 2 / (dev.length * 1024 / this.m.sr);
        if (amp < 18) return { ok: false, motivo: 'poco', cents: Math.round(amp) };
        if (amp > 140) return { ok: false, motivo: 'mucho', cents: Math.round(amp) };
        if (vel < 2.5 || vel > 10) return { ok: false, motivo: 'velocidad', hz: vel };
        return { ok: true, cents: Math.round(amp), hz: vel };
      }
      case 'ligado': case 'slide': {
        // Al volver a empezar, la nota de llegada del intento anterior puede seguir sonando un instante (o volver con el eco): ese resto no cuenta
        const sale = pts.findIndex(p => cerca(p.midi, b, 0.4));
        if (sale > 0 && pts[sale].t < 0.3) pts = pts.slice(sale);
        const tA = sostenido(b, 0.4), tB = sostenido(h, 0.4);
        if (tA < 0.06) return { ok: false, motivo: 'empieza', cents: Math.round((inicio - b) * 100) };
        if (tB < 0.12) return { ok: false, motivo: 'llega' };
        const iB = pts.findIndex(p => cerca(p.midi, h, 0.4)), iA = pts.findIndex(p => cerca(p.midi, b, 0.4));
        if (iB < iA) return { ok: false, motivo: 'orden' };
        if (this.cfg.tipo === 'slide' && Math.abs(h - b) >= 2) {
          const entre = pts.slice(iA, iB).some(p => (p.midi - Math.min(b, h)) > 0.5 && (Math.max(b, h) - p.midi) > 0.5);
          if (!entre) return { ok: false, motivo: 'salto' };
        }
        return { ok: true };
      }
      case 'palm': {
        if (!cerca(inicio, b, 0.6)) return { ok: false, motivo: 'empieza', cents: Math.round((inicio - b) * 100) };
        const nv = it.niveles, t0 = it.t0, pico = Math.max(...nv.filter(n => n.t - t0 < 0.12).map(n => n.rms), 0);
        const luego = nv.filter(n => n.t - t0 > 0.25 && n.t - t0 < 0.35).map(n => n.rms);
        if (!pico || !luego.length) return { ok: false, motivo: 'corto-tiempo' };
        const caida = Math.max(...luego) / pico;
        return caida < 0.35 ? { ok: true } : { ok: false, motivo: 'suena', caida };
      }
      case 'armonico': {
        if (sostenido(b, 0.4) >= 0.3) return { ok: true };
        return { ok: false, motivo: cerca(inicio, b - 12, 0.5) || cerca(inicio, b - 19, 0.5) || cerca(inicio, b - 24, 0.5) ? 'pisada' : 'otra', cents: Math.round((inicio - b) * 100) };
      }
    }
    return { ok: false, motivo: 'otra' };
  }
  terminar() {
    const e = this.e, fallos = e.intentos - e.exitos;
    e.terminado = true;
    e.resultado = { aprobado: true, puas: puasDe(true, fallos === 0 ? 1 : fallos <= 2 ? 0.5 : 0), puntaje: e.exitos / e.intentos, exitos: e.exitos, intentos: e.intentos };
    this.quitar?.forEach(q => q()); this.m.saltoAltura = this.saltoPrevio ?? 2048;
  }
}
