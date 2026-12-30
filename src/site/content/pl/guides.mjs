export const guideIndex = {
  "meta": {
    "title": "Poradniki Shopify o seriach kodów i dostawie",
    "description": "Sprawdź, kiedy wystarczy jeden kod, jak tworzyć serie kodów rabatowych, zapisać je w CSV do newslettera i przetestować darmową dostawę."
  },
  "title": "Pojedyncze kody i serie kodów rabatowych w Shopify",
  "lead": "Sprawdź, kiedy wystarczy jeden kod, jak tworzyć serie kodów rabatowych, zapisać je w CSV do newslettera i przetestować darmową dostawę.",
  "cta": {
    "title": "Sprawdź przykładowe zamówienie",
    "text": "Porównaj działanie kodu przy dostawie standardowej i ekspresowej."
  }
};
export const guides = [
  {
    "key": "code",
    "slug": "kod-rabatowy-shopify-darmowa-dostawa",
    "icon": "copy",
    "kicker": "Łączenie rabatów",
    "title": "Jeden kod w Shopify na rabat i darmową dostawę",
    "metaTitle": "Jak połączyć rabat z darmową dostawą w Shopify",
    "description": "Kiedy można połączyć dwa rabaty w Shopify? Zobacz na przykładzie, kiedy warto użyć jednego kodu na rabat i darmową dostawę.",
    "teaser": "Sprawdź, kiedy do kampanii e-mailowej wystarczą ustawienia Shopify, a kiedy przyda się aplikacja.",
    "datePublished": "2026-12-27",
    "readingMinutes": 2,
    "summary": [
      "Automatyczna darmowa dostawa może działać bez kodu z newslettera.",
      "Jeden wspólny kod uzależnia obie korzyści od jego użycia."
    ],
    "sections": [
      {
        "title": "Komu chcesz zaoferować darmową dostawę?",
        "body": [
          "Załóżmy, że wszyscy klienci mają mieć darmową dostawę od 60 zł, a subskrybenci newslettera dodatkowe 10% rabatu. W Shopify ustaw automatyczną darmową dostawę i kod rabatowy na zamówienie. Zezwól na łączenie obu rabatów w ustawieniach każdego z nich i sprawdź wynik przy finalizacji zakupu.",
          "Jeśli darmowa dostawa ma przysługiwać tylko z DUO10, najpierw sprawdź zamówienie **bez kodu**. Gdy już wtedy dostawa jest bezpłatna, skorzystają z niej również osoby spoza kampanii."
        ]
      },
      {
        "title": "Powiąż obie korzyści z jednym kodem",
        "body": [
          "Aplikacja może przypisać kilka rabatów do jednego kodu. W DealDuo wybierasz rabat na zamówienie oraz stawki objęte promocją. Klient wpisze kod tylko raz. O tym, czy dostawa będzie darmowa, zdecyduje wybrana metoda.",
          "Przy zakupach za 80 zł rabat 10% daje 8 zł oszczędności. Po odliczeniu 4,90 zł za dostawę standardową klient oszczędza łącznie 12,90 zł. Jeśli promocja obejmuje tylko dostawę standardową, z tym samym kodem i dostawą ekspresową za 12,90 zł klient zapłaci 84,90 zł."
        ]
      },
      {
        "title": "Opisz ofertę w newsletterze",
        "body": [
          "„Z kodem DUO10 zyskujesz 10% rabatu i darmową dostawę standardową przy zakupach od 60 zł. Promocja nie obejmuje dostawy ekspresowej”. Dodaj daty i limity użycia. Sprawdź kwoty w [kalkulatorze](/pl/#check)."
        ]
      }
    ],
    "sources": [
      {
        "label": "Centrum pomocy Shopify o łączeniu rabatów (po angielsku)",
        "href": "https://help.shopify.com/en/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "help",
    "slug": "problemy-z-darmowa-dostawa",
    "icon": "search",
    "kicker": "Pomoc przy finalizacji zakupu",
    "title": "Dlaczego sklep nadal nalicza opłatę za dostawę?",
    "metaTitle": "Problemy z darmową dostawą w Shopify",
    "description": "Kod obniża wartość zamówienia, ale dostawa nadal jest płatna? Sprawdź adres, wartość produktów, nazwy stawek i limity.",
    "teaser": "Krótki test brakujących opcji dostawy, progu zamówienia i opłat za ekspres.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Sprawdź adres i nazwę stawki",
        "body": [
          "Użyj produktu fizycznego i pełnego adresu dostawy, aby wyświetlić stawki dla danej strefy. Porównaj widoczną nazwę z wybraną. „DHL Standard” i „Standard” mogą oznaczać różne stawki."
        ]
      },
      {
        "title": "Sprawdź kwoty tuż poniżej progu i na jego poziomie",
        "body": [
          "Ustaw minimum na 60 zł. Przy 59,99 zł nie przysługuje żadna korzyść. Przy 60 zł rabat 10% obniża wartość produktów do 54 zł. Jeśli dostawa standardowa jest darmowa, tyle wyniesie też kwota do zapłaty.",
          "Przy limicie 5 zł dostawa za 5 zł jest w całości bezpłatna. Przy stawce 5,01 zł klient płaci pełną kwotę za dostawę."
        ]
      },
      {
        "title": "Sprawdź osobno ekspres i inne promocje",
        "body": [
          "Jeśli dostawa ekspresowa to jedyna opcja, jest też najtańsza. Aby zawsze pobierać za nią opłatę, wybierz dostawę standardową po nazwie.",
          "Usuń inne kody i przeprowadź test w walucie sklepu. Jeśli zamówienie podzielono na kilka paczek, sprawdź każdą z osobna. Potrzebujesz pomocy? [Napisz do nas](/pl/kontakt/), podając kwoty i nazwy stawek bez danych klientów."
        ]
      }
    ]
  }
];
