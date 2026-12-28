import { alsBehobenMarkieren } from "./aktionen";

export function BehobenButton(props: { id: number }) {
  return (
    <form action={alsBehobenMarkieren}>
      <button name="id" value={props.id} className="mt-2 rounded-full border border-green-400 bg-green-700 px-4 py-1 text-white shadow-md shadow-green-500/50 hover:bg-green-600">Behoben</button>
    </form>
  );
}