# MolecuLab

Strona edukacyjna, która pomaga uczniom liceum i technikum zrozumieć chemię, uczyć się jej i ją powtarzać.

## Cel projektu

MolecuLab zbiera w jednym miejscu uporządkowane materiały z chemii i quizy, które od razu wyjaśniają odpowiedzi. Strona działa w całości w przeglądarce: nie wymaga konta, nie ma backendu i nie używa plików cookie.

## Dla kogo

- uczniowie klas 1–4 liceum ogólnokształcącego,
- uczniowie klas 1–5 technikum.

Podział tematów na klasy jest orientacyjny. Materiały wspierają naukę i powtórki, ale nie obejmują całej podstawy programowej.

## Funkcje

- **31 tematów** z wyjaśnieniami, definicjami, wzorami, przykładami krok po kroku i podsumowaniem.
- **14 quizów** z wyjaśnieniem każdej odpowiedzi, paskiem postępu, wynikiem i listą pytań do powtórki.
- **Wyszukiwarka** tematów i quizów oraz filtry kategorii, klasy i poziomu.
- **Postępy zapisywane lokalnie**: najlepsze wyniki, niedokończone quizy i przerobione tematy.
- **Interaktywny model cząsteczek** na stronie głównej.
- Układ dopasowany do telefonu, tabletu i komputera, obsługa klawiatury i `prefers-reduced-motion`.

## Technologie

| Obszar | Narzędzie |
| --- | --- |
| Interfejs | React 19, TypeScript (tryb `strict`) |
| Budowanie | Vite |
| Style | Tailwind CSS 4 |
| Routing | React Router |
| Ikony | Lucide React |
| Czcionki | Red Hat Display i Red Hat Text (hostowane lokalnie) |
| Jakość | ESLint (także `jsx-a11y`), Vitest |

## Uruchomienie

Wymagany jest Node.js 22.12 lub nowszy.

```bash
npm install
npm run dev
```

Strona będzie dostępna pod adresem `http://localhost:5173`.

| Polecenie | Działanie |
| --- | --- |
| `npm run dev` | serwer deweloperski |
| `npm run build` | sprawdzenie typów i wersja produkcyjna w `dist/` |
| `npm run preview` | podgląd wersji produkcyjnej |
| `npm run typecheck` | sprawdzenie typów |
| `npm run lint` | ESLint |
| `npm test` | testy |

## Przed publikacją

1. **Polityka prywatności.** Zaktualizuj `src/pages/PrivacyPage.tsx`, jeśli dodasz statystyki, formularze, konta albo zmienisz hosting.
2. **Adres strony.** Wpisz go w `VITE_SITE_URL` w pliku `.env`. Bez tego podgląd linku w mediach społecznościowych nie pokaże obrazu.
3. **Przekierowanie w hostingu.** To aplikacja jednostronicowa, więc serwer musi dla nieznanych ścieżek zwracać `index.html`. Bez tego odświeżenie np. `/tematy/sole` da błąd 404. Netlify: plik `public/_redirects` z linią `/* /index.html 200`. Vercel: reguła `rewrites` w `vercel.json`. Na GitHub Pages robi to `404.html`, tworzony przy publikacji.

### GitHub Pages

Każdy push do `main` uruchamia `.github/workflows/pages.yml`: lint, testy, build i publikację. Adres i ścieżkę bazową (`VITE_SITE_URL`, `BASE_PATH`) ustawia ten plik. Domena `moleculab.pl` jest ustawiona w Settings → Pages, a jej rekordy DNS w home.pl: cztery rekordy A na GitHub Pages i CNAME `www` na `theonionenjoyer.github.io`.

Tytuły i opisy podstron ustawia JavaScript. Roboty, które go nie wykonują (np. podglądy linków w komunikatorach), zobaczą metadane strony głównej z `index.html`.

## Struktura projektu

```
src/
├── assets/        logo
├── components/
│   ├── home/      sekcje strony głównej
│   ├── layout/    nawigacja, stopka, układ strony
│   ├── molecule/  atomy, wiązania i ilustracje w stylu logo
│   ├── privacy/   elementy polityki prywatności
│   ├── quiz/      pytanie, postęp, wynik
│   ├── topics/    karty, sekcje klas, treść tematu
│   ├── ui/        przyciski, wyszukiwarka, filtry, stany puste
│   └── Chem.tsx   wyświetlanie wzorów
├── data/
│   ├── topics.ts, quizzes.ts, categories.ts   metadane
│   ├── content/   treść tematów (osobny plik dla każdej klasy)
│   └── questions/ pytania quizowe
├── hooks/         postępy, podejście do quizu, adres URL, metadane strony
├── lib/           wyszukiwarka, silnik quizu, parser wzorów, ścieżki
├── pages/         podstrony
├── styles/        tokeny wizualne i style globalne
└── routes.tsx     konfiguracja adresów
```

