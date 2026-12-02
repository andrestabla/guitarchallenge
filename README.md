# Guitar Challenge · De principiante a creativo

Plataforma para aprender guitarra a tu ritmo, de Rico Producciones. Son 128 lecciones en cuatro niveles, y cada nivel tiene su insignia: Cuerda de Bronce, Plata, Oro y Platino. Cada lección tiene cuatro momentos: **se enseña, se muestra, se practica y se valida**. La aplicación escucha la guitarra por el micrófono y comprueba el reto en el propio equipo, sin grabar ni enviar el sonido.

El sitio público incluye además:

- **Buscador de acordes**: formas en el mástil, cómo suena cada acorde y sus notas.
- **Cancionero**: repertorio de dominio público y ejercicios originales. Muestra solo el cifrado, sin letras, y trae transpositor y cejilla.

## Carpetas

| Carpeta | Qué hay |
|---|---|
| `App/` | La aplicación web, que es lo que se publica en Vercel. Usa módulos ES sin compilación; la API está en `App/api/`. |
| `App/js/dsp/` | Análisis del sonido: altura (YIN), espectro, ataques por flujo espectral, croma y síntesis. |
| `App/js/motor/` | Recibe el audio (micrófono o guitarra simulada) y emite alturas, ataques y niveles. |
| `App/js/comprobadores/` | Un comprobador por tipo de reto: saber, oído, nota, acorde, pulso, canción, melodía, técnica y creación. |
| `App/js/contenido/` | El currículo como datos: `nivel-1.js` a `nivel-4.js`. El formato está en `ESQUEMA.md`. |
| `App/js/ui/` | Pantallas: portada, lección, retos, buscador y cancionero. |
| `App/pruebas/` | Banco de pruebas del motor con guitarra sintetizada y validador del contenido. |
| `Manual/` | Manual gráfico para principiantes, en HTML y PDF. |
| `Diseño/` | Documento de diseño de la plataforma. |

## Trabajar en local

```bash
cd App
python3 servir.py          # http://localhost:5173
node pruebas/probar.mjs    # banco de pruebas del motor
node pruebas/validar-contenido.mjs 1   # valida el contenido del nivel 1 (también 2, 3 y 4)
```

En local, el progreso se guarda en el navegador. La API `/api/progreso` solo responde en Vercel, o con `vercel dev`, cuando está definida `DATABASE_URL` (Postgres de Neon).

## Despliegue

Vercel publica la carpeta `App/` desde la rama `main`. La base de datos es Postgres de Neon, conectada como integración de Vercel, que define `DATABASE_URL`. La tabla `progreso` se crea sola en la primera llamada a la API.

## Repertorio

Solo se usa material de dominio público o composiciones originales. El cancionero y las lecciones nunca reproducen letras de canciones.
