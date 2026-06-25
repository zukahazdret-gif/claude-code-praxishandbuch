#!/usr/bin/env bash
# PostToolUse-Hook (Matcher: Edit|Write): stößt nach jeder Datei-Änderung
# den Linter an. Halte Hooks schlank und schnell.
set -euo pipefail

npm run lint --silent
