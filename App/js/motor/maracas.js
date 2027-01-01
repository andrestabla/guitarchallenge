// Maracas de fondo para «Tocar conmigo» (boleros, sones). Una parte lleva un patrón con una letra por casilla:
//   M golpe fuerte · m golpe suave · _ nada
// El compás se reparte entre las casillas: no tienen que ser las mismas del patrón de la guitarra ('M_mmM_m_M_m_M_m_' son
// semicorcheas aunque la guitarra vaya en corcheas). Puede ser una lista, un patrón por compás.
import { patronEn } from './interprete.js';
const PATRON = /^[Mm_]+$/, FUERZA = { M: 1, m: 0.6 };
export const TIMBRES = 3;   // sacudidas distintas que se alternan, para que no suene a máquina

// largos: cuántas casillas puede tener el patrón en el compás de la canción
export const maracasMal = (p, largos) => { const l = [].concat(p); return !l.length || l.some(x => typeof x !== 'string' || !largos.includes(x.length) || !PATRON.test(x)) || !l.some(x => /[Mm]/.test(x)); };

// patrones: uno por compás, o null si en ese compás callan; dBar: segundos del compás.
// Da eventos { t, maraca: timbre, gan } (ver sonarEvento)
export function eventosDeMaracas(patrones, dBar, gan = 0.25) {
  return patrones.flatMap((p, b) => [...(p ?? '')].flatMap((x, s) => {
    if (!FUERZA[x]) return [];
    const k = b * 5 + s;
    return [{ t: (b + s / p.length) * dBar, maraca: k % TIMBRES, gan: gan * FUERZA[x] * (1 + 0.07 * Math.sin(k * 2.4)) }];
  }));
}
// El patrón de cada compás: una parte puede traer una lista, que se repite desde su primer compás
export const maracasPorCompas = (partes, lugar) => partes.map((p, i) => (p ? patronEn(p, lugar(i)) : null));
