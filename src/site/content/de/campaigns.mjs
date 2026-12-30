export default {
  "report": {
    "title": "Shopify-Rabattcodes auswerten – was wurde wirklich bezahlt?",
    "metaTitle": "Shopify-Rabattcodes auswerten – mit Beispiel",
    "description": "So wertest du Shopify-Rabattcodes aus, vermeidest doppelt gezählte Bestellungen und trennst Zahlungen, Erstattungen, Warenrabatt und Gratisversand.",
    "intro": "Drei Kunden haben jeweils einen Rabattcode eingelöst und zusammen 270 € bezahlt. Eine Woche später erstattest du 30 €. Wie viel ordnest du der Aktion jetzt zu? Für die Frage, was nach Erstattungen bezahlt wurde, sind es **240 €**. Für die Frage, wie oft der Code zum Einsatz kam, zählen weiterhin die Einlösungen.",
    "sections": [
      {
        "id": "native",
        "title": "Wo finde ich den Umsatz nach Rabattcodes in Shopify?",
        "body": [
          "Öffne im Shopify-Admin die Berichte unter Analytics und suche nach **Umsatz nach Rabattcodes**. Wähle den Zeitraum der Aktion. Prüfe, ob die Zeile den Namen des Rabatts oder den einzelnen Code bezeichnet. Der Bericht kann auch automatische Rabatte enthalten.",
          "Shopify berücksichtigt in diesem [Verkaufsbericht](https://help.shopify.com/de/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) nur den Umsatz der betroffenen Positionen. Enthält eine Bestellung einen rabattierten Rucksack und eine Flasche zum regulären Preis, fließt der Preis der Flasche hier nicht in den Rabattumsatz ein. In der Zahlung für die Bestellung steckt sie trotzdem.",
          {
            "note": "Kombiniert ein Käufer zwei Rabatte, kann dieselbe Bestellung in mehreren Zeilen erscheinen. Verwende eine eindeutige Bestellnummer, wenn du mehrere Aktionen zusammen auswertest."
          }
        ]
      },
      {
        "id": "case",
        "title": "Drei Einmalcodes, eine Erstattung und 240 € Zahlung",
        "body": [
          "Für das Rechenbeispiel erzeugen wir zehn Einmalcodes. Drei werden eingelöst. Jeder gibt 10 % Warenrabatt und übernimmt 4,90 € Standardversand. Alle Preise im Beispiel enthalten die Steuer. Weitere Gebühren fallen nicht an. Nur bei der zweiten Bestellung gibt es später eine Teilerstattung.",
          {
            "table": {
              "head": [
                "Code",
                "Warenwert",
                "Bezahlt",
                "Erstattet",
                "Verbleibend"
              ],
              "rows": [
                [
                  "BEISPIEL-01",
                  "80 €",
                  "72 €",
                  "0 €",
                  "72 €"
                ],
                [
                  "BEISPIEL-02",
                  "100 €",
                  "90 €",
                  "30 €",
                  "60 €"
                ],
                [
                  "BEISPIEL-03",
                  "120 €",
                  "108 €",
                  "0 €",
                  "108 €"
                ],
                [
                  "Gesamt",
                  "300 €",
                  "270 €",
                  "30 €",
                  "240 €"
                ]
              ]
            }
          },
          "Die Kunden haben **30 € Warenrabatt** erhalten. Hinzu kommen **14,70 € Versandrabatt** für drei kostenlose Standardlieferungen. Beide Vorteile sind im Zahlbetrag bereits berücksichtigt. Ziehe sie von den 240 € kein zweites Mal ab.",
          "Der durchschnittlich gezahlte Betrag nach Erstattungen beträgt **240 € ÷ 3 = 80 €**. Die erlassenen 14,70 € sagen dir, was deine Kunden an Versand gespart haben. Was dich der Versand gekostet hat, steht auf der Rechnung deines Versanddienstleisters."
        ]
      },
      {
        "id": "rates",
        "title": "Wann sind drei Einlösungen 30 % und wann 50 %?",
        "body": [
          "Von den zehn erstellten Codes wurden nur sechs verschickt. Mit genau denselben drei Einlösungen kannst du zwei verschiedene Fragen beantworten.",
          {
            "table": {
              "head": [
                "Frage",
                "Rechnung",
                "Ergebnis"
              ],
              "rows": [
                [
                  "Wie viel der Serie ist verbraucht?",
                  "3 eingelöste von 10 erstellten Codes",
                  "30 %"
                ],
                [
                  "Wie viele der ausgegebenen Codes wurden genutzt?",
                  "3 eingelöste von 6 ausgegebenen Codes",
                  "50 %"
                ]
              ]
            }
          },
          "Die erste Zahl hilft bei der Bestandsplanung. Die zweite eignet sich zum Vergleich zweier Aktionen mit Einmalcodes, wenn die Verteilung gleich erfasst wurde. Für eine [Newsletter-Kampagne](guide:newsletter) brauchst du zusätzlich die Zustelldaten aus dem E-Mail-Tool. Eine weitergeleitete Mail kann eine Einlösung erzeugen, ohne dass der ursprüngliche Empfänger selbst bestellt hat."
        ]
      },
      {
        "id": "editor",
        "title": "Wie wertest du Bestellungen nach Rabattcode in DealDuo aus?",
        "body": [
          "In DealDuo kannst du für deine eigenen Aktionen die Bestellungen im gewünschten Zeitraum auswerten. Die Werte beziehen sich auf das Bestelldatum in der Zeitzone des Shops. Stornierte Bestellungen bleiben außen vor. Eine spätere Erstattung ändert den Betrag am ursprünglichen Bestelltag. Rufe denselben Zeitraum nach Ablauf deiner Rückgabefrist erneut ab.",
          "**Einzelne Codes** · Prüfe die Bestellzahl und die Zahlungen nach Erstattungen je Code. Wenn auf einer Bestellung zwei erfasste Codes liegen, wird die ganze Zahlung beiden Codes zugeordnet. Bei 60 € Zahlung siehst du dann zweimal 60 €. Im Gesamtwert zählt die Bestellung einmal mit 60 €.",
          "**Tageswerte** · Die Tages-CSV enthält Bestellzahl, Zahlungen nach Erstattungen, ursprüngliche Waren- und Versandrabatte sowie Erstattungen. Im Beispiel wurden die ersten beiden Bestellungen am selben Tag aufgegeben. Die erste Tageszeile zeigt deshalb 132 € und die zweite 108 €. Die Aufteilung nach Codes liest du separat in der App.",
          "**Einlösungen** · Die Zeitreihe beginnt beim ersten Öffnen der Auswertung. Meldeverzögerungen können Einlösungen auf den Folgetag verschieben. Ein Strich kennzeichnet einen fehlenden Messwert. Die heutige Zahl ist vorläufig."
        ]
      },
      {
        "id": "checklist",
        "title": "So vergleichst du zwei Rabattaktionen",
        "body": [
          {
            "ol": [
              "Lege für jeden Kanal eine [eigene Serie von Shopify-Rabattcodes](guide:bulk) an. Protokolliere, wie viele Codes du tatsächlich ausgegeben hast.",
              "Vergleiche Zeiträume gleicher Länge in derselben Shop-Zeitzone. Lass beiden Aktionen gleich viel Zeit für Rückgaben.",
              "Prüfe bei auffälligen Abweichungen zuerst Stornos, Teilrückzahlungen, Testbestellungen und mehrfach zugeordnete Bestellnummern.",
              "Teile die Zahlungen nach Erstattungen durch die Zahl der ausgegebenen Codes. Im Beispiel sind das 240 € ÷ 6 = 40 € pro ausgegebenem Code. Beziehe dabei auch die ungenutzten ausgegebenen Codes ein.",
              "Für eine Entscheidung über Gratisversand brauchst du zusätzlich die tatsächlichen Versand- und Warenkosten. Wenn du wissen willst, welche Käufe der Rabatt ausgelöst hat, vergleiche zufällig gebildete Gruppen mit und ohne das Angebot."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Warum zeigt Shopify mehr Einlösungen als bezahlte Bestellungen?",
        "a": "Einlösungen, Zahlungen und Bestellungen sind verschiedene Messgrößen. Prüfe die Zählweise des Berichts, den Zahlungsstatus, Stornos, zeitversetzte Meldungen und die gewählte Zeitzone."
      },
      {
        "q": "Wie weit kann ich Rabattcodes in DealDuo rückwirkend auswerten?",
        "a": "Free umfasst bis zu 14 Kalendertage für Bestellungen und sieben für Einlösungen. Pro erweitert die Einlösungshistorie auf bis zu 90 Tage ab Messbeginn. Die Bestellhistorie hängt von den Shopify-Freigaben ab. Für mehr als 60 Tage ist eine zusätzliche Freigabe nötig."
      },
      {
        "q": "Was steht in der Top-10-Liste von DealDuo Pro?",
        "a": "Sie ordnet Codes und Serien nach bisherigen Einlösungen über die gesamte Laufzeit. Für einen Vergleich zweier gleich langer Zeiträume nutzt du die Einlösungszeitreihe. Dafür müssen beide Zeiträume vollständig erfasst sein."
      },
      {
        "q": "Kann ich mit einem Rabattcode meinen zusätzlichen Gewinn messen?",
        "a": "Der Code ordnet Bestellungen einer Aktion zu. Auch Stammkunden, die ohnehin bestellt hätten, können ihn verwenden. Für den zusätzlichen Gewinn brauchst du eine Vergleichsgruppe und eine Rechnung mit deinen tatsächlichen Kosten."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Verkaufsberichte und Umsatz nach Rabattcodes",
        "href": "https://help.shopify.com/de/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Rabattcodes exportieren",
        "href": "https://help.shopify.com/de/manual/discounts/export-discount-codes"
      }
    ],
    "slug": "shopify-rabattcodes-auswerten",
    "kicker": "Auswertung",
    "calculator": {
      "title": "Einlösequote für Einmalcodes berechnen",
      "labels": [
        "Erstellt",
        "Ausgegeben",
        "Eingelöst"
      ],
      "results": [
        "Von allen erstellten Codes",
        "Von den ausgegebenen Codes",
        "Noch nicht ausgegeben"
      ],
      "reset": "Beispiel laden",
      "error": "Gib ganze Zahlen ab null ein. Du kannst höchstens so viele Codes einlösen wie ausgeben und höchstens so viele ausgeben wie erstellen.",
      "download": "Beispiel als Tages-CSV herunterladen",
      "columns": [
        "Datum",
        "Bestellungen",
        "Zahlungen nach Erstattungen",
        "Warenrabatte",
        "Versandrabatte",
        "Erstattungen"
      ]
    }
  },
  "bulk": {
    "title": "Rabattserien in Shopify erstellen und als CSV exportieren",
    "metaTitle": "Shopify-Rabattserien mit bis zu 1.000 Codes",
    "description": "Erstelle eine Rabattserie in Shopify, prüfe die Einmalcodes und exportiere sie als CSV für Newsletter oder Paketbeilagen. Mit Beispiel für 1.000 Karten.",
    "intro": "Du brauchst für 1.000 Pakete jeweils einen anderen Rabattcode. Alle sollen 10 % auf den nächsten Einkauf und kostenlosen Standardversand geben. Mit einer **Rabattserie** legst du die Regeln einmal für alle 1.000 Codes fest. Solche in einem Durchgang erstellten Codes heißen auch Shopify Bulk Codes. Jede Karte trägt einen eigenen Code, der sich genau einmal einlösen lässt.",
    "sections": [
      {
        "id": "choice",
        "title": "Ein Code mit 1.000 Nutzungen oder 1.000 einzelne Codes?",
        "body": [
          "Auf den ersten Blick passen beide Varianten in 1.000 Pakete. Der Unterschied zeigt sich, wenn eine Karte fotografiert und auf einem Gutscheinportal geteilt wird. Ein gemeinsamer Code kann dort das ganze Kontingent verbrauchen. Bei einer Serie aus Einmalcodes ist mit dem geteilten Code nur ein Einkauf möglich.",
          {
            "table": {
              "head": [
                "Ziel",
                "Passende Lösung",
                "Worauf du achten solltest"
              ],
              "rows": [
                [
                  "Offene Aktion für alle",
                  "Gemeinsamer Rabattcode",
                  "Ein Gesamtlimit verteilt die Nutzungen in der Reihenfolge der Käufe."
                ],
                [
                  "Ein Gutschein pro Paket",
                  "Serie individueller Einmalcodes",
                  "Nummeriere die Druckplätze und ordne jedem Platz einen Code zu."
                ],
                [
                  "Ein Vorteil pro Kunde",
                  "Zusätzliche Begrenzung pro Kunde",
                  "Teste dieselbe Kundenidentität mit zwei verschiedenen Codes."
                ]
              ]
            }
          },
          {
            "note": "Ein Einmalcode ist nicht automatisch an eine Person gebunden. Wer zwei gültige Codes besitzt, kann ohne weitere Begrenzung zwei Bestellungen rabattieren. Shopify beschreibt die [unterschiedlichen Nutzungslimits](https://help.shopify.com/de/manual/discounts/discounts-faq)."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "So erstellst du eine Rabattcode-Serie in Shopify",
        "body": [
          {
            "ol": [
              "Lege fest, wo die Codes landen. Trenne Paketbeilagen und Newsletter in zwei Serien. So kannst du die Kanäle später getrennt auswerten.",
              "Lege in DealDuo Pro eine Serie an. Wähle einen Warenrabatt oder kombiniere ihn mit Gratisversand. Für unser Beispiel gelten 10 % auf die gesamte Bestellung und Gratisversand für den Tarif „Standard“. Express bleibt kostenpflichtig.",
              "Prüfe Start, Ende und Zeitzone des Shops. Plane einen eigenen Testcode mit identischen Bedingungen ein. So bleiben alle 1.000 gedruckten Codes unbenutzt.",
              "Wähle die Menge und ein wiedererkennbares Präfix wie PAKET. DealDuo Pro erzeugt 2 bis 1.000 Codes je Serie. Warte die Bestätigung von Shopify ab und vergleiche die Ist-Menge mit deinem Auftrag.",
              "Exportiere die bestätigten Codes als CSV. Vergleiche die Anzahl aller nicht leeren Codes mit der Anzahl eindeutiger Werte. Beide Zahlen müssen vor dem Druck 1.000 ergeben."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Wie viele Serien brauchst du?",
        "body": [
          "Ein Druckauftrag über 1.500 Karten lässt sich in zwei Serien aufteilen. Nutze dieselben Konditionen und zwei verschiedene Präfixe. Das erleichtert die Zuordnung, falls später nur der zweite Karton mit Beilagen fehlt.",
          {
            "table": {
              "head": [
                "Bedarf",
                "Serien in DealDuo Pro",
                "Kontrolle vor der Ausgabe"
              ],
              "rows": [
                [
                  "300 Karten",
                  "1 × 300",
                  "300 verschiedene Codes"
                ],
                [
                  "1.000 Karten",
                  "1 × 1.000",
                  "1.000 verschiedene Codes"
                ],
                [
                  "1.500 Karten",
                  "1 × 1.000 und 1 × 500",
                  "1.500 verschiedene Codes über beide Dateien"
                ]
              ]
            }
          },
          "Vielleicht ist dir in der Shopify-Dokumentation die Zahl 250 begegnet. Die [Admin-API von Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) nimmt bis zu 250 Codes je Aufruf dieser Funktion an. Eine App kann mehrere Aufrufe für eine Serie nutzen. Du musst einen Auftrag über 1.000 Karten also nicht von Hand in vier Dateien zerlegen."
        ]
      },
      {
        "id": "editor",
        "title": "Eine CSV prüfen, bevor sie in den Druck geht",
        "body": [
          "Öffne die CSV über die Importfunktion deiner Tabellenkalkulation. Wähle für den DealDuo-Export UTF-8 und das Semikolon als Trennzeichen. Die Datei enthält Code, Status und Einlösungen. Lies die Codes als Text ein, damit führende Nullen erhalten bleiben. Erstelle dann eine Arbeitskopie mit der Zuordnung zu den Druckplätzen.",
          {
            "table": {
              "head": [
                "Druckplatz",
                "Beispielcode",
                "Status in deiner Liste"
              ],
              "rows": [
                [
                  "0001",
                  "PAKET-7QBK",
                  "Druck freigegeben"
                ],
                [
                  "0002",
                  "PAKET-M9XR",
                  "Druck freigegeben"
                ],
                [
                  "0003",
                  "PAKET-4NDT",
                  "Druck freigegeben"
                ]
              ]
            }
          },
          "Lass dir vor dem Druck die erste, eine mittlere und die letzte Karte als Textprobe zeigen. Stimmen die Werte mit den passenden Zeilen überein? Wenn überall PAKET-7QBK steht, hat der Serienbrief nur den ersten Datensatz übernommen.",
          {
            "note": "Eine CSV mit erfundenen Zeichenfolgen macht noch keinen Code im Checkout gültig. Shopify bietet einen [CSV-Export von Rabattcodes](https://help.shopify.com/de/manual/discounts/export-discount-codes). Ein entsprechender Import über dieselbe Funktion steht nicht zur Verfügung."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Wenn die Erstellung abbricht oder Karten übrig bleiben",
        "body": [
          "Sind erst 749 von 1.000 Codes bestätigt, prüfe zuerst, ob Shopify noch verarbeitet. Setze die vorhandene Serie fort, soweit möglich. Sind die 749 endgültig bestätigt und ist kein Vorgang mehr offen, fehlen genau 251. Prüfe nach dem Ergänzen erneut alle Dateien gemeinsam auf doppelte Werte.",
          "Halte nach der Ausgabe fest, welche Karten im Paket liegen. Der Status „ungenutzt“ bedeutet nur, dass noch keine Einlösung gemeldet wurde. Ein solcher Code kann bereits unterwegs sein. Für den nächsten Versand verwende ausschließlich freie, noch nie zugeteilte Codes.",
          "Wenn du die Codes digital verteilst, hilft dir die [Anleitung für Newsletter-Kampagnen](guide:newsletter). Nach der Aktion kannst du [Einlösungen und Zahlungen je Code auswerten](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "Kann ich Shopify Bulk Codes kostenlos erstellen?",
        "a": "Einen gemeinsamen Rabattcode kannst du direkt in Shopify anlegen. DealDuo Free erlaubt einen aktiven Einzelcode. Das Erstellen einer Serie mit 2 bis 1.000 Einmalcodes gehört zu DealDuo Pro."
      },
      {
        "q": "Kann ich meine eigenen Zeichenfolgen in Shopify hochladen?",
        "a": "Der Rabatt-Export in Shopify ist keine Importfunktion. Für vorgegebene Zeichenfolgen brauchst du eine passende Importlösung oder die Admin-API. Das Beispiel hier beschreibt die Erzeugung neuer Codes in DealDuo."
      },
      {
        "q": "Muss ich für Gratisversand einen zweiten Gutschein drucken?",
        "a": "Nein. Wenn du Warenrabatt und Gratisversand in einer Aktion kombinierst, reicht ein Code pro Karte. Prüfe mit einem passenden Warenkorb, welcher Versandtarif kostenlos wird."
      },
      {
        "q": "Bleiben verteilte Seriencodes nach einem Wechsel zu Free aktiv?",
        "a": "Nach dem Ende der bezahlten Laufzeit pausieren die Pro-Aktionen einschließlich deiner Serien. Plane die Laufzeit deshalb mindestens bis zum Ende der versprochenen Einlösefrist."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Nutzungslimits für Rabatte",
        "href": "https://help.shopify.com/de/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Rabattcodes exportieren",
        "href": "https://help.shopify.com/de/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Shopify-Rabattcodes im Newsletter richtig einsetzen",
    "metaTitle": "Shopify-Rabattcodes im Newsletter versenden",
    "description": "Plane eine Newsletter-Kampagne mit individuellen Shopify-Rabattcodes. Mit Mailvorlage, CSV-Zuordnung, Tests für den Checkout und einer Beispielrechnung.",
    "intro": "Eine Kundin bekommt am Montag einen Gutschein und am Donnerstag eine Erinnerung. Steht in beiden E-Mails derselbe Code? Wenn du das schon vor dem ersten Versand sicherstellst, vermeidest du doppelte Gutscheine und kannst die Aktion später sauber auswerten.",
    "sections": [
      {
        "id": "case",
        "title": "Wie viele neue Codes braucht dein Newsletter?",
        "body": [
          "Du exportierst 500 Zeilen aus deinem Newsletter-Tool. Davon sind 20 doppelt. 30 Personen haben für dieselbe laufende Aktion bereits einen gültigen, ungenutzten Code erhalten. Sie sollen ihren bisherigen Code in der Erinnerung wiedersehen.",
          {
            "table": {
              "head": [
                "Schritt",
                "Rechnung",
                "Ergebnis"
              ],
              "rows": [
                [
                  "Doppelte Kontakte entfernen",
                  "500 − 20",
                  "480 eindeutige Kontakte"
                ],
                [
                  "Vorhandene Zuordnungen übernehmen",
                  "480 − 30",
                  "450 neue Codes nötig"
                ],
                [
                  "Erstversand und Erinnerung trennen",
                  "450 + 30",
                  "480 Personen mit je einem Code"
                ]
              ]
            }
          },
          "Vorausgesetzt, alle dürfen den Newsletter noch erhalten, bereitest du zwei Empfängergruppen vor. Im ersten Versand landen die 450 neuen Zuordnungen. Die übrigen 30 gehören in die Erinnerung. Entferne Abmeldungen und gesperrte Adressen vor jedem Versand erneut."
        ]
      },
      {
        "id": "checklist",
        "title": "Vom Shopify-Code ins richtige Postfach",
        "body": [
          {
            "ol": [
              "Definiere ein Angebot, das in einen Satz passt. Zum Beispiel 10 % auf Rucksäcke ab 60 € Rucksackwert plus kostenlosen Standardversand in Deutschland. Express bleibt kostenpflichtig.",
              "Lege für diese Aktion eine eigene [Serie mit 450 Einmalcodes](guide:bulk) in DealDuo Pro an. Verwende ein eigenes Präfix für den Newsletter. Lege das Ende in der Zeitzone deines Shops fest.",
              "Sichere die Zuordnung von Kontakt-ID, Kampagne und Code. Nutze pro Kampagne ein eigenes Feld oder eine eigene Liste. So überschreibt eine spätere Aktion den Wert der ersten Mail nicht.",
              "Übernimm die Codes ins Newsletter-Tool. Führe für zwei Testkontakte einen echten Testversand mit separaten Testcodes durch. Beide müssen unterschiedliche Werte sehen. Eine erneute Mail an denselben Testkontakt muss den ersten Wert wiederverwenden.",
              "Halte den Versand für Kontakte ohne Code zurück. Prüfe vor dem Start, dass es weder leere Felder noch doppelte Zuordnungen gibt. Ein öffentlicher Ersatzcode würde die Einmalbegrenzung unterlaufen."
            ]
          },
          "DealDuo erstellt die Rabattcodes. Den Versand und die Zuordnung zu Kontakten übernimmt dein E-Mail-System. Beispielsweise kannst du in [Klaviyo eigene Gutscheine per CSV hochladen](https://help.klaviyo.com/hc/en-us/articles/115005084727). Lege dafür eine neue CSV-Datei mit nur einer Spalte namens **Coupon** an. Kopiere ausschließlich bestätigte Codes hinein, die noch niemandem zugeteilt wurden. Status und Einlösungen bleiben in deiner Originaldatei. Prüfe nach dem Import, ob alle 450 Codes angenommen wurden. Wähle für eine Aktion genau einen Weg zur Verteilung. Nutze entweder einen Codepool im Versandtool oder eine feste Zuordnung über ein Kontaktfeld."
        ]
      },
      {
        "id": "editor",
        "title": "Eine Mailvorlage für Rabatt und Gratisversand",
        "body": [
          "**Betreff** · Dein neuer Rucksack kommt versandkostenfrei",
          "**Vorschautext** · Spare 10 % auf Rucksäcke ab 60 € und erhalte kostenlosen Standardversand in Deutschland.",
          "**Text** · Schon den nächsten Ausflug geplant? Bis Sonntag, 14. März 2027, um 23:59 Uhr deutscher Zeit bekommst du 10 % auf Rucksäcke, wenn du für mindestens 60 € Rucksäcke bestellst. Gib dafür im Checkout deinen Einmalcode **[DEIN CODE]** ein. Wir übernehmen den Standardversand innerhalb Deutschlands. Express kostet extra.",
          "**Button** · Rucksäcke ansehen",
          "Ersetze [DEIN CODE] im Mailing durch das tatsächliche Gutscheinfeld deines Versandtools. Verlinke die Rucksack-Kollektion. Wenn du zusätzlich einen Rabattlink einsetzt, prüfe, ob er genau den Code aus dem Text enthält. Ein Kampagnenparameter wie utm_campaign=rucksack_maerz hilft, Klicks der Aktion zuzuordnen. Der eigentliche Gutschein gehört nicht in diesen Parameter."
        ]
      },
      {
        "id": "tests",
        "title": "Drei Warenkörbe vor dem Versand testen",
        "body": [
          "Wir nehmen im Beispiel einen Standardtarif von 4,90 € an. Die Lieferadresse liegt in Deutschland. Der Mindestwert bezieht sich ausschließlich auf Rucksäcke vor Abzug des Rabatts.",
          {
            "table": {
              "head": [
                "Warenkorb",
                "Gewählter Versand",
                "Erwartung"
              ],
              "rows": [
                [
                  "59 € Rucksack und 12 € Flasche",
                  "Standard",
                  "Kein Rabatt, 4,90 € Versand"
                ],
                [
                  "60 € Rucksack",
                  "Standard",
                  "6 € Rabatt, 0 € Versand"
                ],
                [
                  "80 € Rucksack",
                  "Express",
                  "8 € Rabatt, regulärer Expresspreis"
                ]
              ]
            }
          },
          "Schließe mit einem separaten Testcode einen Testkauf ab. Versuche anschließend, ihn erneut einzulösen. Prüfe mit einem zweiten, kurz laufenden Testangebot auch, ob der Gutschein nach Fristende abgelehnt wird."
        ]
      },
      {
        "id": "measure",
        "title": "Die Erinnerung planen und die Kampagne auswerten",
        "body": [
          "Aktualisiere kurz vor der Erinnerung die Liste der Einlösungen und gleiche sie mit den ursprünglichen Zuordnungen ab. Berücksichtige mögliche Meldeverzögerungen. Wer bereits gekauft hat, braucht für dieselbe Aktion keine weitere Aufforderung. Für die übrigen Kontakte genügt der ursprüngliche Code mit einem kurzen Hinweis auf die Frist.",
          "**Beispiel für die Betreffzeile** · Dein Rucksack-Gutschein gilt noch bis Sonntag",
          "Angenommen, alle 450 neuen E-Mails wurden zugestellt und 45 der zugehörigen Einmalcodes wurden eingelöst. Die Einlösequote dieser Gruppe beträgt **45 ÷ 450 = 10 %**. Die 30 früher vergebenen Codes bleiben in dieser Rechnung außen vor. Eine zweite Mail mit demselben Code erhöht die Zahl der ausgegebenen Codes nicht.",
          "Vergleiche danach die [Zahlungen nach Erstattungen und die Versandrabatte](guide:report). Für einen Test mit und ohne Gratisversand kannst du gleich große Gruppen zufällig aufteilen. Halte Produkte, Warenrabatt, Laufzeit und Versandzeitpunkt gleich. Vergleiche für beide Gruppen die Zahlung pro zugestellter Erstmail und prüfe zusätzlich deine tatsächlichen Versandkosten."
        ]
      }
    ],
    "questions": [
      {
        "q": "Brauche ich für jeden Empfänger einen eigenen Newsletter?",
        "a": "Nein. Eine Vorlage mit einem dynamischen Gutscheinfeld reicht, wenn das Versandtool je Empfänger den richtigen Code einsetzt. Teste die endgültige Nachricht vorab mit zwei Kontakten."
      },
      {
        "q": "Kann jemand den Gutschein weiterleiten?",
        "a": "Ja. Eine einmalige Einlösung begrenzt die Nutzung des Codes. Wer ihn zuerst verwendet, kann ihn einlösen, sofern keine weiteren Bedingungen gelten. Prüfe bei exklusiven Aktionen zusätzlich die berechtigte Kundengruppe."
      },
      {
        "q": "Was mache ich mit Codes aus unzustellbaren E-Mails?",
        "a": "Markiere sie getrennt und prüfe die Ursache. Vergib bereits zugeteilte Codes bis zur Klärung kein zweites Mal, auch wenn sie in Shopify noch als ungenutzt erscheinen."
      },
      {
        "q": "Warum stimmen Klicks und eingelöste Codes im Newsletter nicht überein?",
        "a": "Klicks stammen aus dem Versandtool. Eine Bestellung kann nach einem Klick ohne Code erfolgen. Umgekehrt kann jemand den Code abtippen oder weitergeben. Berichte deshalb beide Größen getrennt."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Eigene Gutscheine hochladen",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Rabattcodes verwalten",
        "href": "https://help.shopify.com/de/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
