// Pruebas del reparto de la tablatura en líneas.  Uso: node pruebas/probar-tab.mjs
import { leerNotas } from '../js/dsp/notas.js';
import { repartirTab, PASO_MIN } from '../js/ui/tab-lineas.js';
let fallas = 0, total = 0;
const ok = (c, t) => { total++; if (!c) fallas++; console.log((c ? '  ✓ ' : '  ✗ ') + t); };

// Ancho útil para las notas, en unidades: celular de 320 y de 375 px, tableta y escritorio
const ANCHOS = { 320: 150, 375: 180, 768: 480, 1280: 660 };
const melodias = [];
for (const n of [1, 2, 3, 4]) for (const l of (await import(`../js/contenido/nivel-${n}.js`)).NIVEL.lecciones)
  if (l.reto?.comprobador === 'melodia') melodias.push([l.id, leerNotas(Array(l.reto.repeticiones ?? 1).fill(l.reto.notas).join(' ')), l.reto.compas ?? 4]);

console.log('\nTablatura en líneas');
for (const [px, ancho] of Object.entries(ANCHOS)) {
  const malas = { notas: [], ancho: [], juntas: [] };
  for (const [id, ns, compas] of melodias) {
    const ls = repartirTab(ns, { ancho, paso: 30, compas });
    if (ls[0].desde !== 0 || ls.at(-1).hasta !== ns.length || ls.some((l, k) => k && l.desde !== ls[k - 1].hasta)) malas.notas.push(id);
    if (ls.some(l => l.ancho > ancho + 0.01)) malas.ancho.push(id);
    if (ls.some(l => l.paso < PASO_MIN - 0.01)) malas.juntas.push(id);
  }
  ok(!malas.notas.length, `${px} px: las ${melodias.length} melodías conservan todas sus notas, en orden ${malas.notas}`);
  ok(!malas.ancho.length, `${px} px: ninguna línea se sale del ancho ${malas.ancho}`);
  ok(!malas.juntas.length, `${px} px: los números no se tocan ${malas.juntas}`);
}
const luna = melodias.find(m => m[0] === '1.14')[1], ls = repartirTab(luna, { ancho: ANCHOS[375], paso: 30 });
ok(ls.length === 8 && ls.every(l => l.barras.length === 1), `1.14 en un celular: un compás por línea (${ls.length} líneas)`);
ok(repartirTab(leerNotas(Array(24).fill('3-0/0.3333').join(' ')), { ancho: 2000, paso: 30 })[0].barras.length === 2, 'los tresillos (0.3333) también cierran compás');
ok(repartirTab([], { ancho: 300 }).length === 0, 'sin notas, sin líneas');
console.log(`\n${total - fallas} de ${total} pruebas correctas`);
process.exit(fallas ? 1 : 0);