## Zapis wzorów

Treści to zwykły tekst z lekkim znacznikiem. Wzory umieszcza się między znakami `$`.

| Zapis | Znaczenie |
| --- | --- |
| `$H2SO4$` | cyfry po literze lub nawiasie stają się indeksem dolnym |
| `$SO4^{2-}$` | ładunek lub potęga |
| `$^{14}_{6}C$` | liczba masowa i atomowa |
| `$A -> B$`, `$A <=> B$`, `$A ->[T] B$` | strzałki reakcji, także z warunkami |
| `\\frac{m}{M}` | ułamek (w kodzie TypeScript z podwójnym ukośnikiem) |
| `**tekst**` | pogrubienie |

Parser ma około 100 linii (`src/lib/chem.ts`), dlatego projekt nie potrzebuje dużej biblioteki matematycznej.

## Jak działają quizy

1. Metadane quizu są w `data/quizzes.ts`, a pytania w `data/questions/`. Każde pytanie ma jedną poprawną odpowiedź, trzy błędne i wyjaśnienie.
2. Na początku podejścia odpowiedzi są losowo mieszane.
3. Stan prowadzi reduktor w `lib/quiz.ts` z trzema fazami: `answering`, `checked`, `finished`. Odpowiedź można sprawdzić tylko raz, a pytania nie da się pominąć.
4. Podejście zapisuje się po każdej odpowiedzi, więc można wrócić do niego po zamknięciu strony. „Powtórz quiz” tworzy nowe, czyste podejście.
5. Pola `nextTopic` i `nextQuiz` określają, dokąd prowadzi ekran wyniku.

**Nowy quiz:** dodaj wpis w `quizzes.ts`, pytania w `questions/` i odwołanie w `questions/index.ts`. Testy sprawdzą, czy wszystko do siebie pasuje.

## Jak działa wyszukiwarka

Wyszukiwanie odbywa się lokalnie, bez zewnętrznej usługi (`lib/search.ts`).

- Zapytanie i dane są sprowadzane do małych liter bez polskich znaków, więc „wiazania” znajdzie „wiązania”.
- Przeszukiwane są tytuły, słowa kluczowe, kategorie i opisy. Trafienie w tytule liczy się najbardziej.
- Dłuższe słowa są porównywane także po rdzeniu, dzięki czemu „kwasów” znajdzie „Kwasy”.
- Hasło i filtry są zapisane w adresie, więc działają przycisk „Wstecz” i udostępnianie linków.

## Dane zapisywane lokalnie

Strona korzysta z jednego klucza `localStorage`: `moleculab:postepy`. Zawiera on najlepsze wyniki, niedokończone podejścia i listę przerobionych tematów. React Router przechowuje dodatkowo pozycję przewinięcia w `sessionStorage`. Aplikacja nie wysyła tych danych i nie używa plików cookie. Postępy można usunąć przyciskiem na stronie polityki prywatności.

## Statystyki

`lib/analytics.ts` wysyła do GoatCounter (`moleculab.goatcounter.com`) ścieżkę podstrony, jej tytuł, źródło wejścia i szerokość ekranu. Działa tylko pod `https://moleculab.pl`. Parametry adresu, w tym hasła z wyszukiwarki, nie są wysyłane.

## Testy

`npm test` sprawdza między innymi:

- **bilans atomów i ładunków** w równaniach reakcji z materiałów i quizów (z wyjątkiem równań ogólnych, z luką do uzupełnienia i polimeryzacji),
- poprawność zapisu wzorów i spójność odwołań między tematami i quizami,
- wyszukiwarkę, naliczanie punktów i blokadę wielokrotnego sprawdzania odpowiedzi.

Testy nie oceniają poprawności merytorycznej opisów. Przed użyciem na lekcjach warto, by materiały przejrzał nauczyciel chemii.

## Możliwe kierunki rozwoju

- więcej pytań i losowanie ich z większej puli,
- zadania obliczeniowe z wpisywaniem wyniku,
- interaktywny układ okresowy,
- tryb powtórki złożony z wcześniejszych błędów,
- działanie offline (PWA),
- generowanie statycznych podstron dla lepszego SEO.

## Prawa

© 2026 MolecuLab. Wszelkie prawa zastrzeżone.
