import { neon } from "@neondatabase/serverless";
import type { Postep } from "./postep";

// Połączenie powstaje dopiero przy zapytaniu, więc build nie wymaga DATABASE_URL.
function polacz() {
  return neon(process.env.DATABASE_URL!);
}

export async function wczytajPostep(osoba: string): Promise<Postep> {
  const sql = polacz();
  const wiersze = await sql`select dane from postep where osoba = ${osoba}`;
  return wiersze[0]?.dane ?? { pozycja: 0, pytania: {} };
}

export async function zapiszPostep(osoba: string, postep: Postep) {
  const sql = polacz();
  await sql`
    insert into postep (osoba, dane)
    values (${osoba}, ${JSON.stringify(postep)}::jsonb)
    on conflict (osoba) do update set dane = excluded.dane
  `;
}
