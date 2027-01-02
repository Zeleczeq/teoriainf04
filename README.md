# Teoria INF.04

Quiz do nauki teorii (Next.js + Neon). Dwie osoby, każda z własnym hasłem i postępem.

## Uruchomienie

1. Załóż projekt w [Neonie](https://neon.tech) i uruchom `baza.sql` w SQL Editor.
2. Utwórz plik `.env.local`:

   ```
   DATABASE_URL="postgresql://..."
   HASLO_OSOBA_1="dlugie-losowe-haslo"
   HASLO_OSOBA_2="inne-dlugie-losowe-haslo"
   ```

   Hasła muszą być różne i długie (min. 16 znaków), bo liczba prób logowania nie jest ograniczona.
   Znak `$` w haśle trzeba poprzedzić `\`.
3. `npm install`, a potem `npm run dev`.

## Vercel

Zaimportuj repozytorium i dodaj te same trzy zmienne w Settings → Environment Variables
(tam `$` wpisuje się bez `\`). Region funkcji ustaw blisko bazy, np. Frankfurt (`fra1`).
Po zmianie zmiennych zrób ponowny deploy.
