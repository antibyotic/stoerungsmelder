import { and, eq } from "drizzle-orm";
import { BehobenButton } from "@/app/behoben-button";
import { db } from "@/db";
import { stoerungen } from "@/db/schema";

export async function StoerungsDetails(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const [stoerung] = await db.select().from(stoerungen).where(eq(stoerungen.id, Number(id)));
  if (!stoerung) return <p>Diese Störung gibt es nicht.</p>;
  const fruehere = await db.select().from(stoerungen).where(and(eq(stoerungen.behoben, true), eq(stoerungen.bauteil, stoerung.bauteil)));

   return (
    <section>
      <h1 className="text-3xl font-bold">#{stoerung.id} · {stoerung.anlage} · {stoerung.bauteil}</h1>
      <p className="text-gray-600">Dringlichkeit: {stoerung.prioritaet} · gemeldet am {stoerung.gemeldetAm.toLocaleDateString("de-DE", { timeZone: "Europe/Berlin" })}</p>
      <p className="mt-4 whitespace-pre-line">{stoerung.beschreibung}</p>
      <p className="mt-4 font-semibold">{stoerung.behoben ? "Behoben" : "Offen"}</p>
      {stoerung.behoben && <p>Maßnahme: {stoerung.massnahme ?? "-"}</p>}
      {!stoerung.behoben && (
        <div>
          <h2 className="mt-6 text-xl font-bold">Was hat früher geholfen?</h2>
          {fruehere.length === 0 && <p className="mt-2 text-gray-600">Zu diesem Bauteil gibt es noch keine behobene Störung.</p>}          
          <ul className="mb-6 mt-2">
            {fruehere.map((alt) => (
              <li key={alt.id}>{alt.anlage}: {alt.beschreibung} → {alt.massnahme}</li>
            ))}
            
          </ul>
          <BehobenButton id={stoerung.id} />
        </div>
      )}
    </section>
  );
}