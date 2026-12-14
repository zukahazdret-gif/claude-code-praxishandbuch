#!/usr/bin/env bash
# PreToolUse-Hook (Matcher: Bash): läuft VOR einem Bash-Aufruf und kann ihn
# blockieren. Der Aufruf wird als JSON über die Standardeingabe übergeben.
# Nur Exit-Code 2 verhindert die Ausführung. Jeder andere Fehlercode gilt nur
# als Warnung, der Aufruf läuft dann weiter.
#
# Beispiel: gefährliche Lösch-Befehle abfangen. Passe das Muster an deine
# Bedürfnisse an – das ist bewusst konservativ und nur ein Ausgangspunkt.
set -euo pipefail

eingabe="$(cat)"

# Den Befehl aus dem JSON ziehen (ohne jq, damit kein Extra-Tool nötig ist).
befehl="$(printf '%s' "$eingabe" | grep -oE '"command"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed -E 's/.*:[[:space:]]*"(.*)"/\1/')"

# Liste blockierter Muster (rm -rf /, Forkbomb, dd auf Geräte, ...).
verboten='rm[[:space:]]+-rf[[:space:]]+/($|[[:space:]])|:\(\)\{|mkfs|dd[[:space:]]+if=.*of=/dev/'

if printf '%s' "$befehl" | grep -qE "$verboten"; then
  echo "BLOCKIERT durch guard-bash.sh: potenziell zerstörerischer Befehl: $befehl" >&2
  exit 2   # nur Exit-Code 2 sperrt den Aufruf (PreToolUse)
fi

exit 0
