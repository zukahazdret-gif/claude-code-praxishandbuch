# Projekt 27 – Daten-Pipeline & Dashboard

Begleit-Code zu **Kapitel 27** des Buches *Claude Code – Das Praxishandbuch*.
Eine kleine, nachvollziehbare Daten-Pipeline, die aus rohen CSV-Exporten und
einer lokalen SQLite-Datenbank ein **statisches HTML-Dashboard** mit drei
Kennzahlen erzeugt – und sich mit einem einzigen Befehl reproduzieren laesst.

Beispielprojekt ist ein kleiner Online-Shop im DACH-Raum (Kaffee-Roesterei).
Alle Daten sind **frei erfunden und ohne Personenbezug** (Datenminimierung,
vgl. Kapitel 23).

## Was du am Ende siehst

`dashboard.html` (im Browser zu oeffnen, funktioniert **offline**, keine
externen CDN-Verweise) mit:

- **Monatsumsatz** (Liniendiagramm, netto, ohne stornierte Bestellungen)
- **Top-Produkte** nach verkaufter Stueckzahl (Balkendiagramm)
- **Retourenquote** je Monat in Prozent (Liniendiagramm)

Oben eine Kopfzeile mit Erstellungsdatum und ausgewertetem Zeitraum.

## Stack

- Python 3.11+
- [pandas](https://pandas.pydata.org/) (Tabellenarbeit)
- [matplotlib](https://matplotlib.org/) (Diagramme, als base64-PNG in die Seite eingebettet)
- `sqlite3` (Standardbibliothek)

Bewusst wenige Abhaengigkeiten. Kein Webserver, keine laufende Anwendung.

## Voraussetzungen

- Python 3.11 oder neuer (`python --version`)

## Setup

```bash
# 1. In den Projektordner wechseln
cd 27-daten-dashboard

# 2. Virtuelle Umgebung anlegen und aktivieren
python -m venv .venv
# Windows (PowerShell):
.venv\Scripts\Activate.ps1
# macOS / Linux:
source .venv/bin/activate

# 3. Abhaengigkeiten installieren
pip install -r requirements.txt
```

## Starten

Ein einziger reproduzierbarer Befehl baut alles von den Rohdaten bis zur Seite:

```bash
python run_pipeline.py
```

Danach `dashboard.html` im Browser oeffnen.

Du kannst auch jeden Schritt einzeln laufen lassen (gut zum Pruefen):

```bash
python build_db.py     # erzeugt data/shop.db (Produkte + Retouren)
python clean.py        # erzeugt data/bereinigt.csv + data/doppelte.csv + Statistik
python metrics.py      # erzeugt data/kennzahlen.json
python validate.py     # prueft Plausibilitaet, bricht bei Fehler ab
python dashboard.py    # erzeugt dashboard.html
```

## Aufbau

```
27-daten-dashboard/
├── data/
│   ├── bestellungen-2025-01.csv   Roh-Export Januar (DD.MM.YYYY, Komma/Punkt gemischt)
│   ├── bestellungen-2025-02.csv   Roh-Export Februar (ISO-Datum, mit Dublette)
│   ├── bestellungen-2025-03.csv   Roh-Export Maerz
│   └── (erzeugt) shop.db, bereinigt.csv, doppelte.csv,
│                 kennzahlen.json, clean_stats.json
├── build_db.py        Baut die SQLite-Beispiel-DB reproduzierbar aus Code
├── clean.py           Schritt 2: bereinigen + zusammenfuehren (27.3)
├── metrics.py         Schritt 3: drei Kennzahlen als benannte Funktionen (27.4)
├── validate.py        Schritt 4: Plausibilitaetsregeln, bricht bei Fehler ab (27.6)
├── dashboard.py       Schritt 5: statisches HTML-Dashboard (27.5)
├── run_pipeline.py    Einstiegspunkt: der EINE reproduzierbare Befehl (27.7)
├── pipeline.md        Zieldefinition + Kennzahl-/Bereinigungs-/Validierungsregeln
├── requirements.txt
├── .gitignore
└── README.md
```

> Hinweis: `data/shop.db` und die uebrigen erzeugten Dateien sind bewusst
> **nicht** eingecheckt (siehe `.gitignore`) – sie entstehen reproduzierbar
> beim Lauf. Eingecheckt sind nur die Roh-CSV als Beispiel-Eingabe.

## Schritt-fuer-Schritt-Bezug zum Kapitel

| Kapitel | Im Code |
|---|---|
| **27.1** Bestandsaufnahme + Zieldefinition | `pipeline.md` |
| **27.2** Datenquelle anbinden (Datei + SQLite, kein MCP noetig) | `clean.py` liest CSV, `metrics.py` liest SQLite |
| **27.3** Bereinigen (Datum/Betrag normalisieren, Dubletten ausweisen, Statistik) | `clean.py` → `bereinigt.csv`, `doppelte.csv`, `clean_stats.json` |
| **27.4** Kennzahlen als einzeln pruefbare Funktionen | `metrics.py`: `monthly_revenue`, `top_products`, `return_rate` → `kennzahlen.json` |
| **27.5** Statisches HTML-Dashboard, offline, kein CDN | `dashboard.py` → `dashboard.html` |
| **27.6** Validieren (Querpruefung „Summe der Teile = Ganzes", Plausibilitaet) | `validate.py` (Exit-Code != 0 bei Verletzung) |
| **27.7** Reproduzierbar mit einem Befehl; tauglich fuer eine geplante Aufgabe | `run_pipeline.py` |

### Absichtlich eingebaute Daten-Probleme (zum Nachvollziehen von 27.3)

Die Roh-CSV enthalten typische Realwelt-Unstimmigkeiten, damit die Bereinigung
etwas zu tun hat:

- **gemischte Datumsformate** (`DD.MM.YYYY` im Januar/Maerz, `YYYY-MM-DD` im Februar)
- **Betraege mal mit Komma, mal mit Punkt** (`19,50` vs. `19.50`)
- **eine Zeile ohne Bestellnummer** (wird verworfen und gezaehlt)
- **eine doppelte Bestellzeile** (Bestellnummer 1018, wird nach `doppelte.csv`
  ausgegeben statt still geloescht)
- **stornierte Bestellungen** (`status = storniert`, fliessen nicht in den Umsatz)

### Automatische Aktualisierung (27.7)

Fuer einen festen Rhythmus richtest du eine lokale geplante Aufgabe in der
Desktop-App von Claude ein (Reiter „Code", Punkt „Scheduled"). Sie laeuft auf
deinem Rechner, solange die App offen und der Rechner wach ist. `/schedule`
passt hier nicht: Es legt seit Version 2.1.332 eine geplante Cloud-Aufgabe an
(*cloud scheduled task*, frueher „Routine"). Die laeuft auf einem frischen Klon
deines GitHub-Repositorys und sieht keine Dateien, die nur auf deinem Rechner
liegen, etwa die erzeugte `data/shop.db`. Am einfachsten beschreibst du die
Aufgabe in einer lokalen Sitzung der Desktop-App:

```text
> Lege eine lokale geplante Aufgabe an: Fuehre jeden Montag um 6 Uhr
  run_pipeline.py aus und benachrichtige mich, wenn validate.py mit
  einem Fehler abbricht.
```

`run_pipeline.py` gibt im Fehlerfall der Validierung einen Exit-Code != 0
zurueck – so kann eine geplante Ausfuehrung gezielt Alarm schlagen.

## Kernhaltung (27.8)

Claude liefert Code und Zahlen schnell – die Verantwortung fuer ihre
Richtigkeit bleibt beim Menschen. Deshalb ist die Validierung hier ein fester
Pipeline-Schritt und kein Zusatz: Verlasse dich nur auf Zahlen aus
ausgefuehrtem Code, nie auf beilaeufig genannte Werte aus dem Chat.
