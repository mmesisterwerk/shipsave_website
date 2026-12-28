export default {
  "code": {
    "title": "Co się stanie, jeśli klient zapomni wpisać kod?",
    "text": "Jeżeli zapewniasz darmową dostawę wszystkim od 60 €, możesz połączyć automatyczny rabat na wysyłkę z kodem z newslettera. Jeżeli przywilej ma przysługiwać tylko subskrybentom, ta sama reguła objęłaby również innych kupujących. Zapisz obie stawki przed wpisaniem kodu. W sklepie testowym produkt za 60 € otrzymał 10% rabatu i tylko jedna metoda dostawy była bezpłatna. Przy dostawie ekspresowej rabat w wysokości 6 € pozostał.",
    "q": "Dlaczego klient płaci pełną stawkę za dostawę ekspresową?",
    "answer": "Po zmianie metody dostawy traci bezpłatną wysyłkę standardową. Za ekspres płaci zwykłą stawkę, o ile nie ma dodatkowej promocji. Wskaż objętą ofertą metodę już w zapowiedzi.",
    "focus": {
      "title": "Kiedy 10 € daje więcej niż 10%?",
      "body": [
        "Porównaj dwie oferty z tą samą darmową dostawą. Jedna obniża cenę zamówienia o 10 €, druga o 10% wartości produktów. Przy zakupach za 60 € klient płaci 50 € z rabatem kwotowym i 54 € z procentowym. Stała kwota daje mu o 4 € więcej oszczędności.",
        "Przy 100 € obie oferty są równoważne. Przy 150 € rabat 10% wynosi już 15 €. Aby znaleźć punkt zrównania, podziel stałą kwotę przez stawkę zapisaną jako ułamek dziesiętny. Tutaj 10 podzielone przez 0,10 daje 100. Taka sama darmowa dostawa nie zmienia wyniku.",
        "Przy drogich artykułach stały rabat na zamówienie ułatwia przewidzenie kosztów. Dodaj dwie sztuki i sprawdź, czy 10 € odejmuje się tylko raz. Uwzględnij też wysyłkę przy [obliczaniu minimalnej wartości zamówienia](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Jak ustalić dokładną nazwę usługi przewoźnika",
    "text": "Za pierwszym razem nie pojawiła się żadna stawka DHL. Powtórzyliśmy próbę z towarem w lokalizacji wysyłkowej z pełnym adresem. Dla produktu za 100 € przewoźnik wyliczył 6,49 €. Po rabacie 10 € na produkt razem z dostawą było do zapłaty 96,49 €. Między próbami usuwaliśmy kod i sprawdzaliśmy, czy suma wraca do 106,49 €.",
    "q": "Czy przed nazwą usługi trzeba wpisać przewoźnika?",
    "answer": "Zacznij od nazwy usługi w ustawieniach wysyłki. W naszym teście zadziałała nazwa „DHL Paket”. Po skopiowaniu całego nagłówka „DHL Germany DHL Paket” koszt dostawy pozostał."
  },
  "express": {
    "title": "Porównanie czterech reguł dla jednego koszyka",
    "text": "Po rabacie 10% na zakupy za 80 € produkty kosztują 72 €. W pierwszej strefie dostawa standardowa kosztuje 4,90 €, a ekspresowa 12,90 €. W drugiej standardowa kosztuje 6 €, a lokalny kurier ekspresowy pobiera 5 €. Sprawdź, która metoda będzie darmowa. Limit ceny pozwala kontrolować budżet. Konkretna stawka ułatwia dotrzymanie obietnicy dotyczącej czasu dostawy.",
    "q": "Co z dwiema metodami w tej samej najniższej cenie?",
    "answer": "Obie spełniają warunek cenowy. Jeżeli darmowa ma być tylko jedna, wybierz ją po nazwie. Sprawdź wybór po zmianie ceny lub nazwy usługi."
  },
  "margin": {
    "title": "Jak większa paczka wpływa na próg",
    "text": "Powtórz obliczenia dla następnego przedziału wagowego. Przy marży 40%, rabacie 10% i założeniu, że po kosztach ma zostać 13 €, z każdego dodatkowego euro pozostaje 30 centów na wysyłkę. Wzrost kosztu paczki o 3 € podnosi wymagany próg o 10 €. Dopiero wynik końcowy zaokrąglij w górę.",
    "q": "Czy mogę użyć ceny dostawy widocznej w koszyku?",
    "answer": "Tylko jeśli odpowiada rzeczywistym kosztom. Klient oszczędza wyświetlaną kwotę. Sklep opłaca przewoźnika, opakowanie i pozostałe koszty każdego zamówienia."
  },
  "welcome": {
    "title": "Test nowego i powracającego klienta",
    "text": "Przygotuj profil bez zamówień i drugi z historią zakupów. Sprawdź, który profil rozpoznaje sklep przy składaniu zamówienia. Następnie zmień profil bez zmiany zawartości koszyka. Zobacz, czy rabat zniknie. W ten sposób łatwiej wykryć błąd w warunku dotyczącym klientów. Tabela pokazuje oczekiwany wynik dla produktów za 80 €, rabatu 10% i standardowej dostawy za 4,90 €.",
    "q": "Czy nowy subskrybent zawsze jest nowym klientem?",
    "answer": "Stały klient może zapisać się do newslettera po raz pierwszy. Zdecyduj, czy nagradzasz zapis, czy pierwszy zakup. Sprawdź skład segmentu w Shopify."
  },
  "link": {
    "title": "Trzy etapy sprawdzania linku",
    "text": "Sprawdź, czy link otwiera właściwą stronę. Upewnij się, że wybrany wariant jest objęty promocją. Na koniec porównaj sumę z wynikiem ręcznego wpisania kodu w nowej sesji. Jeśli działa tylko ręczne wpisanie, sprawdź adres po przekierowaniach z narzędzia do wysyłki. Zwróć uwagę na część po znaku zapytania.",
    "q": "Dlaczego lepiej nie pokazywać prawdziwego kodu jednorazowego w przykładzie?",
    "answer": "Każdy może skopiować lub przesłać link dalej. Przy indywidualnej wysyłce link musi zawierać kod przypisany do odbiorcy. W materiałach publicznych użyj fikcyjnego przykładu."
  },
  "bulk": {
    "title": "Co zrobić, jeśli tworzenie zatrzyma się na 251 kodach?",
    "text": "Sprawdziliśmy cztery serie, dwie po 1000 kodów i dwie mniejsze po 251 i 252. Podczas tworzenia ostatniej wyszliśmy z aplikacji. Po powrocie Shopify potwierdzał 251 z 252 kodów. Kopiowanie i eksport były nadal zablokowane. Po upływie czasu oczekiwania wznowiliśmy tę samą serię. Plik końcowy zawierał dokładnie 252 unikalne kody. Tabela uwzględnia po jednym symulowanym zamówieniu z obu dużych serii.",
    "q": "Dlaczego 1000 kodów zajmuje tylko jeden wiersz?",
    "answer": "Seria ma wspólne daty, odbiorców i rabat. Otwórz wiersz, aby zobaczyć kody. Jeżeli dwie grupy mają otrzymać inne kwoty lub terminy ważności, utwórz dwie promocje.",
    "focus": {
      "title": "Ile kodów możesz jeszcze rozdać?",
      "body": [
        "Z 1000 unikalnych kodów 600 trafiło do paczek, a kolejnych 150 wysłano e-mailem. W zestawieniu widać 120 użyć i 880 niewykorzystanych kodów. Ile kart można wydrukować na najbliższe targi?",
        "**Najwyżej 250.** Rozdano już 750 kodów. Wśród 880 niewykorzystanych aż 630 jest w rękach osób, które jeszcze z nich nie skorzystały. Po wydrukowaniu wszystkich niewykorzystanych kodów dwie osoby mogłyby mieć ten sam kod. Tylko pierwsza dostałaby rabat.",
        "Porównaj [pełny eksport CSV](guide:csv) z obiema listami dystrybucji na podstawie całych kodów. Odłóż niepewne wysyłki i zarezerwuj kody targowe już w chwili przekazania pliku do drukarni. Jeśli ktoś później użyje kodu z wiadomości, liczba realizacji wzrośnie, ale pula kart na targi się nie zmieni."
      ]
    }
  },
  "csv": {
    "title": "Jak sprawdzić kompletność eksportu",
    "text": "Dla każdej dużej serii pobraliśmy plik przed użyciem, a następnie pełny eksport i dwa pliki z filtrami stanu. Dla małych serii pobraliśmy po jednym pełnym eksporcie. Wszystkie dziesięć plików z aplikacji miało kodowanie UTF-8 i średnik jako separator. Kolumny zawierają kod, status i liczbę użyć. Demo na stronie korzysta z przykładowych danych. Do wysyłki użyj pliku z aplikacji.",
    "q": "Dlaczego wszystkie dane trafiły do jednej kolumny?",
    "answer": "Wybierz import tekstu z separatorami. Ustaw UTF-8 i znak z pierwszego wiersza pliku. Wczytaj kolumnę z kodami jako tekst i sprawdź jeden wiersz przed zapisaniem."
  },
  "products": {
    "title": "Jaka kwota uruchamia darmową dostawę?",
    "text": "W teście wybrany artykuł kosztował 60 €, a wykluczony dodatek 24,90 €. Choć koszyk był wart 84,90 €, do progu dostawy 80 € brakowało jeszcze 20 €. Dopiero druga sztuka objętego promocją produktu uruchomiła darmową dostawę. Kod dawał 10% rabatu od 60 €. Tabela pokazuje rzeczywiste kwoty dla przesyłki ekspresowej kosztującej zwykle 9,99 €.",
    "q": "Co zmienia bardziej restrykcyjna reguła?",
    "answer": "Jeden wykluczony produkt blokuje darmową dostawę, nawet gdy pozostałe osiągają próg. W teście rabat na produkty objęte ofertą pozostał."
  },
  "newsletter": {
    "title": "Którzy odbiorcy potrzebują nowego kodu?",
    "text": "Spośród 500 zapisów 20 się powtarza. Zostaje 480 kontaktów, z których 30 ma już ważny kod tej kampanii. Trzeba przypisać tylko 450 nowych kodów. Zapisz identyfikator kontaktu, kod i datę wysyłki w narzędziu do newsletterów. Eksport z aplikacji nie zawiera danych odbiorców. Zrób próbę na dwóch kontaktach przed wysłaniem wiadomości do całej listy.",
    "q": "Co zrobić z pustym polem kodu?",
    "answer": "Wstrzymaj tę wiadomość i zweryfikuj przypisanie. Jeden wspólny kod awaryjny w szablonie mógłby zostać udostępniony i podważyć sens indywidualnego przydziału."
  },
  "customers": {
    "title": "Sprawdzenie wyboru klienta na dwóch profilach",
    "text": "W sklepie testowym użyliśmy dwóch fikcyjnych profili, produktów za 60 € i dostawy za 4,99 €. Wybrany klient otrzymywał 7 € rabatu. Najpierw wybraliśmy profil B, potem segment zawierający tylko A, a na końcu ponownie B. Ceny zmieniały się wraz z wyborem. Nie trzeba było kończyć zamówienia.",
    "q": "Co się stanie po odebraniu dostępu do danych klientów?",
    "answer": "W teście zapisane ograniczenie nadal działało przy składaniu zamówienia. Przy próbie otwarcia tej promocji edytor prosił o uprawnienie do odczytu. Promocję dla wszystkich można było nadal otworzyć."
  },
  "limits": {
    "title": "Raz na kod czy raz na osobę?",
    "text": "Dwie osoby mają ten sam publiczny kod. Przy łącznym limicie jednego użycia pierwsze zamówienie wyczerpuje ofertę. Przy limicie na klienta obie mogą zamówić. W serii każda osoba dostaje własny kod. Osoba z dwoma ważnymi kodami może użyć ich w kolejnych zamówieniach. Przed drukiem ustal, czy ograniczasz liczbę kart, zamówień czy kupujących.",
    "q": "Dlaczego kod jest odrzucany, choć licznik pokazuje zero?",
    "answer": "W naszym teście symulowane zamówienie zablokowało ponowne użycie przed aktualizacją licznika. Inny kod z tej samej serii nadal działał. Późniejsze odświeżenie pozwoliło porównać zestawienie z plikiem."
  },
  "creator": {
    "title": "Porównanie użyć z liczbą rozdanych kodów",
    "text": "Jedna twórczyni rozdaje 200 indywidualnych kodów, a drugi partner 80. Pierwsza uzyskuje 30 użyć, drugi 20. Liczbowo wygrywa pierwsza, ale u drugiego wykorzystano 25% rozdanych kodów wobec 15% u pierwszej. Do obliczeń potrzebna jest liczba rzeczywiście przekazanych kodów. Przy publicznym kodzie często jej nie znamy.",
    "q": "Czy mogę obliczyć prowizję bezpośrednio z liczby użyć?",
    "answer": "Sprawdź umowę. Użycie kodu nie określa, czy zamówienie zostało później anulowane lub zwrócone. Porównaj zamówienia przed rozliczeniem prowizji."
  },
  "schedule": {
    "title": "Dwie promocje jedna po drugiej",
    "text": "Użyj czasu lokalnego sklepu. Ustal koniec pierwszej promocji przed zaplanowaniem drugiej. Koniec to pierwsza chwila, w której stary kod powinien przestać działać. Tabela pokazuje zmianę dwóch promocji z pojedynczym kodem w sobotę o 10:00. Promocja bez daty zakończenia może nadal trwać w momencie rozpoczęcia kolejnej za kilka tygodni.",
    "q": "Na co zwrócić uwagę przy zmianie czasu?",
    "answer": "Jesienią ta sama godzina może wystąpić dwa razy. Sprawdź przesunięcie względem UTC. Wiosną pewna godzina może zostać pominięta. Wybierz jednoznaczną porę."
  },
  "debug": {
    "title": "Co można wyczytać z kwoty do zapłaty",
    "text": "Przygotuj koszyk kontrolny z produktami objętymi promocją za 80 € i dostawą standardową za 4,90 €. Usuń inne oferty. Kod ma dać 10% rabatu i darmową dostawę standardową. Końcowa suma podpowiada, której korzyści brakuje. Tabela dotyczy tego konkretnego przykładu. Jeśli zmienią się podatki, rabaty lub sposób dostawy, ponownie przelicz oczekiwane kwoty.",
    "q": "Kiedy warto wydać nowy kod?",
    "answer": "Najpierw sprawdź, czy oryginał został zapisany, wykorzystany lub zaplanowany na później. Inna nazwa nie rozwiąże problemu z wyborem klientów ani z nieosiągalnym progiem.",
    "focus": {
      "title": "Co mówi kwota przy kasie?",
      "body": [
        "Przy produktach za 80 € i dostawie za 4,90 € suma 84,90 € oznacza brak obu korzyści. Przy **76,90 €** rabat 8 € został już odjęty. Sprawdź metodę dostawy, adres i próg darmowej wysyłki.",
        "Przy **80 €** w tym przykładzie zniknęła tylko opłata za dostawę. Usuń kod. Jeśli koszt nadal wynosi zero, sklep być może już oferuje darmową wysyłkę. Sprawdź płatną stawkę. Nawet przy 72 € potwierdź, że po usunięciu kodu obie korzyści znikają.",
        "Zgłaszając problem, podaj godzinę ze strefą czasową, wartości produktów objętych i wykluczonych, kraj dostawy, dokładną nazwę usługi oraz sumy przed i po wpisaniu kodu. Ukryj dane osobowe i ważne kody na zrzutach ekranu. Przy kilku promocjach dodaj wyniki [testów osobnych i łącznych](guide:stack)."
      ]
    }
  },
  "stack": {
    "title": "Konflikt rabatów czy ograniczenie grupy klientów?",
    "text": "W sklepie testowym ustawiliśmy dwa rabaty na zamówienie, które można było łączyć. Jeden zarezerwowaliśmy dla segmentu. Profil objęty ofertą widział 49,99 € do zapłaty. Po zmianie na wykluczony profil Shopify usunął dokładnie 5 € rabatu. Promocja publiczna pozostała aktywna. Przed zmianą reguł łączenia zostaw ten sam koszyk i zmień tylko profil.",
    "q": "Czy mogę dodać drugi rabat na wysyłkę?",
    "answer": "Na jedno zamówienie może przypadać jeden rabat na wysyłkę. Chcąc dodać rabat na produkty, sprawdź, czy dopuszcza wszystkie kategorie kodu łączonego i czy ten kod także dopuszcza dodatkowy rabat."
  }
};
export const hints = {
  "ifRejected": "Gdy Shopify odrzuci część kodów",
  "switchPlan": "Po przejściu na Free",
  "ending": "Zakończenie promocji",
  "clock": "Przy zmianie czasu dana godzina może zostać pominięta lub wystąpić dwa razy. Sprawdź przesunięcie względem UTC."
};
