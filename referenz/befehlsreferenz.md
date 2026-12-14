# Befehlsreferenz – Alle Slash-Befehle im Überblick (Anhang A)

Nachschlagewerk, nicht zum Durchlesen am Stück. Such dir die Gruppe, die zu deiner Situation passt. Aliasse stehen in Klammern.

> **Maßgeblich ist immer das, was `/help` in *deiner* Version anzeigt.** Diese Referenz hält den Stand vom 14. Dezember 2026 fest (Claude Code 2.1.346) und wird hier über das [CHANGELOG.md](../CHANGELOG.md) aktuell gehalten. Tippst du im Prompt nur `/`, blendet Claude Code eine durchsuchbare Liste mit Kurzbeschreibungen ein.

## A.1 Workflow & Arbeiten

| Befehl | Kurzbeschreibung |
|---|---|
| `/init` | Legt eine `CLAUDE.md` an bzw. aktualisiert sie mit einer Projektdokumentation – idealer erster Schritt in einem neuen Repository (Kap. 7). |
| `/plan` | Schaltet in den Plan-Modus: Claude recherchiert schreibgeschützt und legt einen Plan vor, bevor es etwas ändert (Kap. 9). |
| `/model` | Wechselt das Modell und speichert es als Standard für neue Sitzungen (z. B. `opus`, `sonnet`, `haiku`, `fable`). In der Auswahl gilt die Taste `s` nur für die laufende Sitzung (Kap. 2). |
| `/effort` | Stellt die Effort-Stufe (`low` bis `max`) ein und steuert, wie gründlich Claude nachdenkt. Mit `/effort ultracode` schaltest du Ultracode für die Sitzung ein (Kap. 2 und 18). |
| `/fast` | Schaltet den Fast Mode (Schnellmodus) ein oder aus. Mit einem Abo läuft er nur über Usage Credits (Kap. 2). |
| `/advisor` | Schaltet den Advisor ein oder aus: Ein zweites, stärkeres Modell berät an Schlüsselstellen. Noch experimentell. |
| `/context` | Zeigt, wie der aktuelle Kontext belegt ist und wie viel Spielraum bleibt (Kap. 8). |
| `/compact` | Fasst den bisherigen Verlauf zusammen und gibt Kontext frei, ohne die Sitzung zu beenden (Kap. 8). |
| `/autocompact` | Legt fest, ab welcher Füllung Claude Code den Kontext von selbst verdichtet, z. B. `/autocompact 500k` oder `/autocompact auto` (Kap. 8). |
| `/clear` (`/reset`, `/new`) | Leert den Gesprächskontext und beginnt frisch. |
| `/resume` (`/continue`) | Nimmt eine frühere Sitzung wieder auf. |
| `/cd` | Verlegt die Sitzung in einen anderen Ordner. Das Gespräch bleibt erhalten. |
| `/branch` | Zweigt von der aktuellen Arbeit ab, um einen alternativen Weg zu verfolgen (Kap. 11). |
| `/diff` | Zeigt die offenen Änderungen im Arbeitsordner, auch das, was Claude bisher geändert hat. Im Vollbild steht dafür ein Feld neben dem Gespräch. |
| `/code-review` (`/review`) | Prüft die offenen Änderungen oder einen Pull Request auf Fehler, z. B. `/code-review 1234`. Mit `--fix` übernimmt Claude die Funde. Zum Aufräumen nimmst du `/simplify` (Kap. 11). |
| `/security-review` | Sicherheitsprüfung der ausstehenden Änderungen (Kap. 10). |
| `/rewind` (`/checkpoint`, `/undo`) | Springt zu einem früheren Checkpoint zurück (Kap. 9). |
| `/simplify` | Überarbeitet geänderten Code auf Vereinfachung und Wiederverwendung. |
| `/verify` | Verifiziert durch Ausführen, dass eine Änderung tatsächlich das Gewünschte tut. |
| `/run` | Startet die App des Projekts, um eine Änderung in Aktion zu sehen. `/run-skill-generator` bringt Claude bei, wie deine App gebaut und gestartet wird. |
| `/debug` | Schaltet das Debug-Protokoll der Sitzung ein und hilft, einen Fehler anhand des Protokolls einzugrenzen. |
| `/dataviz` | Skill mit Gestaltungsregeln für Diagramme und Dashboards. |
| `/ship` | Committet und pusht deine Arbeit, öffnet einen Pull Request auf GitHub, prüft die Änderung und behält den PR im Blick. `/steward` beobachtet einen offenen PR ohne die Prüfung davor. |

## A.2 Verwaltung & Konfiguration

