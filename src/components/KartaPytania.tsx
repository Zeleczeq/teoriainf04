"use client";

import { useEffect, useState, type ReactNode } from "react";
import { THEORY_CATEGORIES, type TheoryQuestion } from "@/data/theory";
import { FLAGI, tasuj, type Flaga, type StanPytania } from "@/lib/postep";

type Props = {
  pytanie: TheoryQuestion;
  stan: StanPytania;
  zapisanaOdp?: number | null; // wcześniejszy wybór do pokazania
  onOdpowiedz: (wybrana: number) => void;
  onZmien: (zmiany: Partial<StanPytania>) => void;
  onPonow?: () => void;
  onWstecz?: () => void;
  onDalej?: () => void;
  children?: ReactNode;
};

// Rodzic daje karcie `key`, więc przy zmianie pytania stan zaczyna się od zera.
export default function KartaPytania(props: Props) {
  const { pytanie, stan, zapisanaOdp = null, onOdpowiedz, onZmien, onPonow } = props;
  const { onWstecz, onDalej, children } = props;

  // Mieszamy numery odpowiedzi, a nie teksty - dzięki temu `poprawna` dalej pasuje.
  const [kolejnosc, setKolejnosc] = useState(() => tasuj(pytanie.odpowiedzi.map((_, i) => i)));
  const [kliknieta, setKliknieta] = useState<number | null>(null);

  const wybrana = kliknieta ?? zapisanaOdp;
  const pokazWynik = wybrana !== null;
  const kategoria = THEORY_CATEGORIES.find((k) => k.id === pytanie.kat);

  function zaznaczOdp(i: number) {
    if (pokazWynik) return;
    setKliknieta(i);
    onOdpowiedz(i);
  }

  function ponow() {
    setKliknieta(null);
    setKolejnosc(tasuj(kolejnosc));
    onPonow?.();
  }

  function przelaczFlage(flaga: Flaga) {
    const flagi = stan.flagi.includes(flaga)
      ? stan.flagi.filter((f) => f !== flaga)
      : [...stan.flagi, flaga];
    onZmien({ flagi });
  }

  useEffect(() => {
    window.scrollTo(0, 0); // klamry są ważne: efekt nie może nic zwrócić
  }, []);

  // Skróty: 1-4 = odpowiedź, strzałki = wstecz / dalej
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const cel = e.target as HTMLElement;
      if (cel.closest("input, textarea, video")) return;
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key === "ArrowLeft") onWstecz?.();
      if (e.key === "ArrowRight") onDalej?.();
      const odp = kolejnosc[Number(e.key) - 1];
      if (odp !== undefined) zaznaczOdp(odp);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function kolorOdp(i: number) {
    if (!pokazWynik) return "border-line hover:border-accent";
    if (i === pytanie.poprawna) return "border-good bg-good-soft";
    if (i === wybrana) return "border-bad bg-bad-soft";
    return "border-line opacity-60";
  }

  return (
    <main className="flex flex-1 flex-col">
      <article className="flex flex-col gap-5 rounded-xl border border-line bg-card p-4 sm:p-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm text-muted">
            <span className="size-2.5 rounded-full" style={{ background: kategoria?.color }} />
            {kategoria?.label} · {pytanie.id}
          </span>
          <span className="flex gap-2">
            {FLAGI.map((f) => (
              <button
                key={f.id}
                onClick={() => przelaczFlage(f.id)}
                aria-pressed={stan.flagi.includes(f.id)}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  stan.flagi.includes(f.id)
                    ? "border-flag bg-flag-soft text-flag"
                    : "border-line text-muted hover:border-flag"
                }`}
              >
                ⚑ {f.label}
              </button>
            ))}
          </span>
        </header>

        {/* HTML pochodzi z naszego pliku theory.ts, a znaczniki filtruje skrypt importu */}
        {pytanie.trescHtml ? (
          <div
            className="tresc-html text-lg"
            dangerouslySetInnerHTML={{ __html: pytanie.trescHtml }}
          />
        ) : (
          <h2 className="text-lg wrap-anywhere whitespace-pre-wrap">{pytanie.tresc}</h2>
        )}

        {pytanie.media?.kind === "video" && (
          <video controls src={pytanie.media.src} className="max-h-96 w-full rounded-lg" />
        )}
        {pytanie.media?.kind === "image" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pytanie.media.src}
            alt="Ilustracja do pytania"
            className="max-h-112 max-w-full self-start rounded-lg bg-white object-contain"
          />
        )}

        <div className="flex flex-col gap-2">
          {kolejnosc.map((i, numer) => (
            <button
              key={i}
              onClick={() => zaznaczOdp(i)}
              disabled={pokazWynik}
              className={`flex gap-3 rounded-lg border px-4 py-3 text-left ${kolorOdp(i)}`}
            >
              <span className="text-muted tabular-nums">{numer + 1}</span>
              <span className="min-w-0 flex-1 wrap-anywhere whitespace-pre-wrap">
                {pytanie.odpowiedzi[i]}
              </span>
              {pokazWynik && i === pytanie.poprawna && (
                <span className="text-sm font-medium text-good">Poprawna</span>
              )}
              {i === wybrana && i !== pytanie.poprawna && (
                <span className="text-sm font-medium text-bad">Twój wybór</span>
              )}
            </button>
          ))}
        </div>

        {pokazWynik && (
          <section className="border-t border-line pt-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-medium">Wyjaśnienie</h3>
              {onPonow && (
                <button onClick={ponow} className="text-sm text-accent-text hover:underline">
                  Odpowiedz ponownie
                </button>
              )}
            </div>
            <p className="mt-2 leading-relaxed wrap-anywhere whitespace-pre-wrap">
              {pytanie.wyjasnienie}
            </p>
          </section>
        )}

        {children}
      </article>

      <footer className="sticky bottom-0 mt-auto flex justify-between gap-3 bg-page py-4">
        {onWstecz ? (
          <button onClick={onWstecz} className="btn">
            ← Wstecz
          </button>
        ) : (
          <span />
        )}
        {onDalej && (
          <button onClick={onDalej} className="btn btn-glowny">
            {pokazWynik ? "Dalej" : "Pomiń"} →
          </button>
        )}
      </footer>
    </main>
  );
}
