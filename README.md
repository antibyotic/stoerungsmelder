# Störungsmelder

Störungsmelder für Windkraftanlagen mit Next.js (App Router), TypeScript, Drizzle und PostgreSQL.

## Starten

Voraussetzungen: Node.js ab 20.9 und Docker.

1. `npm install`
2. `cp .env.example .env.local`
3. `npm run db:start`
4. `npm run dev`
5. <http://localhost:3000/api/health> öffnen. Erwartet: `{"datenbank":"verbunden"}`

`npm run db:stop` hält die Datenbank an. Die Daten bleiben erhalten.

## Eigenes PostgreSQL statt Docker

Lege eine leere Datenbank an, trage ihre Adresse als `DATABASE_URL` in `.env.local` ein und lass Schritt 3 weg.