| Befehl | Kurzbeschreibung |
|---|---|
| `/agents` | Zeigt nur noch einen Hinweis. Der frühere Assistent ist seit v2.1.198 entfernt: Subagents legst du an, indem du Claude darum bittest oder die Dateien in `.claude/agents/` bearbeitest (Kap. 17). |
| `/mcp` | Verwaltet die Verbindungen zu MCP-Servern samt Anmeldung. `/mcp reconnect all` verbindet alle fehlgeschlagenen Server neu (Kap. 15). |
| `/hooks` | Zeigt die eingerichteten Hooks in einer Liste, nach Ereignis geordnet (Kap. 14). |
| `/permissions` (`/allowed-tools`) | Verwaltet die Regeln: was Claude ohne Rückfrage darf, wo es fragen muss und was gesperrt ist. Der Tab „Auto mode" zeigt die Regeln des Auto-Modus (Kap. 10). |
| `/auto-mode-setup` | Führt durch die Einrichtung des Auto-Modus für deine Umgebung und speichert das Ergebnis in deinen Benutzereinstellungen (Kap. 10). |
| `/fewer-permission-prompts` | Skill: sucht in deinen Sitzungen häufige, nur lesende Aufrufe und trägt sie als Erlaubnisliste in `.claude/settings.json` ein. |
| `/plugin` | Installiert und verwaltet Plugins aus Marktplätzen. Unterbefehle wie `/plugin list` oder `/plugin install <git-adresse>` wirken direkt (Kap. 16). |
| `/plugin-authoring` | Lädt die Anleitung, mit der Claude einen Mod schreibt, also ein Plugin, das Claude Code selbst verändert (Kap. 16). |
| `/skills` | Listet die verfügbaren Skills. Hier stellst du auch ein, welche Skills Claude und das `/`-Menü sehen (Kap. 13). |
| `/skill-doctor` | Zeigt, was jeder Skill an Kontext kostet und wie oft er genutzt wird. So findest du Skills zum Abschalten. |
| `/memory` | Bearbeitet die Memory- bzw. `CLAUDE.md`-Dateien (Kap. 7). |
| `/config` (`/settings`) | Öffnet die Einstellungen. Mit `/config key=value` setzt du eine Einstellung direkt, z. B. `/config theme=dark` (Kap. 3 und 4). |
| `/update-config` | Skill: Du beschreibst eine Änderung, etwa eine Erlaubnis oder einen Hook, und Claude trägt sie in die passende `settings.json` ein. |
| `/import` | Übernimmt die Konfiguration aus Codex, Gemini CLI oder Cursor: Anweisungsdateien, MCP-Server, Befehle, Subagents und Skills. |
| `/output-style` | Listet die Ausgabestile und wechselt den Stil, z. B. `/output-style concise`. |
| `/statusline` | Konfiguriert die Statuszeile im Terminal. |
| `/keybindings` | Passt die Tastenkürzel an. |
| `/terminal-setup` | Richtet Shift+Enter für Zeilenumbrüche ein, etwa in VS Code, Cursor oder Devin Desktop (früher Windsurf). |
| `/reload-skills` | Lädt Skills neu, ohne die Sitzung neu zu starten. |
| `/reload-plugins` | Lädt Plugins neu. |
| `/sandbox` | Steuert die abgeschottete Ausführung in einer Sandbox (Kap. 10). |

## A.3 Parallelität & Hintergrund

| Befehl | Kurzbeschreibung |
|---|---|
| `/background` (`/bg`) | Löst die ganze Sitzung vom Terminal. Sie läuft als Hintergrundsitzung weiter, du beobachtest sie mit `claude agents`. |
| `/tasks` (`/bashes`) | Zeigt und verwaltet die Hintergrundarbeit der Sitzung, auch erledigte Subagents. |
| `/batch` | Skill für große Umbauten: zerlegt die Arbeit in 5 bis 30 unabhängige Teile und lässt je einen Subagenten in einem eigenen Worktree daran arbeiten. |
| `/fork` | Kopiert das Gespräch in eine neue Hintergrundsitzung, du arbeitest hier weiter. Das gilt seit v2.1.212. Den früheren Fork-Subagenten startest du jetzt mit `/subtask` (Kap. 17). |
| `/subtask` | Startet einen Fork-Subagenten: Er erbt das ganze Gespräch, arbeitet im Hintergrund und meldet sein Ergebnis in dieses Gespräch zurück (Kap. 17). |
| `/list-agents` (`/peers`) | Listet Subagents, Teamkollegen und andere Sitzungen, denen Claude eine Nachricht schicken kann. |
| `/goal` | Setzt ein Ziel: Claude arbeitet über mehrere Runden weiter, bis die Bedingung erfüllt ist. `/goal clear` beendet das Ziel (Kap. 18). |
| `/workflows` | Öffnet die Ansicht der Workflows: laufende und fertige Workflows beobachten, anhalten, fortsetzen oder speichern (Kap. 18). |
| `/deep-research` | Workflow: sucht zu einer Frage im Web, prüft die Quellen gegeneinander und schreibt einen Bericht mit Belegen. |
| `/stop` | Stoppt die Hintergrundsitzung, an die du angehängt bist. Protokoll und Worktree bleiben erhalten. |
| `/loop` (`/proactive`) | Lässt einen Prompt in Abständen immer wieder laufen, solange die Sitzung offen ist, z. B. `/loop 5m prüfe den Deploy` (Kap. 18). |

