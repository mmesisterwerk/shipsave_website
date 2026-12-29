export default {
  "hub": "Werkzeuge",
  "tests": "Checkout-Tests",
  "about": "Über DealDuo",
  "hubIntro": "Plane deine Shopify-Aktion mit neun kostenlosen Werkzeugen und Vergleichen. Die Berechnungen laufen direkt in deinem Browser.",
  "testsIntro": "Fünf Tests im Shopify-Entwicklungsshop zeigen, welche Beträge im Checkout ankamen und wann ein Code abgelehnt wurde.",
  "aboutIntro": "DealDuo wird von boncici ecom in Deutschland entwickelt. Unser Ziel ist ein Rabattcode, dessen Wirkung Händler vor dem Versand einer Kampagne nachvollziehen können.",
  "owner": "Entwicklung und Redaktion",
  "method": "So testen wir",
  "methodText": "Wir legen im Shopify-Testshop eine Aktion mit bekannten Preisen an. Wir vergleichen die Summen mit und ohne Code, ändern gezielt eine Bedingung und kontrollieren Warenrabatt und Versand getrennt. Für Einlösungen nutzen wir simulierte Bestellungen. Die Tabellen zeigen Ergebnisse in Euro, ohne Kundendaten.",
  "testNote": "Die Ergebnisse gelten für die getestete Konfiguration. Versandprofile, Kundengruppen und weitere Rabatte können das Ergebnis in deinem Shop verändern.",
  "readTest": "Zum Testbericht",
  "details": "Im Detail",
  "use": "Ausprobieren",
  "readAlso": "Passend dazu",
  "findings": {
    "bulk": "Vier Serien ergaben 2.503 unterschiedliche Codes. Bei der letzten Serie waren nach einer Unterbrechung erst 251 von 252 bestätigt. Nach dem Fortsetzen enthielt die Datei genau 252 eindeutige Codes. Zehn CSV-Exporte dienten zum Abgleich.",
    "shipping": "Bei 100 € Warenwert und 10 € Rabatt kostete DHL Paket regulär 6,49 €. Als Tarifname funktionierte „DHL Paket“. Die längere Überschrift mit Anbietername ließ die Versandkosten stehen. Auch ein Cent unter dem Tarifpreis reichte als Obergrenze nicht aus.",
    "stack": "Zwei kombinierbare Bestellrabatte ergaben 49,99 €. Ein Wechsel des Kundenprofils entfernte genau 5 € Segmentrabatt. Der zweite Rabatt blieb bestehen. Im separaten Gegenversuch mit unvereinbaren Regeln wurden die Nachlässe nicht addiert.",
    "limits": "Je eine simulierte Bestellung pro großer Serie. Shopify lehnte denselben Code beim nächsten Versuch ab und akzeptierte einen anderen aus der Serie. Die Anzeige im Admin folgte mit Verzögerung. Nach dem Beenden waren auch ungenutzte Codes gesperrt.",
    "products": "Bei 10 % ab 60 € und Gratisversand ab 80 € zählten nur die ausgewählten Artikel. Der Zusatzartikel für 24,90 € erfüllte die Versandgrenze nicht mit. Erst ein zweites passendes Stück machte Express kostenlos."
  },
  "copy": "Kopieren",
  "copied": "Kopiert",
  "next": "Neuer Code",
  "download": "CSV herunterladen",
  "prefixHint": "1–10 Buchstaben (A–Z) oder Ziffern",
  "local": "Die Codes entstehen nur im Browser. Aktiviere sie vor dem Verteilen in Shopify. Es gibt keinen Abgleich mit bestehenden Codes.",
  "blank": "Gib gültige Werte in die markierten Felder ein.",
  "postage": "Versandkosten",
  "margin": "Marge vor Rabatt",
  "target": "Gewünschter Restbetrag",
  "impossible": "Die Marge muss größer als der Rabatt sein.",
  "accepted": "Angenommen",
  "excluded": "Abgelehnt",
  "required": "Benötigter Warenwert",
  "eligible": "Berechtigte Artikel",
  "paid": "Übrige Artikel",
  "need": "Was planst du?",
  "simple": "Ein Code für alle Kunden",
  "advanced": "Bestimmter Versandtarif, Preisgrenze oder Lieferland",
  "audience": "Einzelne Kunden, Segmente oder Märkte",
  "threshold": "Eigener Mindestwert für Gratisversand",
  "currencies": "Eigener Rabattbetrag je Währung",
  "longer": "Mehr als 7 Tage Einlösungen oder 14 Tage Bestellungen",
  "exportExisting": "Vorhandene Serie als CSV exportieren",
  "simultaneous": "Mehrere Aktionen gleichzeitig",
  "listOnly": "Vorhandene Codes importieren",
  "basic": "Zwei getrennte Rabatte",
  "auto": "Automatische Kombination",
  "nativeTip": "Für getrennte Aktionen kannst du in Shopify die Kombination gegenseitig erlauben.",
  "autoTip": "Laut Anbieter sind auch automatische Kombinationen aus Produkt-, Bestell- und Versandrabatten möglich.",
  "listTip": "Laut Anbieter kannst du individuelle Codes erzeugen oder bestehende Listen importieren.",
  "comboTip": "Ein Kombicode verknüpft den Warenrabatt mit einer Versandregel. DealDuo unterstützt auch Serien mit bis zu 1.000 Codes.",
  "pages": {
    "bulk": {
      "slug": "shopify-rabattcodes-in-serie",
      "title": "Shopify-Rabattcodes in Serie vorbereiten",
      "intro": "Erzeuge bis zu 1.000 unterschiedliche Codevorschläge mit einem gemeinsamen Präfix. Lade die Liste als CSV für deine Kampagne herunter.",
      "tip": "Drucke erst, wenn die Codes im Shop aktiv sind. In DealDuo Pro legst du die Regeln einmal pro Serie fest und siehst, welche Codes eingelöst wurden."
    },
    "combo": {
      "slug": "shopify-rabatt-gratisversand",
      "title": "Shopify-Rabatt und Gratisversand berechnen",
      "intro": "Vergleiche, was Kunden mit einem Kombicode für Standard und Express bezahlen. Nur Standard ist in dieser Rechnung kostenlos.",
      "tip": "Der Kunde spart den Warenrabatt und den Standardtarif. Wechselt er zu Express, zahlt er den vollen Expresspreis zusätzlich zum reduzierten Warenwert."
    },
    "generator": {
      "slug": "rabattcode-generator",
      "title": "Kostenloser Rabattcode-Generator für Shopify",
      "intro": "Erstelle einen einzelnen Code mit eigenem Präfix. Kopiere ihn direkt in deinen Shopify-Rabatt oder erstelle eine neue Variante.",
      "tip": "Das Präfix hilft beim Wiedererkennen. Begrenze die Verwendung in Shopify auf eine Einlösung, wenn der Code nur einmal gelten soll."
    },
    "csv": {
      "slug": "shopify-csv-export",
      "title": "Shopify-Rabattcodes als CSV testen",
      "intro": "Filtere eine Beispielserie nach Einlösestatus und lade nur die passenden Zeilen herunter. So kannst du das Format vor dem Import prüfen.",
      "tip": "Öffne die Datei als UTF-8 mit Semikolon als Trennzeichen. Ungenutzte Codes können bereits in einer E-Mail verschickt worden sein."
    },
    "products": {
      "slug": "shopify-produktrabatt",
      "title": "Shopify-Produktrabatt im gemischten Warenkorb",
      "intro": "Berechne 10 % Rabatt nur auf ausgewählte Produkte. Vergleiche die beiden Versandregeln mit Artikeln außerhalb der Aktion.",
      "tip": "Bei der strengen Regel schließt ein fremder Artikel den Gratisversand aus. Bei der Wertgrenze zählen nur passende Artikel. Der Warenrabatt bleibt in beiden Fällen auf diese beschränkt."
    },
    "compare": {
      "slug": "shopify-rabatt-app-vergleich",
      "title": "Shopify-Rabatt-Apps im Vergleich",
      "intro": "Welche Lösung passt zu deiner Aktion? Vergleiche Shopify, DealDuo, OneCode und Bulk Discount Code Bot anhand von vier konkreten Aufgaben.",
      "tip": "Die Angaben zu anderen Apps stammen aus den verlinkten App-Store-Einträgen. Wir haben die Fremd-Apps nicht selbst getestet. Prüfe Tarife und Voraussetzungen beim jeweiligen Anbieter."
    },
    "shipping": {
      "slug": "gratisversand-rechner",
      "title": "Gratisversand-Rechner für Shopify",
      "intro": "Ab welchem Warenwert bleiben nach Rabatt und Versand noch genug Euro pro Bestellung übrig? Berechne die Schwelle mit deinen eigenen Kosten.",
      "tip": "Teile Versandkosten und gewünschten Restbetrag zusammen durch die Marge nach Abzug der Rabattquote. Verwende Nettowerte auf derselben Basis und rechne weitere Kosten in den Restbetrag ein."
    },
    "plans": {
      "slug": "free-oder-pro",
      "title": "DealDuo Free oder Pro für deinen Shop?",
      "intro": "Wähle deine nächste Aktion und vergleiche die geplanten Tarife in der Rechnungswährung deines Shops.",
      "tip": "Für eine Aktion nach der anderen reicht Free, sofern die Regeln in Free enthalten sind. Auch bei nur einem Code brauchst du Pro für einen separaten Versandmindestwert oder eine bestimmte Zielgruppe. Die Abrechnung richtet sich nach der Shopify-Rechnung deines Shops, unabhängig von der Währung im Checkout."
    },
    "newsletter": {
      "slug": "newsletter-rabattcodes",
      "title": "Shopify-Rabattcodes für den Newsletter planen",
      "intro": "Wie viele neue Codes fehlen noch? Ziehe doppelte Kontakte und bereits versorgte Empfänger von deiner Liste ab.",
      "tip": "Zähle bereits versorgte Personen erst nach dem Entfernen der Duplikate. Bei einer Erinnerung übernimmt jeder Kontakt seinen bisherigen Code."
    }
  },
  "csvCode": "Rabattcode",
  "redemptions": "Einlösungen",
  "csvUsed": "Eingelöst",
  "csvUnused": "Ungenutzt",
  "contactTitle": "Kontakt zum DealDuo-Team",
  "hubTitle": "Shopify-Werkzeuge für Rabattaktionen",
  "testsTitle": "Fünf Checkout-Tests mit Shopify",
  "reportTitles": {
    "bulk": "2.503 Rabattcodes und zehn CSV-Dateien",
    "shipping": "DHL Paket und die Preisgrenze von 6,49 €",
    "stack": "Zwei Rabatte und ein Kundenwechsel",
    "limits": "Was passiert beim zweiten Einlösen?",
    "products": "Welche Artikel zählen zur Versandgrenze?"
  },
  "batches": "Serien mit bis zu 1.000 Codes",
  "match": "Passende Lösung"
};
