"use client";

import { useState } from "react";
import { wyloguj, zacznijOdNowa, zapiszPozycje, zapiszPytanie } from "@/app/actions";
import { THEORY_QUESTIONS, type TheoryQuestion } from "@/data/theory";
import {
  stanPytania,
  wyczyscPrzejscie,
  zmienStan,
  type Postep,
  type StanPytania,
} from "@/lib/postep";
import Start from "./Start";
import TrybFlagi from "./TrybFlagi";
import TrybLosowe from "./TrybLosowe";
import TrybWszystkie from "./TrybWszystkie";

export type Tryb = "start" | "wszystkie" | "losowe" | "flagi";

const ZAKLADKI: { id: Tryb; label: string }[] = [
  { id: "start", label: "Start" },
  { id: "losowe", label: "Losowe" },
  { id: "wszystkie", label: "Wszystkie" },
  { id: "flagi", label: "Flagi" },
];

export default function Quiz({ poczatkowyPostep }: { poczatkowyPostep: Postep }) {
  const [tryb, setTryb] = useState<Tryb>("start");
  const [postep, setPostep] = useState(poczatkowyPostep);
  const [bladZapisu, setBladZapisu] = useState(false);


  function pilnujZapisu(zapis: Promise<void>) {
    zapis.then(
      () => setBladZapisu(false),
      () => setBladZapisu(true),
    );
  }

  function zmienPytanie(id: string, zmiany: Partial<StanPytania>) {
    setPostep((p) => zmienStan(p, id, zmiany));
    pilnujZapisu(zapiszPytanie(id, zmiany));
  }

  function odpowiedz(pytanie: TheoryQuestion, wybrana: number, zapamietaj = false) {
    const poprawnie = wybrana === pytanie.poprawna;
    const streak = poprawnie ? stanPytania(postep, pytanie.id).streak + 1 : 0;
    zmienPytanie(pytanie.id, zapamietaj ? { streak, wybrana } : { streak });
  }

  function zmienPozycje(pozycja: number) {
    setPostep((p) => ({ ...p, pozycja }));
    pilnujZapisu(zapiszPozycje(pozycja));
  }

  function odNowa() {
    setPostep(wyczyscPrzejscie);
    pilnujZapisu(zacznijOdNowa());
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4">
      <nav className="flex gap-1 py-4">
        {ZAKLADKI.map((z) => (
          <button
            key={z.id}
            onClick={() => setTryb(z.id)}
            aria-current={tryb === z.id ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              tryb === z.id ? "bg-accent text-white" : "text-muted hover:bg-line"
            }`}
          >
            {z.label}
          </button>
        ))}
        <form action={wyloguj} className="ml-auto">
          <button className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-line">Wyloguj</button>
        </form>
      </nav>

      {bladZapisu && (
        <p role="alert" className="mb-4 rounded-lg bg-bad-soft px-4 py-3 text-sm text-bad">
          Nie udało się zapisać ostatniej zmiany. Sprawdź internet i odśwież stronę.
        </p>
      )}

      {tryb === "start" && <Start postep={postep} onWybierz={setTryb} />}
      {tryb === "wszystkie" && (
        <TrybWszystkie
          pytania={THEORY_QUESTIONS}
          postep={postep}
          zmienPytanie={zmienPytanie}
          odpowiedz={odpowiedz}
          zmienPozycje={zmienPozycje}
          odNowa={odNowa}
        />
      )}
      {tryb === "losowe" && (
        <TrybLosowe
          pytania={THEORY_QUESTIONS}
          postep={postep}
          zmienPytanie={zmienPytanie}
          odpowiedz={odpowiedz}
        />
      )}
      {tryb === "flagi" && (
        <TrybFlagi
          pytania={THEORY_QUESTIONS}
          postep={postep}
          zmienPytanie={zmienPytanie}
          odpowiedz={odpowiedz}
        />
      )}
    </div>
  );
}

// Wspólne propsy trzech trybów
export type TrybProps = {
  pytania: TheoryQuestion[];
  postep: Postep;
  zmienPytanie: (id: string, zmiany: Partial<StanPytania>) => void;
  odpowiedz: (pytanie: TheoryQuestion, wybrana: number, zapamietaj?: boolean) => void;
};
