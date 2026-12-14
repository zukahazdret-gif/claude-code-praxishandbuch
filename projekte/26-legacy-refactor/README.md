# Projekt 26 – Legacy-Code verstehen, testen & refaktorieren

Begleit-Übungsprojekt zu **Kapitel 26** des Buches *„Claude Code – Das Praxishandbuch"*.

Hier übst du den nicht verhandelbaren Vier-Schritte-Ablauf aus dem Kapitel an
echtem, lauffähigem Code: **verstehen → absichern → sicher verbessern → prüfen lassen.**

Das Übungsobjekt ist eine bewusst „alte", gewachsene Funktion `calculateOrderTotal()`
in `src/legacy/pricing.js`: eine überlange Funktion mit tief verschachtelten
Verzweigungen, magischen Zahlen und ein paar stillen Macken. Sie **funktioniert** –
aber niemand würde sie ohne Sicherheitsnetz anfassen wollen. Genau dafür liegt eine
**charakterisierende Test-Suite** bei, die das heutige Verhalten einfriert.

---

## Voraussetzungen

- **Node.js ≥ 18** (nutzt den eingebauten Test-Runner `node --test` – keine externen Dependencies).
- Optional: **Claude Code** im Projektordner, um die Refactoring-Aufgabe wie im Kapitel durchzuspielen.

Prüfen:

```bash
node --version   # sollte v18 oder höher zeigen
```

---

## Setup & Test

```bash
npm install      # installiert nichts Externes, richtet nur das Projekt ein
npm test         # führt die charakterisierenden Tests aus
```

Erwartetes Ergebnis: **18 Tests grün** gegen den unveränderten Legacy-Code.
Dieses grüne Netz ist die Voraussetzung für alles Weitere.

---

## Projektstruktur

```
26-legacy-refactor/
├── package.json                     # npm install / npm test
├── README.md                        # diese Datei
├── .gitignore                       # node_modules, .env etc.
├── src/
│   └── legacy/
│       └── pricing.js               # das Legacy-Übungsobjekt (refaktorieren!)
├── test/
│   └── pricing.test.js              # charakterisierende Tests (Sicherheitsnetz)
└── solution/
    └── pricing.refactored.js        # Lösungs-HINWEIS – erst selbst probieren!
```

---

## Die Refactoring-Aufgabe – Schritt für Schritt

Arbeite genau in dieser Reihenfolge. Sie ist im Kapitel heilig: erst verstehen,
dann absichern, dann verbessern, dann prüfen lassen – **nie umgekehrt.**

### Schritt 0 – Sicherheitsnetz prüfen
Lass zuerst `npm test` laufen. Erst wenn alle 18 Tests grün sind, geht es los.
Ein charakterisierender Test, der rot startet, beschreibt kein echtes Verhalten.

### Schritt 1 – Verstehen (Plan-Modus, Kapitel 9)
Starte Claude Code und bleibe schreibgeschützt im Plan-Modus. Neue Sitzungen
starten seit Version 2.1.284 im Auto-Modus. In den Plan-Modus wechselst du mit
Shift+Tab, mit `/plan` vor deinem Auftrag oder gleich beim Start mit
`claude --permission-mode plan`:

> „Wir arbeiten im Plan-Modus, du änderst nichts. Erkläre mir die Funktion
> `calculateOrderTotal()` in `src/legacy/pricing.js`: Welche Eingaben erwartet
> sie, welche Sonderfälle und Macken behandelt sie, und welche Verzweigungen sind
> so verschachtelt, dass ihr Verhalten unklar ist? Gib mir am Ende die drei
> riskantesten Stellen."

Halte die Erkenntnisse bei Bedarf in einer `CLAUDE.md` fest (Kapitel 7).

### Schritt 2 – Absichern (charakterisierende Tests)
Die Tests in `test/pricing.test.js` sind als Vorlage bereits da. Übe trotzdem,
Claude **selbst** zusätzliche charakterisierende Tests erzeugen zu lassen:

> „Schreibe weitere charakterisierende Tests für `calculateOrderTotal()`. Ziel ist
> NICHT, Fehler zu korrigieren, sondern das aktuelle Verhalten exakt festzuhalten –
> auch ungewöhnliche Ergebnisse. Decke fehlende Verzweigungen ab. Lass die Tests
> danach laufen und zeig mir, dass sie grün sind."

Wichtig: Die Suite muss gegen den **unveränderten** Code grün sein.

### Schritt 3 – Verbessern (kleine, gecheckpointete Schritte)
Jetzt – und erst jetzt – baust du die Struktur um. Ein Schritt, ein Test, ein Urteil.
Beispiel-Aufträge, jeweils einzeln:

> „Extrahiere ausschließlich die Rabattberechnung aus `calculateOrderTotal()` in eine
> eigene Funktion `calcVolumeDiscount()`. Ändere sonst nichts am Verhalten. Lass danach
> `npm test` laufen und zeig mir das Ergebnis."

Bleiben die Tests grün → nächster Schritt (Steuer extrahieren, Versand extrahieren,
magische Zahlen zu Konstanten, …). Werden sie rot → mit **Rewind** (Kapitel 9) auf den
letzten grünen Stand zurück und kleiner ansetzen. Rewind löst du selbst aus: mit
`/rewind` oder zweimal Esc bei leerer Eingabe, dann „Restore code". Zurück kommt nur,
was Claude über seine Datei-Werkzeuge geändert hat. Änderungen durch Shell-Befehle
wie `sed -i` bleiben stehen.

> **Regel:** Refactoring hält das Verhalten konstant. Die Macken (fehlendes `qty` → 1,
> negativer Betrag bei Gutschein > 100 %, keine Steuer bei unbekanntem Land) bleiben
> erhalten. Echte Bugfixes sind ein **separater**, bewusster Schritt mit eigenem Commit –
> niemals heimlich im Refactoring.

### Schritt 4 – Prüfen lassen (Review)
Lass einen `code-reviewer`-Subagenten (Kapitel 17) und die gestuften Reviews laufen:

```text
/code-review high
/security-review
```

Seit Version 2.1.328 meldet `/code-review` nur noch Fehler und Verstöße gegen deine
`CLAUDE.md`, fürs Aufräumen ist `/simplify` zuständig. `/security-review` vergleicht
deinen Branch mit dem Standard-Branch von `origin` und braucht deshalb ein Remote mit
diesem Namen.

Der Reviewer findet und begründet, **du** entscheidest. Nach jeder daraus folgenden
Änderung müssen die Tests wieder grün sein.

---

## Lösungs-Hinweis

`solution/pricing.refactored.js` zeigt **ein** mögliches Ziel: dieselbe Logik in kleine,
benannte Funktionen zerlegt, Verhalten identisch. Erst selbst üben, dann vergleichen.

So prüfst du, dass die Lösung dieselbe Suite besteht: In `test/pricing.test.js` den
Import-Pfad oben temporär von `../src/legacy/pricing.js` auf
`../solution/pricing.refactored.js` umstellen und `npm test` laufen lassen – weiterhin
18× grün.

---

*Bezug: Kapitel 26 – „Projekt 3: Legacy-Code verstehen, testen & refaktorieren".*
