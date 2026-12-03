import type { Aufgabe, Modul } from '../types';
import { auswahl, mischen } from '../lib/zufall';
import { evaAufgabe, netzplanAufgaben, pertAufgabe } from '../lib/generatoren';

// Modul 3 – Projektplanung und Projektcontrolling (Folien 25–39)

const uebungen: Aufgabe[] = [
  // --- Planungslogik und PSP ---
  {
    id: 'm3-logik', typ: 'reihenfolge',
    frage: 'Bringen Sie die Planungsschritte in die richtige Reihenfolge.',
    elemente: ['Projektstruktur (PSP)', 'Ablauf: Vorgänge und Abhängigkeiten', 'Termine: Netzplan und Gantt', 'Ressourcen: Personal und Sachmittel', 'Kosten: Budget und Finanzplan'],
    erklaerung: 'Erst WAS (PSP), dann WANN und WIE LANGE (Ablauf, Termine), dann WER und WIEVIEL (Ressourcen, Kosten).',
  },
  {
    id: 'm3-psp-was', typ: 'mc',
    frage: 'Welche Frage beantwortet der Projektstrukturplan?',
    optionen: ['WAS ist im Projekt zu tun?', 'WANN wird es erledigt?', 'WER erledigt es?', 'WIE VIEL kostet es?'],
    loesung: 0,
    erklaerung: 'Der PSP beschreibt den Leistungsumfang (WAS), nicht die Termine. Er ist aber die Basis für Termin-, Ressourcen- und Kostenplanung.',
  },
  {
    id: 'm3-100', typ: 'mc',
    frage: 'Was besagt die 100-%-Regel des PSP?',
    optionen: [
      'Der PSP enthält den gesamten Projektumfang – nichts fehlt, nichts doppelt.',
      'Jedes Arbeitspaket muss zu 100 % fertig sein, bevor das nächste beginnt.',
      'Das Budget muss zu 100 % auf Arbeitspakete verteilt sein, ohne Reserve.',
      'Alle Teammitglieder müssen zu 100 % für das Projekt verfügbar sein.',
    ],
    loesung: 0,
  },
  {
    id: 'm3-psp-baukasten', typ: 'kategorien',
    frage: 'PSP-Baukasten: Ordnen Sie die Arbeitspakete von PEAK 0,0 den Teilprojekten zu.',
    angabe: 'Gliederung nach Objekten, wie im PSP-Beispiel der Vorlesung.',
    kategorien: ['1 Projektmanagement', '2 Produkt', '3 Vertrieb', '4 Kommunikation', '5 Launch-Event'],
    elemente: [
      ['Controlling', 0], ['Projektabschluss', 0], ['Rezeptur', 1], ['Pilotserie', 1], ['Serienfertigung', 1],
      ['Handelsgespräche', 2], ['Listung', 2], ['Logistik', 2], ['Markenauftritt', 3], ['Social Media', 3],
      ['Location', 4], ['Programm', 4],
    ],
    erklaerung: 'Ebene 1 = Teilprojekte, Ebene 2 = Arbeitspakete. Auch das Projektmanagement selbst ist ein Teilprojekt – sonst wäre der PSP nicht vollständig (100-%-Regel).',
  },
  {
    id: 'm3-psp-gliederung', typ: 'mehrfach',
    frage: 'Wonach kann ein PSP gegliedert werden? (Mehrere Antworten richtig)',
    optionen: ['nach Phasen', 'nach Objekten (z. B. Produkt, Kommunikation)', 'gemischt (Phasen und Objekte)', 'nach Kalendermonaten', 'nach Kostenarten'],
    loesungen: [0, 1, 2],
    erklaerung: 'Phasenorientiert, objektorientiert oder gemischt. Termine und Kosten werden erst auf Basis des PSP geplant.',
  },
  {
    id: 'm3-ap-name', typ: 'mc',
    frage: 'Welcher Name passt am besten für ein Arbeitspaket?',
    optionen: ['Verpackungsdesign freigegeben', 'Mit der Agentur reden', 'Design machen', 'Woche 12'],
    loesung: 0,
    erklaerung: 'Arbeitspakete werden nach ihrem Ergebnis benannt, nicht nach Tätigkeiten. Typischer Fehler: Tätigkeiten statt Ergebnisse als Paketnamen.',
  },
  {
    id: 'm3-ap-verantw', typ: 'mc',
    frage: 'Wer ist für ein Arbeitspaket verantwortlich?',
    optionen: ['genau eine Person', 'das gesamte Projektteam', 'der Lenkungsausschuss', 'die Abteilung, die die meiste Arbeit hat'],
    loesung: 0,
    erklaerung: 'Ein Arbeitspaket ist die kleinste planbare Einheit mit einer verantwortlichen Person – nicht „das Team“.',
  },
  {
    id: 'm3-ap-beschreibung', typ: 'mehrfach',
    frage: 'Welche Felder gehören in eine Arbeitspaket-Beschreibung? (Mehrere Antworten richtig)',
    optionen: ['Ziel / Ergebnis', 'Verantwortliche Person', 'Dauer / Aufwand', 'Vorgänger', 'Kosten / Abnahme', 'Privatadresse der Verantwortlichen'],
    loesungen: [0, 1, 2, 3, 4],
    erklaerung: 'Dazu kommt Inhalt / Aufgaben. Erst mit eindeutiger Beschreibung ist ein Arbeitspaket delegierbar.',
  },

  // --- Ablaufplanung ---
  {
    id: 'm3-anordnung', typ: 'zuordnen',
    frage: 'Ordnen Sie die Anordnungsbeziehungen zu.',
    paare: [
      ['Normalfolge (EA)', 'B beginnt, wenn A beendet ist'],
      ['Anfangsfolge (AA)', 'B beginnt, wenn A begonnen hat'],
      ['Endfolge (EE)', 'B endet, wenn A endet'],
      ['Sprungfolge (AE)', 'B endet, wenn A beginnt'],
    ],
    erklaerung: 'Der Standardfall ist die Normalfolge (Ende–Anfang).',
  },
  {
    id: 'm3-anordnung-fall1', typ: 'mc',
    frage: 'Die Pilotserie kann erst starten, wenn die Rezeptur fertig ist. Welche Anordnungsbeziehung liegt vor?',
    optionen: ['Normalfolge (EA)', 'Anfangsfolge (AA)', 'Endfolge (EE)', 'Sprungfolge (AE)'],
    loesung: 0, fest: true,
  },
  {
    id: 'm3-anordnung-fall2', typ: 'mc',
    frage: 'Sobald die Fotoproduktion begonnen hat, kann die Bildbearbeitung starten. Welche Anordnungsbeziehung liegt vor?',
    optionen: ['Normalfolge (EA)', 'Anfangsfolge (AA)', 'Endfolge (EE)', 'Sprungfolge (AE)'],
    loesung: 1, fest: true,
  },
  {
    id: 'm3-anordnung-fall3', typ: 'mc',
    frage: 'Die Pressemappe soll genau dann fertig sein, wenn auch das Launch-Programm fertig ist. Welche Anordnungsbeziehung liegt vor?',
    optionen: ['Normalfolge (EA)', 'Anfangsfolge (AA)', 'Endfolge (EE)', 'Sprungfolge (AE)'],
    loesung: 2, fest: true,
  },
  {
    id: 'm3-anordnung-fall4', typ: 'mc',
    frage: 'Die alte Verpackung wird so lange produziert, bis die Produktion der neuen Verpackung beginnt. Welche Anordnungsbeziehung liegt vor?',
    optionen: ['Normalfolge (EA)', 'Anfangsfolge (AA)', 'Endfolge (EE)', 'Sprungfolge (AE)'],
    loesung: 3, fest: true,
    erklaerung: 'Sprungfolge: B (alte Verpackung) endet, wenn A (neue Verpackung) beginnt – typisch für lückenlose Übergänge.',
  },

  // --- Netzplan ---
  {
    id: 'm3-np-zuordnen', typ: 'zuordnen',
    frage: 'Ordnen Sie die Abkürzungen der Netzplantechnik zu.',
    paare: [
      ['FAZ', 'frühester Anfangszeitpunkt'],
      ['FEZ', 'frühester Endzeitpunkt'],
      ['SAZ', 'spätester Anfangszeitpunkt'],
      ['SEZ', 'spätester Endzeitpunkt'],
      ['GP', 'Gesamtpuffer'],
      ['FP', 'freier Puffer'],
    ],
  },
  {
    id: 'm3-np-vorwaerts', typ: 'mc',
    frage: 'Ein Vorgang hat zwei Vorgänger mit FEZ 9 und FEZ 14. Wie groß ist sein FAZ?',
    optionen: ['14', '9', '23', '11,5'],
    loesung: 0, fest: true,
    erklaerung: 'Vorwärtsrechnung: FAZ = größter FEZ aller Vorgänger. Der Vorgang muss auf den langsameren Vorgänger warten.',
  },
  {
    id: 'm3-np-rueckwaerts', typ: 'mc',
    frage: 'Ein Vorgang hat zwei Nachfolger mit SAZ 8 und SAZ 12. Wie groß ist sein SEZ?',
    optionen: ['8', '12', '20', '10'],
    loesung: 0, fest: true,
    erklaerung: 'Rückwärtsrechnung: SEZ = kleinster SAZ aller Nachfolger.',
  },
  {
    id: 'm3-np-gp', typ: 'text',
    frage: 'Wie lautet die Formel für den Gesamtpuffer?',
    platzhalter: 'GP = …',
    loesungen: ['SAZ - FAZ', 'GP = SAZ - FAZ', 'SEZ - FEZ', 'GP = SEZ - FEZ'],
    erklaerung: 'GP = SAZ − FAZ (gleichwertig: SEZ − FEZ).',
  },
  {
    id: 'm3-np-puffer', typ: 'zuordnen',
    frage: 'Was bedeuten die beiden Pufferarten?',
    paare: [
      ['Gesamtpuffer', 'Verzögerung ohne Gefährdung des Endtermins'],
      ['freier Puffer', 'Verzögerung ohne Folgen für die Nachfolger'],
    ],
  },
  {
    id: 'm3-np-beispiel-dauer', typ: 'zahl',
    frage: 'Netzplan aus der Vorlesung: Wie viele Wochen dauert die Vorbereitung des Launch mindestens?',
    tabelle: { kopf: ['Vorgang', 'Dauer (Wochen)', 'Vorgänger'], zeilen: [['A Briefing', '3', '–'], ['B Rezeptur', '5', 'A'], ['C Verpackung', '4', 'A'], ['D Pilotserie', '6', 'B'], ['E Listung', '2', 'C'], ['F Launchvorb.', '3', 'D, E']] },
    loesung: 17, einheit: 'Wochen',
    erklaerung: 'Kritischer Pfad A – B – D – F: 3 + 5 + 6 + 3 = 17 Wochen.',
  },
  {
    id: 'm3-np-beispiel-gp', typ: 'zahl',
    frage: 'Netzplan aus der Vorlesung: Wie groß ist der Gesamtpuffer der Verpackung (C)?',
    tabelle: { kopf: ['Vorgang', 'Dauer (Wochen)', 'Vorgänger'], zeilen: [['A Briefing', '3', '–'], ['B Rezeptur', '5', 'A'], ['C Verpackung', '4', 'A'], ['D Pilotserie', '6', 'B'], ['E Listung', '2', 'C'], ['F Launchvorb.', '3', 'D, E']] },
    loesung: 5, einheit: 'Wochen',
    erklaerung: 'C: FAZ 3, FEZ 7; rückwärts SEZ 12, SAZ 8. GP = 8 − 3 = 5 Wochen.',
  },
  {
    id: 'm3-krit-aussagen', typ: 'mehrfach',
    frage: 'Welche Aussagen zum kritischen Pfad stimmen? (Mehrere Antworten richtig)',
    optionen: [
      'Er ist die längste Vorgangskette des Netzplans.',
      'Alle Vorgänge darauf haben einen Gesamtpuffer von 0.',
      'Jede Verzögerung darauf verschiebt den Endtermin.',
      'Er ist die kürzeste Vorgangskette des Netzplans.',
      'Puffer ist eine Reserve, die das Team frei verbrauchen darf.',
    ],
    loesungen: [0, 1, 2],
    erklaerung: 'Puffer ist keine „Reserve zum Verbrauchen“, sondern Steuerungsspielraum der Projektleitung.',
  },
  {
    id: 'm3-verkuerzen', typ: 'mehrfach',
    frage: 'Mit welchen Maßnahmen lässt sich die Projektdauer verkürzen? (Mehrere Antworten richtig)',
    optionen: ['Ressourcen auf kritischen Vorgängen aufstocken', 'Vorgänge parallelisieren', 'Umfang reduzieren', 'Vorgänge mit großem Puffer beschleunigen', 'Den Gantt-Plan neu einfärben'],
    loesungen: [0, 1, 2],
    erklaerung: 'Nur Maßnahmen auf dem kritischen Pfad verkürzen das Projekt. Parallelisieren kann neue Abhängigkeiten und Risiken schaffen.',
  },
  {
    id: 'm3-gantt', typ: 'kategorien',
    frage: 'Netzplan oder Gantt-Diagramm: Wofür eignet sich welche Darstellung besonders?',
    kategorien: ['Netzplan', 'Gantt-Diagramm'],
    elemente: [
      ['Abhängigkeiten zwischen Vorgängen zeigen', 0], ['kritischen Pfad und Puffer berechnen', 0],
      ['Laufzeiten auf einer Zeitachse zeigen', 1], ['dem Lenkungsausschuss einen schnellen Überblick geben', 1],
    ],
    erklaerung: 'Das Gantt-Diagramm ist gut verständlich, zeigt Abhängigkeiten aber schlechter als der Netzplan.',
  },

  // --- Schätzung, Ressourcen, Kosten ---
  {
    id: 'm3-schaetz', typ: 'zuordnen',
    frage: 'Ordnen Sie die Schätzmethoden zu.',
    paare: [
      ['Expertenschätzung', 'Erfahrene Fachleute schätzen den Aufwand.'],
      ['Analogieschätzung', 'Vergleich mit ähnlichen, abgeschlossenen Projekten'],
      ['Dreipunktschätzung', 'Optimistischer, wahrscheinlicher und pessimistischer Wert'],
      ['Planning Poker', 'Das Team schätzt gleichzeitig und diskutiert Abweichungen.'],
    ],
  },
  {
    id: 'm3-pert-folie', typ: 'zahl',
    frage: 'Beispiel aus der Vorlesung: O = 8, M = 12, P = 22 Tage. Wie lautet der Erwartungswert?',
    loesung: 13, einheit: 'Tage',
    erklaerung: '(8 + 4·12 + 22) / 6 = 78 / 6 = 13 Tage.',
  },
  {
    id: 'm3-optimismus', typ: 'mc',
    frage: 'In welche Richtung irren Schätzungen in der Praxis meistens?',
    optionen: ['zu optimistisch', 'zu pessimistisch', 'zufällig in beide Richtungen', 'gar nicht, wenn Fachleute schätzen'],
    loesung: 0,
    erklaerung: 'Schätzfehler sind meist systematisch zu optimistisch (Planungsfehlschluss). Schätzungen sind Prognosen, keine Zusagen.',
  },
  {
    id: 'm3-kostenarten', typ: 'kategorien',
    frage: 'Ordnen Sie die Kosten von PEAK 0,0 den Kostenarten zu.',
    kategorien: ['Personalkosten (intern)', 'Fremdleistungen', 'Sachkosten', 'Medien / Kampagne'],
    elemente: [
      ['Projektleitung', 0], ['Mitarbeit Vertrieb', 0], ['Kreativagentur', 1], ['Fotoproduktion', 1],
      ['Verpackungsmuster', 2], ['Pilotserie', 2], ['Social Ads', 3], ['Out-of-Home-Plakate', 3],
    ],
  },
  {
    id: 'm3-reserve', typ: 'zahl',
    frage: 'Das Budget von PEAK 0,0 beträgt 180.000 €, davon sind 8.000 € Reserve. Wie viel Prozent sind das (gerundet auf ganze Prozent)?',
    loesung: 4, toleranz: 0.5, einheit: '%',
    erklaerung: '8.000 / 180.000 = 0,044 → rund 4 %.',
  },

  // --- Controlling ---
  {
    id: 'm3-regelkreis', typ: 'reihenfolge',
    frage: 'Bringen Sie den Controlling-Regelkreis in die richtige Reihenfolge.',
    elemente: ['Planen: Soll-Werte festlegen', 'Messen: Ist-Werte erfassen', 'Vergleichen: Soll-Ist-Abweichung', 'Steuern: Maßnahmen setzen'],
    erklaerung: 'Controlling ≠ Kontrolle: Ziel ist rechtzeitiges Gegensteuern.',
  },
  {
    id: 'm3-ampel', typ: 'kategorien',
    frage: 'Welche Ampelfarbe gehört in den Statusbericht?',
    kategorien: ['Grün', 'Gelb', 'Rot'],
    elemente: [
      ['Alle Meilensteine im Plan, Kosten im Rahmen', 0],
      ['Listung verzögert sich um 1 Woche, Ersatztermin ist vereinbart', 1],
      ['Budget wird um 20 % überschritten, Reserve reicht nicht', 2],
      ['Launch-Termin ist ohne Entscheidung des Auftraggebers nicht zu halten', 2],
      ['Agentur liefert eine Woche später, Puffer reicht aus, Maßnahme geplant', 1],
    ],
    erklaerung: 'Grün = im Plan, Gelb = Abweichung mit geplanter Maßnahme, Rot = Eskalation an den Auftraggeber.',
  },
  {
    id: 'm3-kontrollgroessen', typ: 'mehrfach',
    frage: 'Welche sind typische Kontrollgrößen im Projektcontrolling? (Mehrere Antworten richtig)',
    optionen: ['Termine (Meilensteintrend)', 'Kosten (Budget gegen Ist)', 'Leistung (Fertigstellungsgrad)', 'Qualität, Risiken, offene Punkte', 'Anzahl der E-Mails pro Tag'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'm3-eva-begriffe', typ: 'zuordnen',
    frage: 'Ordnen Sie die Größen der Earned-Value-Analyse zu.',
    paare: [
      ['PV', 'Geplanter Wert der bis jetzt geplanten Arbeit'],
      ['EV', 'Wert der tatsächlich erledigten Arbeit'],
      ['AC', 'Tatsächlich angefallene Kosten'],
      ['CPI', 'EV / AC'],
      ['SPI', 'EV / PV'],
    ],
  },
  {
    id: 'm3-eva-cpi', typ: 'mc',
    frage: 'Der CPI beträgt 0,89. Was bedeutet das?',
    optionen: [
      'Für jeden ausgegebenen Euro wurde Arbeit im Wert von 89 Cent erledigt – das Projekt ist teurer als geplant.',
      'Das Projekt ist 11 % günstiger als geplant.',
      'Das Projekt ist 11 % hinter dem Terminplan.',
      '89 % des Budgets sind verbraucht.',
    ],
    loesung: 0,
  },
  {
    id: 'm3-eva-folie', typ: 'zahl',
    frage: 'Beispiel aus der Vorlesung: Wie hoch sind die prognostizierten Gesamtkosten (EAC)?',
    tabelle: { kopf: ['Größe', 'Wert'], zeilen: [['BAC', '180.000 €'], ['PV', '60.000 €'], ['EV', '48.000 €'], ['AC', '54.000 €']] },
    loesung: 202500, toleranz: 2025, einheit: '€',
    erklaerung: 'CPI = 48.000 / 54.000 ≈ 0,89. EAC = 180.000 / 0,89 ≈ 202.500 €.',
  },

  // --- Kommunikation ---
  {
    id: 'm3-kommunikation', typ: 'zuordnen',
    frage: 'Wer erhält welches Kommunikationsinstrument?',
    paare: [
      ['Kick-off', 'Gesamtes Team, einmalig'],
      ['Jour fixe', 'Kernteam, wöchentlich'],
      ['Statusbericht', 'Lenkungsausschuss, monatlich'],
      ['Newsletter', 'Betroffene Abteilungen, bei Bedarf'],
      ['Abschlussbericht', 'Auftraggeber, einmalig'],
    ],
    erklaerung: 'Der Kommunikationsplan ist Teil des Projektplans. Fehlende Information ist eine der häufigsten Konfliktursachen.',
  },
];

export const modul03: Modul = {
  nummer: 3,
  titel: 'Projektplanung und Projektcontrolling',
  kurz: 'Planung',
  lernergebnis: 'Projektplanung und -abwicklung (Theorie) wiedergeben',
  fall: {
    titel: 'Vom Auftrag zum Plan',
    text:
      'Der Projektauftrag für **PEAK 0,0** ist unterschrieben: Launch am **01.09.2027**, Budget **180.000 €**, Listung in zwei Handelsketten. ' +
      'Die Geschäftsführung der Alpenquell Vital GmbH will in der nächsten Sitzung des Lenkungsausschusses wissen: ' +
      '*Ist der Termin realistisch? Wo darf nichts schiefgehen? Und wie erkennen wir rechtzeitig, wenn das Projekt aus dem Ruder läuft?*\n\n' +
      'Als Projektleitung erstellen Sie dafür den Projektplan – und überwachen ihn später im Controlling.',
    auftrag:
      '– Projektstrukturplan: Was ist alles zu tun?\n– Netzplan: Wie lange dauert es, und welche Vorgänge sind kritisch?\n– Schätzung und Budget: Wie viel Aufwand, wie viel Geld?\n– Controlling: Wie steht das Projekt am Stichtag?',
  },
  abschnitte: [
    {
      titel: 'Die Planungslogik',
      text: 'Planung folgt einer festen Logik: Jeder Schritt baut auf dem vorigen auf. Die Planung wird aber **iterativ** verfeinert – Ergebnisse späterer Schritte (z. B. Kosten) führen oft zur Anpassung früherer Schritte.',
      grafik: 'planungslogik',
      merke: 'Erst WAS (PSP), dann WANN und WIE LANGE (Ablauf, Termine), dann WER und WIE VIEL (Ressourcen, Kosten).',
      folien: '26',
    },
    {
      titel: 'Projektstrukturplan (PSP)',
      text:
        'Der PSP gliedert die Gesamtaufgabe **hierarchisch** in Teilaufgaben und Arbeitspakete. Er ist das zentrale Planungsdokument und die Basis für Termin-, Ressourcen- und Kostenplanung.\n\n' +
        '– **100-%-Regel:** Der PSP enthält den gesamten Projektumfang – nichts fehlt, nichts doppelt.\n' +
        '– **Gliederung** nach Phasen, nach Objekten (Produkt, Kommunikation …) oder gemischt.\n' +
        '– **Arbeitspakete** sind die kleinste planbare Einheit mit *einer* verantwortlichen Person.\n' +
        '– Der PSP beschreibt **WAS**, nicht WANN.',
      grafik: 'psp',
      fall: 'Der PSP von PEAK 0,0 ist nach Objekten gegliedert: Ebene 1 = Teilprojekte, Ebene 2 = Arbeitspakete.',
      merke: 'Typischer Fehler: Tätigkeiten statt Ergebnisse als Paketnamen. Besser „Verpackungsdesign freigegeben“ als „Design machen“.',
      folien: '27–28',
    },
    {
      titel: 'Arbeitspaket-Beschreibung',
      text: 'Ein Arbeitspaket ist erst dann delegierbar, wenn es eindeutig beschrieben ist.',
      tabelle: {
        kopf: ['Feld', 'Beispiel: AP 4.1 Markenauftritt'],
        zeilen: [
          ['Ziel / Ergebnis', 'Logo, Farbwelt und Verpackungsdesign sind freigegeben'],
          ['Inhalt / Aufgaben', 'Briefing, 3 Entwürfe, Konsumententest, Finalisierung'],
          ['Verantwortlich', 'Leitung Marketing (Mitarbeit: Agentur)'],
          ['Dauer / Aufwand', '4 Wochen / 25 Personentage'],
          ['Vorgänger', 'AP 2.1 Rezeptur (Produktname steht fest)'],
          ['Kosten / Abnahme', '18.000 € / Freigabe durch Lenkungsausschuss'],
        ],
      },
      merke: 'Verantwortlich ist eine Person, nicht „das Team“.',
      folien: '29',
    },
    {
      titel: 'Ablaufplanung: Anordnungsbeziehungen',
      text: 'Aus den Arbeitspaketen werden Vorgänge. Die Ablaufplanung legt fest, wie sie voneinander abhängen. Der Standardfall ist die **Normalfolge** (Ende–Anfang); die anderen Beziehungen sind seltener, aber prüfungsrelevant.',
      grafik: 'anordnung',
      folien: '30',
    },
    {
      titel: 'Netzplantechnik: so wird gerechnet',
      text:
        'Jeder Vorgang wird als Knoten mit vier Zeitpunkten dargestellt.\n\n' +
        '**Vorwärtsrechnung** (früheste Zeiten):\n' +
        '– FEZ = FAZ + Dauer\n– FAZ = **größter** FEZ aller Vorgänger\n– Ergebnis: Gesamtdauer des Projekts\n\n' +
        '**Rückwärtsrechnung** (späteste Zeiten):\n' +
        '– SAZ = SEZ − Dauer\n– SEZ = **kleinster** SAZ aller Nachfolger\n\n' +
        '**Puffer:**\n' +
        '– Gesamtpuffer GP = SAZ − FAZ: Verzögerung ohne Gefährdung des Endtermins\n' +
        '– Freier Puffer FP = kleinster FAZ der Nachfolger − eigener FEZ: Verzögerung ohne Folgen für die Nachfolger',
      grafik: 'netzplan-knoten',
      merke: 'Bei Zusammenführung mehrerer Vorgänger gilt vorwärts das Maximum, rückwärts das Minimum.',
      folien: '31',
    },
    {
      titel: 'Beispiel: Vorbereitung des Launch',
      text: 'Zeiteinheit: Wochen. Orange umrandet ist der **kritische Pfad**.\n\nVorwärts: A 0–3, B 3–8, C 3–7, D 8–14, E 7–9, F 14–17 (Maximum aus D = 14 und E = 9).\nRückwärts: F 14–17, D 8–14, E 12–14, B 3–8, C 8–12, A 0–3 (Minimum aus 3 und 8).',
      grafik: 'netzplan-beispiel',
      fall: 'Kritischer Pfad A – B – D – F = 17 Wochen. Verpackung (C) und Listung (E) haben je 5 Wochen Gesamtpuffer.',
      folien: '32',
    },
    {
      titel: 'Kritischer Pfad und Puffer',
      text:
        '– Der kritische Pfad ist die **längste** Vorgangskette des Netzplans; alle Vorgänge darauf haben GP = 0.\n' +
        '– Er bestimmt die **Mindestdauer** des Projekts: Jede Verzögerung dort verschiebt den Endtermin.\n' +
        '– Vorgänge außerhalb haben Puffer; sie können sich verschieben, ohne das Ende zu gefährden.\n' +
        '– Maßnahmen zur Verkürzung: Ressourcen aufstocken, Vorgänge parallelisieren, Umfang reduzieren.',
      merke: 'Puffer ist keine „Reserve zum Verbrauchen“, sondern Steuerungsspielraum der Projektleitung.',
      folien: '33',
    },
    {
      titel: 'Terminplan als Balkendiagramm (Gantt)',
      text: 'Das Gantt-Diagramm zeigt Laufzeiten auf einer Zeitachse. Es ist gut verständlich – etwa für den Lenkungsausschuss –, zeigt aber Abhängigkeiten schlechter als der Netzplan.',
      grafik: 'gantt',
      folien: '34',
    },
    {
      titel: 'Aufwandsschätzung',
      text:
        '**Methoden:**\n– Expertenschätzung\n– Analogieschätzung (ähnliche Projekte)\n– Dreipunktschätzung (PERT)\n– Schätzklausur / Planning Poker\n\n' +
        '**Dreipunktschätzung:** O = optimistisch, M = wahrscheinlich, P = pessimistisch.\n\nErwartungswert = (O + 4·M + P) / 6\n\n' +
        'Beispiel: O 8, M 12, P 22 Tage → (8 + 48 + 22) / 6 = **13 Tage**.',
      merke: 'Schätzungen sind Prognosen, keine Zusagen. Schätzfehler sind meist systematisch zu optimistisch (Planungsfehlschluss).',
      folien: '35',
    },
    {
      titel: 'Ressourcen- und Kostenplanung',
      text: 'Aus den Arbeitspaketen werden Personal-, Sach- und Fremdkosten. Kumuliert über die Zeit ergibt sich die Kostensummenlinie (S-Kurve).',
      tabelle: {
        kopf: ['Kostenart', 'Beispiel PEAK 0,0', 'Betrag'],
        zeilen: [
          ['Personalkosten (intern)', 'Projektleitung, Marketing, Vertrieb', '40.000 €'],
          ['Fremdleistungen', 'Kreativagentur, Fotoproduktion, Design', '45.000 €'],
          ['Sachkosten', 'Pilotserie, Verpackungsmuster, Tests', '30.000 €'],
          ['Medien / Kampagne', 'Social Ads, Out-of-Home, Sampling', '45.000 €'],
          ['Event', 'Location, Catering, Gäste', '12.000 €'],
          ['Reserve (rund 4 %)', 'Puffer für Unvorhergesehenes', '8.000 €'],
          ['**Summe Budget**', '', '**180.000 €**'],
        ],
      },
      folien: '36',
    },
    {
      titel: 'Projektcontrolling: der Regelkreis',
      text: 'Controlling heißt nicht Kontrolle, sondern **rechtzeitiges Gegensteuern**: Planen – Messen – Vergleichen – Steuern.\n\n**Typische Kontrollgrößen:** Termine (Meilensteintrend), Kosten (Budget gegen Ist), Leistung (Fertigstellungsgrad), Qualität, Risiken, offene Punkte.',
      grafik: 'regelkreis',
      folien: '37',
    },
    {
      titel: 'Ampellogik im Statusbericht',
      grafik: 'ampel',
      folien: '37',
    },
    {
      titel: 'Earned-Value-Analyse',
      text:
        'Die Earned-Value-Analyse bewertet Kosten und Termine **gemeinsam** über den Arbeitsfortschritt.\n\n' +
        '– **PV** (Planned Value): geplanter Wert der bis jetzt geplanten Arbeit\n' +
        '– **EV** (Earned Value): Wert der tatsächlich erledigten Arbeit\n' +
        '– **AC** (Actual Cost): tatsächlich angefallene Kosten\n' +
        '– **CV** = EV − AC (Kostenabweichung), **SV** = EV − PV (Planabweichung)\n' +
        '– **CPI** = EV / AC: Kostenindex (< 1: teurer als geplant)\n' +
        '– **SPI** = EV / PV: Terminindex (< 1: hinter dem Plan)\n' +
        '– **EAC** = BAC / CPI: Prognose der Gesamtkosten (BAC = Gesamtbudget)',
      grafik: 'eva',
      fall: 'Stichtag bei PEAK 0,0: PV 60.000 €, EV 48.000 €, AC 54.000 €. CPI = 0,89, SPI = 0,80 – das Projekt ist teurer und langsamer als geplant. Prognose: 180.000 € / 0,89 ≈ 202.500 €.',
      folien: '38',
    },
    {
      titel: 'Kommunikation und Berichtswesen',
      text: 'Wer braucht wann welche Information? Der Kommunikationsplan ist Teil des Projektplans.',
      tabelle: {
        kopf: ['Instrument', 'Empfänger', 'Rhythmus', 'Inhalt'],
        zeilen: [
          ['Kick-off', 'Gesamtes Team', 'einmalig', 'Ziele, Rollen, Spielregeln'],
          ['Jour fixe', 'Kernteam', 'wöchentlich', 'Stand, Probleme, nächste Schritte'],
          ['Statusbericht', 'Lenkungsausschuss', 'monatlich', 'Ampel, Termine, Kosten, Risiken'],
          ['Newsletter', 'Betroffene Abteilungen', 'bei Bedarf', 'Meilensteine, Termine'],
          ['Abschlussbericht', 'Auftraggeber', 'einmalig', 'Ergebnisse, Lessons Learned'],
        ],
      },
      merke: 'Fehlende Information ist eine der häufigsten Ursachen für Konflikte.',
      folien: '39',
    },
  ],
  begriffe: [
    { id: 'psp', begriff: 'Projektstrukturplan (PSP)', erklaerung: 'Hierarchische Gliederung der Gesamtaufgabe in Teilaufgaben und Arbeitspakete. Beschreibt WAS zu tun ist.' },
    { id: '100', begriff: '100-%-Regel', erklaerung: 'Der PSP enthält den gesamten Projektumfang – nichts fehlt, nichts doppelt.' },
    { id: 'ap', begriff: 'Arbeitspaket', erklaerung: 'Kleinste planbare Einheit im PSP mit genau einer verantwortlichen Person.', beispiel: 'AP 4.1 Markenauftritt' },
    { id: 'apb', begriff: 'Arbeitspaket-Beschreibung', erklaerung: 'Ziel/Ergebnis, Inhalt, Verantwortlich, Dauer/Aufwand, Vorgänger, Kosten/Abnahme. Macht ein Arbeitspaket delegierbar.' },
    { id: 'ea', begriff: 'Normalfolge (EA)', erklaerung: 'B beginnt, wenn A beendet ist. Der Standardfall.' },
    { id: 'aa', begriff: 'Anfangsfolge (AA)', erklaerung: 'B beginnt, wenn A begonnen hat.' },
    { id: 'ee', begriff: 'Endfolge (EE)', erklaerung: 'B endet, wenn A endet.' },
    { id: 'ae', begriff: 'Sprungfolge (AE)', erklaerung: 'B endet, wenn A beginnt.' },
    { id: 'faz', begriff: 'FAZ / FEZ', erklaerung: 'Frühester Anfangs- bzw. Endzeitpunkt. Vorwärtsrechnung: FEZ = FAZ + Dauer; FAZ = größter FEZ aller Vorgänger.' },
    { id: 'saz', begriff: 'SAZ / SEZ', erklaerung: 'Spätester Anfangs- bzw. Endzeitpunkt. Rückwärtsrechnung: SAZ = SEZ − Dauer; SEZ = kleinster SAZ aller Nachfolger.' },
    { id: 'gp', begriff: 'Gesamtpuffer (GP)', erklaerung: 'GP = SAZ − FAZ. Um so viel kann sich ein Vorgang verzögern, ohne den Endtermin zu gefährden.' },
    { id: 'fp', begriff: 'Freier Puffer (FP)', erklaerung: 'Um so viel kann sich ein Vorgang verzögern, ohne dass sich ein Nachfolger verschiebt.' },
    { id: 'krit', begriff: 'Kritischer Pfad', erklaerung: 'Längste Vorgangskette im Netzplan; alle Vorgänge haben GP = 0. Bestimmt die Mindestdauer des Projekts.' },
    { id: 'gantt', begriff: 'Gantt-Diagramm', erklaerung: 'Balkendiagramm der Termine auf einer Zeitachse. Gut verständlich, zeigt Abhängigkeiten aber schlechter als der Netzplan.' },
    { id: 'pert', begriff: 'Dreipunktschätzung (PERT)', erklaerung: 'Erwartungswert = (O + 4·M + P) / 6 aus optimistischem, wahrscheinlichem und pessimistischem Wert.' },
    { id: 'analog', begriff: 'Analogieschätzung', erklaerung: 'Schätzung durch Vergleich mit ähnlichen, abgeschlossenen Projekten.' },
    { id: 'reserve', begriff: 'Reserve', erklaerung: 'Budgetanteil für Unvorhergesehenes, bei PEAK 0,0 rund 4 % (8.000 €).' },
    { id: 'regelkreis', begriff: 'Controlling-Regelkreis', erklaerung: 'Planen – Messen – Vergleichen – Steuern. Ziel ist rechtzeitiges Gegensteuern, nicht Kontrolle.' },
    { id: 'ampel', begriff: 'Ampel im Statusbericht', erklaerung: 'Grün = im Plan, Gelb = Abweichung mit geplanter Maßnahme, Rot = Eskalation an den Auftraggeber.' },
    { id: 'mta', begriff: 'Meilensteintrend', erklaerung: 'Kontrollgröße für Termine: Wie verschieben sich die prognostizierten Meilensteintermine von Bericht zu Bericht?' },
    { id: 'pv', begriff: 'Planned Value (PV)', erklaerung: 'Geplanter Wert der bis zum Stichtag geplanten Arbeit.' },
    { id: 'ev', begriff: 'Earned Value (EV)', erklaerung: 'Wert der tatsächlich erledigten Arbeit (Fertigstellungswert).' },
    { id: 'ac', begriff: 'Actual Cost (AC)', erklaerung: 'Tatsächlich angefallene Kosten bis zum Stichtag.' },
    { id: 'cpi', begriff: 'CPI', erklaerung: 'Kostenindex = EV / AC. Unter 1: teurer als geplant.' },
    { id: 'spi', begriff: 'SPI', erklaerung: 'Terminindex = EV / PV. Unter 1: hinter dem Plan.' },
    { id: 'eac', begriff: 'EAC', erklaerung: 'Prognose der Gesamtkosten = BAC / CPI (BAC = Gesamtbudget).' },
    { id: 'jourfixe', begriff: 'Jour fixe', erklaerung: 'Regelmäßige Besprechung des Kernteams (z. B. wöchentlich): Stand, Probleme, nächste Schritte.' },
    { id: 'status', begriff: 'Statusbericht', erklaerung: 'Monatlicher Bericht an den Lenkungsausschuss: Ampel, Termine, Kosten, Risiken.' },
  ],
  uebungen,
  werkzeuge: ['netzplan', 'pert', 'eva'],
  entscheidungen: [
    {
      id: 'm3-e1',
      zeitpunkt: 'Woche 5',
      titel: 'Die Rezeptur hängt',
      situation:
        'Der Rohstofflieferant meldet einen Engpass beim Süßungsmittel. Die **Rezeptur (B)** verzögert sich dadurch um **2 Wochen**. ' +
        'Zur Erinnerung aus dem Netzplan: Der kritische Pfad ist A – B – D – F, Verpackung (C) und Listung (E) haben je 5 Wochen Puffer.',
      optionen: [
        {
          text: 'Nichts unternehmen – im Netzplan gibt es ja 5 Wochen Puffer.',
          wirkung: { wochen: 2, kosten: 0, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'Die Rezeptur liegt auf dem kritischen Pfad und hat keinen Puffer. Die 5 Wochen gehören zu C und E. Der Launch verschiebt sich um 2 Wochen.',
        },
        {
          text: 'Zusätzliche Laborkapazität einkaufen, damit die Rezeptur trotzdem rechtzeitig fertig wird.',
          wirkung: { wochen: 0, kosten: 6000, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Richtig erkannt: Die Verzögerung liegt auf dem kritischen Pfad. Ressourcen aufstocken hält den Termin. Die 6.000 € kommen aus der Reserve (8.000 €).',
        },
        {
          text: 'Die Pilotserie (D) schon parallel zur Rezeptur starten.',
          wirkung: { wochen: 0, kosten: 2000, qualitaet: -15 }, bewertung: 'mittel',
          rueckmeldung: 'Parallelisieren hält den Termin, schafft aber ein neues Risiko: Die Pilotserie läuft mit einer noch nicht freigegebenen Rezeptur. Muss nachgebessert werden, leidet die Qualität.',
        },
        {
          text: 'Die Verpackungsentwicklung (C) mit Agentur-Überstunden beschleunigen.',
          wirkung: { wochen: 2, kosten: 3000, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'C liegt nicht auf dem kritischen Pfad. Die Beschleunigung kostet Geld, verkürzt das Projekt aber nicht. Der Launch verschiebt sich trotzdem um 2 Wochen.',
        },
      ],
    },
    {
      id: 'm3-e2',
      zeitpunkt: 'Woche 6',
      titel: 'Die Agentur braucht länger',
      situation:
        'Die Kreativagentur meldet: Das **Verpackungsdesign (C)** wird **3 Wochen** später fertig. Dadurch beginnt auch die Listung (E) später. ' +
        'Die Marketingleitung ist nervös und schlägt vor, sofort den Lenkungsausschuss einzuberufen.',
      optionen: [
        {
          text: 'Sofort eine Krisensitzung des Lenkungsausschusses einberufen.',
          wirkung: { wochen: 0, kosten: 1000, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: 'Eine Eskalation ist hier nicht nötig: C hat 5 Wochen Gesamtpuffer, die 3 Wochen gefährden den Launch nicht. Die Sitzung kostet Zeit und Aufmerksamkeit der Geschäftsführung.',
        },
        {
          text: 'Verzögerung akzeptieren, den Vertrieb über den späteren Start der Listung informieren und im Statusbericht vermerken.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Genau richtig: Der Gesamtpuffer reicht. Weil C keinen freien Puffer hat, verschiebt sich aber E – deshalb muss der Vertrieb Bescheid wissen. Danach bleiben noch 2 Wochen Puffer: Puffer ist Steuerungsspielraum, kein Polster zum Verbrauchen.',
        },
        {
          text: 'Die Agentur zu Überstunden verpflichten, damit der ursprüngliche Termin hält.',
          wirkung: { wochen: 0, kosten: 4000, qualitaet: -5 }, bewertung: 'schlecht',
          rueckmeldung: 'Das kostet Geld ohne Nutzen für den Endtermin – C hat genug Puffer. Unter Zeitdruck leidet außerdem die Qualität der Entwürfe.',
        },
      ],
    },
    {
      id: 'm3-e3',
      zeitpunkt: 'Ende Mai',
      titel: 'Der erste Statusbericht',
      situation: 'Das Controlling liefert die Zahlen zum Stichtag. Welche Ampel setzen Sie im Statusbericht an den Lenkungsausschuss?',
      tabelle: { kopf: ['Größe', 'Wert'], zeilen: [['BAC', '180.000 €'], ['PV', '60.000 €'], ['EV', '48.000 €'], ['AC', '54.000 €'], ['Reserve', '8.000 €']] },
      optionen: [
        {
          text: 'Grün – es wurde ja weniger ausgegeben als geplant (54.000 statt 60.000 €).',
          wirkung: { wochen: 2, kosten: 22000, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'Ein klassischer Fehlschluss: AC mit PV zu vergleichen, sagt nichts aus. Entscheidend ist der Wert der erledigten Arbeit (EV). CPI = 0,89 und SPI = 0,80 – das Projekt ist teurer und langsamer als geplant. Ohne Gegensteuern wächst die Überschreitung weiter.',
        },
        {
          text: 'Gelb – Abweichung melden und einen Maßnahmenplan des Teams vorlegen.',
          wirkung: { wochen: 1, kosten: 12000, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: 'Besser als Grün, aber zu schwach: Die Prognose liegt bei rund 202.500 € – 22.500 € über Budget. Die Reserve von 8.000 € reicht dafür nicht. Das kann das Team nicht allein lösen.',
        },
        {
          text: 'Rot – an den Auftraggeber eskalieren und Optionen zur Entscheidung vorlegen (z. B. Launch-Event verkleinern, Budget erhöhen).',
          wirkung: { wochen: 0, kosten: 4000, qualitaet: -5 }, bewertung: 'gut',
          rueckmeldung: 'Richtig: Die Prognose (EAC ≈ 202.500 €) übersteigt Budget und Reserve deutlich. Das ist ein Fall für den Auftraggeber. Die Geschäftsführung entscheidet sich für ein kleineres Launch-Event – das kostet etwas Wirkung, hält aber das Projekt im Rahmen.',
        },
      ],
    },
  ],
  test: () => {
    const fest = auswahl(uebungen.filter((u) => !u.id.startsWith('m3-np-beispiel') && u.id !== 'm3-pert-folie' && u.id !== 'm3-eva-folie'), 9);
    const netz = netzplanAufgaben();
    return [...mischen([...fest, pertAufgabe(), evaAufgabe(), evaAufgabe()]), ...netz];
  },
};
