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
5. **Rechentrainer** – Aufgaben mit Zufallswerten (Modul 3: Netzplan, Dreipunktschätzung, Earned Value; Modul 6: Risikobewertung; Modul 7: Velocity und Prognose). Module ohne Rechenstoff (1, 2, 4, 5) haben diesen Schritt nicht.
6. **Entscheiden** – Fallsimulation; Entscheidungen wirken modulübergreifend auf Termin, Budget und Qualität
7. **Modultest** – 15 Aufgaben (Pool + Zufallsaufgaben), bestanden ab 80 %, beliebig oft wiederholbar

Alle sieben Module sind ausgearbeitet; Inhalte und Foliennummern folgen dem Foliensatz *Grundlagen des Projektmanagements* (80 Folien).

| Modul | Thema | Folien |
|---|---|---|
| 1 | Projektarbeit und Projektkennzeichnung | 5–16 |
| 2 | Projektabwicklung und Projektorganisation | 17–24 |
| 3 | Projektplanung und Projektcontrolling | 25–39 |
| 4 | Projektführung | 40–45 |
| 5 | Qualitätsmanagement | 46–50 |
| 6 | Risiko- und Stakeholdermanagement | 51–58 |
| 7 | Agiles Projektmanagement und Scrum, Herausforderungen | 59–76 |

## Entwickeln

Voraussetzung: [Node.js](https://nodejs.org) ab Version 20.

```bash
npm install
npm run dev
```

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver (http://localhost:5173) |
| `npm run check-content` | Inhalte prüfen (Lösungen, eindeutige IDs und Elemente, 200 erzeugte Tests je Modul, Zufallsaufgaben) |
| `npm run build` | Web-Version nach `dist/` |
| `npm run scorm` | SCORM-Paket nach `release/pmbasics-scorm-<version>.zip` |

## Veröffentlichen

**Web:** Jeder Push auf `main` baut und veröffentlicht automatisch unter https://alexanderachatz87.github.io/pmbasics/
(Workflow `.github/workflows/pages.yml`). Einmalig nötig: im Repository unter **Settings → Pages → Source** „GitHub Actions“ wählen.

**Moodle:** `npm run scorm` ausführen und die ZIP-Datei in Moodle als Aktivität *SCORM-Paket* hochladen.
Empfohlene Einstellungen: Bewertungsmethode „Höchste Bewertung“, Anzeige „Aktuelles Fenster“ oder „Neues Fenster“.
Gemeldet werden: `cmi.core.score.raw` (Durchschnitt der besten Modultests), `cmi.core.lesson_status`
(`passed`, sobald alle sieben Modultests bestanden sind), jede Testaufgabe als `cmi.interactions`
und die Bearbeitungszeit je Sitzung als `cmi.core.session_time` (Moodle summiert sie zur Gesamtzeit).

### Regeln für die Modultests

- **Freischaltung:** Der Test eines Moduls lässt sich erst starten, wenn alle anderen Schritte des Moduls
  erledigt sind (Ausgangslage, Lernen, Begriffe, Üben, ggf. Rechentrainer, Entscheiden).
- **Keine Rückmeldung im Test:** Während des Tests wird nicht angezeigt, ob eine Antwort stimmt; am Ende nur
  das Ergebnis in Prozent, keine Lösungen. Einfachauswahl wird erst mit „Antwort speichern“ abgegeben,
  Zuordnungen werden im Test per Auswahlliste gelöst. Übungen und Rechentrainer behalten die Rückmeldung.
- **Versuche:** Ein Versuch zählt beim Start. `VERSUCHE_FREI` (3) Versuche je Modul sind frei, danach ist
  ein neuer Versuch erst `WARTEZEIT_H` (24) Stunden nach dem letzten möglich. Beide Werte stehen in
  `src/lib/fortschritt.tsx`; `WARTEZEIT_H = 0` hebt die Wartezeit auf. Gewertet wird das beste Ergebnis.
- **Grenzen:** Die Wartezeit richtet sich nach der Uhr des Geräts, und der Lernstand liegt in
  `cmi.suspend_data`. Wer sich mit Browser-Entwicklerwerkzeugen auskennt, kann das umgehen. Die Regeln
  erschweren also das bloße Durchprobieren, ersetzen aber keine Aufsicht. Für eine verlässliche Note
  empfiehlt sich zusätzlich ein kurzer beaufsichtigter Teil (z. B. Moodle-Test oder Klausurfrage).

## Inhalte bearbeiten

- `src/content/kurs.ts` – Kursplan (7 Module) und Fallbeschreibung
- `src/content/modulNN.ts` – Inhalte, Begriffe, Übungen, Entscheidungen und Testzusammenstellung eines Moduls
- `src/lib/generatoren.ts`, `src/lib/netzplan.ts` – Zufallsaufgaben und Netzplanberechnung
- `src/components/grafiken/` – Grafiken (`Grafiken.tsx` für Modul 3, `Weitere.tsx` für die übrigen Module)

Nach Änderungen `npm run check-content` ausführen.

## Rechte

Inhalte und Fallstudie: Alexander Achatz. Alle Rechte vorbehalten.
