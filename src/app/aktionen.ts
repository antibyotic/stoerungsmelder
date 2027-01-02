"use server";

import { db } from "@/db";
import { stoerungen } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { bauteile} from "@/db/schema";

export async function stoerungMelden(daten: FormData) {
  const anlage = String(daten.get("anlage"));
  const beschreibung = String(daten.get("beschreibung"));
  if (anlage.trim() === "" || beschreibung.trim() === "") {
  return;
  }
  const anzahl = await db.$count(stoerungen);
  if (anlage.length > 10 || beschreibung.length > 500 || anzahl >= 100) return;
  const prioritaet = String(daten.get("prioritaet"));
  if (prioritaet !== "hoch" && prioritaet !=="mittel" && prioritaet !=="niedrig") return;
  const bauteil = bauteile.find((b) => b === daten.get("bauteil"));
  if (!bauteil) return;
  await db.insert(stoerungen).values({ anlage: anlage, beschreibung: beschreibung, prioritaet: prioritaet, bauteil: bauteil });
  revalidatePath("/");
}

export async function alsBehobenMarkieren(daten: FormData) {
  const id = Number(daten.get("id"));
  const massnahme = String(daten.get("massnahme"));
  if (massnahme.trim() === "" || massnahme.length > 200) return;

  await db.update(stoerungen).set({ behoben: true, massnahme: massnahme }).where(eq(stoerungen.id, id));
  revalidatePath("/");
}