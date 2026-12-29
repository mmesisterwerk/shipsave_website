# Elektronischer Vertragsschluss für DealDuo

**Version 1.1 · Veröffentlicht am 29.12.2026.** Die [Vertragsdokumente](../src/site/content/merchant/) sehen die einmalige Bestätigung beim ersten App-Start je Shop und Fassung vor. Die frühere Fassung [1.0](https://github.com/mmesisterwerk/shipsave_website/tree/182db0e/src/site/content/merchant) mit Annahme per E-Mail bleibt im Versionsverlauf verfügbar.

[Stand d808c77](https://github.com/mmesisterwerk/shipsave_website/commit/d808c77) auf `main`, Cloudflare-Version `b9f3f636-aeca-487e-a49c-d061a4dfd42c`. Nach 319 Website-Tests und der strikten Prüfung lieferten die vier öffentlichen Seiten HTTP 200 und stimmten bytegenau mit dem Build überein. Die www-Adressen leiten mit HTTP 308 weiter. Die Links auf allen acht Startseiten wurden live geprüft.

Die [Produktionsvorschau der App](https://github.com/mmesisterwerk/shipsave_app/blob/main/docs/27-Vertragsabschluss.md) verwendet dieselben Quellen und speichert in beiden Testshops ausschließlich unverbindliche Testnachweise. Die Website allein begründet keinen Vertrag.

| Dokument | Deutsch | Englisch |
| --- | --- | --- |
| Nutzungsbedingungen mit AVV und Anlagen A bis D | /de/auftragsverarbeitung/ | /en/data-processing-agreement/ |
| App-Datenschutz | /de/app-datenschutz/ | /en/app-privacy/ |

Die Bestätigung ist in allen acht App-Sprachen verfügbar. Beide Dokumente liegen auf Deutsch und Englisch vor. Die deutsche Vertragsfassung ist maßgeblich. Alle acht Sprachfassungen der Website verlinken auf die Dokumente. Außerhalb von Deutsch und Englisch sind englische Links gekennzeichnet.

## Prüfliste für weitere Fassungen und den App-Start

1. Inhalt, Datum und Versionsnummer gemeinsam prüfen. Neue Fassungen erhalten eine neue Nummer. Die Quelltexte werden auch für die speicherbaren Dokumente in der App verwendet. Im Website-Repo mit `node scripts/export-agreement.mjs ../shipsave_app` exportieren. Der Export schützt frühere Fassungen vor Überschreiben. Den App-Stand einschließlich Prüfsumme getrennt versionieren.
2. Vor dem öffentlichen Start Vertretungsbefugnis, elektronische Annahme, Vertragspartner, Nachweisfristen und die Vereinbarung einschließlich Anlagen rechtlich prüfen lassen. Die Bestätigung ersetzt weder die Einwilligung von Kunden noch die separate Genehmigung eines kostenpflichtigen Abos.
3. Je Dienstleister Verträge, Transfergrundlagen, Vorankündigungsfristen für Änderungen an Unterauftragnehmern und tatsächliche Löschfristen einschließlich Sicherungskopien prüfen. Belege nur zugriffsbeschränkt aufbewahren. Anfragen von Agenturen vor Nutzung gesondert klären.
4. App und Website zusammen freigeben. Vor dem Umschalten Datenbankmigration und Shoptrennung prüfen. Beim Wechsel in den verbindlichen Betrieb ist eine eigene Bestätigung erforderlich. App-Datenschutz im Shopify-Listing verlinken. Angaben zu geschützten Kundendaten erst anhand des tatsächlichen Betriebs neu beurteilen.
