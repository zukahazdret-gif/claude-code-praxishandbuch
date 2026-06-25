---
name: daily-review
description: Fuehrt die taegliche Code-Review durch, aktualisiert das Changelog und prueft die Abhaengigkeiten. Nutzen, wenn der neue Stand geprueft und dokumentiert werden soll.
---

Taegliche Routine in drei Schritten:

1. **Review.** Uebergib die seit dem letzten Lauf geaenderten Dateien an den
   Subagent `daily-reviewer`. Sammle dessen Maengelliste ein.
2. **Changelog.** Uebergib die nutzerrelevanten Aenderungen an
   `changelog-writer`, der sie unter "Unreleased" in CHANGELOG.md eintraegt.
3. **Abhaengigkeiten.** Lass `dep-auditor` auf veraltete und als unsicher
   gemeldete Pakete pruefen.

Fasse am Ende zusammen: gefundene [BLOCKER], neue Changelog-Zeilen,
auffaellige Abhaengigkeiten. Nimm KEINE riskanten Aktionen selbst vor
(keine Installation, kein Commit, kein Push) - lege sie mir vor.
