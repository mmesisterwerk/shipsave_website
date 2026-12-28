export default {
  "code": [
    {
      "q": "Muss der Kunde zwei Codes eingeben?",
      "a": "Ein DealDuo-Kombicode löst beide Vorteile aus, sobald die jeweiligen Bedingungen erfüllt sind."
    },
    {
      "q": "Gilt der Festbetrag pro Stück?",
      "a": "Im Beispiel ziehen wir 10 € einmal von der Bestellung ab, auch bei zwei Rucksäcken."
    },
    {
      "q": "Wann reicht ein automatischer Versandrabatt?",
      "a": "Wenn auch Käufer ohne Aktionscode ab der Schwelle keine Versandkosten zahlen sollen."
    }
  ],
  "help": [
    {
      "q": "Warum gibt es vor der Adresse keinen Preis?",
      "a": "Die verfügbaren Tarife hängen unter anderem von der Lieferzone ab. Gib zuerst die vollständige Adresse ein."
    },
    {
      "q": "Was verrät ein Versuch ohne Rabatt?",
      "a": "Fehlt der Tarif schon dann, prüfe Versandprofil, Gewicht und Bestand."
    },
    {
      "q": "Weshalb ändert ein zweiter Artikel die Auswahl?",
      "a": "Er kann ein anderes Versandprofil haben oder eine Gewichtsgrenze überschreiten."
    }
  ],
  "express": [
    {
      "q": "Wie schließe ich Express zuverlässig aus?",
      "a": "Wähle gezielt den Standardtarif und prüfe eine Adresse, an der nur Express verfügbar ist."
    },
    {
      "q": "Was gilt genau am Preislimit?",
      "a": "Ein Tarif für 5 € fällt noch unter eine Grenze von 5 €."
    },
    {
      "q": "Wird ein Tarif für 6 € um 5 € billiger?",
      "a": "Nein. Liegt er über der Grenze von 5 €, bleiben die vollen 6 € fällig."
    }
  ],
  "margin": [
    {
      "q": "Welche Kosten sollte ich einrechnen?",
      "a": "Berücksichtige Porto, Verpackung und die Kosten für das Packen der Bestellung."
    },
    {
      "q": "Wie wirkt sich ein zweites Paket aus?",
      "a": "Rechne den Grenzwert mit beiden Paketen neu. Der zusätzliche Verkauf deckt das Porto womöglich nicht."
    },
    {
      "q": "Was bedeutet eine negative Restmarge?",
      "a": "Bei diesen Annahmen deckt auch ein höherer Warenkorb die Fixkosten nicht. Senke den Nachlass oder ändere das Sortiment."
    }
  ],
  "welcome": [
    {
      "q": "Wie finde ich Profile ohne Bestellung?",
      "a": "Filtere in Shopify nach null Bestellungen und prüfe die Mitglieder des Segments."
    },
    {
      "q": "Reicht einmal pro Kunde für eine Erstbestellung?",
      "a": "Nein. Auch Bestandskunden könnten diesen Code erstmals verwenden."
    },
    {
      "q": "Wie prüfe ich den Gastkauf?",
      "a": "Teste eine bisher unbekannte Kontaktadresse getrennt von einem bestehenden Profil ohne Kauf."
    }
  ],
  "link": [
    {
      "q": "Wo steht der Code im Link?",
      "a": "Direkt nach /discount/. Die gewünschte Zielseite folgt als redirect-Parameter."
    },
    {
      "q": "Wie teste ich eine Weiterleitung?",
      "a": "Öffne die fertige Nachricht in einer frischen Sitzung und prüfe den Rabatt an der Kasse."
    },
    {
      "q": "Brauche ich den Code auch als Text?",
      "a": "Das ist hilfreich, wenn jemand auf einem anderen Gerät weiter einkauft."
    }
  ],
  "bulk": [
    {
      "q": "Kann ich 1.500 Codes aufteilen?",
      "a": "Ja. Erstelle beispielsweise zwei Serien mit 1.000 und 500 Codes und gleichem Regelwerk."
    },
    {
      "q": "Was mache ich bei einem abgebrochenen Lauf?",
      "a": "Öffne die bestehende Serie, aktualisiere den Stand und setze sie bei Bedarf fort."
    },
    {
      "q": "Wie viele Codes darf ich drucken?",
      "a": "Nur bestätigte, noch nicht vergebene Codes. Ziehe Reservierungen und Testeinlösungen ab."
    }
  ],
  "csv": [
    {
      "q": "Exportiere ich nur die aktuelle Seite?",
      "a": "Der Export umfasst alle Treffer der aktiven Suche und Filter."
    },
    {
      "q": "Wie erhalte ich führende Nullen?",
      "a": "Importiere die Codespalte als Text, bevor die Tabellenkalkulation Zahlen umwandelt."
    },
    {
      "q": "Warum fehlen Zeilen im Gesamtexport?",
      "a": "Lösche Suchbegriff und Statusfilter und aktualisiere die Serie vor dem erneuten Export."
    }
  ],
  "products": [
    {
      "q": "Zählen ausgeschlossene Artikel zum Mindestwert?",
      "a": "Der Mindestwert bezieht sich auf den Wert der ausgewählten Artikel vor dem Rabatt."
    },
    {
      "q": "Wie viele Kollektionen kann ich wählen?",
      "a": "Bis zu 100. Die Zugehörigkeit zu einer ausgewählten Kollektion genügt."
    },
    {
      "q": "Gilt die Produktauswahl auch für Varianten?",
      "a": "Ja, die Auswahl eines Produkts umfasst alle seine Varianten."
    }
  ],
  "newsletter": [
    {
      "q": "Kann ich denselben Code in der Erinnerung verwenden?",
      "a": "Ja. Behalte die ursprüngliche Zuordnung bei und berücksichtige bereits eingelöste Codes."
    },
    {
      "q": "Welche Spalte verbinde ich mit dem Mailing?",
      "a": "Ordne jedem stabilen Kontaktkennzeichen genau einen Code zu."
    },
    {
      "q": "Was prüfe ich vor dem Massenversand?",
      "a": "Vergleiche bei zwei Testempfängern jeweils den sichtbaren Code mit dem Linkziel."
    }
  ],
  "customers": [
    {
      "q": "Was ist bei Namensgleichheit zu tun?",
      "a": "Prüfe die passende Kundenkarte in Shopify, bevor du den Rabatt speicherst."
    },
    {
      "q": "Muss der Kunde in jedem Segment sein?",
      "a": "Die Mitgliedschaft in einem der ausgewählten Segmente reicht aus."
    },
    {
      "q": "Bleibt die Einzelperson im Entwurf?",
      "a": "Wähle sie nach dem Öffnen des Entwurfs erneut aus."
    }
  ],
  "limits": [
    {
      "q": "Wie begrenze ich die Aktion auf 100 Käufe?",
      "a": "Setze bei einem gemeinsamen Code das Gesamtlimit auf 100."
    },
    {
      "q": "Kann eine Person zwei Seriencodes einlösen?",
      "a": "Ja, bei getrennten Bestellungen mit unterschiedlichen gültigen Codes."
    },
    {
      "q": "Wann kann ich die Sperre prüfen?",
      "a": "Schließe eine Testbestellung ab und versuche denselben Code in einem neuen Checkout."
    }
  ],
  "creator": [
    {
      "q": "Wann nutze ich pro Creator nur einen Code?",
      "a": "Bei einem öffentlichen Beitrag reicht oft ein eigener gemeinsamer Code pro Partner."
    },
    {
      "q": "Wie berechne ich die Einlösequote?",
      "a": "Teile die Einlösungen durch die tatsächlich ausgegebenen Codes und multipliziere mit 100."
    },
    {
      "q": "Wie vergleiche ich versetzte Starts?",
      "a": "Vergleiche beispielsweise jeweils die ersten sieben Tage ab Veröffentlichung."
    }
  ],
  "schedule": [
    {
      "q": "Wie lasse ich den ganzen Sonntag gelten?",
      "a": "Setze das Ende auf Montag um 00:00 Uhr in der Shop-Zeitzone."
    },
    {
      "q": "Können zwei Aktionen direkt aufeinanderfolgen?",
      "a": "Ja, die nächste kann zur Endzeit der vorherigen beginnen."
    },
    {
      "q": "Wie beende ich eine Aktion vorzeitig?",
      "a": "Setze das Ende auf jetzt und speichere die Änderung."
    }
  ],
  "debug": [
    {
      "q": "Warum fehlen genau die Portokosten als Ersparnis?",
      "a": "Prüfe, ob die gewählte Versandart und der Mindestwert für Gratisversand passen."
    },
    {
      "q": "Warum sinkt der Preis nur um 6 € statt 8 €?",
      "a": "Bei 10 % und 60 € berechtigter Ware beträgt der Nachlass 6 €, auch wenn der gesamte Warenkorb 80 € wert ist."
    },
    {
      "q": "Was gehört in die Supportanfrage?",
      "a": "Sende Tarif, Uhrzeit und Summen vor und nach dem Rabatt. Schwärze Kundendaten und gültige Codes."
    }
  ],
  "stack": [
    {
      "q": "Wo erlaube ich die Kombination?",
      "a": "Prüfe die erlaubten Rabattklassen in beiden Aktionen."
    },
    {
      "q": "Warum scheitert die Kombination nur bei einem Profil?",
      "a": "Eine der Aktionen kann auf ein bestimmtes Kundensegment beschränkt sein."
    },
    {
      "q": "Kann ein automatischer Rabatt mitwirken?",
      "a": "Ja. Prüfe deshalb, was der Checkout schon vor der Codeeingabe abzieht."
    }
  ]
};