## A.4 Plattform-Übergänge

| Befehl | Kurzbeschreibung |
|---|---|
| `/desktop` (`/app`) | Setzt die aktuelle Sitzung in der Desktop-App fort (Kap. 19). |
| `/mobile` (`/ios`, `/android`) | Zeigt einen QR-Code zum Laden der Claude-App für das Handy (Kap. 19). |
| `/teleport` (`/tp`) | Holt eine Cloud-Sitzung in dein Terminal. |
| `/remote-control` (`/rc`) | Gibt die laufende Sitzung für Remote Control frei. Du steuerst sie dann von claude.ai oder aus der Handy-App. |
| `/ide` | Verbindet mit der IDE (VS Code, JetBrains; Kap. 12). |
| `/remote-env` | Wählt die Standard-Umgebung für Cloud-Sitzungen, die du aus dem Terminal startest. |

## A.5 Cloud & Remote

| Befehl | Kurzbeschreibung |
|---|---|
| `/autofix-pr` | Behebt einen Pull Request automatisch in der Cloud. |
| `/code-review ultra` (`/ultrareview`) | Tiefes Review mit mehreren Agenten in der Cloud. Auf Pro, Max und Ultra sind 3 Läufe frei, danach kostet es Usage Credits. |
| `/web-setup` | Verbindet dein GitHub-Konto mit den Cloud-Sitzungen. |
| `/schedule` (`/routines`) | Legt geplante Cloud-Aufgaben an und verwaltet sie, einmalig oder wiederkehrend. Früher hießen sie Routinen (Kap. 18 und 19). |
| `/artifacts` | Listet deine Artifacts, also Seiten, die Claude Code auf claude.ai veröffentlicht hat. Du kannst sie öffnen oder an die Sitzung hängen. |
| `/design` | Skill: entwirft Oberflächen, Abläufe oder Poster als Artifact. `/design-sync` veröffentlicht das Design-System deines Repositorys. |
| `/slides` | Skill: erstellt aus deiner Vorgabe eine Präsentation als Artifact. |
| `/whiteboard` | Skill: erstellt ein Whiteboard als Artifact. `/motion` für Animationen gibt es nur in der Desktop-App und in Cloud-Sitzungen (Team, Enterprise). |
| `/claude-approvals` | Skill: bearbeitet und erklärt eine Richtlinie für Claude Approvals (ab v2.1.331). |
| `/eval-builder` | Skill: testet `/code-review` an früheren Fehlern deines Repositorys (ab v2.1.346). |

`/ultraplan` gibt es nicht mehr, es wurde mit v2.1.222 entfernt. Nimm stattdessen den Plan-Modus mit `/plan`.

## A.6 Integrationen

| Befehl | Kurzbeschreibung |
|---|---|
| `/install-github-app` | Installiert die GitHub-App-Integration (Kap. 11). |
| `/install-slack-app` | Installiert die Slack-Integration. |
| `/chrome` | Verbindet mit dem Browser (Claude in Chrome; Kap. 15). |
| `/claude-api` | Skill: lädt Referenzmaterial zur Claude API und zu Managed Agents, passend zur Sprache deines Projekts (Kap. 21 und 22). |
| `/mcp__server__prompt` | Ruft einen von einem MCP-Server bereitgestellten Prompt auf. |

Das letzte Muster ist ein Schema: Ein Server namens `linear` mit einem Prompt `create_issue` wird als `/mcp__linear__create_issue` aufgerufen. Im `/`-Menü steht derselbe Prompt als `/linear:create_issue (MCP)`.

## A.7 Hilfe, Diagnose & Kosten

