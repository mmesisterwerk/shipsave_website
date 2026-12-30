# 07 · Website und Google

[Zur Website-Übersicht](../README.md)

## 1. Stand vor dem Start

Die Website unter `deal-duo.com` wird als eigenständiges Cloudflare-Projekt gebaut. Jede der acht Sprachfassungen enthält eine Startseite, eine Ratgeberübersicht mit 17 Artikeln, Hilfe, Neuigkeiten, Kontakt, Impressum und Datenschutz. Hinzu kommen pro Sprache neun Landingpages mit einer gemeinsamen Übersicht, fünf Testberichte auf einer Seite und die Anbieter- und Methodikseite. Der statische Build enthält 293 HTML-Seiten einschließlich der Fehlerseite. In der Sitemap stehen 272 URLs und 136 Artikelbilder.

- Auf der Startseite lassen sich ein Kauf mit und ohne DUO10 sowie Einzelcode, Kombicode und Codeserie vergleichen. Alle Beispielwerte und Downloads entstehen im Browser. Die zwei App-Ansichten pro Sprache stammen aus dem Editor mit synthetischen Testdaten.
- Die Startseite verlinkt direkt drei Ratgeber. Die Bibliothek gruppiert alle 17 nach Einstieg, Serien & Kampagnen, Bedingungen und Versand & Checkout. Die Suche kombiniert Begriffe mit einem Themenfilter. Die vier Gruppen sind per URL-Fragment direkt verlinkbar. Die Kampagnenartikel verknüpfen die Erstellung, den Newsletter-Versand und die Auswertung. Der Einlösequoten-Rechner verarbeitet Eingaben ausschließlich im Browser. Der CSV-Download enthält feste Beispieldaten. Die weiteren Themen decken Sammelerstellung, CSV, Produkte und Kollektionen, Newsletter, Einzelkunden, Einlöselimits, Creator, Zeitplanung, Fehlerdiagnose und Kombinationen ab.
- Die Hilfe und die Neuigkeiten sind unter `/de/hilfe/` und `/de/neuigkeiten/` erreichbar. Der Sprachwechsel führt jeweils zur entsprechenden Seite. Die bisherigen Ratgeber-URLs bleiben erhalten.

### Werkzeuge und Testberichte

