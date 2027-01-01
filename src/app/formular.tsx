import { stoerungMelden } from "./aktionen";
import { bauteile } from "@/db/schema";

const anlagen = ["WEA-01", "WEA-02", "WEA-03", "WEA-07", "WEA-09"];
 
export function Formular() {
  return (
    <form action={stoerungMelden} className="flex items-end gap-4 rounded border border-gray-300 p-5">
      <label className="flex w-40 flex-col gap-1">
        Anlage      
        <select name="anlage" required className="rounded border bg-white px-3 h-11">
          {anlagen.map((anlage) => (
            <option key={anlage}>{anlage}</option>
          ))}        
        </select>      
      </label> 
      <label className="flex flex-1 flex-col gap-1">
        Störungsbeschreibung     
       <input name="beschreibung" required className="bg-white rounded border px-3 h-11" placeholder="Sensor defekt" />
      </label>
      <label className="flex w-40 flex-col gap-1">
        Bauteil
        <select name="bauteil" required className="h-11 rounded border bg-white px-3">
          <option value="">Bitte wählen</option>
          {bauteile.map((bauteil) => (
            <option key={bauteil}>{bauteil}</option>
          ))}
        </select>
      </label>
      <label className="flex w-40 flex-col gap-1">
        Dringlichkeit
        <select name="prioritaet" defaultValue="mittel" className="h-11 rounded border bg-white px-3">
          <option value="hoch">Hoch</option>
          <option value="mittel">Mittel</option>
          <option value="niedrig">Niedrig</option>
        </select>
      </label>
      <button className="rounded bg-sky-800 px-6 h-11 font-semibold text-white hover:bg-sky-700">Störung melden</button>
    </form>
  );
}