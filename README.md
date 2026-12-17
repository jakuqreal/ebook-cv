# Strona sprzedażowa — „CV, które pasuje do oferty”

Statyczny, responsywny landing page w języku polskim. Nie wymaga instalowania paczek ani procesu budowania.

## Podgląd lokalny

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer statyczny w tym folderze.

## Przed publikacją

1. W `index.html` uzupełnij cenę przy etykiecie „Cena w PLN”.
2. W `script.js` wstaw link do koszyka Naffy, Easycart lub innej platformy w `CHECKOUT_URL`. Link musi zaczynać się od `https://`.
3. Uzupełnij nazwę i dane sprzedawcy, adres kontaktowy, regulamin, politykę prywatności oraz informacje o prawach konsumenta.
4. Skonfiguruj płatność i automatyczną dostawę pełnego PDF-u w platformie sprzedażowej. Strona demonstracyjna nie obsługuje płatności i nie wysyła pliku.

Do czasu wstawienia linku do koszyka przycisk „Kup teraz” pokazuje komunikat demonstracyjny. Po dodaniu poprawnego linku wszystkie przyciski zakupu przekierują do koszyka.

## Publikacja na Netlify

Możesz przeciągnąć ten folder do Netlify Drop albo połączyć repozytorium i ustawić katalog publikacji na `.`. Konfiguracja znajduje się w `netlify.toml`.

## Zawartość publiczna

Folder zawiera wyłącznie stronę, autorskie grafiki wektorowe oraz trzy wybrane podglądy stron z poradnika. Pełny płatny PDF nie znajduje się w katalogu strony. Nie umieszczaj go w `assets/` ani w innym publicznym folderze hostingu.

Nie dodano opinii klientów ani niepotwierdzonych wyników. Cena, dane sprzedawcy, warunki sprzedaży i link do płatności pozostają oznaczonymi polami do uzupełnienia.
