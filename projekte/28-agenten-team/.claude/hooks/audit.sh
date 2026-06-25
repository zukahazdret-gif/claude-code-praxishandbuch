#!/usr/bin/env bash
# .claude/hooks/audit.sh - laeuft NACH jedem Edit/Write
# Schreibt einen lueckenlosen Audit-Eintrag, damit nachvollziehbar bleibt,
# was das automatisierte Team angefasst hat.
input=$(cat)                                   # Ereignis als JSON auf stdin
file=$(echo "$input" | jq -r '.tool_input.file_path')
printf '%s\t%s\n' "$(date -Iseconds)" "$file" >> .claude/audit.log