- [Werkzeuge](https://deal-duo.com/de/werkzeuge/) bündelt Einzelcode, Codeserie, CSV-Filter, Kombicode, gemischten Warenkorb, Versandgrenze, Newsletter, App-Vergleich und Tarifwahl. Ein erzeugter Code ist ein Vorschlag. Es gibt keinen Abgleich mit Shopify. Der Generator speichert keine Eingaben. Die Serienliste besteht aus einer Spalte. Die Statusdemo enthält die drei lokalisierten Spalten des App-Exports.
- [Checkout-Tests](https://deal-duo.com/de/checkout-tests/) dokumentiert den Teststand vom 28.12.2026. Kapitel und Artikel verlinken sich über stabile Schlüssel. Messwerte, Testdatum und Einschränkungen bei Änderungen gemeinsam prüfen. Die [Methodik](https://deal-duo.com/de/ueber-uns/#method) erklärt die Rolle der simulierten Bestellungen.
- Der [Vergleich](https://deal-duo.com/de/werkzeuge/shopify-rabatt-app-vergleich/) nennt die Quellen direkt bei den Einträgen. Aussagen zu Drittanbietern bei späteren Änderungen ihrer App-Store-Einträge prüfen. Vor Freischaltung der Preise auch den Text zur Tarifwahl in allen acht Sprachdateien prüfen.
- HTTP und www werden einschließlich Pfad und Parametern auf die HTTPS-Hauptdomain umgeleitet. Durch `run_worker_first` laufen auch statische Anfragen durch den Worker. Das Aufrufvolumen nach dem Start in Cloudflare beobachten. Die Einreichung in der Search Console bleibt ein eigener manueller Schritt.

## 2. Freigabe von Preisen und Installation

1. In der App und im Partnerkonto die beiden Tarife abgleichen. Free erlaubt einen aktiven Einzelcode für alle Kunden. Weitere Aktionen dürfen zeitlich direkt anschließen. Für Versand stehen der günstigste oder alle Tarife zur Wahl. Pro erlaubt parallele Aktionen, Serien von 2 bis 1.000 Codes, bestimmte Versandtarife und Preisgrenzen, Lieferländer, separate Versandmindestwerte, Zielgruppen und eigene Rabattbeträge je Währung. Free zeigt sieben Tage Einlösungen und 14 Tage Bestellungen. Pro zeigt bis zu 90 Tage Einlösungen und die für den Shop verfügbaren Bestelldaten. Bei Rückkehr zu Free bleibt der Export bestehender Serien möglich. Pro kostet pro Shop und 30 Tage jeweils 4,99 in EUR, USD, GBP und CHF. Alle 26 geplanten Festpreise in `src/site/content/prices.mjs` mit der aktuellen `pricing.md` der App abgleichen.
2. Solange `appStoreUrl` leer bleibt, erklärt „Installation & Demo“ den Entwicklungsstand. Die Preiskarten zeigen geplante Preise. Es gibt keine Buchung, Erfassung von Shopdaten oder Weiterleitung zu einer Test-App.
3. Sobald die öffentliche Installation funktioniert, in `site.config.mjs` ausschließlich die bestätigte Listing-URL unter `https://apps.shopify.com/` als `appStoreUrl` eintragen. Das aktiviert die Installationslinks, ersetzt den Vorschauhinweis und ergänzt die strukturierten Preisdaten. Anzeigen im App Store und in der Shopify-Abrechnung getrennt prüfen.
4. Vor der Bereitstellung `npm test`, `npm run test:pricing`, `node scripts/check-site.mjs --strict` und `npm run deploy:dry-run` ausführen. Mobil und am Desktop von der Produktseite und einem Ratgeber bis zur echten Installation testen. Ansprechpartner und Betreiberangaben prüfen.
5. Die Website nur nach Freigabe veröffentlichen. Bei einer Verzögerung des App-Starts lässt sich der Vorschaustand durch Leeren von `appStoreUrl` und einen neuen Build wiederherstellen.

## 3. Redaktioneller Fokus und Belege

Suchfragen wie „Shopify Rabattcode und kostenloser Versand kombinieren“, „Shopify 10 Euro Rabatt und Gratisversand mit einem Code“ oder „Shopify one discount code percentage off and free shipping“ sind Arbeitshypothesen. Es gibt keine belastbare Suchvolumenschätzung. Die [Fragen aus der Shopify-Community](https://community.shopify.com/t/order-and-shipping-discount-possible-with-one-code-or-not/412521) zeigen konkrete Nachfrage nach einer verständlichen Anleitung.

Der Ratgeber sollte die Frage sofort beantworten, auch wenn der Leser am Ende keine App benötigt.

1. Zwei [kombinierbare Shopify-Rabatte](https://help.shopify.com/de/manual/discounts/discount-combinations) erklären. Wann automatischer Versand für alle berechtigten Käufer genügt.
2. Zeigen, warum [ein einzelner Rabatt mit mehreren Vorteilen](https://help.shopify.com/de/manual/discounts/discount-types/discounts-with-apps) eine App erfordert. Die native Alternative fair beschreiben.
3. Am gleichen Warenkorb einen einmaligen Festbetrag mit einem Prozentwert vergleichen. Auf die Gefahr eines versehentlichen Betrags je Artikel hinweisen.
4. Zum Schluss die vier Versandregeln mit zwei echten Checkout-Ergebnissen erklären. Wer ausschließlich Standard möchte, wählt den Tarif ausdrücklich. „Günstigster“ kann auch Express sein.
5. Mit einem kurzen Test vor Kampagnenstart und dem Link zum tatsächlichen Shopify-Listing abschließen. [Shopify verlangt einen Installationsstart über seine eigenen Oberflächen](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements).

### Ratgeber pflegen

Die Hilfe bietet zwölf aufklappbare Kurzantworten mit Titelbildern. Jeder Eintrag führt zum ausführlichen Ratgeber. Alle 17 Ratgeber sind zusätzlich über die Themenübersicht erreichbar. Die Artikel enthalten einen Einstieg, eine Prüfliste, einen konkreten Fall mit Tabelle, vier individuelle Fragen, drei Verweise im Artikel, Quellen und zwei inhaltlich passende Folgethemen.

- Direkte Verweise in `practice.mjs` verwenden den sprachunabhängigen Schlüssel, etwa `[CSV-Export](guide:csv)`. Der Build setzt die jeweilige lokale Adresse ein. Beim Ändern der Titel in `topics.mjs` vorab den bisherigen Slug sichern.
- Messwerte in `comparisons.mjs` und den dazugehörenden Absätzen stammen aus den Testshop-Protokollen vom 28.12.2026 im separaten App-Projekt (Dokumente 10, 12 und 14). Nur nachgewiesene Fälle als Test markieren. Beispiele sind getrennt ausgewiesen. Beträge in der ursprünglichen Währung lassen und nur die Schreibweise lokalisieren. Keine Kunden-, Shop- oder Bestellkennungen übernehmen.
- Bei redaktionellen Änderungen das Änderungsdatum in `walkthrough.mjs` für die betroffenen Artikel pflegen. Für die drei Kampagnenartikel gilt das eigene Änderungsdatum in `content/campaigns.mjs`. Bei Einzeländerungen das Datum je Schlüssel hinterlegen. Ein reiner Build verändert das Datum nicht.
- Vor der Veröffentlichung den Sprachwechsel, beide Bilder, die Sprungmarken und den Weg von der Hilfe zur Demo prüfen. Die automatisierten Tests gleichen Bilder, Datumsangaben, Sprachverweise und Seiten mit der Sitemap ab.

## 4. Technische Abnahme

- [ ] Pro Seite eigenständiger Titel, kurze Beschreibung, eine klare Hauptüberschrift und interne Links mit verständlichen Namen. Aussagekräftiger Hauptinhalt auch ohne JavaScript. Keine anmeldepflichtigen Ratgeber.
- [ ] Direkte HTTPS-URLs, gültiger HTTP-Status, stabile Sprache je URL, sichtbarer Sprachwechsel. Jede Sprachseite hat eine eigene kanonische URL und beidseitige `hreflang`-Verweise für alle acht Sprachen einschließlich Selbstverweis. [Google zu lokalisierten Seiten](https://developers.google.com/search/docs/specialty/international/localized-versions).
- [ ] Wurzeladresse auf eine eindeutige Startseite führen. Keine Zwangsumleitung anhand der IP. Öffentliches HTML, CSS und Bilder crawlbar lassen. Keine Editor-, Vorschau-, Webhook-, Installations- oder privaten URLs in der Sitemap.
- [ ] Kleine, komprimierte Bilder mit Breite, Höhe und sinnvollen Alternativtexten. Zentrale Aussage auch als echter Text. Seiten auf Mobilgeräten mit langsamem Netz prüfen.
- [ ] `robots.txt`, [XML-Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), Canonicals und Link zum aktuellen App-Store-Eintrag prüfen. [Google-Einstieg in die Suchmaschinenoptimierung](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
- [ ] Domain in Google Search Console verifizieren, Sitemap einreichen und alle acht Startseiten über die URL-Prüfung testen. Nach Sichtbarkeit des App-Listings die Installation bis zum eigenen Editor prüfen.

## 5. Wann weiterer Ausbau sinnvoll ist

Nach etwa vier Wochen ab Indexierung die tatsächlichen Suchanfragen, Impressionen, Klicks und Zielseiten in Search Console prüfen. Nach acht Wochen entscheiden, ob ein weiterer Artikel oder ein weiteres Beispiel in der Demo sinnvoll ist. Installationen separat im Partnerkonto auswerten. Ohne eingerichtete Zuordnung lassen sich Website-Klicks und Installationen nicht eindeutig verbinden.

- **Kaum Impressionen** · Zuerst Indexierbarkeit, interne Verlinkung und Sprachzuordnung prüfen.
- **Impressionen, aber wenig Klicks** · Titel und konkrete Beispielaussage überarbeiten.
- **Viele Aufrufe, aber wenige Testshops** · Installationsweg, App-Store-Screenshots und die erste Aktion mit echten Händlern prüfen. Der Zeitvergleich allein beweist keine Ursache.

Der Start benötigt keinen laufenden Blog, keine Tracking-Pixel und keine eigene Registrierung. Die Website ist ein zusätzlicher Zugang zum App Store und kein zweiter Ort für die Coupon-Erstellung.
