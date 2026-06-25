"""Erzeugt die Beispiel-Datenbank data/shop.db (Produkte + Retouren).

Hintergrund (Kapitel 27.2): Im Buch liegen Bestelldaten als CSV-Exporte vor,
waehrend Produkt- und Retourendaten in einer lokalen SQLite-Datei stehen.
Damit das Repository keine Binaerdatei mitfuehrt, wird die SQLite-Datei hier
reproduzierbar aus reinem Code aufgebaut. Es handelt sich um frei erfundene
Beispieldaten ohne Personenbezug (Datenminimierung, Kapitel 23).
"""

from __future__ import annotations

import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "data" / "shop.db"

# Produktstammdaten (produkt_id ist der Schluessel zu den Bestellungen)
PRODUCTS = [
    ("P-100", "Kaffeebohnen Hausmischung 1kg", "Kaffee"),
    ("P-101", "Espresso Tassen 6er Set", "Zubehoer"),
    ("P-102", "Handfilter Karaffe", "Zubehoer"),
    ("P-103", "Milchaufschaeumer manuell", "Zubehoer"),
    ("P-104", "Reinigungstabletten 10er", "Pflege"),
    ("P-105", "Thermobecher 0.4l", "Zubehoer"),
    ("P-106", "Kaffeemuehle elektrisch", "Geraet"),
    ("P-107", "Aeropress Kaffeebereiter", "Geraet"),
    ("P-108", "Geschenkbox Roesterei", "Geschenk"),
]

# Retouren: retoure_id, bestellnummer, produkt_id, menge, retourdatum (ISO)
RETURNS = [
    ("R-001", "1006", "P-104", 1, "2025-01-20"),
    ("R-002", "1008", "P-105", 1, "2025-01-29"),
    ("R-003", "1015", "P-101", 1, "2025-02-18"),
    ("R-004", "1019", "P-108", 1, "2025-02-24"),
    ("R-005", "1026", "P-106", 1, "2025-03-15"),
    ("R-006", "1029", "P-100", 2, "2025-03-21"),
    ("R-007", "1031", "P-107", 1, "2025-03-26"),
]


def build_db() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    if DB_PATH.exists():
        DB_PATH.unlink()

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE produkte (
            produkt_id   TEXT PRIMARY KEY,
            produktname  TEXT NOT NULL,
            kategorie    TEXT NOT NULL
        )
        """
    )
    cur.execute(
        """
        CREATE TABLE retouren (
            retoure_id    TEXT PRIMARY KEY,
            bestellnummer TEXT NOT NULL,
            produkt_id    TEXT NOT NULL,
            menge         INTEGER NOT NULL,
            retourdatum   TEXT NOT NULL
        )
        """
    )

    cur.executemany("INSERT INTO produkte VALUES (?, ?, ?)", PRODUCTS)
    cur.executemany("INSERT INTO retouren VALUES (?, ?, ?, ?, ?)", RETURNS)

    conn.commit()
    conn.close()
    print(f"Datenbank erstellt: {DB_PATH}")
    print(f"  Produkte: {len(PRODUCTS)} | Retouren: {len(RETURNS)}")


if __name__ == "__main__":
    build_db()
