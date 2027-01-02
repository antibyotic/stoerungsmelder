import { Suspense } from "react";
import { StoerungsDetails } from "./stoerungs-details";

export default function StoerungsSeite(props: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <Suspense fallback={<p>Lädt ...</p>}>
        <StoerungsDetails params={props.params} />
      </Suspense>
    </main>
  );
}