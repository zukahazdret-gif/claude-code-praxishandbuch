"""Schritt 4 der Pipeline (Kapitel 27.6): Validierung der Kennzahlen.

Einfache Plausibilitaetsregeln als automatisches Fruehwarnsystem. Bricht mit
klarer Fehlermeldung ab, sobald eine Regel verletzt ist (Exit-Code != 0),
damit eine geplante Ausfuehrung (z. B. eine lokale geplante Aufgabe in der
Desktop-App) Alarm schlagen kann.

Regeln:
- Gesamtumsatz muss exakt der Summe der Einzelmonate entsprehen
  (Querpruefung "Summe der Teile = Ganzes").
- Keine Retourenquote unter 0 % oder ueber 100 %.
- Kein Monat mit negativem Umsatz.
- Zeilenzahl der bereinigten Tabelle muss zur Statistik aus clean.py passen.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import pandas as pd

DATA_DIR = Path(__file__).parent / "data"
METRICS_PATH = DATA_DIR / "kennzahlen.json"
CLEAN_PATH = DATA_DIR / "bereinigt.csv"
STATS_PATH = DATA_DIR / "clean_stats.json"


class ValidationError(Exception):
    """Wird ausgeloest, wenn eine Plausibilitaetsregel verletzt ist."""


def validate() -> list[str]:
    metrics = json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    stats = json.loads(STATS_PATH.read_text(encoding="utf-8"))
    checks: list[str] = []

    # 1) Querpruefung: Summe der Monatsumsaetze = unabhaengig berechnete Summe
    revenue = metrics["monatsumsatz"]
    sum_of_months = round(sum(r["umsatz"] for r in revenue), 2)
    orders = pd.read_csv(CLEAN_PATH)
    independent_total = round(
        orders[orders["status"] != "storniert"]["betrag_netto"].sum(), 2
    )
    if sum_of_months != independent_total:
        raise ValidationError(
            f"Umsatz-Querpruefung fehlgeschlagen: Summe Monate {sum_of_months} "
            f"!= unabhaengige Summe {independent_total} (Zeilen gehen verloren?)"
        )
    checks.append(f"Umsatz-Querpruefung OK ({sum_of_months} CHF)")

    # 2) Retourenquote in [0, 100]
    for row in metrics["retourenquote"]:
        if not (0.0 <= row["quote_prozent"] <= 100.0):
            raise ValidationError(
                f"Retourenquote ausserhalb 0-100 %: {row['monat']} = {row['quote_prozent']} %"
            )
    checks.append("Retourenquoten im Bereich 0-100 % OK")

    # 3) Kein negativer Monatsumsatz
    for row in revenue:
        if row["umsatz"] < 0:
            raise ValidationError(
                f"Negativer Monatsumsatz: {row['monat']} = {row['umsatz']}"
            )
    checks.append("Keine negativen Monatsumsaetze OK")

    # 4) Zeilenzahl bereinigte Tabelle passt zur clean.py-Statistik
    actual_rows = len(orders)
    if actual_rows != stats["rows_out"]:
        raise ValidationError(
            f"Zeilenzahl-Abgleich fehlgeschlagen: bereinigt.csv hat {actual_rows} "
            f"Zeilen, clean_stats.json meldet {stats['rows_out']}"
        )
    checks.append(f"Zeilenzahl-Abgleich OK ({actual_rows} Zeilen)")

    return checks


if __name__ == "__main__":
    try:
        results = validate()
    except ValidationError as exc:
        print(f"VALIDIERUNG FEHLGESCHLAGEN: {exc}", file=sys.stderr)
        sys.exit(1)
    print("Validierung bestanden:")
    for line in results:
        print(f"  - {line}")
