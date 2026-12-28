export const appDescription = "DealDuo ist eine Shopify-App in Entwicklung. Sie soll mit einem einzigen Rabattcode einen prozentualen oder festen Bestellrabatt und kostenlosen Versand für ausgewählte Versandarten gewähren. Den kostenlosen Rechner kannst du bereits ohne Installation nutzen.";
export const appTitle = "Shopify-App für Rabatt und Gratisversand mit einem Code";
export const updates = [
  {
    "key": "code",
    "title": "Shopify-Rabatte kombinieren oder einen App-Code nutzen?",
    "metaTitle": "Shopify-Rabattkombinationen oder ein gemeinsamer Code?",
    "intro": "Shopify kann kompatible Bestell- und Versandrabatte kombinieren. Sollen beide Vorteile ausschließlich durch dieselbe Codeeingabe ausgelöst werden, kommt ein App-Rabatt mit beiden Rabattklassen infrage.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Ein Prozentgutschein und ein Paketwagen mit Häkchen stehen für zwei Vorteile."
    },
    "sources": [
      {
        "label": "Shopify-Hilfe zu Rabattkombinationen",
        "href": "https://help.shopify.com/de/manual/discounts/discount-combinations"
      },
      {
        "label": "Shopify-Entwicklerdokumentation zu App-Rabatten (Englisch)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "Sinkt der Warenpreis, aber der Versand bleibt kostenpflichtig? Prüfe zuerst, ob der gewählte Tarif an der Lieferadresse verfügbar und für die Aktion zugelassen ist. Teste danach den Mindestwert ohne weitere Codes.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Eine Lupe neben einem Lieferwagen steht für die Prüfung der Versandart."
    },
    "sources": [
      {
        "label": "Shopify-Hilfe zu Versandrabatten",
        "href": "https://help.shopify.com/de/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Shopify-Hilfe zu Rabattkombinationen",
        "href": "https://help.shopify.com/de/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-gratisversand-express-ausschliessen",
    "kicker": "Versandregeln",
    "title": "Shopify: Nur Standardversand kostenlos anbieten",
    "metaTitle": "Shopify-Gratisversand ohne Expressversand",
    "description": "So schließt du teure Versandtarife in Shopify aus und erkennst, wann eine Preisgrenze allein für kostenlosen Standardversand nicht ausreicht.",
    "teaser": "Wann reicht ein Preislimit, und wann musst du eine bestimmte Versandart auswählen?",
    "intro": "Wenn Express immer teurer ist als Standard, kannst du in Shopify beim Versandrabatt Tarife über einem Höchstbetrag ausschließen. Liegen beide Preise zu nah beieinander, entscheidet die Versandart.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Das passende Limit finden",
        "body": [
          "Notiere je Lieferzone den höchsten Standardpreis und den niedrigsten Expresspreis. Ein einheitliches Limit funktioniert nur, wenn der erste Wert kleiner ist als der zweite.",
          "Bei Standard für 4,90 € und Express für 12,90 € passt ein Limit von 5 €. Aktiviere im Rabatt für kostenlosen Versand den Ausschluss teurerer Tarife und trage 5 € ein."
        ]
      },
      {
        "title": "Wann die Preisgrenze scheitert",
        "body": [
          "In einer zweiten Zone kostet Standard 6 €, ein lokaler Kurier mit Expresszustellung aber nur 5 €. Ein Limit von 6 € würde hier beide einschließen. Auch die Regel „günstigster Tarif“ würde den Kurier wählen.",
          "Wenn die Zusage „nur Standard“ lautet, brauchst du eine Regel für genau diesen Tarif. Eine solche Auswahl ist für DealDuo vorgesehen."
        ]
      },
      {
        "title": "Die Zusage im Checkout testen",
        "body": [
          "Teste je Zone denselben Warenkorb mit Standard und Express. Bei 80 € und 10 % Rabatt sollen 72 € für Standard und 84,90 € für Express zu 12,90 € erscheinen.",
          "Prüfe auch eine Adresse, die nur Express zulässt. Bleibt der Versand dort kostenpflichtig und der Bestellrabatt erhalten, stimmt die Regel mit deinem Angebot überein."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Standardversand mit Häkchen und Expressversand mit Aufpreis."
    },
    "sources": [
      {
        "label": "Shopify-Hilfe zu Versandrabatten",
        "href": "https://help.shopify.com/de/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Shopify-Entwicklerdokumentation zu App-Rabatten (Englisch)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "gratisversand-mindestbestellwert-berechnen",
    "kicker": "Kalkulation",
    "title": "Ab wann lohnt sich Gratisversand mit Rabatt?",
    "metaTitle": "Mindestbestellwert für Gratisversand berechnen",
    "description": "Berechne die Versandfreigrenze für deine Shopify-Aktion mit Marge, Paketkosten und Zielbeitrag. Mit Beispielen für 10 % und 8 € Rabatt.",
    "teaser": "Berechne, ab welchem Warenwert nach Rabatt und Versand genug übrig bleibt.",
    "intro": "Teile Versandkosten plus gewünschten Deckungsbeitrag durch die Rohertragsmarge abzüglich des prozentualen Rabatts. Die Formel setzt eine konstante Marge voraus. Rechne mit Nettowerten vor Rabatt.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Die tatsächlichen Kosten ansetzen",
        "body": [
          "Du verkaufst Ware für 100 € netto, die dich 60 € kostet. Deine Marge beträgt 40 %. Nach 10 % Rabatt bleiben 30 € vor Versand. Verwende die eigenen Paketkosten, auch wenn Kunden sonst weniger zahlen.",
          "Nimm beispielsweise 5 € für Porto und Verpackung und plane 13 € Deckungsbeitrag pro Bestellung ein. Weitere variable Kosten sind im Beispiel ausgeklammert."
        ]
      },
      {
        "title": "Prozent und Festbetrag vergleichen",
        "body": [
          "Bei 10 % Rabatt beträgt die Grenze **(5 € + 13 €) ÷ (0,40 − 0,10) = 60 €**. Zur Kontrolle bleiben von 60 € nach 36 € Wareneinsatz, 6 € Rabatt und 5 € Versand genau 13 €.",
          "Bei 8 € Festbetrag wandert der Rabatt in den Zähler. **(5 € + 13 € + 8 €) ÷ 0,40 = 65 €**. Dafür brauchst du also 5 € mehr Warenwert."
        ]
      },
      {
        "title": "Vor dem Start nachrechnen",
        "body": [
          "Teste die Rechnung mit einem margenschwachen Warenkorb und ergänze Zahlungsgebühren oder erwartete Retourenkosten. Erreicht der Prozentsatz des Rabatts die Marge, finanziert auch ein höherer Warenwert den Versand in diesem Modell nicht.",
          "Übertrage die Nettogrenze auf die Preisanzeige deines Shops. Der DealDuo-Rechner zeigt Kundensummen. Deinen Wareneinsatz kennt er nicht."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Rechner und steigende Balken mit einer markierten Schwelle."
    },
    "sources": [
      {
        "label": "Shopify zu Versandkosten und Marge (Englisch)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Shopify-Hilfe zu Versandrabatten",
        "href": "https://help.shopify.com/de/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-erstbesteller-rabatt",
    "kicker": "Neukunden",
    "title": "Shopify-Rabatt nur für die erste Bestellung einrichten",
    "metaTitle": "Shopify-Erstbestellerrabatt mit Kundensegment",
    "description": "Begrenze deinen Willkommensrabatt in Shopify auf Kunden ohne Bestellung und prüfe, ob auch der Gratisversand exklusiv bleibt.",
    "teaser": "Warum „einmal pro Kunde“ allein keinen Erstbestellerrabatt ergibt.",
    "intro": "Erstelle in Shopify ein Kundensegment mit `number_of_orders = 0` und beschränke den Rabatt auf dieses Segment. Ein Nutzungslimit allein lässt auch Bestandskunden zu, die den Code noch nie eingelöst haben.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Zwei Bedingungen getrennt festlegen",
        "body": [
          "Speichere das Segment unter Kunden und wähle es in der Kundenberechtigung des Rabatts aus. Aktiviere zusätzlich die einmalige Nutzung pro Kunde, wenn du Wiederholungen begrenzen willst.",
          "Die Bestellhistorie regelt, wer teilnehmen darf. Das Nutzungslimit regelt, wie oft dieselbe Person diesen Rabatt einlösen kann."
        ]
      },
      {
        "title": "Was passiert mit dem Versand?",
        "body": [
          "Ein allgemein verfügbarer automatischer Versandrabatt kann weiterhin Stammkunden zugutekommen. Sollen beide Vorteile exklusiv sein, prüfe die Berechtigung auch am Versandrabatt und erlaube die Kombination auf beiden Seiten.",
          "Ein gemeinsamer Code vereinfacht die Eingabe. Ob eine App auch dein Kundensegment unterstützt, musst du getrennt prüfen."
        ]
      },
      {
        "title": "Drei aussagekräftige Testfälle",
        "body": [
          "Verwende zwei Testprofile mit identischem Warenkorb und derselben Lieferadresse. Gib im Checkout die zugehörige E-Mail-Adresse oder Telefonnummer ein. Das Profil ohne Bestellung soll mit Code beide Vorteile erhalten, das mit früherer Bestellung keinen.",
          "Teste das neue Profil zusätzlich ohne Code. Ist der Versand bereits gratis, entscheide vor dem Versand des Newsletters, ob das beabsichtigt ist."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Kundenprofil mit Häkchen neben einem Gutschein für die erste Bestellung."
    },
    "sources": [
      {
        "label": "Shopify-Hilfe zu Kundensegmenten und Rabattlinks",
        "href": "https://help.shopify.com/de/manual/discounts/managing-discounts"
      },
      {
        "label": "Shopify-Hilfe zu Rabattkombinationen",
        "href": "https://help.shopify.com/de/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "dateModified": "2026-12-28",
    "slug": "shopify-rabattlink-erstellen",
    "kicker": "Newsletter",
    "title": "Shopify-Rabattlink für eine Kollektion erstellen",
    "metaTitle": "Shopify-Rabattcode per Link automatisch anwenden",
    "description": "Erstelle einen Shopify-Rabattlink mit Weiterleitung zur Kollektion. So testest du den Code aus der E-Mail und erkennst die Grenze bei App-Rabatten.",
    "teaser": "Leite Leser direkt zur passenden Kollektion und übergib den Code beim Klick.",
    "intro": "Für einen aktiven Shopify-Code kannst du im Rabattbereich einen teilbaren Link kopieren. Mit `?redirect=/collections/sale` öffnet er die gewünschte Kollektion. Ob der Rabatt greift, hängt weiter von seinen Bedingungen ab.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Den Link zusammensetzen",
        "body": [
          "Öffne unter Rabatte den gespeicherten Code und kopiere den Link zum Teilen. Ersetze in diesem Beispiel Domain, Code und Kollektionspfad durch deine eigenen Werte.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Was der Link tatsächlich übergibt",
        "body": [
          "Ein teilbarer Link übergibt einen Rabatt. Der Zielpfad bestimmt nur die geöffnete Seite. Er schränkt die berechtigten Produkte nicht ein und fügt keinen zweiten Versandrabatt hinzu.",
          "Für einen von einer Drittanbieter-App erstellten Code bietet der Shopify-Admin keinen solchen Link an. Nutze dafür die Anleitung der jeweiligen App. DUO10 ist hier ein Beispiel."
        ]
      },
      {
        "title": "Den echten Newsletter testen",
        "body": [
          "Öffne die Testmail auf dem Smartphone in einer frischen Browsersitzung. Tippe auf die Schaltfläche, prüfe die Kollektion und lege einen berechtigten Artikel in den Warenkorb.",
          "Kontrolliere nach Eingabe der Adresse den Bestellrabatt und die Versandkosten getrennt. Wiederhole den Kaufweg ohne Link in einer neuen Sitzung, um automatische Rabatte zu erkennen.",
          "Prüfe vor dem Versand auch, wie schnell die Kollektion lädt. Mit unserem kostenlosen Tool [PageSpeed:Pilot](https://page-speed-pilot.com/de/#check) kannst du die Ladezeiten auf dem Smartphone und am Desktop vergleichen."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Ein Link verbindet den Newsletter mit einem Rabattgutschein."
    },
    "sources": [
      {
        "label": "Shopify-Hilfe zu Kundensegmenten und Rabattlinks",
        "href": "https://help.shopify.com/de/manual/discounts/managing-discounts"
      }
    ]
  }
];
