import { db } from "@/db";
import { stoerungen } from "@/db/schema";
import { BehobenButton } from "./behoben-button";
import { Windrad } from "./windrad";

export async function StoerungsListe() {
  const liste = await db.select().from(stoerungen).orderBy(stoerungen.id);
  const offen = liste.filter((stoerung) => !stoerung.behoben).length;

  return (
    <section className="mt-8">
      <div className="flex items-center gap-3 text-lg">
        <span className={offen > 0 ? "size-3 rounded-full bg-red-500 ring-4 ring-red-500/30" : "size-3 rounded-full bg-green-500 ring-4 ring-green-500/30"} />
        <p>Offene Störungen: <strong>{offen}</strong></p>
      </div>

      <ul className="mt-6 space-y-4">
        {liste.map((stoerung) => (
          <li key={stoerung.id} className="rounded-2xl border border-slate-600 bg-slate-800/80 p-5 shadow-lg shadow-sky-500/10">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold">{stoerung.anlage}: {stoerung.beschreibung}</h2>
              {!stoerung.behoben && <span className="size-3 shrink-0 rounded-full bg-amber-400 ring-4 ring-amber-400/30" />}
            </div>

            {stoerung.behoben ? <p className="mt-1 text-green-400">✓ Behoben</p> : <BehobenButton id={stoerung.id} />}

            <div className="mt-4 flex items-center justify-between text-slate-400">
              <p className="text-sm">{stoerung.gemeldetAm.toLocaleString("de-DE", { timeZone: "Europe/Berlin" })}</p>
              <Windrad className="size-6" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
