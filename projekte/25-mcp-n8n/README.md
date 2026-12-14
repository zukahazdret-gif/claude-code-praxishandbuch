# Projekt 25 – Automatisierungs-Pipeline: Claude Code + MCP + n8n

Begleit-Starter zu **Kapitel 25** des Claude-Code-Praxishandbuchs.

Du baust eine **Anfragen-Triage**: Eine Kundenanfrage kommt herein, wird von Claude
nach `kategorie`, `dringlichkeit` und `sprache` klassifiziert, bekommt über einen
**MCP-Server** echten Kontext (Kundendaten + Wissensbasis), und Claude formuliert
einen **Antwortentwurf** – der zur menschlichen Freigabe weitergeleitet wird
(kein automatischer Versand nach aussen). Dringende Fälle lösen einen Alarm aus.

> Rollen wie im Kapitel: **Claude Code baut, n8n betreibt.** Claude ist das Gehirn,
> MCP die Brücke zu deinen echten Daten.

## Was hier real läuft

| Komponente | Datei | Rolle |
|---|---|---|
| **MCP-Server** (stdio, MCP SDK) | `src/mcp-server.js` | Gibt Claude Code **zur Bauzeit** die Tools `lookup_customer` und `search_knowledge_base`. |
| **Kontext-Server** (HTTP, ohne Framework) | `src/context-server.js` | Liefert n8n **zur Laufzeit** den Kontext unter `POST /context`. |
| **n8n-Workflow** | `workflows/anfrage-triage.json` | Importierbare End-to-End-Pipeline (Webhook → klassifizieren → Kontext → entwerfen → Freigabe/Alarm). |
| **Testformular** | `public/test-form.html` | Schickt Testanfragen an den Webhook (inkl. 3 Beispielfälle). |

MCP-Server und Kontext-Server teilen sich **eine** Datenzugriffs-Schicht (`src/store.js`,
Beispieldaten in `data/customers.json`) – eine Quelle der Wahrheit.

## Voraussetzungen

- **Node 20+**
- **n8n** (self-hosted), z. B. `npx n8n` oder Docker – nur nötig, um den Workflow zu fahren.
- Ein **Anthropic-API-Schlüssel** für die beiden Claude-Aufrufe im Workflow.

## Setup

```bash
npm install
cp .env.example .env   # Windows: copy .env.example .env
# .env öffnen und ANTHROPIC_API_KEY (und optional SLACK_WEBHOOK_URL) eintragen
npm run smoke          # Selbsttest der Datenschicht – muss grün sein
```

## 1) MCP-Server in Claude Code einbinden (Bauzeit)

Der Server spricht **stdio**. In Claude Code registrieren:

```bash
claude mcp add anfrage-triage -- node src/mcp-server.js
```

Alternativ liegt eine fertige `.mcp.json` im Projekt – Claude Code erkennt sie beim
Start im Projektordner automatisch. Prüfen mit `claude mcp list`. Danach kennt Claude
die Tools `lookup_customer` und `search_knowledge_base` und damit deine Datenstruktur.

Server direkt starten (zum Testen):

```bash
npm start
```

## 2) Kontext-Server starten (Laufzeit, für n8n)

```bash
npm run context-api
# -> http://localhost:8787   (GET /health, POST /context)
```

Schnelltest:

```bash
curl -X POST http://localhost:8787/context \
  -H "Content-Type: application/json" \
  -d '{"email":"anna.keller@example.ch","subject":"Lizenz","text":"verlaengern"}'
```

## 3) n8n-Workflow importieren

1. n8n öffnen (z. B. `npx n8n`, Standard `http://localhost:5678`).
2. **Workflows → Import from File** → `workflows/anfrage-triage.json` wählen.
3. In n8n die Umgebungsvariablen bereitstellen (der Workflow liest sie via `$env`):
   - `ANTHROPIC_API_KEY` (Pflicht)
   - `CONTEXT_API_URL` (optional, Default `http://localhost:8787`)
   - `SLACK_WEBHOOK_URL` (optional, für den Dringend-Alarm)
   In n8n als Environment-Variablen setzen (z. B. in der `.env` deiner n8n-Instanz),
   **nicht** im Workflow hartkodieren.
4. Workflow **aktivieren**. Der Webhook hört dann auf
   `http://localhost:5678/webhook/anfrage-triage`.

## 4) Testen

`public/test-form.html` im Browser öffnen (oder über den Preview-Panel), die
Webhook-URL prüfen und eine der drei Beispielanfragen senden:
**dringende Störung**, **harmlose Frage**, **fremdsprachig** (Kapitel 25.5 / 25.9).

## Modellwahl (Kapitel 25.6 / 25.11)

- Klassifikation: **`claude-haiku-5-5`** – klein, schnell, günstig (Stand Dezember 2026).
- Entwurf: **`claude-sonnet-5-5`** – mehr Leistung nur dort, wo sie sich lohnt.

Die strukturierte JSON-Ausgabe erzwingt `output_config.format` mit einem JSON-Schema.
Der frühere Trick mit einem vorbefüllten Assistant-Turn (`{`) liefert seit den
5er-Modellen Fehler 400. Beide Aufrufe laufen mit `effort: "low"`, weil die Aufgaben
einfach sind. Der Parse-Schritt sucht den Text-Block (davor kann ein Denk-Block stehen)
und fängt Ausreißer weiter ab.

## Härtung (Kapitel 25.9)

- **Idempotenz:** der `Normalisieren + ID`-Node erzeugt eine `anfrageId` aus dem Inhalt.
- **Fehlerpfade:** HTTP-Nodes mit `retry` (3 Versuche, Backoff); Parse-Fallback statt Absturz.
- **Protokoll:** der `Entwurf + Protokoll`-Node loggt jeden Lauf (Zeit, ID, Klassifikation).

## Datenschutz

Beispieldaten sind fiktiv. In Produktion: n8n und Kontext-Server self-hosten,
nur nötige Felder in Prompts geben, Schlüssel ausschließlich über Secrets/Credentials
(Kapitel 25.10).

## Struktur

```
25-mcp-n8n/
├── package.json
├── .mcp.json
├── .env.example
├── .gitignore
├── CLAUDE.md
├── README.md
├── data/
│   └── customers.json        # fiktive Kunden + Wissensbasis
├── public/
│   └── test-form.html        # Testformular für den Webhook
├── src/
│   ├── store.js              # gemeinsame Datenzugriffs-Schicht
│   ├── mcp-server.js         # MCP-Server (stdio) für Claude Code
│   ├── context-server.js     # HTTP-Kontext-Server für n8n
│   └── smoke-test.js         # Selbsttest der Datenschicht
└── workflows/
    └── anfrage-triage.json   # importierbarer n8n-Workflow
```
