# Projektkontext

Kurzbeschreibung: <Was ist das Projekt in 1-2 Sätzen?>
Stack: <z. B. TypeScript, React, Node, PostgreSQL>
Struktur: Quellcode in `src/`, Tests in `tests/`, Skripte in `scripts/`.

# Konventionen

- Sprache im Code: Englisch; Kommentare und Doku: Deutsch.
- Formatierung & Linting erledigt das Tooling (siehe Befehle) – nicht manuell.
- Kleine, fokussierte Commits; Branch pro Feature.

# Befehle

- Installieren:   npm install
- Entwicklung:    npm run dev
- Tests:          npm test
- Linten:         ./scripts/lint.sh
- Build:          npm run build

# Do

- Vor dem Commit Tests und Linter laufen lassen.
- Bestehende Muster im jeweiligen Modul nachahmen.
- Bei Unklarheit nachfragen statt raten.

# Don't

- Keine neuen Abhängigkeiten ohne Rückfrage hinzufügen.
- `src/legacy/` nicht umbauen – nur lesen.
- Keine Secrets oder .env-Werte ins Repository schreiben.
