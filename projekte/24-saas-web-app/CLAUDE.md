# TaskFlow

## Zweck
Aufgaben- und Kundenverwaltung (SaaS) mit Login, Liste, Detail.

## Tech-Grundsätze
- Gängiges JavaScript-Webframework (Express), SQLite als lokale Datei.
- Keine exotischen Abhängigkeiten; Standardwege bevorzugen.
- UI-Texte auf Deutsch.

## Arbeitsweise
- Vor größeren Änderungen einen kurzen Plan vorlegen.
- Kleine Dateien, sprechende Namen, Kommentare nur wo nötig.
- Kernlogik mit Tests absichern.
- Keine Secrets im Code; Konfiguration über Umgebungsvariablen.

## Befehle
- App lokal starten: npm run dev
- Tests: npm test
- Beispieldaten anlegen: npm run seed
