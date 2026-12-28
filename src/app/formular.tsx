import { stoerungMelden } from "./aktionen";
import { Senden, Werkzeug } from "./symbole";
import { Windrad } from "./windrad";

export function Formular() {
  return (
    <form action={stoerungMelden} className="flex flex-col gap-3 rounded-2xl border border-sky-700 bg-slate-900 p-4 shadow-lg shadow-sky-500/20 sm:flex-row">
      <label className="flex flex-1 items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-3 focus-within:border-sky-400">
        <Windrad className="size-5 shrink-0 text-slate-400" />
        <input name="anlage" required aria-label="Anlage" className="w-full py-2 outline-none" placeholder="WEA-07" />
      </label>
      <label className="flex flex-1 items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-3 focus-within:border-sky-400">
        <Werkzeug className="size-5 shrink-0 text-slate-400" />
        <input name="beschreibung" required aria-label="Beschreibung" className="w-full py-2 outline-none" placeholder="Sensor defekt" />
      </label>
      <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow-md shadow-blue-500/50 hover:bg-blue-500">
        <Senden className="size-5" />
        Melden
      </button>
    </form>
  );
}
