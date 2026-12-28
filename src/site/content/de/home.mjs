export const home = {
  locale:"de-DE", currency:"EUR", cart:"Warenwert", discount:"Rabatt", standard:"Standardversand", total:"Gesamt",
  saved:"Du sparst", preview:"Beispiel im Checkout", offer:"10 % + Gratisversand",
  meta:{title:"Shopify-Rabattcode mit Gratisversand",description:"DealDuo ist eine Shopify-App in Entwicklung für Bestellrabatt und Gratisversand mit einem Code. Vergleiche jetzt Standard und Express im kostenlosen Rechner."},
  hero:{
    eyebrow:"Shopify-Rabattcode mit Gratisversand",
    title:"**Ein Code.** **Zwei Vorteile.**",
    lead:"Mit DealDuo kannst du künftig in Shopify Rabatt und Gratisversand mit einem Code anbieten. Du entscheidest, ob Express extra kostet. Die App ist in Entwicklung. Den kostenlosen Rechner kannst du schon jetzt nutzen.",
    ctaPrimary:"Rabatt berechnen",ctaSecondary:"So funktioniert’s",trustLabel:"DealDuo im Überblick",
    trust:["Prozent oder Festbetrag","Vier Versandregeln","Zum Start kostenlos"]
  },
  example:{title:"Was spart dein Kunde mit DUO10?",badge:"Bei 80 € Warenwert entfallen 8 € auf den Rabatt und 4,90 € auf den Versand.",before:{label:"Ohne Code"},after:{label:"Mit DUO10"}},
  check:{title:"Teste deine Aktion",lead:"Ändere Warenwert, Rabatt oder Versandkosten. Die beiden Endpreise aktualisieren sich sofort."},
  calc:{
    minimum:"Mindestbestellwert",type:"Rabattart",percent:"Prozent",fixed:"Festbetrag",shipping:"Kostenloser Versand für",
    modes:["Nur Standard","Günstigsten Tarif","Tarife bis zur Preisgrenze","Alle Tarife"],cap:"Preisgrenze",
    below:"Mindestbestellwert noch nicht erreicht.",invalid:"Bitte prüfe die Beträge. Der Rabatt muss positiv sein und darf bei Prozenten höchstens 100 % betragen.",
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
  pricing: { title: "Was kostet DealDuo?" },
  faq:{title:"Häufige Fragen",lead:"Die wichtigsten Regeln für deine Rabattaktion.",items:[
    {q:"Kann ich DealDuo schon installieren?",a:"Die App ist noch in Entwicklung. Den Rechner kannst du schon jetzt kostenlos ohne Anmeldung nutzen."},
    {q:"Legt der Rechner einen echten Shopify-Rabattcode an?",a:"Nein. DUO10 ist ein Beispiel. Der Rechner vergleicht Endpreise direkt im Browser. Er braucht keinen Shopzugriff und ändert weder Rabatte noch Versandtarife in Shopify."},
    {q:"Kann ich statt eines prozentualen Rabatts einen festen Betrag abziehen?",a:"Ja. Wähle im Rechner „Festbetrag“. Bei 80 € Warenwert ergeben 8 € und 10 % denselben Preis. Bei 100 € spart dein Kunde mit 10 % dagegen 2 € mehr. Den Versand berechnet der Rechner separat."},
    {q:"Wie viel spart mein Kunde mit Rabatt und Gratisversand zusammen?",a:"Bei 80 € Warenwert spart dein Kunde mit 10 % Rabatt 8 €. Entfallen zusätzlich 4,90 € Standardversand, zahlt er 72 € statt 84,90 €. Die Ersparnis beträgt 12,90 €."},
    {q:"Kann Shopify Rabatte auch selbst kombinieren?",a:"Ja. Shopify kann kompatible Bestell- und Versandrabatte kombinieren. Mit DealDuo sollen Kunden beide Vorteile durch Eingabe eines einzigen Codes erhalten."},
    {q:"Gilt der Gratisversand bei DealDuo auch ohne Code?",a:"Nein. Der Code muss eingegeben oder über einen Rabattlink übernommen werden. Automatische Aktionen sind für die erste Version nicht vorgesehen."}
  ],technical:{title:"Versand und Mindestwert",items:[
    {q:"Wann zählt der Mindestbestellwert?",a:"Der Warenwert vor dem DealDuo-Rabatt entscheidet. Bei 60 € Mindestwert und genau 60 € im Warenkorb bleiben beide Vorteile auch nach Abzug von 10 % erhalten."},
    {q:"Wie bleibt Express kostenpflichtig, wenn Standard gratis ist?",a:"Wähle im Rechner „Nur Standard“. Bei „Günstigsten Tarif“ kann auch Express kostenlos werden, wenn er günstiger ist oder beide Tarife gleich viel kosten."},
    {q:"Was passiert knapp unter dem Mindestbestellwert?",a:"Bei einem Mindestwert von 60 € greifen für 59,99 € im Rechner weder Rabatt noch Gratisversand. Mit 4,90 € Versand beträgt der Endpreis 64,89 €."},
    {q:"Stimmt die Vorschau immer mit dem Shopify-Checkout überein?",a:"Der Rechner simuliert eine Sendung ohne Steuern und weitere Rabatte. Bei Teillieferungen oder mehreren Aktionen kann der Endpreis abweichen. Teste den Warenkorb mit einer vollständigen Lieferadresse in deinem Shop."},
    {q:"Was passiert mit Express über der Preisgrenze?",a:"Bei einer Grenze von 5 € wird Standard für 4,90 € kostenlos. Express für 12,90 € kostet weiterhin 12,90 €. Der Bestellrabatt bleibt erhalten."},
    {q:"Was prüfe ich, wenn ein Tarif fehlt?",a:"Gib zuerst eine vollständige Lieferadresse ein. Prüfe dann, ob die Versandzone den Tarif anbietet und sein Name zur ausgewählten Regel passt."}
  ]}},
  cta:{title:"Was zahlen deine Kunden mit dem Code?",text:"Vergleiche einen Festbetrag mit einem prozentualen Rabatt und prüfe beide Versandarten.",button:"Jetzt rechnen",secondary:"Zum Ratgeber",betaNote:"Ohne Anmeldung und ohne Zugriff auf deinen Shop."}
};
