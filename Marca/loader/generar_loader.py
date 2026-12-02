# Loader de Guitar Challenge: la púa con sus cuerdas vibrando. Genera GIF por opción y fondo.
import math, sys, os, re, subprocess
import numpy as np
from PIL import Image, ImageDraw

ROJO = (0xD3, 0x39, 0x2A); BLANCO = (255, 255, 255)
FONDOS = {'blanco': (255, 255, 255), 'surf': (0x9E, 0xD9, 0xC3), 'ebano': (0x1C, 0x16, 0x13)}
VB0, VB1 = -6.0, 70.0                     # caja visible en unidades del logo (64)
SS = 4                                    # sobremuestreo espacial

# Onda del logo (cuerda central), tal cual el favicon
PUNTOS = "31.22 -2.00L30.03 -1.20L28.94 -0.40L28.03 0.40L27.35 1.20L26.93 2.00L26.80 2.80L26.97 3.60L27.42 4.40L28.14 5.20L29.07 6.00L30.17 6.80L31.38 7.60L32.62 8.40L33.78 9.20L34.80 10.00L35.63 10.80L36.23 11.60L36.57 12.40L36.64 13.20L36.44 14.00L36.00 14.80L35.36 15.60L34.54 16.40L33.61 17.20L32.62 18.00L31.63 18.80L30.70 19.60L29.87 20.40L29.19 21.20L28.69 22.00L28.40 22.80L28.31 23.60L28.44 24.40L28.77 25.20L29.26 26.00L29.90 26.80L30.63 27.60L31.41 28.40L32.20 29.20L32.94 30.00L33.62 30.80L34.17 31.60L34.59 32.40L34.84 33.20L34.93 34.00L34.84 34.80L34.61 35.60L34.23 36.40L33.74 37.20L33.17 38.00L32.55 38.80L31.92 39.60L31.32 40.40L30.78 41.20L30.33 42.00L29.98 42.80L29.76 43.60L29.68 44.40L29.73 45.20L29.90 46.00L30.19 46.80L30.57 47.60L31.02 48.40L31.50 49.20L32.00 50.00L32.48 50.80L32.92 51.60L33.29 52.40L33.57 53.20L33.76 54.00L33.84 54.80L33.81 55.60L33.69 56.40L33.47 57.20L33.18 58.00L32.83 58.80L32.44 59.60L32.05 60.40L31.66 61.20L31.31 62.00L31.01 62.80L30.78 63.60L30.62 64.40L30.54 65.20L30.55 66.00L30.64 66.80L30.81 67.60L31.03 68.40L31.31 69.20L31.61 70.00"
ONDA = [tuple(map(float, p.split())) for p in PUNTOS.split('L')]
YS = np.array([p[1] for p in ONDA]); DX = np.array([p[0] - 32.0 for p in ONDA])
CENTRO = 32.0

def bezier(p0, p1, p2, p3, n=48):
    return [tuple((1-t)**3*np.array(p0) + 3*(1-t)**2*t*np.array(p1) + 3*(1-t)*t**2*np.array(p2) + t**3*np.array(p3)) for t in np.linspace(0, 1, n)]
PUA = (bezier((32,61),(20.5,51.5),(5,33),(5,19.5)) + bezier((5,19.5),(5,9.5),(13.5,4),(32,4))
       + bezier((32,4),(50.5,4),(59,9.5),(59,19.5)) + bezier((59,19.5),(59,33),(43.5,51.5),(32,61)))

def a_px(x, y, W):
    k = W / (VB1 - VB0)
    return ((x - VB0) * k, (y - VB0) * k)

def mascara_pua(W, escala=1.0):
    im = Image.new('L', (W, W), 0)
    cx, cy = 32, 32.5
    ImageDraw.Draw(im).polygon([a_px(cx + (x - cx) * escala, cy + (y - cy) * escala, W) for x, y in PUA], fill=255)
    return np.asarray(im, dtype=np.float32) / 255

def trazo(W, puntos, ancho=4.4):
    # Barrido de discos muy juntos: borde liso, sin dientes en las uniones
    im = Image.new('L', (W, W), 0); d = ImageDraw.Draw(im)
    k = W / (VB1 - VB0); r = ancho * k / 2
    for x, y in puntos:
        if -8 < y < 66:
            X, Yp = a_px(x, y, W); d.ellipse([X - r, Yp - r, X + r, Yp + r], fill=255)
    return np.asarray(im, dtype=np.float32) / 255

Y = np.linspace(-2, 70, 721)
def perfil_seno(modo=1):                  # cuerda sujeta en y=-2 y y=70
    return np.sin(modo * math.pi * (Y + 2) / 72)
DX_LOGO = np.interp(Y, YS, DX)            # forma de la onda del logo

