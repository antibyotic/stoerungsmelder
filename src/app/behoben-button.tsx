import { alsBehobenMarkieren } from "./aktionen";
 
export function BehobenButton(props: { id: number }) {
  return (
    <form action={alsBehobenMarkieren}>
      <button name="id" value={props.id} className="mt-2 rounded bg-green-700 px-3 py-1 text-white">Behoben</button>
    </form>
  );
}
 