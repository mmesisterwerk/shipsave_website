export default {
  "hub": "Narzędzia",
  "tests": "Testy w kasie",
  "about": "O DealDuo",
  "hubIntro": "Zaplanuj promocję w Shopify za pomocą dziewięciu bezpłatnych narzędzi i porównań. Obliczenia odbywają się w przeglądarce.",
  "testsIntro": "Pięć testów w sklepie deweloperskim Shopify pokazuje, ile zapłaci klient i kiedy kasa odrzuci kod.",
  "aboutIntro": "DealDuo tworzy firma boncici ecom z Niemiec. Zależy nam, by sprzedawcy mogli sprawdzić, jak zadziała kod, zanim wyślą go klientom.",
  "owner": "Twórca aplikacji i redaktor",
  "method": "Jak testujemy",
  "methodText": "W sklepie deweloperskim Shopify tworzymy promocję dla produktów o znanych cenach. Porównujemy kwoty z kodem i bez niego, zmieniamy jeden warunek i osobno sprawdzamy ceny produktów oraz dostawy. Użycie kodów sprawdzamy na symulowanych zamówieniach. Tabele zawierają kwoty w euro bez danych klientów.",
  "testNote": "Wyniki dotyczą sprawdzonej konfiguracji. Profile wysyłki, grupy klientów i inne rabaty w Twoim sklepie mogą zmienić wynik.",
  "readTest": "Przeczytaj raport",
  "details": "Szczegóły",
  "use": "Wypróbuj",
  "readAlso": "Zobacz też",
  "findings": {
    "bulk": "W czterech seriach otrzymaliśmy 2503 różne kody. Po przerwaniu operacji potwierdzonych było tylko 251 z ostatnich 252 kodów. Po wznowieniu w pliku znalazły się dokładnie 252 unikalne kody. Sprawdziliśmy dziesięć eksportów CSV.",
    "shipping": "Przy produktach za 100 € i rabacie 10 € dostawa DHL Paket kosztowała zwykle 6,49 €. Nazwa usługi „DHL Paket” zadziałała. Przy dłuższym nagłówku z nazwą przewoźnika dostawa pozostała płatna. Również limit o cent niższy od stawki wykluczył darmową dostawę.",
    "stack": "Dwa łączące się rabaty na zamówienie obniżyły kwotę do 49,99 €. Zmiana profilu usunęła tylko 5 € rabatu dla segmentu. Drugi rabat pozostał. W osobnym teście dwa rabaty z niezgodnymi ustawieniami nie połączyły się.",
    "limits": "Dla każdej dużej serii złożyliśmy jedno symulowane zamówienie. Kasa odrzuciła wykorzystany kod i przyjęła inny z tej samej serii. Licznik w panelu zaktualizował się później. Po zakończeniu serii nie działały nawet niewykorzystane kody.",
    "products": "Przy rabacie 10% od 60 € i darmowej dostawie od 80 € liczyły się tylko produkty objęte promocją. Akcesorium za 24,90 € nie pomogło osiągnąć progu. Druga sztuka kwalifikującego się produktu zapewniła bezpłatną dostawę ekspresową."
  },
  "copy": "Kopiuj",
  "copied": "Skopiowano",
  "next": "Nowy kod",
  "download": "Pobierz CSV",
  "prefixHint": "Od 1 do 10 liter (A–Z) lub cyfr",
  "local": "Kody powstają w przeglądarce. Aktywuj je w Shopify przed wysłaniem. Nie sprawdzamy, czy istnieją już w sklepie.",
  "blank": "Sprawdź zaznaczone wartości.",
  "postage": "Koszt dostawy",
  "margin": "Marża przed rabatem",
  "target": "Docelowa kwota po kosztach",
  "impossible": "Marża musi być wyższa od rabatu.",
  "accepted": "Przyjęty",
  "excluded": "Odrzucony",
  "required": "Wymagana wartość zamówienia",
  "eligible": "Produkty objęte promocją",
  "paid": "Pozostałe produkty",
  "need": "Co planujesz?",
  "simple": "Jeden kod dla wszystkich klientów",
  "advanced": "Konkretna stawka, limit kosztów wysyłki lub kraj dostawy",
  "audience": "Wybrani klienci, segmenty lub rynki",
  "threshold": "Osobny próg darmowej dostawy",
  "currencies": "Osobna kwota rabatu dla każdej waluty",
  "longer": "Ponad 7 dni historii użyć kodów lub 14 dni zamówień",
  "exportExisting": "Eksport istniejącej serii do CSV",
  "simultaneous": "Równoległe kampanie",
  "listOnly": "Import istniejących kodów",
  "basic": "Dwa oddzielne rabaty",
  "auto": "Automatyczne łączenie",
  "nativeTip": "Aby połączyć dwie osobne oferty, zezwól na łączenie w ustawieniach obu rabatów w Shopify.",
  "autoTip": "Według opisu aplikacja automatycznie łączy rabaty na produkty, zamówienia i dostawę.",
  "listTip": "Opis aplikacji obejmuje generowanie unikalnych kodów i import gotowych list.",
  "comboTip": "Jeden kod łączy rabat z regułą dostawy. DealDuo obsługuje również serie do 1000 kodów.",
  "pages": {
    "bulk": {
      "slug": "kody-rabatowe-shopify-seriami",
      "title": "Generator serii kodów rabatowych Shopify",
      "intro": "Wygeneruj do 1000 różnych kodów ze wspólnym prefiksem. Pobierz listę do kampanii w formacie CSV.",
      "tip": "Przed wydrukiem sprawdź, czy kody są aktywne w sklepie. W DealDuo Pro ustawisz reguły raz dla całej serii i sprawdzisz, które kody już wykorzystano."
    },
    "combo": {
      "slug": "rabat-i-darmowa-dostawa-shopify",
      "title": "Kalkulator rabatu i darmowej dostawy w Shopify",
      "intro": "Porównaj kwoty dla dostawy standardowej i ekspresowej przy jednym kodzie. W tym przykładzie darmowa jest tylko dostawa standardowa.",
      "tip": "Klient oszczędza na produktach i na dostawie standardowej. Przy dostawie ekspresowej do obniżonej ceny produktów doliczana jest pełna opłata za dostawę."
    },
    "generator": {
      "slug": "generator-kodow-rabatowych",
      "title": "Darmowy generator kodów rabatowych Shopify",
      "intro": "Utwórz jeden kod z własnym prefiksem. Skopiuj go do rabatu w Shopify lub wygeneruj kolejną wersję.",
      "tip": "Prefiks pomaga rozpoznać promocję. Jeśli kod ma być jednorazowy, ustaw w Shopify limit jednego użycia."
    },
    "csv": {
      "slug": "eksport-kodow-shopify-csv",
      "title": "Przetestuj eksport kodów Shopify do CSV",
      "intro": "Przefiltruj przykładową serię według stanu wykorzystania. Pobierz wybrane wiersze i sprawdź plik przed importem.",
      "tip": "Otwórz plik w kodowaniu UTF-8 z separatorem w postaci średnika. Niewykorzystany kod mógł już trafić do czyjejś skrzynki."
    },
    "products": {
      "slug": "rabaty-na-produkty-shopify",
      "title": "Rabaty na produkty Shopify w mieszanym koszyku",
      "intro": "Obniż cenę wybranych produktów o 10%. Porównaj dwie reguły dostawy, gdy w koszyku są też inne produkty.",
      "tip": "Jeśli wszystkie produkty muszą być objęte promocją, jeden wykluczony produkt blokuje darmową dostawę. Przy progu kwotowym liczą się tylko produkty objęte promocją. W obu przypadkach zachowują one rabat."
    },
    "compare": {
      "slug": "porownanie-aplikacji-rabatowych-shopify",
      "title": "Porównanie aplikacji rabatowych do Shopify",
      "intro": "Które rozwiązanie pasuje do Twojej kampanii? Porównaj Shopify, DealDuo, OneCode i Bulk Discount Code Bot w czterech typowych sytuacjach.",
      "tip": "Źródłem informacji o innych aplikacjach są podlinkowane opisy w App Store. Nie testowaliśmy tych aplikacji. Sprawdź ceny i wymagania u dostawców."
    },
    "shipping": {
      "slug": "kalkulator-darmowej-dostawy",
      "title": "Kalkulator progu darmowej dostawy Shopify",
      "intro": "Ile musi wydać klient, aby po rabacie i opłaceniu dostawy została Ci założona kwota? Oblicz próg na podstawie swoich kosztów.",
      "tip": "Podziel sumę kosztów dostawy i docelowej kwoty przez różnicę między stawką marży a stawką rabatu. Użyj kwot netto i uwzględnij dodatkowe wydatki w docelowej kwocie."
    },
    "plans": {
      "slug": "free-czy-pro",
      "title": "DealDuo Free czy Pro dla Twojego sklepu",
      "intro": "Wybierz kolejną kampanię i porównaj planowane ceny w walucie rozliczeniowej sklepu.",
      "tip": "Free wystarczy do kolejnych promocji korzystających z funkcji tego planu. Osobny próg darmowej dostawy lub wybór grupy klientów wymaga Pro nawet przy jednym kodzie. Cena zależy od waluty rozliczeniowej Shopify, niezależnie od waluty płatności w sklepie."
    },
    "newsletter": {
      "slug": "kody-rabatowe-do-newslettera",
      "title": "Zaplanuj kody rabatowe Shopify do newslettera",
      "intro": "Ile nowych kodów potrzebujesz? Od liczby wpisów odejmij duplikaty oraz odbiorców, którzy już mają kod.",
      "tip": "Policz przydzielone kody po usunięciu duplikatów. W przypomnieniu wyślij każdej osobie jej pierwotny kod."
    }
  },
  "csvCode": "Kod",
  "redemptions": "Liczba użyć",
  "csvUsed": "Wykorzystany",
  "csvUnused": "Niewykorzystany",
  "contactTitle": "Skontaktuj się z zespołem DealDuo",
  "hubTitle": "Narzędzia do promocji w Shopify",
  "testsTitle": "Pięć testów w kasie Shopify",
  "reportTitles": {
    "bulk": "2503 kody rabatowe i dziesięć plików CSV",
    "shipping": "DHL Paket i limit 6,49 €",
    "stack": "Dwa rabaty po zmianie klienta",
    "limits": "Czy tego samego kodu można użyć ponownie?",
    "products": "Które produkty liczą się do progu darmowej dostawy?"
  },
  "batches": "Serie do 1000 kodów",
  "match": "Proponowane rozwiązanie"
};
