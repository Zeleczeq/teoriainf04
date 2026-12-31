import { connection } from "next/server";
import Quiz from "@/components/Quiz";
import { wczytajPostep } from "@/lib/plik";

export default async function Home() {
  await connection(); 
  return <Quiz poczatkowyPostep={wczytajPostep()} />;
}
