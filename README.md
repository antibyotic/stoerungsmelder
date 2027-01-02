# Störungsmelder

Web-App, mit der Techniker Störungen an Windkraftanlagen melden und dokumentieren, wie sie behoben wurden. Bei jeder offenen Störung zeigt sie, was beim gleichen Bauteil früher geholfen hat.

Gebaut mit Next.js (App Router), TypeScript, Drizzle, PostgreSQL und Tailwind CSS. Online läuft sie auf Vercel mit einer Neon-Datenbank.

**[Live-Demo öffnen](https://stoerungsmelder.vercel.app)**

![Formular und Tabelle mit offenen Störungen](docs/screenshot.png)

## Was die App kann

- **Melden:** Anlage, Bauteil, Dringlichkeit und Beschreibung erfassen
- **Überblick:** offene Störungen zuerst, nach Dringlichkeit sortiert und filterbar
- **Aus früheren Fällen lernen:** passende behobene Störungen mit ihrer Maßnahme ansehen
- **Beheben:** eintragen, was gemacht wurde
- **Historie:** alle bisherigen Störungen einer Anlage auf einer Seite

![Seite einer Störung mit früheren Fällen](docs/stoerung.png)

Als Nächstes geplant: eine Anmeldung, damit Techniker Störungen übernehmen können.

## Starten

Voraussetzungen: Node.js ab 20.9 und Docker.

1. `npm install`
2. `cp .env.example .env.local`
3. `npm run db:start`
4. `npx drizzle-kit migrate` (legt die Tabelle an)
5. `npm run dev`
6. <http://localhost:3000> öffnen.

Zum Prüfen der Datenbankverbindung: <http://localhost:3000/api/health> öffnen. Erwartet: `{"datenbank":"verbunden"}`

`npm run db:stop` hält die Datenbank an. Die Daten bleiben erhalten.

## Eigenes PostgreSQL statt Docker

Lege eine leere Datenbank an, trage ihre Adresse als `DATABASE_URL` in `.env.local` ein und lass Schritt 3 weg.
