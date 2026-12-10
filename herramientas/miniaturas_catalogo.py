"""Genera miniaturas para el catálogo. Requiere Python y Pillow (pip install Pillow)."""
from pathlib import Path
import re

from PIL import Image

RAIZ = Path(__file__).resolve().parents[1]
CATALOGO = RAIZ / 'catalogo.html'
CARPETA = RAIZ / 'img-miniaturas'
CARPETA.mkdir(exist_ok=True)


def adaptar_imagen(coincidencia):
    """Respeta los alt, el tamaño de origen y la carga diferida del HTML."""
    etiqueta, origen = coincidencia.group(0), coincidencia.group(1)
    ruta_original = RAIZ / origen
    variantes = []
    with Image.open(ruta_original) as original:
        for ancho in (400, 800):
            if ancho >= original.width:
                continue
            imagen = original.copy()
            imagen.thumbnail((ancho, round(original.height * ancho / original.width)), Image.Resampling.LANCZOS)
            nombre = f'{ruta_original.stem}-{ancho}.webp'
            imagen.save(CARPETA / nombre, 'WEBP', quality=75, method=6)
            variantes.append(f'img-miniaturas/{nombre} {imagen.width}w')
        variantes.append(f'{origen} {original.width}w')
    etiqueta = re.sub(r'\s+(?:srcset|sizes)="[^"]*"', '', etiqueta)
    tamanos = '(max-width: 520px) calc(100vw - 32px), (max-width: 899px) calc((100vw - 80px) / 2), (max-width: 1440px) calc((100vw - 112px) / 3), 443px'
    return etiqueta.replace('>', f' srcset="{", ".join(variantes)}" sizes="{tamanos}">')


contenido = CATALOGO.read_text(encoding='utf-8')
contenido, total = re.subn(r'<img src="([^"/]+\.webp)"[^>]*>', adaptar_imagen, contenido)
CATALOGO.write_text(contenido, encoding='utf-8')
print(f'{total} imágenes del catálogo procesadas.')
