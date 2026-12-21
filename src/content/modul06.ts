import type { Aufgabe, Modul } from '../types';
import { auswahl, mischen } from '../lib/zufall';
import { risikoAufgabe } from '../lib/generatoren';

// Modul 6 – Risiko- und Stakeholdermanagement (Folien 51–58)

const REGISTER = {
  kopf: ['ID', 'Risiko', 'W', 'A'],
  zeilen: [
    ['R1', 'Rohstofflieferung verzögert sich', '2', '3'], ['R2', 'Handelskette lehnt Listung ab', '1', '3'],
    ['R3', 'Kreativagentur fällt aus', '1', '2'], ['R4', 'Schlechtwetter beim Event', '3', '1'], ['R5', 'Rohstoffpreise steigen', '2', '2'],
  ],
};

const uebungen: Aufgabe[] = [
  // --- Prozess ---
  {
    id: 'm6-def', typ: 'mc',
    frage: 'Was ist ein Risiko im Projekt?',
    optionen: ['Ein mögliches Ereignis mit Wirkung auf die Projektziele', 'Ein bereits eingetretener Schaden', 'Jede Aufgabe mit hohem Aufwand', 'Eine Abweichung im Statusbericht'],
    loesung: 0,
  },
  {
    id: 'm6-risiko-problem', typ: 'kategorien',
    frage: 'Risiko oder Problem?',
    kategorien: ['Risiko', 'Problem'],
    elemente: [
      ['Der Lieferant könnte im Sommer Engpässe haben.', 0], ['Beim Event könnte es regnen.', 0], ['Eine Handelskette könnte die Listung ablehnen.', 0],
      ['Die Agentur hat die Frist für die Entwürfe verpasst.', 1], ['Die Rohstoffpreise sind um 10 % gestiegen.', 1],
    ],
    erklaerung: 'Ein Risiko ist ein möglicher künftiger Schaden, ein Problem ist bereits eingetreten.',
  },
  {
    id: 'm6-prozess', typ: 'reihenfolge',
    frage: 'Bringen Sie den Risikomanagement-Prozess in die richtige Reihenfolge.',
    elemente: ['Identifizieren', 'Bewerten', 'Planen', 'Umsetzen', 'Überwachen'],
  },
  {
    id: 'm6-prozess-inhalt', typ: 'zuordnen',
    frage: 'Was geschieht in welchem Schritt?',
    paare: [
      ['Identifizieren', 'Brainstorming, Checklisten'],
      ['Bewerten', 'Wahrscheinlichkeit × Auswirkung'],
      ['Planen', 'Strategien und Maßnahmen'],
      ['Umsetzen', 'Maßnahmen durchführen'],
      ['Überwachen', 'Laufend im Statusbericht'],
    ],
  },

  // --- Bewertung ---
  {
    id: 'm6-score-formel', typ: 'mc',
    frage: 'Wie wird der Score im Risikoregister berechnet?',
    optionen: ['Eintrittswahrscheinlichkeit × Auswirkung', 'Eintrittswahrscheinlichkeit + Auswirkung', 'Auswirkung − Eintrittswahrscheinlichkeit', 'Kosten der Maßnahme × Auswirkung'],
    loesung: 0,
  },
  {
    id: 'm6-score-r1', typ: 'zahl',
    frage: 'Risikoregister der Vorlesung: Wie hoch ist der Score von R1?',
    tabelle: REGISTER,
    loesung: 6,
    erklaerung: 'W 2 × A 3 = 6. R1 hat den höchsten Score im Register.',
  },
  {
    id: 'm6-score-hoechst', typ: 'mc',
    frage: 'Risikoregister der Vorlesung: Welches Risiko hat den höchsten Score?',
    tabelle: REGISTER,
    optionen: ['R1 Rohstofflieferung verzögert sich', 'R2 Handelskette lehnt Listung ab', 'R4 Schlechtwetter beim Event', 'R5 Rohstoffpreise steigen'],
    loesung: 0, fest: true,
    erklaerung: 'R1 = 6, R2 = 3, R3 = 2, R4 = 3, R5 = 4.',
  },
  {
    id: 'm6-score-gleich', typ: 'mehrfach',
    frage: 'Risikoregister der Vorlesung: Welche zwei Risiken haben denselben Score? (Mehrere Antworten richtig)',
    tabelle: REGISTER,
    optionen: ['R1', 'R2', 'R3', 'R4', 'R5'],
    loesungen: [1, 3],
    erklaerung: 'R2: 1 × 3 = 3; R4: 3 × 1 = 3. Gleicher Score, aber unterschiedliches Profil: R2 ist selten, aber gravierend; R4 ist wahrscheinlich, aber mit geringer Wirkung.',
  },
  {
    id: 'm6-matrix-achsen', typ: 'mehrfach',
    frage: 'Welche beiden Achsen hat die Risikomatrix? (Mehrere Antworten richtig)',
    optionen: ['Eintrittswahrscheinlichkeit', 'Auswirkung', 'Kosten der Maßnahme', 'Macht', 'Interesse'],
    loesungen: [0, 1],
    erklaerung: 'Macht und Interesse sind die Achsen der Stakeholderanalyse.',
  },
  {
    id: 'm6-matrix-ecke', typ: 'mc',
    frage: 'Wo liegen in der Risikomatrix die Risiken, die zuerst behandelt werden müssen?',
    optionen: ['Hohe Wahrscheinlichkeit und hohe Auswirkung', 'Geringe Wahrscheinlichkeit und geringe Auswirkung', 'Hohe Wahrscheinlichkeit und geringe Auswirkung', 'Genau in der Mitte'],
    loesung: 0,
  },

  // --- Strategien ---
  {
    id: 'm6-strategien', typ: 'zuordnen',
    frage: 'Ordnen Sie die Risikostrategien zu.',
    paare: [
      ['Vermeiden', 'Ursache beseitigen, Plan ändern'],
      ['Vermindern', 'Wahrscheinlichkeit oder Wirkung senken'],
      ['Überwälzen', 'Risiko an Dritte übertragen'],
      ['Akzeptieren', 'Bewusst tragen, Reserve einplanen'],
    ],
  },
  {
    id: 'm6-strategien-bsp', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Welche Strategie steckt hinter der Maßnahme?',
    paare: [
      ['Alternative Lieferanten vorab festlegen', 'Vermeiden'],
      ['Mehrere Handelsgespräche parallel führen', 'Vermindern'],
      ['Veranstaltungsversicherung abschließen', 'Überwälzen'],
      ['Reserve im Budget (8.000 €) einplanen', 'Akzeptieren'],
    ],
  },
  {
    id: 'm6-strategie-fall1', typ: 'mc',
    frage: 'Mit der Kreativagentur wird eine Vertragsstrafe bei verspäteter Lieferung vereinbart. Welche Strategie ist das?',
    optionen: ['Vermeiden', 'Vermindern', 'Überwälzen', 'Akzeptieren'],
    loesung: 2, fest: true,
  },
  {
    id: 'm6-strategie-fall2', typ: 'mc',
    frage: 'Für das Launch-Event wird zusätzlich eine Halle als Indoor-Alternative reserviert. Welche Strategie ist das vor allem?',
    optionen: ['Vermeiden', 'Vermindern', 'Überwälzen', 'Akzeptieren'],
    loesung: 1, fest: true,
    erklaerung: 'Der Regen lässt sich nicht verhindern, aber seine Wirkung auf das Event wird gesenkt.',
  },
  {
    id: 'm6-register-felder', typ: 'mehrfach',
    frage: 'Welche Spalten hat das Risikoregister der Vorlesung? (Mehrere Antworten richtig)',
    optionen: ['ID', 'Risiko', 'W (Wahrscheinlichkeit)', 'A (Auswirkung)', 'Score', 'Maßnahme', 'Verantwortlich', 'Geburtsdatum der Verantwortlichen'],
    loesungen: [0, 1, 2, 3, 4, 5, 6],
  },
  {
    id: 'm6-register-zweck', typ: 'mc',
    frage: 'Was ist das Risikoregister?',
    optionen: [
      'Das zentrale Dokument, in dem Risiken erfasst, bewertet, gesteuert und überwacht werden',
      'Eine Liste aller eingetretenen Probleme',
      'Ein Verzeichnis der Versicherungen des Unternehmens',
      'Der Abschlussbericht des Projekts',
    ],
    loesung: 0,
  },
  {
    id: 'm6-register-massnahme', typ: 'zuordnen',
    frage: 'Risikoregister der Vorlesung: Welche Maßnahme gehört zu welchem Risiko?',
    paare: [
      ['R1 Rohstofflieferung verzögert sich', 'Zweiten Lieferanten qualifizieren'],
      ['R2 Handelskette lehnt Listung ab', 'Parallel mit 4 Ketten verhandeln'],
      ['R3 Kreativagentur fällt aus', 'Rahmenvertrag, Ersatzagentur'],
      ['R4 Schlechtwetter beim Event', 'Indoor-Alternative buchen'],
      ['R5 Rohstoffpreise steigen', 'Preisbindung, Reserve'],
    ],
  },

  // --- Stakeholder ---
  {
    id: 'm6-stakeholder-def', typ: 'mc',
    frage: 'Wer ist Stakeholder eines Projekts?',
    optionen: ['Alle, die das Projekt beeinflussen oder von ihm betroffen sind', 'Nur die Aktionärinnen und Aktionäre', 'Nur das Projektteam', 'Nur die Kundinnen und Kunden'],
    loesung: 0,
  },
  {
    id: 'm6-intern-extern', typ: 'kategorien',
    frage: 'Interne oder externe Stakeholder von PEAK 0,0?',
    kategorien: ['Intern', 'Extern'],
    elemente: [
      ['Geschäftsführung', 0], ['Projektteam', 0], ['Produktion und Qualität', 0], ['Controlling', 0],
      ['Handelsketten', 1], ['Fitnessstudios', 1], ['Endkonsumenten', 1], ['Lieferanten, Agentur', 1], ['Lebensmittelaufsicht', 1],
    ],
  },
  {
    id: 'm6-sh-prozess', typ: 'reihenfolge',
    frage: 'Bringen Sie den Prozess des Stakeholdermanagements in die richtige Reihenfolge.',
    elemente: ['Identifizieren', 'Analysieren', 'Strategie festlegen', 'Einbinden', 'Überwachen'],
  },
  {
    id: 'm6-mi-felder', typ: 'zuordnen',
    frage: 'Macht-Interessen-Matrix: Welche Strategie gehört zu welchem Feld?',
    paare: [
      ['Macht hoch, Interesse hoch', 'Eng einbinden'],
      ['Macht hoch, Interesse gering', 'Zufriedenstellen'],
      ['Macht gering, Interesse hoch', 'Informieren'],
      ['Macht gering, Interesse gering', 'Beobachten'],
    ],
  },
  {
    id: 'm6-mi-fall', typ: 'kategorien',
    frage: 'Fall PEAK 0,0: Welche Strategie gilt für welchen Stakeholder?',
    kategorien: ['Eng einbinden', 'Zufriedenstellen', 'Informieren', 'Beobachten'],
    elemente: [
      ['Geschäftsführung', 0], ['Handelsketten', 0], ['Behörden', 1], ['Controlling', 1],
      ['Fitnessstudios', 2], ['Konsumenten', 2], ['Produktion', 2], ['Wettbewerber', 3],
    ],
  },
  {
    id: 'm6-plan-massnahme', typ: 'zuordnen',
    frage: 'Stakeholderplan PEAK 0,0: Welche Maßnahme gehört zu welchem Stakeholder?',
    paare: [
      ['Geschäftsführung', 'Monatlicher Statusbericht'],
      ['Handelsketten', 'Persönliche Gespräche, Aktionen'],
      ['Fitnessstudios', 'Sampling, Newsletter'],
      ['Produktion', 'Gemeinsamer Plan, Jour fixe'],
      ['Lebensmittelaufsicht', 'Frühzeitige Abstimmung'],
    ],
  },
  {
    id: 'm6-plan-erwartung', typ: 'zuordnen',
    frage: 'Stakeholderplan PEAK 0,0: Welche Erwartung hat welcher Stakeholder?',
    paare: [
      ['Geschäftsführung', 'Umsatz, Imagegewinn'],
      ['Handelsketten', 'Marge, Platzierung, Support'],
      ['Fitnessstudios', 'Attraktives Sortiment'],
      ['Produktion', 'Planbare Aufträge'],
      ['Lebensmittelaufsicht', 'Rechtskonformität'],
    ],
  },
  {
    id: 'm6-behoerde', typ: 'mc',
    frage: 'Die Lebensmittelaufsicht hat hohe Macht, aber geringes Interesse am Projekt. Was folgt daraus?',
    optionen: [
      'Zufriedenstellen: frühzeitig abstimmen, damit es keine Einwände gibt',
      'Eng einbinden: wöchentlich in den Jour fixe einladen',
      'Beobachten: erst reagieren, wenn sie sich meldet',
      'Informieren: in den Newsletter aufnehmen',
    ],
    loesung: 0,
  },
];

