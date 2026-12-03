# be·wonder — website van Joyce Kootker

De website van be·wonder (ademwerk, kruiden en reiki) en Ademverbond.
Straks te zien op **joycekootker.nl**; tot die tijd op
https://joycekootker-bewonder.github.io/bewonder-website/

## Hoe het werkt

1. **Ontwerp** — de pagina's worden gemaakt en aangepast in het Claude-ontwerp
   "be·wonder website bouwen".
2. **Live zetten** — `tools/bouw.py` zet het ontwerp om naar de bestanden in deze map
   (`index.html`, `aanbod.html`, `over-mij.html`, `ademverbond.html`, `contact.html`)
   en verkleint de foto's. Elke wijziging die hier binnenkomt, staat binnen een paar
   minuten online.
3. **Agenda** — elke ochtend haalt `tools/hipsy_agenda.py` de aankomende events op van
   hipsy.nl/bewonder-1 (Adem & kruiden) en hipsy.nl/ademverbond (ademcirkels) en zet ze in
   `agenda.js`. Een nieuw event op Hipsy staat dus de volgende ochtend vanzelf op de site;
   voorbije data verdwijnen vanzelf. Er is geen API-key nodig.

## Bestanden

| Bestand | Wat |
| --- | --- |
| `*.html` | De pagina's |
| `agenda.js` | Data van workshops en ademcirkels (wordt automatisch bijgewerkt) |
| `uploads/` | Foto's, verkleind voor het web (originelen staan lokaal in `beeldmateriaal`) |
| `support.js`, `image-slot.js`, `.image-slots.state.json` | Laten de ontwerppagina's draaien; niet zelf aanpassen |
| `.github/workflows/site.yml` | Zet de site live en draait de dagelijkse agenda-update |
| `tools/` | Het bouwscript en het Hipsy-script |
