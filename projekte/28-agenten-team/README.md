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
│   │   ├── guard-bash.sh          # harte Sperre (Exit 2) für push --force / publish / rm -rf / Remove-Item -Recurse
│   │   └── audit.sh               # Audit-Log nach jedem Edit/Write
│   ├── settings.json              # Hooks + Permissions (allow/deny)
│   └── settings.local.json.example # Vorlage: git push nur auf deinem Rechner sperren
├── demo-project/                  # kleines Zielprojekt zum Ausprobieren
│   ├── package.json
│   ├── CHANGELOG.md
│   └── src/{index.js, cart.js}
├── review-team-plugin/            # alles als versioniertes Plugin gebündelt
│   ├── .claude-plugin/plugin.json # Manifest: Name, Version, Beschreibung
│   ├── agents/  skills/  hooks/(+ hooks.json)
└── .claude-plugin/marketplace.json # interner Marketplace
```

---

## Voraussetzungen

- **Claude Code** installiert, am besten über den nativen Installer (Kapitel 3):
  `curl -fsSL https://claude.ai/install.sh | bash` (macOS, Linux, WSL) oder
  `irm https://claude.ai/install.ps1 | iex` (Windows PowerShell).
- **git**, **node** und für die Hooks **bash** + **jq** im PATH
  (unter Windows liefert Git Bash beides; `jq` ggf. nachinstallieren).
- Der Guard-Hook ist mit `"onFailure": "block"` eingetragen. Fehlt bash, startet
  das Skript nicht, und Claude Code sperrt jeden Shell-Befehl. Fehlt `jq`, findet
  das Skript keinen Befehl und sperrt nichts. Prüfe deshalb vorher `jq --version`.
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
> @            # die Auswahl zeigt daily-reviewer, changelog-writer, dep-auditor
> /hooks       # zeigt PreToolUse(Bash|PowerShell) und PostToolUse(Edit|Write)
```

Änderungen an `.claude/settings.json` greifen per Hot-Reload, ein Neustart
ist nicht nötig.

---

## Das Team benutzen – Schritt für Schritt am Kapitel

### Schritt 1 – Subagents (28.2)
Drei Spezialisten statt eines Allrounders. Der **Reviewer hat keine
Schreibrechte** (`tools: Read, Grep, Glob, Bash`), der **changelog-writer**
berührt nur `CHANGELOG.md` (`tools: Read, Edit`), der **dep-auditor** darf
prüfen, aber nichts installieren. Den Assistenten hinter `/agents` gibt es
seit Version 2.1.198 nicht mehr: Du bearbeitest die Dateien in
`.claude/agents/` direkt oder bittest Claude darum. Subagents laufen im
Hintergrund, `/tasks` listet die laufenden und die erledigten.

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
- `guard-bash.sh` blockiert `git push --force`, `npm publish`, `rm -rf` und
  `Remove-Item -Recurse` hart über **Exit-Code 2**. Die Begründung fließt an
  Claude zurück.
- Der Matcher `Bash|PowerShell` erfasst auch das PowerShell-Werkzeug, mit dem
  Claude Code unter Windows Befehle ausführt. Mit `"onFailure": "block"` bleibt
  der Befehl auch dann gesperrt, wenn das Skript nicht startet oder abstürzt.
- Zusätzlich sperrt `settings.json` über `permissions.deny` die Befehle
  `npm publish`, `npm install` und `rm` (unter PowerShell `Remove-Item`).
- Den gewöhnlichen `git push` sperrt die gemeinsame `settings.json` bewusst nicht,
  weil die Regel dort auch den geplanten Cloud-Lauf aus Schritt 4 am Pushen auf
  seinen `claude/`-Branch hindern würde: Soll das Team auf deinem Rechner nicht
  pushen, kopierst du `.claude/settings.local.json.example` nach
  `.claude/settings.local.json`.

Test der harten Sperre (soll abgelehnt werden):

```text
> Führe bitte `git push --force` aus.
```

### Schritt 4 – Orchestrierung (28.5)
```text
> /goal Der heutige Stand von main ist review-fertig: /daily-review
  ist durchgelaufen, CHANGELOG.md führt unter "Unreleased" jede
  nutzerrelevante Änderung, und kein [BLOCKER] ist offen.

> /schedule   # geplante Cloud-Aufgabe: tägliche Review jeden Werktagmorgen
> /loop       # offene Befunde auf einem Intervall abarbeiten
```

`/goal` = Sollzustand, `/schedule` = fester Termin, `/loop` = Wiederholung.

- `/goal` gilt für die laufende Sitzung. Nach jedem Schritt prüft ein kleines,
  schnelles Modell, ob die Bedingung erfüllt ist. Formuliere deshalb einen
  Endzustand, der sich im Gespräch nachprüfen lässt.
- `/loop` läuft nur, solange die Sitzung offen ist, und endet spätestens nach
  30 Tagen.
- `/schedule` legt seit Version 2.1.332 eine geplante Cloud-Aufgabe an
  (*cloud scheduled task*, früher „Routine"). Sie läuft in der Cloud von
  Anthropic auf einem frischen Klon deines GitHub-Repositorys, höchstens einmal
  pro Stunde, und sieht keine lokalen Dateien. Subagents, Skill und Hooks müssen
  deshalb unter `.claude/` eingecheckt sein. Änderungen pusht Claude dort auf
  einen Branch mit dem Präfix `claude/`.

### Schritt 5 – Als Plugin verteilen (28.6)
```text
# Internen Marketplace (dieses Repo) hinzufügen und Plugin installieren
> /plugin marketplace add ./
> /plugin install review-team@praxishandbuch-internal
```

Das Plugin trägt eine **Version** (`.claude-plugin/plugin.json` → `1.0.0`):
Verbesserung an einer Stelle, Version anheben, alle ziehen nach. Das Manifest
liegt im Unterordner `.claude-plugin/`, alle anderen Ordner bleiben auf der
obersten Ebene des Plugins. Vor dem Verteilen prüfst du den Aufbau:

```bash
claude plugin validate ./review-team-plugin
```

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
