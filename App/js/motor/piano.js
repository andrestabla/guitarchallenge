// Acompañamiento de piano para «Tocar conmigo»: bajo con la mano izquierda y acorde con la derecha. No toca la melodía de la
// canción: todo sale de los acordes, así que es un arreglo propio, como el rasgueo de la guitarra.
// Una parte lleva { izq, der }, con una letra por casilla del compás (las mismas casillas del patrón de la guitarra):
//   izq: R la nota del bajo · O esa nota y su octava de abajo · Q la quinta (o el bajo, si el acorde no la tiene) · _ nada
//   der: A el acorde entero · 1, 2, 3 sus notas de grave a aguda · 4 la primera, una octava arriba · _ nada
// Las notas del acorde son las que suenan en la guitarra: siguen el tono, la cejilla y «Simplificar».
const IZQ = /^[ROQ_]+$/, DER = /^[A1234_]+$/;
export const manosMal = (p, largo) => !p || typeof p !== 'object' || Object.keys(p).some(k => k !== 'izq' && k !== 'der')
  || p.izq?.length !== largo || p.der?.length !== largo || !IZQ.test(p.izq) || !DER.test(p.der) || !/[^_]/.test(p.izq + p.der);

// Bajo entre F2 y E3
const bajoDe = c => 41 + ((c - 41) % 12 + 12) % 12;

// La mano derecha en el centro del teclado: de las posiciones del acorde, la que menos se mueve desde la anterior
export function acordeDeMano(clases, antes = null) {
  const cs = [...new Set(clases)], centro = 63, opciones = [];
  for (let base = 55; base <= 67; base++) {
    if (!cs.includes(base % 12)) continue;
    opciones.push(cs.map(c => base + ((c - base) % 12 + 12) % 12).sort((a, b) => a - b).slice(0, 4));
  }
  const medio = ns => ns.reduce((s, n) => s + n, 0) / ns.length;
  const costo = ns => 0.35 * Math.abs(medio(ns) - centro) + (antes ? ns.reduce((s, n) => s + Math.min(...antes.map(a => Math.abs(a - n))), 0) + Math.abs(medio(ns) - medio(antes)) : 0);
  return opciones.reduce((m, o) => (costo(o) < costo(m) ? o : m));
}

// compases: [[notas de cada acorde: [{ midi }]]]; manos: { izq, der } o null por compás; m: medidas() de la canción.
// Da eventos { t, midi, gan, piano: segundos } (ver sonarEvento). El pedal sostiene cada nota hasta que cambia el acorde.
export function eventosDePiano(compases, manos, m, gan = 0.25) {
  const ev = []; let antes = null, clave = '';
  compases.forEach((acordes, b) => {
    const p = manos[b]; if (!p) return;
    const porAcorde = m.L / acordes.length;
    for (let s = 0; s < m.L; s++) {
      const j = Math.min(acordes.length - 1, Math.floor(s / porAcorde)), ns = acordes[j];
      if (!ns?.length || (p.izq[s] === '_' && p.der[s] === '_')) continue;
      const clases = ns.map(n => n.midi % 12), bajo = ns.reduce((x, n) => (n.midi < x ? n.midi : x), Infinity) % 12, k = [bajo, ...clases].join();
      if (k !== clave) { antes = acordeDeMano(clases, antes); clave = k; }
      const t = (b + s / m.L) * m.dBar, hasta = (b + (j + 1) / acordes.length) * m.dBar;
      const dur = Math.ceil((hasta - t + 0.12) * 20) / 20, pulso = s % (m.compas === 6 ? 3 : 2) === 0 ? 1 : 0.75;   // los pulsos, más marcados
      const pon = (midi, g) => ev.push({ t, midi, gan: gan * g * pulso, piano: dur });
      const r = bajoDe(bajo);
      if (p.izq[s] === 'R' || p.izq[s] === 'O') pon(r, 1);
      if (p.izq[s] === 'O') pon(r - 12, 0.7);
      if (p.izq[s] === 'Q') pon(clases.includes((bajo + 7) % 12) ? r + 7 : r, 0.8);
      const d = p.der[s];
      if (d === 'A') antes.forEach(n => pon(n, 0.62));
      else if (d !== '_') pon(d === '4' ? antes[0] + 12 : antes[Math.min(Number(d), antes.length) - 1], 0.85);
    }
  });
  return ev;
}
