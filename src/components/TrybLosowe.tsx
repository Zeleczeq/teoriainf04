"use client";

import { useState } from "react";
import { czyNauczone, stanPytania, tasuj } from "@/lib/postep";
import KartaPytania from "./KartaPytania";
import type { TrybProps } from "./Quiz";

export default function TrybLosowe({ pytania, postep, zmienPytanie, odpowiedz }: TrybProps) {
  const nienauczone = pytania.filter((p) => !czyNauczone(postep, p.id));

  const [tylkoNienauczone, setTylkoNienauczone] = useState(true);
  const [kolejka, setKolejka] = useState(() => tasuj(nienauczone));
  const [index, setIndex] = useState(0);
  const pytanie = kolejka[index];

  function zmienPule(tylko: boolean) {
    setTylkoNienauczone(tylko);
    setKolejka(tasuj(tylko ? nienauczone : pytania));
    setIndex(0);
  }

  function dalej() {
    
    if (index === kolejka.length - 1) {
      setKolejka([...kolejka, ...tasuj(tylkoNienauczone ? nienauczone : pytania)]);
    }
    setIndex(index + 1);
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <div className="flex gap-2">
          <button
            onClick={() => zmienPule(true)}
            aria-pressed={tylkoNienauczone}
            className="wybor"
          >
            Nienauczone
          </button>
          <button
            onClick={() => zmienPule(false)}
            aria-pressed={!tylkoNienauczone}
            className="wybor"
          >
            Wszystkie
          </button>
        </div>
        <span>Do nauczenia zostało: {nienauczone.length}</span>
      </div>

      {pytanie ? (
        <KartaPytania
          key={`${tylkoNienauczone}-${index}`}
          pytanie={pytanie}
          stan={stanPytania(postep, pytanie.id)}
          onOdpowiedz={(wybrana) => odpowiedz(pytanie, wybrana)}
          onZmien={(zmiany) => zmienPytanie(pytanie.id, zmiany)}
          onDalej={dalej}
        />
      ) : (
        <p className="rounded-xl border border-line bg-card p-8 text-center">
          Wszystkie pytania nauczone! Dla powtórki przełącz na „Wszystkie”.
        </p>
      )}
    </>
  );
}
