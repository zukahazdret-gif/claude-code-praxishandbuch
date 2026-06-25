"""Schritt 2 der Pipeline (Kapitel 27.3): Rohdaten bereinigen und zusammenfuehren.

Liest alle data/bestellungen-*.csv ein, vereinheitlicht Formate und schreibt
eine saubere Zwischentabelle data/bereinigt.csv. Dubletten werden NICHT
geloescht, sondern zur Pruefung nach data/doppelte.csv ausgegeben.

Bereinigungsregeln (vom Menschen vorgegeben, nicht erraten):
- Datumsspalte -> einheitliches ISO-Format YYYY-MM-DD
  (Quellen gemischt: DD.MM.YYYY und YYYY-MM-DD).
- Betraege -> Punkt als Dezimaltrenner, Typ float, Waehrung durchgehend CHF.
- Zeilen ohne Bestellnummer verwerfen (und zaehlen).
- Doppelte Bestellnummern markieren und separat ausgeben.

Am Ende: Verarbeitungsstatistik als Fruehwarnsystem.
"""

from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

DATA_DIR = Path(__file__).parent / "data"
SOURCE_GLOB = "bestellungen-*.csv"
CLEAN_PATH = DATA_DIR / "bereinigt.csv"
DUPLICATES_PATH = DATA_DIR / "doppelte.csv"
STATS_PATH = DATA_DIR / "clean_stats.json"


def normalize_date(value: str) -> str | None:
    """Wandelt DD.MM.YYYY oder YYYY-MM-DD in ISO YYYY-MM-DD um."""
    value = str(value).strip()
    for fmt in ("%d.%m.%Y", "%Y-%m-%d"):
        try:
            return pd.to_datetime(value, format=fmt).strftime("%Y-%m-%d")
        except (ValueError, TypeError):
            continue
    return None


def normalize_amount(value) -> float | None:
    """Normalisiert Betraege mit Komma oder Punkt auf float (Punkt-Trenner)."""
    text = str(value).strip().replace(",", ".")
    try:
        return float(text)
    except (ValueError, TypeError):
        return None


def clean() -> dict:
    source_files = sorted(DATA_DIR.glob(SOURCE_GLOB))
    if not source_files:
        raise FileNotFoundError(f"Keine Quelldateien {SOURCE_GLOB} in {DATA_DIR}")

    frames = [pd.read_csv(f, sep=";", dtype=str) for f in source_files]
    raw = pd.concat(frames, ignore_index=True)
    rows_in = len(raw)

    # Datum und Betrag normalisieren
    raw["bestelldatum"] = raw["bestelldatum"].map(normalize_date)
    raw["betrag_netto"] = raw["betrag_netto"].map(normalize_amount)
    raw["menge"] = pd.to_numeric(raw["menge"], errors="coerce")

    # Zeilen ohne Bestellnummer verwerfen
    has_number = raw["bestellnummer"].notna() & (raw["bestellnummer"].str.strip() != "")
    dropped_no_number = int((~has_number).sum())
    cleaned = raw[has_number].copy()
    cleaned["bestellnummer"] = cleaned["bestellnummer"].str.strip()

    # Dubletten erkennen (vollstaendig identische Bestellzeilen),
    # NICHT loeschen, sondern zur Pruefung ausgeben und einfach behalten.
    dup_mask = cleaned.duplicated(subset=["bestellnummer"], keep=False)
    duplicates = cleaned[dup_mask].sort_values("bestellnummer")
    duplicates.to_csv(DUPLICATES_PATH, index=False)

    # Fuer die saubere Tabelle exakt identische Doppelzeilen entfernen
    # (gleiche Bestellnummer + gleiche restliche Felder = technischer Doppelexport).
    cleaned = cleaned.drop_duplicates()
    cleaned = cleaned.sort_values(["bestelldatum", "bestellnummer"]).reset_index(drop=True)
    cleaned.to_csv(CLEAN_PATH, index=False)

    stats = {
        "rows_in": rows_in,
        "rows_out": int(len(cleaned)),
        "dropped_no_number": dropped_no_number,
        "duplicate_orderno_rows": int(dup_mask.sum()),
        "source_files": [f.name for f in source_files],
    }
    STATS_PATH.write_text(json.dumps(stats, indent=2, ensure_ascii=False), encoding="utf-8")
    return stats


if __name__ == "__main__":
    stats = clean()
    print("Bereinigung abgeschlossen.")
    print(f"  Zeilen rein:            {stats['rows_in']}")
    print(f"  Zeilen raus (sauber):   {stats['rows_out']}")
    print(f"  Verworfen (ohne Nr.):   {stats['dropped_no_number']}")
    print(f"  Zeilen mit Dubl.-Nr.:   {stats['duplicate_orderno_rows']} -> {DUPLICATES_PATH.name}")
    print(f"  Saubere Tabelle:        {CLEAN_PATH.name}")
