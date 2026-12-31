// Núcleo del motor: recibe el sonido por trozos, guarda los últimos segundos y avisa de
// ataques, repiques (ver dsp/ataque.js), alturas y nivel. No toca el navegador, así que también corre en las pruebas.
// Los comprobadores emiten además 'reto' al empezar ({ comprobador, cfg | item, cuadro0 }): lo usan las tomas de calibración.
import { DetectorDeAtaques } from '../dsp/ataque.js';
import { yin } from '../dsp/yin.js';
import { espectro } from '../dsp/fft.js';

export const N_FFT = 16384;

export class Motor {
  constructor(sr) {
    this.sr = sr;
    this.tam = 1 << Math.ceil(Math.log2(sr * 3));
    this.anillo = new Float32Array(this.tam);
    this.fin = 0;                       // cuadro siguiente al último recibido
    this.ataques = new DetectorDeAtaques(sr);
    this.oyentes = {};
    this.tareas = [];
    this.saltoAltura = 2048;
    this.acumAltura = 0;
    this.rmsMin = 0.002;                // se ajusta en la prueba de sonido
    this.ruido = 0;
  }
  on(evento, fn) { (this.oyentes[evento] ??= new Set()).add(fn); return () => this.oyentes[evento].delete(fn); }
  emitir(evento, dato) { this.oyentes[evento]?.forEach(fn => fn(dato)); }
  // Ejecuta fn cuando haya llegado el sonido hasta ese cuadro
  en(cuadro, fn) { this.tareas.push({ cuadro, fn }); }

  empujar(x, inicio) {
    const T = this.tam;
    let e = 0;
    for (let i = 0; i < x.length; i++) { this.anillo[(((inicio + i) % T) + T) % T] = x[i]; e += x[i] * x[i]; }
    this.fin = inicio + x.length;
    if (this.oyentes.muestras?.size) this.emitir('muestras', { x, inicio });   // solo para grabar (Creación)
    for (const a of this.ataques.empujar(x, inicio)) this.emitir(a.repique ? 'repique' : 'ataque', a);
    this.emitir('nivel', { cuadro: this.fin, rms: Math.sqrt(e / x.length) });
    this.acumAltura += x.length;
    if (this.acumAltura >= this.saltoAltura) {
      this.acumAltura = 0;
      if (this.oyentes.altura?.size) {
        const p = yin(this.ventana(this.fin, 4096), this.sr, { rmsMin: this.rmsMin });
        p.cuadro = this.fin;
        this.emitir('altura', p);
      }
    }
    if (this.tareas.length) {
      const listas = this.tareas.filter(t => t.cuadro <= this.fin);
      if (listas.length) {
        this.tareas = this.tareas.filter(t => t.cuadro > this.fin);
        listas.sort((a, b) => a.cuadro - b.cuadro).forEach(t => t.fn());
      }
    }
  }
  // Copia de las `largo` muestras que terminan en `finCuadro`
  ventana(finCuadro, largo) {
    const T = this.tam, y = new Float32Array(largo), base = Math.round(finCuadro) - largo;
    for (let i = 0; i < largo; i++) y[i] = this.anillo[(((base + i) % T) + T) % T];
    return y;
  }
  espectro(finCuadro, largo) { return espectro(this.ventana(finCuadro, Math.round(largo)), N_FFT); }
}
