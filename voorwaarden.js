/*
  be·wonder — voorwaarden
  -----------------------
  Eén plek voor de tekst van de voorwaarden. Elke link naar "#voorwaarden"
  (onderaan elke pagina en in het betaalvenster) opent dit venster.
  Tekst aanpassen? Alleen hieronder in VOORWAARDEN.
*/
(function () {
  var VOORWAARDEN = [
    ['Traject en intake',
      'Elk traject begint met een intake van ongeveer twee uur. Daarna beslissen we samen of het traject bij je past. ' +
      'Besluit een van ons om niet verder te gaan, dan betaal je alleen de intake (€ 150). Ga je wel verder, dan valt de intake binnen de prijs van het traject.'],
    ['Betalen',
      'Alle prijzen zijn inclusief btw. Je betaalt het traject na de intake, vóór de eerste sessie. ' +
      'Liever gespreid betalen? Dat kan in maximaal drie termijnen. We leggen dat vast in een korte betalingsafspraak die we allebei tekenen. ' +
      'Het volledige bedrag is betaald vóór de laatste sessie.'],
    ['Vergoeding door je zorgverzekering',
      'Mijn sessies worden niet vergoed door je zorgverzekering, ook niet vanuit een aanvullende verzekering.'],
    ['Afspraken verzetten of afzeggen',
      'Een sessie verzetten of afzeggen kan kosteloos tot 24 uur van tevoren. Zeg je later af of kom je niet, dan wordt de sessie in rekening gebracht.'],
    ['Gezondheid',
      'Mijn begeleiding is geen vervanging van medische of psychologische zorg. Neem vooraf contact met me op als een van deze punten voor jou geldt: ' +
      'zwangerschap; hartklachten of hoge bloeddruk; epilepsie of een andere niet-aangeboren hersenaandoening; ernstige ademhalingsproblemen; ' +
      'gebruik van medicatie — sommige kruiden kunnen een wisselwerking hebben met medicijnen. Dan stemmen we de sessies op jou af.'],
    ['Aansprakelijkheid',
      'Deelname aan de sessies is op eigen risico. Ik ben niet aansprakelijk voor schade, letsel of ongemak dat voortkomt uit de sessies, ' +
      'het ademwerk of het gebruik van kruiden. Ik stem graag vooraf met je af hoe we dat kunnen voorkomen, en achteraf kun je altijd met me bespreken wat je ervaart.'],
    ['Privacy',
      'Wat je met me deelt, blijft tussen ons. Ik noteer alleen wat nodig is voor je begeleiding, bewaar dat zorgvuldig en deel het nooit zonder jouw toestemming.']
  ];

  var dlg;
  function bouw() {
    dlg = document.createElement('div');
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-labelledby', 'vw-titel');
    dlg.style.cssText = 'position:fixed;inset:0;z-index:900;display:none;align-items:center;justify-content:center;padding:20px;font-family:"Open Sans",system-ui,sans-serif;';
    var achter = document.createElement('div');
    achter.style.cssText = 'position:absolute;inset:0;background:rgba(64,46,39,.55);backdrop-filter:blur(4px);';
    achter.addEventListener('click', sluit);
    var paneel = document.createElement('div');
    paneel.style.cssText = 'position:relative;width:100%;max-width:620px;max-height:86vh;overflow:auto;padding:clamp(26px,4vw,40px);border-radius:20px;background:#F7F1E8;color:#4A322A;box-shadow:0 30px 80px rgba(64,46,39,.35);';
    var x = document.createElement('button');
    x.type = 'button'; x.setAttribute('aria-label', 'Sluiten'); x.textContent = '×';
    x.style.cssText = 'position:sticky;float:right;top:0;width:38px;height:38px;border-radius:50%;border:none;background:rgba(74,50,42,.08);color:#4A322A;font-size:20px;line-height:1;cursor:pointer;';
    x.addEventListener('click', sluit);
    paneel.appendChild(x);
    var label = document.createElement('p');
    label.textContent = 'be·wonder';
    label.style.cssText = 'margin:0 0 10px;font-family:Outfit,sans-serif;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#A94F4B;';
    paneel.appendChild(label);
    var h = document.createElement('h2');
    h.id = 'vw-titel'; h.textContent = 'Voorwaarden';
    h.style.cssText = 'margin:0 0 22px;font-family:Outfit,sans-serif;font-weight:300;font-size:clamp(28px,3.4vw,38px);letter-spacing:-.02em;color:#4A322A;';
    paneel.appendChild(h);
    VOORWAARDEN.forEach(function (v) {
      var k = document.createElement('h3');
      k.textContent = v[0];
      k.style.cssText = 'margin:0 0 6px;font-family:Outfit,sans-serif;font-weight:400;font-size:17px;color:#4A322A;';
      var t = document.createElement('p');
      t.textContent = v[1];
      t.style.cssText = 'margin:0 0 20px;font-size:14px;line-height:1.75;color:#83685D;';
      paneel.appendChild(k); paneel.appendChild(t);
    });
    dlg.appendChild(achter); dlg.appendChild(paneel);
    document.body.appendChild(dlg);
  }
  function open() { if (!dlg) bouw(); dlg.style.display = 'flex'; dlg.querySelector('button').focus(); }
  function sluit() { if (dlg) dlg.style.display = 'none'; }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#voorwaarden"]');
    if (!a) return;
    e.preventDefault();
    open();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sluit(); });
})();
