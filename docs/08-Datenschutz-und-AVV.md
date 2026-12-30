# Elektronischer Vertragsschluss für DealDuo

## Entwurf 1.2 für die beschränkte App-Vorschau

Stand 30.12.2026. Die [deutsche Fassung](../src/site/content/merchant/dpa.de.md) und die [englische Fassung](../src/site/content/merchant/dpa.en.md) integrieren die AVV in die Nutzungsbedingungen. Die Website zeigt den Hinweis an den Installationslinks in allen acht Sprachen. Beide App-Datenschutzhinweise beschreiben den technischen Erstaufruf und die vorübergehende Speicherung der Serienexporte.

Der Entwurf setzt voraus, dass eine vertretungsberechtigte Person die Fassung vor Installation oder bewusster Nutzung einsehen und speichern kann. Das automatische Öffnen liefert keinen Zustimmungsnachweis. Ein bestehender Vertrag gilt bis zur wirksamen Änderung fort. Die Freigabe für Pro bleibt unabhängig.

Vor der Veröffentlichung den Installationsweg auch bei direktem Einstieg über Shopify klären. Die eigene Website erreicht nicht alle Händler. Vertragsgrundlage vor der ersten Verarbeitung von Kunden- oder Bestelldaten prüfen. Die öffentliche Website, das Listing und die Antworten zu geschützten Kundendaten bleiben bis zur Freigabe unverändert.

## Historischer Stand 1.1

**Version 1.1 · Veröffentlicht am 29.12.2026.** Die [Vertragsdokumente](../src/site/content/merchant/) sehen die einmalige Bestätigung beim ersten App-Start je Shop und Fassung vor. Die frühere Fassung [1.0](https://github.com/mmesisterwerk/shipsave_website/tree/182db0e/src/site/content/merchant) mit Annahme per E-Mail bleibt im Versionsverlauf verfügbar.

[Stand d808c77](https://github.com/mmesisterwerk/shipsave_website/commit/d808c77) auf `main`, Cloudflare-Version `b9f3f636-aeca-487e-a49c-d061a4dfd42c`. Nach 319 Website-Tests und der strikten Prüfung lieferten die vier öffentlichen Seiten HTTP 200 und stimmten bytegenau mit dem Build überein. Die www-Adressen leiten mit HTTP 308 weiter. Die Links auf allen acht Startseiten wurden live geprüft.

Die damalige [Produktionsvorschau der App](https://github.com/mmesisterwerk/shipsave_app/blob/main/docs/27-Vertragsabschluss.md) verwendete dieselben Quellen. Beide bestehenden Testshops bestätigten später auch die verbindliche Fassung. Die Website allein begründet keinen Vertrag.

| Dokument | Deutsch | Englisch |
| --- | --- | --- |
| Nutzungsbedingungen mit AVV und Anlagen A bis D | /de/auftragsverarbeitung/ | /en/data-processing-agreement/ |
| App-Datenschutz | /de/app-datenschutz/ | /en/app-privacy/ |

Die damalige Bestätigung war in allen acht App-Sprachen verfügbar. Beide Dokumente liegen auf Deutsch und Englisch vor. Die deutsche Vertragsfassung ist maßgeblich. Alle acht Sprachfassungen der Website verlinken auf die Dokumente. Außerhalb von Deutsch und Englisch sind englische Links gekennzeichnet.

## Prüfliste für weitere Fassungen und den App-Start

1. Inhalt, Datum und Versionsnummer gemeinsam prüfen. Neue Fassungen erhalten eine neue Nummer. Die Quelltexte werden auch für die speicherbaren Dokumente in der App verwendet. Im Website-Repo mit `node scripts/export-agreement.mjs ../shipsave_app` exportieren. Der Export schützt frühere Fassungen vor Überschreiben. Den App-Stand einschließlich Prüfsumme getrennt versionieren.
2. Vor dem öffentlichen Start Vertretungsbefugnis, elektronische Annahme, Vertragspartner, Nachweisfristen und die Vereinbarung einschließlich Anlagen rechtlich prüfen lassen. Die separate Genehmigung eines kostenpflichtigen Abos bleibt erforderlich.
3. Je Dienstleister Verträge, Transfergrundlagen, Vorankündigungsfristen für Änderungen an Unterauftragnehmern und tatsächliche Löschfristen einschließlich Sicherungskopien prüfen. Belege nur zugriffsbeschränkt aufbewahren. Anfragen von Agenturen vor Nutzung gesondert klären.
4. App und Website zusammen freigeben. Vor dem Umschalten Datenbankmigration und Shoptrennung prüfen. Alle Installationswege einschließlich Neuinstallation und Prüfshop abnehmen. App-Datenschutz im Shopify-Listing verlinken. Angaben zu geschützten Kundendaten erst anhand des tatsächlichen Betriebs neu beurteilen.
