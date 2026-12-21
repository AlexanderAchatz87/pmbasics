import type { Aufgabe, Modul } from '../types';
import { auswahl } from '../lib/zufall';

// Modul 2 – Projektabwicklung und Projektorganisation (Folien 17–24)

const uebungen: Aufgabe[] = [
  // --- Lebenszyklus ---
  {
    id: 'm2-phasen', typ: 'reihenfolge',
    frage: 'Bringen Sie die Phasen des Projektlebenszyklus in die richtige Reihenfolge.',
    elemente: ['Projektstart', 'Projektplanung', 'Durchführung und Controlling', 'Projektabschluss'],
  },
  {
    id: 'm2-phasen-dokument', typ: 'zuordnen',
    frage: 'Welches Dokument ist das typische Ergebnis welcher Phase?',
    paare: [
      ['Projektstart', 'Projektauftrag'],
      ['Projektplanung', 'Projektplan'],
      ['Durchführung und Controlling', 'Statusberichte'],
      ['Projektabschluss', 'Abschlussbericht'],
    ],
  },
  {
    id: 'm2-phasen-inhalt', typ: 'zuordnen',
    frage: 'Was geschieht in welcher Phase?',
    paare: [
      ['Projektstart', 'Auftrag, Ziele, Umfeld, Team'],
      ['Projektplanung', 'Struktur, Termine, Kosten, Risiken'],
      ['Durchführung und Controlling', 'Umsetzen, steuern, berichten'],
      ['Projektabschluss', 'Abnahme, Lessons Learned, Auflösung'],
    ],
  },
  {
    id: 'm2-zwischen-phasen', typ: 'mc',
    frage: 'Was steht zwischen zwei Phasen des Projektlebenszyklus?',
    optionen: ['Ein Meilenstein mit Freigabe durch den Auftraggeber', 'Eine Pause von mindestens einer Woche', 'Ein Wechsel der Projektleitung', 'Eine neue Budgetrunde des ganzen Unternehmens'],
    loesung: 0,
  },

  // --- Projektauftrag ---
  {
    id: 'm2-auftrag-warum', typ: 'mc',
    frage: 'Warum steht der Projektauftrag am Anfang?',
    optionen: [
      'Ohne klaren Auftrag ist jedes weitere Planen Spekulation.',
      'Weil er gesetzlich vorgeschrieben ist.',
      'Weil er das Budget der Abteilungen festlegt.',
      'Weil danach keine Änderungen mehr möglich sind.',
    ],
    loesung: 0,
  },
  {
    id: 'm2-auftrag-teile', typ: 'mehrfach',
    frage: 'Was gehört in den Projektauftrag? (Mehrere Antworten richtig)',
    optionen: ['Projektname und Hintergrund', 'Ziele und Nicht-Ziele', 'Rahmen: Termin, Budget', 'Projektorganisation', 'Meilensteine', 'Annahmen und Risiken', 'Detaillierter Netzplan aller Vorgänge', 'Lessons Learned'],
    loesungen: [0, 1, 2, 3, 4, 5],
    erklaerung: 'Netzplan (Planung) und Lessons Learned (Abschluss) entstehen erst später im Projekt.',
  },
  {
    id: 'm2-auftrag-fall', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Ordnen Sie die Inhalte den Bestandteilen des Projektauftrags zu.',
    paare: [
      ['Projektname und Hintergrund', 'Launch Sportgetränk, Diversifikation'],
      ['Ziele und Nicht-Ziele', '2 Handelsketten, 120.000 Einheiten; kein Export im ersten Jahr'],
      ['Rahmen: Termin, Budget', '01.03.–01.09.2027; 180.000 €'],
      ['Projektorganisation', 'Projektleitung, Kernteam, Lenkungsausschuss'],
      ['Meilensteine', 'Rezeptur frei, Listung, Serienproduktion, Launch'],
      ['Annahmen und Risiken', 'Rohstoffverfügbarkeit, Termin der Handelsgespräche'],
    ],
  },
  {
    id: 'm2-nichtziel', typ: 'mc',
    frage: 'Welches ist im Projektauftrag von PEAK 0,0 ein Nicht-Ziel?',
    optionen: ['Kein Export im ersten Jahr', 'Listung in 2 Handelsketten', '120.000 verkaufte Einheiten', 'Launch am 01.09.2027'],
    loesung: 0,
    erklaerung: 'Nicht-Ziele grenzen den Umfang ab und verhindern spätere Missverständnisse.',
  },
  {
    id: 'm2-nichtziel-wozu', typ: 'mc',
    frage: 'Wozu dienen Nicht-Ziele im Projektauftrag?',
    optionen: [
      'Sie grenzen ab, was ausdrücklich nicht zum Projekt gehört.',
      'Sie beschreiben Ziele, die das Team nicht erreichen will.',
      'Sie listen gescheiterte Ziele früherer Projekte.',
      'Sie ersetzen die Risikoanalyse.',
    ],
    loesung: 0,
  },

  // --- SMART ---
  {
    id: 'm2-smart', typ: 'zuordnen',
    frage: 'Wofür stehen die Buchstaben von SMART?',
    paare: [
      ['S', 'Spezifisch – eindeutig und konkret'],
      ['M', 'Messbar – mit Kennzahl, Zielwert'],
      ['A', 'Attraktiv / akzeptiert – vom Team getragen'],
      ['R', 'Realistisch – erreichbar mit den Ressourcen'],
      ['T', 'Terminiert – mit Frist'],
    ],
  },
  {
    id: 'm2-smart-wahl', typ: 'mc',
    frage: 'Welches Ziel ist SMART formuliert?',
    optionen: [
      'Bis 30.11.2027 verkaufen wir 120.000 Einheiten PEAK 0,0 (0,5 l) in Österreich, davon mindestens 40 % über den Handel.',
      'Wir wollen mit PEAK 0,0 erfolgreich am Markt sein.',
      'PEAK 0,0 soll möglichst viele Kundinnen und Kunden begeistern.',
      'Wir verkaufen bald deutlich mehr Sportgetränke als bisher.',
    ],
    loesung: 0,
  },
  {
    id: 'm2-smart-fehlt', typ: 'mc',
    frage: '„Wir steigern die Bekanntheit von PEAK 0,0 deutlich.“ – Was fehlt vor allem?',
    optionen: ['Messbarkeit und Termin', 'Nur die Attraktivität', 'Nichts, das Ziel ist SMART', 'Nur der Bezug zum Produkt'],
    loesung: 0, fest: true,
    erklaerung: '„Deutlich“ ist keine Kennzahl, und es gibt keine Frist. Besser: „Bis 31.12.2027 kennen 30 % der Zielgruppe PEAK 0,0 (gestützte Bekanntheit).“',
  },
  {
    id: 'm2-smart-fehlt2', typ: 'mc',
    frage: '„Bis 01.09.2027 haben wir 25 Handelsketten in ganz Europa gelistet.“ – Gegen welches Kriterium verstößt das Ziel für die Alpenquell Vital GmbH am ehesten?',
    optionen: ['Realistisch', 'Terminiert', 'Messbar', 'Spezifisch'],
    loesung: 0, fest: true,
    erklaerung: 'Für einen regionalen Hersteller mit 85 Mitarbeitenden und 180.000 € Budget ist das nicht erreichbar – zudem widerspricht es dem Nicht-Ziel „kein Export im ersten Jahr“.',
  },
  {
    id: 'm2-smart-warum', typ: 'mc',
    frage: 'Warum sollen Projektziele SMART sein?',
    optionen: ['Gute Ziele sind überprüfbar – sonst kann niemand Erfolg messen.', 'Damit sie besonders kurz sind.', 'Damit das Team sie nicht ändern kann.', 'Weil sonst kein Budget freigegeben wird.'],
    loesung: 0,
  },

  // --- Meilensteine ---
  {
    id: 'm2-ms-reihe', typ: 'reihenfolge',
    frage: 'Bringen Sie die Meilensteine von PEAK 0,0 in die richtige Reihenfolge.',
    elemente: ['M1 Projektauftrag freigegeben', 'M2 Rezeptur freigegeben', 'M3 Listung in 2 Ketten', 'M4 Serienproduktion bereit', 'M5 Launch 01.09.'],
  },
  {
    id: 'm2-ms-def', typ: 'mc',
    frage: 'Was ist ein Meilenstein?',
    optionen: ['Ein wichtiges Ereignis ohne Dauer', 'Ein Arbeitspaket mit besonders langer Dauer', 'Die Summe aller Vorgänge einer Phase', 'Ein Teammeeting am Ende jeder Woche'],
    loesung: 0,
    erklaerung: 'Beispiel: „Rezeptur freigegeben“. Meilensteine machen Fortschritt sichtbar und steuerbar.',
  },
  {
    id: 'm2-qg', typ: 'mc',
    frage: 'Was unterscheidet ein Quality Gate von einem einfachen Meilenstein?',
    optionen: [
      'Am Quality Gate wird geprüft und entschieden: go, no go oder Nachbesserung.',
      'Ein Quality Gate hat immer eine Dauer von einer Woche.',
      'Quality Gates gibt es nur in agilen Projekten.',
      'Am Quality Gate wird das Projektteam neu besetzt.',
    ],
    loesung: 0,
  },
  {
    id: 'm2-ms-name', typ: 'mc',
    frage: 'Welche Formulierung eignet sich als Meilenstein?',
    optionen: ['Rezeptur freigegeben', 'Rezeptur entwickeln', 'Labor besuchen', 'Rezepturarbeiten im April'],
    loesung: 0,
    erklaerung: 'Meilensteine beschreiben ein erreichtes Ergebnis zu einem Zeitpunkt, keine Tätigkeit.',
  },

  // --- Rollen ---
  {
    id: 'm2-rollen', typ: 'zuordnen',
    frage: 'Ordnen Sie die Rollen ihren Aufgaben zu.',
    paare: [
      ['Auftraggeber', 'beauftragt, stellt Mittel, entscheidet'],
      ['Lenkungsausschuss', 'steuert strategisch'],
      ['Projektleitung', 'plant, führt, berichtet'],
      ['Projektteam', 'erarbeitet Arbeitspakete'],
    ],
  },
  {
    id: 'm2-rollen-fall', typ: 'kategorien',
    frage: 'Fall PEAK 0,0: Wer gehört zum Kernteam?',
    kategorien: ['Kernteam', 'nicht Kernteam'],
    elemente: [['Marketing', 0], ['Vertrieb', 0], ['Produktion', 0], ['Einkauf', 0], ['Agentur', 0], ['Geschäftsführung', 1], ['Lenkungsausschuss', 1]],
    erklaerung: 'Die Geschäftsführung ist Auftraggeber; der Lenkungsausschuss steuert strategisch. Beide stehen über dem Kernteam.',
  },
  {
    id: 'm2-rollen-wer', typ: 'mc',
    frage: 'Wer stellt die Mittel für PEAK 0,0 bereit und entscheidet über Ziele und Umfang?',
    optionen: ['Der Auftraggeber (Geschäftsführung)', 'Die Projektleitung', 'Die Kreativagentur', 'Das Projektbüro / PMO'],
    loesung: 0,
  },
  {
    id: 'm2-rollen-warum', typ: 'mc',
    frage: 'Wozu dienen klar definierte Rollen im Projekt?',
    optionen: ['Klare Verantwortlichkeiten verhindern Reibungsverluste.', 'Sie ersetzen die Projektplanung.', 'Sie legen die Gehälter fest.', 'Sie machen den Lenkungsausschuss überflüssig.'],
    loesung: 0,
  },

  // --- Organisationsformen ---
  {
    id: 'm2-orgform', typ: 'zuordnen',
    frage: 'Ordnen Sie die Organisationsformen ihrer Beschreibung zu.',
    paare: [
      ['Einfluss-Projektorganisation', 'Projektleitung koordiniert, ohne Weisungsbefugnis'],
      ['Matrix-Projektorganisation', 'Mitarbeitende bleiben in der Linie, arbeiten projektbezogen'],
      ['Reine Projektorganisation', 'Team wird eigens für das Projekt zusammengezogen'],
    ],
  },
  {
    id: 'm2-orgform-vornach', typ: 'kategorien',
    frage: 'Vor- und Nachteile: Zu welcher Organisationsform gehört die Aussage?',
    kategorien: ['Einfluss', 'Matrix', 'Rein'],
    elemente: [
      ['flexibel, wenig Aufwand', 0], ['geringe Durchsetzungskraft', 0],
      ['Fachwissen der Linie nutzbar', 1], ['Konflikte um Zeit und Prioritäten', 1],
      ['volle Konzentration', 2], ['hoher Aufwand, Rückkehr nötig', 2],
    ],
  },
  {
    id: 'm2-orgform-macht', typ: 'mc',
    frage: 'In welcher Organisationsform hat die Projektleitung die geringsten Befugnisse?',
    optionen: ['Einfluss-Projektorganisation', 'Matrix-Projektorganisation', 'Reine Projektorganisation', 'In allen gleich'],
    loesung: 0, fest: true,
  },
  {
    id: 'm2-orgform-bestimmt', typ: 'mc',
    frage: 'Was bestimmt die Einbettung des Projekts ins Unternehmen?',
    optionen: ['Die Befugnisse der Projektleitung', 'Die Höhe des Budgets', 'Die Zahl der Meilensteine', 'Die Wahl der Schätzmethode'],
    loesung: 0,
  },

  // --- Abschluss ---
  {
    id: 'm2-abschluss', typ: 'kategorien',
    frage: 'Projektabschluss: inhaltlich oder organisatorisch?',
    kategorien: ['Inhaltlich', 'Organisatorisch'],
    elemente: [
      ['Abnahme der Ergebnisse durch den Auftraggeber', 0], ['Prüfung der Zielerreichung (Soll-Ist)', 0], ['Übergabe in den Regelbetrieb', 0],
      ['Lessons Learned', 1], ['Abschlussbericht und Dokumentation', 1], ['Auflösung des Teams, Dank und Feedback', 1],
    ],
  },
  {
    id: 'm2-ll', typ: 'mc',
    frage: 'Welche Leitfrage gehört zu den Lessons Learned?',
    optionen: ['Was lief gut, was nicht?', 'Wer ist schuld an den Verzögerungen?', 'Wie hoch ist der Gewinn des Unternehmens?', 'Welche Mitarbeitenden werden befördert?'],
    loesung: 0,
  },
  {
    id: 'm2-regelbetrieb', typ: 'mc',
    frage: 'Was bedeutet „Übergabe in den Regelbetrieb“ bei PEAK 0,0?',
    optionen: [
      'Nach dem Launch übernehmen die Abteilungen Vertrieb, Produktion und Marketing das Produkt als Routinegeschäft.',
      'Das Projektteam produziert das Getränk dauerhaft weiter.',
      'Die Agentur übernimmt den Vertrieb.',
      'Das Projekt wird ohne Abnahme beendet.',
    ],
    loesung: 0,
  },
  {
    id: 'm2-beendet', typ: 'mc',
    frage: 'Wann ist ein Projekt beendet?',
    optionen: ['Erst wenn es sauber abgeschlossen ist – inhaltlich und organisatorisch', 'Sobald das Produkt im Regal steht', 'Wenn das Budget verbraucht ist', 'Wenn die Projektleitung in Urlaub geht'],
    loesung: 0,
  },
];

