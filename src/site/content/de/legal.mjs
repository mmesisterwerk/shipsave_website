import { siteConfig } from "../../../../site.config.mjs";
import { escapeHtml } from "../../templates/html.mjs";

export const legal = {
  imprint: {
    meta: {
      title: "Impressum",
      description: "Impressum und Anbieterkennzeichnung der Website DealDuo.",
    },
    noindex: true,
    placeholderWarning: "",
    lastUpdated: "2026-12-27",
    sections: [
      {
        title: "Angaben gemäß § 5 DDG",
        body: [
          {
            html: `<address>
  <p><strong>${escapeHtml(siteConfig.providerName)}</strong><br>
  Inhaber: ${escapeHtml(siteConfig.providerOwner)}<br>
  Einzelunternehmen<br>
  Mareschstr. 12<br>
  12055 Berlin<br>
  Deutschland</p>
</address>`,
          },
        ],
      },
      {
        title: "Vertreten durch",
        body: [siteConfig.providerOwner],
      },
      {
        title: "Kontakt",
        body: [
          {
            ul: [`E-Mail: ${siteConfig.contactEmail}`],
          },
        ],
      },
      {
        title: "Registereintrag und Umsatzsteuer",
        body: [
          {
            ul: [
              `Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${siteConfig.providerVatId}`,
            ],
          },
        ],
      },
      {
        title: "Verantwortlich für den Inhalt",
        body: [`${siteConfig.providerOwner}, Mareschstr. 12, 12055 Berlin, Deutschland`],
      },
      {
        title: "Streitschlichtung",
        body: [
          "Wir sind bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Zuständig für geeignete Fälle ist die Universalschlichtungsstelle des Bundes, Zentrum für Schlichtung e.V., Straßburger Straße 8, 77694 Kehl am Rhein, [www.universalschlichtungsstelle.de](https://www.universalschlichtungsstelle.de/).",
        ],
      },
      {
        title: "Markenhinweise",
        body: [
          "Shopify ist eine Marke von Shopify Inc. DealDuo ist ein unabhängiges Projekt.",
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: "Datenschutzerklärung",
      description: "Datenschutz bei DealDuo für Hosting, Rabattrechner und Kontakt.",
    },
    noindex: true,
    placeholderWarning: "",
    lastUpdated: "2026-12-27",
    lead: "Diese Website verwendet keine Tracking-Skripte, Werbe-Cookies oder Analyse-Tools. Hier erfährst du, welche Daten dennoch verarbeitet werden und warum.",
    sections: [
      {
        title: "1. Verantwortlicher",
        body: [
          `${siteConfig.providerName}, Inhaber: ${siteConfig.providerOwner}, Mareschstr. 12, 12055 Berlin, Deutschland, E-Mail: ${siteConfig.contactEmail}. Weitere Angaben findest du im [Impressum](/de/impressum/).`,
        ],
      },
      {
        title: "2. Überblick: Was diese Website tut, und was nicht",
        body: [
          {
            ul: [
              "Wir setzen **keine** Analyse-, Tracking- oder Marketing-Dienste ein (kein Google Analytics, keine Werbepixel, keine Social-Media-Plugins).",
              "Wir setzen **keine** Cookies für eigene Zwecke. Bei technischen Änderungen aktualisieren wir diese Erklärung.",
              "Die Website wird über **Cloudflare** ausgeliefert (Hosting und Schutz).",
              "Der Rabattrechner verarbeitet alle Eingaben nur im Browser.",
            ],
          },
        ],
      },
      {
        title: "3. Hosting und Auslieferung über Cloudflare",
        body: [
          "Diese Website wird über Cloudflare Workers der Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA (bzw. Cloudflare Germany GmbH für Kunden in der EU) bereitgestellt. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene URL, Referrer, Browsertyp und Betriebssystem, um die Seite auszuliefern und vor Angriffen zu schützen.",
          "Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und performanten Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare kann Daten in den USA verarbeiten. Mit Cloudflare besteht ein [Auftragsverarbeitungsvertrag](https://www.cloudflare.com/cloudflare-customer-dpa/). Für Drittlandübermittlungen gelten EU-Standardvertragsklauseln und das EU-U.S. Data Privacy Framework, soweit jeweils anwendbar.",
          "Weitere Informationen: [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/).",
        ],
      },
      {
        title: "4. Kontaktaufnahme",
        body: [
          "Wenn du uns per E-Mail kontaktierst, verarbeiten wir die von dir mitgeteilten Daten zur Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
        ],
      },
      {
        title: "5. Server-Logs",
        body: [
          "Cloudflare speichert technische Protokolle des Workers, etwa zu Anfragen und Fehlern, zur Fehleranalyse und zum Schutz des Dienstes.",
        ],
      },
      {
        title: "6. Deine Rechte",
        body: [
          "Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Außerdem kannst du dich bei einer Datenschutzaufsichtsbehörde beschweren. Wende dich dazu an die in Abschnitt 1 genannte Kontaktadresse.",
        ],
      },
      {
        title: "7. Änderungen",
        body: ["Wir passen diese Erklärung an, wenn sich die eingesetzten Techniken oder die Rechtslage ändern. Es gilt die jeweils hier veröffentlichte Fassung."],
      },
    ],
  },

  contact: {
    meta: { title: "Kontakt", description: "Fragen zu DealDuo, Rabattcodes und Versandregeln? So erreichst du uns." },
    lead: "Du planst eine Aktion? Schreib uns, welche Versandarten du anbieten möchtest.",
    sections: [
      { title: "E-Mail", body: [`[${siteConfig.contactEmail}](mailto:${siteConfig.contactEmail})`, "Bitte sende keine Zugangsdaten oder Kundendaten."] },
    ],
  },
};

export const notFound = {
  title: "Seite nicht gefunden",
  text: "Die aufgerufene Adresse existiert nicht oder wurde verschoben.",
  home: "Zur Startseite",
  guides: "Zu den Ratgebern",
};
