export default {
  "code": {
    "title": "Zacznij od treści banera",
    "steps": [
      "Zapisz, co przeczyta kupujący. Hasło „10% rabatu na plecaki i darmowa dostawa standardowa od 80 €” pozostawia wątpliwość. Czy liczy się cały koszyk, czy trzeba kupić plecaki za 80 €? Jeśli liczą się tylko plecaki, podaj to wprost w opisie promocji.",
      "Jeśli rabat ma obowiązywać od 60 €, a darmowa dostawa od 80 €, sprawdź też koszyk za 70 €. Między progami powinna zmaleć tylko cena produktów. Koszt dostawy powinien pozostać bez zmian.",
      "Przygotuj drugi koszyk o tej samej wartości, ale z innymi produktami. Porównaj ceny poszczególnych pozycji i koszt dostawy osobno. Przy sprawdzaniu samej sumy zawyżony rabat na produkty może ukryć brak zniżki na przesyłkę."
    ]
  },
  "help": {
    "title": "Znajdź profil wysyłki, który zmienia dostępne stawki",
    "steps": [
      "Usuń wszystkie kody i wpisz pełny adres dostawy. Jeśli już wtedy brakuje stawki, sprawdź profil wysyłki produktu, strefę oraz warunki dotyczące wagi lub ceny. Rabat może objąć tylko dostępną metodę dostawy.",
      "Zacznij od jednego produktu fizycznego dostępnego w lokalizacji, która obsługuje podany adres. Dodawaj kolejne produkty pojedynczo. Gdy zmieni się lista opcji, sprawdź profil ostatnio dodanego produktu.",
      "Przy stawkach obliczanych przez przewoźnika porównaj dwa kody pocztowe z tej samej strefy dla identycznej paczki. Zapisz dokładną nazwę usługi i jej cenę przed użyciem kodu."
    ]
  },
  "express": {
    "title": "Sprawdź wyjątki przed ogłoszeniem promocji",
    "steps": [
      "Znajdź adres z najdroższą dostawą standardową i adres z najtańszą przesyłką ekspresową. Porównaj ceny dla tej samej paczki. Powtórz próbę z cięższym koszykiem i sprawdź, czy kolejność stawek się zmieniła.",
      "Ustaw limit dokładnie na poziomie ceny standardowej wysyłki. Usuń kod i powtórz próbę z limitem o jeden cent niższym. Tylko pierwsza próba powinna dać darmową dostawę. Wybierz usługę, która zwykle jest płatna.",
      "Sprawdź adres bez dostawy standardowej. Jeśli reguła dotyczy tylko tej metody, dostawa ekspresowa pozostaje płatna. Wymień wykluczone obszary w opisie promocji."
    ]
  },
  "margin": {
    "title": "Dobierz próg do swojego asortymentu",
    "steps": [
      "Wybierz trzy typowe zamówienia. Dla każdego odejmij koszt zakupu produktów od przychodu bez podatku i podziel różnicę przez ten przychód. Aby zachować ostrożność, zacznij od najniższej z trzech marż.",
      "Oddziel stałe koszty paczki od prowizji zależnych od wartości transakcji. Koszt opakowania dodaj do kwoty, którą trzeba pokryć. Przy prowizji procentowej sprawdź, od jakiej podstawy nalicza ją operator płatności.",
      "Porównaj zamówienie dokładnie na progu z nieco większym. Jeśli dodatkowy produkt wymaga drugiej paczki, koszt wysyłki może pochłonąć całą dodatkową marżę. Rozważ ograniczenie promocji do wybranych kolekcji."
    ]
  },
  "welcome": {
    "title": "Sprawdź, kto skorzysta z rabatu powitalnego",
    "steps": [
      "Ustal, co w Twoim sklepie oznacza pierwszy zakup. Dla profili bez zarejestrowanych zamówień wypróbuj w Shopify segment z warunkiem `number_of_orders = 0`. Sprawdź jego skład przed przypisaniem rabatu.",
      "Użyj istniejącego profilu bez zamówień oraz profilu osoby, która już kupowała. Podgląd pokazuje zasadę działania. Wpisz dane testowe podczas realizacji zakupu, żeby sprawdzić, jaki profil rozpozna Shopify.",
      "Osobno sprawdź ścieżkę gościa, który nie ma jeszcze profilu klienta. Może się różnić od ścieżki zarejestrowanej osoby bez zakupów. Jeśli wymagane jest zalogowanie, wyjaśnij to w wiadomości powitalnej."
    ]
  },
  "link": {
    "title": "Link otwiera właściwą stronę, ale brakuje rabatu",
    "steps": [
      "Otwórz oryginalny link w oknie prywatnym. Dopiero po wejściu na stronę dodaj produkt objęty promocją. Sprawdź przy kasie, czy nadal trzeba wpisać kod. Otwarcie właściwej kolekcji potwierdza jedynie działanie przekierowania.",
      "Wyślij do siebie gotową wiadomość z włączonym śledzeniem kliknięć. Otwórz link w aplikacji pocztowej i kontynuuj na tym samym urządzeniu. Przejście do innej przeglądarki może rozpocząć nową sesję.",
      "Porównaj pierwotny adres z linkiem w otrzymanej wiadomości. Jeśli zniknął kod, sprawdź pole w szablonie. Jeśli kod dociera do Shopify, ale zostaje odrzucony, sprawdź daty i zawartość koszyka."
    ]
  },
  "bulk": {
    "title": "Przygotuj wydruk 1000 kuponów",
    "steps": [
      "Podziel kupony według faktycznych warunków promocji. Gdy kwota, daty i kryteria są identyczne, wystarczy jedna seria. Dla różnych grup lub terminów utwórz oddzielne serie. Prefiks ułatwia rozpoznanie serii, ale nie ogranicza grona osób, które mogą użyć kodu.",
      "Nadaj serii nazwę zrozumiałą także za kilka miesięcy. W zleceniu dla drukarni zapisz kanał dystrybucji, nakład i termin ważności. Zaczekaj na potwierdzenie utworzenia kodów i sprawdź, czy liczba unikalnych kodów w pliku odpowiada nakładowi.",
      "Poproś o wydruk próbny pierwszego i ostatniego wiersza danych. Sprawdź łączniki, zera na początku i podobne znaki w wybranym kroju pisma. Usuń z pliku kody wykorzystane w zakończonych zamówieniach testowych i skoryguj nakład."
    ]
  },
  "csv": {
    "title": "Porównaj trzy pliki CSV",
    "steps": [
      "Najpierw wyeksportuj całą serię. Potem pobierz osobno kody wykorzystane i niewykorzystane. Przed każdym eksportem z filtrem wyczyść wyszukiwarkę, żeby uwzględnić wszystkie pozycje o danym statusie.",
      "Porównaj liczbę unikalnych wartości w kolumnie kodów z liczbą wierszy danych bez nagłówka. Odszukaj każdy kod z pełnego pliku w dwóch pozostałych. W danym momencie powinien występować tylko w jednym z nich.",
      "Zamówienie złożone między pobraniami może zmienić wyniki. Odśwież listę i powtórz porównanie w porze mniejszego ruchu. Zapisz datę, godzinę i użyte filtry razem z plikiem przeznaczonym do dystrybucji."
    ]
  },
  "products": {
    "title": "Wybierz pojedyncze produkty lub kolekcję",
    "steps": [
      "Wskaż konkretne produkty, jeśli lista jest stała, jak w przypadku wyprzedaży trzech modeli plecaków. Przy sezonowej promocji ze zmiennym asortymentem wygodniejsza będzie kolekcja. Sprawdź, jakie warianty obejmuje wybór.",
      "Wybierz dwa produkty w podobnej cenie, jeden objęty promocją i jeden wykluczony. Zamień je miejscami, pozostawiając w koszyku wystarczająco dużo innych uprawnionych produktów, aby osiągnąć minimum. Sprawdź, przy której pozycji pojawia się rabat.",
      "Dodaj oba produkty i zobacz, jak rozkłada się rabat kwotowy. Następnie usuń wszystkie produkty objęte akcją. Pozostały produkt powinien zachować zwykłą cenę i stracić korzyść z dostawy powiązaną z wyborem."
    ]
  },
  "newsletter": {
    "title": "Zachowaj przypisanie kodów przy ponownej wysyłce",
    "steps": [
      "Przygotuj kopię roboczą z dwiema kluczowymi kolumnami, stałym identyfikatorem kontaktu i przypisanym kodem. Sortuj zawsze całe wiersze. Sortowanie samych kodów może zmienić przypisania już przekazane odbiorcom.",
      "Sprawdź szablon z wypełnionym i pustym polem. Zdecyduj, czy wstrzymać wysyłkę bez kodu, czy wyświetlić inną treść. Porównaj kod w linku pod przyciskiem z kodem w wiadomości.",
      "Wyślij przypomnienie na ten sam adres testowy. Powinno zawierać pierwotny kod. Jeśli pierwsza wysyłka się nie udała, sprawdź ważność starego kodu przed przypisaniem kolejnego."
    ]
  },
  "customers": {
    "title": "Przyznaj rekompensatę właściwej osobie",
    "steps": [
      "W przypadku jednorazowej rekompensaty wybierz bezpośrednio profil klienta. Przy powtarzającej się akcji dla grupy o zmiennym składzie lepiej sprawdzi się segment. Zweryfikuj jego członków przed aktywacją.",
      "Jeśli kilka osób ma takie samo imię i nazwisko, potwierdź profil w Shopify. Wybierz neutralny kod bez danych osobowych. Ogranicz dostęp do samego rabatu, żeby przekazanie wiadomości dalej nie rozszerzyło grona uprawnionych.",
      "Ustaw datę zakończenia i łączny limit jednego użycia. Sprawdź najpierw profil uprawniony, a potem wykluczony, bez finalizowania zamówień. Porównaj wyniki przed wysłaniem wiadomości."
    ]
  },
  "limits": {
    "title": "Dopasuj limit do rodzaju akcji",
    "steps": [
      "Przy jednej nagrodzie wystarczy łączny limit jednego użycia. Dla pierwszych 100 kupujących połącz limit całkowity z jednym użyciem na klienta. Ustal wcześniej, co stanie się przy powtórnym zakupie.",
      "Aby zarezerwować jedną szansę dla każdego odbiorcy, rozdaj osobne kody jednorazowe. Przechowuj listę przypisań oddzielnie. Status pokazuje, czy kod wykorzystano, ale nie wskazuje pierwotnego adresata.",
      "Dokończ zamówienie testowe i spróbuj ponownie użyć tego samego kodu przy nowym zakupie. Wpisanie go w koszyku potwierdza bieżące warunki. Druga próba po zamówieniu pozwala sprawdzić blokadę ponownego użycia."
    ]
  },
  "creator": {
    "title": "Przygotuj krótką instrukcję dla każdego partnera",
    "steps": [
      "Podaj dokładny kod, kolekcję, daty ze strefą czasową i wyjątki dotyczące dostawy. Dodaj przykład zakupu spełniającego warunki oraz drugiego tuż poniżej progu. Ułatwi to odpowiadanie na pytania.",
      "Do publicznego wpisu wybierz jeden wspólny kod na partnera. Przy ograniczonej dystrybucji wśród wybranych osób użyj osobnej serii. Rozróżnij prefiksy, jeśli później będziesz ręcznie porównywać pliki.",
      "Ustal okres analizy i zanotuj faktyczną datę każdej publikacji. Jeśli jeden partner zacznie dwa dni później, porównuj okresy tej samej długości i zapisz, ile kodów faktycznie rozdano."
    ]
  },
  "schedule": {
    "title": "Ustal ostatnią minutę ważności",
    "steps": [
      "Spójrz na termin oczami kupującego. Jeśli oferta obejmuje niedzielę do 23:59 włącznie, pierwszym momentem poza promocją jest poniedziałek o 00:00. Sprawdź strefę czasową sklepu.",
      "Przejrzyj razem aktywne i zaplanowane promocje. Oferta z codziennego newslettera i akcja weekendowa mogą się pokrywać choćby przez minutę. Przed ogłoszeniem zmiany sprawdź zapisane godziny.",
      "Wypróbuj ten sam koszyk tuż przed zmianą i tuż po niej. Odśwież stronę płatności między próbami. Otwarta karta może nadal pokazywać kwotę obliczoną przed końcem akcji."
    ]
  },
  "debug": {
    "title": "Potwierdź przyczynę, zmieniając jeden warunek",
    "steps": [
      "Jeśli kod zostaje od razu odrzucony, porównaj go znak po znaku z kodem w panelu administracyjnym. Sprawdź strefę czasową, początek, koniec i pozostałe użycia. Zaplanowany rabat może być widoczny na liście jeszcze przed rozpoczęciem akcji.",
      "Jeśli kod działa, ale kwota wygląda błędnie, usuń wykluczone produkty. Sprawdź podstawę obliczenia procentu. Rabat 6 € przy koszyku za 80 € może być poprawny, gdy tylko 60 € podlega zniżce 10%.",
      "Dodawaj ponownie produkty i inne kody pojedynczo. Jeśli problem występuje przy drugim kodzie, sprawdź zasady łączenia obu rabatów. Jeśli wynik zależy od adresu, zacznij od strefy wysyłki i dostępnych stawek."
    ]
  },
  "stack": {
    "title": "Sprawdź klasy rabatów w obu kierunkach",
    "steps": [
      "Zanotuj, czy każdy rabat dotyczy produktów, zamówienia czy wysyłki. Jeden kod może obejmować kilka klas. Sprawdź, czy drugi rabat dopuszcza klasy pierwszego, a potem wykonaj odwrotną kontrolę.",
      "Przetestuj każdy kod osobno na tym samym koszyku. Zapisz ceny produktów i koszt dostawy. Jeśli jeden kod nie działa samodzielnie, sprawdź warunki jego użycia przed zmianą ustawień łączenia.",
      "Zastosuj oba kody razem i poszukaj aktywnych rabatów automatycznych. Sprawdź, czy drugi rabat jest obliczany od wartości produktów, czy od obniżonej sumy częściowej. Przy różnych podstawach łączna oszczędność może odbiegać od sumy oddzielnych prób."
    ]
  }
};
