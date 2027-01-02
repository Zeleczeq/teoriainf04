"use client";

import { useActionState } from "react";
import { zaloguj } from "@/app/actions";

export default function Logowanie() {
  const [blad, akcja, trwa] = useActionState(zaloguj, null);

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4">
      <form
        action={akcja}
        className="flex flex-col gap-4 rounded-xl border border-line bg-card p-6"
      >
        <h1 className="text-2xl font-semibold">Teoria INF.04</h1>
        <label className="text-sm text-muted">
          Hasło
          <input
            type="password"
            name="haslo"
            required
            autoFocus
            autoComplete="current-password"
            className="mt-1 block w-full rounded-lg border border-line bg-page px-3 py-2 text-base text-ink"
          />
        </label>
        {blad && (
          <p role="alert" className="text-sm text-bad">
            {blad}
          </p>
        )}
        <button disabled={trwa} className="btn btn-glowny">
          {trwa ? "Loguję…" : "Zaloguj"}
        </button>
      </form>
    </main>
  );
}
