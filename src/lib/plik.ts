import { mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import type { Postep } from "./postep";

const PLIK = path.join(process.cwd(), "data", "postep.json");

export function wczytajPostep(): Postep {
  try {
    return JSON.parse(readFileSync(PLIK, "utf-8"));
  } catch (error) {
    // brak pliku = pierwsze uruchomienie, każdy inny błąd ma być widoczny
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return { pozycja: 0, pytania: {} };
    }
    throw error;
  }
}

export function zapiszPostep(postep: Postep) {
  mkdirSync(path.dirname(PLIK), { recursive: true });
  writeFileSync(PLIK, JSON.stringify(postep, null, 2));
}
