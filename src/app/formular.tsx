import { stoerungMelden } from "./aktionen";
 
export function Formular() {
  return (
    <form action={stoerungMelden}>
      <input name="anlage" required className="mr-2 rounded border px-3 py-2" placeholder="WEA-07" />
      <input name="beschreibung" required className="mr-2 rounded border px-3 py-2" placeholder="Sensor defekt" />
      <button className="rounded bg-blue-700 px-4 py-2 text-white">Melden</button>
    </form>
  );
}
 