import type { Aufgabe, Modul } from '../types';
import { auswahl } from '../lib/zufall';

// Modul 1 – Projektarbeit und Projektkennzeichnung (Folien 5–16)

const uebungen: Aufgabe[] = [
  // --- Projekt oder nicht? ---
  {
    id: 'm1-projekt-oder-nicht', typ: 'kategorien',
    frage: 'Einstieg aus der Vorlesung: Projekt oder Routine?',
    kategorien: ['Projekt', 'Routine / Linienarbeit'],
    elemente: [
      ['Einführung eines neuen Produkts am Markt', 0], ['Tägliche Pflege der Social-Media-Kanäle', 1],
      ['Organisation eines Messeauftritts mit festem Termin', 0], ['Monatliche Erstellung des Newsletters', 1],
      ['Relaunch der Unternehmenswebsite', 0], ['Bearbeitung eingehender Kundenanfragen', 1],
    ],
    erklaerung: 'Projekte sind einmalig und befristet. Wiederkehrende, standardisierte Aufgaben wie Newsletter oder Kundenservice sind Linienarbeit.',
  },
  {
    id: 'm1-def', typ: 'mc',
    frage: 'Welche Aussage beschreibt ein Projekt am besten?',
    optionen: [
      'Ein zeitlich befristetes, einmaliges Vorhaben mit klarem Ziel und begrenzten Ressourcen',
      'Eine dauerhafte Aufgabe einer Fachabteilung mit festen Abläufen',
      'Jede Aufgabe, an der mehr als drei Personen arbeiten',
      'Ein Vorhaben ohne festes Ende, das laufend verbessert wird',
    ],
    loesung: 0,
    erklaerung: 'Dazu kommt: abgegrenzt von anderen Vorhaben, mit eigener Organisation. Typisch sind Komplexität, Risiko und Zusammenarbeit über Abteilungsgrenzen.',
  },
  {
    id: 'm1-def-norm', typ: 'mc',
    frage: 'Welche Norm bzw. welcher Standard ist im deutschsprachigen Raum die Grundlage für den Projektbegriff?',
    optionen: ['DIN 69901 und ICB4 der IPMA / Projekt Management Austria', 'ISO 9001', 'DSGVO', 'ÖNORM A 2063 (Vergaberecht)'],
    loesung: 0,
  },
  {
    id: 'm1-merkmale', typ: 'mehrfach',
    frage: 'Welche gehören zu den sechs Merkmalen eines Projekts? (Mehrere Antworten richtig)',
    optionen: ['Einmaligkeit', 'Zeitliche Befristung', 'Begrenzte Ressourcen', 'Komplexität', 'Risiko und Unsicherheit', 'Eigene Organisation', 'Wiederholbarkeit', 'Hohe Planbarkeit'],
    loesungen: [0, 1, 2, 3, 4, 5],
    erklaerung: 'Wiederholbarkeit und hohe Planbarkeit kennzeichnen gerade die Routine- bzw. Linienarbeit.',
  },
  {
    id: 'm1-merkmale-zuordnen', typ: 'zuordnen',
    frage: 'Ordnen Sie die Merkmale ihrer Beschreibung zu.',
    paare: [
      ['Einmaligkeit', 'Das Vorhaben gab es in dieser Form noch nicht'],
      ['Zeitliche Befristung', 'Klarer Start und festes Ende'],
      ['Begrenzte Ressourcen', 'Budget, Personal und Know-how sind knapp'],
      ['Komplexität', 'Viele Beteiligte, Abhängigkeiten und Schnittstellen'],
      ['Risiko und Unsicherheit', 'Ausgang offen, Planung beruht auf Annahmen'],
      ['Eigene Organisation', 'Projektteam mit Rollen, abteilungsübergreifend'],
    ],
  },
  {
    id: 'm1-fall-merkmale', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Welcher Beleg passt zu welchem Merkmal?',
    paare: [
      ['Einmaligkeit', 'Erste Markteinführung des Unternehmens im Sportsegment'],
      ['Befristung', 'Start 01.03.2027, Launch 01.09.2027'],
      ['Begrenzte Ressourcen', '180.000 € Budget, 5 Kernteammitglieder plus Agentur'],
      ['Komplexität', 'Abstimmung Marketing, Vertrieb, Produktion, Einkauf, Handel'],
      ['Risiko', 'Lieferengpässe, Akzeptanz am Markt, Wettbewerber reagiert'],
      ['Eigene Organisation', 'Projektleitung und Lenkungsausschuss'],
    ],
  },
  {
    id: 'm1-routine', typ: 'kategorien',
    frage: 'Projekt oder Routine? Ordnen Sie die Eigenschaften zu.',
    kategorien: ['Projekt', 'Routine / Linienarbeit'],
    elemente: [
      ['befristet', 0], ['dauerhaft', 1], ['einmalig, neuartig', 0], ['wiederkehrend, standardisiert', 1],
      ['Planbarkeit geringer, beruht auf Annahmen', 0], ['Planbarkeit hoch, Erfahrungswerte', 1],
      ['Team auf Zeit', 0], ['Abteilungen, Stellen', 1], ['Risiko höher', 0], ['Risiko überschaubar', 1],
    ],
  },
  {
    id: 'm1-routine-planbar', typ: 'mc',
    frage: 'Warum ist ein Projekt schwerer planbar als Routinearbeit?',
    optionen: [
      'Weil es keine Erfahrungswerte für genau dieses Vorhaben gibt und die Planung auf Annahmen beruht',
      'Weil Projekte grundsätzlich schlechter organisiert sind',
      'Weil in Projekten keine Pläne erstellt werden',
      'Weil Projekte immer länger als ein Jahr dauern',
    ],
    loesung: 0,
  },
  {
    id: 'm1-arten', typ: 'zuordnen',
    frage: 'Ordnen Sie die Beispiele den Projektarten im Marketing zu.',
    paare: [
      ['Produktprojekt', 'Sortimentserweiterung'],
      ['Kommunikationsprojekt', 'Rebranding'],
      ['Eventprojekt', 'Roadshow'],
      ['Forschungsprojekt', 'Kundenbefragung'],
      ['Internes Projekt', 'CRM-Einführung'],
      ['Kundenprojekt', 'Agenturleistung im Auftrag eines Kunden'],
    ],
  },
  {
    id: 'm1-art-peak', typ: 'mc',
    frage: 'Zu welcher Projektart gehört PEAK 0,0 in erster Linie?',
    optionen: ['Produktprojekt (Produktlaunch)', 'Forschungsprojekt', 'Internes Projekt', 'Kundenprojekt'],
    loesung: 0,
    erklaerung: 'PEAK 0,0 ist ein Produktlaunch. Es enthält aber auch Kommunikations- (Kampagne) und Eventanteile (Launch-Event).',
  },
  {
    id: 'm1-dreieck-ecken', typ: 'mehrfach',
    frage: 'Welche Größen stehen beim magischen Dreieck in den Ecken? (Mehrere Antworten richtig)',
    optionen: ['Zeit', 'Kosten', 'Umfang / Leistung', 'Motivation', 'Marktanteil'],
    loesungen: [0, 1, 2],
    erklaerung: 'In der Mitte steht die Qualität; zusammen mit ihr spricht man vom Teufelsquadrat.',
  },
  {
    id: 'm1-dreieck-idee', typ: 'mc',
    frage: 'Was ist die Kernaussage des magischen Dreiecks?',
    optionen: [
      'Eine Größe lässt sich nur auf Kosten der anderen verbessern (Zielkonflikt).',
      'Zeit, Kosten und Umfang lassen sich gleichzeitig optimieren.',
      'Die Qualität ist unabhängig von Zeit und Kosten.',
      'Das Budget bestimmt allein den Projekterfolg.',
    ],
    loesung: 0,
  },
  {
    id: 'm1-dreieck-fall', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Welche Folge hat welche Änderung?',
    paare: [
      ['Launch auf 01.07. vorziehen', 'Höhere Kosten (Agentur-Überstunden) oder weniger Umfang (kein Event)'],
      ['Mediabudget kürzen', 'Geringere Reichweite oder späterer Launch'],
      ['Zusätzliche Geschmacksrichtung', 'Mehr Zeit und Kosten nötig'],
    ],
  },
  {
    id: 'm1-teufelsquadrat', typ: 'text',
    frage: 'Wie heißt die Erweiterung des magischen Dreiecks um die Qualität als vierte Größe?',
    loesungen: ['Teufelsquadrat', 'Teufelsquadrat nach Sneed'],
  },
  {
    id: 'm1-pm-def', typ: 'mehrfach',
    frage: 'Projektmanagement umfasst … (Mehrere Antworten richtig)',
    optionen: ['Planen', 'Organisieren', 'Führen', 'Steuern', 'Buchhaltung des Unternehmens', 'Produktion der Ware'],
    loesungen: [0, 1, 2, 3],
    erklaerung: 'Projektmanagement = Planen, Organisieren, Führen und Steuern von Projekten. Dazu kommt das Absichern (Qualität, Risiko, Stakeholder).',
  },
  {
    id: 'm1-pm-felder', typ: 'zuordnen',
    frage: 'Ordnen Sie die Aufgabenfelder des Projektmanagements zu.',
    paare: [
      ['Planen', 'Ziele, Struktur, Termine, Kosten'],
      ['Organisieren', 'Rollen, Teams, Kommunikation'],
      ['Führen', 'Team, Konflikte, Motivation'],
      ['Steuern', 'Controlling, Risiken, Änderungen'],
      ['Absichern', 'Qualität, Risiko, Stakeholder'],
    ],
  },
  {
    id: 'm1-standards', typ: 'zuordnen',
    frage: 'Ordnen Sie die Standards ihren Trägern zu.',
    paare: [
      ['ICB4', 'IPMA, in Österreich: Projekt Management Austria'],
      ['PMBOK Guide', 'Project Management Institute (PMI), USA'],
      ['PRINCE2', 'AXELOS / PeopleCert, Großbritannien'],
      ['Scrum Guide', 'Schwaber und Sutherland'],
      ['ISO 21502', 'Internationale Norm (ISO)'],
    ],
  },
  {
    id: 'm1-standards-charakter', typ: 'zuordnen',
    frage: 'Welcher Charakter passt zu welchem Standard?',
    paare: [
      ['ICB4', 'Kompetenzbasiert (Perspective, People, Practice)'],
      ['PMBOK Guide', 'Prozess- und wissensbasiert'],
      ['PRINCE2', 'Prozessbasiert, Projekte in kontrollierten Umgebungen'],
      ['Scrum Guide', 'Agiles Rahmenwerk für komplexe Produktentwicklung'],
      ['ISO 21502', 'Leitfaden für Projektmanagement'],
    ],
  },
  {
    id: 'm1-standard-at', typ: 'mc',
    frage: 'Welcher Standard wird in Österreich von Projekt Management Austria vertreten?',
    optionen: ['ICB4 der IPMA', 'PMBOK Guide', 'PRINCE2', 'Scrum Guide'],
    loesung: 0,
  },
  {
    id: 'm1-icb4', typ: 'zuordnen',
    frage: 'Ordnen Sie die Kompetenzbereiche der ICB4 zu.',
    paare: [
      ['Perspective', 'Kontext: Strategie, Governance, Kultur, Macht und Interessen'],
      ['People', 'Persönliche und soziale Kompetenzen: Führung, Teamarbeit, Konflikte'],
      ['Practice', 'Technische Methoden: Planung, Termine, Risiko, Qualität'],
    ],
  },
  {
    id: 'm1-icb4-anzahl', typ: 'zahl',
    frage: 'Wie viele Kompetenzelemente beschreibt die ICB4 insgesamt?',
    loesung: 29, einheit: 'Elemente',
    erklaerung: 'Perspective 5 + People 10 + Practice 14 = 29 Kompetenzelemente.',
  },
  {
    id: 'm1-icb4-people', typ: 'zahl',
    frage: 'Wie viele Kompetenzelemente umfasst der Bereich People?',
    loesung: 10, einheit: 'Elemente',
  },
  {
    id: 'm1-icb4-mehr', typ: 'mc',
    frage: 'Was zeigt die Gliederung der ICB4 in Perspective, People und Practice?',
    optionen: [
      'Erfolgreiche Projektarbeit braucht mehr als Methodenwissen.',
      'Methoden sind für Projektleitende unwichtig.',
      'Nur große Projekte brauchen soziale Kompetenzen.',
      'Projektleitung ist eine reine Verwaltungsaufgabe.',
    ],
    loesung: 0,
  },
  {
    id: 'm1-erfolg', typ: 'kategorien',
    frage: 'Erfolgs- oder Misserfolgsfaktor?',
    kategorien: ['Erfolgsfaktor', 'Misserfolgsfaktor'],
    elemente: [
      ['Klare Ziele und Auftrag', 0], ['Engagierter Auftraggeber', 0], ['Kompetentes, motiviertes Team', 0],
      ['Realistische Planung', 0], ['Offene Kommunikation', 0],
      ['Unklare oder wechselnde Ziele', 1], ['Fehlende Rückendeckung der Führung', 1], ['Unterschätzter Aufwand', 1],
      ['Ignorierte Risiken', 1], ['Konflikte um Ressourcen', 1],
    ],
  },
  {
    id: 'm1-erfolg-gegenteil', typ: 'zuordnen',
    frage: 'Welcher Misserfolgsfaktor ist das Gegenstück zu welchem Erfolgsfaktor?',
    paare: [
      ['Klare Ziele und Auftrag', 'Unklare oder wechselnde Ziele'],
      ['Engagierter Auftraggeber', 'Fehlende Rückendeckung der Führung'],
      ['Realistische Planung', 'Unterschätzter Aufwand'],
    ],
  },
  {
    id: 'm1-kompetenz', typ: 'mc',
    frage: 'Wie wird Projektmanagement in der Vorlesung eingeordnet?',
    optionen: [
      'Als Führungs- und Methodenkompetenz, die in Marketing, Produktentwicklung und Organisation gebraucht wird',
      'Als reine IT-Disziplin',
      'Als Aufgabe ausschließlich der Geschäftsführung',
      'Als Spezialwissen nur für Bauprojekte',
    ],
    loesung: 0,
  },
  {
    id: 'm1-fall-befristung', typ: 'zahl',
    frage: 'PEAK 0,0 startet am 01.03.2027, der Launch ist am 01.09.2027. Wie viele Monate liegen dazwischen?',
    loesung: 6, einheit: 'Monate',
  },
];

