"use client";

import { useState } from "react";
import { stanPytania } from "@/lib/postep";
import KartaPytania from "./KartaPytania";
import type { TrybProps } from "./Quiz";

type Props = TrybProps & {
  zmienPozycje: (pozycja: number) => void;
  odNowa: () => void;
};

export default function TrybWszystkie(props: Props) {
  const { pytania, postep, zmienPytanie, odpowiedz, zmienPozycje, odNowa } = props;
  const ostatni = pytania.length - 1;

  const [index, setIndex] = useState(Math.min(postep.pozycja, ostatni));
  const [pokazWybory, setPokazWybory] = useState(true);

  const pytanie = pytania[index];
  const stan = stanPytania(postep, pytanie.id);

  // Pozycja rośnie tylko do przodu, więc przeglądanie wstecz jej nie gubi.
  function zapamietajPozycje(i: number) {
    if (i > postep.pozycja) zmienPozycje(i);
  }

  function dalej() {
    setIndex(index + 1);
    zapamietajPozycje(index + 1);
  }

  function skoczDo(numer: number) {
    if (numer >= 1 && numer <= pytania.length) setIndex(numer - 1);
  }

  function zacznijOdPoczatku() {
    const pytanieKontrolne =
      "Zacząć od pierwszego pytania? Zapisane wybory znikną, a flagi, notatki i nauczone pytania zostaną.";
    if (!confirm(pytanieKontrolne)) return;
    odNowa();
    setIndex(0);
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
        <label className="flex items-center gap-2">
          Pytanie
          <input
            key={index}
            type="number"
            min={1}
            max={pytania.length}
            defaultValue={index + 1}
            onKeyDown={(e) => e.key === "Enter" && skoczDo(Number(e.currentTarget.value))}
            title="Wpisz numer i naciśnij Enter"
            className="w-20 rounded-lg border border-line bg-card px-2 py-1 text-ink"
          />
          z {pytania.length}
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={pokazWybory}
            onChange={(e) => setPokazWybory(e.target.checked)}
          />
          Pokazuj moje wybory
        </label>
        {index < postep.pozycja && (
          <button
            onClick={() => setIndex(postep.pozycja)}
            className="text-accent-text hover:underline"
          >
            Wróć do pytania {postep.pozycja + 1}
          </button>
        )}
        <button onClick={zacznijOdPoczatku} className="ml-auto hover:underline">
          Zacznij od nowa
        </button>
      </div>

      <KartaPytania
        key={pytanie.id}
        pytanie={pytanie}
        stan={stan}
        zapisanaOdp={pokazWybory ? stan.wybrana : null}
        onOdpowiedz={(wybrana) => {
          odpowiedz(pytanie, wybrana, true);
          zapamietajPozycje(index);
        }}
        onZmien={(zmiany) => zmienPytanie(pytanie.id, zmiany)}
        onPonow={() => zmienPytanie(pytanie.id, { wybrana: null })}
        onWstecz={index > 0 ? () => setIndex(index - 1) : undefined}
        onDalej={index < ostatni ? dalej : undefined}
      />
    </>
  );
}
