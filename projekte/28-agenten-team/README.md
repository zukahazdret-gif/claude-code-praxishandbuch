# Projekt 28 – Ein eigenes Agenten-Team für wiederkehrende Aufgaben

Begleit-Code zu **Kapitel 28** des Claude-Code-Praxishandbuchs.

Hier baust du nicht *eine* Sache, sondern eine **Maschine, die Dinge baut**:
ein wiederverwendbares, versioniertes Setup, das drei langweilige, aber
wichtige Daueraufgaben übernimmt:

1. **Tägliche Code-Review** des neuen Stands,
2. ein **gepflegtes Changelog**,
3. eine regelmäßige **Abhängigkeitsprüfung** auf veraltete/unsichere Pakete.

Das Team verbindet die vier Bausteine aus den Teilen V und VI:

| Baustein | Frage | Liegt in |
|---|---|---|
| **Subagents** | *Wer* erledigt eine Teilaufgabe? | `.claude/agents/` |
| **Skills** | *Wie* läuft der Ablauf ab? | `.claude/skills/<name>/SKILL.md` |
| **Hooks** | *Was* muss ausnahmslos passieren? | `.claude/settings.json` + `.claude/hooks/` |
| **Orchestrierung** | *Wann* läuft das Ganze? | `/goal`, `/loop`, `/schedule` |

---

## Verzeichnisbaum

```text
28-agenten-team/
├── .claude/
│   ├── agents/
│   │   ├── daily-reviewer.md      # liest, urteilt, ändert NICHTS
│   │   ├── changelog-writer.md    # schreibt nur CHANGELOG.md (Unreleased)
│   │   └── dep-auditor.md         # prüft Deps, installiert NICHTS
│   ├── skills/
│   │   └── daily-review/SKILL.md  # das Drehbuch, ruft die Subagents auf
│   ├── hooks/
│   │   ├── guard-bash.sh          # harte Sperre (Exit 2) für push --force / publish / rm -rf
│   │   └── audit.sh               # Audit-Log nach jedem Edit/Write
│   └── settings.json              # Hooks + Permissions (allow/deny)
├── demo-project/                  # kleines Zielprojekt zum Ausprobieren
│   ├── package.json
│   ├── CHANGELOG.md
│   └── src/{index.js, cart.js}
├── review-team-plugin/            # alles als versioniertes Plugin gebündelt
│   ├── plugin.json
│   ├── agents/  skills/  hooks/(+ hooks.json)
└── .claude-plugin/marketplace.json # interner Marketplace
```

---

## Voraussetzungen

- **Claude Code** installiert (`npm i -g @anthropic-ai/claude-code`).
- **git**, **node** und für die Hooks **bash** + **jq** im PATH
  (unter Windows liefert Git Bash beides; `jq` ggf. nachinstallieren).
- Auf Unix/macOS die Hooks ausführbar machen:
  `chmod +x .claude/hooks/*.sh`

> Keine Secrets nötig. `.env` und `node_modules/` sind via `.gitignore` ausgeschlossen.

---

## Setup

```bash
# 1. In den Projektordner wechseln und Claude Code starten
cd 28-agenten-team
claude

# 2. Team prüfen
> /agents      # zeigt daily-reviewer, changelog-writer, dep-auditor
> /hooks       # zeigt PreToolUse(Bash) und PostToolUse(Edit|Write)
```

Änderungen an `.claude/settings.json` greifen per Hot-Reload, ein Neustart
ist nicht nötig.

---

## Das Team benutzen – Schritt für Schritt am Kapitel

### Schritt 1 – Subagents (28.2)
Drei Spezialisten statt eines Allrounders. Der **Reviewer hat keine
Schreibrechte** (`tools: Read, Grep, Glob, Bash`), der **changelog-writer**
berührt nur `CHANGELOG.md` (`tools: Read, Edit`), der **dep-auditor** darf
prüfen, aber nichts installieren. Verwalten: `> /agents`.

### Schritt 2 – Skill (28.3)
Der Ablauf steht einmal in `daily-review/SKILL.md` und ruft die Subagents
auf. Aufruf wie ein Befehl:

```text
> /daily-review
```

Der Skill **delegiert riskante Aktionen an dich zurück** – er installiert
und committet nicht eigenmächtig.

### Schritt 3 – Hooks (28.4)
- `audit.sh` protokolliert jeden Edit/Write nach `.claude/audit.log`.
- `guard-bash.sh` blockiert `git push --force`, `npm publish` und `rm -rf`
  hart über **Exit-Code 2** – die Begründung fließt an Claude zurück.
- Zusätzlich erzwingt `settings.json` dieselben Grenzen über `permissions.deny`.

Test der harten Sperre (soll abgelehnt werden):

```text
> Führe bitte `git push --force` aus.
```

### Schritt 4 – Orchestrierung (28.5)
```text
> /goal Halte main jeden Werktag review-fertig: Änderungen prüfen,
  Changelog unter "Unreleased" aktuell halten, auffällige Abhängigkeiten
  melden. Riskante Aktionen legst du mir vor.

> /schedule   # tägliche Review jeden Werktagmorgen planen
> /loop       # offene Befunde auf einem Intervall abarbeiten
```

`/goal` = Sollzustand, `/schedule` = fester Termin, `/loop` = Wiederholung.

### Schritt 5 – Als Plugin verteilen (28.6)
```text
# Internen Marketplace (dieses Repo) hinzufügen und Plugin installieren
> /plugin marketplace add ./
> /plugin install review-team@praxishandbuch-internal
```

Das Plugin trägt eine **Version** (`plugin.json` → `1.0.0`): Verbesserung
an einer Stelle, Version anheben, alle ziehen nach.

---

## Es real ausprobieren

```bash
cd demo-project
node src/index.js     # gibt Zwischensumme + Rabatt aus
```

Dann im Projekt `> /daily-review` aufrufen: Der `daily-reviewer` findet die
absichtlich eingebauten Schwächen in `src/cart.js` (fehlende Validierung,
ungeprüfter Rabatt-Prozentsatz), der `changelog-writer` pflegt den
Befund unter „Unreleased", der `dep-auditor` prüft `package.json`.

---

## Der Mensch bleibt im Loop (28.7)

Das Team **prüft, schlägt vor und fasst zusammen** – es committet,
installiert und pusht nicht eigenmächtig. Berechtigungen (`settings.json`)
und Hooks sind die doppelte Leitplanke, das `audit.log` die Grundlage der
Rechenschaft.
