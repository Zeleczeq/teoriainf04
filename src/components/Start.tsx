import { THEORY_QUESTIONS } from "@/data/theory";
import { czyNauczone, stanPytania, type Postep } from "@/lib/postep";
import type { Tryb } from "./Quiz";

type Props = { postep: Postep; onWybierz: (tryb: Tryb) => void };

export default function Start({ postep, onWybierz }: Props) {
  const razem = THEORY_QUESTIONS.length;
  const nauczone = THEORY_QUESTIONS.filter((p) => czyNauczone(postep, p.id)).length;
  const oflagowane = THEORY_QUESTIONS.filter(
    (p) => stanPytania(postep, p.id).flagi.length > 0,
  ).length;

  const kafelki: { tryb: Tryb; tytul: string; opis: string; info: string }[] = [
    {
      tryb: "losowe",
      tytul: "Losowe pytania",
      opis: "Pytanie znika z puli po 2 poprawnych odpowiedziach z rzędu",
      info: `Zostało ${razem - nauczone}`,
    },
    {
      tryb: "wszystkie",
      tytul: "Wszystkie po kolei",
      opis: "Ostatnie zakonczone pytanie - start",
      info: `Pytanie ${postep.pozycja + 1} z ${razem}`,
    },
    {
      tryb: "flagi",
      tytul: "Oflagowane",
      opis: "Pytania do nauki i do sprawdzenia + notatka",
      info: `Oflagowane: ${oflagowane}`,
    },
  ];

  return (
    <main className="py-6">
      <h1 className="text-3xl font-semibold">Teoria INF.04</h1>
      <p className="mt-6 text-sm text-muted">
        Nauczone: {nauczone} z {razem}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full bg-accent" style={{ width: `${(nauczone / razem) * 100}%` }} />
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {kafelki.map((k) => (
          <button
            key={k.tryb}
            onClick={() => onWybierz(k.tryb)}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-line bg-card p-5 text-left hover:border-accent"
          >
            <span>
              <span className="block text-lg font-medium">{k.tytul}</span>
              <span className="text-sm text-muted">{k.opis}</span>
            </span>
            <span className="text-sm font-medium text-accent-text">{k.info}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
