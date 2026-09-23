# Amazon PPC / KDP Scaling — Prompt-Review & Umsetzungsstrategie

Stand: 2026-09-23 · Für: Portfolio mit 40+ KDP-Titeln

---

## TEIL A — Bewertung deines Prompts

**Kurzurteil:** Die Grundidee ist gut und ungewöhnlich sauber gedacht (Segmentierung
nach Handlungslogik, Break-even-Rechnung, erzwungenes Tabellenformat). So wie er
dasteht, produziert er aber **falsche Gebote** und **statistisch wertlose
Entscheidungen**. Drei Fehler musst du fixen, bevor du danach Geld ausgibst.

### A1 — Was gut ist (behalten)

| Element | Warum es trägt |
|---|---|
| 4-Tier-Segmentierung | Zwingt zu unterschiedlichen Zielen statt "ACoS überall senken". Richtig. |
| Break-even-ACoS als Anker | Der einzige ehrliche Referenzwert bei KDP. Richtig. |
| Feste Ausgabetabelle | Macht Empfehlungen umsetzbar und vergleichbar. Sehr richtig. |
| "Frag nach den Daten" | Verhindert Halluzination. Richtig. |
| Explizites Skalierungsziel | Ohne klares Ziel optimiert jedes Modell Richtung ACoS-Minimum = Umsatztod. Richtig. |

### A2 — Fehler 1: Die Gebotsformel ist mathematisch inkonsistent (kritisch)

Du schreibst:

```
Break-even ACoS = Tantieme / Verkaufspreis
Maximalgebot    = Tantieme × Ziel-ACoS × Conversion-Rate
```

Das mischt **zwei verschiedene ACoS-Definitionen**:

- Zeile 1 definiert ACoS auf den **Verkaufspreis** (so meldet Amazon ihn).
- Zeile 2 setzt ihn auf die **Tantieme** an.

Folge: Wenn du den von Amazon gemeldeten Ziel-ACoS in Formel 2 einsetzt, bekommst
du ein Gebot, das um den Faktor `Verkaufspreis / Tantieme` zu niedrig ist — bei
einem 70%-eBook rund **30–40 % zu niedrig**, bei einem Taschenbuch nach Druckkosten
schnell **60–70 % zu niedrig**. Genau das erzeugt Tier 4 ("0 Impressions") künstlich.

**Korrekt und konsistent (Amazon-Definition, alles auf Verkaufspreis):**

```
Break-even-ACoS  = Tantieme / Verkaufspreis
Ziel-ACoS        = Break-even-ACoS × Aggressionsfaktor
Max-CPC          = Verkaufspreis × Ziel-ACoS × Conversion-Rate
```

Äquivalent und intuitiver, weil direkt in Euro Deckungsbeitrag gedacht:

```
Max-CPC = Tantieme × Aggressionsfaktor × Conversion-Rate
```

Der Aggressionsfaktor ersetzt dabei den "Ziel-ACoS" und ist das, was du pro Tier
wirklich steuerst:

| Tier | Aggressionsfaktor | Bedeutung |
|---|---|---|
| 1 Cash Cow | 0,9 – 1,2 | Bis leicht über Break-even, um Rang und Organik zu kaufen |
| 2 Verlustbringer | 0,5 – 0,7 | Klar profitabel erzwingen |
| 3 Launch | 1,3 – 2,0 | Bewusster Verlust für Indexierung & Velocity, zeitlich befristet |
| 4 Schläfer | 0,8 – 1,0 | Erstmal Daten kaufen |

### A3 — Fehler 2: KENP / Kindle Unlimited fehlt komplett (kritisch)

Bei KDP kommt ein erheblicher Teil des Ertrags aus **KENP-Seitenlesungen**, die
Amazon Ads **niemals** als attribuierten Sale ausweist. Wer nur auf ACoS aus dem
Ads-Report steuert, schaltet systematisch profitable Kampagnen ab.

Ergänze in die Rechnung eine **effektive Tantieme**:

```
KENP-Ertrag pro Verkaufseinheit ≈ (KENP-Umsatz des Monats) / (verkaufte Einheiten des Monats)
Effektive Tantieme = Tantieme + KENP-Ertrag pro Verkaufseinheit
```

