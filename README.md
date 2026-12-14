# Claude Code – Das Praxishandbuch · Begleit-Repository

**Deutsch** · [English](README.en.md)

Willkommen im offiziellen **Begleit-Repository** zum Buch **„Claude Code – Das Praxishandbuch"** (Edition 2026).

Dieses Repository ist die **lebende Werkbank** zum roten Faden des Buches: Hier liegt der vollständige, lauffähige Code aller fünf Praxisprojekte, alle Vorlagen zum Kopieren, eine gepflegte Befehlsreferenz und ein Changelog, das festhält, was sich bei Claude Code seit Drucklegung geändert hat.

> 📘 **Das Buch auf Amazon**
> - Praxishandbuch (Taschenbuch, 2. Auflage): https://www.amazon.de/dp/B0HQZR3TPM
> - Praxishandbuch (Taschenbuch, 1. Auflage): https://www.amazon.de/dp/B0H5114WXK
> - Praxishandbuch (Kindle): https://www.amazon.de/dp/B0H4NRMWC2
> - Schnell gelöst (Begleitausgabe): https://www.amazon.de/dp/B0H4NRGLVN

---

## Warum es dieses Repository gibt

Claude Code verändert sich monatlich. Ein gedrucktes Buch wäre ohne lebenden Anker schon beim Druck veraltet. Deshalb gilt:

- Der **Buchteil** liefert das stabile, lektorierte Fundament (den roten Faden).
- Dieses **Repository** ist die aktuelle Werkbank: Code zum Mitbauen, Vorlagen zum Kopieren, ein Changelog mit den Änderungen seit Drucklegung.
- **Bei Abweichungen zwischen Buch und Repository ist das Repository die aktuellere Quelle.** Genau dafür gibt es das [CHANGELOG.md](CHANGELOG.md).

Bezug zum Buch: Anhang F beschreibt dieses Repository im Detail.

---

## Struktur

Die Ablage folgt der Gliederung des Buches – jeder Ordner spiegelt einen Teil wider:

```text
.
├── README.md            # Du bist hier: Einstieg, Setup, Wegweiser
├── CHANGELOG.md         # Was sich seit Drucklegung geändert hat
├── CONTRIBUTING.md      # Fehler melden & beitragen
├── projekte/            # Teil VIII: ein Unterordner je Praxisprojekt
│   ├── 24-saas-web-app/      # Kapitel 24
│   ├── 25-mcp-n8n/           # Kapitel 25
│   ├── 26-legacy-refactor/   # Kapitel 26
│   ├── 27-daten-dashboard/   # Kapitel 27
│   └── 28-agenten-team/      # Kapitel 28
├── vorlagen/            # Anhang B: Skills, Hooks, MCP, CLAUDE.md
└── referenz/            # Anhang A: gepflegte Befehlsreferenz
```

Jeder Projektordner enthält eine eigene `README.md` mit Voraussetzungen, Setup und dem passenden Kapitelbezug, sodass die fünf Projekte unabhängig voneinander laufen.

---

## Voraussetzungen

- **Node.js 20+** (für die Web-/JavaScript-Projekte) – Prüfen mit `node -v`
- **Git** – zum Klonen und für die Git-Workflows aus dem Buch
- **Claude Code** – installiert und angemeldet (siehe Kapitel 3). Prüfen mit `claude --version`
- Einzelne Projekte nennen zusätzliche Voraussetzungen in ihrer eigenen `README.md` (z. B. **n8n** für Projekt 25 oder **Python 3.11+** für Projekt 27).

---

## Schnellstart

```bash
# 1) Repository klonen
git clone <DIESES-REPOSITORY> claude-code-praxishandbuch
cd claude-code-praxishandbuch

# 2) Ein Projekt auswählen und dessen README folgen
cd projekte/24-saas-web-app
cat README.md
```

Der Code liegt **Schritt für Schritt** vor (nicht nur als fertiger Endstand): So kannst du an jeder Stelle einsteigen, vergleichen und bei Bedarf auf einen sauberen Zwischenstand zurücksetzen, statt von vorn zu beginnen.

---

## Vorlagen & Referenz

- **[vorlagen/](vorlagen/)** – sofort einsetzbare Bausteine aus Anhang B: eine `SKILL.md`, ein Hook-Eintrag für die `settings.json`, eine MCP-Konfiguration und eine schlanke `CLAUDE.md`. Kopieren, Platzhalter ersetzen, loslegen.
- **[referenz/befehlsreferenz.md](referenz/befehlsreferenz.md)** – die gruppierte Übersicht aller Slash-Befehle aus Anhang A. **Maßgeblich bleibt immer `/help` in deiner Version** – diese Referenz hält den Stand vom 14.12.2026 fest.

---

## Auf dem Laufenden bleiben

Im [CHANGELOG.md](CHANGELOG.md) bündeln wir Änderungen seit Drucklegung – chronologisch, mit klarem Bezug zur betroffenen Buchstelle. Aktiviere oben rechts **„Watch" → „Custom" → „Releases"**, um bei wichtigen Aktualisierungen benachrichtigt zu werden.

---

## Fehler melden & beitragen

Kein Buch und kein Repository ist fehlerfrei – deine Rückmeldung macht beides besser. Den genauen Weg beschreibt **[CONTRIBUTING.md](CONTRIBUTING.md)**. Kurzfassung: Öffne ein **GitHub-Issue** mit

- **Wo:** Kapitel-/Anhang-Nummer und Abschnitt, oder Pfad im Repository
- **Was:** beobachtetes Verhalten gegenüber dem, was im Buch steht
- **Womit:** deine Umgebung (Betriebssystem, Claude-Code-Version, Modell)

Verbesserungen an Code oder Vorlagen sind ausdrücklich willkommen – per Pull Request (siehe CONTRIBUTING.md).

---

## Eine Bitte

Wenn dir das Buch geholfen hat: Schreib zwei Sätze als Bewertung.

Dieses Buch erscheint im Selbstverlag. Es gibt keinen Verlag, der Werbung
schaltet. Ob es gefunden wird, entscheidet fast nur, was Leser darüber
schreiben — und dieses Repository hier wird davon mitgetragen.

- [Taschenbuch der 2. Auflage bewerten](https://www.amazon.de/review/create-review?asin=B0HQZR3TPM)
- [Taschenbuch der 1. Auflage bewerten](https://www.amazon.de/review/create-review?asin=B0H5114WXK)
- [Kindle-Ausgabe bewerten](https://www.amazon.de/review/create-review?asin=B0H4NRMWC2)

Auch Kritik hilft: Sie fließt in die nächste Auflage ein, und das Changelog hier
wird ohnehin laufend nachgeführt.

**Fehler im Buch gehören allerdings nicht in eine Rezension**, sondern in eine
Meldung nach dem Muster oben — dort werden sie tatsächlich korrigiert.


---

## Lizenz

Der **Code** in diesem Repository steht unter der [MIT-Lizenz](LICENSE) – frei zum Lernen, Anpassen und Wiederverwenden. Die **Texte des Buches** sind davon nicht erfasst und bleiben urheberrechtlich geschützt.

*Stand: 14.12.2026, Claude Code 2.1.346, Modelle Opus 5.5, Sonnet 5.5, Haiku 5.5 und Fable 5.2.*
