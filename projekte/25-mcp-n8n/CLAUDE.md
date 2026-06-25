# CLAUDE.md – Anfrage-Triage-Pipeline

Automatisierungs-Pipeline fuer eingehende Kundenanfragen (Begleitprojekt zu Kapitel 25).

## Tech-Kontext
- n8n (self-hosted) als Schaltzentrale zur Laufzeit.
- Claude als Klassifikator (guenstiges Modell) und Entwurfs-Autor (staerkeres Modell).
- MCP-Server (Node, MCP SDK, stdio) gibt Claude Code zur Bauzeit Zugriff auf die Datenstruktur.
- HTTP-Kontext-Server (node:http) liefert n8n zur Laufzeit den Kontext.

## Konventionen
- Keine Secrets im Code. Alle Schluessel ausschliesslich aus Umgebungsvariablen / n8n-Credentials.
- Datenminimierung: nur noetige Felder in Prompts geben.
- Code und Bezeichner Englisch, Kommentare und Doku Deutsch.

## Ziel der Pipeline
Anfrage klassifizieren -> Kontext via MCP/HTTP holen -> Antwortentwurf erzeugen ->
zur menschlichen Freigabe weiterleiten (kein automatischer Versand nach aussen).
