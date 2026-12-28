import { alsBehobenMarkieren } from "./aktionen";
 
export function BehobenButton(props: { id: number }) {
  return (
    <form action={alsBehobenMarkieren}>
      <button name="id" value={props.id} className="rounded border border-gray-500 px-4 py-1 font-semibold hover:bg-gray-100">Als behoben markieren</button>
    </form>
  );
}
 