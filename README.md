# DealDuo · Discount + Free Shipping

Öffentliche Website der geplanten Shopify-App. Das Repository enthält ausschließlich die Website, ihre Bilder und den [SEO-Plan](docs/07-Website-und-SEO.md). Der Rabattrechner läuft im Browser und legt keine echten Codes an.

## Lokal starten

Mit Node.js ab Version 20 im Projektverzeichnis ausführen.

```sh
npm ci
npm run dev
```

Die lokale Adresse steht in der Wrangler-Ausgabe. Unter `/de/` und `/en/` liegen die Startseiten. Die Wurzel wählt die Sprache nach dem Browser-Header mit Englisch als Fallback. Der URL-Parameter für eine Kampagne bleibt erhalten. Der Sprachwechsel führt zum entsprechenden Inhalt der anderen Sprache.

## Pflege

- `src/site/content/{de,en}` enthält Texte, zwei Ratgeber je Sprache, Kontakt und Rechtstexte. Übersetzungen derselben Ratgeber teilen sich einen Schlüssel.
- `src/site/templates` und `src/site/assets` enthalten Layout, Styles, Navigation und Rechner. Beispielpreise sind in EUR bzw. USD angegeben.
- Unter `brand/` liegen die drei gelieferten Originale. Nur die für die Website benötigten Größen und das Favicon werden über `public/` ausgeliefert.
- `site.config.mjs` enthält Anbieter, Kontakt und die kanonische Domain. Bei Domainwechsel auch beide Routen in `wrangler.jsonc` anpassen.
- `scripts/build.mjs` erzeugt statisches HTML, Sprachverweise, JSON-LD, Sitemap, robots.txt und eine zweisprachige Fehlerseite. Nur Anfragen an die Wurzel durchlaufen regulär den Worker.

## Prüfung und Cloudflare

```sh
npm test
npm run check
npm run deploy:dry-run
```

Der Probelauf veröffentlicht nichts. Vor dem ersten Livegang die Domain `deal-duo.com` und ihre www-Variante im eigenen Cloudflare-Konto prüfen, die Betreiberangaben aus der Vorlage sowie die Datenschutzhinweise mit dem tatsächlichen Betrieb abgleichen und die Kontaktadresse `hi@itc-jd.de` testen.

Nach Freigabe mit einem für diese Zone berechtigten Cloudflare-Konto `npm run deploy` ausführen. Der Befehl erzeugt die Produktionsfassung, prüft sie und veröffentlicht den Worker `dealduo-website` samt statischen Dateien und Domainrouten. Es werden keine Shopify-Schlüssel oder externen Analyse-APIs benötigt.

Nach Veröffentlichung beide Sprachen, Weiterleitung, Fehlerseite und Sitemap prüfen. Den Rechner als Hauptaktion erst bei einem verfügbaren Shopify-Listing um einen echten Installationslink ergänzen.
