# Guitar Challenge · aplicación web

Aplicación sin compilación: HTML, CSS y módulos ES. La API está en `api/`, es una función de Vercel y guarda el progreso en Postgres de Neon.

## Abrirla en local

```bash
python3 servir.py      # http://localhost:5173
```

El micrófono solo funciona en `localhost` o con HTTPS. Sin servidor de base de datos, el progreso se guarda en el navegador.

## Probarla con una guitarra real

1. Arriba a la derecha, pulsa «Sin sonido» y elige «Mi guitarra, con el micrófono». Guarda silencio un momento mientras se mide el ruido del lugar.
2. Usa audífonos de cable o baja el parlante. Los audífonos Bluetooth añaden retraso.
3. Antes de los retos con tiempo (pulso, canción, melodía), abre «Lab» y pulsa «Medir latencia» con el parlante cerca del micrófono.

«Lab» muestra lo que oye el motor: la última nota en hercios, los golpes detectados y los umbrales en uso. También trae el código para recuperar el progreso en otro equipo.

La «Guitarra simulada» es una herramienta de prueba. Toca bien, con errores o no toca, para revisar los retos sin instrumento.

## Pruebas

```bash
node pruebas/probar.mjs              # motor y comprobadores con guitarra sintetizada (48 y 44,1 kHz)
node pruebas/probar.mjs --rapido     # solo 48 kHz
node pruebas/validar-contenido.mjs 1 # contenido del nivel 1 (también 2, 3 y 4)
node pruebas/probar-voicings.mjs     # formas de acordes del buscador
```

## Qué está comprobado y qué no

- El motor pasa el banco de pruebas con guitarra sintetizada.
- Los retos se recorrieron en el navegador con la guitarra simulada.
- Todavía no se ha probado con una guitarra real ni con el micrófono. Los umbrales de `js/comprobadores/` son valores de partida que habrá que calibrar.
- Límites conocidos:
  - Los patrones de rasgueo no tienen swing.
  - No se validan acentos ni volumen.
  - El comprobador de canción no tiene en cuenta la cejilla.
