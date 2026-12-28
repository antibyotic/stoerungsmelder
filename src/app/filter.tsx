"use client";
import { useRouter } from "next/navigation";

export function Filter(props: { status?: string }) {
  const router = useRouter()
  return (
     <select defaultValue={props.status} onChange={(e) => router.push("/?status=" + e.target.value)} aria-label="Störungen filtern" className="h-11 w-64 rounded border bg-white px-3">
      <option value="alle">Alle Störungen</option>
      <option value="offen">Nur offene</option>
      <option value="behoben">Nur behobene</option>
    </select>
  );
}