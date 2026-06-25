# Befehlsreferenz – Alle Slash-Befehle im Überblick (Anhang A)

Nachschlagewerk, nicht zum Durchlesen am Stück. Such dir die Gruppe, die zu deiner Situation passt. Aliasse stehen in Klammern.

> **Maßgeblich ist immer das, was `/help` in *deiner* Version anzeigt.** Diese Referenz hält den Stand 2026 fest und wird hier über das [CHANGELOG.md](../CHANGELOG.md) aktuell gehalten. Tippst du im Prompt nur `/`, blendet Claude Code eine durchsuchbare Liste mit Kurzbeschreibungen ein.

## A.1 Workflow & Arbeiten

| Befehl | Kurzbeschreibung |
|---|---|
| `/init` | Legt eine `CLAUDE.md` an bzw. aktualisiert sie – idealer erster Schritt in einem neuen Repository (Kap. 7). |
| `/plan` | Plan-Modus: Claude recherchiert schreibgeschützt und legt einen Plan vor, bevor es etwas ändert (Kap. 9). |
| `/model` | Wechselt das aktive Modell für die Sitzung (Opus, Sonnet, Haiku; Kap. 2). |
| `/effort` | Stellt die Effort-Stufe (`low` bis `max`) ein (Kap. 2). |
| `/context` | Zeigt die Kontext-Belegung und den verbleibenden Spielraum (Kap. 8). |
| `/compact` | Fasst den Verlauf zusammen und gibt Kontext frei, ohne die Sitzung zu beenden (Kap. 8). |
| `/clear` | Leert den Gesprächskontext und beginnt frisch. |
| `/resume` | Nimmt eine frühere Sitzung wieder auf. |
| `/branch` | Zweigt von der aktuellen Arbeit ab, um einen Alternativweg zu verfolgen (Kap. 11). |
| `/diff` | Zeigt die aktuellen Änderungen im Diff-Format. |
| `/review` | Prüft die ausstehenden Änderungen bzw. einen Pull Request (Kap. 11). |
| `/code-review` | Code-Review der Änderungen auf Korrektheit und Vereinfachung. |
| `/security-review` | Sicherheitsprüfung der ausstehenden Änderungen (Kap. 10). |
| `/rewind` (`/checkpoint`, `/undo`) | Springt zu einem früheren Checkpoint zurück (Kap. 9). |
| `/simplify` | Überarbeitet geänderten Code auf Vereinfachung und Wiederverwendung. |
| `/verify` | Verifiziert durch Ausführen, dass eine Änderung das Gewünschte tut. |
| `/run` | Startet die App des Projekts, um eine Änderung in Aktion zu sehen. |
| `/debug` | Unterstützt beim Eingrenzen und Beheben eines Fehlers. |

## A.2 Verwaltung & Konfiguration

| Befehl | Kurzbeschreibung |
|---|---|
| `/agents` | Verwaltet Subagents – spezialisierte Unter-Agenten für Teilaufgaben (Kap. 17). |
| `/mcp` | Verwaltet die Verbindungen zu MCP-Servern (Kap. 15). |
| `/hooks` | Verwaltet Hooks – Automatik an festen Punkten im Ablauf (Kap. 14). |
| `/permissions` (`/allowed-tools`) | Steuert, welche Werkzeuge Claude ohne Rückfrage nutzen darf (Kap. 10). |
| `/plugin` | Installiert und verwaltet Plugins aus Marktplätzen (Kap. 16). |
| `/skills` | Verwaltet die verfügbaren Skills (Kap. 13). |
| `/memory` | Bearbeitet die Memory- bzw. `CLAUDE.md`-Dateien (Kap. 7). |
| `/config` | Öffnet die Konfiguration und Einstellungen (Kap. 3 und 4). |
| `/statusline` | Konfiguriert die Statuszeile im Terminal. |
| `/keybindings` | Passt die Tastenkürzel an. |
| `/reload-skills` | Lädt Skills neu, ohne die Sitzung neu zu starten. |
| `/reload-plugins` | Lädt Plugins neu. |
| `/sandbox` | Steuert die abgeschottete Ausführung in einer Sandbox (Kap. 10). |

## A.3 Parallelität & Hintergrund

| Befehl | Kurzbeschreibung |
|---|---|
| `/background` (`/bg`) | Schiebt einen laufenden Befehl in den Hintergrund. |
| `/tasks` (`/bashes`) | Zeigt und verwaltet laufende Hintergrundaufgaben und -prozesse. |
| `/batch` | Bündelt mehrere Aufgaben zur Stapelverarbeitung. |
| `/fork` | Teilt die Arbeit in parallele Stränge auf (Kap. 17). |
| `/goal` | Setzt ein übergeordnetes Ziel für einen autonomen Ablauf (Kap. 18). |
| `/workflows` | Verwaltet und startet definierte Workflows (Kap. 18). |
| `/stop` | Bricht die laufende Arbeit ab. |
| `/loop` (`/proactive`) | Lässt einen Befehl in wiederkehrenden Intervallen laufen (Kap. 18). |

