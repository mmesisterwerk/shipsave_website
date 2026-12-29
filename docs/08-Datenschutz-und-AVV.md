# Elektronischer Vertragsschluss für DealDuo

**Version 1.1 · Staging · 29.12.2026.** [Vertragsdokumente](../src/site/content/merchant/) für die einmalige Bestätigung beim ersten App-Start. Die frühere Fassung [1.0](https://github.com/mmesisterwerk/shipsave_website/tree/182db0e/src/site/content/merchant) mit individueller Annahme per E-Mail bleibt bis zum koordinierten Release öffentlich. Auf Staging entsteht kein Vertrag.

| Dokument | Deutsch | Englisch |
| --- | --- | --- |
| Nutzungsbedingungen mit AVV und Anlagen A bis D | /de/auftragsverarbeitung/ | /en/data-processing-agreement/ |
| App-Datenschutz | /de/app-datenschutz/ | /en/app-privacy/ |

Die Bestätigung ist in allen acht App-Sprachen verfügbar. Beide Dokumente liegen auf Deutsch und Englisch vor. Die deutsche Vertragsfassung ist maßgeblich. Alle acht Sprachfassungen der Website verlinken auf die Dokumente. Außerhalb von Deutsch und Englisch sind englische Links gekennzeichnet.

## Veröffentlichung

1. Inhalt, Datum und Versionsnummer gemeinsam prüfen. Neue Fassungen erhalten eine neue Nummer. Die Quelltexte werden auch für die speicherbaren Dokumente in der App verwendet. Im Website-Repo mit `node scripts/export-agreement.mjs ../shipsave_app` exportieren. Der Export schützt frühere Fassungen vor Überschreiben. Den App-Stand einschließlich Prüfsumme getrennt versionieren.
2. Vor dem öffentlichen Start Vertretungsbefugnis, elektronische Annahme, Vertragspartner, Nachweisfristen und die Vereinbarung einschließlich Anlagen rechtlich prüfen lassen. Die Bestätigung ersetzt weder die Einwilligung von Kunden noch die separate Genehmigung eines kostenpflichtigen Abos.
3. Je Dienstleister Verträge, Transfergrundlagen, Vorankündigungsfristen für Änderungen an Unterauftragnehmern und tatsächliche Löschfristen einschließlich Sicherungskopien prüfen. Belege nur zugriffsbeschränkt aufbewahren. Anfragen von Agenturen vor Nutzung gesondert klären.
4. App und Website zusammen freigeben. Vor dem Umschalten Datenbankmigration und Shoptrennung prüfen. Testbestätigungen sind in der öffentlichen App ungültig. App-Datenschutz im Shopify-Listing verlinken. Angaben zu geschützten Kundendaten erst anhand des tatsächlichen Betriebs neu beurteilen.
