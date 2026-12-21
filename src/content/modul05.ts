import type { Aufgabe, Modul } from '../types';
import { auswahl } from '../lib/zufall';

// Modul 5 – Qualitätsmanagement (Folien 46–50)

const uebungen: Aufgabe[] = [
  // --- Begriff und Dimensionen ---
  {
    id: 'm5-def', typ: 'mc',
    frage: 'Wie wird Qualität in der Vorlesung definiert?',
    optionen: ['In welchem Maß Anforderungen erfüllt werden', 'Möglichst teure Materialien', 'Fehlerfreiheit um jeden Preis', 'Was dem Projektteam gefällt'],
    loesung: 0,
  },
  {
    id: 'm5-wer', typ: 'mc',
    frage: 'Wer definiert, was Qualität im Projekt bedeutet?',
    optionen: ['Der Kunde bzw. Auftraggeber', 'Das Projektteam', 'Die Kreativagentur', 'Die Qualitätsabteilung allein'],
    loesung: 0,
  },
  {
    id: 'm5-dimensionen', typ: 'zuordnen',
    frage: 'Ordnen Sie die Qualitätsdimensionen ihrer Leitfrage zu.',
    paare: [
      ['Produktqualität', 'Erfüllt das Ergebnis die Anforderungen?'],
      ['Prozessqualität', 'Läuft die Arbeit zuverlässig und effizient?'],
      ['Projektqualität', 'Wird das Projekt professionell gemanagt?'],
    ],
  },
  {
    id: 'm5-dimensionen-fall', typ: 'kategorien',
    frage: 'Fall PEAK 0,0: Zu welcher Qualitätsdimension gehört das Beispiel?',
    kategorien: ['Produktqualität', 'Prozessqualität', 'Projektqualität'],
    elemente: [
      ['Geschmack des Getränks', 0], ['Haltbarkeit', 0], ['Verpackung', 0],
      ['Briefing der Agentur', 1], ['Freigabeprozess', 1], ['Abstimmung mit der Agentur', 1],
      ['Planung', 2], ['Statusberichte', 2], ['Risikomanagement', 2],
    ],
  },

  // --- Bausteine ---
  {
    id: 'm5-bausteine', typ: 'zuordnen',
    frage: 'Ordnen Sie die Bausteine des Qualitätsmanagements zu.',
    paare: [
      ['Qualitätsplanung', 'Anforderungen und Qualitätsziele festlegen'],
      ['Qualitätslenkung', 'Arbeitsschritte steuern, Abweichungen korrigieren'],
      ['Qualitätssicherung', 'Vertrauen schaffen: Prüfungen, Reviews, Audits'],
      ['Qualitätsverbesserung', 'Lernen aus Fehlern, Prozesse optimieren'],
    ],
  },
  {
    id: 'm5-baustein-fall1', typ: 'mc',
    frage: 'Vor Projektbeginn wird festgelegt: „Mindestens 70 % positive Bewertungen im Geschmackstest.“ Welcher Baustein ist das?',
    optionen: ['Qualitätsplanung', 'Qualitätslenkung', 'Qualitätssicherung', 'Qualitätsverbesserung'],
    loesung: 0, fest: true,
  },
  {
    id: 'm5-baustein-fall2', typ: 'mc',
    frage: 'Das PMO führt ein Review der Statusberichte und der Risikoliste durch. Welcher Baustein ist das?',
    optionen: ['Qualitätsplanung', 'Qualitätslenkung', 'Qualitätssicherung', 'Qualitätsverbesserung'],
    loesung: 2, fest: true,
  },
  {
    id: 'm5-baustein-fall3', typ: 'mc',
    frage: 'Nach den Lessons Learned wird der Freigabeprozess mit der Agentur für künftige Projekte verkürzt. Welcher Baustein ist das?',
    optionen: ['Qualitätsplanung', 'Qualitätslenkung', 'Qualitätssicherung', 'Qualitätsverbesserung'],
    loesung: 3, fest: true,
  },
  {
    id: 'm5-baustein-fall4', typ: 'mc',
    frage: 'Die Pilotserie ist zu süß; die Produktion passt die Dosierung während der Abfüllung an. Welcher Baustein ist das?',
    optionen: ['Qualitätsplanung', 'Qualitätslenkung', 'Qualitätssicherung', 'Qualitätsverbesserung'],
    loesung: 1, fest: true,
  },

  // --- PDCA ---
  {
    id: 'm5-pdca-reihe', typ: 'reihenfolge',
    frage: 'Bringen Sie den PDCA-Zyklus in die richtige Reihenfolge.',
    elemente: ['Plan: Ziele, Kriterien', 'Do: Umsetzen', 'Check: Prüfen, messen', 'Act: Verbessern'],
  },
  {
    id: 'm5-pdca-name', typ: 'text',
    frage: 'Nach wem ist der PDCA-Zyklus benannt (Deming-…)?',
    loesungen: ['Deming', 'W. Edwards Deming', 'Edwards Deming'],
    platzhalter: 'Name',
  },
  {
    id: 'm5-pdca-zyklus', typ: 'mc',
    frage: 'Warum ist PDCA ein Zyklus?',
    optionen: [
      'Jede Verbesserung ist Ausgangspunkt für den nächsten Plan.',
      'Weil er nur einmal am Projektende durchlaufen wird.',
      'Weil die Schritte beliebig vertauscht werden können.',
      'Weil er jedes Jahr gleich bleibt.',
    ],
    loesung: 0,
  },
  {
    id: 'm5-pdca-fall', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Welcher PDCA-Schritt ist das?',
    paare: [
      ['Kriterium festlegen: 70 % positive Bewertungen', 'Plan'],
      ['Testrezeptur in kleiner Menge herstellen', 'Do'],
      ['Konsumententest mit 100 Personen auswerten', 'Check'],
      ['Rezeptur nachbessern und neu testen', 'Act'],
    ],
  },

  // --- Qualität sichern ---
  {
    id: 'm5-kriterien-wann', typ: 'mc',
    frage: 'Wann sollen Qualitätskriterien festgelegt werden?',
    optionen: ['Vorab – dann prüfen, nicht nachträglich diskutieren', 'Erst nach der Abnahme', 'Wenn ein Problem auftritt', 'Gar nicht, Qualität erkennt man von selbst'],
    loesung: 0,
  },
  {
    id: 'm5-pruefmethode', typ: 'zuordnen',
    frage: 'Welche Prüfmethode gehört zu welchem Qualitätskriterium?',
    paare: [
      ['Mind. 70 % positive Bewertungen im Geschmackstest', 'Konsumententest (n = 100)'],
      ['12 Monate haltbar ungeöffnet', 'Laborprüfung'],
      ['Verpackung recyclingfähig, Marken-Design konform', 'Review, Checkliste'],
      ['Kampagnenbotschaft verständlich, Marke passt', 'Pre-Test, Freigabe'],
      ['Statusbericht monatlich, Risikoliste aktuell', 'Review durch PMO'],
    ],
  },
  {
    id: 'm5-test-auswertung', typ: 'mc',
    frage: 'Im Konsumententest (n = 100) bewerten 64 Personen PEAK 0,0 positiv. Ist das Qualitätskriterium erfüllt?',
    optionen: ['Nein – gefordert sind mindestens 70 %.', 'Ja – mehr als die Hälfte ist positiv.', 'Ja – das Kriterium gilt nur für die Haltbarkeit.', 'Das lässt sich nicht beurteilen.'],
    loesung: 0, fest: true,
  },
  {
    id: 'm5-test-zahl', typ: 'zahl',
    frage: 'Wie viele der 100 Testpersonen müssen PEAK 0,0 mindestens positiv bewerten, damit das Kriterium erfüllt ist?',
    loesung: 70, einheit: 'Personen',
  },
  {
    id: 'm5-werkzeuge', typ: 'mehrfach',
    frage: 'Welche Werkzeuge der Qualitätssicherung nennt die Vorlesung? (Mehrere Antworten richtig)',
    optionen: ['Qualitätsplan', 'Checklisten', 'Reviews', 'Tests', 'Ishikawa-Diagramm', 'Earned-Value-Analyse'],
    loesungen: [0, 1, 2, 3, 4],
    erklaerung: 'Die Earned-Value-Analyse ist ein Werkzeug des Projektcontrollings (Modul 3).',
  },
  {
    id: 'm5-hineinkontrolliert', typ: 'mc',
    frage: 'Welche Kernbotschaft fasst das Qualitätsmanagement zusammen?',
    optionen: [
      'Qualität wird geplant und geprüft, nicht „hineinkontrolliert“.',
      'Qualität entsteht durch strenge Endkontrolle.',
      'Qualität ist Sache der Produktion, nicht des Projekts.',
      'Qualität lässt sich nicht messen.',
    ],
    loesung: 0,
  },

  // --- Ishikawa ---
  {
    id: 'm5-ishikawa-zweck', typ: 'mc',
    frage: 'Wozu dient das Ishikawa-Diagramm?',
    optionen: ['Ursachen eines Problems systematisch finden', 'Termine auf einer Zeitachse darstellen', 'Risiken nach Score sortieren', 'Stakeholder nach Macht einteilen'],
    loesung: 0,
  },
  {
    id: 'm5-ishikawa-kategorien', typ: 'kategorien',
    frage: 'Problem „Listung verzögert sich“: Ordnen Sie die Ursachen den Kategorien zu.',
    kategorien: ['Mensch', 'Methode', 'Material', 'Umfeld'],
    elemente: [
      ['Zu wenig Vertriebskapazität', 0], ['Kein Ansprechpartner im Handel', 0],
      ['Keine Terminplanung für Gespräche', 1], ['Unklare Preisstrategie', 1],
      ['Produktmuster zu spät', 2], ['Datenblätter unvollständig', 2],
      ['Listungsrunden der Ketten', 3], ['Konkurrenzprodukte', 3],
    ],
  },
  {
    id: 'm5-ishikawa-kopf', typ: 'mc',
    frage: 'Was steht im „Kopf“ des Ishikawa-Diagramms?',
    optionen: ['Das Problem (die Wirkung)', 'Die wichtigste Ursache', 'Die verantwortliche Person', 'Die Lösung'],
    loesung: 0,
  },
  {
    id: 'm5-ishikawa-name', typ: 'text',
    frage: 'Wegen seiner Form wird das Ishikawa-Diagramm auch … genannt?',
    loesungen: ['Fischgrätendiagramm', 'Fischgräten-Diagramm', 'Ursache-Wirkungs-Diagramm', 'Ursache-Wirkung-Diagramm'],
  },
];

