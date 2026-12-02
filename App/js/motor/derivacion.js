// Corre en el hilo de audio: junta el sonido que entra en trozos de 1024 muestras y los envía
// al motor con el número de cuadro en que empiezan. Si no entra nada, envía silencio para que
// el reloj del motor siga andando.
class Derivacion extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Float32Array(1024); this.n = 0; this.ini = 0; }
  process(entradas) {
    const canal = entradas[0] && entradas[0][0];
    if (this.n === 0) this.ini = currentFrame;
    if (canal) this.buf.set(canal, this.n); else this.buf.fill(0, this.n, this.n + 128);
    this.n += 128;
    if (this.n >= 1024) {
      const m = this.buf.slice(0, this.n);
      this.port.postMessage({ cuadro: this.ini, muestras: m }, [m.buffer]);
      this.n = 0;
    }
    return true;
  }
}
registerProcessor('derivacion', Derivacion);