| Befehl | Kurzbeschreibung |
|---|---|
| `/help` | Zeigt die in deiner Version verfügbaren Befehle. |
| `/doctor` (`/checkup`) | Prüft Installation, Einstellungen und `CLAUDE.md` und behebt Probleme nach deiner Bestätigung. `/doctor prompt-audit` prüft deine Anweisungen auf Formulierungen für alte Modelle (Kap. 3, Anhang C). |
| `/status` | Zeigt den aktuellen Sitzungs- und Anmeldestatus. |
| `/heapdump` | Erstellt einen Speicherauszug zur Fehlerdiagnose. |
| `/feedback` | Sendet Rückmeldung an Anthropic. |
| `/bug` (`/share`) | Meldet einen Fehler oder teilt das Gespräch. Du bestimmst, wie viel Verlauf mitgeht. |
| `/export` | Exportiert den Gesprächsverlauf. |
| `/copy` | Kopiert Inhalt (z. B. die letzte Antwort) in die Zwischenablage. |
| `/usage` (`/cost`, `/stats`) | Zeigt die Kosten der Sitzung, die Limits deines Plans und Statistiken (Kap. 2 und 8). |
| `/usage-credits` | Öffnet die Einstellungen für Usage Credits. Das ist zusätzliches Guthaben, mit dem du über das Limit deines Plans hinaus arbeitest. |
| `/rate-limit-options` | Zeigt, wie du bei erreichtem Limit weiterarbeitest: warten, Usage Credits zuschalten oder den Plan wechseln. |
| `/changelog` (`/release-notes`) | Zeigt die Versionshinweise aller Versionen, durchsuchbar (ab v2.1.345). |
| `/login` · `/logout` | Anmelden bzw. abmelden. |
| `/access` | Zeigt die Prüfprogramme, in denen dein Konto ist, etwa das Cyber Verification Program. |
| `/privacy-settings` | Zeigt deine Datenschutz-Einstellungen und ändert sie (nur Pro, Max und Ultra). |
| `/upgrade` | Öffnet die Seite für den Wechsel auf einen höheren Plan. |
| `/restart` (`/update`) | Startet Claude Code neu und setzt die Sitzung fort, etwa nach einem Update. Nur bei nativer Installation auf macOS oder Linux, mit Pro, Max oder Ultra. |
| `/passes` | Verschenkt eine Gratiswoche Claude Code an Freunde. Nur sichtbar, wenn dein Konto dafür freigeschaltet ist. |
| `/voice` | Aktiviert die Spracheingabe. |
| `/theme` · `/color` · `/tui` | Wählt das Farbschema der Oberfläche (`/theme`) und setzt die Farbe der Eingabezeile für die laufende Sitzung (`/color`). `/tui` wechselt die Darstellung im Terminal: `/tui fullscreen` für das Vollbild, `/tui classic` für die klassische Ansicht. |
| `/focus` | Schaltet die Fokus-Ansicht um: Sie zeigt nur deinen letzten Prompt, eine Zeile je Werkzeugaufruf und die Schlussantwort. |
| `/recap` | Fasst die bisherige Sitzung in einer Zeile zusammen. |
| `/rename` | Benennt die aktuelle Sitzung um. |
| `/btw` | Stellt eine Nebenfrage zur laufenden Sitzung, ohne dass sie im Gesprächsverlauf landet. |
| `/add-dir` | Fügt ein weiteres Verzeichnis zum Arbeitsbereich hinzu (Kap. 4). |
| `/exit` (`/quit`) | Beendet Claude Code. In einer angehängten Hintergrundsitzung trennst du dich nur, die Sitzung läuft weiter. |
| `/setup-bedrock` · `/setup-vertex` | Nutzung über Amazon Bedrock bzw. Google Vertex AI einrichten (Kap. 23). |
| `/insights` | Erstellt einen HTML-Bericht über deine letzten Sitzungen: Projekte, Arbeitsweise, Stolperstellen und Funktionen zum Ausprobieren. |
| `/team-onboarding` | Erstellt aus deiner Nutzung der letzten 30 Tage eine Einstiegsanleitung für neue Teammitglieder (Kap. 23). |
| `/powerup` | Stellt Funktionen von Claude Code in kurzen interaktiven Lektionen vor. |

---

### Gut zu wissen
- **Aliasse** (in Klammern) sind nur Schreibvarianten desselben Befehls.
- **Verfügbarkeit** hängt von Version, Plattform (Terminal, IDE, Web, Mobile) und Plan ab.
- **MCP-Prompts** erscheinen dynamisch als `/mcp__<server>__<prompt>` und stammen aus deinen angebundenen Servern, nicht aus dem Kern. Im `/`-Menü stehen sie als `/<server>:<prompt> (MCP)`.

*Stand: 14.12.2026, Claude Code 2.1.346, Modelle Opus 5.5, Sonnet 5.5, Haiku 5.5 und Fable 5.2.*
