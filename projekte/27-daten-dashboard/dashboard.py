"""Schritt 5 der Pipeline (Kapitel 27.5): statisches HTML-Dashboard bauen.

Erzeugt aus data/kennzahlen.json eine einzelne Datei dashboard.html mit drei
Diagrammen. Die Grafiken werden mit matplotlib gerendert und als base64-PNG
direkt in die Seite eingebettet, damit das Dashboard OHNE Internetverbindung
und ohne externe CDN-Verweise funktioniert (Datenschutz, kein Datenabfluss).

Oben steht eine Kopfzeile mit Erstellungsdatum und ausgewertetem Zeitraum,
damit niemand wochenalte Zahlen fuer aktuell haelt.
"""

from __future__ import annotations

import base64
import io
import json
from datetime import datetime
from pathlib import Path

import matplotlib

matplotlib.use("Agg")  # kein GUI-Backend noetig
import matplotlib.pyplot as plt  # noqa: E402

BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"
METRICS_PATH = DATA_DIR / "kennzahlen.json"
OUTPUT_PATH = BASE_DIR / "dashboard.html"

# Swiss-TV-naher, dezenter Stil
NAVY = "#1B3A5B"
GREEN = "#5CB82E"
CYAN = "#1ba7dd"


def _fig_to_base64(fig) -> str:
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=110, bbox_inches="tight")
    plt.close(fig)
    return base64.b64encode(buf.getvalue()).decode("ascii")


def chart_revenue(revenue: list[dict]) -> str:
    months = [r["monat"] for r in revenue]
    values = [r["umsatz"] for r in revenue]
    fig, ax = plt.subplots(figsize=(7, 3.5))
    ax.plot(months, values, marker="o", color=NAVY, linewidth=2)
    ax.set_title("Monatsumsatz (netto, ohne Stornos)")
    ax.set_xlabel("Monat")
    ax.set_ylabel("Umsatz in CHF")
    ax.grid(True, alpha=0.3)
    return _fig_to_base64(fig)


def chart_top_products(products: list[dict]) -> str:
    names = [p["produktname"] for p in products][::-1]
    qty = [p["stueck"] for p in products][::-1]
    fig, ax = plt.subplots(figsize=(7, 4))
    ax.barh(names, qty, color=GREEN)
    ax.set_title("Top-Produkte nach verkaufter Stueckzahl")
    ax.set_xlabel("Verkaufte Stueck")
    ax.set_ylabel("Produkt")
    return _fig_to_base64(fig)


def chart_return_rate(returns: list[dict]) -> str:
    months = [r["monat"] for r in returns]
    quotes = [r["quote_prozent"] for r in returns]
    fig, ax = plt.subplots(figsize=(7, 3.5))
    ax.plot(months, quotes, marker="s", color=CYAN, linewidth=2)
    ax.set_title("Retourenquote je Monat")
    ax.set_xlabel("Monat")
    ax.set_ylabel("Retourenquote in %")
    ax.grid(True, alpha=0.3)
    return _fig_to_base64(fig)


def build_dashboard() -> Path:
    metrics = json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    zeitraum = metrics.get("zeitraum", {})
    created = datetime.now().strftime("%Y-%m-%d %H:%M")

    img_revenue = chart_revenue(metrics["monatsumsatz"])
    img_products = chart_top_products(metrics["top_produkte"])
    img_returns = chart_return_rate(metrics["retourenquote"])

    html = f"""<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Shop-Dashboard</title>
<style>
  :root {{ --navy: {NAVY}; --green: {GREEN}; --cyan: {CYAN}; }}
  * {{ box-sizing: border-box; }}
  body {{ font-family: system-ui, sans-serif; margin: 0; background: #f5f6f8; color: #1a1a1a; }}
  header {{ background: var(--navy); color: #fff; padding: 1.5rem 2rem; }}
  header h1 {{ margin: 0 0 .3rem; font-size: 1.4rem; }}
  header p {{ margin: 0; opacity: .85; font-size: .9rem; }}
  main {{ max-width: 880px; margin: 1.5rem auto; padding: 0 1rem; display: grid; gap: 1.25rem; }}
  .card {{ background: #fff; border-radius: 10px; padding: 1rem; box-shadow: 0 1px 4px rgba(0,0,0,.08); }}
  .card img {{ width: 100%; height: auto; display: block; }}
  footer {{ text-align: center; color: #888; font-size: .8rem; padding: 1.5rem; }}
</style>
</head>
<body>
<header>
  <h1>Shop-Dashboard &ndash; Beispielprojekt Kapitel 27</h1>
  <p>Erstellt am {created} &middot; Ausgewerteter Zeitraum: {zeitraum.get('von', '?')} bis {zeitraum.get('bis', '?')}</p>
</header>
<main>
  <div class="card"><img alt="Monatsumsatz" src="data:image/png;base64,{img_revenue}"></div>
  <div class="card"><img alt="Top-Produkte" src="data:image/png;base64,{img_products}"></div>
  <div class="card"><img alt="Retourenquote" src="data:image/png;base64,{img_returns}"></div>
</main>
<footer>
  Frei erfundene Beispieldaten ohne Personenbezug. Offline nutzbar, keine externen Verweise.
</footer>
</body>
</html>
"""
    OUTPUT_PATH.write_text(html, encoding="utf-8")
    return OUTPUT_PATH


if __name__ == "__main__":
    path = build_dashboard()
    print(f"Dashboard erstellt: {path}")
