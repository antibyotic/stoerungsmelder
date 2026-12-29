import { NextResponse, type NextRequest } from "next/server";

// Läuft vor jeder Anfrage: Ohne das richtige Passwort kommt niemand weiter.
export function proxy(request: NextRequest) {
  if (request.method === "GET") return NextResponse.next();
  const passwort = process.env.APP_PASSWORT;

  if (!passwort) {
    // Auf dem eigenen Rechner ist kein Passwort nötig, online schon.
    if (process.env.NODE_ENV === "development") return NextResponse.next();
    return new NextResponse("APP_PASSWORT fehlt.", { status: 500 });
  }

  // Der Browser schickt "Basic " und dahinter "name:passwort" in Base64.
  const kopfzeile = request.headers.get("authorization") ?? "";
  const erwartet = "Basic " + Buffer.from("team:" + passwort).toString("base64");
  if (kopfzeile === erwartet) return NextResponse.next();

  return new NextResponse("Bitte anmelden.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Stoerungsmelder"' },
  });
}