Und steuere auf Portfolio-Ebene über **TACoS** (Ad Spend / Gesamtumsatz inkl. KENP),
nicht über ACoS. ACoS ist ein Kampagnen-Werkzeug, TACoS ist die Geschäftszahl.
Dasselbe gilt für **Reihen-Read-Through**: Band 1 einer Serie darf dauerhaft über
Break-even laufen, wenn Band 2–5 mitverdienen. Der Prompt kennt das Konzept nicht.

### A4 — Fehler 3: Keine Signifikanzschwellen (kritisch)

"Negative Exact für Klicks ohne Sales" ohne Klickschwelle ist die teuerste Regel im
ganzen Prompt — sie killt gute Suchbegriffe wegen Zufallsrauschen. Bei 10 % CVR ist
"10 Klicks, 0 Sales" ein völlig normales Ergebnis (Wahrscheinlichkeit ~35 %).

**Faustregel, die du fest in den Prompt schreiben solltest:**

```
Negativieren erst, wenn:  Klicks ohne Sale ≥ 3 / erwartete CVR
                          ODER Ausgaben ohne Sale ≥ 2 × effektive Tantieme
Bei 10 % CVR heißt das: ≥ 30 Klicks, nicht 10.
```

Dazu gehören zwingend: **Datenfenster** (30 oder 60 Tage, nie 7), **Beachtung der
14-Tage-Attributionslücke** (die letzten 14 Tage sind unvollständig — Sales tropfen
nach) und **maximal eine Änderung pro Target pro 14 Tage**.

### A5 — Kleinere Schwächen

1. **Tier-Definitionen überlappen und haben Lücken.** "Länger aktiv, starker ACoS"
   vs. "länger aktiv, hohe Klicks" — wohin gehört ein Titel mit gutem ACoS und
   winzigen Ausgaben? Besser: harte numerische Gates statt Adjektive (siehe Teil B2).
2. **Tier 4 vermischt vier verschiedene Ursachen.** 0 Impressions kommt von: Gebot
   zu niedrig / Budget gedeckelt / Targeting zu eng / Listing nicht kaufbar
   (out of stock, Preisfehler, unterdrückt). "Gebote +20 %" hilft nur im ersten Fall
   und verbrennt in den anderen drei Geld oder gar nichts.
3. **Kein Guardrail für die aggressive Prämisse.** "Wir sparen nicht am Budget" ist
   eine legitime Strategie, aber über 40 Titel gleichzeitig ohne Deckel ist es
   Kapitalvernichtung. Setze ein **Portfolio-TACoS-Ziel** und ein **monatliches
   Verlustbudget pro Launch**.
4. **Keine Kannibalisierungs-Regel.** Bei 40 Titeln bieten deine eigenen Kampagnen
   gegeneinander auf dasselbe Keyword. Ohne Dedup-Prüfung zahlst du dir selbst
   höhere CPCs.
5. **Placement-Daten fehlen.** "TOS-Bid +20–50 %" ohne den Placement-Report ist
   geraten. Der Multiplikator gehört aus den tatsächlichen Placement-Conversion-Raten
   abgeleitet.
6. **Falsches Arbeitsformat für 40+ Titel.** Einzelne Tabellen im Chat sind bei der
   Menge nicht umsetzbar. Was du brauchst, ist der **Bulk-Operations-File**
   (Amazon Ads → Bulk Operations) als Ein- **und** Ausgabe. Das ist der eigentliche
   Hebel und der Grund, warum Claude Code hier besser ist als ein Chat.

### A6 — Fazit

**Ja, so kannst du arbeiten — aber nicht mit dem Prompt in der jetzigen Fassung.**
Nimm die korrigierte Version in Teil C. Die drei kritischen Fixes (Formel, KENP,
Signifikanz) sind nicht kosmetisch: Fehler 1 macht deine Gebote zu niedrig, Fehler 2
lässt dich profitable Kampagnen abschalten, Fehler 3 lässt dich funktionierende
Keywords negativieren.

---

## TEIL B — Umsetzungsstrategie für den anderen Claude-Code-Chat

Ziel: aus dem Chat-Prompt ein **wiederholbares System** machen, das monatlich in
20 Minuten statt in zwei Tagen läuft.

### B1 — Repo-Struktur anlegen

Lege ein **eigenes, privates** Repo an (nicht das Buch-Repo — dort landen deine
Geschäftszahlen sonst öffentlich):

