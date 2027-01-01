import { alsBehobenMarkieren } from "./aktionen";

export function BehobenButton(props: { id: number }) {
  return (
    <form action={alsBehobenMarkieren} className="flex gap-2">
      <input name="massnahme" required maxLength={200} placeholder="Was wurde gemacht?" aria-label="Maßnahme" className="w-48 rounded border bg-white px-3" />
      <button name="id" value={props.id} className="rounded border border-gray-500 px-4 py-1 font-semibold hover:bg-gray-100">Behoben</button>
    </form>
  );
}
