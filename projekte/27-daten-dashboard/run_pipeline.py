"""Einstiegspunkt der Pipeline (Kapitel 27.7): der EINE reproduzierbare Befehl.

Fuehrt die komplette Pipeline von den Rohdaten bis zur HTML-Seite aus:
  1) Datenbank aufbauen (build_db)
  2) bereinigen + zusammenfuehren (clean)
  3) Kennzahlen berechnen (metrics)
  4) validieren (validate) -- bricht bei verletzter Regel ab
  5) Dashboard erzeugen (dashboard)

Aufruf:  python run_pipeline.py
"""

from __future__ import annotations

import sys

import build_db
import clean
import dashboard
import metrics
import validate


def main() -> int:
    print("== 1/5 Datenbank aufbauen ==")
    build_db.build_db()

    print("\n== 2/5 Bereinigen ==")
    clean.clean()

    print("\n== 3/5 Kennzahlen ==")
    metrics.build_metrics()

    print("\n== 4/5 Validieren ==")
    try:
        results = validate.validate()
    except validate.ValidationError as exc:
        print(f"ABBRUCH - Validierung fehlgeschlagen: {exc}", file=sys.stderr)
        return 1
    for line in results:
        print(f"  - {line}")

    print("\n== 5/5 Dashboard ==")
    path = dashboard.build_dashboard()

    print(f"\nFertig. Dashboard: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
