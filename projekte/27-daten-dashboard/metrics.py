"""Schritt 3 der Pipeline (Kapitel 27.4): Kennzahlen berechnen.

Jede Kennzahl ist eine eigene, benannte Funktion, damit sie einzeln pruefbar
ist. Die Definitionen sind fachliche Entscheidungen (siehe pipeline.md):

- Monatsumsatz: Summe betrag_netto OHNE stornierte Bestellungen, je Monat.
- Top-10-Produkte: Produkte nach verkaufter Stueckzahl (ohne Stornos).
- Retourenquote: retournierte Stueck / verkaufte Stueck je Monat, in Prozent.

Datenquellen: bereinigte Bestelltabelle (CSV) + Produkt-/Retourentabelle (SQLite).
Ergebnis wird als data/kennzahlen.json abgelegt.
"""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path

import pandas as pd

DATA_DIR = Path(__file__).parent / "data"
CLEAN_PATH = DATA_DIR / "bereinigt.csv"
DB_PATH = DATA_DIR / "shop.db"
METRICS_PATH = DATA_DIR / "kennzahlen.json"


def load_orders() -> pd.DataFrame:
    orders = pd.read_csv(CLEAN_PATH, dtype={"bestellnummer": str, "produkt_id": str})
    orders["monat"] = orders["bestelldatum"].str.slice(0, 7)  # YYYY-MM
    return orders


def load_returns() -> pd.DataFrame:
    conn = sqlite3.connect(DB_PATH)
    returns = pd.read_sql_query("SELECT * FROM retouren", conn)
    conn.close()
    returns["monat"] = returns["retourdatum"].str.slice(0, 7)
    return returns


def monthly_revenue(orders: pd.DataFrame) -> list[dict]:
    """Monatsumsatz netto, stornierte Bestellungen ausgeschlossen."""
    valid = orders[orders["status"] != "storniert"]
    grouped = (
        valid.groupby("monat")["betrag_netto"].sum().round(2).reset_index()
    )
    return [
        {"monat": row.monat, "umsatz": float(row.betrag_netto)}
        for row in grouped.itertuples(index=False)
    ]


def top_products(orders: pd.DataFrame, limit: int = 10) -> list[dict]:
    """Top-Produkte nach verkaufter Stueckzahl (ohne Stornos)."""
    valid = orders[orders["status"] != "storniert"]
    grouped = (
        valid.groupby(["produkt_id", "produktname"])["menge"].sum().reset_index()
    )
    grouped = grouped.sort_values("menge", ascending=False).head(limit)
    return [
        {
            "produkt_id": row.produkt_id,
            "produktname": row.produktname,
            "stueck": int(row.menge),
        }
        for row in grouped.itertuples(index=False)
    ]


def return_rate(orders: pd.DataFrame, returns: pd.DataFrame) -> list[dict]:
    """Retourenquote je Monat in Prozent: retourniert / verkauft * 100."""
    valid = orders[orders["status"] != "storniert"]
    sold = valid.groupby("monat")["menge"].sum()
    returned = returns.groupby("monat")["menge"].sum()

    months = sorted(set(sold.index) | set(returned.index))
    result = []
    for month in months:
        sold_qty = int(sold.get(month, 0))
        ret_qty = int(returned.get(month, 0))
        quote = round(ret_qty / sold_qty * 100, 2) if sold_qty else 0.0
        result.append(
            {"monat": month, "verkauft": sold_qty, "retourniert": ret_qty, "quote_prozent": quote}
        )
    return result


def build_metrics() -> dict:
    orders = load_orders()
    returns = load_returns()

    revenue = monthly_revenue(orders)
    months = [r["monat"] for r in revenue]
    metrics = {
        "zeitraum": {"von": min(months), "bis": max(months)} if months else {},
        "monatsumsatz": revenue,
        "top_produkte": top_products(orders),
        "retourenquote": return_rate(orders, returns),
    }
    METRICS_PATH.write_text(
        json.dumps(metrics, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    return metrics


if __name__ == "__main__":
    metrics = build_metrics()
    print("Kennzahlen berechnet.")
    print(f"  Zeitraum:       {metrics['zeitraum']}")
    print(f"  Umsatz-Monate:  {len(metrics['monatsumsatz'])}")
    print(f"  Top-Produkte:   {len(metrics['top_produkte'])}")
    print(f"  Retouren-Monate:{len(metrics['retourenquote'])}")
    print(f"  Datei:          {METRICS_PATH.name}")
