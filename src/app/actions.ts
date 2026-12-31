"use server";

import { wczytajPostep, zapiszPostep } from "@/lib/plik";
import { wyczyscPrzejscie, zmienStan, type StanPytania } from "@/lib/postep";

export async function zapiszPytanie(id: string, zmiany: Partial<StanPytania>) {
  zapiszPostep(zmienStan(wczytajPostep(), id, zmiany));
}

export async function zapiszPozycje(pozycja: number) {
  zapiszPostep({ ...wczytajPostep(), pozycja });
}

export async function zacznijOdNowa() {
  zapiszPostep(wyczyscPrzejscie(wczytajPostep()));
}
