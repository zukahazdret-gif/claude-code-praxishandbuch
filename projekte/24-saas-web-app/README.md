# TaskFlow – SaaS-Web-App (Begleitprojekt zu Kapitel 24)

Dies ist der lauffähige Begleit-Code zu **Kapitel 24 – „Projekt 1: Eine SaaS-Web-App von null"** aus dem Claude-Code-Praxishandbuch.

**TaskFlow** ist eine schlanke Aufgaben- und Kundenverwaltung für Einzelunternehmer oder kleine Teams – das klassische CRUD-Skelett, auf dem viele echte SaaS-Produkte aufsetzen:

- **Login**: Registrieren, Anmelden, Abmelden; geschützte Seiten nur für angemeldete Nutzer
- **Liste**: alle eigenen Aufgaben, sortiert nach Fälligkeit (erledigte grau ans Ende)
- **Detail**: einzelne Aufgabe ansehen, bearbeiten, löschen
- **Anlegen**: Titel, Beschreibung, Status, Fälligkeit
- **Status**: „offen", „in Arbeit", „erledigt"
- **Such- und Filterleiste**: Volltextsuche + Status-Filter, serverseitig kombiniert

Wichtig: Jede Aufgabe gehört genau einem Benutzer – **niemand sieht fremde Aufgaben** (siehe Tests).

## Tech-Stack (bewusst gängig und schlank)

| Baustein | Wahl |
| --- | --- |
| Laufzeit | Node.js 20+ |
| Webframework | Express 4 |
| Datenbank | SQLite (`better-sqlite3`) – als Datei neben der App |
| Sitzungen | `cookie-session` (signiertes Cookie) |
| Passwörter | gehasht mit Node-Bordmitteln (`crypto.scrypt`) – keine Extra-Abhängigkeit |
| Oberfläche | server-gerendertes HTML + eine CSS-Datei |
| Tests | Node-eigener Test-Runner (`node:test`) |

Drei Laufzeit-Abhängigkeiten, kein Build-Schritt.

## Voraussetzungen

- **Node.js 20 oder neuer** (`node --version`)
- Ein Build-Toolchain wird für `better-sqlite3` i. d. R. nicht benötigt (vorgebaute Binaries); falls doch, installiert npm sie automatisch nach.

## Setup

```bash
npm install
```

Optional Beispieldaten (Demo-Konto + ein paar Aufgaben) anlegen:

```bash
npm run seed
# Demo-Login:  demo@taskflow.test  /  passwort123
```

## Starten

```bash
npm run dev      # mit automatischem Neustart bei Dateiänderung (node --watch)
# oder
npm start        # einfacher Produktionsstart
```

Anschließend im Browser öffnen: **http://localhost:3000**

Die SQLite-Datei wird beim ersten Start automatisch unter `data/taskflow.sqlite` erzeugt.

## Tests

```bash
npm test
```

Die Tests laufen gegen eine **separate In-Memory-Datenbank** und fassen die echte Datei nie an. Abgedeckt sind: Anlegen/Laden, Statuswechsel, die **Besitzer-Trennung** (24.7) und der **kombinierte Filter** (24.8).

## Konfiguration (Umgebungsvariablen)

Es werden keine Secrets im Code gespeichert. Alle Werte haben Defaults; für eigene Werte `.env.example` nach `.env` kopieren und z. B. so starten:

```bash
node --env-file=.env src/server.js
```

| Variable | Bedeutung | Default |
| --- | --- | --- |
| `PORT` | Server-Port | `3000` |
| `SESSION_SECRET` | Schlüssel zum Signieren der Cookies | Dev-Wert (in Prod ändern!) |
| `DB_PATH` | Pfad zur SQLite-Datei | `data/taskflow.sqlite` |
| `NODE_ENV` | `production` aktiviert sichere Cookies (HTTPS) | `development` |

## Orientierung am Kapitel

Der Code folgt der Reihenfolge aus Kapitel 24:

| Abschnitt | Datei(en) |
| --- | --- |
| 24.2 CLAUDE.md | `CLAUDE.md` |
| 24.3 Grundgerüst | `src/server.js`, `src/app.js` |
| 24.4 Datenmodell | `src/db/schema.sql`, `src/db/index.js` |
| 24.5 Oberfläche (Liste/Detail) | `src/views/*`, `src/routes/tasks.js`, `src/db/seed.js` |
| 24.6 Persistenz (CRUD, parametrisiert) | `src/repositories.js` |
| 24.7 Login & Datentrennung | `src/auth.js`, `src/routes/auth.js`, `src/middleware.js` |
| 24.8 Filter/Suche im Plan-Modus | `listTasks()` in `src/repositories.js` |
| 24.9 Tests | `test/taskflow.test.js` |
| 24.10 Browser-Checkliste | siehe unten |

### Browser-Checkliste (24.10)

1. Nicht angemeldet `/tasks` öffnen → Weiterleitung zur Anmeldung
2. Registrieren und anmelden → Landung auf der Liste
3. Aufgabe anlegen → erscheint sofort
4. Seite neu laden / Server neu starten → Aufgabe noch da
5. Filter „erledigt" wählen → nur erledigte sichtbar
6. Fremde Detail-URL raten → kein Zugriff (404)
7. Abmelden, dann `/tasks` → wieder zur Anmeldung

## Wie man es erweitert

- **Kundenverwaltung**: zweite Tabelle `customers` analog zu `tasks`, `tasks.customer_id` als Fremdschlüssel.
- **Weitere Felder**: Spalte in `src/db/schema.sql` ergänzen, Repository + Formular anpassen.
- **Echte Datenbank**: Bei Wachstum von SQLite auf z. B. PostgreSQL umsteigen – das saubere Datenmodell macht den Wechsel überschaubar.
- **Deploy (24.13)**: Konfiguration über Umgebungsvariablen, persistenter Speicher für die SQLite-Datei, HTTPS + sichere Cookies (`NODE_ENV=production`).
