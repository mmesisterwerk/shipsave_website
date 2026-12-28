export default {
  "code": {
    "title": "Was passiert, wenn der Kunde den Code vergisst?",
    "text": "Das ist die entscheidende Frage vor der Einrichtung. Versprichst du jedem Besucher ab 60 € kostenlosen Versand, ist eine automatische Versandaktion sinnvoll. Verbinde sie mit einem separaten Rabatt für den Newsletter. Soll dagegen ausschließlich die Person mit dem Code den Versand sparen, wäre dieselbe Automatik ein teurer Fehler. Sie würde auch bei einem Kauf ohne Newsletter-Code greifen. Prüfe deshalb zuerst einen Warenkorb ohne Code und notiere den Preis für beide Versandarten. Erst danach gibst du den Code ein. Im folgenden Test kostete die Ware 60 €. Der Kombicode senkte den Warenwert um 10 % und machte nur den ausgewählten Tarif kostenlos. Bei Express blieben die 6 € Warenrabatt erhalten.",
    "q": "Warum kostet der Wechsel zu Express mehr als die Differenz zwischen beiden Versandpreisen?",
    "answer": "Mit dem Wechsel entfällt der vollständige Preisnachlass auf den Standardversand. Du zahlst also den normalen Expresspreis, sofern der Shop keinen gesonderten Nachlass anbietet. Informiere Kunden darüber, bevor sie den Tarif wählen.",
    "focus": {
      "title": "Wann sind 10 € günstiger als 10 %?",
      "body": [
        "Vergleiche zwei Angebote mit identischem Gratisversand. Beide gelten für die gesamte Bestellung. Im ersten Fall gibst du 10 € pro Bestellung, im zweiten 10 % auf den Warenwert. Bei 60 € Ware sinkt die Summe auf 50 € mit Festbetrag oder auf 54 € mit Prozenten. Für den Kunden ist der Festbetrag hier um 4 € besser.",
        "Bei 100 € sind beide Varianten gleich viel wert. Bei 150 € spart der Kunde mit 10 % bereits 15 €. Du findest den Gleichstand, indem du den Festbetrag durch den Prozentsatz als Dezimalzahl teilst. In diesem Beispiel ergibt 10 geteilt durch 0,10 genau 100. Der identische Versandvorteil ändert diesen Punkt nicht.",
        "Bei teuren Artikeln hilft ein fester Bestellrabatt, die Kosten der Kampagne einzuschätzen. Prüfe mit zwei Stück im Warenkorb, dass ein zugesagter Zehn-Euro-Rabatt insgesamt nur einmal abgezogen wird. Berücksichtige für deine Kalkulation zusätzlich das Porto, das du selbst übernimmst. Eine Anleitung dazu findest du im Ratgeber zum [Mindestbestellwert](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Den genauen Namen eines berechneten Tarifs finden",
    "text": "In einem Testshop erschien zunächst überhaupt kein DHL-Tarif. Erst nach Einrichtung eines Versandorts mit vollständiger Adresse und verfügbarem Bestand konnten wir die Regel mit einem tatsächlich berechneten Preis prüfen. Der Artikel kostete 100 €, der Tarif 6,49 €. Nach 10 € Warenrabatt waren ohne Versandvorteil noch 96,49 € fällig. Zwischen den Versuchen entfernten wir den Code. Die Summe musste jedes Mal auf 106,49 € zurückkehren. Dadurch ließ sich der Einfluss der einzelnen Regel erkennen.",
    "q": "Was trage ich ein, wenn der Anbieter im Checkout vor dem Tarifnamen steht?",
    "answer": "Übernimm zunächst den Dienstnamen aus der Versandkonfiguration. Im Test funktionierte „DHL Paket“. Die längere Überschrift „DHL Germany DHL Paket“ führte zum regulären Versandpreis. Prüfe die Schreibweise mit einer echten Testadresse."
  },
  "express": {
    "title": "Vier Regeln am selben Warenkorb vergleichen",
    "text": "Für einen Artikelpreis von 80 € bleiben nach 10 % Rabatt 72 €. Standard kostet im ersten Beispiel 4,90 €, Express 12,90 €. Im zweiten Fall wird ein lokaler Kurier für 5 € angeboten, Standard kostet 6 €. Vergleiche, welche Versandart bei jeder Regel kostenlos wird. Eine Preisgrenze ist dann sinnvoll, wenn du deine Versandkosten deckeln möchtest. Eine feste Auswahl ist sinnvoll, wenn du ausdrücklich eine bestimmte Liefergeschwindigkeit versprochen hast.",
    "q": "Was passiert, wenn der günstigste Tarif zweimal vorkommt?",
    "answer": "Im Beispiel mit zwei gleich teuren Tarifen erfüllen beide die Preisbedingung. Soll nur einer davon kostenlos sein, wähle ihn ausdrücklich aus. Kontrolliere die Auswahl nach einer Umbenennung oder Preisänderung."
  },
  "margin": {
    "title": "Was ein teureres Paket an deiner Grenze ändert",
    "text": "Rechne ein zweites Mal mit den Kosten eines größeren Pakets. Bei 40 % Marge, 10 % Rabatt und 13 € gewünschtem Restbetrag stehen von jedem zusätzlichen Euro noch 30 Cent für die Versandkosten zur Verfügung. Schon 3 € mehr Porto erhöhen die notwendige Bestellsumme um 10 €. Runde die erforderliche Schwelle erst ganz am Ende auf. Ein knapp zu niedriger Wert lässt sich bei vielen kleinen Bestellungen später kaum ausgleichen.",
    "q": "Kann ich einfach den Versandpreis aus meinem Checkout einsetzen?",
    "answer": "Nur wenn er deinen tatsächlichen Aufwand abbildet. Für die Kundensicht zählt der erlassene Tarif, für deine Kalkulation die Summe aus Porto, Verpackung und weiteren Kosten je Bestellung."
  },
  "welcome": {
    "title": "Den Wechsel vom Neukunden zum Bestandskunden testen",
    "text": "Nutze ein Testprofil ohne Bestellung und ein zweites mit Bestellhistorie. Markiere für jeden Versuch, welches Profil Shopify im Checkout tatsächlich erkannt hat. Wechsle anschließend im selben Warenkorb das Profil. Beobachte, ob der Nachlass verschwindet. So erkennst du eine falsch gesetzte Kundenbedingung schneller als bei zwei Bestellungen mit unterschiedlichen Artikeln. Die Tabelle zeigt das gewünschte Ergebnis für 80 € Warenwert, 10 % Rabatt und 4,90 € Standardversand.",
    "q": "Ist ein neuer Newsletter-Abonnent automatisch ein Neukunde?",
    "answer": "Nein. Auch Stammkunden können den Newsletter zum ersten Mal abonnieren. Entscheide, ob die bisherige Bestellzahl oder die Anmeldung ausschlaggebend sein soll. Prüfe die passende Gruppe in Shopify."
  },
  "link": {
    "title": "Den Link in drei getrennten Schritten prüfen",
    "text": "Ein Klick verrät zunächst nur, ob die Zielseite erreichbar ist. Prüfe dann, ob die ausgewählte Variante zur Aktion gehört. Vergleiche zuletzt die Summe im Checkout mit einer manuellen Eingabe des Codes in einer zweiten, frischen Sitzung. Wenn nur die manuelle Eingabe funktioniert, kontrolliere die Zieladresse nach allen Weiterleitungen deines Newsletter-Dienstes. Prüfe dabei insbesondere, ob der Teil hinter dem Fragezeichen noch vollständig vorhanden ist.",
    "q": "Warum sollte ich nicht meinen persönlichen Einmalcode als Beispiel im Newsletter zeigen?",
    "answer": "Die URL kann weitergeleitet oder kopiert werden. Bei einer Serie muss jedes Empfängerfeld auf den zugewiesenen Code verweisen. Für öffentlich sichtbare Beispiele eignet sich ein ungültiger Mustercode."
  },
  "bulk": {
    "title": "Was bei einem Abbruch nach 251 Codes passiert",
    "text": "Für die Abnahme haben wir vier getrennte Serien angelegt. Zwei enthielten jeweils 1.000 Codes, die kleineren 251 und 252. Beim Erstellen der letzten Serie verließen wir die App. Nach dem Wiederöffnen bestätigte Shopify zunächst 251 von 252 Codes. Kopieren und Export waren noch gesperrt. Nach der Wartezeit setzten wir dieselbe Serie fort. Die endgültige Datei enthielt genau 252 eindeutige Codes. Dadurch konnten wir vermeiden, die gesamte Aktion ein zweites Mal zu erstellen. Die Tabelle zeigt den Stand nach je einer simulierten Bestellung aus den beiden großen Serien.",
    "q": "Warum sind 1.000 Codes in der Übersicht nur eine Zeile?",
    "answer": "Eine Serie teilt sich Laufzeit, Zielgruppe und Rabatt. Öffne diese Zeile für die einzelnen Codes. Sollen zwei Gruppen unterschiedliche Beträge oder Laufzeiten bekommen, lege zwei getrennte Aktionen an.",
    "focus": {
      "title": "Wie viele Codes kannst du noch verteilen?",
      "body": [
        "Stell dir eine Serie mit 1.000 verschiedenen Codes vor. 600 liegen bereits als Karten in versendeten Paketen, 150 wurden per E-Mail verschickt. Keine Person hat zwei Codes bekommen. In der Übersicht stehen bisher 120 Einlösungen und 880 ungenutzte Codes. Wie viele kannst du für die nächste Messe drucken?",
        "**Es sind höchstens 250.** Von 1.000 erstellten Codes sind 750 bereits vergeben. Unter den 880 ungenutzten stecken noch 630, die eine Person erhalten und bisher nicht eingelöst hat. Würdest du alle ungenutzten drucken, könnten zwei Personen dieselbe Zeichenfolge vorlegen. Nur die erste könnte sie einlösen.",
        "Gleiche die Codes aus dem [vollständigen CSV-Export](guide:csv) mit den beiden Verteilerlisten ab. Schließe auch fehlgeschlagene oder ungeklärte Sendungen vorerst aus. Arbeite immer mit dem gesamten Code als Schlüssel. Markiere die Zeilen für die Messe schon bei der Übergabe an die Druckerei als reserviert. Wenn am Freitag jemand einen früher versendeten Code einlöst, ändern sich die Einlösungen, die Anzahl frei verfügbarer Messekarten bleibt gleich."
      ]
    }
  },
  "csv": {
    "title": "Wie du einen Export auf Vollständigkeit prüfst",
    "text": "Im Testshop haben wir für jede große Serie eine Datei vor der Einlösung und danach je einen Gesamtexport sowie beide Statusfilter heruntergeladen. Die kleinen Serien kamen mit je einem Gesamtexport hinzu. Alle zehn Dateien waren UTF-8-kodiert und verwendeten Semikolons. In der App stehen Code, Status und Einlösungen in getrennten Spalten. Die kostenlose Website-Demo nutzt eigene Beispieldaten. Verwende für den echten Import die Datei aus der App. Die Tabelle zeigt die beiden großen Serien jeweils nach einer simulierten Bestellung.",
    "q": "Was tun, wenn alle Werte in derselben Spalte landen?",
    "answer": "Öffne in der Tabellenkalkulation den Import für Textdateien. Wähle UTF-8 und das in der ersten Zeile sichtbare Trennzeichen. Setze das Format der Codespalte auf Text und prüfe eine Zeile, bevor du die Datei speicherst."
  },
  "products": {
    "title": "Welcher Warenwert löst den Versandvorteil aus?",
    "text": "Im Test kostete der ausgewählte Artikel 60 €, der ausgeschlossene Zusatzartikel 24,90 €. Beide zusammen erreichten rechnerisch 84,90 €. Für die Versandgrenze von 80 € fehlten trotzdem noch 20 €. Erst ein zweites passendes Stück löste den Versandvorteil aus. Der Code gewährte ab 60 € einen Warenrabatt von 10 %. Die Tabelle zeigt die tatsächlich angezeigten Summen mit dem regulär 9,99 € teuren Expressversand.",
    "q": "Was ändert sich bei der strengeren Regel?",
    "answer": "Ein einziger Artikel außerhalb der Auswahl verhindert den Gratisversand auch dann, wenn der restliche Warenwert hoch genug ist. Im Test blieb der Warenrabatt auf dem passenden Artikel erhalten."
  },
  "newsletter": {
    "title": "Welche Empfänger benötigen einen neuen Code?",
    "text": "Stell dir eine Liste mit 500 Anmeldungen vor. Nach dem Entfernen von 20 doppelten Einträgen bleiben 480 Kontakte. Davon haben 30 Personen bereits einen gültigen Code aus derselben Aktion. Du benötigst nur 450 neue Zuordnungen. Führe für den Versand eine Liste mit interner Kontaktkennung, Code und Versanddatum. Im Export der App stehen keine Empfängerdaten. Öffne erst dann den Versand für alle, wenn ein Test mit zwei verschiedenen Empfängern funktioniert.",
    "q": "Was mache ich mit einer leeren Codezeile?",
    "answer": "Halte die betreffende Nachricht zurück und prüfe die Zuordnung. Ein allgemeiner Ersatzcode im E-Mail-Template würde den Sinn der individuellen Vergabe aufheben und könnte weitergegeben werden."
  },
  "customers": {
    "title": "Die Kundenauswahl mit zwei Profilen überprüfen",
    "text": "Im Testshop verwendeten wir zwei künstliche Profile und denselben Warenkorb mit 60 € Warenwert und 4,99 € Versand. Der Code gab der ausgewählten Person 7 € Nachlass. Zunächst war Profil B ausgewählt. Anschließend ersetzten wir die Auswahl durch ein Segment, das nur Profil A enthielt. Zuletzt wechselten wir wieder zu B. Die Preise wechselten jeweils mit. Dafür mussten wir keine Bestellung abschließen.",
    "q": "Was passiert, wenn ich der App später den Kundenzugriff entziehe?",
    "answer": "Im Test blieb die gespeicherte Einschränkung im Checkout bestehen. Zum erneuten Öffnen der eingeschränkten Aktion verlangte der Editor den Lesezugriff. Eine Aktion für alle Kunden ließ sich weiterhin öffnen."
  },
  "limits": {
    "title": "Einmal pro Code oder einmal pro Person?",
    "text": "Zwei Kunden teilen sich einen öffentlichen Code. Mit einem Gesamtlimit von eins gewinnt die erste abgeschlossene Bestellung. Mit einem Limit je Kunde können beide bestellen. Bei einer Serie erhält jede Person einen eigenen Code. Wer zwei gültige Codes aus dieser Serie hat, kann sie nacheinander einsetzen. Prüfe vor dem Druck von Karten, ob du die Zahl der Karten, die Zahl der Bestellungen oder die Zahl der Käufer beschränken möchtest.",
    "q": "Wie kann der Checkout den Code schon ablehnen, obwohl der Zähler null zeigt?",
    "answer": "Im Test war die erneute Einlösung nach der simulierten Bestellung bereits gesperrt. Die Anzeige im Admin folgte später. Ein zweiter, noch ungenutzter Code derselben Serie funktionierte im selben Test."
  },
  "creator": {
    "title": "Reichweite und Einlösungen auseinanderhalten",
    "text": "Eine Partnerin verteilt 200 einzeln zugeordnete Codes, ein zweiter Partner 80. Die erste Gruppe liefert 30 Einlösungen, die zweite 20. Bei reinen Stückzahlen führt die erste Gruppe. Gemessen an den verteilten Codes liegt die zweite mit 25 % vor der ersten mit 15 %. Die Rechnung ist nur möglich, wenn du die tatsächliche Verteilung dokumentiert hast. Für einen öffentlich geposteten Code ist die Zahl der Empfänger meist unbekannt.",
    "q": "Darf ich aus den Einlösungen direkt die Provision berechnen?",
    "answer": "Prüfe zuerst die vereinbarte Berechnungsgrundlage. Ein eingelöster Code enthält keine Aussage darüber, ob die Bestellung später storniert oder retourniert wurde. Gleiche die Daten vor einer Abrechnung mit den Bestellungen ab."
  },
  "schedule": {
    "title": "Wie zwei Aktionen lückenlos aufeinanderfolgen",
    "text": "Bei der Planung zählt die im Shop angezeigte Uhrzeit. Lege für die erste Aktion ein Ende fest, bevor du den Start der zweiten setzt. Behandle das Ende als ersten Zeitpunkt, zu dem der alte Code nicht mehr gelten soll. Die Tabelle verwendet Samstag um 10 Uhr als Übergabe. Sie zeigt die Belegung für zwei DealDuo-Einzelaktionen. Ein offener Endzeitpunkt kann auch eine erst Wochen später geplante Aktion überschneiden.",
    "q": "Was muss ich bei der Zeitumstellung beachten?",
    "answer": "Bei der Umstellung im Herbst kann dieselbe Uhrzeit zweimal vorkommen. Kontrolliere den angezeigten UTC-Versatz. Im Frühjahr fällt eine Stunde aus. Wähle für den Start nach Möglichkeit eine eindeutige Uhrzeit."
  },
  "debug": {
    "title": "Was die Endsumme über den Fehler verrät",
    "text": "Erstelle zuerst einen Kontrollwarenkorb mit 80 € berechtigter Ware, 4,90 € Standardversand und ohne weitere Aktion. Der erwartete Code soll 10 % Rabatt und kostenlosen Standardversand bringen. Aus dem Endpreis kannst du jetzt ablesen, welcher Vorteil fehlt. Die Tabelle ist eine Rechenhilfe für diese Konstellation. Sobald andere Rabatte, Steuern oder Versandarten ins Spiel kommen, musst du die Vergleichswerte neu bestimmen.",
    "q": "Wann lohnt es sich, einen neuen Code anzulegen?",
    "answer": "Erst wenn du geprüft hast, ob der ursprüngliche Code schon gespeichert, eingelöst oder noch nicht aktiv ist. Ein neuer Name behebt weder eine falsche Zielgruppe noch eine unerreichbare Versandgrenze.",
    "focus": {
      "title": "Was verrät der Betrag an der Kasse?",
      "body": [
        "Im folgenden Beispiel stehen 80 € Warenwert und 4,90 € Versand auf dem Spiel. Bleibt die Summe bei 84,90 €, greift keiner der beiden Vorteile. Zeigt der Checkout **76,90 €**, hat Shopify die 8 € Warenrabatt bereits abgezogen. Lass den Rabattwert unverändert und suche bei der Versandart, der Lieferadresse oder dem Mindestwert für Gratisversand weiter.",
        "Bei **80 €** ist in diesem Beispiel nur das Porto weggefallen. Entferne den Code und beobachte den Versandpreis. Bleibt er bei null, bietet der Shop möglicherweise ohnehin kostenlosen Versand an. Teste eine kostenpflichtige Versandart, um den Beitrag des Codes zu erkennen. Die erwarteten 72 € kannst du erst dann dem Kombicode zuordnen, wenn ohne ihn beide Vorteile wieder verschwinden.",
        "Hält der Fehler an, reichen für eine erste Rückfrage die Uhrzeit mit Zeitzone, der Wert der passenden und übrigen Artikel, das Lieferland, der genaue Tarifname sowie der Betrag vor und nach der Eingabe. Schneide persönliche Angaben und noch gültige Einmalcodes aus dem Screenshot. Bei mehreren Aktionen hilft außerdem das Ergebnis des [Tests beider Rabatte](guide:stack) einzeln und zusammen."
      ]
    }
  },
  "stack": {
    "title": "Eine Kombination von einer Kundeneinschränkung unterscheiden",
    "text": "Wir haben in einem Shopify-Testshop zwei kombinierbare Bestellrabatte eingerichtet. Einer davon galt nur für ein bestimmtes Kundensegment. Mit berechtigtem Profil kostete die Bestellung 49,99 €. Nach dem Wechsel zum ausgeschlossenen Profil entfernte Shopify genau 5 € Nachlass. Die Aktion für alle blieb aktiv. Das ist ein anderer Befund als ein Konflikt zwischen den beiden Rabattarten. Halte den Warenkorb beim Test unverändert und wechsle nur das Kundenprofil.",
    "q": "Kann ein Kombicode einen weiteren Versandrabatt erhalten?",
    "answer": "Pro Bestellung kann nur ein Versandrabatt greifen. Soll ein zusätzlicher Warenrabatt hinzukommen, prüfe, ob er alle beteiligten Rabattklassen des Kombicodes erlaubt und die Freigabe umgekehrt ebenfalls passt."
  }
};
export const hints = {
  "ifRejected": "Wenn Shopify Codes ablehnt",
  "switchPlan": "Beim Wechsel zu Free",
  "ending": "Beim Beenden",
  "clock": "Bei der Zeitumstellung kann eine Uhrzeit fehlen oder zweimal vorkommen. Prüfe dann den Zeitversatz zu UTC."
};
