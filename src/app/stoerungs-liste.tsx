import { db } from "@/db";
import { stoerungen } from "@/db/schema";
import { BehobenButton } from "./behoben-button";
import { Filter } from "./filter";
 
export async function StoerungsListe(props: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await props.searchParams;
  const liste = await db.select().from(stoerungen).orderBy(stoerungen.id);
  const offen = liste.filter((stoerung) => !stoerung.behoben).length;
  const sichtbar = liste.filter((stoerung) => {
    if (status === "offen") return !stoerung.behoben;
    if (status === "behoben") return stoerung.behoben;
    return true;
  });  
 
  return (
    <section className="mt-10">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold">Störungsmeldungen</h2>
          <p className="text-gray-600">{offen} offen · {liste.length - offen} behoben</p>
        </div>
        <Filter status={status} />
      </div>     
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
          {sichtbar.map((stoerung) => (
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
 