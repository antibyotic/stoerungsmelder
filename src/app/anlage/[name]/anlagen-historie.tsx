import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { stoerungen } from "@/db/schema";

export async function AnlagenHistorie(props: { params: Promise<{ name: string }> }) {
  const { name } = await props.params;
  const liste = await db.select().from(stoerungen).where(eq(stoerungen.anlage, name)).orderBy(desc(stoerungen.gemeldetAm));


  return (
    <section>
      <h1 className="text-3xl font-bold">{name}</h1>
      <p className="text-gray-600">{liste.length} {liste.length === 1 ? "Störung" : "Störungen"} bisher</p>
      <ul className="mt-6 space-y-3">
        {liste.map((stoerung) => (
          <li key={stoerung.id} className="rounded border border-gray-300 bg-white p-4">
            <p className="text-sm text-gray-600">{stoerung.gemeldetAm.toLocaleDateString("de-DE", { timeZone: "Europe/Berlin" })}</p>
            <p className="font-semibold">{stoerung.beschreibung}</p>
            <p>Bauteil: {stoerung.bauteil ?? "-"}</p>
            <p>{stoerung.behoben ? "Behoben: " + (stoerung.massnahme ?? "-") : "Noch offen"}</p>            
          </li>
        ))}
      </ul>
    </section>
  );
}