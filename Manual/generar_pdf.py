import sys, re, subprocess, os, pathlib
src, work = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
h = src.read_text(encoding="utf-8")

def rep(a, b):
    global h
    assert a in h, "no encontrado: " + a[:60]
    h = h.replace(a, b)

# Textos que hablan del sonido de la página: no aplican en papel
rep("con diagramas grandes y sonidos de referencia.", "con diagramas grandes.")
rep('<p class="note">Los sonidos de esta página son una guía para el oído. Para afinar con precisión usa un afinador.</p>', "")
rep("Aprende dos por semana y oye cada uno antes de tocarlo.", "Aprende dos por semana.")
rep('<div class="tempo-row"><label for="tempo-a">', '<p class="note">Practica con un metrónomo entre 60 y 80 pulsos por minuto. Hay aplicaciones gratuitas para el celular.</p><div class="tempo-row"><label for="tempo-a">')
rep("Los sonidos se generan en tu navegador y son una referencia para el oído. La digitación", "La digitación")
rep("Empieza lento.</b> Baja la velocidad hasta que salga sin parar y súbela poco a poco.", "Empieza lento.</b> Baja la velocidad del metrónomo hasta que salga sin parar y súbela poco a poco.")
# El papel usa siempre la composición de escritorio
rep("@media (max-width:820px)", "@media (max-width:1px)")
rep("@media (max-width:520px)", "@media (max-width:1px)")

ZOOM = float(os.environ.get("ZOOM", ".74"))
css = """
@page{size:Letter;margin:13mm 14mm 15mm;@bottom-center{content:counter(page);font:500 9pt "DM Mono",monospace;color:#536769}}
@page:first{@bottom-center{content:""}}
:root{--bg:#FFFFFF;--panel:#FFFFFF}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{zoom:%s}
.page{max-width:none;padding:0}
.hero-cta,.btn,.rnd,.tempo-row{display:none!important}
.scroller{overflow:visible}.scroller>svg,.scroller.wide>svg{min-width:0}
.hero{padding-bottom:0;break-after:page;%s}
.lesson{padding-block:30px 26px;break-inside:avoid}
.fig,.chord,.pat,.prog,.keyed li,.cols3>div,.weeks>li,.help>div,.press figure{break-inside:avoid}
h2,h3,.l-head{break-after:avoid}
a{text-decoration:none}
%s
""" % (ZOOM, os.environ.get("HERO", ""), os.environ.get("EXTRA", '.hero{gap:46px}.hero-top{display:contents}.hero-title{order:1}.hero>.fig{order:2}.ruta{order:3}h1{font-size:180px}.lead{font-size:24px;max-width:44ch}.ruta ol{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(5,auto);grid-auto-flow:column;column-gap:40px}#annotated{max-width:440px!important}'))
rep("</style>", css + "</style>")

doc = '<!doctype html><html lang="es" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + h + "</body></html>"
out_html = work / "print.html"; out_html.write_text(doc, encoding="utf-8")
pdf = work / "guitarra-desde-cero.pdf"
subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "--headless=new", "--disable-gpu",
  "--no-pdf-header-footer", "--user-data-dir=/Volumes/EAlgoritmoT/Temporales/tmp/chrome-gtr", "--virtual-time-budget=9000",
  "--print-to-pdf=" + str(pdf), out_html.as_uri()], check=True, capture_output=True)

import pymupdf
d = pymupdf.open(pdf)
fonts = sorted({f[3] for p in d for f in p.get_fonts()})
print("páginas:", d.page_count, "| tamaño:", d[0].rect, "| fuentes:", fonts)
# hojas de contacto para revisar
n, per, cols = d.page_count, 6, 3
for s in range(0, n, per):
    pages = list(range(s, min(s + per, n)))
    pm = [d[i].get_pixmap(dpi=62) for i in pages]
    w, hh = pm[0].width, pm[0].height
    rows = (len(pm) + cols - 1) // cols
    sheet = pymupdf.Pixmap(pymupdf.csRGB, (0, 0, cols * (w + 8), rows * (hh + 8)), False); sheet.clear_with(120)
    for k, p in enumerate(pm):
        p.set_origin((k % cols) * (w + 8) + 4, (k // cols) * (hh + 8) + 4); sheet.copy(p, p.irect)
    sheet.save(work / f"hoja-{s // per + 1}.png")
