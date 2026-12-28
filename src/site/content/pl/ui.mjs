export const ui = {
  "anchors": {
    "example": "example",
    "benefits": "benefits",
    "process": "how-it-works",
    "pricing": "pricing"
  },
  "skipToContent": "Przejdź do treści",
  "scrollToNextSection": "Przejdź do następnej sekcji",
  "homeLinkLabel": "Strona główna",
  "menuLabel": "Menu",
  "mainNavLabel": "Nawigacja główna",
  "footerNavLabel": "Nawigacja w stopce",
  "breadcrumbLabel": "Ścieżka nawigacji",
  "languageSwitcherLabel": "Język",
  "ctaCheck": "Sprawdź kalkulator",
  "headerCheck": "Sprawdź kalkulator",
  "stickyCheck": "Sprawdź kalkulator",
  "guidesLabel": "Poradniki",
  "allGuidesLabel": "Wszystkie poradniki",
  "contactLabel": "Kontakt",
  "imprintLabel": "Dane firmy",
  "privacyLabel": "Prywatność",
  "nav": [
    {
      "label": "Korzyści",
      "href": "/pl/#benefits"
    },
    {
      "label": "Jak to działa",
      "href": "/pl/#how-it-works"
    },
    {
      "label": "Cennik",
      "href": "/pl/#pricing"
    },
    {
      "label": "FAQ",
      "href": "/pl/#faq"
    },
    {
      "label": "Poradniki",
      "href": "/pl/poradniki/"
    }
  ],
  "footerTagline": "Jeden kod. Dwie korzyści.",
  "footerStatus": "Pracujemy nad aplikacją do Shopify.",
  "footerDisclaimer": "DealDuo działa niezależnie od Shopify Inc.",
  "updatedOn": "Aktualizacja",
  "summaryLabel": "Najważniejsze informacje",
  "tocLabel": "W tym poradniku",
  "sourcesLabel": "Źródła i dodatkowe materiały",
  "relatedLabel": "Inne poradniki",
  "guideCtaTitle": "Ile zapłaci klient?",
  "guideCtaText": "Porównaj dostawę standardową i ekspresową według własnych stawek.",
  "guideDisclaimer": "Ceny są przykładowe. Przetestuj promocję w swoim sklepie na etapie finalizacji zakupu.",
  readingTime: min => `Czas czytania: ${min} min`,
  formatDate: iso => new Intl.DateTimeFormat("pl-PL", {dateStyle:"long", timeZone:"UTC"}).format(new Date(iso)),
};
