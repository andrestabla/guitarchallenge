# Cifrados de canciones comerciales

Lista de trabajo de los cifrados sin letra de `cifrados.js`. El formato y las reglas están en `ESQUEMA.md`, «Cifrados de canciones comerciales». Esta lista va aparte de `REPERTORIO.md`, que es del dominio público.

## Cómo se hace uno

1. **Escuchar el video oficial** (el del artista o su sello) y decidir de oído el tono, la cejilla y el tempo. No se descarga ni se analiza el audio, y no se miran LaCuerda, Cifra Club ni Ultimate Guitar.
2. **Escribir las secciones** con el acorde de cada compás (`'%'` cuando se repite) y el minuto del video donde empieza cada una, mirando el reproductor.
3. **Verificar con la app**: abrir `#/cancionero/cifrado/<slug>` en `localhost`, tocar «Tocar conmigo» y el video a la vez desde el mismo minuto, y corregir lo que no coincida. Transponer si el tono no calza.
4. `node pruebas/validar-contenido.mjs`, `node pruebas/probar-cifrado.mjs` y `node pruebas/probar-videos.mjs <slug>` (que el video oficial se deje incrustar).
5. Revisión de un abogado de derechos de autor antes de publicar el primero. Hasta entonces cada cifrado lleva `borrador: true`, que solo se ve en `localhost` o con `localStorage.setItem('gc-borradores', '1')`.
6. Medir: las visitas de cada `#/cancionero/cifrado/<slug>` (consulta en `ESQUEMA.md`) dicen cuáles vale la pena licenciar con letra (cartas en `Licencias/`).

## Propuesta de muestra (pendiente de aprobación)

Canciones conocidas en Colombia y Latinoamérica, que se suelen tocar con acordes abiertos. El tono, los acordes, los autores exactos y el video oficial se confirman al transcribir.

| # | Canción | Artista | Género | Por qué |
|---|---|---|---|---|
| 1 | Lamento boliviano | Enanitos Verdes | rock-es | Pocos acordes y un rasgueo constante: de las más pedidas para empezar. |
| 2 | Rayando el sol | Maná | rock-es | Rock en español de ritmo medio, para practicar cambios a tiempo. |
| 3 | Antología | Shakira | balada | Balada colombiana, buena para el bajo con rasgueo (`B_R_`). |
| 4 | Eres | Café Tacvba | balada | Balada pop de tempo lento, cambios cómodos. |
| 5 | Bésame mucho | Consuelo Velázquez | bolero | El bolero más conocido; en tono menor se acerca a los abiertos del nivel 1 y 2. |

Suplentes: «Labios compartidos» (Maná), «De música ligera» (Soda Stereo), «Contigo aprendí» (Armando Manzanero), «Sabor a mí» (Álvaro Carrillo), «La flaca» (Jarabe de Palo).

## Hechos

Ninguno todavía. `ejemplo-del-formato` es la plantilla (borrador, sin canción real).
