import { db } from "@/db";
import { stoerungen } from "@/db/schema";
import { BehobenButton } from "./behoben-button";
 
export async function StoerungsListe() {
  const liste = await db.select().from(stoerungen).orderBy(stoerungen.id);
 
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">Störungsmeldungen</h2>
            <table className="mt-4 w-full border border-gray-300 bg-white text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Anlage</th>
            <th className="p-3">Störung</th>
            <th className="p-3">Gemeldet am</th>
            <th className="p-3">Status</th>
            <th className="p-3">Aktion</th>
          </tr>
        </thead>
        <tbody>
          {liste.map((stoerung) => (
            <tr key={stoerung.id} className="border-t border-gray-300">
              <td className="p-3">{stoerung.anlage}</td>
              <td className="p-3">{stoerung.beschreibung}</td>
              <td className="p-3">{stoerung.gemeldetAm.toLocaleString("de-DE", { timeZone: "Europe/Berlin" })}</td>
              <td className="p-3 font-semibold">
                <span className={stoerung.behoben ? "mr-2 inline-block size-3 bg-green-500" : "mr-2 inline-block size-3 bg-amber-500"} />
                {stoerung.behoben ? "Behoben" : "Offen"}
              </td>
              <td className="p-3">
                {stoerung.behoben ? "-" : <BehobenButton id={stoerung.id} />}
              </td>                            
            </tr>
          ))}
        </tbody>        
      </table>    
    </section>
  );
}
 