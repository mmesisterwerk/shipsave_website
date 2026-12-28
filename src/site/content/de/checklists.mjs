export default {
  "code": {
    "title": "Die Aktion vom Versprechen her planen",
    "steps": [
      "Schreibe den Satz auf, der später auf dem Banner steht. „10 % auf alle Rucksäcke und kostenloser Standardversand ab 80 €“ lässt offen, ob die 80 € für den ganzen Warenkorb gelten. Nenne ausdrücklich den Wert der ausgewählten Rucksäcke, wenn nur sie zählen.",
      "Lege fest, ob für beide Vorteile dieselbe Schwelle gelten soll. Möchtest du den Warenrabatt bereits ab 60 € geben und die Versandkosten erst ab 80 € übernehmen, brauchst du auch einen Test zwischen den beiden Grenzen. Ein Warenkorb für 70 € darf dann nur den Warenrabatt bekommen.",
      "Lege eine zweite Bestellung mit gleichem Wert und anderen Artikeln daneben. Vergleiche die Produktzeilen und den Versand. Wenn nur die Gesamtsumme geprüft wird, kann ein fälschlich höherer Warenrabatt einen fehlenden Versandvorteil verdecken."
    ]
  },
  "help": {
    "title": "Den Fehler im Versandprofil eingrenzen",
    "steps": [
      "Entferne alle Codes und gib die vollständige Lieferadresse ein. Fehlt der gewünschte Tarif schon jetzt, prüfe das Versandprofil des konkreten Artikels, das Liefergebiet und die Bedingungen für Gewicht oder Preis. Ein Rabatt kann einen fehlenden Tarif nicht erzeugen.",
      "Nimm für den nächsten Versuch nur einen lieferbaren Artikel aus einem Standort mit Bestand. Ist der Tarif wieder da, ergänze nacheinander die übrigen Positionen. Notiere, bei welchem Artikel sich die angezeigte Auswahl ändert. Prüfe dort zuerst das zugehörige Profil.",
      "Vergleiche bei berechneten Preisen denselben Artikel mit zwei Postleitzahlen im vorgesehenen Gebiet. Halte den exakten Dienstnamen und den Betrag vor dem Anwenden des Codes fest. Anhand dieser zwei Angaben kannst du die passende Regel bestimmen."
    ]
  },
  "express": {
    "title": "Vor der Ankündigung die Randfälle testen",
    "steps": [
      "Wähle die teuerste Adresse für Standardversand und die günstigste für Express aus deinen Liefergebieten. Miss die Tarife mit dem gleichen Paket. Bei gewichtsabhängigen Preisen wiederholst du das Ganze mit einem zweiten Artikel. So erkennst du, ob eine Tarifstufe die Reihenfolge umdreht.",
      "Lege die Preisgrenze im Test genau auf den Standardpreis. Senke sie anschließend um einen Cent und entferne den Rabatt zwischen den Versuchen. Nur im ersten Fall sollte der Preis innerhalb der Grenze liegen. Ein bereits regulär kostenloser Tarif eignet sich für diesen Vergleich nicht.",
      "Prüfe, wie der Checkout reagiert, wenn Standard am Zielort fehlt. Bei einer festen Auswahl bleibt Express dann zum regulären Preis verfügbar, sofern der Shop ihn anbietet. Nenne dieses Gebiet in der Aktion nur, wenn du dort die Zusage auch erfüllen kannst."
    ]
  },
  "margin": {
    "title": "Eine belastbare Grenze für dein Sortiment finden",
    "steps": [
      "Nimm drei häufige Bestellungen aus dem Shop. Ermittle je Bestellung den Umsatz ohne Steuer und ziehe die Einkaufskosten der enthaltenen Artikel ab. Teile den verbleibenden Betrag durch den Umsatz. Nutze für einen vorsichtigen ersten Test die niedrigste dieser drei Margen.",
      "Unterscheide feste Kosten pro Paket und Kosten, die mit dem Umsatz steigen. Erhöhe für eine zusätzliche feste Bearbeitungsgebühr den Zähler der Rechnung. Eine prozentuale Gebühr mindert dagegen den verbleibenden Anteil des Umsatzes. Achte darauf, welche Bezugsgröße dein Zahlungsdienst tatsächlich verwendet.",
      "Prüfe den ermittelten Grenzwert an einer Bestellung mit genau dieser Summe und an einer knapp darüber. Erfordert die zweite Bestellung ein weiteres Paket, können die zusätzlichen Versandkosten den Mehrerlös übersteigen. In diesem Fall hilft eine Einschränkung auf wirtschaftlich passende Kollektionen."
    ]
  },
  "welcome": {
    "title": "Den Empfängerkreis vor dem Versand prüfen",
    "steps": [
      "Lege fest, was dein Shop unter einem Erstkauf versteht. Für eine Aktion ohne bisherige Bestellung eignet sich ein Segment mit der Bedingung `number_of_orders = 0`. Kontrolliere die angezeigten Mitglieder, bevor du den Rabatt mit dem Segment verbindest.",
      "Wähle für den ersten Test einen vorhandenen Kundeneintrag ohne Bestellung. Lege daneben einen bereits aktiven Käufer bereit. Die Vorschau im Editor simuliert eine Berechtigung. Welche Person Shopify tatsächlich erkennt, zeigt sich nach Eingabe der Kontaktdaten im Checkout.",
      "Überprüfe separat den Weg eines neuen Gastes, der noch keinen Kundeneintrag hat. Ein leerer Bestellverlauf eines bekannten Profils und ein unbekannter Besucher sind unterschiedliche Ausgangslagen. Wenn du eine Anmeldung voraussetzt, erkläre diesen Schritt direkt in der Willkommensmail."
    ]
  },
  "link": {
    "title": "Wenn ein Klick die richtige Seite, aber keinen Rabatt öffnet",
    "steps": [
      "Kopiere den ursprünglichen Link in ein privates Browserfenster. Lege den passenden Artikel erst nach dem Aufruf in den Warenkorb. Prüfe, ob die Eingabe des Codes im Checkout noch notwendig ist. Eine automatische Weiterleitung auf die richtige Kategorie genügt als Nachweis nicht.",
      "Sende die finale E-Mail mit eingeschalteter Klickmessung an eine eigene Adresse. Öffne die Nachricht aus der Mail-App und gehe auf demselben Gerät bis zum Checkout. Ein Wechsel vom integrierten Browser in einen anderen Browser kann eine neue Sitzung beginnen.",
      "Lege bei einem Fehler die ursprüngliche und die aufgerufene Zieladresse nebeneinander. Fehlt der Code bereits im versendeten Link, prüfe das Vorlagenfeld. Bleibt der Code sichtbar und lehnt Shopify ihn ab, prüfe den Rabattzeitraum und die Artikel im Warenkorb."
    ]
  },
  "bulk": {
    "title": "Den Druck von 1.000 Gutscheinkarten vorbereiten",
    "steps": [
      "Teile die Auflage nach den tatsächlich unterschiedlichen Angeboten auf. Erhalten alle Personen denselben Betrag mit derselben Laufzeit, genügt eine Serie. Für unterschiedliche Aktionszeiträume oder Zielgruppen legst du getrennte Serien an. Das Präfix hilft beim Wiederfinden und ersetzt keine Teilnahmebedingung.",
      "Gib der Serie einen Namen, der auch nach einigen Monaten verständlich ist. Halte den Vertriebskanal, die vorgesehene Menge und das Ablaufdatum in deinem Produktionsauftrag fest. Gib den Auftrag erst an die Druckerei weiter, wenn die App alle Codes bestätigt hat und die Exportmenge mit dem Auftrag übereinstimmt.",
      "Lass dir vor dem vollständigen Druck einen Abzug mit der ersten und letzten Zeile zeigen. Kontrolliere Bindestriche und Zeichen, die in der gewählten Schrift ähnlich aussehen. Wenn du einen Code durch eine abgeschlossene Testbestellung einlöst, nimm ihn aus der Auflage heraus."
    ]
  },
  "csv": {
    "title": "Drei Dateien miteinander abgleichen",
    "steps": [
      "Exportiere die Serie einmal vollständig. Filtere anschließend nach eingelösten und danach nach ungenutzten Codes. Entferne vor beiden Filterexporten jeden Suchbegriff, falls du alle Einträge des jeweiligen Status benötigst. Andernfalls ist die Summe kleiner als die Gesamtdatei.",
      "Vergleiche die Anzahl der eindeutigen Werte in der Codespalte mit der Zahl der Datenzeilen. Die Überschrift zählt nicht mit. Suche dann jeden Code des Gesamtexports in den zwei gefilterten Dateien. Jeder aktive Eintrag sollte zum selben Zeitpunkt genau einem Status zugeordnet sein.",
      "Wenn während der Exporte jemand bestellt, können die Ergebnisse voneinander abweichen. Aktualisiere die Übersicht und wiederhole den Vergleich in einem ruhigen Zeitfenster. Notiere Datum, Uhrzeit und Filter gemeinsam mit der Datei, die du anschließend weiterverwendest."
    ]
  },
  "products": {
    "title": "Produktauswahl oder Kollektion verwenden",
    "steps": [
      "Wähle einzelne Produkte für eine feste Liste, etwa drei bestimmte Rucksäcke im Abverkauf. Bei einer saisonalen Aktion, deren Sortiment sich laufend ändert, kannst du die Aktion an eine Kollektion binden. Kontrolliere, welche Varianten der ausgewählten Produkte dazugehören.",
      "Lege in Shopify einen passenden und einen ausgeschlossenen Artikel mit ähnlichem Preis bereit. Tausche die beiden im Warenkorb gegeneinander aus, ohne den Mindestwert zu unterschreiten. Prüfe, ob der Nachlass genau der ausgewählten Position folgt.",
      "Füge als dritten Versuch beide zusammen hinzu. Achte bei einem festen Betrag darauf, wie er auf die passenden Positionen verteilt wird. Entferne danach den ursprünglich berechtigten Artikel. Für den verbleibenden ausgeschlossenen Artikel darf weder ein Warenrabatt noch ein daran gebundener Versandvorteil übrig bleiben."
    ]
  },
  "newsletter": {
    "title": "Den Versand gegen doppelte Zuordnungen absichern",
    "steps": [
      "Erstelle vor dem Import eine Arbeitskopie mit genau zwei wichtigen Spalten, der stabilen Kontaktkennung und dem zugewiesenen Code. Sortiere nur die gesamte Tabelle. Wenn du bloß die Codespalte neu sortierst, passen zuvor verschickte Codes nicht mehr zu den Empfängern.",
      "Prüfe die Vorlage mit einem ausgefüllten und einem leeren Testfeld. Lege vorab fest, ob bei fehlendem Wert die Nachricht zurückgehalten oder ein anderer Inhalt versendet wird. Kontrolliere, ob der sichtbare Code und der Code im Aktionslink übereinstimmen.",
      "Teste einen erneuten Versand an dieselbe interne Adresse. Die Erinnerung soll die bestehende Zuordnung übernehmen. Lege bei einem fehlgeschlagenen Versand keinen neuen Code an, solange der alte noch gültig und derselben Person zugeordnet ist."
    ]
  },
  "customers": {
    "title": "Eine Kulanzaktion gezielt absichern",
    "steps": [
      "Entscheide, ob ein einzelner Kundeneintrag oder eine dauerhaft gepflegte Gruppe die richtige Auswahl ist. Für eine einmalige Entschuldigung eignet sich der direkte Eintrag. Ein Segment erleichtert wiederkehrende Aktionen für mehrere berechtigte Kunden.",
      "Öffne die Auswahl und überprüfe den Namen in Shopify, falls mehrere Einträge gleich heißen. Vergib einen neutralen Code ohne persönliche Daten. Bei einer späteren Weiterleitung der Nachricht bleibt die Auswahl im Rabatt die maßgebliche Einschränkung.",
      "Setze ein passendes Ablaufdatum und ein Gesamtlimit von eins. Melde dich im Test mit dem berechtigten Profil an und wechsle anschließend zur ausgeschlossenen Person. Die Unterschiede müssen sichtbar sein, bevor du die Nachricht verschickst."
    ]
  },
  "limits": {
    "title": "Das passende Limit für deine Aktion wählen",
    "steps": [
      "Entscheide zuerst, was knapp ist. Für ein einzelnes Gewinnspiel mit genau einem Preis genügt ein gemeinsamer Code mit einem Gesamtlimit. Für eine Aktion mit den ersten 100 Käufern kannst du das Gesamtlimit mit einer Beschränkung je Kunde verbinden.",
      "Sollen alle Empfänger eine eigene Chance haben, teile unterschiedliche Einmalcodes aus. Bewahre die Zuordnung zwischen Person und Code separat auf. Der Einlösestatus verrät dir, ob der Code verwendet wurde. Daraus geht nicht hervor, wer ihn ursprünglich empfangen sollte.",
      "Prüfe einen Grenzfall im Testmodus. Eine Eingabe im Warenkorb zeigt, ob die Bedingungen gerade erfüllt sind. Für den Nachweis der tatsächlichen Einlösesperre brauchst du eine abgeschlossene Testbestellung und anschließend einen neuen Checkout mit demselben Code."
    ]
  },
  "creator": {
    "title": "Ein kurzes Briefing für jeden Partner erstellen",
    "steps": [
      "Notiere den genauen Code, die beworbene Kollektion, den Zeitraum mit Zeitzone und die Ausnahmen beim Versand. Ergänze einen Kauf, der die Bedingungen erfüllt, und einen, der sie knapp verfehlt. So kann der Partner Rückfragen beantworten, ohne die Regeln selbst auszulegen.",
      "Für einen öffentlichen Beitrag eignet sich ein gemeinsamer Code pro Partner. Für eine begrenzte Verteilung an ausgewählte Mitglieder nutze eine eigene Serie. Vermeide identische Präfixe für mehrere Partner, wenn du später die Daten manuell zuordnen möchtest.",
      "Vereinbare einen einheitlichen Auswertungszeitpunkt. Notiere, wann der Beitrag tatsächlich erschienen ist. Wenn ein Partner zwei Tage später startet, vergleiche gleich lange Zeiträume und halte die tatsächliche Zahl der ausgegebenen Codes fest."
    ]
  },
  "schedule": {
    "title": "Ein Ende ohne böse Überraschungen festlegen",
    "steps": [
      "Schreibe die letzte gültige Minute der Aktion aus Kundensicht auf. Soll der Code bis einschließlich Sonntag 23:59 Uhr gelten, ist der erste ausgeschlossene Zeitpunkt Montag 00:00 Uhr. Gleiche die Angaben mit der Zeitzone des Shops ab.",
      "Prüfe alle derzeit aktiven und geplanten DealDuo-Aktionen auf Überschneidungen. Ein täglicher Newsletter und ein Wochenendangebot können sich nur wenige Minuten überschneiden und dennoch gleichzeitig aktiv sein. Ein Entwurf allein verkauft noch keinen Rabatt.",
      "Teste den Wechsel kurz vor der Grenze und erneut danach mit derselben Artikelkombination. Lade den Checkout zwischen den Versuchen neu. Bei einem offenen Browserfenster kann der zuletzt angezeigte Betrag älter sein als der aktuelle Stand der Aktion."
    ]
  },
  "debug": {
    "title": "Die Ursache mit einem Gegenversuch bestätigen",
    "steps": [
      "Wird der Code sofort abgelehnt, öffne ihn im Admin und vergleiche die genaue Schreibweise mit der Nachricht. Prüfe die Shop-Zeitzone, das Anfangsdatum, das Ende und das Gesamtlimit. Ein noch geplanter Code kann in der Übersicht bereits sichtbar sein.",
      "Wird der Code akzeptiert, aber der erwartete Betrag fehlt, entferne alle ausgeschlossenen Artikel. Prüfe bei einem Prozentwert, auf welchen Betrag Shopify ihn angewendet hat. Ein Preisnachlass von 6 € auf einen Warenkorb von 80 € kann bei nur 60 € passenden Artikeln korrekt sein.",
      "Füge zuletzt die entfernten Artikel und weitere Rabatte einzeln wieder hinzu. Wenn der Fehler erst beim zweiten Code auftritt, kannst du die Kombinationsregeln prüfen. Wenn die Lieferadresse den Unterschied macht, beginne mit der Versandzone und den dort verfügbaren Tarifen."
    ]
  },
  "stack": {
    "title": "Die Rabattklassen beider Aktionen abgleichen",
    "steps": [
      "Schreibe für jeden Rabatt auf, ob er Produkte, die Bestellung oder den Versand betrifft. Ein Kombicode kann mehr als eine dieser Klassen umfassen. Prüfe beim zweiten Rabatt, ob er die beteiligten Klassen zulässt. Öffne danach den ersten und prüfe die Gegenrichtung.",
      "Teste den Warenkorb einmal mit dem ersten und einmal mit dem zweiten Code. Halte nach jeder Eingabe die einzelnen Produktpreise und den Versand fest. Wenn schon der Einzeltest fehlschlägt, kläre die Berechtigung, bevor du die Kombination bearbeitest.",
      "Vergleiche beide Codes zusammen. Eine zusätzliche automatische Aktion kann im Hintergrund bereits wirken. Prüfe, ob der erwartete Nachlass auf die Produkte oder erst auf die reduzierte Zwischensumme gerechnet wird. Bei unterschiedlichen Berechnungsgrundlagen entspricht die Ersparnis nicht immer der Summe der beiden Einzeltests."
    ]
  }
};
