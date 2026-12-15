// Comprobador Canción (y Pulso): golpes a tiempo según el patrón y acorde correcto en cada compás.
// Pulso es el mismo comprobador sin acordes: `compases` es un número.
// Lo que cuenta, para que se cumpla el criterio escrito de cada reto:
// - Ritmo: cada golpe del patrón vale uno, sea bajada, subida, bajo o chasquido. Tocar solo las bajadas no alcanza.
// - Huecos (casillas «_»): la mano pasa por el aire. Un ataque que cae en un hueco es un hueco tocado; se aceptan
//   hasta un 25 % de los huecos (un roce, un golpe doble), no tocarlos de costumbre.
// - Golpe apagado (X): además de caer a tiempo, tiene que sonar seco. Entre 70 y 150 ms después del chasquido el
//   sonido debe quedar por debajo de la mitad del que había antes (o de la mitad del propio golpe): un golpe con notas
//   sigue sonando y no cuenta. Hace falta al menos la mitad de los chasquidos secos.
// - Golpes fuera del patrón y lejos de todo golpe: hasta un 25 % de los golpes (frena el rasgueo sin parar).
//   Para contar, lo que cae fuera del patrón o en un hueco tiene que ser un golpe: dejar cuerdas sonando (sonidoNuevo en
//   comun.js) con una fuerza parecida a la de los golpes buenos. El dedo que se apoya antes de pulsar, la mano que
//   cae en la caja o la voz que cuenta en voz alta, como piden las lecciones, no son golpes de más.
// La latencia puede ser un número o una función que la dice justo antes del primer tiempo (la mide la cuenta atrás).
// El acorde de cada compás se elige entre los de la canción y los ocho abiertos del nivel 1 (OTROS): así un acorde
// ajeno (Sol donde va Mi menor) gana como él mismo y no cuenta, en lugar de parecerse al acorde de la canción más cercano.
// Dos acordes con las mismas notas y otro bajo (C y C/G, G y G/B) suenan igual para la croma: valen el uno por el otro.
// Los armónicos de un Do bien tocado traen algo de Si: si gana por muy poco el acorde con una nota más (Cmaj7), vale el Do.
import { clasesDeAcorde } from '../dsp/notas.js';
import { croma, compararAcordes } from '../dsp/croma.js';
import { N_FFT } from '../motor/nucleo.js';
import { rejilla } from '../motor/interprete.js';
import { puasDe, margenSobre, Ataques, sonidoNuevo, TRAS_ATAQUE, ROCE, conLatencia } from './comun.js';

const OTROS = ['C', 'D', 'Dm', 'E', 'Em', 'G', 'A', 'Am'];
const EXTRAS = 0.25;   // golpes fuera del patrón que se aceptan, como fracción de los golpes del patrón (frena el rasgueo sin parar)
const FUERZA = 0.3;    // fuerza mínima de un golpe de más, como fracción de la de los golpes buenos (mediana)
const HUECOS = 0.25;   // huecos tocados que se aceptan, como fracción de los huecos del patrón
const SECO = 0.5;      // un chasquido es seco si lo que suena después queda por debajo de esta fracción de lo de antes
const CHASQUIDOS = 0.5; // fracción mínima de chasquidos secos, si el patrón los tiene

const contiene = (a, b) => b.every(x => a.includes(x));
const ARMONICOS = 0.03; // ventaja que se atribuye a los armónicos. Medido: tríada bien tocada hasta 0,02; la séptima tocada de verdad, casi siempre más de 0,05

