import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";

export async function GET() {
  // Erst bei einer echten Anfrage prüfen, nicht schon beim Build.
  await connection();

  try {
    await db.execute(sql`select 1`);
    return Response.json({ datenbank: "verbunden" });
  } catch (error) {
    console.error("Datenbankprüfung fehlgeschlagen:", error);
    return Response.json({ datenbank: "nicht erreichbar" }, { status: 503 });
  }
}