def cuerdas(t, opcion):
    """Devuelve [(xs, ys), …] de las tres cuerdas en el instante t (s)."""
    c1 = np.full_like(Y, 21.0); c2 = CENTRO + 0 * Y; c3 = np.full_like(Y, 43.0)
    if opcion == 'respira':               # la onda del logo vibra en su sitio
        T = 1.0
        c2 = CENTRO + DX_LOGO * math.cos(2 * math.pi * t / T)
    elif opcion == 'pulsada':             # pulso, vibración rápida que se apaga y vuelve a la forma del logo
        T = 1.6; u = t % T
        env = math.exp(-u / 0.38)
        vib = math.cos(2 * math.pi * u / 0.11)
        # se apaga hacia la onda del logo en reposo (25 %) para que el bucle empalme con la marca
        # reposa en la onda del logo; al pulsarla vibra alrededor de esa forma y vuelve a ella
        env = math.exp(-u / 0.30) if u < 1.15 else 0.0
        c2 = CENTRO + DX_LOGO * ((1 - env) + 1.35 * env * vib)
    elif opcion == 'rasgueo':             # la púa pasa por las tres cuerdas, una tras otra
        T = 1.5
        res = []
        for i, (base, forma) in enumerate([(21.0, perfil_seno(1) * 3.2 + perfil_seno(2) * 0.8), (CENTRO, None), (43.0, perfil_seno(1) * 3.2 - perfil_seno(3) * 0.6)]):
            u = (t - i * 0.07) % T
            env = math.exp(-u / 0.32); vib = math.cos(2 * math.pi * u / (0.10 + 0.012 * i))
            if forma is None:
                res.append(CENTRO + DX_LOGO * ((1 - env) + 1.3 * env * vib))
            else:
                res.append(base + forma * env * vib)
        c1, c2, c3 = res
    elif opcion == 'viajera':             # la onda corre por la cuerda de arriba abajo
        T = 1.2
        fase = 2 * math.pi * t / T
        env = 0.55 + 0.45 * np.sin(math.pi * (Y + 2) / 72) ** 0.6
        c2 = CENTRO + 4.6 * env * np.sin(2 * math.pi * (Y + 2) / 24 - fase)
    return [list(zip(c1, Y)), list(zip(c2, Y)), list(zip(c3, Y))]

def escala_pua(t, opcion):
    if opcion != 'rasgueo': return 1.0
    u = t % 1.5
    return 1.0 - 0.035 * math.exp(-u / 0.06) * (u < 0.4)

DUR = {'respira': 1.0, 'pulsada': 1.6, 'rasgueo': 1.5, 'viajera': 1.2}
SUB = {'respira': 4, 'pulsada': 14, 'rasgueo': 14, 'viajera': 4}

def render(opcion, lado, fps=33):
    W = lado * SS; n = int(round(DUR[opcion] * fps)); dt = DUR[opcion] / n
    cuadros = {}
    for i in range(n):
        t0 = i * dt
        acum = np.zeros((W, W), np.float32)
        for s in range(SUB[opcion]):           # desenfoque de movimiento: varias posiciones dentro del cuadro
            t = t0 + dt * s / SUB[opcion]
            m = np.zeros((W, W), np.float32)
            for c in cuerdas(t, opcion): m = np.maximum(m, trazo(W, c))
            acum += m
        acum /= SUB[opcion]
        pua = mascara_pua(W, escala_pua(t0, opcion))
        if TRANSPARENTE:                       # la púa sola, con alfa real: sirve sobre cualquier fondo
            a = (acum * pua)[..., None]
            img = np.empty((W, W, 4), np.float32)
            img[..., :3] = np.array(ROJO, np.float32) * (1 - a) + np.array(BLANCO, np.float32) * a
            img[..., 3] = pua * 255
            im = Image.fromarray(img.clip(0, 255).astype(np.uint8), 'RGBA').convert('RGBa').resize((lado, lado), Image.LANCZOS).convert('RGBA')
            cuadros.setdefault('transparente', []).append(im)
            continue
        for fondo, rgb in FONDOS.items():
            img = np.empty((W, W, 3), np.float32); img[:] = rgb
            img = img * (1 - pua[..., None]) + np.array(ROJO, np.float32) * pua[..., None]
            a = (acum * pua)[..., None]
            img = img * (1 - a) + np.array(BLANCO, np.float32) * a
            cuadros.setdefault(fondo, []).append(Image.fromarray(img.clip(0, 255).astype(np.uint8)).resize((lado, lado), Image.LANCZOS))
    return cuadros, int(round(1000 / fps))

TRANSPARENTE = False

if __name__ == '__main__':
    # python3 generar_loader.py <salida> 240,120 pulsada,respira [webp]
    #   sin 4.º argumento: un GIF por fondo (blanco, surf, ébano); con «webp»: WebP animado con transparencia
    salida = sys.argv[1]; lados = [int(x) for x in sys.argv[2].split(',')]; opciones = sys.argv[3].split(',')
    TRANSPARENTE = len(sys.argv) > 4 and sys.argv[4] == 'webp'
    for op in opciones:
        for lado in lados:
            cuadros, ms = render(op, lado)
            if TRANSPARENTE:
                fr = cuadros['transparente']; ruta = os.path.join(salida, f'loader-{op}-{lado}.webp')
                fr[0].save(ruta, save_all=True, append_images=fr[1:], duration=ms, loop=0, quality=88, alpha_quality=100, method=6)
                print(ruta, len(fr), 'cuadros', os.path.getsize(ruta) // 1024, 'KB')
                continue
            for fondo, fr in cuadros.items():
                ruta = os.path.join(salida, f'loader-{op}-{fondo}-{lado}.gif')
                fr[0].save(ruta, save_all=True, append_images=fr[1:], duration=ms, loop=0, disposal=1, optimize=False)
                subprocess.run(['gifsicle', '-O3', '--colors', '64', '-b', ruta], check=True)
                print(ruta, len(fr), 'cuadros', os.path.getsize(ruta) // 1024, 'KB')
