import { boolean, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const stoerungen = pgTable("stoerungen", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  anlage: text().notNull(),
  beschreibung: text().notNull(),
  prioritaet: text({ enum: ["hoch", "mittel", "niedrig"] }).notNull().default("mittel"),
  behoben: boolean().notNull().default(false),
  massnahme: text(),
  gemeldetAm: timestamp("gemeldet_am", { withTimezone: true }).notNull().defaultNow(),
});