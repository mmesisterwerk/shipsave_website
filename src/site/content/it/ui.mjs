export const ui = {
  "anchors": {
    "example": "example",
    "benefits": "benefits",
    "process": "how-it-works",
    "pricing": "pricing"
  },
  "skipToContent": "Vai al contenuto",
  "scrollToNextSection": "Vai alla sezione successiva",
  "homeLinkLabel": "Pagina iniziale",
  "menuLabel": "Menu",
  "mainNavLabel": "Navigazione principale",
  "footerNavLabel": "Navigazione a piè di pagina",
  "breadcrumbLabel": "Percorso di navigazione",
  "languageSwitcherLabel": "Lingua",
  "ctaCheck": "Prova il calcolatore",
  "headerCheck": "Prova il calcolatore",
  "stickyCheck": "Prova il calcolatore",
  "guidesLabel": "Guide",
  "allGuidesLabel": "Tutte le guide",
  "contactLabel": "Contatti",
  "imprintLabel": "Note legali",
  "privacyLabel": "Privacy",
  "nav": [
    {
      "label": "Vantaggi",
      "href": "/it/#benefits"
    },
    {
      "label": "Come funziona",
      "href": "/it/#how-it-works"
    },
    {
      "label": "Prezzi",
      "href": "/it/#pricing"
    },
    {
      "label": "FAQ",
      "href": "/it/#faq"
    },
    {
      "label": "Guide",
      "href": "/it/guide/"
    }
  ],
  "footerTagline": "Un codice. Due vantaggi.",
  "footerStatus": "L’app per Shopify è in fase di sviluppo.",
  "footerDisclaimer": "DealDuo è indipendente da Shopify Inc.",
  "updatedOn": "Ultimo aggiornamento",
  "summaryLabel": "In sintesi",
  "tocLabel": "In questa guida",
  "sourcesLabel": "Fonti e approfondimenti",
  "relatedLabel": "Altre guide",
  "guideCtaTitle": "Quanto pagherà il cliente?",
  "guideCtaText": "Confronta la spedizione standard e quella express con le tue tariffe.",
  "guideDisclaimer": "I prezzi sono indicativi. Prova la promozione al checkout del tuo negozio.",
  readingTime: min => `Tempo di lettura: ${min} min`,
  formatDate: iso => new Intl.DateTimeFormat("it-IT", {dateStyle:"long", timeZone:"UTC"}).format(new Date(iso)),
};
