export default {
  "bulk": {
    "title": "Jak utworzyć 1000 unikalnych kodów rabatowych w Shopify",
    "intro": "W DealDuo Pro ustalasz zasady raz i tworzysz serię do 1000 różnych kodów.",
    "steps": [
      "Wybierz serię z samym rabatem lub dodaj darmową dostawę. Ustal wartość rabatu, produkty i termin ważności.",
      "Podaj liczbę kodów i krótki prefiks. Poczekaj na potwierdzenie z Shopify i przed eksportem sprawdź liczbę utworzonych kodów."
    ],
    "sample": "Do 300 paczek przygotuj 300 kodów zaczynających się od DZIEKI. Na każdej karcie wydrukuj inny kod.",
    "caution": "Jeśli seria jest niepełna, najpierw sprawdź, które kody już istnieją. Unikniesz tworzenia nadmiarowych kodów."
  },
  "csv": {
    "title": "Jak wyeksportować kody rabatowe Shopify do CSV",
    "intro": "Pobierz całą serię do archiwum lub wyeksportuj tylko kody potrzebne do kolejnej kampanii.",
    "steps": [
      "Otwórz serię i wybierz kody wykorzystane lub niewykorzystane. Zawęź wyniki za pomocą wyszukiwarki.",
      "Sprawdź liczbę wyników i wyeksportuj wybrane kody do CSV. W arkuszu wczytaj kolumnę z kodami jako tekst."
    ],
    "sample": "Jeśli wykorzystano 65 z 200 kodów, plik z niewykorzystanymi kodami zawiera 135 wierszy danych i nagłówek.",
    "caution": "Niewykorzystany kod mógł już trafić do klienta. Sprawdź historię wysyłek przed ponownym przydzieleniem kodu."
  },
  "products": {
    "title": "Rabat Shopify na wybrane produkty lub kolekcje",
    "intro": "Do minimalnej wartości zakupów wliczają się tylko produkty objęte promocją.",
    "steps": [
      "W edytorze wybierz produkty, warianty lub kolekcje. Ta funkcja jest dostępna w planie Free.",
      "W planie Free darmowa dostawa obowiązuje, gdy wszystkie artykuły spełniają warunki wyboru. W Pro możesz zamiast tego ustawić osobny próg kwotowy dla wybranych produktów."
    ],
    "sample": "Plecak za 240 zł jest objęty promocją, szalik za 80 zł nie. Mimo że koszyk ma wartość 320 zł, do progu 280 zł za plecaki brakuje 40 zł.",
    "caution": "Przy bardziej restrykcyjnej regule klient może zachować rabat na plecak, a za dostawę zapłacić."
  },
  "newsletter": {
    "title": "Unikalne kody Shopify dla odbiorców newslettera",
    "intro": "Przydziel każdemu subskrybentowi osobny kod i wyślij wiadomości ze swojego narzędzia do newsletterów.",
    "steps": [
      "Usuń z listy powtarzające się adresy. Utwórz po jednym kodzie dla każdego odbiorcy i wyeksportuj serię.",
      "Przypisz każdy kod do jednego kontaktu. Zaimportuj go do pola niestandardowego i wstaw to pole do szablonu."
    ],
    "sample": "Wyślij próbne wiadomości na dwa własne adresy. Oferta powinna być taka sama, a kody różne.",
    "caution": "Zachowaj listę przydzielonych kodów, aby w przypomnieniu każda osoba dostała ten sam kod co wcześniej."
  },
  "customers": {
    "title": "Jak przyznać rabat w Shopify jednej osobie",
    "intro": "Powiąż indywidualną ofertę z konkretnym profilem klienta w Shopify.",
    "steps": [
      "W planie Pro otwórz warunki dotyczące klientów i wybierz właściwy profil. Shopify prosi o dostęp do odczytu już podczas instalacji.",
      "Ustaw limit wykorzystań. Podczas składania zamówienia sprawdź kod na koncie objętym promocją i na drugim koncie testowym."
    ],
    "sample": "W ramach rekompensaty za spóźnioną dostawę zaoferuj klientowi 40 zł rabatu na kolejne zamówienie. Wybierz tę osobę i ustaw jedno użycie.",
    "caution": "Jeśli imię i nazwisko się powtarzają, sprawdź profil w Shopify. Samo imię w kodzie nie ogranicza jego użycia."
  },
  "limits": {
    "title": "Jak ustawić jednorazowy kod rabatowy w Shopify",
    "intro": "Odróżnij łączny limit promocji od limitu na klienta oraz limitu na każdy kod z serii.",
    "steps": [
      "Ustaw łączny limit na jeden, jeśli liczy się tylko pierwsze zamówienie. W publicznej promocji możesz wybrać jedno użycie na klienta.",
      "Utwórz serię, gdy każda karta lub wiadomość ma zawierać inny jednorazowy kod."
    ],
    "sample": "Na 50 kart przygotuj 50 kodów. Jeden wspólny kod z łącznym limitem jednego użycia przestałby działać po pierwszym zakupie.",
    "caution": "Osoba mająca dwa różne kody z serii może złożyć dwa zamówienia."
  },
  "creator": {
    "title": "Kody rabatowe Shopify dla influencerów",
    "intro": "Utwórz osobną promocję dla każdego twórcy, aby porównać liczbę użyć poszczególnych kodów.",
    "steps": [
      "Wybierz krótki, czytelny kod. Ustaw promowane produkty i datę zakończenia.",
      "Jeśli promocje trwają równocześnie, wybierz Pro. W przypadku kodów indywidualnych wyeksportuj osobną serię dla każdego partnera."
    ],
    "sample": "LENA10 i MIKA10 dają po 10% rabatu na plecaki. Liczbę użyć sprawdzisz osobno dla każdego kodu.",
    "caution": "Kod może trafić do serwisu z kuponami. Sama liczba użyć nie określa dodatkowej sprzedaży uzyskanej dzięki współpracy."
  },
  "schedule": {
    "title": "Jak zaplanować początek i koniec promocji w Shopify",
    "intro": "Ustaw terminy wcześniej, aby promocja ruszyła bez ręcznego włączania.",
    "steps": [
      "Wybierz daty i godziny. Porównaj strefę czasową sklepu ze strefą ustawioną dla wysyłki newslettera.",
      "Sprawdź, czy w tym czasie obowiązują inne oferty. W planie Free kolejna promocja z pojedynczym kodem może ruszyć tuż po poprzedniej."
    ],
    "sample": "Piątkowa oferta kończy się w sobotę o 10:00. Weekendowa zaczyna się w sobotę o 10:00. Wystarczy Free.",
    "caution": "Północ to początek wybranego dnia. Aby promocja trwała przez całą niedzielę, ustaw koniec na poniedziałek o 00:00."
  },
  "debug": {
    "title": "Dlaczego mój kod rabatowy Shopify nie działa?",
    "intro": "Zacznij od jednego produktu objętego promocją i usuń inne rabaty, aby znaleźć przyczynę.",
    "steps": [
      "Sprawdź pisownię kodu, termin ważności i pozostałe użycia. Zweryfikuj klienta oraz wartość produktów objętych ofertą.",
      "Jeżeli brakuje tylko darmowej dostawy, wpisz adres. Sprawdź wybraną metodę dostawy i na próbę usuń wykluczone produkty."
    ],
    "sample": "Przy rabacie 10% z darmową dostawą standardową przesyłka ekspresowa pozostaje płatna. Wybierz standardową i porównaj kwoty.",
    "caution": "Zmiany i ostatnie użycia mogą pojawić się z opóźnieniem. Odśwież listę przed utworzeniem nowego kodu."
  },
  "stack": {
    "title": "Jak łączyć rabaty w Shopify bez konfliktów",
    "intro": "Dwie osobne promocje zadziałają razem, jeśli każda dopuszcza rodzaj rabatu przypisany do drugiej.",
    "steps": [
      "Otwórz obie promocje. Sprawdź dozwolone połączenia rabatów na produkty, zamówienie i wysyłkę.",
      "Przetestuj każdy kod osobno, a potem oba razem. Porównaj ceny produktów, sumę częściową i koszty dostawy."
    ],
    "sample": "Rabat na produkty musi dopuszczać rabaty na wysyłkę, a rabat na wysyłkę musi dopuszczać rabaty na produkty.",
    "caution": "Jeden kod łączony DealDuo daje dwie korzyści. Przy dodatkowym kodzie nadal obowiązują zasady łączenia rabatów."
  }
};