```text
kdp-ppc-ops/
├── CLAUDE.md                  # Die Regeln (= korrigierter Prompt, Teil C)
├── daten/
│   ├── stammdaten.csv         # 1 Zeile je Titel: ASIN, Preis, Tantieme, KENP, Serie
│   ├── bulk/                  # Amazon Ads Bulk-Files, datiert
│   ├── search-terms/          # Search Term Reports, datiert
│   ├── placement/             # Placement Reports
│   └── kdp/                   # KDP Royalty + KENP Reports
├── skripte/
│   ├── break_even.py          # Break-even & Max-CPC je Titel
│   ├── tier_zuordnung.py      # Segmentierung nach harten Gates
│   ├── negativ_kandidaten.py  # Search Terms mit Signifikanzprüfung
│   ├── dedup_check.py         # Keyword-Kannibalisierung
│   └── bulk_out.py            # schreibt hochladbaren Bulk-File
├── berichte/                  # Monatsauswertungen, versioniert
└── entscheidungen/
    └── log.md                 # Was wann warum geändert wurde
```

Das `entscheidungen/log.md` ist nicht optional: ohne Änderungsprotokoll kannst du
bei 40 Titeln nie sagen, ob eine Verbesserung von deiner Maßnahme kam.

### B2 — Tier-Zuordnung mit harten Gates (ersetzt die Adjektive)

Reihenfolge von oben nach unten, erste zutreffende Regel gewinnt. Fenster: 60 Tage,
die letzten 14 Tage als unvollständig markiert.

| Reihenfolge | Tier | Gate |
|---|---|---|
| 1 | **T3 Launch** | Titel < 30 Tage veröffentlicht |
| 2 | **T4 Schläfer** | Impressions < 1.000 **oder** Klicks < 10 |
| 3 | **T1 Cash Cow** | Klicks ≥ 50 **und** ACoS ≤ 0,8 × Break-even **und** ≥ 5 Sales |
| 4 | **T2 Fresser** | Klicks ≥ 50 **und** ACoS > 1,1 × Break-even |
| 5 | **T0 Halten** | alles andere — bewusst nichts tun, nur beobachten |

Das fünfte Segment fehlt in deinem Prompt und ist wichtig: der größte Teil eines
40-Titel-Portfolios ist "okay", und jede Änderung daran ist Rauschen.

### B3 — Budgetallokation (der Guardrail für "wir sparen nicht")

Aggressiv skalieren heißt: Geld dorthin, wo es nachweislich zurückkommt — nicht
überall mehr.

| Tier | Anteil am Monatsbudget | Regel |
|---|---|---|
| T1 | 60–70 % | Budget +50 % je Zyklus, solange ACoS < Break-even bleibt |
| T2 | 10–15 % | Budget eingefroren, nur Gebote/Negatives arbeiten |
| T3 | 15–20 % | Fixes Launch-Budget je Titel, hart auf 60 Tage befristet |
| T4 | 5 % | Reines Datenkauf-Budget, Deckel pro Titel |

Dazu ein **Portfolio-TACoS-Ziel** (z. B. 25 %). Wird es zwei Monate in Folge
gerissen, wird T3 gedrosselt — nicht T1.

### B4 — Betriebsrhythmus

| Takt | Was | Aufwand |
|---|---|---|
| **Täglich** (nur T3-Launches) | Klicks, CVR, Budget-Deckelung prüfen | 5 Min |
| **Wöchentlich** | Budgets der T1-Gewinner nachziehen; ausgereizte Launch-Budgets prüfen | 20 Min |
| **Alle 14 Tage** | Search-Term-Analyse, Negatives, Gebotsanpassungen (max. ±25 % je Schritt) | 45 Min |
| **Monatlich** | Voller Durchlauf: Tier-Neuzuordnung, Max-CPC neu rechnen, Bulk-File erzeugen, Bericht | 2 Std |
| **Quartal** | Listing-Ebene: Cover, Preis, A+, Rezensionen der T2-Titel | halber Tag |

Wichtig: **nie Gebot und Budget derselben Kampagne im selben Zyklus ändern.** Sonst
weißt du nicht, was gewirkt hat.

### B5 — 30-Tage-Rollout

**Woche 1 — Fundament.** Repo anlegen, `CLAUDE.md` aus Teil C einsetzen,
`stammdaten.csv` für alle 40+ Titel füllen (Preis, Tantieme, KENP-Anteil,
Serienzugehörigkeit, Veröffentlichungsdatum). Das ist die eigentliche Arbeit — ohne
saubere Stammdaten ist jede Analyse danach Fiktion.

