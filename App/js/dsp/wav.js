// Archivos WAV de las tomas de calibración. Corre en el navegador y en las pruebas (Node).
// escribirWav: mono, PCM de 16 bits, con un bloque propio «gcjs» que lleva el JSON de la toma
// (reto, momento, marcas de tiempo, umbrales del motor). Los reproductores ignoran ese bloque.
// leerWav: lee PCM de 16, 24 o 32 bits y flotante de 32, mezcla a mono y devuelve el JSON si lo hay.

export function escribirWav(muestras, sr, meta) {
  const json = meta ? new TextEncoder().encode(JSON.stringify(meta)) : null;
  const largoJson = json ? json.length + (json.length & 1) : 0;
  const datos = muestras.length * 2, total = 12 + 24 + 8 + datos + (json ? 8 + largoJson : 0);
  const b = new ArrayBuffer(total), v = new DataView(b), u8 = new Uint8Array(b);
  const txt = (o, s) => { for (let i = 0; i < 4; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  txt(0, 'RIFF'); v.setUint32(4, total - 8, true); txt(8, 'WAVE');
  txt(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  let o = 36;
  if (json) { txt(o, 'gcjs'); v.setUint32(o + 4, json.length, true); u8.set(json, o + 8); o += 8 + largoJson; }
  txt(o, 'data'); v.setUint32(o + 4, datos, true); o += 8;
  for (let i = 0; i < muestras.length; i++, o += 2) v.setInt16(o, Math.round(Math.max(-1, Math.min(1, muestras[i])) * 32767), true);
  return b;
}

export function leerWav(buffer) {
  const v = new DataView(buffer), txt = o => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3));
  if (txt(0) !== 'RIFF' || txt(8) !== 'WAVE') throw new Error('No es un archivo WAV');
  let o = 12, fmt = null, meta = null, muestras = null;
  while (o + 8 <= v.byteLength) {
    const id = txt(o), largo = v.getUint32(o + 4, true), ini = o + 8;
    if (id === 'fmt ') {
      const formato = v.getUint16(ini, true);
      fmt = { formato: formato === 0xfffe && largo >= 26 ? v.getUint16(ini + 24, true) : formato, canales: v.getUint16(ini + 2, true), sr: v.getUint32(ini + 4, true), bits: v.getUint16(ini + 14, true) };
    }
    else if (id === 'gcjs') meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, ini, largo)));
    else if (id === 'data') {
      if (!fmt) throw new Error('WAV sin bloque fmt');
      const { canales, bits } = fmt, flot = fmt.formato === 3;   // 1 = PCM entero, 3 = flotante (también dentro de WAVE_FORMAT_EXTENSIBLE)
      const paso = bits / 8, n = Math.floor(Math.min(largo, v.byteLength - ini) / (paso * canales));
      muestras = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        let s = 0;
        for (let c = 0; c < canales; c++) {
          const p = ini + (i * canales + c) * paso;
          s += flot ? v.getFloat32(p, true)
            : bits === 16 ? v.getInt16(p, true) / 32768
              : bits === 24 ? ((v.getUint8(p) | (v.getUint8(p + 1) << 8) | (v.getInt8(p + 2) << 16)) / 8388608)
                : bits === 32 ? v.getInt32(p, true) / 2147483648 : 0;
        }
        muestras[i] = s / canales;
      }
    }
    o = ini + largo + (largo & 1);
  }
  if (!fmt || !muestras) throw new Error('WAV incompleto');
  return { sr: fmt.sr, muestras, meta };
}
