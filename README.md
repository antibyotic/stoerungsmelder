# Störungsmelder

Web-App, mit der Techniker Störungen an Windkraftanlagen melden und als behoben markieren. Gebaut mit Next.js (App Router), TypeScript, Drizzle und PostgreSQL.

**[Live-Demo öffnen](https://stoerungsmelder.vercel.app)**

![Tabelle mit offenen und behobenen Störungen](docs/screenshot.png)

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
