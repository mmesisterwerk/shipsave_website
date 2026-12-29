export default {
  "bulk": {
    "title": "1.000 individuelle Shopify-Rabattcodes erstellen",
    "intro": "Mit einer Codeserie in DealDuo Pro legst du die Regeln einmal fest und erzeugst bis zu 1.000 unterschiedliche Codes.",
    "steps": [
      "Wähle eine Serie mit Rabatt oder mit Rabatt und Gratisversand. Lege Wert, Zeitraum und Produkte fest.",
      "Gib die Anzahl und ein kurzes Präfix ein. Warte, bis Shopify die Erstellung bestätigt, und prüfe die Anzahl vor dem Export."
    ],
    "sample": "Für 300 Karten im Paket wählst du 300 Codes mit dem Präfix DANKE. Auf jede Karte kommt ein anderer Code.",
    "caution": "Prüfe bei einer unvollständigen Serie zuerst, welche Codes schon existieren. Sonst erzeugst du beim zweiten Versuch zu viele."
  },
  "csv": {
    "title": "Shopify-Rabattcodes als CSV exportieren",
    "intro": "Exportiere die ganze Serie zur Dokumentation oder nur die passenden Codes für deine nächste Aktion.",
    "steps": [
      "Öffne die Serie und filtere nach dem Einlösestatus. Über die Suche kannst du die Auswahl weiter eingrenzen.",
      "Vergleiche die Trefferzahl mit der geplanten Menge. Exportiere die Auswahl als CSV und öffne die Codespalte als Text."
    ],
    "sample": "Von 200 Codes sind 65 eingelöst. Der Filter für ungenutzte Codes ergibt 135 Datenzeilen ohne Kopfzeile.",
    "caution": "Ein ungenutzter Code kann schon bei einem Kunden liegen. Gleiche die Liste vor dem nächsten Versand mit deinem Versandprotokoll ab."
  },
  "products": {
    "title": "Shopify-Rabatt auf Produkte oder Kollektionen begrenzen",
    "intro": "Wähle Produkte einzeln aus oder nutze eine Kollektion. Nur passende Artikel zählen für den Mindestwert der Aktion.",
    "steps": [
      "Wähle im Editor Produkte, Varianten oder Kollektionen aus. Diese Auswahl ist in Free enthalten.",
      "Mit Free ist der Versand bei dieser Auswahl nur gratis, wenn alle Artikel dazugehören. In Pro kannst du stattdessen einen eigenen Mindestwert für die passenden Artikel festlegen."
    ],
    "sample": "Ein Rucksack für 60 € zählt, ein Schal für 20 € nicht. Bei 70 € Mindestwert reicht dieser Warenkorb trotz 80 € Gesamtwert nicht aus.",
    "caution": "Bei der strengen Versandregel kann der Warenrabatt auch dann gelten, wenn ein zusätzlicher Artikel den Gratisversand ausschließt."
  },
  "newsletter": {
    "title": "Individuelle Shopify-Codes für den Newsletter",
    "intro": "Mit einer Codeserie bekommt jeder Empfänger einen eigenen Rabattcode. Den Versand übernimmt dein Newsletter-Tool.",
    "steps": [
      "Zähle die Empfänger nach Abzug von Dubletten. Erzeuge die passende Anzahl Codes und exportiere die Serie.",
      "Ordne jedem Kontakt genau einen Code zu. Importiere die Zuordnung als eigenes Feld und füge es in deine Vorlage ein."
    ],
    "sample": "Schicke zwei Testmails an eigene Adressen. Beide sollten denselben Vorteil zeigen, aber unterschiedliche Codes enthalten.",
    "caution": "Bewahre die Zuordnung für Erinnerungsmails auf. So bekommt jeder Kontakt beim zweiten Versand wieder denselben Code."
  },
  "customers": {
    "title": "Shopify-Rabatt für einzelne Kunden einrichten",
    "intro": "Für eine persönliche Kulanzaktion kannst du den Code an ein bestimmtes Shopify-Kundenkonto binden.",
    "steps": [
      "Öffne in Pro die Kundenbedingungen und wähle den richtigen Eintrag aus. Den Lesezugriff fragt Shopify schon bei der Installation ab.",
      "Begrenze die Einlösungen und prüfe den Code mit einem berechtigten und einem anderen Testkonto im Checkout."
    ],
    "sample": "Nach einer verspäteten Lieferung erhält eine Kundin 10 € Rabatt auf die nächste Bestellung. Nur ihr Konto ist ausgewählt.",
    "caution": "Bei gleichem Namen prüfst du die Zuordnung zuerst in Shopify. Ein personalisierter Codename allein schützt nicht vor Weitergabe."
  },
  "limits": {
    "title": "Shopify-Rabattcode auf eine Einlösung begrenzen",
    "intro": "Einmal insgesamt, einmal pro Kunde oder einmal pro Seriencode sind drei verschiedene Regeln.",
    "steps": [
      "Setze das Gesamtlimit auf eins, wenn nur die erste Bestellung zählen soll. Für einen öffentlichen Code kannst du stattdessen eine Nutzung pro Kunde wählen.",
      "Nutze eine Serie, wenn jede Karte oder E-Mail einen eigenen Code braucht. Jeder Seriencode ist einmal einlösbar."
    ],
    "sample": "Bei 50 Gutscheinkarten können 50 verschiedene Codes eingelöst werden. Ein gemeinsamer Code mit Gesamtlimit eins wäre schon nach dem ersten Einkauf verbraucht.",
    "caution": "Eine Person kann mehrere unterschiedliche Seriencodes besitzen. Ein Code pro Einlösung begrenzt die Person nicht auf einen Einkauf."
  },
  "creator": {
    "title": "Shopify-Rabattcodes für Influencer verwalten",
    "intro": "Lege pro Kooperation eine eigene Aktion an. So bleiben die Einlösungen einzelnen Partnern zugeordnet.",
    "steps": [
      "Nutze einen kurzen, gut lesbaren Code und lege die beworbenen Produkte sowie ein Enddatum fest.",
      "Gib jedem Partner einen anderen Code. Für parallele DealDuo-Aktionen brauchst du Pro. Exportiere bei individuellen Codes die jeweilige Serie separat."
    ],
    "sample": "LENA10 und MIKA10 bieten beide 10 % auf Rucksäcke. Die Einlösungen kannst du getrennt auswerten.",
    "caution": "Ein Code kann auf Gutscheinseiten landen. Die Zahl der Einlösungen allein sagt wenig über den zusätzlichen Umsatz der Kooperation aus."
  },
  "schedule": {
    "title": "Shopify-Rabatte mit Start und Ende planen",
    "intro": "Mit festen Zeiträumen kannst du Aktionen vorbereiten, ohne zum Start im Shop eingeloggt zu sein.",
    "steps": [
      "Stelle in der Gültigkeit Start und Ende ein. Gleiche die Zeitzone des Shops mit dem Versandzeitpunkt deiner Ankündigung ab.",
      "Prüfe, ob andere Aktionen in diesen Zeitraum fallen. Mit Free dürfen sich Einzelaktionen direkt abwechseln."
    ],
    "sample": "Die Freitagsaktion endet am Samstag um 10 Uhr. Die Wochenendaktion startet genau um 10 Uhr. Dafür reicht Free.",
    "caution": "Ein Ende um 00 Uhr liegt am Anfang des gewählten Tages. Soll der Sonntag vollständig zählen, wähle Montag um 00 Uhr."
  },
  "debug": {
    "title": "Warum funktioniert mein Shopify-Rabattcode nicht?",
    "intro": "Teste zuerst einen passenden Artikel ohne andere Rabatte. So kannst du die Ursache Schritt für Schritt eingrenzen.",
    "steps": [
      "Prüfe Schreibweise, Zeitraum und verbleibende Einlösungen. Kontrolliere anschließend den Kunden und den Wert der berechtigten Artikel.",
      "Fehlt nur der Gratisversand, gib eine Lieferadresse ein. Prüfe den gewählten Tarif und entferne testweise Artikel außerhalb der Aktion."
    ],
    "sample": "Bei 10 % Rabatt und kostenlosem Standardversand bleibt Express kostenpflichtig. Wechsle im Checkout auf Standard und vergleiche die Summe.",
    "caution": "Änderungen und Einlösungen können verzögert sichtbar sein. Aktualisiere die Ansicht, bevor du einen Ersatzcode erstellst."
  },
  "stack": {
    "title": "Shopify-Rabatte ohne Konflikte kombinieren",
    "intro": "Für zwei getrennte Rabatte müssen die Kombinationsregeln beider Aktionen zueinander passen.",
    "steps": [
      "Öffne beide Rabatte. Prüfe für jeden, ob die Rabattklasse des jeweils anderen zugelassen ist.",
      "Teste erst jeden Code einzeln und dann beide zusammen. Vergleiche Artikelpreise, Bestellwert und Versand getrennt."
    ],
    "sample": "Bei einem Produktrabatt und einem Versandrabatt muss der erste Versandrabatte zulassen und der zweite Produktrabatte.",
    "caution": "Ein DealDuo-Kombicode verbindet zwei Vorteile in einer Aktion. Ob ein weiterer Code damit funktioniert, hängt weiterhin von den Kombinationsregeln ab."
  }
};
