import { Suspense } from "react";
import { AnlagenHistorie } from "./anlagen-historie";

export default function AnlagenSeite(props: { params: Promise<{ name: string }> }) {
  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <Suspense fallback={<p>Lädt ...</p>}>
        <AnlagenHistorie params={props.params} />
      </Suspense>
    </main>
  );
}