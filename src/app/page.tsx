import { Suspense } from "react";
import { Formular } from "./formular";
import { StoerungsListe } from "./stoerungs-liste";
 
export default function Home(props: { searchParams: Promise<{ status?: string }> }) {

  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Störungsmelder</h1>
      <Formular />
      <Suspense fallback={<p>Lädt ...</p>}>
        <StoerungsListe searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
 