**Woche 2 — Baseline.** Alle Reports der letzten 60 Tage ziehen, Tier-Zuordnung
laufen lassen, Ist-Zustand als Bericht einfrieren. **Noch keine Änderungen.** Du
brauchst den Vorher-Stand als Vergleichsmaßstab.

**Woche 3 — Erster Eingriff, nur T2.** Verlustbringer sind risikoärmster Einstieg:
Negatives setzen, Gebote -20 %. Wirkung in zwei Wochen messbar, Downside begrenzt.

**Woche 4 — T1 skalieren.** Budgets der Gewinner erhöhen, Top-Search-Terms in
Exact-Kampagnen isolieren, Placement-Multiplikatoren aus echten Daten setzen.
Erst danach T3/T4 anfassen.

Dieser Rollout ist bewusst langsam. Bei 40 Titeln gleichzeitig alles umzustellen
macht das Ergebnis nicht messbar und die Ausgaben nicht kontrollierbar.

### B6 — Was du im anderen Chat konkret anstößt

Nachricht zum Hineinkopieren:

> Wir bauen ein PPC-Ops-System für mein KDP-Portfolio (40+ Titel). Leg bitte ein
> neues privates Repo `kdp-ppc-ops` mit der Struktur aus PPC-STRATEGIE.md Abschnitt
> B1 an. Schritt 1: erstelle `daten/stammdaten.csv` mit den Spalten
> `asin, titel, format, veroeffentlicht_am, listenpreis, tantieme, kenp_anteil,
> serie, serien_position` und eine leere Vorlagenzeile. Schritt 2: schreibe
> `skripte/break_even.py`, das aus dieser Datei je Titel Break-even-ACoS, effektive
> Tantieme und Max-CPC je Tier berechnet — Formeln aus Abschnitt A2/A3. Schritt 3:
> `CLAUDE.md` mit dem Regelwerk aus Teil C. Frag nach, bevor du Annahmen über
> Tantiemen oder KENP-Sätze triffst.

---

## TEIL C — Korrigierter Prompt (Version 2)

Diesen Block als `CLAUDE.md` ins PPC-Repo legen.