export const modul06: Modul = {
  nummer: 6,
  titel: 'Risiko- und Stakeholdermanagement',
  kurz: 'Risiko',
  lernergebnis: 'Grundlagen des Risiko- und Stakeholdermanagements beschreiben',
  fall: {
    titel: 'Was kann schiefgehen – und wen betrifft es?',
    text:
      'Im Projektauftrag von **PEAK 0,0** stehen unter „Annahmen und Risiken“ nur zwei Zeilen: Rohstoffverfügbarkeit und Termin der Handelsgespräche. ' +
      'Der Lenkungsausschuss will mehr: ein vollständiges **Risikoregister** mit Bewertung und Maßnahmen.\n\n' +
      'Außerdem fragt die Geschäftsführung: *Wer muss bei PEAK 0,0 eigentlich alles mitspielen – und wie gehen wir mit ihnen um?*',
    auftrag:
      '– Risikoprozess: identifizieren, bewerten, planen, umsetzen, überwachen\n– Risikomatrix und Risikoregister für PEAK 0,0\n– Risikostrategien auswählen\n– Stakeholder identifizieren und mit der Macht-Interessen-Matrix analysieren\n– Stakeholderplan ableiten',
  },
  abschnitte: [
    {
      titel: 'Risikomanagement: der Prozess',
      text: '**Risiko** = mögliches Ereignis mit Wirkung auf die Projektziele.',
      grafik: 'risikoprozess',
      merke: 'Risiko ≠ Problem: Ein Risiko ist ein möglicher künftiger Schaden, ein Problem ist bereits eingetreten.',
      folien: '52',
    },
    {
      titel: 'Risikobewertung: die Risikomatrix',
      text:
        'Jedes Risiko wird nach **Eintrittswahrscheinlichkeit (W)** und **Auswirkung (A)** bewertet, hier jeweils auf einer Skala von 1 (gering) bis 3 (hoch). ' +
        'Der **Score = W × A** bestimmt die Priorität. Rechts oben stehen die Risiken, die zuerst behandelt werden.',
      grafik: 'risikomatrix',
      folien: '53',
    },
    {
      titel: 'Risikostrategien',
      text: 'Vier Grundstrategien für negative Risiken – mit Beispielen aus dem Fall (in Orange):',
      grafik: 'risikostrategien',
      folien: '54',
    },
    {
      titel: 'Das Risikoregister',
      text: 'Zentrales Dokument: Risiken erfassen, bewerten, steuern und überwachen.',
      tabelle: {
        kopf: ['ID', 'Risiko', 'W', 'A', 'Score', 'Maßnahme', 'Verantwortlich'],
        zeilen: [
          ['R1', 'Rohstofflieferung verzögert sich', '2', '3', '**6**', 'Zweiten Lieferanten qualifizieren', 'Einkauf'],
          ['R2', 'Handelskette lehnt Listung ab', '1', '3', '3', 'Parallel mit 4 Ketten verhandeln', 'Vertrieb'],
          ['R3', 'Kreativagentur fällt aus', '1', '2', '2', 'Rahmenvertrag, Ersatzagentur', 'Marketing'],
          ['R4', 'Schlechtwetter beim Event', '3', '1', '3', 'Indoor-Alternative buchen', 'Eventteam'],
          ['R5', 'Rohstoffpreise steigen', '2', '2', '4', 'Preisbindung, Reserve', 'Einkauf'],
        ],
      },
      merke: 'Jedes Risiko braucht eine Maßnahme und eine verantwortliche Person. Überwacht wird laufend im Statusbericht.',
      folien: '55',
    },
    {
      titel: 'Stakeholdermanagement: Wer ist betroffen?',
      text: 'Stakeholder sind alle, die das Projekt **beeinflussen oder von ihm betroffen** sind.',
      tabelle: {
        kopf: ['Interne Stakeholder', 'Externe Stakeholder'],
        zeilen: [
          ['Geschäftsführung', 'Handelsketten'], ['Projektteam', 'Fitnessstudios'], ['Produktion und Qualität', 'Endkonsumenten'],
          ['Controlling', 'Lieferanten, Agentur'], ['', 'Behörden (Lebensmittelaufsicht)'],
        ],
      },
      merke: 'Prozess: Identifizieren → Analysieren → Strategie festlegen → Einbinden → Überwachen',
      folien: '56',
    },
    {
      titel: 'Stakeholderanalyse: Macht-Interessen-Matrix',
      text: 'Je nach Einfluss (Macht) und Interesse braucht jede Gruppe eine andere Strategie.',
      grafik: 'macht-interesse',
      folien: '57',
    },
    {
      titel: 'Fall: Stakeholderplan PEAK 0,0',
      text: 'Erwartungen kennen und gezielt kommunizieren.',
      tabelle: {
        kopf: ['Stakeholder', 'Erwartung', 'Macht / Interesse', 'Maßnahme'],
        zeilen: [
          ['Geschäftsführung', 'Umsatz, Imagegewinn', 'hoch / hoch', 'Monatlicher Statusbericht'],
          ['Handelsketten', 'Marge, Platzierung, Support', 'hoch / mittel', 'Persönliche Gespräche, Aktionen'],
          ['Fitnessstudios', 'Attraktives Sortiment', 'mittel / hoch', 'Sampling, Newsletter'],
          ['Produktion', 'Planbare Aufträge', 'mittel / hoch', 'Gemeinsamer Plan, Jour fixe'],
          ['Lebensmittelaufsicht', 'Rechtskonformität', 'hoch / gering', 'Frühzeitige Abstimmung'],
        ],
      },
      folien: '58',
    },
  ],
  begriffe: [
    { id: 'risiko', begriff: 'Risiko', erklaerung: 'Mögliches künftiges Ereignis mit Wirkung auf die Projektziele.' },
    { id: 'problem', begriff: 'Problem', erklaerung: 'Ein bereits eingetretenes Ereignis – kein Risiko mehr, sondern ein Fall für Maßnahmen und Steuerung.' },
    { id: 'rmprozess', begriff: 'Risikomanagement-Prozess', erklaerung: 'Identifizieren – Bewerten – Planen – Umsetzen – Überwachen.' },
    { id: 'w', begriff: 'Eintrittswahrscheinlichkeit (W)', erklaerung: 'Wie wahrscheinlich tritt das Risiko ein? Im Register auf einer Skala von 1 bis 3.' },
    { id: 'a', begriff: 'Auswirkung (A)', erklaerung: 'Wie stark wirkt das Risiko auf die Projektziele, wenn es eintritt? Skala 1 bis 3.' },
    { id: 'score', begriff: 'Risiko-Score', erklaerung: 'Score = W × A. Bestimmt die Priorität der Risiken.', beispiel: 'R1: 2 × 3 = 6' },
    { id: 'matrix', begriff: 'Risikomatrix', erklaerung: 'Darstellung der Risiken nach Eintrittswahrscheinlichkeit und Auswirkung.' },
    { id: 'vermeiden', begriff: 'Vermeiden (Risiko)', erklaerung: 'Ursache beseitigen, Plan ändern.', beispiel: 'Alternative Lieferanten vorab festlegen' },
    { id: 'vermindern', begriff: 'Vermindern', erklaerung: 'Wahrscheinlichkeit oder Wirkung senken.', beispiel: 'Mehrere Handelsgespräche parallel führen' },
    { id: 'ueberwaelzen', begriff: 'Überwälzen', erklaerung: 'Risiko an Dritte übertragen.', beispiel: 'Veranstaltungsversicherung, Vertragsstrafen' },
    { id: 'akzeptieren', begriff: 'Akzeptieren', erklaerung: 'Risiko bewusst tragen und eine Reserve einplanen.', beispiel: 'Reserve im Budget (8.000 €)' },
    { id: 'register', begriff: 'Risikoregister', erklaerung: 'Zentrales Dokument: ID, Risiko, W, A, Score, Maßnahme, Verantwortlich.' },
    { id: 'stakeholder', begriff: 'Stakeholder', erklaerung: 'Alle, die das Projekt beeinflussen oder von ihm betroffen sind – intern und extern.' },
    { id: 'shprozess', begriff: 'Stakeholdermanagement-Prozess', erklaerung: 'Identifizieren – Analysieren – Strategie festlegen – Einbinden – Überwachen.' },
    { id: 'mi', begriff: 'Macht-Interessen-Matrix', erklaerung: 'Ordnet Stakeholder nach Macht und Interesse vier Strategien zu: eng einbinden, zufriedenstellen, informieren, beobachten.' },
    { id: 'einbinden', begriff: 'Eng einbinden', erklaerung: 'Strategie bei hoher Macht und hohem Interesse.', beispiel: 'Geschäftsführung, Handelsketten' },
    { id: 'zufrieden', begriff: 'Zufriedenstellen', erklaerung: 'Strategie bei hoher Macht und geringem Interesse.', beispiel: 'Behörden, Controlling' },
    { id: 'informieren', begriff: 'Informieren', erklaerung: 'Strategie bei geringer Macht und hohem Interesse.', beispiel: 'Fitnessstudios, Konsumenten, Produktion' },
    { id: 'beobachten', begriff: 'Beobachten', erklaerung: 'Strategie bei geringer Macht und geringem Interesse.', beispiel: 'Wettbewerber' },
    { id: 'shplan', begriff: 'Stakeholderplan', erklaerung: 'Tabelle mit Erwartung, Macht/Interesse und Maßnahme je Stakeholder.' },
  ],
  uebungen,
  werkzeuge: ['risiko'],
  entscheidungen: [
    {
      id: 'm6-e1',
      zeitpunkt: 'März 2027',
      titel: 'Das größte Risiko',
      situation:
        'Im Risikoregister hat **R1 „Rohstofflieferung verzögert sich“** den höchsten Score (2 × 3 = 6). Der Einkauf meint: „Unser Lieferant war immer zuverlässig, das brauchen wir nicht.“',
      optionen: [
        {
          text: 'Dem Einkauf vertrauen und nichts unternehmen.',
          wirkung: { wochen: 1, kosten: 2000, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'Ein Risiko mit dem höchsten Score ohne Maßnahme zu lassen, ist kein Risikomanagement. Als es zu einem Engpass kommt, muss teuer und hektisch nachbestellt werden.',
        },
        {
          text: 'Einen zweiten Lieferanten qualifizieren (Verantwortung: Einkauf) und das Risiko im Statusbericht überwachen.',
          wirkung: { wochen: 0, kosten: 1500, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Genau die Maßnahme aus dem Register: Die Abhängigkeit vom einzigen Lieferanten sinkt. Die Qualifizierung kostet etwas, sichert aber den kritischen Pfad.',
        },
        {
          text: 'Akzeptieren: Die Reserve fängt das schon auf.',
          wirkung: { wochen: 1, kosten: 0, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: 'Akzeptieren ist eine Strategie für kleinere Risiken. Bei R1 hilft Geld allein nicht: Fehlt der Rohstoff, steht die Rezeptur – und sie liegt auf dem kritischen Pfad.',
        },
      ],
    },
    {
      id: 'm6-e2',
      zeitpunkt: 'April',
      titel: 'Regen am Launch-Tag?',
      situation:
        'Das Launch-Event ist als Open-Air-Veranstaltung geplant. Die Wahrscheinlichkeit für Schlechtwetter ist hoch (W = 3), die Auswirkung auf das Projekt aber gering (A = 1). Was tun Sie?',
      optionen: [
        {
          text: 'Eine Indoor-Alternative buchen, die bis eine Woche vorher kostenlos storniert werden kann.',
          wirkung: { wochen: 0, kosten: 500, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Vermindern: Die Wirkung des Regens wird stark gesenkt, und die Kosten bleiben gering. Genau die Maßnahme aus dem Risikoregister.',
        },
        {
          text: 'Eine Veranstaltungsversicherung abschließen.',
          wirkung: { wochen: 0, kosten: 1200, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Überwälzen ersetzt den finanziellen Schaden – aber das Event fällt trotzdem ins Wasser, und die Wirkung beim Launch fehlt.',
        },
        {
          text: 'Das Event ganz absagen, um das Risiko zu vermeiden.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Vermeiden um jeden Preis: Ein Risiko mit Score 3 rechtfertigt nicht, einen ganzen Teil des Umfangs zu streichen. Der Launch verliert an Sichtbarkeit.',
        },
      ],
    },
    {
      id: 'm6-e3',
      zeitpunkt: 'Mai',
      titel: 'Die Lebensmittelaufsicht',
      situation:
        'Das Etikett von PEAK 0,0 enthält die Aussage „unterstützt die Regeneration“. Das Team will die Lebensmittelaufsicht erst kurz vor dem Launch kontaktieren – „die interessieren sich eh nicht für uns“.',
      optionen: [
        {
          text: 'Dem Team folgen: Behörden erst kontaktieren, wenn alles fertig ist.',
          wirkung: { wochen: 2, kosten: 5000, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'Geringes Interesse heißt nicht geringe Macht. Die Behörde beanstandet die Aussage, die Etiketten müssen neu gedruckt werden – der Launch verschiebt sich.',
        },
        {
          text: 'Die Behörde in den Projekt-Newsletter aufnehmen.',
          wirkung: { wochen: 1, kosten: 2500, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: '„Informieren“ ist die Strategie für hohe Interessen bei geringer Macht. Den Newsletter liest bei der Behörde niemand; die Beanstandung kommt trotzdem, nur etwas früher.',
        },
        {
          text: 'Zufriedenstellen: die Etikettenaussagen jetzt frühzeitig mit der Behörde abstimmen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Hohe Macht, geringes Interesse → zufriedenstellen. Die Behörde weist auf die unzulässige Formulierung hin, bevor gedruckt wird. Das Etikett wird rechtzeitig angepasst.',
        },
      ],
    },
  ],
  test: () => mischen([...auswahl(uebungen.filter((u) => !u.id.startsWith('m6-score-')), 13), risikoAufgabe(), risikoAufgabe()]),
};
