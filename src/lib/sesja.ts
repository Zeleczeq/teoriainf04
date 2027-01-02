import { createHash } from "crypto";
import { cookies } from "next/headers";

const CIASTECZKO = "sesja";
const ROK = 60 * 60 * 24 * 365;

function skrot(tekst: string) {
  return createHash("sha256").update(tekst).digest("hex");
}

// Ciasteczko trzyma skrót hasła, więc po zmianie hasła stare logowanie przestaje działać.
function osobaPoSkrocie(szukany: string | undefined) {
  const osoby = [
    { id: "osoba1", haslo: process.env.HASLO_OSOBA_1 },
    { id: "osoba2", haslo: process.env.HASLO_OSOBA_2 },
  ];
  // nieustawione hasło nie może nikogo wpuścić
  return osoby.find((o) => o.haslo && skrot(o.haslo) === szukany)?.id ?? null;
}

export async function ktoZalogowany() {
  return osobaPoSkrocie((await cookies()).get(CIASTECZKO)?.value);
}

export async function rozpocznijSesje(haslo: string) {
  if (!osobaPoSkrocie(skrot(haslo))) return false;

  (await cookies()).set(CIASTECZKO, skrot(haslo), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ROK,
  });
  return true;
}

export async function zakonczSesje() {
  (await cookies()).delete(CIASTECZKO);
}
