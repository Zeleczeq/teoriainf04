"use client";

import { useState } from "react";
import type { TheoryQuestion } from "@/data/theory";
import { FLAGI, stanPytania, type Flaga } from "@/lib/postep";
import KartaPytania from "./KartaPytania";
import type { TrybProps } from "./Quiz";

export default function TrybFlagi({ pytania, postep, zmienPytanie, odpowiedz }: TrybProps) {
  const [filtr, setFiltr] = useState<Flaga | null>(null);
  const [otwarte, setOtwarte] = useState<{ lista: TheoryQuestion[]; index: number } | null>(null);

  function zFlaga(flaga: Flaga | null) {
    return pytania.filter((p) => {
      const { flagi } = stanPytania(postep, p.id);
      return flaga ? flagi.includes(flaga) : flagi.length > 0;
    });
  }

  if (otwarte) {
    const { lista, index } = otwarte;
    const pytanie = lista[index];
    const stan = stanPytania(postep, pytanie.id);

    return (
      <>
        <div className="mb-3 flex justify-between text-sm text-muted">
          <button onClick={() => setOtwarte(null)} className="text-accent-text hover:underline">
            ← Lista pytań
          </button>
          <span>
            {index + 1} z {lista.length}
          </span>
        </div>
        <KartaPytania
          key={pytanie.id}
          pytanie={pytanie}
          stan={stan}
          onOdpowiedz={(wybrana) => odpowiedz(pytanie, wybrana)}
          onZmien={(zmiany) => zmienPytanie(pytanie.id, zmiany)}
          onWstecz={index > 0 ? () => setOtwarte({ lista, index: index - 1 }) : undefined}
          onDalej={
            index < lista.length - 1 ? () => setOtwarte({ lista, index: index + 1 }) : undefined
          }
        >
          <label className="border-t border-line pt-5 font-medium">
            Notatka
            <textarea
              defaultValue={stan.notatka}
              onBlur={(e) => {
                const notatka = e.target.value;
                if (notatka !== stan.notatka) zmienPytanie(pytanie.id, { notatka });
              }}
              rows={4}
              placeholder="Zapisze się po kliknięciu poza pole"
              className="mt-2 block w-full rounded-lg border border-line bg-page p-3 font-normal"
            />
          </label>
        </KartaPytania>
      </>
    );
  }

  const lista = zFlaga(filtr);

  return (
    <main className="pb-8">
      <div className="mb-3 flex flex-wrap gap-2 text-sm text-muted">
        <button onClick={() => setFiltr(null)} aria-pressed={filtr === null} className="wybor">
          Wszystkie ({zFlaga(null).length})
        </button>
        {FLAGI.map((f) => (
          <button
            key={f.id}
            onClick={() => setFiltr(f.id)}
            aria-pressed={filtr === f.id}
            className="wybor"
          >
            {f.label} ({zFlaga(f.id).length})
          </button>
        ))}
      </div>

      {lista.length === 0 && (
        <p className="rounded-xl border border-line bg-card p-8 text-center text-muted">
          Nic tu nie ma. Oflaguj pytanie w innym trybie, a pojawi się na tej liście.
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {lista.map((p, index) => {
          const { flagi, notatka } = stanPytania(postep, p.id);
          return (
            <li key={p.id}>
              <button
                onClick={() => setOtwarte({ lista, index })}
                className="w-full rounded-xl border border-line bg-card p-4 text-left hover:border-accent"
              >
                <span className="line-clamp-2 wrap-anywhere">{p.tresc}</span>
                <span className="mt-1 block text-sm text-flag">
                  {FLAGI.filter((f) => flagi.includes(f.id))
                    .map((f) => f.label)
                    .join(", ")}
                </span>
                {notatka && (
                  <span className="mt-1 line-clamp-1 text-sm text-muted">Notatka: {notatka}</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
