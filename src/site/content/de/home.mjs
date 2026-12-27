export const home = {
  locale:"de-DE", currency:"EUR", cart:"Warenwert", discount:"Rabatt", standard:"Standardversand", total:"Gesamt",
  saved:"Du sparst", preview:"Beispiel im Checkout", offer:"10 % + Gratisversand",
  meta:{title:"Shopify-Rabattcode mit Gratisversand",description:"Kombiniere Prozent- oder Festbetragsrabatt mit kostenlosem Versand in einem Shopify-Code. Berechne, was Kunden mit Standard und Express bezahlen."},
  hero:{
    eyebrow:"Shopify-Rabattcode mit Gratisversand",
    title:"**Ein Code.** **Zwei Vorteile.**",
    lead:"Gib deinen Kunden einen Rabatt und kostenlosen Versand mit demselben Code. Du bestimmst, ob Express extra kostet.",
    ctaPrimary:"Rabatt berechnen",ctaSecondary:"So funktioniert’s",trustLabel:"DealDuo im Überblick",
    trust:["Prozent oder Festbetrag","Vier Versandregeln","Zum Start kostenlos"]
  },
  example:{title:"Was spart dein Kunde mit DUO10?",badge:"Bei 80 € Warenwert entfallen 8 € auf den Rabatt und 4,90 € auf den Versand.",before:{label:"Ohne Code"},after:{label:"Mit DUO10"}},
  check:{title:"Teste deine Aktion",lead:"Ändere Warenwert, Rabatt oder Versandkosten. Die beiden Endpreise aktualisieren sich sofort."},
  calc:{
    minimum:"Mindestbestellwert",type:"Rabattart",percent:"Prozent",fixed:"Festbetrag",shipping:"Kostenloser Versand für",
    modes:["Nur Standard","Günstigsten Tarif","Tarife bis zur Preisgrenze","Alle Tarife"],cap:"Preisgrenze",
    below:"Mindestbestellwert noch nicht erreicht. Beide Vorteile entfallen.",invalid:"Bitte prüfe die Beträge. Der Rabatt muss positiv sein und darf bei Prozenten höchstens 100 % betragen.",
    standard:"Gesamt mit Standard",express:"Gesamt mit Express",note:"Beispiel für eine Sendung ohne weitere Rabatte oder Steuern. Deine Eingaben bleiben im Browser. Der Rechner erstellt keinen Shopify-Code.",
    reset:"Beispiel zurücksetzen",noscript:"Aktiviere JavaScript für den Rechner."
  },
  benefits:{title:"Was soll dein Code leisten?",lead:"Plane die Aktion so, wie du sie im Newsletter ankündigst.",items:[
    {icon:"copy",title:"Ein Code im Newsletter",text:"Mit DUO10 bekommen Kunden beide Vorteile. Sie müssen sich keinen zweiten Code merken."},
    {icon:"gear",title:"Express bleibt bezahlt",text:"Wähle gezielt den Standardversand, wenn du den Aufpreis für schnelle Zustellung behalten möchtest."},
    {icon:"eye",title:"Vorher nachrechnen",text:"Teste 59,99 € und 60 € bei einer Mindestbestellung von 60 €. So siehst du genau, wann die Aktion greift."}
  ]},
  process:{title:"So funktioniert DealDuo",lead:"Diesen Ablauf entwickeln wir für deinen Shopify-Admin.",steps:[
    {icon:"code",title:"Code festlegen",text:"Vergib einen Aktionscode und wähle zum Beispiel 10 % oder einmalig 8 € Rabatt auf die Bestellung."},
    {icon:"layers",title:"Versand auswählen",text:"Wähle bestimmte Tarife, den günstigsten Tarif, eine Preisgrenze oder alle Versandarten."},
    {icon:"check",title:"Prüfen und teilen",text:"Vergleiche die Endpreise in der Vorschau. Speichere die Aktion und teile den Code oder Rabattlink."}
  ]},
  pricing:{title:"Was kostet DealDuo?",lead:"Zum Start sind alle Funktionen kostenlos.",plans:[{
    status:"In Entwicklung",statusKind:"planned",highlight:true,name:"DealDuo",price:"0 €",text:"Ohne monatliche Kosten und ohne Gebühr pro Einlösung.",
    features:["Prozent oder Festbetrag plus Gratisversand","Mindestbestellwert und Einlöselimits","Vorschau für verschiedene Versandarten"],cta:"Rechner ausprobieren",ctaHref:"#check"
  }]},
  faq:{title:"Häufige Fragen",lead:"Die wichtigsten Regeln für deine Rabattaktion.",items:[
    {q:"Kann ich DealDuo schon installieren?",a:"Die App ist noch in Entwicklung. Den Rechner kannst du schon jetzt kostenlos ohne Anmeldung nutzen."},
    {q:"Kann Shopify Rabatte auch selbst kombinieren?",a:"Ja. Du kannst kompatible Rabatte für Bestellung und Versand kombinieren. DealDuo bündelt beide Vorteile in einem einzigen Aktionscode."},
    {q:"Gilt der Gratisversand auch ohne Code?",a:"Nein. Der Code muss eingegeben oder über einen Rabattlink übernommen werden. Automatische Aktionen sind für die erste Version nicht vorgesehen."}
  ],technical:{title:"Versand und Mindestwert",items:[
    {q:"Wann zählt der Mindestbestellwert?",a:"Der Warenwert vor dem DealDuo-Rabatt entscheidet. Bei 60 € Mindestwert und genau 60 € im Warenkorb bleiben beide Vorteile auch nach Abzug von 10 % erhalten."},
    {q:"Was passiert mit Express über der Preisgrenze?",a:"Bei einer Grenze von 5 € wird Standard für 4,90 € kostenlos. Express für 12,90 € kostet weiterhin 12,90 €. Der Bestellrabatt bleibt erhalten."},
    {q:"Was prüfe ich, wenn ein Tarif fehlt?",a:"Gib zuerst eine vollständige Lieferadresse ein. Prüfe dann, ob die Versandzone den Tarif anbietet und sein Name zur ausgewählten Regel passt."}
  ]}},
  cta:{title:"Wie viel kostet dich die Aktion?",text:"Vergleiche einen Festbetrag mit einem prozentualen Rabatt und prüfe beide Versandarten.",button:"Jetzt rechnen",secondary:"Zum Ratgeber",betaNote:"Ohne Anmeldung und ohne Zugriff auf deinen Shop."}
};
