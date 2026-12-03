# PM Basics – Grundlagen des Projektmanagements

E-Learning zur Lehrveranstaltung *Grundlagen des Projektmanagements* (Produktmarketing und Projektmanagement, 2. Semester).
Sieben Module entlang der Vorlesungsblöcke, durchgängiger Praxisfall **PEAK 0,0**.

Eine Codebasis, zwei Ausgaben:

| Ausgabe | Wofür | Lernstand |
|---|---|---|
| **Web-Version** (GitHub Pages) | Link für Studierende, ohne Login | im Browser des Geräts |
| **SCORM-1.2-Paket** (ZIP) | Upload in Moodle o. ä. | in der Lernplattform, mit Punktzahl und Ergebnis je Testaufgabe |

## Aufbau eines Moduls

1. **Ausgangslage** – Situation im Fall PEAK 0,0, Lernergebnis
2. **Lernen** – Inhalte mit Grafiken, Tabellen, Merksätzen und Folienverweisen
3. **Begriffe** – Lernkarten
4. **Üben** – Runden à 10 Aufgaben aus dem Pool (Auswahl, Mehrfachauswahl, Zuordnen, Einsortieren, Reihenfolge, Text, Zahl)
5. **Rechentrainer** – Aufgaben mit Zufallswerten (Modul 3: Netzplan, Dreipunktschätzung, Earned Value)
6. **Entscheiden** – Fallsimulation; Entscheidungen wirken modulübergreifend auf Termin, Budget und Qualität
7. **Modultest** – 15 Aufgaben (Pool + Zufallsaufgaben), bestanden ab 80 %, beliebig oft wiederholbar

Derzeit ausgearbeitet: **Modul 3 – Projektplanung und Projektcontrolling** (Pilot).

## Entwickeln

Voraussetzung: [Node.js](https://nodejs.org) ab Version 20.

```bash
npm install
npm run dev
```

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver (http://localhost:5173) |
| `npm run check-content` | Inhalte prüfen (Lösungen, IDs, 200 erzeugte Tests je Modul) |
| `npm run build` | Web-Version nach `dist/` |
| `npm run scorm` | SCORM-Paket nach `release/pmbasics-scorm-<version>.zip` |

## Veröffentlichen

**Web:** Jeder Push auf `main` baut und veröffentlicht automatisch unter https://alexanderachatz87.github.io/pmbasics/
(Workflow `.github/workflows/pages.yml`). Einmalig nötig: im Repository unter **Settings → Pages → Source** „GitHub Actions“ wählen.

**Moodle:** `npm run scorm` ausführen und die ZIP-Datei in Moodle als Aktivität *SCORM-Paket* hochladen.
Empfohlene Einstellungen: Bewertungsmethode „Höchste Bewertung“, Anzeige „Aktuelles Fenster“ oder „Neues Fenster“.
Gemeldet werden: `cmi.core.score.raw` (Durchschnitt der besten Modultests), `cmi.core.lesson_status`
(`passed`, sobald alle sieben Modultests bestanden sind) und jede Testaufgabe als `cmi.interactions`.

## Inhalte bearbeiten

- `src/content/kurs.ts` – Kursplan (7 Module) und Fallbeschreibung
- `src/content/modulNN.ts` – Inhalte, Begriffe, Übungen, Entscheidungen und Testzusammenstellung eines Moduls
- `src/lib/generatoren.ts`, `src/lib/netzplan.ts` – Zufallsaufgaben und Netzplanberechnung

Nach Änderungen `npm run check-content` ausführen.

## Rechte

Inhalte und Fallstudie: Alexander Achatz. Alle Rechte vorbehalten.
