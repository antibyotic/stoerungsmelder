import { Suspense } from "react";
import { Formular } from "./formular";
import { StoerungsListe } from "./stoerungs-liste";
import { Windrad } from "./windrad";


export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-6"> 
        <header className="mb-8 flex items-center gap-4">
    <Windrad className="size-16 text-sky-300" />
    <div>
      <h1 className="text-3xl font-bold">Störungsmelder</h1>
      <p className="text-sm uppercase tracking-wide text-slate-400">System Diagnostik &amp; Monitoring</p>
    </div>
  </header>
      <Formular />
      <Suspense fallback={<p>Lädt ...</p>}>
        <StoerungsListe />
      </Suspense>
    </main>
  );
}