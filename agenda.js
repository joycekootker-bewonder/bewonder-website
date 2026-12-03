/*
  be·wonder — agenda
  ------------------
  De enige plek waar de data van de workshops en ademcirkels staan.
  Bron: Hipsy (hipsy.nl/bewonder-1 en hipsy.nl/ademverbond).

  - Een datum die voorbij is, verdwijnt vanzelf van de site.
  - Nieuw event op Hipsy? Voeg hier één regel toe (of: zodra de site live staat
    haalt agenda.php dit automatisch van Hipsy op — zie LEESMIJ).

  start: 'JJJJ-MM-DDTUU:MM'   eind: 'UU:MM'
*/
window.BW_AGENDA = {
  bijgewerkt: '2026-12-03',

  // Adem & kruiden workshop (be·wonder) — hipsy.nl/bewonder-1
  workshops: [
    {"start": "2026-12-13T13:00", "eind": "17:00", "titel": "Winter editie", "plaats": "Rumah Yoga, Amsterdam", "href": "https://hipsy.nl/event/249816-bewonder-adem-en-kruidenreis"}
  ],
  workshopsOverzicht: 'https://hipsy.nl/bewonder-1',

  // Ademcirkels (Ademverbond) — hipsy.nl/ademverbond
  ademcirkels: [
    {"start": "2024-11-28T19:30", "eind": "22:00", "plaats": "Utrecht", "href": "https://hipsy.nl/event/76577-verbonden-ademcirkel-door-ademverbond-de-vrije-ruimte-utrecht"},
    {"start": "2025-01-09T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/85209-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2025-04-17T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/103561-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2025-09-04T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/138463-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2026-01-22T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/169743-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2026-03-05T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/169747-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2026-03-22T13:00", "eind": "17:00", "plaats": "Rumah Yoga", "href": "https://hipsy.nl/event/195151-bewonder-adem-kruidenreis"},
    {"start": "2026-04-16T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/169748-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2026-05-28T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/200662-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2026-10-08T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/237225-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2026-11-05T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/218388-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2027-01-14T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/269189-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"},
    {"start": "2027-03-11T19:30", "eind": "22:00", "plaats": "De Vrije Ruimte, Utrecht", "href": "https://hipsy.nl/event/269190-verbonden-ademsessie-in-de-vrije-ruimte-utrecht"}
  ],
  ademcirkelsOverzicht: 'https://hipsy.nl/ademverbond'
};

(function () {
  var DAGEN = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus',
    'september', 'oktober', 'november', 'december'];

  function eindVan(ev) {
    var d = ev.start.slice(0, 10);
    return new Date(d + 'T' + (ev.eind || ev.start.slice(11, 16)));
  }

  // Alleen wat nog komt, op datum gesorteerd, met kant-en-klare Nederlandse teksten.
  window.BW_komend = function (lijst) {
    var nu = new Date();
    return (lijst || [])
      .filter(function (ev) { return eindVan(ev) >= nu; })
      .sort(function (a, b) { return a.start < b.start ? -1 : 1; })
      .map(function (ev) {
        var d = new Date(ev.start);
        var dag = DAGEN[d.getDay()];
        var tijd = ev.start.slice(11, 16) + (ev.eind ? '–' + ev.eind : '');
        return Object.assign({}, ev, {
          datumLang: dag.charAt(0).toUpperCase() + dag.slice(1) + ' ' + d.getDate() + ' ' + MAANDEN[d.getMonth()] + ' ' + d.getFullYear(),
          datumKort: dag.slice(0, 2) + ' ' + d.getDate() + ' ' + MAANDEN[d.getMonth()].slice(0, 3),
          tijd: tijd
        });
      });
  };
})();
