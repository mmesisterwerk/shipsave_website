# 07 · Website und Google

[Zur Website-Übersicht](../README.md)

**Umgesetzt** · Die Website liegt zweisprachig vor. Aktuell führt die Hauptaktion zum lokalen Rechner. Die folgenden Installationshinweise und Screenshots sind für den späteren App-Start vorgesehen.

**Empfehlung** · Ja, eine kleine öffentliche Website für DealDuo aufsetzen. Sie kann eine konkrete Frage beantworten, bevor der Händler den App-Namen kennt. Der eingebettete Editor sitzt hinter der Shopify-Anmeldung. Eine öffentliche Seite erreicht auch Menschen, die über Google nach einem Rabatt mit kostenlosem Versand suchen. Eine gute Platzierung ist nicht garantiert.

**Reihenfolge** · Nach dem ersten funktionierenden Checkout echte Screenshots und geprüfte Ergebnisse auf der Produktseite zeigen. Während des Shopify-Reviews vorbereiten. Verlinkung zur Installation erst nach einem funktionierenden Listing aktivieren. Wenn die App noch nicht verfügbar ist, nur den echten Status zeigen. Keine Attrappe eines Installationsbuttons und kein Shop-Domain-Formular.

## 1. Was zum Start genügt

Statisch erzeugtes HTML, mobil lesbar, ohne CMS und ohne Login. Zwei inhaltlich eigenständige Seiten je Sprache sowie Hilfs- und Betreiberinformationen. Die englische Fassung beschreibt gleichwertige Inhalte in natürlichem Englisch. Keine Massenproduktion fast identischer Suchwortseiten.

| Pfad | Aufgabe | Inhalt |
|---|---|---|
| `/de/` und `/en/` | Produkt verstehen und ausprobieren | Nutzen, echte Ansicht des Editors und des Checkouts, kurzes Beispiel, unterstützte Aktionen und Einschränkungen, Preis, App-Store-Link |
| `/de/ratgeber/shopify-rabattcode-gratisversand/` | Die deutsche Suchfrage ausführlich beantworten | Wann zwei kombinierbare Rabatte genügen, wann der Versand nur per Code freigeschaltet werden soll, Festbetrag und Prozente, Test mit Express |
| `/en/guides/shopify-discount-code-free-shipping/` | Englischer Ratgeber | One code for free shipping and a fixed or percentage discount. Gleiche fachliche Beispiele mit klarer Währung. |
| Je Sprache eine Hilfeseite | Rückfragen und Fehlversuche abfangen | Noch keine Adresse, abweichender Tarifname, Preisgrenze, zu niedriger Warenwert, fremde Aktion, abweichende Währung |
| Kontakt, Datenschutz und Betreiberangaben | Erreichbarkeit und Transparenz | Echte Kontaktdaten und tatsächliche Datenverarbeitung nach Betreiber- und Zielmarktprüfung. Keine Platzhalter veröffentlichen. |

Eine bereits vorhandene sinnvolle Domain oder Subdomain verwenden. Keine Entscheidung über einen neuen Domainkauf nötig, bis Name und Verfügbarkeit geprüft sind. App und Website getrennt ausliefern, z. B. über zwei Cloudflare-Projekte. Nur die Website ist für Google vorgesehen. Für [reine statische Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) berechnet Cloudflare keine Anfragen. Domain und etwaiger zusätzlicher Worker-Verbrauch sind gesondert zu betrachten.

## 2. Beispiel für den sichtbaren Startbereich

**Seitentitel** · Shopify-Rabattcode mit Gratisversand | DealDuo

**Ein Code für Rabatt und Gratisversand**

Gib deinen Kunden 10 % oder einmalig 10 € Rabatt und verschicke ihre Bestellung kostenlos. Du bestimmst, welche Versandarten dazugehören. Vergleiche Standard und Express vor dem Start direkt in Shopify.

**Primäre Aktion** · Kostenlos im Shopify App Store installieren

**Zweite Aktion** · Beispiel mit 60 € Warenwert ansehen

| Bei 60 € Warenwert und 10 € Bestellrabatt | Standard | Express |
|---|---:|---:|
| Artikel nach Rabatt | 50,00 € | 50,00 € |
| Versand vorher | 4,90 € | 12,90 € |
| Versand nach Rabatt | 0,00 € | 12,90 € |
| **Der Kunde zahlt** | **50,00 €** | **62,90 €** |

Unter dem Beispiel erklären, dass hier nur Standard für kostenlosen Versand ausgewählt wurde. Teure Tarife können je nach Einstellung ebenfalls kostenlos werden. Mit 59,99 € Warenwert greift bei dieser 60-€-Schwelle keiner der beiden Vorteile.

**Englischer Seitentitel** · Shopify discount code with free shipping | DealDuo

**Englischer Einstieg** · Give customers a percentage or a fixed amount off their order, with free shipping on the rates you choose. Preview standard and express delivery before you share the code.

