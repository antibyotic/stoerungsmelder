import { boolean, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const bauteile = ["Generator", "Getriebe", "Rotorblatt", "Hauptlager", "Bremse", "Elektrik", "Turm", "Sonstiges"] as const;

export const stoerungen = pgTable("stoerungen", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  anlage: text().notNull(),
  beschreibung: text().notNull(),
  bauteil: text({ enum: bauteile }).notNull(),
  prioritaet: text({ enum: ["hoch", "mittel", "niedrig"] }).notNull().default("mittel"),
  behoben: boolean().notNull().default(false),
  massnahme: text(),
  gemeldetAm: timestamp("gemeldet_am", { withTimezone: true }).notNull().defaultNow(),
});