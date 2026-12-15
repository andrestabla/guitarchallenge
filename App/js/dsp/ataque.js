// Detector de ataques (el momento en que se pulsa o se rasguea).
// Usa el «flujo espectral»: cuánto crece el espectro de un instante al siguiente, en escala logarítmica.
// Una cuerda que vuelve a sonar trae armónicos agudos que ya se habían apagado, aunque el volumen total
// casi no cambie (rasgueo rápido abajo-arriba). Cada bin se compara con el máximo de sus vecinos dos
// cuadros atrás, así un bend o un vibrato no cuentan como golpe nuevo. Solo mira hasta 5 kHz: el clic
// del metrónomo (7500 Hz) queda fuera. La energía entre 1500 y 3000 Hz sirve de piso de ruido.
// Nivel: la escala logarítmica depende del volumen de entrada, y hay micrófonos que entregan la guitarra 20 dB más
// baja que otros. `escala` sube lo que se oye hasta un nivel de referencia, según lo más fuerte que sonó hace poco.
// Se calcula en el mismo cuadro que se analiza (los espectros se guardan sin escalar), así el primer golpe ya cuenta.
// Repique: un golpe que llega dentro del tiempo refractario y es más fuerte que el ataque anterior. Pasa cuando el dedo se
// apoya en la cuerda y la pulsa enseguida: el apoyo se lleva el ataque. Va aparte (repique: true) y solo lo usa quien lo pide.
import { espectro } from './fft.js';

function filtro(sr, fc, tipo, q = 0.707) {
  const w = 2 * Math.PI * fc / sr, c = Math.cos(w), a = Math.sin(w) / (2 * q), a0 = 1 + a;
  const b0 = (tipo === 'bajos' ? (1 - c) / 2 : (1 + c) / 2) / a0, b1 = (tipo === 'bajos' ? 1 - c : -(1 + c)) / a0;
  const a1 = -2 * c / a0, a2 = (1 - a) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x => { const y = b0 * x + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
}
const N = 1024;
const REFERENCIA = 0.05;    // pico del espectro de un golpe de guitarra bien captado: desde ahí no se amplifica
const ESCALA_MAX = 16;      // hasta 24 dB más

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
    this.prev = [null, null];                         // espectros (sin escalar) de los dos cuadros anteriores
    this.pico = 0;                                    // lo más fuerte que sonó hace poco; se olvida en unos 8 s
    this.olvido = Math.exp(-this.salto / (8 * sr));
    this.escala = ESCALA_MAX;
    this.ultimoFlujo = 0; this.repicado = false;
    this.flujos = [];                                 // historial para el umbral adaptable
    this.cand = null;                                 // cuadro anterior que podría ser un pico
    this.memoria = Math.round(0.3 * sr / this.salto);
    this.acum = 0; this.n = 0; this.ultimo = -1e12; this.eAnt = 0;
    this.medida = null;                               // energías por cuadro, mientras se mide el ruido
    this.traza = null;                                // para diagnóstico: [{ fin, flujo, umbral, e }]
  }
  // x: muestras; inicio: número de cuadro de la primera. Devuelve [{ cuadro, fuerza, repique? }]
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
        this.medida?.push(e);
        this.cuadro(inicio + i + 1, e, salida);
      }
    }
    return salida;
  }
  cuadro(fin, e, salida) {
    const v = this.v;
    for (let j = 0; j < N; j++) v[j] = this.buf[(this.pos + j) % N];
    const mag = espectro(v, N), ref = this.prev[0];
    let alto = 0; for (let k = this.k1; k <= this.k2; k++) if (mag[k] > alto) alto = mag[k];
    this.pico = Math.max(this.pico * this.olvido, alto);
    this.escala = Math.max(1, Math.min(ESCALA_MAX, REFERENCIA / (this.pico || 1e-9)));
    const G = 2000 * this.escala;
    let flujo = 0;
    if (ref) for (let k = this.k1; k <= this.k2; k++) {
      const antes = Math.max(ref[k - 1], ref[k], ref[k + 1]);
      if (mag[k] > antes) flujo += Math.log10((1 + G * mag[k]) / (1 + G * antes));
    }
    this.prev = [this.prev[1], mag];
    // El cuadro anterior es un golpe si su flujo fue un pico y superó el umbral
    const c = this.cand;
    if (c && c.flujo >= flujo && c.flujo > c.umbral && c.e > this.piso) {
      if (c.fin - this.ultimo > this.refractario) {
        salida.push({ cuadro: c.fin - this.adelanto, fuerza: c.flujo });
        this.ultimo = c.fin; this.ultimoFlujo = c.flujo; this.repicado = false;
      } else if (!this.repicado && c.fin - this.ultimo > this.refractario * 0.4 && c.flujo > this.ultimoFlujo) {
        this.repicado = true;
        salida.push({ cuadro: c.fin - this.adelanto, fuerza: c.flujo, repique: true });
      }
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
  medirRuido() { this.medida = []; }
  // { mediana, alto (percentil 80) } del ruido, o null. Sin el máximo: un sonido suelto mientras se mide subiría el piso
  finMedida() { const m = this.medida; this.medida = null; if (!m?.length) return null; m.sort((a, b) => a - b); return { mediana: m[m.length >> 1], alto: m[Math.floor(m.length * 0.8)] }; }
}
