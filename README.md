# DealDuo · Discount + Free Shipping

Öffentliche Website der geplanten Shopify-App. Das Repository enthält ausschließlich die Website, ihre Bilder und den [SEO-Plan](docs/07-Website-und-SEO.md). Die interaktive Demo läuft im Browser. Alle Warenkörbe, Codes und CSV-Dateien darin sind Beispiele.

## Lokal starten

Mit Node.js ab Version 20 im Projektverzeichnis ausführen.

```sh
npm ci
npm run dev
```

Die lokale Adresse steht in der Wrangler-Ausgabe. Unter `/de/`, `/en/`, `/nl/`, `/es/`, `/fr/`, `/pl/`, `/it/` und `/pt/` liegen die Startseiten. Die Wurzel wählt die Sprache nach dem Browser-Header mit Englisch als Fallback. Der URL-Parameter für eine Kampagne bleibt erhalten. Der Sprachwechsel führt zum entsprechenden Inhalt der gewählten Sprache.

## Pflege

- `src/site/content/{de,en,nl,es,fr,pl,it,pt}` enthält Texte, 17 Ratgeber je Sprache, Kontakt und Rechtstexte. Übersetzungen derselben Ratgeber teilen sich einen Schlüssel. Die ursprünglichen Texte stehen in `guides.mjs`, aktualisierte Einstiege, Bilder, Quellen und die vier weiteren Artikel in `library.mjs`. Die zehn weiteren Einstiege stehen in `topics.mjs`, die Produkttexte in `product.mjs`. Die drei Beiträge zu Codeserien, Newsletter und Auswertung stehen in den jeweiligen `campaigns.mjs`. Die ursprünglichen Titel in `topics.mjs` bestimmen weiterhin die alten URLs. Die bisherigen Titelbilder liegen in `public/assets/guides/`, lokalisierte Ansichten der App in `public/assets/app/`.
- `practice.mjs`, `questions.mjs` und `checklists.mjs` enthalten Praxisfälle, vertiefende Beispiele, Fragen und Prüfschritte je Sprache. `fields.mjs` enthält die dafür benötigten Bezeichnungen und Hinweise aus dem Editor. Bei Änderungen der App die Texte abgleichen.
- `src/site/content/walkthrough.mjs` führt die Ratgeber zusammen, `comparisons.mjs` enthält Tabellen und `library-nav.mjs` ordnet die Themen. Die Suche in `src/site/assets/library.js` läuft lokal im Browser. Alle Artikel bleiben ohne JavaScript über Links erreichbar.
- `resources.mjs` enthält je Sprache die neun Werkzeuge, den Methodiktext und die Ergebnisse der fünf Testfälle. Die gleichnamige Vorlage legt die lokalisierten Pfade fest. Die Rechner und Downloads laufen ohne Shopzugriff in `tools.js` und `export.js`. Die Preisauswahl nutzt dieselben 26 Werte wie die Startseite.
- `public/assets/thumbs/` enthält die WebP-Varianten für Übersichten, Hilfe und Artikel. Bei neuen Bildern die Breiten 176, 480 und 800 Pixel sowie für PNG-Originale zusätzlich 1200 Pixel vorsehen. Für App-Ansichten ist die Zwischenstufe 660 Pixel breit.
- `src/site/templates` und `src/site/assets` enthalten Layout, Styles, Navigation und Demo. Die beiden komprimierten App-Ansichten je Sprache in `public/assets/app` zeigen fiktive Daten.
- Unter `brand/` liegen die drei gelieferten Originale. Nur die für die Website benötigten Größen und das Favicon werden über `public/` ausgeliefert.
- `site.config.mjs` enthält Anbieter, Kontakt und die kanonische Domain. Bei Domainwechsel auch beide Routen in `wrangler.jsonc` anpassen.
- `scripts/build.mjs` erzeugt statisches HTML, Sprachverweise, JSON-LD, Sitemap, robots.txt und eine mehrsprachige Fehlerseite. Alle Anfragen durchlaufen für die kanonische Domain zuerst den Worker. Auch Anfragen an statische Dateien zählen damit als Worker-Aufrufe. HTTP und www führen mit Status 308 zu HTTPS auf der Hauptdomain. Die Sprachwahl unter `/` bleibt temporär (302).

## Prüfung und Cloudflare

```sh
npm test
npm run test:pricing
npm run check
npm run deploy:dry-run
```

Der Tarifcheck nutzt ein lokal installiertes Chrome. Er prüft für jede Sprache die elf Empfehlungen, die Preise in 26 Rechnungswährungen und die Darstellung mit 320, 640 und 1.280 Pixeln Breite. Alle Seiten kommen aus dem lokalen Build. Der Probelauf veröffentlicht nichts. Vor dem ersten Livegang die Domain `deal-duo.com` und ihre www-Variante im eigenen Cloudflare-Konto prüfen, die Betreiberangaben aus der Vorlage sowie die Datenschutzhinweise mit dem tatsächlichen Betrieb abgleichen und die Kontaktadresse `hi@deal-duo.com` testen.

Nach Freigabe mit einem für diese Zone berechtigten Cloudflare-Konto `npm run deploy` ausführen. Der Befehl erzeugt die Produktionsfassung, prüft sie und veröffentlicht den Worker `dealduo-website` samt statischen Dateien und Domainrouten. Es werden keine Shopify-Schlüssel oder externen Analyse-APIs benötigt.

Nach Veröffentlichung alle acht Sprachen, Weiterleitung, Fehlerseite und Sitemap prüfen. Zur Freischaltung der Installation die Schritte im [Launchplan](docs/07-Website-und-SEO.md) beachten.

## Demo und App-Start

- Die Links `/de/?demo=single#check`, `/de/?demo=combo#check` und `/de/?demo=series#check` öffnen direkt das passende Beispiel. Die Serienansicht simuliert bis zu 1.000 Codes, Suche, Einlösestatus und CSV-Download lokal.
- `src/site/content/prices.mjs` enthält die 26 geplanten Festpreise aus der App-Spezifikation. Die Auswahl der Shopify-Rechnungswährung in der Preistabelle gilt nur für die Vorschau. Die Sprache bestimmt lediglich die Vorauswahl.
- Solange `site.config.mjs` einen leeren Wert für `appStoreUrl` enthält, zeigt die Seite den Entwicklungsstatus. Erst nach Freigabe den echten Shopify-App-Store-Link eintragen, Preise abgleichen, neu bauen und alle Sprachen testen. Die feste mobile Leiste verwendet denselben Link wie der Kopfbereich und die Preiskarten.
