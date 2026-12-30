export default {
  "report": {
    "slug": "analiza-kodow-rabatowych-shopify",
    "title": "Jak analizować kody rabatowe w Shopify?",
    "metaTitle": "Kody rabatowe Shopify i płatności po zwrotach",
    "kicker": "Wyniki",
    "intro": "Trzy osoby skorzystały z kodów i zapłaciły łącznie 270 €. Po tygodniu jedna z nich otrzymała zwrot w wysokości 30 €. Po zwrocie zostaje 240 €. Aby sprawdzić, jaka część serii została wykorzystana, potrzebujesz jeszcze liczby zrealizowanych kodów.",
    "description": "Porównaj wykorzystanie kodów z płatnościami po zwrotach. Oddziel rabaty na produkty od rabatów na wysyłkę i unikaj podwójnego liczenia zamówień.",
    "sections": [
      {
        "id": "native",
        "title": "Gdzie znaleźć sprzedaż według kodu rabatowego w Shopify?",
        "body": [
          "W raportach Shopify wyszukaj sprzedaż według kodów rabatowych. Wybierz daty kampanii i sprawdź, czy wiersz wskazuje nazwę rabatu, czy pojedynczy kod. Raport uwzględnia pozycje objęte zniżką. Gdy klient kupi przeceniony plecak i bidon w pełnej cenie, płatność obejmie oba produkty, chociaż w raporcie może być widoczny tylko plecak.",
          {
            "note": "Zamówienie z kilkoma rabatami może pojawić się w kilku wierszach. Sprawdź numery zamówień przed zsumowaniem wyników kampanii."
          }
        ]
      },
      {
        "id": "case",
        "title": "Trzy zamówienia i częściowy zwrot pieniędzy",
        "body": [
          "Każdy kod daje 10% rabatu na produkty oraz bezpłatną wysyłkę standardową o wartości 4,90 €. Ceny zawierają podatek. Częściowy zwrot dotyczy tylko drugiego zamówienia.",
          {
            "table": {
              "head": [
                "Kod",
                "Produkty",
                "Wpłata",
                "Zwrot",
                "Pozostało"
              ],
              "rows": [
                [
                  "01",
                  "80 €",
                  "72 €",
                  "0 €",
                  "72 €"
                ],
                [
                  "02",
                  "100 €",
                  "90 €",
                  "30 €",
                  "60 €"
                ],
                [
                  "03",
                  "120 €",
                  "108 €",
                  "0 €",
                  "108 €"
                ],
                [
                  "Suma",
                  "300 €",
                  "270 €",
                  "30 €",
                  "240 €"
                ]
              ]
            }
          },
          "Pierwotne rabaty wynoszą 30 € na produkty oraz 14,70 € na wysyłkę. Zostały już uwzględnione w płatności. Po zwrocie średnia płatność za zamówienie wynosi 80 €. Faktyczny koszt wysyłki znajdziesz na fakturze przewoźnika."
        ]
      },
      {
        "id": "rates",
        "title": "Jaka część kodów została wykorzystana?",
        "body": [
          "Z dziesięciu utworzonych kodów sześć trafiło do odbiorców [newslettera](guide:newsletter). Trzy użycia dają dwa różne wyniki.",
          {
            "table": {
              "head": [
                "Wskaźnik",
                "Obliczenie",
                "Wynik"
              ],
              "rows": [
                [
                  "Wykorzystanie serii",
                  "3 z 10 utworzonych",
                  "30%"
                ],
                [
                  "Wykorzystanie wysłanych kodów",
                  "3 z 6 wysłanych",
                  "50%"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "Jak czytać dane w DealDuo?",
        "body": [
          "Wybierz zakres dat w strefie czasowej sklepu. Anulowane zamówienia są pomijane. Zwrot zmienia kwotę w dniu złożenia zamówienia. Ponownie wygeneruj raport po upływie terminu na zwrot produktów. Dzienny plik CSV zawiera liczbę zamówień, płatności po zwrotach, oba pierwotne rabaty oraz zwrócone kwoty.",
          "Pierwsze dwa zamówienia złożono tego samego dnia. W pliku CSV pojawi się więc 132 € pierwszego dnia i 108 € drugiego. Płatności według kodu sprawdzisz w aplikacji. Przy dwóch kodach pełna płatność widnieje przy obu, ale w sumie liczy się raz.",
          "Pomiar zaczyna się przy pierwszym otwarciu statystyk. Użycie zgłoszone z opóźnieniem może pojawić się następnego dnia. Kreska oznacza brak pomiaru. Dzisiejsze dane są wstępne.",
          "Ranking Pro uwzględnia wszystkie użycia od początku. Porównanie wymaga kompletnych pomiarów w obu okresach. Dostęp do zamówień starszych niż 60 dni wymaga dodatkowej zgody Shopify."
        ]
      },
      {
        "id": "checklist",
        "title": "Porównanie dwóch serii",
        "body": [
          "Utwórz [osobną serię dla każdego kanału](guide:bulk). Zachowaj taki sam okres zwrotu i sprawdź anulowane zamówienia, zakupy testowe i duplikaty.",
          {
            "ol": [
              "Zapisz liczbę utworzonych kodów i liczbę kodów wysłanych klientom.",
              "Z dziesięciu utworzonych kodów wysłano sześć i wykorzystano trzy. To 30% całej serii i 50% wysłanych kodów.",
              "Porównaj okresy tej samej długości. Podziel 240 € przez sześć, aby otrzymać 40 € na wysłany kod."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Czy mogę sumować płatności według kodu?",
        "a": "Jeśli w zamówieniu są dwa kody, cała kwota pojawi się przy każdym z nich. W podsumowaniu to zamówienie liczy się tylko raz."
      },
      {
        "q": "Co oznacza rabat na wysyłkę?",
        "a": "To oszczędność klienta. Koszt, który ponosi sklep, może być inny."
      },
      {
        "q": "Jaki okres obejmuje analiza?",
        "a": "Free obejmuje do 14 dni zamówień i siedmiu dni wykorzystania kodów. Pro pokazuje do 90 dni wykorzystania od pierwszego pomiaru. Historia zamówień zależy od uprawnień Shopify."
      },
      {
        "q": "Czy każde użycie kodu oznacza dodatkową sprzedaż?",
        "a": "Część klientów kupiłaby produkt bez rabatu. Porównaj losowo wybrane grupy z ofertą i bez niej."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Raporty sprzedaży",
        "href": "https://help.shopify.com/pl/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Eksport rabatów",
        "href": "https://help.shopify.com/pl/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Oblicz wskaźnik wykorzystania kodów jednorazowych",
      "labels": [
        "Utworzone",
        "Wydane",
        "Użyte"
      ],
      "results": [
        "Wśród utworzonych",
        "Wśród wydanych",
        "Jeszcze niewydane"
      ],
      "reset": "Wczytaj przykład",
      "error": "Wpisz liczby całkowite od zera. Liczba użytych kodów nie może przekraczać liczby wydanych, a wydanych liczby utworzonych.",
      "download": "Pobierz przykładowy raport dzienny (CSV)",
      "columns": [
        "Data",
        "Zamówienia",
        "Płatności po zwrotach",
        "Rabaty na produkty",
        "Rabaty na wysyłkę",
        "Zwroty"
      ]
    }
  },
  "bulk": {
    "title": "Jak utworzyć do 1000 kodów rabatowych Shopify w jednej serii",
    "metaTitle": "Masowe tworzenie kodów rabatowych Shopify",
    "description": "Wygeneruj jednorazowe kody Shopify, sprawdź plik CSV i przypisz osobny kod do każdej paczki lub do każdego odbiorcy newslettera.",
    "intro": "Przygotowujesz 1000 paczek. Każda ulotka ma dawać 10% rabatu na następne zamówienie i darmową dostawę standardową po wpisaniu jednego kodu. Ustal zasady raz, utwórz serię i sprawdź plik przed drukiem.",
    "sections": [
      {
        "id": "choice",
        "title": "Jeden kod na 1000 zakupów czy 1000 osobnych kodów?",
        "body": [
          "Jeśli ktoś opublikuje wspólny kod na forum, inni użytkownicy mogą wyczerpać cały limit. Udostępniony kod jednorazowy pozwoli na jeden zakup z rabatem.",
          {
            "table": {
              "head": [
                "Cel",
                "Ustawienie",
                "Co sprawdzić"
              ],
              "rows": [
                [
                  "Otwarta promocja",
                  "Wspólny kod",
                  "Łączny limit użyć"
                ],
                [
                  "Jeden kupon na paczkę",
                  "Osobny kod na każdej ulotce",
                  "Różne kody na kolejnych pozycjach"
                ],
                [
                  "Jeden rabat na klienta",
                  "Dodatkowy limit na klienta",
                  "Dwa kody na tym samym koncie"
                ]
              ]
            }
          },
          {
            "note": "Kod jednorazowy można przekazać innej osobie. Bez limitu na klienta osoba z dwoma kodami może ich użyć przy dwóch zamówieniach."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Tworzenie serii w Shopify",
        "body": [
          {
            "ol": [
              "Utwórz osobne serie dla paczek i wiadomości e-mail, aby porównać wyniki obu kanałów.",
              "W DealDuo Pro wybierz rabat na produkty lub połącz go z darmową dostawą. W przykładzie obniżamy wartość zamówienia o 10% i pokrywamy tylko dostawę standardową. Ekspresowa pozostaje płatna.",
              "Sprawdź daty i strefę czasową sklepu. Przygotuj osobny kod testowy na tych samych warunkach, aby zachować wszystkie 1000 kodów.",
              "Wpisz liczbę kodów i prefiks, na przykład PACZKA. Seria w Pro obejmuje od 2 do 1000 kodów. Poczekaj na potwierdzenie Shopify.",
              "Wyeksportuj CSV. Policz wypełnione komórki z kodami i wartości unikatowe bez nagłówka. W obu przypadkach wynik powinien wynosić 1000."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Ile serii potrzeba na 1500 ulotek?",
        "body": [
          "Zastosuj dwa prefiksy i te same warunki, aby łatwo rozróżnić kartony. Sprawdź oba pliki razem pod kątem duplikatów.",
          {
            "table": {
              "head": [
                "Ulotki",
                "Serie w Pro",
                "Różne kody"
              ],
              "rows": [
                [
                  "300",
                  "1 × 300",
                  "300"
                ],
                [
                  "1000",
                  "1 × 1000",
                  "1000"
                ],
                [
                  "1500",
                  "1 × 1000 + 1 × 500",
                  "1500"
                ]
              ]
            }
          },
          "W tej operacji [Shopify Admin API](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) przyjmuje do 250 kodów w jednym żądaniu. Aplikacja może wysłać kilka żądań dla jednej serii. Nie musisz ręcznie dzielić zlecenia na 1000 ulotek na cztery pliki."
        ]
      },
      {
        "id": "editor",
        "title": "Sprawdzenie pliku CSV przed drukiem",
        "body": [
          "Zaimportuj plik DealDuo w kodowaniu UTF-8 z separatorem w postaci średnika. Odczytaj kody jako tekst, aby zachować zera na początku. Zachowaj oryginał ze statusem i liczbą użyć. W kopii przypisz kody do pozycji wydruku.",
          {
            "table": {
              "head": [
                "Pozycja",
                "Przykładowy kod"
              ],
              "rows": [
                [
                  "0001",
                  "PACZKA-7QBK"
                ],
                [
                  "0002",
                  "PACZKA-M9XR"
                ],
                [
                  "0003",
                  "PACZKA-4NDT"
                ]
              ]
            }
          },
          "Porównaj pierwszą, środkową i ostatnią ulotkę z odpowiednimi wierszami. Jeśli na każdej jest PACZKA-7QBK, wydruk powiela pierwszy rekord.",
          {
            "note": "Shopify pozwala na [eksport rabatów do CSV](https://help.shopify.com/pl/manual/discounts/export-discount-codes). Ta funkcja nie służy do importu kodów. Sama lista losowych znaków nie tworzy rabatów działających przy kasie."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Wznawianie przerwanej serii",
        "body": [
          "Jeśli Shopify potwierdza 749 z 1000 kodów, przed wznowieniem serii sprawdź, czy przetwarzanie nadal trwa. Jeśli się zakończyło, brakuje 251 kodów. Po uzupełnieniu sprawdź ponownie całą listę.",
          "Zapisuj, które ulotki zostały wysłane. Niewykorzystany kod może być już w drodze. Przy wysyłce mailowej skorzystaj z [poradnika o newsletterach](guide:newsletter). Po akcji [sprawdź płatności według kodu](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "Czy mogę utworzyć te kody za darmo?",
        "a": "W Shopify można utworzyć wspólny kod. DealDuo Free obsługuje jeden aktywny kod indywidualny. Serie od 2 do 1000 kodów wymagają Pro."
      },
      {
        "q": "Czy mogę wgrać własną listę kodów?",
        "a": "Do gotowych wartości użyj odpowiedniego narzędzia importu lub Admin API. Ten przykład dotyczy tworzenia nowych kodów w DealDuo."
      },
      {
        "q": "Czy darmowa dostawa wymaga drugiego kuponu?",
        "a": "W ofercie łączonej jeden kod daje obie korzyści. Sprawdź stawkę dostawy w koszyku spełniającym warunki."
      },
      {
        "q": "Co się stanie z wysłanymi kodami po przejściu na Free?",
        "a": "Serie Pro zostaną wstrzymane po zakończeniu opłaconego okresu. Zachowaj Pro do obiecanej daty ważności kuponów."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Limity użycia",
        "href": "https://help.shopify.com/pl/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Eksport rabatów",
        "href": "https://help.shopify.com/pl/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Jak wysyłać indywidualne kody Shopify w newsletterze",
    "metaTitle": "Kody rabatowe Shopify w newsletterze",
    "description": "Przygotuj kampanię z osobnym kodem Shopify dla każdego odbiorcy. Skorzystaj ze wzoru wiadomości, trzech testów koszyka i przykładowego obliczenia.",
    "intro": "Klientka dostaje kupon w poniedziałek, a w czwartek przypomnienie. Czy w obu wiadomościach widzi ten sam kod? Zapisz przypisanie przed pierwszą wysyłką, aby uniknąć podwójnych kuponów i ocenić wyniki.",
    "sections": [
      {
        "id": "case",
        "title": "Ile nowych kodów potrzebujesz?",
        "body": [
          "Plik zawiera 500 wierszy, w tym 20 duplikatów. Trzydzieści osób ma już ważny i niewykorzystany kod do tej promocji. W przypomnieniu powinny otrzymać ten sam kod.",
          {
            "table": {
              "head": [
                "Etap",
                "Obliczenie",
                "Wynik"
              ],
              "rows": [
                [
                  "Usuń duplikaty",
                  "500 − 20",
                  "480 kontaktów"
                ],
                [
                  "Zachowaj przypisania",
                  "480 − 30",
                  "450 nowych kodów"
                ],
                [
                  "Rozdziel grupy",
                  "450 + 30",
                  "480 odbiorców"
                ]
              ]
            }
          },
          "Pierwszą wiadomość wyślij do 450 nowych kontaktów. Pozostałe 30 osób uwzględnij w przypomnieniu. Przed każdą wysyłką sprawdź rezygnacje z subskrypcji i zablokowane adresy."
        ]
      },
      {
        "id": "checklist",
        "title": "Przypisz kod Shopify do właściwej osoby",
        "body": [
          {
            "ol": [
              "Ustal ofertę. W przykładzie dajemy 10% rabatu na plecaki przy zakupie plecaków za co najmniej 60 € i darmową dostawę standardową w Niemczech. Ekspresowa jest płatna.",
              "Utwórz w DealDuo Pro [serię 450 kodów jednorazowych](guide:bulk). Wybierz prefiks i ustaw termin w strefie czasowej sklepu.",
              "Zapisz razem identyfikator kontaktu, kampanię i kod. Użyj osobnego pola lub listy dla każdej kampanii, aby zachować poprzednie przypisania.",
              "Wyślij próbne wiadomości do dwóch kontaktów z osobnymi kodami testowymi. Kody muszą być różne. Po ponownej wysyłce ta sama osoba powinna zobaczyć swój pierwszy kod.",
              "Wstrzymaj wiadomości z pustym polem kodu i sprawdź duplikaty. Publiczny kod awaryjny pozwoliłby obejść limit jednego użycia."
            ]
          },
          "DealDuo tworzy kody. Ich rozdzielaniem zajmuje się system mailingowy. Aby [przesłać kupony do Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727), skopiuj wolne kody do pliku CSV z jedną kolumną o nazwie **Coupon**. Status i liczbę użyć zachowaj w oryginale. Sprawdź, czy przyjęto 450 wierszy. Wybierz pulę kuponów albo stałe pole kontaktu jako jedyną metodę dystrybucji."
        ]
      },
      {
        "id": "editor",
        "title": "Wzór wiadomości z rabatem i darmową dostawą",
        "body": [
          "**Temat** · Twój nowy plecak dostarczymy za darmo",
          "**Podgląd** · Zyskaj 10% rabatu przy zakupie plecaków za co najmniej 60 € i darmową dostawę standardową w Niemczech.",
          "**Treść** · Planujesz następną wycieczkę? Do niedzieli 14 marca 2027 r. do godziny 23:59 czasu berlińskiego kup plecaki za co najmniej 60 € i odbierz 10% rabatu na tę kategorię. Przy kasie wpisz jednorazowy kod **[TWÓJ KOD]**. Pokrywamy koszt standardowej dostawy w Niemczech. Dostawa ekspresowa jest dodatkowo płatna.",
          "**Przycisk** · Zobacz plecaki",
          "Zastąp tekst w nawiasach polem kuponu i dodaj link do kolekcji. Jeżeli używasz linku rabatowego, sprawdź zgodność kodu z treścią. Parametr utm_campaign=plecaki_marzec pozwala rozpoznać ruch z kampanii. Nie umieszczaj w nim indywidualnego kodu."
        ]
      },
      {
        "id": "tests",
        "title": "Trzy koszyki do sprawdzenia",
        "body": [
          "Standardowa dostawa w Niemczech kosztuje w przykładzie 4,90 €. Do progu wlicza się tylko wartość plecaków przed rabatem.",
          {
            "table": {
              "head": [
                "Koszyk",
                "Dostawa",
                "Oczekiwany wynik"
              ],
              "rows": [
                [
                  "Plecak za 59 € i bidon za 12 €",
                  "Standardowa",
                  "Bez rabatu, dostawa 4,90 €"
                ],
                [
                  "Plecak za 60 €",
                  "Standardowa",
                  "6 € rabatu, dostawa gratis"
                ],
                [
                  "Plecak za 80 €",
                  "Ekspresowa",
                  "8 € rabatu, pełna opłata za ekspres"
                ]
              ]
            }
          },
          "Złóż zamówienie testowe z osobnym kodem. Spróbuj użyć go ponownie. Sprawdź wygaśnięcie na drugiej krótkiej promocji testowej."
        ]
      },
      {
        "id": "measure",
        "title": "Wyślij przypomnienie i oceń kampanię",
        "body": [
          "Przed przypomnieniem odśwież dane o użyciu kodów i uwzględnij możliwe opóźnienia. Pomiń osoby, które już kupiły. Pozostałym przypomnij pierwotny kod i datę końcową.",
          "**Temat przypomnienia** · Twój kupon na plecak wygasa w niedzielę",
          "Jeśli dostarczono wszystkie 450 pierwszych wiadomości i wykorzystano 45 kodów, wskaźnik wynosi **45 ÷ 450 = 10%**. Pomiń 30 wcześniejszych kodów. Przypomnienie z tym samym kodem nie zwiększa liczby wydanych kuponów.",
          "Porównaj [płatności po zwrotach i rabaty na dostawę](guide:report). Aby ocenić darmową dostawę, losowo podziel odbiorców na dwie grupy. Zachowaj produkty, rabat, daty i godzinę wysyłki. Porównaj płatności na pierwszą dostarczoną wiadomość oraz faktyczne koszty dostawy."
        ]
      }
    ],
    "questions": [
      {
        "q": "Czy każdy odbiorca potrzebuje osobnego newslettera?",
        "a": "Wystarczy jeden szablon z polem dynamicznym. Przetestuj końcową wiadomość z dwoma kontaktami."
      },
      {
        "q": "Czy kupon można przekazać dalej?",
        "a": "Tak. Może go wykorzystać pierwsza osoba spełniająca warunki. Przy ofercie zamkniętej ogranicz grono uprawnionych klientów."
      },
      {
        "q": "Co zrobić z kodami z niedostarczonych wiadomości?",
        "a": "Odłóż je i sprawdź przyczynę przed ponownym przypisaniem, nawet jeśli w Shopify widnieją jako niewykorzystane."
      },
      {
        "q": "Skąd różnica między kliknięciami a użyciem kodów?",
        "a": "Można kliknąć i kupić bez kodu albo wpisać go bez kliknięcia. Mierz oba wskaźniki oddzielnie."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Przesyłanie kuponów",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Kody rabatowe",
        "href": "https://help.shopify.com/pl/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
