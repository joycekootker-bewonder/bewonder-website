#!/usr/bin/env python3
"""
Zet de pagina's uit het Claude-ontwerp ("be·wonder website bouwen") om naar de website.

Gebruik:  python3 tools/bouw.py <map-met-ontwerpbestanden>

De ontwerpmap bevat de .dc.html-pagina's, support.js, image-slot.js,
.image-slots.state.json, agenda.js en de map uploads/.
Het script:
  - geeft de pagina's nette namen (index.html, aanbod.html, ...)
  - past alle links tussen de pagina's daarop aan
  - verkleint de foto's voor het web (max. 2000 px, zonder EXIF-gegevens)
  - laat agenda.js in de website staan als die er al is
    (die wordt dagelijks door .github/workflows/agenda.yml bijgewerkt)
"""
import os
import re
import shutil
import sys

PAGINAS = {
    "Bewonder Homepage.dc.html": "index.html",
    "Aanbod.dc.html": "aanbod.html",
    "Over mij.dc.html": "over-mij.html",
    "Ademverbond.dc.html": "ademverbond.html",
    "Contact.dc.html": "contact.html",
}
VASTE_BESTANDEN = ["support.js", "image-slot.js", "voorwaarden.js", ".image-slots.state.json"]
MAX_PX = 2000


def herschrijf_links(html: str) -> str:
    for oud, nieuw in PAGINAS.items():
        html = html.replace(oud, nieuw)
        html = html.replace(oud.replace(" ", "%20"), nieuw)
    # Terug naar de homepage: "index.html#..." → "./#..." en "index.html" → "./"
    html = re.sub(r'(["\'])index\.html#', r"\1./#", html)
    html = re.sub(r'(["\'])index\.html(["\'])', r"\1./\2", html)
    return html


def foto_voor_web(bron: str, doel: str) -> None:
    try:
        from PIL import Image, ImageOps
    except ImportError:
        shutil.copy2(bron, doel)
        return
    with Image.open(bron) as im:
        if max(im.size) <= MAX_PX and os.path.getsize(bron) < 600_000 and not im.getexif().get(0x0112, 1) > 1:
            shutil.copy2(bron, doel)  # al klein genoeg: niet opnieuw comprimeren
            return
        im = ImageOps.exif_transpose(im)
        if max(im.size) > MAX_PX:
            im.thumbnail((MAX_PX, MAX_PX), Image.LANCZOS)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        im.save(doel, "JPEG", quality=82, optimize=True, progressive=True)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    bron = sys.argv[1]
    site = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    for oud, nieuw in PAGINAS.items():
        with open(os.path.join(bron, oud), encoding="utf-8") as f:
            html = herschrijf_links(f.read())
        with open(os.path.join(site, nieuw), "w", encoding="utf-8") as f:
            f.write(html)

    for naam in VASTE_BESTANDEN:
        shutil.copy2(os.path.join(bron, naam), os.path.join(site, naam))
    # Op de live site is een fotovak nooit bewerkbaar: de gestippelde rand
    # (alleen bedoeld als hulplijn in de editor) mag dus ook tijdens het laden niet verschijnen.
    pad = os.path.join(site, "image-slot.js")
    js = open(pad, encoding="utf-8").read()
    if ".ring{display:none;" not in js:
        js = js.replace(".ring{position:absolute;", ".ring{display:none;position:absolute;", 1)
        open(pad, "w", encoding="utf-8").write(js)

    if not os.path.exists(os.path.join(site, "agenda.js")):
        shutil.copy2(os.path.join(bron, "agenda.js"), os.path.join(site, "agenda.js"))

    # Alleen foto's die echt op een pagina staan
    gebruikt = set()
    for nieuw in PAGINAS.values():
        with open(os.path.join(site, nieuw), encoding="utf-8") as f:
            gebruikt.update(re.findall(r"uploads/([^\"')\s]+)", f.read()))
    os.makedirs(os.path.join(site, "uploads"), exist_ok=True)
    for naam in sorted(gebruikt):
        foto_voor_web(os.path.join(bron, "uploads", naam), os.path.join(site, "uploads", naam))
    for naam in os.listdir(os.path.join(site, "uploads")):
        if naam not in gebruikt:
            os.remove(os.path.join(site, "uploads", naam))

    print("Klaar:", ", ".join(PAGINAS.values()), "+", len(gebruikt), "foto's")


if __name__ == "__main__":
    main()
