#!/usr/bin/env python3
"""
Haalt de aankomende events van Hipsy op en zet ze in agenda.js.

Draait dagelijks via .github/workflows/agenda.yml. Er is geen API-key nodig:
het script leest de openbare Hipsy-pagina's van be·wonder en Ademverbond.

Gaat er iets mis (Hipsy onbereikbaar, pagina anders opgebouwd), dan blijft
agenda.js ongewijzigd en stopt het script met een foutmelding. De site toont
dan gewoon de laatst bekende data; voorbije data verdwijnen vanzelf.
"""
import html
import json
import os
import re
import sys
import urllib.request

ORGANISATIES = {
    "workshops": "https://hipsy.nl/bewonder-1",
    "ademcirkels": "https://hipsy.nl/ademverbond",
}
MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli",
           "augustus", "september", "oktober", "november", "december"]
AGENDA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "agenda.js")


def haal(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "bewonder-website-agenda/1.0 (+https://joycekootker.nl)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def regels(pagina: str) -> list:
    pagina = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", "", pagina)
    tekst = re.sub(r"<[^>]+>", "\n", pagina)
    return [html.unescape(x).replace("\xa0", " ").strip() for x in tekst.split("\n") if x.strip()]


def seizoen(maand: int) -> str:
    return {12: "Winter", 1: "Winter", 2: "Winter", 3: "Lente", 4: "Lente", 5: "Lente",
            6: "Zomer", 7: "Zomer", 8: "Zomer"}.get(maand, "Herfst") + " editie"


def lees_event(url: str) -> dict:
    L = regels(haal(url))
    datum_re = re.compile(r"^\w+dag (\d{1,2}) (" + "|".join(MAANDEN) + r") (\d{4})$", re.I)
    for i, r in enumerate(L):
        m = datum_re.match(r)
        if not m or i + 1 >= len(L):
            continue
        t = re.match(r"^(\d{2}:\d{2}) tot (\d{2}:\d{2})$", L[i + 1])
        if not t:
            continue
        dag, maand, jaar = int(m.group(1)), MAANDEN.index(m.group(2).lower()) + 1, int(m.group(3))
        adres = L[i + 2] if i + 2 < len(L) else ""
        titel = (re.search(r'property="og:title" content="([^"]*)"', haal(url)) or [None, ""])[1]
        return {
            "start": f"{jaar:04d}-{maand:02d}-{dag:02d}T{t.group(1)}",
            "eind": t.group(2),
            "adres": adres,
            "hipsy_titel": html.unescape(titel),
            "href": url,
        }
    raise ValueError(f"Geen datum/tijd gevonden op {url}")


def plaats(ev: dict) -> str:
    stad = re.search(r"\d{4} ?[A-Z]{2} ([^,]+)", ev["adres"])
    stad = stad.group(1).strip() if stad else ""
    eerste = ev["adres"].split(",")[0].strip()
    zaal = re.search(r"\bin (.+?) - " + re.escape(stad), ev["hipsy_titel"]) if stad else None
    if zaal:
        return f"{zaal.group(1).strip()}, {stad}"
    if eerste and not re.search(r"\d", eerste) and stad:
        return f"{eerste}, {stad}"
    return stad or eerste


def main() -> None:
    nieuw = {}
    for soort, org in ORGANISATIES.items():
        links = re.findall(r'href="(https://hipsy\.nl/event/[^"?]+)', haal(org))
        events = []
        for url in dict.fromkeys(links):  # uniek, volgorde behouden
            ev = lees_event(url)
            item = {"start": ev["start"], "eind": ev["eind"], "plaats": plaats(ev), "href": url}
            if soort == "workshops":
                item = {"start": ev["start"], "eind": ev["eind"],
                        "titel": seizoen(int(ev["start"][5:7])), "plaats": item["plaats"], "href": url}
            events.append(item)
        nieuw[soort] = sorted(events, key=lambda e: e["start"])

    with open(AGENDA, encoding="utf-8") as f:
        js = f.read()

    def vervang_lijst(js: str, sleutel: str, items: list) -> str:
        regels_js = ",\n".join("    " + json.dumps(i, ensure_ascii=False) for i in items)
        blok = f"{sleutel}: [\n{regels_js}\n  ]" if items else f"{sleutel}: []"
        js2, n = re.subn(sleutel + r": \[[\s\S]*?\n  \]|" + sleutel + r": \[\]", blok, js, count=1)
        if n != 1:
            raise ValueError(f"'{sleutel}' niet gevonden in agenda.js")
        return js2

    oud = js
    for sleutel, items in nieuw.items():
        js = vervang_lijst(js, sleutel, items)

    if js != oud:
        js = re.sub(r"bijgewerkt: '[^']*'", "bijgewerkt: '" + __import__("datetime").date.today().isoformat() + "'", js)
        with open(AGENDA, "w", encoding="utf-8") as f:
            f.write(js)
        print("agenda.js bijgewerkt:", json.dumps(nieuw, ensure_ascii=False))
    else:
        print("Geen wijzigingen.")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:  # agenda.js blijft dan zoals hij was
        print("Fout:", e, file=sys.stderr)
        sys.exit(1)
