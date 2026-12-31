// Repite una toma de calibración (WAV del Lab ya leído con leerWav) con el motor y los comprobadores de hoy.
// Lo usan pruebas/medir-tomas.mjs (informe) y pruebas/probar.mjs (prueba de ida y vuelta).
import { Motor } from '../js/motor/nucleo.js';
import { frecAMidi } from '../js/dsp/notas.js';
import { ComprobadorNota } from '../js/comprobadores/nota.js';
import { ComprobadorAcorde } from '../js/comprobadores/acorde.js';
import { ComprobadorTecnica } from '../js/comprobadores/tecnica.js';
import { ComprobadorCancion } from '../js/comprobadores/cancion.js';
import { ComprobadorMelodia } from '../js/comprobadores/melodia.js';
import { ComprobadorCreacion } from '../js/comprobadores/creacion.js';
import { ComprobadorUbicar } from '../js/comprobadores/ubicar.js';
import { ComprobadorEco } from '../js/comprobadores/eco.js';

const CLASES = { nota: ComprobadorNota, acorde: ComprobadorAcorde, tecnica: ComprobadorTecnica, cancion: ComprobadorCancion, melodia: ComprobadorMelodia, creacion: ComprobadorCreacion };

// Devuelve { segundos, ajustes, golpes, notas: [{ midi, t }], retos: [{ comprobador, leccion, hoy, alGrabar, dudoso }] }
export function repetirToma({ sr, muestras, meta }) {
  const marcas = meta?.marcas ?? [], ajustes = marcas.find(k => k.tipo === 'motor');
  const m = new Motor(sr);
  if (ajustes) { m.rmsMin = ajustes.rmsMin; m.ruido = ajustes.ruido; m.ataques.piso = ajustes.piso; }

  // Lo que oye el motor: golpes y notas firmes (tres lecturas seguidas en la misma nota)
  let golpes = 0, racha = 0, previa = null;
  const notas = [];
  m.on('ataque', () => { golpes++; });
  m.on('altura', p => {
    const midi = p.frec && p.claridad >= 0.8 ? Math.round(frecAMidi(p.frec)) : null;
    racha = midi != null && midi === previa ? racha + 1 : 1; previa = midi;
    if (midi != null && racha === 3 && notas.at(-1)?.midi !== midi) notas.push({ midi, t: p.cuadro / sr });
  });

  // Retos que corrían: se crean en el mismo cuadro en que los creó la app
  const retos = marcas.filter(k => k.tipo === 'reto').map(k => ({ ...k, ch: null }));
  let activo = null, sig = 0;
  // La latencia medida con la cuenta atrás no va en cfg (allí era una función): queda en su propia marca, después de la del reto
  retos.forEach((r, i) => {
    if (!r.cfg || typeof r.cfg.latencia === 'number') return;
    const l = marcas.find(k => k.tipo === 'latencia' && k.cuadro >= r.cuadro && k.cuadro < (retos[i + 1]?.cuadro ?? Infinity));
    r.cfg = { ...r.cfg, latencia: l?.latencia ?? ajustes?.latencia ?? 0 };
  });
  const crear = r => {
    activo?.ch?.detener?.();
    r.ch = r.comprobador === 'ubicar' ? new ComprobadorUbicar(m, r.item) : r.comprobador === 'eco' ? new ComprobadorEco(m, r.toca, { octava: r.octava })
      : CLASES[r.comprobador] ? new CLASES[r.comprobador](m, r.cfg) : null;
    if (!r.ch) return;
    if (['cancion', 'melodia', 'creacion', 'eco'].includes(r.comprobador)) r.ch.iniciar(r.cuadro0); else r.ch.iniciar();
    activo = r;
  };
  for (let i = 0; i < muestras.length; i += 1024) {
    while (sig < retos.length && retos[sig].cuadro <= i) crear(retos[sig++]);
    m.empujar(muestras.subarray(i, Math.min(muestras.length, i + 1024)), i);
  }
  while (sig < retos.length) crear(retos[sig++]);
  // Silencio al final, para que los comprobadores con tiempo cierren su cuenta
  const silencio = new Float32Array(1024);
  for (let k = 0; k < Math.ceil(3 * sr / 1024); k++) m.empujar(silencio, muestras.length + k * 1024);

  const lecciones = marcas.filter(k => k.tipo === 'leccion'), resultados = marcas.filter(k => k.tipo === 'resultado');
  return {
    segundos: muestras.length / sr, ajustes, golpes, notas,
    retos: retos.map(r => {
      const lec = lecciones.filter(k => k.cuadro <= r.cuadro).at(-1);
      const alGrabar = resultados.find(k => k.cuadro >= r.cuadro && (!lec || k.id === lec.id)) ?? null;
      const hoy = r.ch?.e?.resultado ?? (r.comprobador === 'ubicar' ? { aprobado: !!r.ch?.e?.terminado } : null);
      const dudoso = !!(meta?.etiqueta && hoy && hoy.aprobado !== (meta.etiqueta === 'bien'));
      const de = lec ?? alGrabar;   // si la toma empezó con la lección ya abierta, la lección sale del resultado
      return { comprobador: r.comprobador, leccion: de ? { id: de.id, momento: de.momento } : null, hoy, alGrabar, dudoso };
    })
  };
}
