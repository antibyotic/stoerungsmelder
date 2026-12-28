CREATE TABLE "stoerungen" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "stoerungen_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"anlage" text NOT NULL,
	"beschreibung" text NOT NULL,
	"behoben" boolean DEFAULT false NOT NULL,
	"gemeldet_am" timestamp with time zone DEFAULT now() NOT NULL
);
