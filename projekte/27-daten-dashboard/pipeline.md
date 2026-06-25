# Pipeline-Zieldefinition (Kapitel 27.1)

Kurzes Festhalten des Vorhabens, damit aus "ein kleines Dashboard" kein
uferloses Projekt wird. Jeder Schritt laesst sich daran messen.

## Ziel

1. **Rohdaten einlesen** – CSV-Bestellexporte (`data/bestellungen-*.csv`) und
   SQLite (`data/shop.db`: Produkte + Retouren).
2. **Bereinigen und zusammenfuehren** zu einer sauberen Tabelle
   (`data/bereinigt.csv`).
3. **Drei Kennzahlen berechnen** (`data/kennzahlen.json`):
   - Monatsumsatz
   - Top-10-Produkte
   - Retourenquote
4. **Als statisches HTML-Dashboard ausgeben** (`dashboard.html`).
5. **Per Befehl reproduzierbar neu erzeugen** (`python run_pipeline.py`).

## Kennzahl-Definitionen (fachlich, vom Menschen festgelegt – 27.4)

| Kennzahl | Definition | Datenquelle |
|---|---|---|
| **Monatsumsatz** | Summe `betrag_netto`, **ohne** stornierte Bestellungen (`status = 'storniert'`), gruppiert nach Monat | bereinigte Bestelltabelle |
| **Top-10-Produkte** | Produkte nach verkaufter Stueckzahl (ohne Stornos) | bereinigte Bestelltabelle |
| **Retourenquote** | retournierte Stueck / verkaufte Stueck je Monat, in Prozent | Bestelltabelle + Retourentabelle (SQLite) |

## Bereinigungsregeln (27.3)

- Datum auf ISO `YYYY-MM-DD` (Quellen gemischt: `DD.MM.YYYY` und `YYYY-MM-DD`).
- Betraege auf Punkt-Dezimaltrenner, `float`, Waehrung durchgehend CHF.
- Zeilen ohne Bestellnummer verwerfen und zaehlen.
- Doppelte Bestellnummern **nicht** still loeschen, sondern nach
  `data/doppelte.csv` zur Pruefung ausgeben.
- Verarbeitungsstatistik ausgeben (rein / raus / verworfen / Dubletten).

## Validierungsregeln (27.6)

- Summe der Monatsumsaetze = unabhaengig berechnete Gesamtsumme.
- Retourenquote in [0 %, 100 %].
- Kein negativer Monatsumsatz.
- Zeilenzahl `bereinigt.csv` = Statistik aus `clean.py`.
