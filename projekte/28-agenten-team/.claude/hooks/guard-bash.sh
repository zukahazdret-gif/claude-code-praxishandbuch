#!/usr/bin/env bash
# .claude/hooks/guard-bash.sh - Policy fuer Shell-Befehle
# Harte Leitplanke: gefaehrliche Aktionen werden mit Exit-Code 2 blockiert,
# die Begruendung fliesst ueber stderr an Claude zurueck.
input=$(cat)
cmd=$(echo "$input" | jq -r '.tool_input.command')

if echo "$cmd" | grep -Eq 'git[[:space:]]+push.*--force|npm[[:space:]]+publish|rm[[:space:]]+-rf|Remove-Item.*-Recurse'; then
  echo "Policy-Verstoss: '$cmd' ist fuer das Agenten-Team gesperrt." >&2
  exit 2                                        # Exit 2 = Aktion blockieren
fi
