"use server";

import { wczytajPostep, zapiszPostep } from "@/lib/baza";
import {
  wyczyscPrzejscie,
  zmienStan,
  type Postep,
  type StanPytania,
} from "@/lib/postep";
import { ktoZalogowany, rozpocznijSesje, zakonczSesje } from "@/lib/sesja";

// Zwraca komunikat błędu albo null, gdy logowanie się udało.
export async function zaloguj(_poprzedni: string | null, dane: FormData) {
  const udaneLogowanie = await rozpocznijSesje(String(dane.get("haslo")));
  return udaneLogowanie ? null : "Złe hasło";
}

export async function wyloguj() {
  await zakonczSesje();
}

// Wspólne dla wszystkich zapisów: sprawdź osobę, wczytaj jej postęp, zmień, zapisz.
async function zmienPostep(zmiana: (postep: Postep) => Postep) {
  const osoba = await ktoZalogowany();
  if (!osoba) throw new Error("Brak logowania");
  await zapiszPostep(osoba, zmiana(await wczytajPostep(osoba)));
}

export async function zapiszPytanie(id: string, zmiany: Partial<StanPytania>) {
  await zmienPostep((postep) => zmienStan(postep, id, zmiany));
}

export async function zapiszPozycje(pozycja: number) {
  await zmienPostep((postep) => ({ ...postep, pozycja }));
}

export async function zacznijOdNowa() {
  await zmienPostep(wyczyscPrzejscie);
}
