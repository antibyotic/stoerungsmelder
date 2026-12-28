import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL fehlt. Kopiere .env.example nach .env.local.");
}

// Im Entwicklungsmodus lädt Next.js Module nach jeder Änderung neu. Der Pool
// liegt deshalb global, sonst käme jedes Mal ein weiterer hinzu.
const globalForDb = globalThis as unknown as { pool?: Pool };

function createPool() {
  const pool = new Pool({ connectionString, connectionTimeoutMillis: 5000 });
  // Ohne diesen Handler beendet eine abgebrochene Leerlaufverbindung den Prozess.
  pool.on("error", (error) => console.error("Datenbankverbindung:", error));
  return pool;
}

const pool = globalForDb.pool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForDb.pool = pool;

export const db = drizzle({ client: pool, schema });
