# Vorlagen (Anhang B)

Sofort einsetzbare Bausteine zum Kopieren. Ersetze die klar markierten Platzhalter wie `<dein-server>` oder `./scripts/lint.sh` durch deine echten Werte.

| Vorlage | Datei | Buchbezug |
|---|---|---|
| Skill mit Frontmatter | [`skills/changelog-eintrag/SKILL.md`](skills/changelog-eintrag/SKILL.md) | Kapitel 13 |
| Hooks (Pre/PostToolUse) | [`settings.json`](settings.json) + [`scripts/`](scripts/) | Kapitel 14 |
| MCP-Server-Konfiguration | [`.mcp.json`](.mcp.json) | Kapitel 15 |
| Schlanke CLAUDE.md | [`CLAUDE.md`](CLAUDE.md) | Kapitel 7 |

## So nutzt du sie

- **Skill:** Ordner nach `.claude/skills/<name>/` kopieren (projektweit) oder `~/.claude/skills/...` (global). Die `description` entscheidet, ob Claude die Skill im richtigen Moment auswählt – konkret formulieren und Auslöser nennen.
- **Hooks:** Inhalt von `settings.json` in deine `.claude/settings.json` übernehmen, die Skripte aus `scripts/` ins Projekt legen und ausführbar machen (`chmod +x scripts/*.sh`). Muster: **Event → Matcher → Handler**. `PreToolUse` kann blockieren, `PostToolUse` reagiert nach dem Aufruf.
- **MCP:** `.mcp.json` als Vorlage für `claude mcp add` oder eine geteilte Team-Konfiguration. Optionen stehen **vor** dem Servernamen; Geheimnisse über `--env` aus Umgebungsvariablen laden, nie im Klartext committen.
- **CLAUDE.md:** ins Projektwurzelverzeichnis legen, kurz halten (Richtwert < 200 Zeilen).
