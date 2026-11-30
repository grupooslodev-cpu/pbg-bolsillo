# Arma la imagen con los pasos para dejar la pagina como app en el iPhone.
# Se manda por WhatsApp, asi que es 9:16 y se tiene que leer en el telefono
# sin agrandar: nada de texto chico. Estilo PBG: tinta, sage, sin acento.

from PIL import Image, ImageDraw, ImageFont
import os

F = "C:/Users/54344/AppData/Local/Temp/claude/2856445158883b8c/6989e987-e713-4167-b764-7754dfc04221/scratchpad/dsfiles/project/fonts"
TINTA, PAPEL, SAGE, SUAVE = "#141614", "#FBFBF9", "#B7C4BA", "#8E9A91"
RAYA = "#333A35"
W, H = 1080, 1920
URL = "grupooslodev-cpu.github.io/pbg-bolsillo"

def f(nombre, px):
    return ImageFont.truetype(os.path.join(F, nombre), px)

hauss_m = lambda p: f("ALSHauss-Medium.ttf", p)
hauss_b = lambda p: f("ALSHauss-Book.ttf", p)
grotesk = lambda p: f("SpaceGrotesk-Variable.ttf", p)

img = Image.new("RGB", (W, H), TINTA)
d = ImageDraw.Draw(img)
M = 86   # margen

def espaciado(x, y, texto, fuente, color, sep):
    """Texto con las letras separadas: es la unica 'textura' del sistema PBG."""
    for ch in texto:
        d.text((x, y), ch, font=fuente, fill=color)
        x += d.textlength(ch, font=fuente) + sep
    return x

def cortar(texto, fuente, ancho):
    palabras, lineas, actual = texto.split(), [], ""
    for p in palabras:
        prueba = (actual + " " + p).strip()
        if d.textlength(prueba, font=fuente) <= ancho:
            actual = prueba
        else:
            if actual:
                lineas.append(actual)
            actual = p
    if actual:
        lineas.append(actual)
    return lineas

def parrafo(x, y, texto, fuente, color, ancho, alto):
    for ln in cortar(texto, fuente, ancho):
        d.text((x, y), ln, font=fuente, fill=color)
        y += alto
    return y

# ── Encabezado ──────────────────────────────────────────────────────────────
espaciado(M, 96, "PBG", hauss_m(58), PAPEL, 19)
espaciado(M, 176, "DESARROLLOS", grotesk(21), SAGE, 7)

y = parrafo(M, 268, "DEJALA COMO APP", hauss_m(66), PAPEL, W - 2 * M, 78)
y = parrafo(M, y, "EN TU IPHONE", hauss_m(66), PAPEL, W - 2 * M, 78)
y = parrafo(M, y + 18, "Se hace una sola vez. Después abre desde el ícono, "
                       "sin la barra de Safari, y anda sin señal.",
            hauss_b(33), SAGE, W - 2 * M, 46)

d.line([(M, y + 40), (W - M, y + 40)], fill=RAYA, width=2)

# ── Los iconos ──────────────────────────────────────────────────────────────
def icono_safari(cx, cy, r):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=SAGE, width=4)
    d.polygon([(cx + r * .45, cy - r * .45), (cx - r * .12, cy + r * .12),
               (cx - r * .45, cy + r * .45), (cx + r * .12, cy - r * .12)], fill=SAGE)

def icono_compartir(cx, cy, r):
    # Caja abierta arriba + flecha que sale: el boton Compartir de iOS.
    izq, der = cx - r * .62, cx + r * .62
    arriba, abajo = cy - r * .25, cy + r * .85
    d.line([(izq, arriba), (izq, abajo), (der, abajo), (der, arriba)], fill=SAGE, width=5)
    d.line([(cx, cy - r * .95), (cx, cy + r * .42)], fill=SAGE, width=5)
    d.line([(cx - r * .33, cy - r * .62), (cx, cy - r * .95), (cx + r * .33, cy - r * .62)],
           fill=SAGE, width=5, joint="curve")

def icono_mas(cx, cy, r):
    d.rounded_rectangle([cx - r * .8, cy - r * .8, cx + r * .8, cy + r * .8],
                        radius=r * .3, outline=SAGE, width=5)
    d.line([(cx - r * .38, cy), (cx + r * .38, cy)], fill=SAGE, width=5)
    d.line([(cx, cy - r * .38), (cx, cy + r * .38)], fill=SAGE, width=5)

def icono_telefono(cx, cy, r):
    d.rounded_rectangle([cx - r * .62, cy - r, cx + r * .62, cy + r],
                        radius=r * .22, outline=SAGE, width=5)
    d.rounded_rectangle([cx - r * .3, cy - r * .42, cx + r * .3, cy + r * .18],
                        radius=r * .12, fill=SAGE)
    d.line([(cx - r * .18, cy + r * .5), (cx + r * .18, cy + r * .5)], fill=SAGE, width=5)

PASOS = [
    ("1", icono_safari, "Abrí el link en Safari",
     "Tiene que ser Safari. Desde Chrome no se puede instalar."),
    ("2", icono_compartir, "Tocá Compartir",
     "Es el botón de abajo, en el medio: un cuadrado con una flecha para arriba."),
    ("3", icono_mas, "“Agregar a pantalla de inicio”",
     "Bajá en la lista hasta encontrarlo y tocá Agregar."),
    ("4", icono_telefono, "Abrila desde el ícono",
     "Queda entre tus apps, con el logo de PBG."),
]

y = y + 92
COL = M + 150          # donde arranca el texto
ANCHO = W - COL - M
for n, dibujar, titulo, ayuda in PASOS:
    d.text((M, y - 6), n, font=grotesk(62), fill=SAGE)
    dibujar(M + 66, y + 118, 40)
    yy = parrafo(COL, y - 4, titulo, hauss_m(44), PAPEL, ANCHO, 54)
    yy = parrafo(COL, yy + 8, ayuda, hauss_b(31), SUAVE, ANCHO, 44)
    y = max(yy, y + 172) + 38

# ── Lo de la señal ──────────────────────────────────────────────────────────
d.line([(M, y), (W - M, y)], fill=RAYA, width=2)
y += 40
yy = parrafo(M, y, "La primera vez, abrila con wifi.", hauss_m(36), PAPEL, W - 2 * M, 48)
parrafo(M, yy + 6, "Cuando la primera pantalla diga “Guardada en el teléfono”, "
                   "ya funciona aunque no haya señal.",
        hauss_b(31), SUAVE, W - 2 * M, 44)

# ── El link ─────────────────────────────────────────────────────────────────
caja_y = H - 172
d.rounded_rectangle([M, caja_y, W - M, caja_y + 120], radius=10, fill="#1E211E")
d.text((M + 34, caja_y + 26), "EL LINK", font=grotesk(21), fill=SAGE)
d.text((M + 34, caja_y + 60), URL, font=grotesk(30), fill=PAPEL)

img.save("guia-iphone.png", "PNG", optimize=True)
print("guia-iphone.png", img.size, os.path.getsize("guia-iphone.png") // 1024, "KB")
