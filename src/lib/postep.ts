// Typy i małe funkcje pomocnicze - używane i na serwerze, i w przeglądarce.

export type Flaga = "nauka" | "sprawdzenie";

export const FLAGI: { id: Flaga; label: string }[] = [
  { id: "nauka", label: "Do nauki" },
  { id: "sprawdzenie", label: "Do sprawdzenia" },
];

export type StanPytania = {
  streak: number; // streak z postep
  wybrana: number | null; // wybrana odpowiedz 
  flagi: Flaga[];
  notatka: string;
};

export type Postep = {
  pozycja: number; // ostatnie pytanie zapisane w pliku dal trybu WSZYSTKIE
  pytania: Record<string, StanPytania>; // klucz = id pytania
};

export const PUSTY_STAN: StanPytania = {
  streak: 0,
  wybrana: null,
  flagi: [],
  notatka: "",
};

const STREAK_NAUCZONE = 2;

export function stanPytania(postep: Postep, id: string): StanPytania {
  return postep.pytania[id] ?? PUSTY_STAN;
}

export function czyNauczone(postep: Postep, id: string) {
  return stanPytania(postep, id).streak >= STREAK_NAUCZONE;
}

export function zmienStan(
  postep: Postep,
  id: string,
  zmiany: Partial<StanPytania>,
): Postep {
  const nowy = { ...stanPytania(postep, id), ...zmiany };
  return { ...postep, pytania: { ...postep.pytania, [id]: nowy } };
}


export function wyczyscPrzejscie(postep: Postep): Postep {
  const pytania = Object.fromEntries(
    Object.entries(postep.pytania).map(([id, stan]) => [
      id,
      { ...stan, wybrana: null },
    ]),
  );
  return { pozycja: 0, pytania };
}

export function tasuj<T>(lista: T[]): T[] {
  const wynik = [...lista];
  for (let i = wynik.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [wynik[i], wynik[j]] = [wynik[j], wynik[i]];
  }
  return wynik;
}