Die Texte sind Entwürfe für die geprüfte, veröffentlichte Version. Vor Veröffentlichung Funktion, Begrenzungen und tatsächlichen Preis abgleichen. Nur echte, anonymisierte Produktbilder verwenden.

## 3. Redaktioneller Fokus und Belege

Suchfragen wie „Shopify Rabattcode und kostenloser Versand kombinieren“, „Shopify 10 Euro Rabatt und Gratisversand mit einem Code“ oder „Shopify one discount code percentage off and free shipping“ sind Arbeitshypothesen. Es gibt keine belastbare Suchvolumenschätzung. Die [Fragen aus der Shopify-Community](https://community.shopify.com/t/order-and-shipping-discount-possible-with-one-code-or-not/412521) zeigen konkrete Nachfrage nach einer verständlichen Anleitung.

Der Ratgeber sollte die Frage sofort beantworten, auch wenn der Leser am Ende keine App benötigt.

1. Zwei [kombinierbare Shopify-Rabatte](https://help.shopify.com/de/manual/discounts/discount-combinations) erklären. Wann automatischer Versand für alle berechtigten Käufer genügt.
2. Zeigen, warum [ein einzelner Rabatt mit mehreren Vorteilen](https://help.shopify.com/de/manual/discounts/discount-types/discounts-with-apps) eine App erfordert. Die native Alternative fair beschreiben.
3. Am gleichen Warenkorb einen einmaligen Festbetrag mit einem Prozentwert vergleichen. Auf die Gefahr eines versehentlichen Betrags je Artikel hinweisen.
4. Zum Schluss die vier Versandregeln mit zwei echten Checkout-Ergebnissen erklären. Wer ausschließlich Standard möchte, wählt den Tarif ausdrücklich. „Günstigster“ kann auch Express sein.
5. Mit einem kurzen Test vor Kampagnenstart und dem Link zum tatsächlichen Shopify-Listing abschließen. [Shopify verlangt einen Installationsstart über seine eigenen Oberflächen](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements).

## 4. Technische Abnahme

- [ ] Pro Seite eigenständiger Titel, kurze Beschreibung, eine klare Hauptüberschrift und interne Links mit verständlichen Namen. Aussagekräftiger Hauptinhalt auch ohne JavaScript. Keine anmeldepflichtigen Ratgeber.
- [ ] Direkte HTTPS-URLs, gültiger HTTP-Status, stabile Sprache je URL, sichtbarer Sprachwechsel. Jede Sprachseite hat eine eigene kanonische URL und beidseitige `hreflang`-Verweise für Deutsch und Englisch einschließlich Selbstverweis. [Google zu lokalisierten Seiten](https://developers.google.com/search/docs/specialty/international/localized-versions).
- [ ] Wurzeladresse auf eine eindeutige Startseite führen. Keine Zwangsumleitung anhand der IP. Öffentliches HTML, CSS und Bilder crawlbar lassen. Keine Editor-, Vorschau-, Webhook-, Installations- oder privaten URLs in der Sitemap.
- [ ] Kleine, komprimierte Bilder mit Breite, Höhe und sinnvollen Alternativtexten. Zentrale Aussage auch als echter Text. Seiten auf Mobilgeräten mit langsamem Netz prüfen.
- [ ] `robots.txt`, [XML-Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), Canonicals und Link zum aktuellen App-Store-Eintrag prüfen. [Google-Einstieg in die Suchmaschinenoptimierung](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
- [ ] Domain in Google Search Console verifizieren, Sitemap einreichen und beide Startseiten über die URL-Prüfung testen. Nach Sichtbarkeit des App-Listings die Installation bis zum eigenen Editor prüfen.

## 5. Wann weiterer Ausbau sinnvoll ist

Nach etwa vier Wochen ab Indexierung die tatsächlichen Suchanfragen, Impressionen, Klicks und Zielseiten in Search Console prüfen. Nach acht Wochen entscheiden, ob ein weiterer Artikel oder ein frei nutzbarer Beispielrechner sinnvoll ist. Installationen separat im Partnerkonto auswerten. Ohne eingerichtete Zuordnung lassen sich Website-Klicks und Installationen nicht eindeutig verbinden.

- **Kaum Impressionen** · Zuerst Indexierbarkeit, interne Verlinkung und Sprachzuordnung prüfen.
- **Impressionen, aber wenig Klicks** · Titel und konkrete Beispielaussage überarbeiten.
- **Viele Aufrufe, aber wenige Testshops** · Installationsweg, App-Store-Screenshots und die erste Aktion mit echten Händlern prüfen. Der Zeitvergleich allein beweist keine Ursache.

Der Start benötigt keinen laufenden Blog, keine Tracking-Pixel und keine eigene Registrierung. Die Website ist ein zusätzlicher Zugang zum App Store und kein zweiter Ort für die Coupon-Erstellung.