export const modul02: Modul = {
  nummer: 2,
  titel: 'Projektabwicklung und Projektorganisation',
  kurz: 'Abwicklung',
  lernergebnis: 'Projektarbeit, Projektkennzeichnung und Projektabwicklung wiedergeben',
  fall: {
    titel: 'Vom Impuls zum Auftrag',
    text:
      'Die Geschäftsführung der Alpenquell Vital GmbH hat entschieden: **PEAK 0,0 wird als Projekt umgesetzt**, und Sie übernehmen die Projektleitung. ' +
      'Bevor geplant wird, braucht es einen klaren Auftrag, überprüfbare Ziele, Meilensteine und eine Projektorganisation.\n\n' +
      '*Wer entscheidet was? Woran messen wir Erfolg? Und wann ist das Projekt eigentlich zu Ende?*',
    auftrag:
      '– Lebenszyklus: Welche Phasen durchläuft PEAK 0,0?\n– Projektauftrag und SMART-Ziele formulieren\n– Meilensteine und Quality Gates festlegen\n– Rollen und Organisationsform klären\n– Projektabschluss planen',
  },
  abschnitte: [
    {
      titel: 'Der Projektlebenszyklus: vier Phasen',
      text: 'Jedes Projekt durchläuft Phasen, getrennt durch Entscheidungspunkte (Meilensteine). Unten in Orange: das typische Ergebnis (Dokument) der Phase.',
      grafik: 'lebenszyklus',
      merke: 'Zwischen den Phasen steht ein Meilenstein mit Freigabe durch den Auftraggeber.',
      folien: '18',
    },
    {
      titel: 'Projektstart: vom Impuls zum Auftrag',
      text: 'Ohne klaren Auftrag ist jedes weitere Planen Spekulation.',
      tabelle: {
        kopf: ['Bestandteil des Projektauftrags', 'Beispiel PEAK 0,0'],
        zeilen: [
          ['Projektname und Hintergrund', 'PEAK 0,0 – Launch Sportgetränk, Diversifikation'],
          ['Ziele und Nicht-Ziele', '2 Handelsketten, 120.000 Einheiten; kein Export im ersten Jahr'],
          ['Rahmen: Termin, Budget', '01.03.–01.09.2027; 180.000 €'],
          ['Projektorganisation', 'Projektleitung, Kernteam, Lenkungsausschuss'],
          ['Meilensteine', 'Rezeptur frei, Listung, Serienproduktion, Launch'],
          ['Annahmen und Risiken', 'Rohstoffverfügbarkeit, Termin der Handelsgespräche'],
        ],
      },
      merke: '**Nicht-Ziele** grenzen ab, was ausdrücklich nicht zum Projekt gehört – das verhindert spätere Missverständnisse.',
      folien: '19',
    },
    {
      titel: 'Projektziele formulieren: SMART',
      text: 'Gute Ziele sind überprüfbar – sonst kann niemand Erfolg messen.',
      grafik: 'smart',
      tabelle: {
        kopf: ['Schwach formuliert', 'SMART formuliert'],
        zeilen: [['„Wir wollen mit PEAK 0,0 erfolgreich am Markt sein.“', '„Bis 30.11.2027 verkaufen wir 120.000 Einheiten PEAK 0,0 (0,5 l) in Österreich, davon mindestens 40 % über den Handel.“']],
      },
      folien: '20',
    },
    {
      titel: 'Meilensteine und Quality Gates',
      text: 'Entscheidungspunkte machen Fortschritt sichtbar und steuerbar.\n\n– **Meilenstein:** wichtiges Ereignis ohne Dauer, z. B. „Rezeptur freigegeben“\n– **Quality Gate:** Meilenstein mit Prüfung – go, no go oder Nachbesserung',
      grafik: 'meilensteine',
      folien: '21',
    },
    {
      titel: 'Projektorganisation: Rollen im Projekt',
      text:
        'Klare Verantwortlichkeiten verhindern Reibungsverluste.\n\n' +
        '– **Auftraggeber:** beauftragt, stellt Mittel, entscheidet\n– **Lenkungsausschuss:** steuert strategisch\n– **Projektleitung:** plant, führt, berichtet\n– **Team:** erarbeitet Arbeitspakete',
      grafik: 'organigramm',
      fall: 'Das Kernteam von PEAK 0,0: Marketing, Vertrieb, Produktion, Einkauf und die Agentur. Unterstützt wird die Projektleitung vom Projektbüro (PMO).',
      folien: '22',
    },
    {
      titel: 'Organisationsformen von Projekten',
      text: 'Die Einbettung ins Unternehmen bestimmt die Befugnisse der Projektleitung.',
      grafik: 'orgformen',
      folien: '23',
    },
    {
      titel: 'Projektabschluss',
      text:
        'Ein Projekt ist erst beendet, wenn es sauber abgeschlossen ist.\n\n' +
        '**Inhaltlich:**\n– Abnahme der Ergebnisse durch den Auftraggeber\n– Prüfung der Zielerreichung (Soll-Ist)\n– Übergabe in den Regelbetrieb\n\n' +
        '**Organisatorisch:**\n– Lessons Learned: Was lief gut, was nicht?\n– Abschlussbericht und Dokumentation\n– Auflösung des Teams, Dank und Feedback',
      fall: 'Nach dem Launch übernehmen Vertrieb, Produktion und Marketing PEAK 0,0 ins Tagesgeschäft. Abgeschlossen wird das Projekt nach der Evaluierung der Verkaufsziele (30.11.2027).',
      folien: '24',
    },
  ],
  begriffe: [
    { id: 'lebenszyklus', begriff: 'Projektlebenszyklus', erklaerung: 'Vier Phasen: Projektstart, Projektplanung, Durchführung und Controlling, Projektabschluss – getrennt durch Meilensteine.' },
    { id: 'start', begriff: 'Projektstart', erklaerung: 'Auftrag, Ziele, Umfeld und Team klären. Ergebnis: Projektauftrag.' },
    { id: 'auftrag', begriff: 'Projektauftrag', erklaerung: 'Vereinbarung zwischen Auftraggeber und Projektleitung: Hintergrund, Ziele und Nicht-Ziele, Termin, Budget, Organisation, Meilensteine, Annahmen und Risiken.' },
    { id: 'nichtziel', begriff: 'Nicht-Ziel', erklaerung: 'Grenzt ab, was ausdrücklich nicht zum Projekt gehört.', beispiel: 'Kein Export im ersten Jahr' },
    { id: 'smart', begriff: 'SMART', erklaerung: 'Spezifisch, Messbar, Attraktiv/akzeptiert, Realistisch, Terminiert – Kriterien für überprüfbare Ziele.' },
    { id: 'meilenstein', begriff: 'Meilenstein', erklaerung: 'Wichtiges Ereignis ohne Dauer, das Fortschritt sichtbar macht.', beispiel: 'Rezeptur freigegeben' },
    { id: 'qg', begriff: 'Quality Gate', erklaerung: 'Meilenstein mit Prüfung: go, no go oder Nachbesserung.' },
    { id: 'auftraggeber', begriff: 'Auftraggeber', erklaerung: 'Beauftragt das Projekt, stellt die Mittel bereit und entscheidet.', beispiel: 'Geschäftsführung der Alpenquell Vital GmbH' },
    { id: 'la', begriff: 'Lenkungsausschuss', erklaerung: 'Gremium, das das Projekt strategisch steuert und an Meilensteinen entscheidet.' },
    { id: 'pl', begriff: 'Projektleitung', erklaerung: 'Plant, führt und berichtet; verantwortet die Zielerreichung im vereinbarten Rahmen.' },
    { id: 'team', begriff: 'Projektteam (Kernteam)', erklaerung: 'Erarbeitet die Arbeitspakete.', beispiel: 'Marketing, Vertrieb, Produktion, Einkauf, Agentur' },
    { id: 'pmo', begriff: 'Projektbüro / PMO', erklaerung: 'Unterstützt die Projektleitung, z. B. bei Planung, Berichten und Reviews.' },
    { id: 'einfluss', begriff: 'Einfluss-Projektorganisation', erklaerung: 'Projektleitung koordiniert ohne Weisungsbefugnis. + flexibel, wenig Aufwand; – geringe Durchsetzungskraft.' },
    { id: 'matrix', begriff: 'Matrix-Projektorganisation', erklaerung: 'Mitarbeitende bleiben in der Linie und arbeiten projektbezogen. + Fachwissen nutzbar; – Konflikte um Zeit und Prioritäten.' },
    { id: 'rein', begriff: 'Reine Projektorganisation', erklaerung: 'Team wird eigens für das Projekt zusammengezogen. + volle Konzentration; – hoher Aufwand, Rückkehr nötig.' },
    { id: 'abschluss', begriff: 'Projektabschluss', erklaerung: 'Inhaltlich: Abnahme, Soll-Ist-Prüfung, Übergabe. Organisatorisch: Lessons Learned, Abschlussbericht, Auflösung des Teams.' },
    { id: 'll', begriff: 'Lessons Learned', erklaerung: 'Systematische Rückschau: Was lief gut, was nicht? Sichert Erfahrungen für künftige Projekte.' },
    { id: 'abnahme', begriff: 'Abnahme', erklaerung: 'Der Auftraggeber bestätigt, dass die Ergebnisse den Anforderungen entsprechen.' },
    { id: 'regelbetrieb', begriff: 'Übergabe in den Regelbetrieb', erklaerung: 'Die Ergebnisse des Projekts gehen in die Linienorganisation über und werden dort dauerhaft betreut.' },
  ],
  uebungen,
  werkzeuge: [],
  entscheidungen: [
    {
      id: 'm2-e1',
      zeitpunkt: 'Ende Februar 2027',
      titel: 'Das Ziel im Projektauftrag',
      situation: 'Der Entwurf des Projektauftrags liegt vor. Beim Projektziel gibt es drei Vorschläge. Welchen nehmen Sie in den Auftrag auf?',
      optionen: [
        {
          text: '„PEAK 0,0 wird ein Erfolg am Markt.“',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Nicht überprüfbar: Am Ende kann niemand sagen, ob das Ziel erreicht wurde. Im Team versteht jeder etwas anderes unter „Erfolg“.',
        },
        {
          text: '„Bis 30.11.2027 verkaufen wir 120.000 Einheiten PEAK 0,0 in Österreich, davon mindestens 40 % über den Handel; Listung in 2 Handelsketten zum Launch.“',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'SMART: spezifisch, messbar, mit Frist und realistisch für das Unternehmen. Das Team kann den Fortschritt laufend messen.',
        },
        {
          text: '„Bis zum Launch verkaufen wir 500.000 Einheiten in Österreich und Deutschland.“',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Messbar und terminiert – aber nicht realistisch und im Widerspruch zum Nicht-Ziel „kein Export im ersten Jahr“. Das Team glaubt nicht daran.',
        },
      ],
    },
    {
      id: 'm2-e2',
      zeitpunkt: 'März 2027',
      titel: 'Welche Organisationsform?',
      situation:
        'Die Kernteammitglieder aus Marketing, Vertrieb, Produktion und Einkauf werden auch im Tagesgeschäft gebraucht. Die Alpenquell Vital GmbH hat 85 Mitarbeitende. Wie organisieren Sie das Projekt?',
      optionen: [
        {
          text: 'Reine Projektorganisation: Alle fünf werden für sechs Monate ganz aus ihren Abteilungen abgezogen.',
          wirkung: { wochen: 0, kosten: 5000, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: 'Volle Konzentration – aber für ein Unternehmen mit 85 Mitarbeitenden ein hoher Aufwand. Die Abteilungen brauchen Ersatz, und nach dem Projekt ist die Rückkehr nötig.',
        },
        {
          text: 'Matrix-Projektorganisation: Die Mitarbeitenden bleiben in der Linie und arbeiten projektbezogen; Zeitanteile und Prioritäten werden mit den Abteilungsleitungen vereinbart.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Passt hier gut: Das Fachwissen der Linie bleibt nutzbar. Weil Konflikte um Zeit und Prioritäten typisch sind, werden die Zeitanteile von Anfang an vereinbart.',
        },
        {
          text: 'Einfluss-Projektorganisation: Sie koordinieren nur, die Abteilungen entscheiden selbst, wann sie Zeit haben.',
          wirkung: { wochen: 2, kosten: 0, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'Flexibel, aber mit geringer Durchsetzungskraft. Im Tagesgeschäft hat die Linie immer Vorrang – die Arbeitspakete von PEAK 0,0 bleiben liegen.',
        },
      ],
    },
    {
      id: 'm2-e3',
      zeitpunkt: 'Dezember 2027',
      titel: 'Schnell auseinandergehen?',
      situation:
        'Der Launch ist vorbei, die Verkaufszahlen werden ausgewertet. Das Team ist erschöpft und möchte das Projekt „einfach auslaufen lassen“ – alle sind schon wieder im Tagesgeschäft.',
      optionen: [
        {
          text: 'Einverstanden – die Ergebnisse sind ja im Markt sichtbar.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Ein Projekt ist erst beendet, wenn es sauber abgeschlossen ist. Ohne Abnahme bleibt offen, ob die Ziele erreicht sind; ohne Lessons Learned geht die Erfahrung verloren.',
        },
        {
          text: 'Einen kurzen Abschluss durchführen: Abnahme und Soll-Ist-Vergleich mit dem Auftraggeber, Lessons-Learned-Workshop, Abschlussbericht, Dank an das Team.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Inhaltlich und organisatorisch sauber abgeschlossen. Die Lessons Learned helfen beim nächsten Produktlaunch, und das Team geht mit Anerkennung auseinander.',
        },
        {
          text: 'Nur einen Abschlussbericht schreiben und per E-Mail verschicken.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Die Dokumentation ist wichtig, aber es fehlen die Abnahme durch den Auftraggeber und die gemeinsame Rückschau mit dem Team.',
        },
      ],
    },
  ],
  test: () => auswahl(uebungen, 15),
};
