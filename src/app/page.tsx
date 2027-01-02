import Logowanie from "@/components/Logowanie";
import Quiz from "@/components/Quiz";
import { wczytajPostep } from "@/lib/baza";
import { ktoZalogowany } from "@/lib/sesja";

export default async function Home() {
  const osoba = await ktoZalogowany();
  if (!osoba) return <Logowanie />;

  return <Quiz key={osoba} poczatkowyPostep={await wczytajPostep(osoba)} />;
}