export const modul01: Modul = {
  nummer: 1,
  titel: 'Projektarbeit und Projektkennzeichnung',
  kurz: 'Projektarbeit',
  lernergebnis: 'Projektarbeit, Projektkennzeichnung und Projektabwicklung wiedergeben',
  fall: {
    titel: 'Ist das überhaupt ein Projekt?',
    text:
      'Die Geschäftsführung der **Alpenquell Vital GmbH** will mit **PEAK 0,0** ins Sportsegment: ein zuckerfreies Sportgetränk, 0,5 l, für Fitnessstudios, Handel und Online. ' +
      'Launch am **01.09.2027**, Budget **180.000 €**.\n\n' +
      'Im Unternehmen gehen die Meinungen auseinander: Die Marketingleitung möchte den Launch „nebenbei“ in den Abteilungen erledigen – so wie den monatlichen Newsletter. ' +
      'Die Geschäftsführung fragt Sie: *Brauchen wir dafür wirklich ein Projekt – und was heißt das?*',
    auftrag:
      '– Projektbegriff: Was macht ein Vorhaben zum Projekt?\n– Projekt oder Routine: Wo liegt der Unterschied?\n– Magisches Dreieck: Welche Zielkonflikte gibt es?\n– Standards: Welche Rahmenwerke gibt es?\n– Fall: Erfüllt PEAK 0,0 die Projektmerkmale?',
  },
  abschnitte: [
    {
      titel: 'Einstieg: Projekt oder nicht?',
      text: 'Nicht alles, was im Unternehmen zu tun ist, ist ein Projekt. Prüfen Sie die Vorhaben aus der Vorlesung – die Auflösung finden Sie in den Übungen.',
      tabelle: {
        kopf: ['Nr.', 'Vorhaben'],
        zeilen: [
          ['1', 'Einführung eines neuen Produkts am Markt'], ['2', 'Tägliche Pflege der Social-Media-Kanäle'],
          ['3', 'Organisation eines Messeauftritts mit festem Termin'], ['4', 'Monatliche Erstellung des Newsletters'],
          ['5', 'Relaunch der Unternehmenswebsite'], ['6', 'Bearbeitung eingehender Kundenanfragen'],
        ],
      },
      merke: 'Die Frage lautet immer: Ist das Vorhaben einmalig und befristet – oder wiederkehrend?',
      folien: '6',
    },
    {
      titel: 'Was ist ein Projekt?',
      text:
        '– Ein Projekt ist ein **zeitlich befristetes, einmaliges Vorhaben** mit klarem Ziel.\n' +
        '– Es ist durch **begrenzte Ressourcen** (Personal, Budget, Zeit) gekennzeichnet.\n' +
        '– Es ist **abgegrenzt** von anderen Vorhaben und hat eine **eigene Organisation**.\n' +
        '– Typisch sind **Komplexität, Risiko** und die Zusammenarbeit über Abteilungsgrenzen.\n\n' +
        'Grundlage im deutschsprachigen Raum: **DIN 69901**, **ICB4** der IPMA / Projekt Management Austria.',
      folien: '7',
    },
    {
      titel: 'Sechs Merkmale kennzeichnen ein Projekt',
      text: 'Projektkennzeichnung: So erkennen Sie ein Projekt in der Praxis.',
      grafik: 'merkmale',
      folien: '8',
    },
    {
      titel: 'Projekt versus Routine (Linienarbeit)',
      text: 'Beide Formen kommen im Unternehmen nebeneinander vor.',
      tabelle: {
        kopf: ['Merkmal', 'Projekt', 'Routine / Linienarbeit'],
        zeilen: [
          ['Dauer', 'befristet', 'dauerhaft'],
          ['Aufgabe', 'einmalig, neuartig', 'wiederkehrend, standardisiert'],
          ['Planbarkeit', 'geringer, Annahmen', 'hoch, Erfahrungswerte'],
          ['Organisation', 'Projektteam auf Zeit', 'Abteilungen, Stellen'],
          ['Risiko', 'höher', 'überschaubar'],
          ['Beispiel (Marketing)', 'Produktlaunch PEAK 0,0', 'Newsletter, Kundenservice'],
        ],
      },
      folien: '9',
    },
    {
      titel: 'Projektarten im Marketing',
      text: 'Typische Projekte nach Inhalt und Auftraggeber:',
      tabelle: {
        kopf: ['Projektart', 'Beispiele'],
        zeilen: [
          ['**Produktprojekte**', 'Produktlaunch, Relaunch, Sortimentserweiterung'],
          ['Kommunikationsprojekte', 'Kampagne, Rebranding, Website-Relaunch'],
          ['Eventprojekte', 'Messeauftritt, Produktpräsentation, Roadshow'],
          ['Forschungsprojekte', 'Marktstudie, Kundenbefragung, Trendanalyse'],
          ['Interne Projekte', 'CRM-Einführung, Prozessoptimierung'],
          ['Kundenprojekte', 'Agenturleistung im Auftrag eines Kunden'],
        ],
      },
      fall: 'PEAK 0,0 ist ein Produktprojekt (Produktlaunch).',
      folien: '10',
    },
    {
      titel: 'Magisches Dreieck und Teufelsquadrat',
      text:
        'Zielkonflikte: Eine Größe lässt sich nur auf Kosten der anderen verbessern. In den Ecken stehen **Zeit**, **Kosten** und **Umfang / Leistung**, in der Mitte die **Qualität**. ' +
        'Mit der Qualität als vierter Größe spricht man vom **Teufelsquadrat**.',
      grafik: 'dreieck',
      tabelle: {
        titel: 'Beispiele aus dem Fall',
        kopf: ['Änderung', 'Folge'],
        zeilen: [
          ['Verkürzte Zeit', 'Launch auf 01.07. vorziehen: höhere Kosten (Agentur-Überstunden) oder weniger Umfang (kein Event)'],
          ['Gekürztes Budget', 'Weniger Mediabudget: geringere Reichweite oder späterer Launch'],
          ['Mehr Umfang', 'Zusätzliche Geschmacksrichtung: mehr Zeit und Kosten nötig'],
        ],
      },
      merke: 'Wer eine Größe verändert, muss sagen, welche andere dafür nachgibt.',
      folien: '11',
    },
    {
      titel: 'Projektmanagement: Begriff und Aufgabenfelder',
      text: '**Projektmanagement** = Planen, Organisieren, Führen und Steuern von Projekten.',
      grafik: 'pm-felder',
      merke: 'Projektmanagement ist eine Führungs- und Methodenkompetenz, die in Marketing, Produktentwicklung und Organisation gleichermaßen gebraucht wird.',
      folien: '12',
    },
    {
      titel: 'Rahmenwerke und Standards im Überblick',
      text: 'Es gibt nicht „das“ Projektmanagement, sondern mehrere anerkannte Ansätze.',
      tabelle: {
        kopf: ['Standard', 'Herkunft / Träger', 'Charakter'],
        zeilen: [
          ['ICB4', 'IPMA, in Österreich: Projekt Management Austria', 'Kompetenzbasiert (Perspective, People, Practice)'],
          ['PMBOK Guide', 'Project Management Institute (PMI), USA', 'Prozess- und wissensbasiert'],
          ['PRINCE2', 'AXELOS / PeopleCert, Großbritannien', 'Prozessbasiert, Projekte in kontrollierten Umgebungen'],
          ['Scrum Guide', 'Schwaber und Sutherland', 'Agiles Rahmenwerk für komplexe Produktentwicklung'],
          ['ISO 21502', 'Internationale Norm (ISO)', 'Leitfaden für Projektmanagement'],
        ],
      },
      folien: '13',
    },
    {
      titel: 'IPMA ICB4: drei Kompetenzbereiche',
      text: 'Erfolgreiche Projektarbeit braucht mehr als Methodenwissen.',
      grafik: 'icb4',
      merke: 'Insgesamt **29 Kompetenzelemente** (5 + 10 + 14) beschreiben das Berufsbild der Projektleitung.',
      folien: '14',
    },
    {
      titel: 'Erfolgs- und Misserfolgsfaktoren aus der Praxis',
      tabelle: {
        kopf: ['Erfolgsfaktoren', 'Misserfolgsfaktoren'],
        zeilen: [
          ['Klare Ziele und Auftrag', 'Unklare oder wechselnde Ziele'],
          ['Engagierter Auftraggeber', 'Fehlende Rückendeckung der Führung'],
          ['Kompetentes, motiviertes Team', 'Unterschätzter Aufwand'],
          ['Realistische Planung', 'Ignorierte Risiken'],
          ['Offene Kommunikation', 'Konflikte um Ressourcen'],
        ],
      },
      folien: '15',
    },
    {
      titel: 'Fall: Erfüllt PEAK 0,0 die Projektmerkmale?',
      tabelle: {
        kopf: ['Merkmal', 'Beleg im Fall PEAK 0,0'],
        zeilen: [
          ['Einmaligkeit', 'Neues Produkt, erste Markteinführung des Unternehmens im Sportsegment'],
          ['Befristung', 'Start 01.03.2027, Launch 01.09.2027, Abschluss nach Evaluierung'],
          ['Begrenzte Ressourcen', '180.000 € Budget, 5 Kernteammitglieder plus Agentur'],
          ['Komplexität', 'Abstimmung Marketing, Vertrieb, Produktion, Einkauf, Handel'],
          ['Risiko', 'Lieferengpässe, Akzeptanz am Markt, Wettbewerber reagiert'],
          ['Eigene Organisation', 'Projektteam mit Projektleitung und Lenkungsausschuss'],
        ],
      },
      fall: 'Alle sechs Merkmale sind erfüllt – PEAK 0,0 ist ein Projekt und braucht ein eigenes Projektmanagement.',
      folien: '16',
    },
  ],
  begriffe: [
    { id: 'projekt', begriff: 'Projekt', erklaerung: 'Zeitlich befristetes, einmaliges Vorhaben mit klarem Ziel, begrenzten Ressourcen und eigener Organisation.', beispiel: 'Produktlaunch PEAK 0,0' },
    { id: 'routine', begriff: 'Routine / Linienarbeit', erklaerung: 'Dauerhafte, wiederkehrende und standardisierte Aufgaben in Abteilungen und Stellen.', beispiel: 'Newsletter, Kundenservice' },
    { id: 'einmalig', begriff: 'Einmaligkeit', erklaerung: 'Kein Routinevorgang: Das Vorhaben gab es in dieser Form noch nicht.' },
    { id: 'befristung', begriff: 'Zeitliche Befristung', erklaerung: 'Klarer Start und festes Ende.', beispiel: 'Start 01.03.2027, Launch 01.09.2027' },
    { id: 'ressourcen', begriff: 'Begrenzte Ressourcen', erklaerung: 'Budget, Personal und Know-how sind knapp.' },
    { id: 'komplex', begriff: 'Komplexität', erklaerung: 'Viele Beteiligte, Abhängigkeiten und Schnittstellen.' },
    { id: 'risiko', begriff: 'Risiko und Unsicherheit', erklaerung: 'Der Ausgang ist offen, die Planung beruht auf Annahmen.' },
    { id: 'eigeneorg', begriff: 'Eigene Organisation', erklaerung: 'Projektteam mit Rollen, abteilungsübergreifend.' },
    { id: 'projektarten', begriff: 'Projektarten im Marketing', erklaerung: 'Produkt-, Kommunikations-, Event-, Forschungs-, interne und Kundenprojekte.' },
    { id: 'dreieck', begriff: 'Magisches Dreieck', erklaerung: 'Zielkonflikt zwischen Zeit, Kosten und Umfang/Leistung: Eine Größe lässt sich nur auf Kosten der anderen verbessern.' },
    { id: 'teufel', begriff: 'Teufelsquadrat', erklaerung: 'Erweiterung des magischen Dreiecks um die Qualität als vierte Größe.' },
    { id: 'pm', begriff: 'Projektmanagement', erklaerung: 'Planen, Organisieren, Führen und Steuern von Projekten.' },
    { id: 'din', begriff: 'DIN 69901', erklaerung: 'Deutsche Norm zu Projektmanagement und Projektmanagementsystemen; Grundlage des Projektbegriffs.' },
    { id: 'icb4', begriff: 'ICB4', erklaerung: 'Individual Competence Baseline der IPMA (in Österreich: Projekt Management Austria). Kompetenzbasiert: Perspective, People, Practice.' },
    { id: 'perspective', begriff: 'Perspective (ICB4)', erklaerung: '5 Elemente: Kontext des Projekts – Strategie, Governance, Kultur, Macht und Interessen.' },
    { id: 'people', begriff: 'People (ICB4)', erklaerung: '10 Elemente: persönliche und soziale Kompetenzen – Selbstreflexion, Führung, Teamarbeit, Konflikte, Verhandlung.' },
    { id: 'practice', begriff: 'Practice (ICB4)', erklaerung: '14 Elemente: technische Methoden – Planung, Termine, Ressourcen, Risiko, Qualität, Stakeholder.' },
    { id: 'pmbok', begriff: 'PMBOK Guide', erklaerung: 'Standard des Project Management Institute (PMI), USA. Prozess- und wissensbasiert.' },
    { id: 'prince2', begriff: 'PRINCE2', erklaerung: 'Prozessbasierter Standard (AXELOS / PeopleCert, Großbritannien) für Projekte in kontrollierten Umgebungen.' },
    { id: 'scrumguide', begriff: 'Scrum Guide', erklaerung: 'Agiles Rahmenwerk für komplexe Produktentwicklung von Schwaber und Sutherland.' },
    { id: 'iso21502', begriff: 'ISO 21502', erklaerung: 'Internationale Norm: Leitfaden für Projektmanagement.' },
    { id: 'erfolg', begriff: 'Erfolgsfaktoren', erklaerung: 'Klare Ziele und Auftrag, engagierter Auftraggeber, kompetentes Team, realistische Planung, offene Kommunikation.' },
  ],
  uebungen,
  werkzeuge: [],
  entscheidungen: [
    {
      id: 'm1-e1',
      zeitpunkt: 'Jänner 2027',
      titel: 'Projekt oder „nebenbei“?',
      situation:
        'Die Marketingleitung schlägt vor, den Launch von PEAK 0,0 ohne eigenes Projekt in den Abteilungen abzuwickeln: „Das machen wir wie den Newsletter – jede Abteilung erledigt ihren Teil.“ Die Geschäftsführung bittet Sie um eine Empfehlung.',
      optionen: [
        {
          text: 'Zustimmen – so spart man den Aufwand für Projektorganisation.',
          wirkung: { wochen: 2, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'PEAK 0,0 erfüllt alle sechs Projektmerkmale. Ohne eigene Organisation fehlt die Abstimmung zwischen Marketing, Vertrieb, Produktion und Einkauf. Schnittstellen bleiben liegen, der Launch verzögert sich.',
        },
        {
          text: 'PEAK 0,0 als Projekt aufsetzen: mit Projektleitung, Kernteam und Lenkungsausschuss – und mit Begründung über die sechs Merkmale.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Richtig: einmalig, befristet, begrenzte Ressourcen, komplex, riskant und abteilungsübergreifend – das ist ein Projekt. Die Geschäftsführung stimmt zu und setzt Sie als Projektleitung ein.',
        },
        {
          text: 'Den Launch komplett an die Kreativagentur auslagern.',
          wirkung: { wochen: 0, kosten: 6000, qualitaet: -10 }, bewertung: 'mittel',
          rueckmeldung: 'Die Agentur kann Kommunikation liefern, aber nicht Rezeptur, Produktion und Listung verantworten. Die Steuerung bleibt beim Unternehmen – und kostet extra.',
        },
      ],
    },
    {
      id: 'm1-e2',
      zeitpunkt: 'Februar 2027',
      titel: 'Der Launch soll früher kommen',
      situation:
        'Die Geschäftsführung hat erfahren, dass ein Wettbewerber im Sommer ein ähnliches Getränk bringen könnte. Sie möchte den Launch von **01.09.** auf **01.07.** vorziehen – bei gleichem Budget und gleichem Umfang.',
      optionen: [
        {
          text: 'Zusagen – das Team wird es schon schaffen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -20 }, bewertung: 'schlecht',
          rueckmeldung: 'Das widerspricht dem magischen Dreieck: Weniger Zeit bei gleichem Budget und Umfang geht zulasten der Qualität. Schließlich bleibt es zwar beim 01.09., aber das Team hat unter Druck schlampig gearbeitet.',
        },
        {
          text: 'Den Zielkonflikt offenlegen: 01.07. geht nur mit Mehrkosten (Agentur-Überstunden) oder weniger Umfang (kein Event). Die Geschäftsführung entscheidet.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Genau so: Sie zeigen die Folgen für Zeit, Kosten und Umfang. Die Geschäftsführung wägt ab und bleibt beim 01.09. – mit dem vollen Umfang.',
        },
        {
          text: 'Das Launch-Event streichen, um den 01.07. zu halten.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'mittel',
          rueckmeldung: 'Fachlich ein möglicher Hebel – aber nicht Ihre Entscheidung. Ziele und Umfang legt der Auftraggeber fest. Die Geschäftsführung ist verärgert und bleibt beim 01.09.; das Event wird nur noch halbherzig geplant.',
        },
      ],
    },
    {
      id: 'm1-e3',
      zeitpunkt: 'Februar 2027',
      titel: 'Der Auftraggeber hat keine Zeit',
      situation: 'Der Geschäftsführer sagt: „Ich vertraue Ihnen. Machen Sie einfach – ich brauche bis zum Launch keine Berichte.“',
      optionen: [
        {
          text: 'Dankbar annehmen – so kann das Team ungestört arbeiten.',
          wirkung: { wochen: 1, kosten: 0, qualitaet: -5 }, bewertung: 'schlecht',
          rueckmeldung: 'Fehlende Rückendeckung der Führung ist ein typischer Misserfolgsfaktor. Bei der ersten Ressourcenfrage zwischen Abteilungen fehlt jemand, der entscheidet.',
        },
        {
          text: 'Um einen festen Platz im Lenkungsausschuss bitten: monatlich eine Stunde, mit Entscheidungen zu Meilensteinen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Ein engagierter Auftraggeber ist ein zentraler Erfolgsfaktor. Mit einer Stunde im Monat bleibt der Aufwand klein, und Entscheidungen fallen rechtzeitig.',
        },
        {
          text: 'Die Marketingleitung als Ersatz-Auftraggeberin bestimmen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Besser als niemand, aber die Marketingleitung kann Vertrieb und Produktion nichts vorgeben. Bei Konflikten fehlt die Rückendeckung von oben.',
        },
      ],
    },
  ],
  test: () => auswahl(uebungen, 15),
};
