export const guideIndex = {
  meta:{title:"Shopify-Ratgeber für Rabattserien und Versand",description:"Wann reicht ein gemeinsamer Rabattcode? So erstellst du individuelle Codes für Newsletter und Paketbeilagen, exportierst sie als CSV und prüfst den Gratisversand."},
  title:"Einzelcodes, Rabattserien und Versand in Shopify",lead:"Wann reicht ein gemeinsamer Rabattcode? So erstellst du individuelle Codes für Newsletter und Paketbeilagen, exportierst sie als CSV und prüfst den Gratisversand.",
  cta:{title:"Teste eine Beispielbestellung",text:"Vergleiche, wie sich dein Code auf Standard und Express auswirkt."}
};
export const guides = [
  {
    key:"code", slug:"shopify-rabattcode-gratisversand", icon:"copy", kicker:"Rabatte kombinieren",
    title:"Rabatt und Gratisversand mit einem Shopify-Code",
    metaTitle:"Shopify-Rabatt und Gratisversand kombinieren",
    description:"Wann reichen zwei kombinierbare Shopify-Rabatte? So planst du einen einzigen Code für Rabatt und Gratisversand und berechnest die Ersparnis.",
    teaser:"Ein Newsletter, ein Code und zwei Vorteile. Wann genügt Shopify allein und wann hilft ein App-Rabatt?",
    datePublished:"2026-12-27", readingMinutes:2,
    summary:["Eine automatische Versandaktion kann auch ohne deinen Newsletter-Code greifen.","Bei einem gemeinsamen Code löst dieselbe Eingabe beide Vorteile aus."],
    sections:[
      {title:"Wer soll kostenlosen Versand erhalten?",body:["Stell dir vor, du möchtest allen ab 60 € den Versand schenken. Newsletter-Abonnenten sollen zusätzlich 10 % sparen. Dann kannst du in Shopify eine automatische Versandaktion und einen Bestellcode anlegen. Erlaube die passende Kombination in beiden Rabatten und prüfe sie im Checkout.","Soll auch der Versandvorteil an DUO10 gebunden sein, teste zuerst eine Bestellung **ohne Code**. Fällt der Versand bereits weg, ist der Vorteil auch für andere Kunden verfügbar."]},
      {title:"Beide Vorteile an einen Code binden",body:["Ein App-Rabatt kann mehrere Vorteile unter einem Code verbinden. Bei DealDuo wählst du einen Rabatt auf die Bestellung und die berechtigten Versandarten. Der Code wird einmal eingegeben. Die gewählte Versandart entscheidet, ob zusätzlich die Versandkosten entfallen.","Bei 80 € Warenwert senken 10 % die Bestellung um 8 €. Wenn Standard 4,90 € kostet und kostenlos wird, spart dein Kunde insgesamt 12,90 €. Bei Express für 12,90 € zahlt er mit demselben Code 84,90 €, sofern nur Standard berechtigt ist."]},
      {title:"Was sollte im Newsletter stehen?",body:["„Mit DUO10 sparst du ab 60 € Warenwert 10 % und erhältst kostenlosen Standardversand. Express ist ausgenommen.“ Ergänze den Zeitraum und mögliche Einlöselimits. Prüfe danach im [Rabattrechner](/de/#check), ob die Endpreise zu deinem Text passen."]}
    ],
    sources:[{label:"Shopify-Hilfe zu Rabattkombinationen",href:"https://help.shopify.com/de/manual/discounts/discount-combinations"}]
  },
  {
    key:"help",slug:"gratisversand-pruefen",icon:"search",kicker:"Hilfe zum Checkout",
    title:"Warum bleibt der Versand kostenpflichtig?",metaTitle:"Gratisversand in Shopify prüfen",
    description:"Prüfe Lieferadresse, Warenwert, Tarifnamen und Preisgrenzen, wenn trotz Rabattcode Versandkosten im Shopify-Checkout anfallen.",
    teaser:"Ein kurzer Testplan für fehlende Versandarten, Mindestwerte und teure Expresslieferungen.",
    datePublished:"2026-12-27",readingMinutes:1,
    sections:[
      {title:"Lieferadresse und Tarif prüfen",body:["Teste mit einem physischen Artikel und einer vollständigen Lieferadresse. Erst dann siehst du die verfügbaren Versandarten der Zone. Vergleiche den tatsächlichen Namen mit der Auswahl. „DHL Standard“ und „Standard“ können verschiedene Tarife sein."]},
      {title:"Die Grenze von beiden Seiten testen",body:["Setze den Mindestwert auf 60 €. Bei 59,99 € bleiben Warenwert und Versand unverändert. Bei 60 € und 10 % Rabatt beträgt der reduzierte Warenwert 54 €. Mit berechtigtem Standardversand ist das zugleich der Endpreis.","Eine Versandgrenze von 5 € erlässt einen Tarif für genau 5 € vollständig. Ein Tarif für 5,01 € bleibt dagegen komplett kostenpflichtig."]},
      {title:"Express und andere Aktionen ausschließen",body:["Ist Express die einzige Option, ist er auch der günstigste Tarif. Wähle gezielt Standard, wenn Express immer bezahlt bleiben soll.","Entferne weitere Rabattcodes und teste in der Shopwährung. Prüfe bei mehreren Paketen die Tarife jeder Sendung. Falls du Hilfe brauchst, sende uns über den [Kontakt](/de/kontakt/) die Beträge und Tarifnamen ohne Kundendaten."]}
    ]
  }
];