export class ComprobadorCancion {
  // cfg: { bpm, compas, patron, compases, tolerancia, latencia, umbralRitmo|umbral, umbralAcordes }
  constructor(motor, cfg, alCambiar) {
    this.m = motor; this.cfg = cfg; this.alCambiar = alCambiar || (() => {});
    this.rj = rejilla(cfg);
    this.conAcordes = Array.isArray(cfg.compases);
    this.e = {
      golpes: this.rj.golpes.map(g => ({ ...g, estado: 'pendiente', error: null })),
      huecos: this.rj.huecos.map(x => ({ ...x, tocado: false })),
      segmentos: this.rj.segmentos.map(s => ({ ...s, oido: null, ok: null })),
      extras: 0, terminado: false, resultado: null
    };
    this.cromas = this.rj.segmentos.map(() => new Float32Array(12));
    const unicos = [...new Set([...this.rj.segmentos.map(s => s.acorde).filter(Boolean), ...(this.conAcordes ? (cfg.otros ?? OTROS) : [])])];
    this.candidatos = Object.fromEntries(unicos.map(k => [k, clasesDeAcorde(k)]));
  }
  // cuadro0: cuadro en que cae el primer tiempo del primer compás
  iniciar(cuadro0) {
    this.m.emitir('reto', { comprobador: 'cancion', cfg: this.cfg, cuadro0 });
    const sr = this.m.sr, c = this.cfg;
    this.t0 = cuadro0; this.tol = c.tolerancia ?? 0.1;
    this.vHueco = Math.min(this.tol, this.rj.dSlot * 0.45);   // ventana de un hueco: no llega a la de sus vecinos
    this.ats = new Ataques(); this.sueltos = []; this.fuerzas = [];
    const oir = [this.m.on('ataque', a => this.alAtaque(a)), this.m.on('repique', a => this.alAtaque(a))];
    this.quitar = () => oir.forEach(q => q());
    conLatencia(this.m, c.latencia, cuadro0, lat => { this.lat = lat; if (!this.e.terminado) this.programar(); });
    this.alCambiar(this.e);
  }
  programar() {
    const sr = this.m.sr, cuadroDe = t => this.t0 + t * sr;
    this.e.golpes.forEach(g => this.m.en(cuadroDe(g.t + this.tol + this.lat + 0.06), () => {
      if (this.e.terminado) return;
      if (g.estado === 'pendiente') g.estado = 'falta';
      this.alCambiar(this.e);
    }));
    this.e.segmentos.forEach((s, i) => this.m.en(cuadroDe(s.hasta + this.lat + 0.6), () => { if (!this.e.terminado) { this.cerrar(i); this.alCambiar(this.e); } }));
    this.m.en(cuadroDe(this.rj.duracion + this.lat + 0.9), () => this.terminar());
  }
  detener() { this.quitar?.(); this.e.terminado = true; }
  alAtaque(a) {
    const e = this.e, sr = this.m.sr;
    if (e.terminado || this.lat == null) return;          // todavía en la cuenta atrás
    const t = (a.cuadro - this.t0) / sr - this.lat;
    if (t < -this.tol * 2 || t > this.rj.duracion + this.tol) return;
    if (!a.repique) this.ats.sumar(a.cuadro);
    let mejor = null, dist = Infinity;
    for (const g of e.golpes) { const d = Math.abs(t - g.t); if (d < dist && g.estado !== 'ok') { dist = d; mejor = g; } }
    if (mejor && dist <= this.tol) {
      mejor.estado = 'ok'; mejor.error = t - mejor.t;
      this.m.en(a.cuadro + TRAS_ATAQUE * sr, () => { this.fuerzas.push(sonidoNuevo(this.m, a.cuadro)); });
      if (mejor.letra === 'X') this.revisarChasquido(mejor, a.cuadro);
      const seg = e.segmentos.findIndex(s => t >= s.desde - this.tol && t < s.hasta - this.tol);
      if (seg >= 0 && this.conAcordes && mejor.pesoAcorde > 0) {
        const fin = a.cuadro + Math.min(0.4, Math.max(0.18, this.rj.dSlot * 1.6)) * sr;
        this.m.en(fin, () => { const cr = croma(this.m.espectro(fin, Math.min(0.3, this.rj.dSlot * 1.4) * sr), sr, N_FFT); for (let i = 0; i < 12; i++) this.cromas[seg][i] += cr[i] * mejor.pesoAcorde; });
      }
    } else {
      // No se castiga un ataque que cae dentro de la ventana de un golpe ya contado o de una subida: es el mismo
      // sonido oído dos veces (pulsación doble, cuerda que roza, el clic del parlante que entra al micrófono)
      // o una subida, que el detector oye mal. Solo sobra lo que cae lejos de todo golpe del patrón.
      // Lo que cae en un hueco no es un golpe de más sino un hueco tocado: la mano debía pasar por el aire.
      const cerca = e.golpes.some(g => (g.letra === 'U' || g.estado === 'ok') && Math.abs(t - g.t) <= this.tol);
      if (!cerca && !a.repique) this.m.en(a.cuadro + TRAS_ATAQUE * sr, () => this.juzgarSuelto(t, sonidoNuevo(this.m, a.cuadro)));
      // Si el golpe ya contado fue un roce previo, la hora buena es la del ataque que cayó más cerca del pulso
      const dado = e.golpes.find(g => g.estado === 'ok' && g.letra !== 'X' && Math.abs(t - g.t) < Math.abs(g.error));
      if (dado) dado.error = t - dado.t;
      if (mejor && mejor.estado !== 'ok' && dist < this.tol * 3 && (mejor.error == null || dist < Math.abs(mejor.error))) mejor.error = t - mejor.t;
    }
    this.alCambiar(e);
  }
  // Un ataque fuera del patrón: solo se anota si dejó cuerdas sonando. Cuánto tiene que sonar depende de los golpes buenos,
  // que se van conociendo mientras toca: por eso la cuenta se rehace con cada uno y queda en firme al terminar.
  juzgarSuelto(t, fuerza) {
    if (this.e.terminado || fuerza < ROCE) return;
    this.sueltos.push({ fuerza, hueco: this.e.huecos.find(x => Math.abs(t - x.t) <= this.vHueco) ?? null });
    this.contarSueltos(); this.alCambiar(this.e);
  }
  contarSueltos() {
    const f = this.fuerzas.filter(x => x >= ROCE).sort((a, b) => a - b), minimo = f.length >= 3 ? Math.max(ROCE, FUERZA * f[f.length >> 1]) : ROCE;
    this.e.extras = 0; this.e.huecos.forEach(x => { x.tocado = false; });
    for (const s of this.sueltos) if (s.fuerza >= minimo) { if (s.hueco) s.hueco.tocado = true; else this.e.extras++; }
  }
  // ¿El golpe apagado sonó seco? Se mira cuando ya pasaron 170 ms, sin llegar al ataque siguiente.
  revisarChasquido(g, cuadro) {
    const sr = this.m.sr;
    this.m.en(cuadro + 0.17 * sr, () => {
      if (this.e.terminado) return;
      const ini = cuadro + 0.07 * sr, sig = this.ats.despues(cuadro);
      let fin = cuadro + 0.15 * sr;
      if (sig && sig - 0.01 * sr < fin) fin = sig - 0.01 * sr;
      if (fin - ini < 0.03 * sr) return;                  // el golpe siguiente llegó enseguida: no se puede saber, cuenta
      const despues = this.rms(ini, fin), antes = this.rms(cuadro - 0.08 * sr, cuadro - 0.01 * sr), golpe = this.picoRms(cuadro - 0.01 * sr, cuadro + 0.05 * sr);
      g.conNotas = despues >= SECO * Math.max(antes, golpe / 2);
      this.alCambiar(this.e);
    });
  }
  rms(desde, hasta) {
    const x = this.m.ventana(Math.round(hasta), Math.max(1, Math.round(hasta - desde)));
    let s = 0; for (let i = 0; i < x.length; i++) s += x[i] * x[i];
    return Math.sqrt(s / Math.max(1, x.length));
  }
  // RMS más alta en trozos de 10 ms
  picoRms(desde, hasta) {
    const paso = Math.round(0.01 * this.m.sr);
    let m = 0; for (let c = desde; c + paso <= hasta; c += paso) m = Math.max(m, this.rms(c, c + paso));
    return m;
  }
  cerrar(i) {
    const s = this.e.segmentos[i];
    if (s.ok != null || !s.acorde) return;
    const suma = this.cromas[i].reduce((x, y) => x + y, 0);
    if (suma <= 0) { s.ok = false; return; }
    const r = compararAcordes(this.cromas[i], this.candidatos), mio = r.find(x => x.acorde === s.acorde), gana = this.candidatos[r[0].acorde], mia = this.candidatos[s.acorde];
    s.ok = mio === r[0] || (contiene(gana, mia) && (gana.length === mia.length || r[0].parecido - mio.parecido <= ARMONICOS));
    const oido = s.ok ? mio : r[0]; s.oido = oido.acorde; s.parecido = oido.parecido;
  }
  terminar() {
    const e = this.e, c = this.cfg;
    if (e.terminado) return;
    e.segmentos.forEach((_, i) => this.cerrar(i)); this.contarSueltos();
    const total = e.golpes.length, buenos = e.golpes.filter(g => g.estado === 'ok' && !g.conNotas);
    const ritmo = total ? buenos.length / total : 0;
    const de = l => e.golpes.filter(g => g.letra === l), subidas = de('U'), chasq = de('X');
    const subidasOk = subidas.filter(g => g.estado === 'ok').length, chasquidosOk = chasq.filter(g => g.estado === 'ok' && !g.conNotas).length;
    const conNotas = chasq.filter(g => g.estado === 'ok' && g.conNotas).length;
    const huecosTocados = e.huecos.filter(x => x.tocado).length, huecosMax = Math.floor(e.huecos.length * HUECOS);
    const chasquidos = chasq.length ? chasquidosOk / chasq.length : 1;
    const conAcorde = e.segmentos.filter(s => s.acorde), okAc = conAcorde.filter(s => s.ok).length;
    const acordes = this.conAcordes && conAcorde.length ? okAc / conAcorde.length : 1;
    const sesgo = buenos.length ? buenos.reduce((s, g) => s + g.error, 0) / buenos.length : 0;
    const errorMedio = buenos.length ? buenos.reduce((s, g) => s + Math.abs(g.error), 0) / buenos.length : 0;
    const uR = c.umbralRitmo ?? c.umbral ?? 0.8, uA = this.conAcordes ? (c.umbralAcordes ?? 0.75) : 0;
    const extrasMax = Math.floor(e.golpes.length * EXTRAS);
    const aprobado = ritmo >= uR && acordes >= uA && e.extras <= extrasMax && huecosTocados <= huecosMax && chasquidos >= CHASQUIDOS && buenos.length > 0;
    const margen = Math.min(margenSobre(ritmo, uR), this.conAcordes ? margenSobre(acordes, uA) : 1) * (errorMedio <= 0.05 ? 1 : 0.7);
    e.terminado = true;
    e.resultado = { aprobado, puas: puasDe(aprobado, margen), puntaje: Math.min(ritmo, acordes), ritmo, acordes, acordesOk: okAc, totalAcordes: conAcorde.length, golpesOk: buenos.length, totalGolpes: e.golpes.length, extras: e.extras, extrasMax,
      subidasOk, totalSubidas: subidas.length, chasquidosOk, totalChasquidos: chasq.length, conNotas, chasquidosMin: CHASQUIDOS,
      huecosTocados, totalHuecos: e.huecos.length, huecosMax, sesgo, errorMedio, conAcordes: this.conAcordes };
    this.quitar?.(); this.alCambiar(e);
  }
}
