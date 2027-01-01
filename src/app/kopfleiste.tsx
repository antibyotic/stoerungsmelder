import Link from "next/link";

export function Kopfleiste(){
    return (
        <header className="bg-slate-800 px-6 text-white">      
            <Link href="/" className="inline-block border-b-4 border-sky-500 py-3 font-semibold">Störungsmeldungen</Link>
        </header>
    );
}