export const modul05: Modul = {
  nummer: 5,
  titel: 'Qualitätsmanagement',
  kurz: 'Qualität',
  lernergebnis: 'Grundlagen des Qualitätsmanagements beschreiben',
  fall: {
    titel: 'Schmeckt es auch?',
    text:
      'Die Rezeptur für **PEAK 0,0** ist fast fertig, die Agentur liefert die ersten Kampagnenentwürfe. Im Lenkungsausschuss fragt der Geschäftsführer: ' +
      '*„Woher wissen wir, dass das Produkt und die Kampagne gut genug sind – bevor wir 120.000 Einheiten produzieren?“*\n\n' +
      'Gleichzeitig meldet der Vertrieb: Die Listung in den Handelsketten verzögert sich, und niemand weiß genau, warum.',
    auftrag:
      '– Qualitätsbegriff: Wer bestimmt, was „gut“ ist?\n– Bausteine und PDCA-Zyklus: Wie entsteht Qualität?\n– Qualitätskriterien und Prüfmethoden für PEAK 0,0 festlegen\n– Ishikawa: Ursachen der Listungsverzögerung finden',
  },
  abschnitte: [
    {
      titel: 'Qualität: Begriff und Dimensionen',
      text: '**Qualität** = in welchem Maß Anforderungen erfüllt werden.',
      grafik: 'qualitaet',
      merke: 'Qualität wird vom Kunden bzw. Auftraggeber definiert, nicht vom Projektteam.',
      folien: '47',
    },
    {
      titel: 'Bausteine des Qualitätsmanagements',
      text: 'Qualität entsteht durch Planung, Lenkung, Sicherung und Verbesserung.',
      grafik: 'qm-bausteine',
      folien: '48',
    },
    {
      titel: 'Der PDCA-Zyklus (Deming)',
      text: '**P**lan – Ziele, Kriterien · **D**o – Umsetzen · **C**heck – Prüfen, messen · **A**ct – Verbessern',
      grafik: 'pdca',
      merke: 'Der Zyklus wiederholt sich: Jede Verbesserung ist Ausgangspunkt für den nächsten Plan.',
      folien: '48',
    },
    {
      titel: 'Qualität im Projekt sichern',
      text: 'Qualitätskriterien **vorab** festlegen – dann prüfen, nicht nachträglich diskutieren.',
      tabelle: {
        kopf: ['Bereich', 'Qualitätskriterium (Beispiel)', 'Prüfmethode'],
        zeilen: [
          ['Produkt', 'Mind. 70 % positive Bewertungen im Geschmackstest', 'Konsumententest (n = 100)'],
          ['Haltbarkeit', '12 Monate ungeöffnet', 'Laborprüfung'],
          ['Verpackung', 'Recyclingfähig, Marken-Design konform', 'Review, Checkliste'],
          ['Kampagne', 'Botschaft verständlich, Marke passt', 'Pre-Test, Freigabe'],
          ['Projekt', 'Statusbericht monatlich, Risikoliste aktuell', 'Review durch PMO'],
        ],
      },
      merke: 'Werkzeuge: Qualitätsplan · Checklisten · Reviews · Tests · Ishikawa-Diagramm',
      folien: '49',
    },
    {
      titel: 'Ishikawa-Diagramm: Ursachen systematisch finden',
      text:
        'Das Ishikawa-Diagramm (Fischgräten- oder Ursache-Wirkungs-Diagramm) ordnet mögliche Ursachen eines Problems nach Kategorien. ' +
        'So wird nicht nur das erstbeste Symptom behoben, sondern das Team findet die eigentlichen Ursachen.',
      grafik: 'ishikawa',
      fall: 'Problem: Die Listung in den Handelsketten verzögert sich. Ursachen finden sich in allen vier Kategorien – von zu wenig Vertriebskapazität bis zu den festen Listungsrunden der Ketten.',
      folien: '50',
    },
    {
      titel: 'Kernbotschaft',
      text: 'Qualität wird **geplant und geprüft**, nicht „hineinkontrolliert“. Wer Kriterien erst am Ende diskutiert, kann nur noch reparieren – meist teuer und unter Zeitdruck.',
      folien: '77',
    },
  ],
  begriffe: [
    { id: 'qualitaet', begriff: 'Qualität', erklaerung: 'Das Maß, in dem Anforderungen erfüllt werden. Definiert wird sie vom Kunden bzw. Auftraggeber.' },
    { id: 'produkt', begriff: 'Produktqualität', erklaerung: 'Erfüllt das Ergebnis die Anforderungen?', beispiel: 'Geschmack, Haltbarkeit, Verpackung' },
    { id: 'prozess', begriff: 'Prozessqualität', erklaerung: 'Läuft die Arbeit zuverlässig und effizient?', beispiel: 'Briefing, Freigaben, Abstimmung mit der Agentur' },
    { id: 'projekt', begriff: 'Projektqualität', erklaerung: 'Wird das Projekt professionell gemanagt?', beispiel: 'Planung, Berichte, Risikomanagement' },
    { id: 'qplanung', begriff: 'Qualitätsplanung', erklaerung: 'Anforderungen und Qualitätsziele festlegen.' },
    { id: 'qlenkung', begriff: 'Qualitätslenkung', erklaerung: 'Arbeitsschritte steuern, Abweichungen korrigieren.' },
    { id: 'qsicherung', begriff: 'Qualitätssicherung', erklaerung: 'Vertrauen schaffen durch Prüfungen, Reviews und Audits.' },
    { id: 'qverbesserung', begriff: 'Qualitätsverbesserung', erklaerung: 'Aus Fehlern lernen, Prozesse optimieren.' },
    { id: 'pdca', begriff: 'PDCA-Zyklus', erklaerung: 'Plan – Do – Check – Act nach Deming. Wiederholt sich: Jede Verbesserung ist Ausgangspunkt für den nächsten Plan.' },
    { id: 'kriterium', begriff: 'Qualitätskriterium', erklaerung: 'Vorab festgelegte, prüfbare Anforderung.', beispiel: 'Mind. 70 % positive Bewertungen im Geschmackstest' },
    { id: 'pruefmethode', begriff: 'Prüfmethode', erklaerung: 'Wie ein Qualitätskriterium geprüft wird, z. B. Konsumententest, Laborprüfung, Review, Pre-Test.' },
    { id: 'qplan', begriff: 'Qualitätsplan', erklaerung: 'Dokument mit Qualitätszielen, Kriterien, Prüfmethoden und Verantwortlichen.' },
    { id: 'review', begriff: 'Review', erklaerung: 'Strukturierte Prüfung eines Ergebnisses oder Dokuments durch andere, z. B. durch das PMO.' },
    { id: 'pretest', begriff: 'Pre-Test', erklaerung: 'Test einer Kampagne mit der Zielgruppe vor dem Start: Ist die Botschaft verständlich, passt die Marke?' },
    { id: 'audit', begriff: 'Audit', erklaerung: 'Systematische, unabhängige Prüfung, ob Vorgaben und Prozesse eingehalten werden.' },
    { id: 'ishikawa', begriff: 'Ishikawa-Diagramm', erklaerung: 'Ursache-Wirkungs-Diagramm (Fischgräte): ordnet Ursachen eines Problems nach Kategorien wie Mensch, Methode, Material, Umfeld.' },
  ],
  uebungen,
  werkzeuge: [],
  entscheidungen: [
    {
      id: 'm5-e1',
      zeitpunkt: 'Ende April',
      titel: 'Der Geschmackstest',
      situation:
        'Der Konsumententest (n = 100) ist ausgewertet: **64 %** positive Bewertungen. Das vorab festgelegte Kriterium lautet **mindestens 70 %**. Das Labor könnte die Rezeptur in zwei Wochen nachbessern – parallel zur Vorbereitung der Pilotserie.',
      optionen: [
        {
          text: 'Freigeben – 64 % sind doch fast 70 %.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -20 }, bewertung: 'schlecht',
          rueckmeldung: 'Das Kriterium wurde vorab festgelegt, um genau diese Diskussion zu vermeiden. Wer es nachträglich aufweicht, riskiert ein Produkt, das am Markt nicht ankommt.',
        },
        {
          text: 'Nicht freigeben: Rezeptur nachbessern, erneut testen (PDCA: Act → neuer Plan) und die Pilotserie mit zusätzlicher Laborkapazität absichern.',
          wirkung: { wochen: 0, kosten: 3000, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Richtig: Am Quality Gate gibt es go, no go oder Nachbesserung. Der zweite Test ergibt 76 %. Die Nachbesserung kostet etwas, aber das Kriterium ist erfüllt.',
        },
        {
          text: 'Das Kriterium auf 60 % senken – der Markt ist ohnehin schwer einzuschätzen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -15 }, bewertung: 'schlecht',
          rueckmeldung: 'Qualität definiert der Auftraggeber, nicht das Team. Ein Kriterium zu senken, weil man es verfehlt hat, ist kein Qualitätsmanagement.',
        },
      ],
    },
    {
      id: 'm5-e2',
      zeitpunkt: 'Mai',
      titel: 'Warum verzögert sich die Listung?',
      situation: 'Die Listung in den Handelsketten (Meilenstein M3) verzögert sich. Der Lenkungsausschuss will wissen, warum – und was jetzt passiert.',
      optionen: [
        {
          text: 'Den Vertrieb unter Druck setzen: mehr Anrufe, mehr Termine.',
          wirkung: { wochen: 1, kosten: 0, qualitaet: -5 }, bewertung: 'schlecht',
          rueckmeldung: 'Mehr Druck behandelt nur ein Symptom. Ursachen wie fehlende Produktmuster, unklare Preisstrategie oder die festen Listungsrunden der Ketten bleiben bestehen.',
        },
        {
          text: 'Mit dem Team ein Ishikawa-Diagramm erstellen, die Hauptursachen gewichten und gezielt Maßnahmen ableiten.',
          wirkung: { wochen: 0, kosten: 1000, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Das Team findet die Hauptursachen: Produktmuster kamen zu spät, und die Preisstrategie war unklar. Beides wird behoben; die nächste Listungsrunde wird erreicht.',
        },
        {
          text: 'Eine zusätzliche Vertriebsagentur beauftragen.',
          wirkung: { wochen: 0, kosten: 6000, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: 'Mehr Kapazität hilft bei einer der Ursachen, kostet aber viel. Ohne Ursachenanalyse bleibt offen, ob das Geld an der richtigen Stelle eingesetzt ist.',
        },
      ],
    },
    {
      id: 'm5-e3',
      zeitpunkt: 'Juni',
      titel: 'Die Kampagne gefällt allen',
      situation:
        'Die Agentur präsentiert die Launch-Kampagne. Das Team ist begeistert. Laut Qualitätsplan ist vor der Freigabe ein **Pre-Test** mit der Zielgruppe vorgesehen – das würde eine Woche dauern, die Kampagnenentwicklung hat aber Puffer.',
      optionen: [
        {
          text: 'Auf den Pre-Test verzichten – das Team ist sich ja einig.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Das Team ist nicht die Zielgruppe. Nach dem Start zeigt sich: Der Claim wird von Sportlerinnen und Sportlern missverstanden. Nachbessern im laufenden Betrieb ist teuer.',
        },
        {
          text: 'Den Pre-Test durchführen und die Kampagne nach den vorab festgelegten Kriterien freigeben.',
          wirkung: { wochen: 0, kosten: 1500, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Kriterien vorab festlegen, dann prüfen: Der Pre-Test zeigt eine missverständliche Formulierung, die vor dem Start korrigiert wird. Der Puffer reicht für die Woche.',
        },
        {
          text: 'Den Geschäftsführer entscheiden lassen, ob ihm die Kampagne gefällt.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Der Auftraggeber definiert die Anforderungen – aber sein persönlicher Geschmack ersetzt nicht die Prüfung bei der Zielgruppe.',
        },
      ],
    },
  ],
  test: () => auswahl(uebungen, 15),
};
