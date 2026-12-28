import { db } from "@/db";
import { stoerungen } from "@/db/schema";
import { BehobenButton } from "./behoben-button";
 
export async function StoerungsListe() {
  const liste = await db.select().from(stoerungen).orderBy(stoerungen.id);
 
  return (
    <ul className="mt-6 space-y-3">
      {liste.map((stoerung) => (
        <li key={stoerung.id} className="rounded border p-4">
          {stoerung.anlage}: {stoerung.beschreibung}
          {stoerung.behoben ? " (behoben)" : <BehobenButton id={stoerung.id} />}
          <p className="text-sm text-gray-400">{stoerung.gemeldetAm.toLocaleString("de-DE")}</p>
        </li>
      ))}
    </ul>
  );
}
 