## A.4 Plattform-Übergänge

| Befehl | Kurzbeschreibung |
|---|---|
| `/desktop` (`/app`) | Wechselt zur bzw. öffnet die Desktop-App (Kap. 19). |
| `/mobile` (`/ios`, `/android`) | Übergang zur bzw. Verbindung mit der Mobile-App (Kap. 19). |
| `/teleport` (`/tp`) | Überträgt die laufende Sitzung auf ein anderes Gerät. |
| `/remote-control` (`/rc`) | Steuert eine laufende Sitzung aus der Ferne. |
| `/ide` | Verbindet mit der IDE (VS Code, JetBrains; Kap. 12). |
| `/remote-env` | Verbindet mit einer entfernten Entwicklungsumgebung. |

## A.5 Cloud & Remote

| Befehl | Kurzbeschreibung |
|---|---|
| `/autofix-pr` | Behebt einen Pull Request automatisch in der Cloud. |
| `/ultraplan` | Tiefes, mehrstufiges Planen in der Cloud. |
| `/ultrareview` | Tiefes, mehrstufiges Review in der Cloud. |
| `/web-setup` | Richtet die Nutzung in der Web- bzw. Cloud-Umgebung ein. |
| `/schedule` (`/routines`) | Plant wiederkehrende, automatisch laufende Agenten (Kap. 18 und 19). |

## A.6 Integrationen

| Befehl | Kurzbeschreibung |
|---|---|
| `/install-github-app` | Installiert die GitHub-App-Integration (Kap. 11). |
| `/install-slack-app` | Installiert die Slack-Integration. |
| `/chrome` | Verbindet mit dem Browser (Claude in Chrome; Kap. 15). |
| `/mcp__server__prompt` | Ruft einen von einem MCP-Server bereitgestellten Prompt auf. |

Das letzte Muster ist ein Schema: Ein Server namens `linear` mit einem Prompt `create_issue` wird als `/mcp__linear__create_issue` aufgerufen.

## A.7 Hilfe, Diagnose & Kosten

| Befehl | Kurzbeschreibung |
|---|---|
| `/help` | Zeigt die in deiner Version verfügbaren Befehle. |
| `/doctor` | Prüft die Installation auf Probleme (Kap. 3, Anhang C). |
| `/status` | Zeigt den aktuellen Sitzungs- und Anmeldestatus. |
| `/heapdump` | Erstellt einen Speicherauszug zur Fehlerdiagnose. |
| `/feedback` | Sendet Rückmeldung an Anthropic. |
| `/export` | Exportiert den Gesprächsverlauf. |
| `/copy` | Kopiert Inhalt (z. B. die letzte Antwort) in die Zwischenablage. |
| `/usage` (`/cost`, `/stats`) | Zeigt Verbrauch und Kosten der Sitzung (Kap. 2 und 8). |
| `/usage-credits` | Zeigt verfügbares Guthaben und Credits. |
| `/release-notes` | Zeigt die Versionshinweise der installierten Fassung. |
| `/login` · `/logout` | Anmelden bzw. abmelden. |
| `/upgrade` | Aktualisiert Claude Code bzw. weist auf einen Abo-Wechsel hin. |
| `/passes` | Zeigt und verwaltet Nutzungs-Pässe. |
| `/voice` | Aktiviert die Spracheingabe. |
| `/theme` · `/color` · `/tui` | Farbschema, Farbausgabe und Terminal-Oberfläche steuern. |
| `/focus` | Lenkt den Fokus auf bestimmte Dateien oder Bereiche. |
| `/recap` | Fasst die bisherige Sitzung zusammen. |
| `/rename` | Benennt die aktuelle Sitzung um. |
| `/btw` | Reicht beiläufig zusätzlichen Kontext nach, ohne die Aufgabe zu unterbrechen. |
| `/add-dir` | Fügt ein weiteres Verzeichnis zum Arbeitsbereich hinzu (Kap. 4). |
| `/setup-bedrock` · `/setup-vertex` | Nutzung über Amazon Bedrock bzw. Google Vertex AI einrichten (Kap. 23). |
| `/insights` | Zeigt Auswertungen und Einblicke zur Nutzung. |
| `/team-onboarding` | Unterstützt das Onboarding im Team (Kap. 23). |
| `/powerup` | Aktiviert gebündelte Leistungs- und Komfortfunktionen für die Sitzung. |

---

### Gut zu wissen
- **Aliasse** (in Klammern) sind nur Schreibvarianten desselben Befehls.
- **Verfügbarkeit** hängt von Version, Plattform (Terminal, IDE, Web, Mobile) und Plan ab.
- **MCP-Prompts** erscheinen dynamisch als `/mcp__<server>__<prompt>` und stammen aus deinen angebundenen Servern, nicht aus dem Kern.

*Stand: Claude Code / Modellfamilie Claude 4.x (Opus 4.8, Sonnet 4.6, Haiku 4.5), 2026.*
