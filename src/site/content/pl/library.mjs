export const appDescription = "DealDuo to powstająca aplikacja do Shopify. Jeden kod pozwoli połączyć rabat procentowy lub kwotowy na zamówienie z darmową dostawą dla wybranych metod wysyłki. Z bezpłatnego kalkulatora możesz już korzystać bez instalacji.";
export const appTitle = "Aplikacja do Shopify – rabat i darmowa dostawa z jednym kodem";
export const updates = [
  {
    "key": "code",
    "title": "Kiedy łączyć rabaty w Shopify, a kiedy wybrać jeden kod?",
    "metaTitle": "Łączenie rabatów w Shopify czy jeden kod z aplikacji?",
    "intro": "Shopify pozwala łączyć zgodne rabaty na zamówienie i dostawę. Jeśli obie korzyści mają zależeć od wpisania tego samego kodu, aplikacja może uwzględnić oba rodzaje rabatu w jednym kodzie.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Kupon procentowy i samochód dostawczy z haczykiem oznaczają dwie korzyści."
    },
    "sources": [
      {
        "label": "Pomoc Shopify dotycząca łączenia rabatów",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-combinations"
      },
      {
        "label": "Dokumentacja Shopify dotycząca rabatów z aplikacji (po angielsku)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "Rabat działa, ale sklep nadal nalicza opłatę za wysyłkę? Sprawdź, czy stawka jest dostępna pod podanym adresem i objęta promocją. Potem przetestuj minimalną wartość zamówienia bez innych kodów.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Lupa przy samochodzie dostawczym symbolizuje sprawdzanie metody dostawy."
    },
    "sources": [
      {
        "label": "Pomoc Shopify dotycząca darmowej dostawy",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Pomoc Shopify dotycząca łączenia rabatów",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-darmowa-dostawa-bez-ekspresu",
    "kicker": "Reguły dostawy",
    "title": "Jak w Shopify zaoferować za darmo tylko dostawę standardową?",
    "metaTitle": "Darmowa dostawa w Shopify bez przesyłek ekspresowych",
    "description": "Ustaw limit ceny dostawy w Shopify i sprawdź, kiedy sam limit nie wystarczy, by nadal pobierać opłatę za ekspres.",
    "teaser": "Sprawdź, czy limit ceny wystarczy do wykluczenia przesyłek ekspresowych.",
    "intro": "Jeśli ekspres zawsze kosztuje więcej niż dostawa standardowa, wyklucz z rabatu Shopify stawki powyżej ustalonej kwoty. Gdy zakresy cen się pokrywają, potrzebna jest reguła dla konkretnej metody.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Jak wybrać limit?",
        "body": [
          "Porównaj najwyższą stawkę standardową z najniższą ekspresową we wszystkich strefach promocji. Jeden limit zadziała tylko wtedy, gdy pierwsza jest niższa od drugiej.",
          "Jeśli dostawa standardowa kosztuje 4,90 zł, a ekspresowa 12,90 zł, w ustawieniach rabatu na darmową dostawę wyklucz stawki powyżej 5 zł."
        ]
      },
      {
        "title": "Kiedy limit zawodzi?",
        "body": [
          "W innej strefie dostawa standardowa kosztuje 6 zł, a lokalny kurier ekspresowy pobiera 5 zł. Limit 6 zł obejmie obie opcje. Reguła najtańszej dostawy wybierze kuriera.",
          "Aby promocja objęła tylko dostawę standardową, wybierz stawkę po nazwie. Taką możliwość planujemy w DealDuo."
        ]
      },
      {
        "title": "Jak sprawdzić wynik?",
        "body": [
          "Użyj tego samego koszyka w każdej strefie. Przy zakupach za 80 zł i rabacie 10% klient zapłaci 72 zł z darmową dostawą standardową lub 84,90 zł z ekspresem za 12,90 zł.",
          "Sprawdź też adres, pod który można dostarczyć zamówienie tylko ekspresem. Rabat na zamówienie powinien pozostać, a sklep powinien naliczyć pełną opłatę za ekspres."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Dostawa standardowa w cenie i ekspresowa za dopłatą."
    },
    "sources": [
      {
        "label": "Pomoc Shopify dotycząca darmowej dostawy",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Dokumentacja Shopify dotycząca rabatów z aplikacji (po angielsku)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "jak-obliczyc-prog-darmowej-dostawy",
    "kicker": "Opłacalność",
    "title": "Jak obliczyć próg darmowej dostawy przy rabacie?",
    "metaTitle": "Próg darmowej dostawy z rabatem – wzór i przykład",
    "description": "Oblicz minimalną wartość zamówienia w Shopify na podstawie marży i kosztu wysyłki. Porównaj rabat 10% z rabatem 8 zł.",
    "teaser": "Sprawdź, od jakiej kwoty pokryjesz koszt wysyłki i zachowasz zakładaną nadwyżkę.",
    "intro": "Podziel sumę kosztu wysyłki i oczekiwanej nadwyżki na zamówieniu przez różnicę między marżą procentową a rabatem procentowym. Przyjmij stałą marżę i ceny netto przed rabatem.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Policz rzeczywiste koszty",
        "body": [
          "Sprzedajesz za 100 zł netto towar kupiony za 60 zł. Marża wynosi 40%. Po rabacie 10% zostaje 30 zł przed wysyłką. Uwzględnij faktyczny koszt paczki, nawet jeśli klient zwykle płaci mniej.",
          "Załóżmy, że przesyłka z opakowaniem kosztuje 5 zł, a na zamówieniu ma zostać 13 zł. Pomijamy inne koszty zmienne."
        ]
      },
      {
        "title": "Porównaj dwa rabaty",
        "body": [
          "Przy rabacie 10% próg wynosi **(5 zł + 13 zł) ÷ (0,40 − 0,10) = 60 zł**. Po odjęciu od 60 zł kosztu towaru 36 zł, rabatu 6 zł i wysyłki 5 zł zostaje 13 zł.",
          "Rabat kwotowy dodaj do licznika. **(5 zł + 13 zł + 8 zł) ÷ 0,40 = 65 zł**. Wartość koszyka musi być o 5 zł większa."
        ]
      },
      {
        "title": "Zweryfikuj założenia",
        "body": [
          "Powtórz obliczenia dla produktów o niższej marży. Dodaj prowizje za płatności i przewidywane koszty zwrotów. Jeśli rabat procentowy dorównuje marży lub ją przekracza, podniesienie progu nie pokryje kosztu wysyłki w tym modelu.",
          "Dostosuj próg netto do sposobu wyświetlania cen w sklepie. Kalkulator DealDuo pokazuje kwoty do zapłaty i nie zna kosztów zakupu towaru."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Kalkulator i wykres słupkowy z zaznaczonym progiem."
    },
    "sources": [
      {
        "label": "Shopify o kosztach wysyłki i marży (po angielsku)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Pomoc Shopify dotycząca darmowej dostawy",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-rabat-na-pierwsze-zamowienie",
    "kicker": "Nowi klienci",
    "title": "Jak ograniczyć rabat w Shopify do pierwszego zamówienia?",
    "metaTitle": "Rabat na pierwsze zamówienie w Shopify z użyciem segmentu",
    "description": "Przypisz kod powitalny klientom bez zamówień i sprawdź, czy darmowa dostawa też przysługuje tylko im.",
    "teaser": "Dlaczego limit jednego użycia na klienta nie wyklucza stałych klientów?",
    "intro": "Utwórz w Shopify segment z warunkiem `number_of_orders = 0` i ogranicz rabat do tego segmentu. Stały klient, który nigdy nie użył kodu, też spełnia warunek jednorazowego użycia.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Ustaw dwa warunki",
        "body": [
          "Zapisz segment w sekcji Klienci i wybierz go w ustawieniach uprawnień do rabatu. Jeśli chcesz ograniczyć ponowne użycie, ustaw też limit jednego użycia na klienta.",
          "Historia zamówień określa, kto może skorzystać z promocji. Limit określa, ile razy można użyć konkretnego rabatu."
        ]
      },
      {
        "title": "Kto dostanie darmową wysyłkę?",
        "body": [
          "Automatyczna promocja dla całego sklepu może objąć stałych klientów. Sprawdź uprawnienia również przy rabacie na dostawę i zezwól na łączenie w ustawieniach obu rabatów.",
          "Jeden kod ułatwia zakupy. Osobno sprawdź, czy aplikacja obsługuje wybrany segment."
        ]
      },
      {
        "title": "Wykonaj trzy testy",
        "body": [
          "Użyj dwóch profili z takim samym koszykiem i adresem. Przy finalizacji podaj odpowiedni e-mail lub numer telefonu. Po wpisaniu kodu profil bez zamówień powinien otrzymać obie korzyści, a stały klient żadnej.",
          "Przetestuj nowy profil także bez kodu. Jeśli wysyłka jest już bezpłatna, przed wysłaniem newslettera sprawdź, czy taki był plan."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Profil klienta z haczykiem i kupon na pierwsze zamówienie."
    },
    "sources": [
      {
        "label": "Pomoc Shopify dotycząca segmentów klientów i linków rabatowych",
        "href": "https://help.shopify.com/pl/manual/discounts/managing-discounts"
      },
      {
        "label": "Pomoc Shopify dotycząca łączenia rabatów",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "shopify-link-rabatowy-do-kolekcji",
    "kicker": "Newsletter",
    "title": "Jak utworzyć link rabatowy do kolekcji w Shopify?",
    "metaTitle": "Automatyczne zastosowanie kodu Shopify przez link",
    "description": "Utwórz link z kodem i przekierowaniem do kolekcji. Przetestuj wiadomość i poznaj ograniczenia kodów z aplikacji.",
    "teaser": "Skieruj klientów do kolekcji z już zastosowanym kodem.",
    "intro": "Skopiuj link do udostępniania aktywnego kodu Shopify. Dodaj `?redirect=/collections/sale`, aby otworzyć kolekcję. Klient nadal musi spełnić warunki rabatu.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Przygotuj adres",
        "body": [
          "Otwórz zapisany kod w sekcji Rabaty i skopiuj link do udostępniania. W przykładzie zastąp domenę, kod i ścieżkę kolekcji własnymi danymi.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Co przekazuje link?",
        "body": [
          "Link przekazuje jeden rabat. Przekierowanie wskazuje stronę docelową. Nie ogranicza listy produktów objętych promocją ani nie dodaje drugiego rabatu na dostawę.",
          "Panel Shopify nie udostępnia takiego linku dla kodów utworzonych przez zewnętrzne aplikacje. Sprawdź instrukcję aplikacji. DUO10 to przykład."
        ]
      },
      {
        "title": "Przetestuj wiadomość",
        "body": [
          "Otwórz testowy e-mail na telefonie w nowej sesji przeglądarki. Naciśnij przycisk, sprawdź kolekcję i dodaj produkt objęty promocją.",
          "Podaj adres i osobno sprawdź rabat oraz koszt dostawy. Powtórz test bez linku w nowej sesji, aby wykryć automatyczne rabaty."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Link łączy wiadomość e-mail z kuponem rabatowym."
    },
    "sources": [
      {
        "label": "Pomoc Shopify dotycząca segmentów klientów i linków rabatowych",
        "href": "https://help.shopify.com/pl/manual/discounts/managing-discounts"
      }
    ]
  }
];
