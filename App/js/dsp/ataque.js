// Detector de ataques (el momento en que se pulsa o se rasguea).
// Usa el «flujo espectral»: cuánto crece el espectro de un instante al siguiente, en escala logarítmica.
// Una cuerda que vuelve a sonar trae armónicos agudos que ya se habían apagado, aunque el volumen total
// casi no cambie (rasgueo rápido abajo-arriba). Cada bin se compara con el máximo de sus vecinos dos
// cuadros atrás, así un bend o un vibrato no cuentan como golpe nuevo. Solo mira hasta 5 kHz: el clic
// del metrónomo (7500 Hz) queda fuera. La energía entre 1500 y 3000 Hz sirve de piso de ruido.
import { espectro } from './fft.js';

function filtro(sr, fc, tipo, q = 0.707) {
  const w = 2 * Math.PI * fc / sr, c = Math.cos(w), a = Math.sin(w) / (2 * q), a0 = 1 + a;
  const b0 = (tipo === 'bajos' ? (1 - c) / 2 : (1 + c) / 2) / a0, b1 = (tipo === 'bajos' ? 1 - c : -(1 + c)) / a0;
  const a1 = -2 * c / a0, a2 = (1 - a) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x => { const y = b0 * x + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
}
const N = 1024;

export class DetectorDeAtaques {
  constructor(sr, o = {}) {
    this.sr = sr;
    this.salto = o.salto ?? 256;                      // ~5 ms
    this.refractario = Math.round((o.refractario ?? 0.09) * sr);
    this.piso = o.piso ?? 2e-7;                       // energía mínima en la banda; se ajusta en la prueba de sonido
    this.delta = o.delta ?? 5;                      // flujo mínimo absoluto
    this.kappa = o.kappa ?? 2.0;                      // cuántas veces el flujo medio reciente
    this.adelanto = o.adelanto ?? N / 2;              // del final de la ventana al momento del golpe
    this.filtros = [filtro(sr, 1500, 'altos'), filtro(sr, 1500, 'altos'), ...[1, 2, 3, 4, 5, 6].map(() => filtro(sr, 3000, 'bajos'))];
    const hz = sr / N;
    this.k1 = Math.max(2, Math.round(80 / hz)); this.k2 = Math.round(5000 / hz);
    this.buf = new Float32Array(N); this.v = new Float32Array(N); this.pos = 0; this.lleno = 0;
    this.prev = [null, null];                         // espectros log de los dos cuadros anteriores
    this.flujos = [];                                 // historial para el umbral adaptable
    this.cand = null;                                 // cuadro anterior que podría ser un pico
    this.memoria = Math.round(0.3 * sr / this.salto);
    this.acum = 0; this.n = 0; this.ultimo = -1e12; this.eAnt = 0;
    this.medida = null;                               // { suma, cuenta, max } mientras se mide el ruido
    this.traza = null;                                // para diagnóstico: [{ fin, flujo, umbral, e }]
  }
  // x: muestras; inicio: número de cuadro de la primera. Devuelve [{ cuadro, fuerza }]
  empujar(x, inicio) {
    const salida = [];
    for (let i = 0; i < x.length; i++) {
      const s = x[i];
      this.buf[this.pos] = s; this.pos = (this.pos + 1) % N; if (this.lleno < N) this.lleno++;
      let v = s;
      for (const f of this.filtros) v = f(v);
      this.acum += v * v;
      if (++this.n === this.salto) {
        const e = this.acum / this.salto; this.acum = 0; this.n = 0;
        if (this.medida) { this.medida.suma += e; this.medida.cuenta++; if (e > this.medida.max) this.medida.max = e; }
        this.cuadro(inicio + i + 1, e, salida);
      }
    }
    return salida;
  }
  cuadro(fin, e, salida) {
    const v = this.v;
    for (let j = 0; j < N; j++) v[j] = this.buf[(this.pos + j) % N];
    const mag = espectro(v, N), L = new Float32Array(this.k2 + 2);
    for (let k = this.k1 - 1; k <= this.k2 + 1; k++) L[k] = Math.log10(1 + 2000 * mag[k]);
    const ref = this.prev[0];
    let flujo = 0;
    if (ref) for (let k = this.k1; k <= this.k2; k++) {
      const d = L[k] - Math.max(ref[k - 1], ref[k], ref[k + 1]);
      if (d > 0) flujo += d;
    }
    this.prev = [this.prev[1], L];
    // El cuadro anterior es un golpe si su flujo fue un pico y superó el umbral
    const c = this.cand;
    if (c && c.flujo >= flujo && c.flujo > c.umbral && c.e > this.piso && c.fin - this.ultimo > this.refractario) {
      salida.push({ cuadro: c.fin - this.adelanto, fuerza: c.flujo });
      this.ultimo = c.fin;
    }
    // Umbral adaptable: media del flujo reciente, sin los 3 cuadros más nuevos
    const h = this.flujos, hasta = Math.max(0, h.length - 3);
    let suma = 0; for (let j = 0; j < hasta; j++) suma += h[j];
    const umbral = hasta < 20 ? Infinity : Math.max(this.delta, this.kappa * suma / hasta);   // 100 ms para conocer el ruido
    const subio = flujo > (h.length ? h[h.length - 1] : 0);
    this.cand = this.lleno >= N && ref && subio ? { fin, flujo, umbral, e: Math.max(e, this.eAnt) } : null;
    this.traza?.push({ fin, flujo, umbral, e });
    this.eAnt = e;
    h.push(flujo); if (h.length > this.memoria) h.shift();
  }
  medirRuido() { this.medida = { suma: 0, cuenta: 0, max: 0 }; }
  finMedida() { const m = this.medida; this.medida = null; return m && m.cuenta ? { media: m.suma / m.cuenta, max: m.max } : null; }
}
