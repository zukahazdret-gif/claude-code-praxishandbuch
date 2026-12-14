# Changelog

Alle relevanten Änderungen seit Drucklegung – chronologisch, mit Bezug zur betroffenen Buchstelle. Format angelehnt an [Keep a Changelog](https://keepachangelog.com/de/).

> **Bei Abweichungen zwischen Buch und Repository ist das Repository die aktuellere Quelle.**

## [1.1.0] – 2026-12-14

Abgleich mit der überarbeiteten Buchausgabe vom 14.12.2026 (Claude Code 2.1.346, Modelle Opus 5.5, Sonnet 5.5, Haiku 5.5 und Fable 5.2).

### Buch: Kapitel und Anhänge
- Kapitel 1: neue Modellreihe, Auto-Modus als Startmodus, Installation ohne Node.js und AGENTS.md ergänzt.
- Kapitel 2: Modelltabelle auf Opus 5.5, Sonnet 5.5, Haiku 5.5 und Fable 5.2 umgestellt, alle mit 1 Mio. Token Kontext.
- Kapitel 2: `medium` ist der Standard-Effort in Claude Code, Ultracode ist ein eigener Schalter in `/effort`.
- Kapitel 2: Übersicht der Pläne mit Usage Credits, Fast Mode für Fable 5.2 und Opus 5.5.
- Kapitel 2: Abschaltdaten der Vorgängermodelle ergänzt.
- Kapitel 3: nativer Installer als empfohlener Weg, Homebrew und WinGet als Alternativen, npm nur noch als Nebenweg.
- Kapitel 3: `claude auth login`, `/doctor` als Setup-Check mit Behebung, `/changelog` statt `/release-notes`, `--safe-mode` und Update-Kanäle.
- Kapitel 4: vier Genehmigungs-Modi mit Start im Auto-Modus, `/tui fullscreen`, `/usage` als Hauptbefehl für Kosten und Limits.
- Kapitel 5: Plan freigeben und im Auto-Modus umsetzen statt im Accept-Edits-Modus.
- Kapitel 6: Hinweise zu Werkzeugen und Subagents auf die heutigen Modelle umgestellt, `temperature` und `top_p` seit Opus 4.7 entfernt.
- Kapitel 7: AGENTS.md, Ablageort der Auto-Memory-Notizen, Leerlauf-Verdichtung und `/doctor prompt-audit`.
- Kapitel 8: Auto-Compact-Schwelle und `/autocompact`, Cache-Preise, Task Budgets nur in der API, Werkzeugsuche als Standard.
- Kapitel 9: `/ultraplan` entfernt, Ersatz über Plan-Modus und Cloud-Sitzung, Grenzen der Checkpoints.
- Kapitel 10: Auto-Modus als Startmodus mit den sechs Berechtigungsmodi, Regelschreibweise mit Leerzeichen, Sandbox nur für Shell-Befehle.
- Kapitel 11: `/review` und `/ultrareview` als Zweitnamen von `/code-review`, neu `/ship` und `/steward`, `git push` im Auto-Modus absichern.
- Kapitel 12: VS-Code-Erweiterung ohne Beta-Hinweis und mit Start im Auto-Modus, JetBrains-Plugin, Devin Desktop.
- Kapitel 13: `allowed-tools` gibt frei und sperrt nichts, Argumente ab `$0`, `/skill-doctor`.
- Kapitel 14: fünf Hook-Arten, neue Ereignisse und `"onFailure": "block"`.
- Kapitel 15: HTTP empfohlen und SSE veraltet, `--` vor dem Startbefehl, `claude mcp login`, Werkzeugsuche als Standard.
- Kapitel 16: Mods, `/plugin install <name>@<marketplace>`, Manifest unter `.claude-plugin/plugin.json`, neue Marketplace-Quellen.
- Kapitel 17: `/agents`-Assistent entfernt, Subagents laufen im Hintergrund, `/subtask` und neues `/fork`.
- Kapitel 18: Workflows als JavaScript-Skript, Ultracode als Schalter, Loops bis 30 Tage, geplante Aufgaben statt Routinen.
- Kapitel 19 bis 23: Cloud, Agent SDK, API, Managed Agents und Unternehmenseinsatz auf Stand 2.1.346 gebracht.
- Kapitel 24: Start im Auto-Modus, Weg in den Plan-Modus und Wahl bei der Freigabe beschrieben.
- Kapitel 25: Haiku 5.5 und Sonnet 5.5 benannt, strukturierte Ausgabe über `output_config.format`.
- Kapitel 26: Weg in den Plan-Modus, Grenzen von Rewind, `/code-review` meldet nur Fehler, `git push` im Auto-Modus sperren.
- Kapitel 27: `/dataviz`, lokale geplante Aufgabe statt `/schedule` für Daten auf dem eigenen Rechner.
- Kapitel 28: Guard-Hook mit `Bash|PowerShell` und `"onFailure": "block"`, prüfbares `/goal`-Beispiel, `/schedule` als Cloud-Aufgabe, Plugin-Manifest unter `.claude-plugin/`.
- Anhang A: Befehlsreferenz auf Stand 2.1.346 mit vielen neuen Befehlen, `/ultraplan` entfernt, Zweitnamen ergänzt.
- Anhang B: Vorlagen mit Exit-Code 2, `"onFailure": "block"`, `${CLAUDE_PROJECT_DIR}`, `${API_KEY}`, Regel zu `--env` und AGENTS.md.
- Anhang C: Fehlerbilder auf die 5.5-Reihe umgestellt, `/doctor` mit Behebung, `/changelog`.
- Anhang D: Glossar um AGENTS.md, Artifact, Auto-Modus, Cloud-Sitzung, Fork-Subagent, Hintergrundsitzung, Mods und Usage Credits ergänzt.
- Anhang E: Modell- und Effort-Tabellen auf Stand 14.12.2026, Abschaltdaten ergänzt.

### Repository: Dateien
- `README.md`: Taschenbuch der 2. Auflage ergänzt, Stand-Zeile erneuert.
- `referenz/befehlsreferenz.md`: Befehle und Beschreibungen aus Anhang A übernommen, `/ultraplan` entfernt, Stand-Zeile erneuert.
- `vorlagen/settings.json`: Skriptpfade über `"${CLAUDE_PROJECT_DIR}"`, `"onFailure": "block"` beim `PreToolUse`-Hook.
- `vorlagen/scripts/guard-bash.sh`: sperrt mit Exit-Code 2 statt 1, Kommentar zum Exit-Code berichtigt.
- `vorlagen/.mcp.json`: `"API_KEY": "${API_KEY}"` statt Platzhaltertext.
- `vorlagen/skills/changelog-eintrag/SKILL.md`: `Bash(git log *)` und `model: claude-sonnet-5-5`.
- `vorlagen/README.md`: Regel zu `--env`, Exit-Code 2, `${CLAUDE_PROJECT_DIR}` und AGENTS.md ergänzt.
- `projekte/25-mcp-n8n/workflows/anfrage-triage.json`: Modelle `claude-haiku-5-5` und `claude-sonnet-5-5`, Schema über `output_config.format` statt vorbefüllter Antwort.
- `projekte/25-mcp-n8n/README.md`: Modellnamen und Hinweis zur strukturierten Ausgabe angepasst.
- `projekte/26-legacy-refactor/README.md`: Weg in den Plan-Modus, Grenzen von Rewind, heutige Rolle von `/code-review` und `/security-review`.
- `projekte/27-daten-dashboard/README.md`: lokale geplante Aufgabe in der Desktop-App statt `/schedule`.
- `projekte/27-daten-dashboard/validate.py`: Kommentar ohne `/schedule`.
- `projekte/28-agenten-team/.claude/settings.json`: Matcher `Bash|PowerShell`, `"onFailure": "block"`, Sperrregeln für PowerShell, `git push`-Sperre herausgenommen.
- `projekte/28-agenten-team/.claude/settings.local.json.example`: neu, sperrt `git push` nur auf dem eigenen Rechner.
- `projekte/28-agenten-team/.gitignore`: `.claude/settings.local.json` wird nicht eingecheckt.
- `projekte/28-agenten-team/.claude/hooks/guard-bash.sh`: sperrt auch `Remove-Item` mit `-Recurse`.
- `projekte/28-agenten-team/review-team-plugin/hooks/guard-bash.sh`: sperrt auch `Remove-Item` mit `-Recurse`.
- `projekte/28-agenten-team/review-team-plugin/hooks/hooks.json`: Matcher `Bash|PowerShell`, `"onFailure": "block"`, Pfade in Anführungszeichen.
- `projekte/28-agenten-team/review-team-plugin/plugin.json`: nach `review-team-plugin/.claude-plugin/plugin.json` verschoben.
- `projekte/28-agenten-team/README.md`: nativer Installer, Hinweis zu `/agents`, neues `/goal`-Beispiel, `/schedule` als Cloud-Aufgabe, Prüfung mit `claude plugin validate`.

## [1.0.0] – 2026-06-25

### Hinzugefügt
- Erste Veröffentlichung des Begleit-Repositorys zu „Claude Code – Das Praxishandbuch".
- `projekte/` – lauffähiger Code aller fünf Praxisprojekte (Kapitel 24–28):
  - `24-saas-web-app/` · `25-mcp-n8n/` · `26-legacy-refactor/` · `27-daten-dashboard/` · `28-agenten-team/`
- `vorlagen/` – Vorlagen aus Anhang B (SKILL.md, Hooks/`settings.json`, MCP-Konfiguration, `CLAUDE.md`).
- `referenz/befehlsreferenz.md` – gruppierte Slash-Befehl-Referenz aus Anhang A (Stand 2026).

### Hinweis
- Claude Code entwickelt sich schnell. Maßgeblich für Befehle ist immer `/help` in deiner installierten Version; diese Referenz hält den Stand 2026 fest.

<!--
Vorlage für künftige Einträge:

## [Update] JJJJ-MM-TT
### Geändert
- Anhang A: Option <…> ersetzt durch <…>; Beispiele aktualisiert.
### Hinweis
- Kapitel 15: betrifft die MCP-Transport-Auswahl; Vorlage in vorlagen/ entsprechend angepasst.
-->
