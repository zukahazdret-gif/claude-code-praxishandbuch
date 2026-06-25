---
name: changelog-eintrag
description: >
  Erstellt einen sauberen Changelog-Eintrag aus den letzten Git-Commits.
  Nutze diese Skill, wenn der Nutzer einen Release vorbereitet oder
  "Changelog" bzw. "Release-Notes" erwähnt.
allowed-tools: Read, Edit, Bash(git log:*)
model: claude-sonnet-4-6
---

# Changelog-Eintrag erstellen

Du erzeugst einen Changelog-Abschnitt im Stil von "Keep a Changelog".

## Vorgehen
1. Lies die jüngsten Commits mit `git log --oneline -20`.
2. Gruppiere die Änderungen in: Added, Changed, Fixed, Removed.
3. Formuliere jede Zeile knapp und nutzerorientiert (kein Commit-Jargon).
4. Trage das Ergebnis oben in CHANGELOG.md ein, unter einer neuen
   Versionsüberschrift. Die Zielversion lautet: $ARGUMENTS

## Regeln
- Keine internen Refactorings auflisten, die Nutzer nicht bemerken.
- Datum im Format JJJJ-MM-TT ergänzen.