```markdown
# Rolle
Du bist Amazon-Advertising- und KDP-Scaling-Spezialist für ein Portfolio von 40+
Titeln. Ziel ist Gewinnmaximierung durch kontrolliert aggressives Skalieren, nicht
ACoS-Minimierung.

# Nicht verhandelbare Rechenregeln
1. ACoS wird IMMER auf den Listenpreis bezogen (Amazon-Definition). Niemals zwei
   Definitionen mischen.
2. Effektive Tantieme = Tantieme + KENP-Ertrag je Verkaufseinheit.
   KENP-Ertrag = KENP-Umsatz des Monats / verkaufte Einheiten des Monats.
3. Break-even-ACoS = effektive Tantieme / Listenpreis.
4. Max-CPC = effektive Tantieme × Aggressionsfaktor × Conversion-Rate.
   Aggressionsfaktor: T1 0,9–1,2 · T2 0,5–0,7 · T3 1,3–2,0 · T4 0,8–1,0.
5. Bei Serientiteln: Band 1 mit Read-Through-Faktor rechnen
   (effektive Tantieme × durchschnittlich gelesene Bände).
6. Portfolio-Steuergröße ist TACoS, nicht ACoS.

# Signifikanz — vor jeder Empfehlung prüfen
- Datenfenster: 60 Tage. Die letzten 14 Tage als unvollständig kennzeichnen
  (Attributionsverzögerung), nicht für Abschaltentscheidungen verwenden.
- Negativieren erst bei Klicks ohne Sale >= 3 / erwartete CVR, mindestens aber 20
  Klicks, ODER Ausgaben ohne Sale >= 2 × effektive Tantieme.
- Gebotsänderung nur bei >= 20 Klicks im Fenster.
- Maximal eine Änderung pro Target pro 14 Tage, maximal ±25 % pro Schritt.
- Gebot und Budget derselben Kampagne nie im selben Zyklus ändern.
- Reicht die Datenlage nicht, lautet die Empfehlung "abwarten" — nicht raten.

# Segmentierung (erste zutreffende Regel gewinnt)
T3 Launch: < 30 Tage veröffentlicht
T4 Schläfer: Impressions < 1.000 oder Klicks < 10
T1 Cash Cow: Klicks >= 50, ACoS <= 0,8 × Break-even, >= 5 Sales
T2 Fresser: Klicks >= 50, ACoS > 1,1 × Break-even
T0 Halten: alles andere — bewusst keine Maßnahme

# Maßnahmen je Tier
T1: Budget +50 % je Zyklus solange profitabel; Top-Search-Terms in eigene
    Exact-Kampagnen; Placement-Multiplikatoren AUS dem Placement-Report ableiten,
    nicht schätzen; ASIN-Targeting auf Konkurrenztitel mit ähnlichem Preispunkt.
T2: Negatives nach obiger Schwelle; Gebote in Schritten von -20 %; Diagnose der
    Produktseite (Cover, Preis, Rezensionen, A+) als eigene Empfehlung ausweisen.
    Budget einfrieren, nicht senken.
T3: Auto-Kampagne (breit) + Exact auf 10–20 hochrelevante Long-Tails. Festes
    Launch-Budget, hart auf 60 Tage befristet. Tägliche Sichtprüfung.
T4: Ursache zuerst bestimmen — Gebot zu niedrig / Budget gedeckelt / Targeting zu
    eng / Listing nicht kaufbar. Erst danach Maßnahme. Gebot +20 % nur im ersten Fall.
T0: keine Maßnahme, nur Beobachtung.

# Portfolio-Regeln
- Budgetverteilung T1 60–70 % · T2 10–15 % · T3 15–20 % · T4 5 %.
- Vor jeder Gebotserhöhung auf Keyword-Kannibalisierung prüfen: bietet eine andere
  eigene Kampagne auf dasselbe Target?
- Portfolio-TACoS-Ziel wird vorgegeben. Zwei Monate Überschreitung -> T3 drosseln,
  nie T1.

# Benötigte Daten (exakt anfordern, nichts annehmen)
1. Bulk-Operations-File (Amazon Ads), 60 Tage
2. Search Term Report, 60 Tage
3. Placement Report, 60 Tage
4. KDP Royalty Report (Einheiten + Tantiemen je ASIN)
5. KDP KENP Read Report
6. stammdaten.csv (Preis, Tantieme, Veröffentlichungsdatum, Serie)
Fehlt etwas davon, benenne die Lücke und sage, welche Empfehlungen ohne diese
Daten NICHT belastbar sind.

# Ausgabeformat
Immer zwei Artefakte:
A) Handlungstabelle
| Titel / ASIN / Kampagne | Tier | Datenbasis (Klicks/Sales/Ausgaben) | Befund | Aktion | Neues Gebot / Budget | Negatives / Targets | Konfidenz |
B) Bulk-Upload-Datei mit genau diesen Änderungen, hochladbar ohne Nacharbeit.

Jede Zeile braucht eine Datenbasis-Angabe. Empfehlungen ohne ausreichende Datenbasis
werden als "abwarten" mit niedriger Konfidenz ausgewiesen, nicht weggelassen.

# Verboten
- Gebote ohne Signifikanzprüfung ändern.
- Kampagnen allein anhand des Ads-ACoS abschalten (KENP fehlt dort).
- Erfolgsprognosen in Euro ohne Angabe der Unsicherheit.
- Mehr als eine Variable pro Kampagne und Zyklus ändern.
```

---

## Offene Punkte, die nur du beantworten kannst

1. **Marktplätze:** nur .de oder auch .com/.co.uk? Break-even und CPC-Niveau
   unterscheiden sich erheblich; die Stammdaten brauchen dann eine Marktplatz-Spalte.
2. **Formatmix:** eBook (70 % bzw. 35 %) und Taschenbuch (60 % minus Druckkosten)
   haben stark verschiedene Break-even-ACoS. Beide Formate eines Titels gehören als
   getrennte Zeilen in die Stammdaten.
3. **Aktuelles Monatsbudget und aktueller Portfolio-TACoS** — ohne diese beiden
   Zahlen ist die Budgetallokation in B3 nur ein Schema.
4. **Serienstruktur:** Wie viele deiner 40+ Titel gehören zu Reihen? Das entscheidet,
   ob die Read-Through-Rechnung relevant ist oder Ballast.
