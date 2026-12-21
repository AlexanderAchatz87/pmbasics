import type { Aufgabe, Modul } from '../types';
import { auswahl } from '../lib/zufall';

// Modul 4 – Projektführung (Folien 40–45)

const uebungen: Aufgabe[] = [
  // --- Führen ohne Weisungsbefugnis ---
  {
    id: 'm4-weisung', typ: 'mc',
    frage: 'Worin liegt eine Kernherausforderung der Projektführung?',
    optionen: [
      'Projektleitende führen häufig ohne disziplinarische Macht über das Team.',
      'Projektleitende dürfen keine Entscheidungen treffen.',
      'Projektteams brauchen keine Führung.',
      'Projektleitende sind immer die Vorgesetzten aller Teammitglieder.',
    ],
    loesung: 0,
  },
  {
    id: 'm4-wirkung', typ: 'mehrfach',
    frage: 'Wodurch entsteht Wirkung, wenn Projektleitende keine Weisungsbefugnis haben? (Mehrere Antworten richtig)',
    optionen: ['Fachkompetenz', 'Vertrauen', 'Kommunikation', 'Überzeugungskraft', 'Androhung von Abmahnungen', 'Kürzung des Gehalts'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'm4-aufgaben', typ: 'mehrfach',
    frage: 'Was sind zentrale Aufgaben der Projektführung? (Mehrere Antworten richtig)',
    optionen: ['Ziele klären', 'Rollen definieren', 'Motivation sichern', 'Konflikte lösen', 'Arbeitsverträge schreiben', 'Alle Arbeitspakete selbst erledigen'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'm4-situativ', typ: 'mc',
    frage: 'Was bestimmt nach dem situativen Führungsansatz den passenden Führungsstil?',
    optionen: ['Reife und Motivation der Teammitglieder', 'Die Größe des Budgets', 'Das Alter der Projektleitung', 'Die Zahl der Meilensteine'],
    loesung: 0,
  },
  {
    id: 'm4-icb-people', typ: 'mc',
    frage: 'Welchem ICB4-Kompetenzbereich ist die Projektführung zugeordnet?',
    optionen: ['People', 'Practice', 'Perspective', 'Process'],
    loesung: 0,
    erklaerung: 'People umfasst persönliche und soziale Kompetenzen: Selbstreflexion, Führung, Teamarbeit, Verhandlung.',
  },

  // --- Tuckman ---
  {
    id: 'm4-tuckman-reihe', typ: 'reihenfolge',
    frage: 'Bringen Sie die Phasen der Teamentwicklung nach Tuckman in die richtige Reihenfolge.',
    elemente: ['Forming', 'Storming', 'Norming', 'Performing', 'Adjourning'],
  },
  {
    id: 'm4-tuckman-merkmal', typ: 'zuordnen',
    frage: 'Ordnen Sie den Phasen ihr typisches Merkmal zu.',
    paare: [
      ['Forming', 'Orientierung, Höflichkeit, Unsicherheit'],
      ['Storming', 'Konflikte, Machtkämpfe, Widerstand'],
      ['Norming', 'Regeln, Zusammenhalt, Vertrauen'],
      ['Performing', 'Hohe Leistung, Selbststeuerung'],
      ['Adjourning', 'Abschluss, Übergabe, Abschied'],
    ],
  },
  {
    id: 'm4-tuckman-aufgabe', typ: 'zuordnen',
    frage: 'Was ist in welcher Phase die Aufgabe der Projektleitung?',
    paare: [
      ['Forming', 'Ziele und Rollen klären'],
      ['Storming', 'Konflikte offen ansprechen'],
      ['Norming', 'Spielregeln festigen'],
      ['Performing', 'Freiraum geben, Ziele sichern'],
      ['Adjourning', 'Würdigen, Lernen sichern'],
    ],
  },
  {
    id: 'm4-tuckman-fall1', typ: 'mc',
    frage: 'Im Kick-off von PEAK 0,0 sind alle sehr höflich, fragen viel nach und warten ab. In welcher Phase ist das Team?',
    optionen: ['Forming', 'Storming', 'Norming', 'Performing'],
    loesung: 0, fest: true,
  },
  {
    id: 'm4-tuckman-fall2', typ: 'mc',
    frage: 'Drei Wochen später streiten Marketing und Vertrieb offen darüber, wessen Arbeitspakete Vorrang haben. In welcher Phase ist das Team?',
    optionen: ['Forming', 'Storming', 'Norming', 'Performing'],
    loesung: 1, fest: true,
  },
  {
    id: 'm4-tuckman-fall3', typ: 'mc',
    frage: 'Das Team hat sich auf feste Jour-fixe-Regeln geeinigt, man vertraut einander. In welcher Phase ist das Team?',
    optionen: ['Forming', 'Storming', 'Norming', 'Performing'],
    loesung: 2, fest: true,
  },
  {
    id: 'm4-tuckman-fall4', typ: 'mc',
    frage: 'Das Team organisiert sich selbst, löst Probleme eigenständig und liefert zuverlässig. In welcher Phase ist das Team?',
    optionen: ['Forming', 'Storming', 'Norming', 'Performing'],
    loesung: 3, fest: true,
  },
  {
    id: 'm4-tuckman-leistung', typ: 'mc',
    frage: 'Was zeigt das Modell von Tuckman für die Projektleitung?',
    optionen: [
      'Leistung entsteht nicht von Anfang an – Teams durchlaufen typische Phasen.',
      'Konflikte im Team sind immer ein Zeichen für schlechte Führung.',
      'Ein Team erreicht sofort volle Leistung, wenn die Ziele klar sind.',
      'Die Phasen lassen sich durch gute Planung überspringen.',
    ],
    loesung: 0,
  },

  // --- Führungsstile ---
  {
    id: 'm4-stile-reife', typ: 'zuordnen',
    frage: 'Welcher Führungsstil passt zu welchem Reifegrad?',
    paare: [
      ['Anweisen', 'Niedrige Kompetenz, hohe Motivation'],
      ['Überzeugen', 'Geringe bis mäßige Kompetenz, sinkende Motivation'],
      ['Beteiligen', 'Hohe Kompetenz, schwankende Motivation'],
      ['Delegieren', 'Hohe Kompetenz und Motivation'],
    ],
  },
  {
    id: 'm4-stile-verhalten', typ: 'zuordnen',
    frage: 'Wie führt die Projektleitung beim jeweiligen Stil?',
    paare: [
      ['Anweisen', 'Klare Vorgaben, enge Kontrolle'],
      ['Überzeugen', 'Erklären, Rückfragen zulassen'],
      ['Beteiligen', 'Gemeinsam entscheiden, unterstützen'],
      ['Delegieren', 'Verantwortung übertragen'],
    ],
  },
  {
    id: 'm4-stil-fall1', typ: 'mc',
    frage: 'Eine neue Trainee im Marketing ist hoch motiviert, hat aber noch nie eine Social-Media-Kampagne betreut. Welcher Stil passt?',
    optionen: ['Anweisen', 'Überzeugen', 'Beteiligen', 'Delegieren'],
    loesung: 0, fest: true,
  },
  {
    id: 'm4-stil-fall2', typ: 'mc',
    frage: 'Die erfahrene Einkaufsleiterin hat schon viele Lieferantenverhandlungen geführt und ist voll engagiert. Welcher Stil passt?',
    optionen: ['Anweisen', 'Überzeugen', 'Beteiligen', 'Delegieren'],
    loesung: 3, fest: true,
  },
  {
    id: 'm4-stil-fall3', typ: 'mc',
    frage: 'Der Produktionsleiter kennt sich bestens aus, ist aber vom Projekt genervt, weil es zusätzliche Arbeit bringt. Welcher Stil passt?',
    optionen: ['Anweisen', 'Überzeugen', 'Beteiligen', 'Delegieren'],
    loesung: 2, fest: true,
  },
  {
    id: 'm4-stil-fall4', typ: 'mc',
    frage: 'Ein Vertriebsmitarbeiter hat erste Erfahrungen mit Handelsgesprächen, ist nach einer Absage aber verunsichert. Welcher Stil passt?',
    optionen: ['Anweisen', 'Überzeugen', 'Beteiligen', 'Delegieren'],
    loesung: 1, fest: true,
  },

  // --- Konflikte ---
  {
    id: 'm4-konfliktfelder', typ: 'mehrfach',
    frage: 'Welche sind typische Konfliktfelder im Projekt? (Mehrere Antworten richtig)',
    optionen: ['Ziele und Prioritäten', 'Ressourcen', 'Termine und Aufwand', 'Rollen und Zuständigkeiten', 'Persönliche Differenzen', 'Die Farbe des Firmenlogos im Briefkopf'],
    loesungen: [0, 1, 2, 3, 4],
  },
  {
    id: 'm4-konfliktfeld-fall', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Welches Konfliktfeld liegt vor?',
    paare: [
      ['Marketing will das Budget für Social Media, Vertrieb für Verkaufsdisplays.', 'Ziele und Prioritäten'],
      ['Die Vertriebsmitarbeiterin arbeitet gleichzeitig in zwei Projekten.', 'Ressourcen'],
      ['Niemand fühlt sich für die Pressemappe zuständig.', 'Rollen und Zuständigkeiten'],
      ['Die Agentur hält den Zeitplan für zu knapp.', 'Termine und Aufwand'],
    ],
  },
  {
    id: 'm4-strategien', typ: 'zuordnen',
    frage: 'Ordnen Sie die Konfliktlösungsstrategien zu.',
    paare: [
      ['Vermeiden', 'Konflikt vertagen'],
      ['Nachgeben', 'Beziehung wahren'],
      ['Durchsetzen', 'bei Dringlichkeit'],
      ['Kompromiss', 'Teil-Zugeständnisse'],
      ['Zusammenarbeiten', 'beste Lösung gemeinsam'],
    ],
  },
  {
    id: 'm4-strategie-fall1', typ: 'mc',
    frage: 'Marketing und Vertrieb erarbeiten in einem Workshop eine Lösung, mit der beide Ziele erreicht werden. Welche Strategie ist das?',
    optionen: ['Zusammenarbeiten', 'Kompromiss', 'Nachgeben', 'Vermeiden'],
    loesung: 0, fest: true,
  },
  {
    id: 'm4-strategie-fall2', typ: 'mc',
    frage: 'Beide Seiten bekommen jeweils die Hälfte des umstrittenen Budgets. Welche Strategie ist das?',
    optionen: ['Zusammenarbeiten', 'Kompromiss', 'Nachgeben', 'Durchsetzen'],
    loesung: 1, fest: true,
  },
  {
    id: 'm4-strategie-fall3', typ: 'mc',
    frage: 'Eine Woche vor dem Druck entscheidet die Projektleitung allein über das Etikett, weil sonst der Termin platzt. Welche Strategie ist das?',
    optionen: ['Vermeiden', 'Nachgeben', 'Durchsetzen', 'Kompromiss'],
    loesung: 2, fest: true,
  },
  {
    id: 'm4-eskalation', typ: 'reihenfolge',
    frage: 'Bringen Sie den Eskalationsweg in die richtige Reihenfolge.',
    elemente: ['Im Team klären', 'Projektleitung', 'Lenkungsausschuss'],
  },

  // --- Zugänge ---
  {
    id: 'm4-zugaenge', typ: 'kategorien',
    frage: 'Klassisch, agil oder hybrid? Ordnen Sie die Merkmale zu.',
    kategorien: ['Klassisch', 'Agil', 'Hybrid'],
    elemente: [
      ['Phasen und Meilensteine', 0], ['Detailplanung im Voraus', 0], ['Änderungen über Change-Prozess', 0],
      ['Kurze Zyklen (Sprints)', 1], ['Planung in Etappen', 1], ['Laufende Anpassung', 1],
      ['Klassischer Rahmen (Budget, Termin), agile Umsetzung im Team', 2], ['Erfordert klare Schnittstellen', 2],
    ],
  },
  {
    id: 'm4-zugang-passt', typ: 'zuordnen',
    frage: 'Wann passt welcher Zugang?',
    paare: [
      ['Klassisch', 'bei stabilen Anforderungen'],
      ['Agil', 'bei hoher Unsicherheit'],
      ['Hybrid', 'häufig in der Praxis, braucht klare Schnittstellen'],
    ],
  },
  {
    id: 'm4-methodenwahl', typ: 'mc',
    frage: 'Wie bezeichnet die Vorlesung die Wahl zwischen klassischem, agilem und hybridem Vorgehen?',
    optionen: ['Als Managemententscheidung', 'Als reine Geschmacksfrage des Teams', 'Als Vorgabe der ISO 9001', 'Als Aufgabe der Kreativagentur'],
    loesung: 0,
  },
];

export const modul04: Modul = {
  nummer: 4,
  titel: 'Projektführung',
  kurz: 'Führung',
  lernergebnis: 'wesentliche Merkmale der Projektführung beschreiben',
  fall: {
    titel: 'Führen ohne Chefsessel',
    text:
      'Der Plan für **PEAK 0,0** steht. Jetzt muss das Team ihn umsetzen: Marketing, Vertrieb, Produktion, Einkauf und die Agentur. ' +
      'Das Problem: **Keine dieser Personen berichtet disziplinarisch an Sie.** Alle haben eigene Vorgesetzte und ein volles Tagesgeschäft.\n\n' +
      'Nach dem Kick-off ist die Stimmung gut. Drei Wochen später kracht es zum ersten Mal zwischen Marketing und Vertrieb.',
    auftrag:
      '– Führen ohne Weisungsbefugnis: Wie gewinnen Sie Einfluss?\n– Teamentwicklung: In welcher Phase steckt das Team?\n– Führungsstile: Wen führen Sie wie?\n– Konflikte: Welche Strategie passt?\n– Zugänge: klassisch, agil oder hybrid?',
  },
  abschnitte: [
    {
      titel: 'Führen ohne Weisungsbefugnis',
      text:
        '– Projektleitende führen häufig **ohne disziplinarische Macht** über das Team.\n' +
        '– Wirkung entsteht durch **Fachkompetenz, Vertrauen, Kommunikation und Überzeugungskraft**.\n' +
        '– Führung ist **situativ**: Reife und Motivation der Teammitglieder bestimmen den passenden Stil.\n' +
        '– Zentrale Aufgaben: Ziele klären, Rollen definieren, Motivation sichern, Konflikte lösen.\n' +
        '– ICB4-Kompetenzbereich **People**: Selbstreflexion, Führung, Teamarbeit, Verhandlung.',
      fall: 'Bei PEAK 0,0 bleiben alle Kernteammitglieder in ihren Abteilungen (Matrix-Projektorganisation). Ihre Führung wirkt über Überzeugung, nicht über Anweisung.',
      folien: '41',
    },
    {
      titel: 'Teamentwicklung nach Tuckman',
      text: 'Teams durchlaufen typische Phasen – Leistung entsteht nicht von Anfang an. In Orange steht jeweils die Aufgabe der Projektleitung.',
      grafik: 'tuckman',
      merke: 'Konflikte in der Storming-Phase sind normal. Entscheidend ist, sie offen anzusprechen – dann kann das Team in Norming und Performing kommen.',
      folien: '42',
    },
    {
      titel: 'Situativ führen: vier Führungsstile',
      text: 'Der Stil richtet sich nach **Kompetenz und Motivation** der Person – nicht nach der Vorliebe der Projektleitung. In Orange: so führt die Projektleitung.',
      grafik: 'fuehrungsstile',
      merke: 'Dieselbe Person kann je nach Aufgabe einen anderen Stil brauchen: Wer in einem Gebiet erfahren ist, kann in einem neuen Gebiet wieder Anleitung brauchen.',
      folien: '43',
    },
    {
      titel: 'Konflikte im Projekt erkennen und lösen',
      text:
        '**Typische Konfliktfelder:**\n– Ziele und Prioritäten (Marketing gegen Vertrieb)\n– Ressourcen (Mitarbeitende in mehreren Projekten)\n– Termine und Aufwand\n– Rollen und Zuständigkeiten\n– Persönliche Differenzen',
      tabelle: {
        titel: 'Lösungsstrategien',
        kopf: ['Strategie', 'Kennzeichen'],
        zeilen: [
          ['Vermeiden', 'Konflikt vertagen'],
          ['Nachgeben', 'Beziehung wahren'],
          ['Durchsetzen', 'bei Dringlichkeit'],
          ['Kompromiss', 'Teil-Zugeständnisse'],
          ['Zusammenarbeiten', 'beste Lösung gemeinsam'],
        ],
      },
      folien: '44',
    },
    {
      titel: 'Der Eskalationsweg',
      text: 'Konflikte werden auf der niedrigsten möglichen Ebene gelöst. Erst wenn das nicht gelingt, geht es eine Stufe höher.',
      grafik: 'eskalation',
      merke: 'Erst im Team klären, dann Projektleitung, zuletzt Lenkungsausschuss.',
      folien: '44',
    },
    {
      titel: 'Zugänge zur Projektdurchführung',
      text: 'Die Methodenwahl ist eine **Managemententscheidung**. Vertieft wird sie in Modul 7.',
      grafik: 'zugaenge',
      folien: '45',
    },
  ],
  begriffe: [
    { id: 'weisung', begriff: 'Führen ohne Weisungsbefugnis', erklaerung: 'Projektleitende haben oft keine disziplinarische Macht. Wirkung entsteht durch Fachkompetenz, Vertrauen, Kommunikation und Überzeugungskraft.' },
    { id: 'situativ', begriff: 'Situative Führung', erklaerung: 'Der Führungsstil richtet sich nach Kompetenz und Motivation (Reifegrad) der Teammitglieder.' },
    { id: 'tuckman', begriff: 'Teamentwicklung nach Tuckman', erklaerung: 'Fünf Phasen: Forming, Storming, Norming, Performing, Adjourning.' },
    { id: 'forming', begriff: 'Forming', erklaerung: 'Orientierung, Höflichkeit, Unsicherheit. Aufgabe: Ziele und Rollen klären.' },
    { id: 'storming', begriff: 'Storming', erklaerung: 'Konflikte, Machtkämpfe, Widerstand. Aufgabe: Konflikte offen ansprechen.' },
    { id: 'norming', begriff: 'Norming', erklaerung: 'Regeln, Zusammenhalt, Vertrauen. Aufgabe: Spielregeln festigen.' },
    { id: 'performing', begriff: 'Performing', erklaerung: 'Hohe Leistung, Selbststeuerung. Aufgabe: Freiraum geben, Ziele sichern.' },
    { id: 'adjourning', begriff: 'Adjourning', erklaerung: 'Abschluss, Übergabe, Abschied. Aufgabe: würdigen, Lernen sichern.' },
    { id: 'anweisen', begriff: 'Anweisen', erklaerung: 'Bei niedriger Kompetenz und hoher Motivation: klare Vorgaben, enge Kontrolle.' },
    { id: 'ueberzeugen', begriff: 'Überzeugen', erklaerung: 'Bei geringer bis mäßiger Kompetenz und sinkender Motivation: erklären, Rückfragen zulassen.' },
    { id: 'beteiligen', begriff: 'Beteiligen', erklaerung: 'Bei hoher Kompetenz und schwankender Motivation: gemeinsam entscheiden, unterstützen.' },
    { id: 'delegieren', begriff: 'Delegieren', erklaerung: 'Bei hoher Kompetenz und Motivation: Verantwortung übertragen.' },
    { id: 'konfliktfelder', begriff: 'Konfliktfelder', erklaerung: 'Ziele und Prioritäten, Ressourcen, Termine und Aufwand, Rollen und Zuständigkeiten, persönliche Differenzen.' },
    { id: 'vermeiden', begriff: 'Vermeiden (Konflikt)', erklaerung: 'Der Konflikt wird vertagt.' },
    { id: 'nachgeben', begriff: 'Nachgeben', erklaerung: 'Eine Seite gibt nach, um die Beziehung zu wahren.' },
    { id: 'durchsetzen', begriff: 'Durchsetzen', erklaerung: 'Eine Seite setzt sich durch – angebracht bei Dringlichkeit.' },
    { id: 'kompromiss', begriff: 'Kompromiss', erklaerung: 'Beide Seiten machen Teil-Zugeständnisse.' },
    { id: 'zusammenarbeiten', begriff: 'Zusammenarbeiten', erklaerung: 'Die Beteiligten suchen gemeinsam die beste Lösung.' },
    { id: 'eskalation', begriff: 'Eskalationsweg', erklaerung: 'Erst im Team klären, dann Projektleitung, zuletzt Lenkungsausschuss.' },
    { id: 'klassisch', begriff: 'Klassisches Vorgehen', erklaerung: 'Plangetrieben: Phasen, Meilensteine, Detailplanung im Voraus, Änderungen über Change-Prozess. Passt bei stabilen Anforderungen.' },
    { id: 'agil', begriff: 'Agiles Vorgehen', erklaerung: 'Iterativ: kurze Zyklen (Sprints), Planung in Etappen, laufende Anpassung. Passt bei hoher Unsicherheit.' },
    { id: 'hybrid', begriff: 'Hybrides Vorgehen', erklaerung: 'Klassischer Rahmen (Budget, Termin) mit agiler Umsetzung im Team. Häufig in der Praxis, erfordert klare Schnittstellen.' },
  ],
  uebungen,
  werkzeuge: [],
  entscheidungen: [
    {
      id: 'm4-e1',
      zeitpunkt: 'Woche 3',
      titel: 'Marketing gegen Vertrieb',
      situation:
        'Im Jour fixe eskaliert ein Streit: Die Marketingleitung will die Agenturstunden für Social Media, der Vertrieb braucht sie dringend für die Verkaufsdisplays für die Handelsgespräche. Beide erwarten, dass Sie „ein Machtwort sprechen“.',
      optionen: [
        {
          text: 'Den Konflikt vertagen – das regelt sich bis zum nächsten Jour fixe von selbst.',
          wirkung: { wochen: 1, kosten: 0, qualitaet: -5 }, bewertung: 'schlecht',
          rueckmeldung: 'Vermeiden löst nichts: Die Agentur bekommt widersprüchliche Aufträge, Arbeit bleibt liegen. In der Storming-Phase müssen Konflikte offen angesprochen werden.',
        },
        {
          text: 'Beide an einen Tisch holen und gemeinsam klären, was zuerst gebraucht wird: Displays vor den Handelsgesprächen, Social Media danach.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Zusammenarbeiten: Mit Blick auf die Termine finden beide eine Reihenfolge, die ihre Ziele erfüllt. Weil die Lösung gemeinsam erarbeitet ist, tragen sie beide mit.',
        },
        {
          text: 'Sofort den Lenkungsausschuss entscheiden lassen.',
          wirkung: { wochen: 0, kosten: 1000, qualitaet: 0 }, bewertung: 'mittel',
          rueckmeldung: 'Zu früh: Der Eskalationsweg geht erst über das Team und die Projektleitung. Die Geschäftsführung fragt, warum das Team so eine Frage nicht selbst lösen kann.',
        },
      ],
    },
    {
      id: 'm4-e2',
      zeitpunkt: 'Woche 8',
      titel: 'Die neue Trainee',
      situation:
        'Für den Social-Media-Start bekommt das Team Verstärkung: eine Trainee im Marketing. Sie ist begeistert und will sofort loslegen, hat aber noch nie eine Kampagne betreut. Wie führen Sie sie?',
      optionen: [
        {
          text: 'Delegieren: Sie bekommt den Kanal und volle Verantwortung – Vertrauen motiviert.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Delegieren passt nur bei hoher Kompetenz. Ohne Anleitung gehen die ersten Posts ohne rechtliche Prüfung online und müssen wieder gelöscht werden.',
        },
        {
          text: 'Anweisen: klare Vorgaben mit Redaktionsplan, Freigabe jedes Posts und kurze tägliche Abstimmung.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Richtig: niedrige Kompetenz, hohe Motivation → Anweisen. Mit wachsender Erfahrung lockern Sie die Kontrolle schrittweise.',
        },
        {
          text: 'Beteiligen: Sie entscheiden alles gemeinsam mit ihr.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Gut gemeint, aber Beteiligen passt bei hoher Kompetenz und schwankender Motivation. Der Trainee fehlt noch das Wissen, um mitzuentscheiden.',
        },
      ],
    },
    {
      id: 'm4-e3',
      zeitpunkt: 'Woche 12',
      titel: 'Die Vertriebsmitarbeiterin ist überlastet',
      situation:
        'Die Vertriebsmitarbeiterin im Kernteam arbeitet parallel an einem zweiten Projekt. Ihre Arbeitspakete für die Listung (kritisch für den Launch!) bleiben liegen. Ihr Vorgesetzter in der Linie will sie im anderen Projekt halten.',
      optionen: [
        {
          text: 'Ihr direkt Anweisungen geben, dass PEAK 0,0 Vorrang hat.',
          wirkung: { wochen: 1, kosten: 0, qualitaet: -5 }, bewertung: 'schlecht',
          rueckmeldung: 'Sie haben keine Weisungsbefugnis. Die Mitarbeiterin gerät zwischen die Fronten, und ihr Vorgesetzter fühlt sich übergangen.',
        },
        {
          text: 'Mit ihr und ihrem Vorgesetzten die Prioritäten klären; gelingt das nicht, den Ressourcenkonflikt in den Lenkungsausschuss bringen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Ressourcenkonflikte sind typisch für die Matrix. Der Eskalationsweg ist richtig: erst klären, dann Lenkungsausschuss. Dort wird PEAK 0,0 Vorrang eingeräumt.',
        },
        {
          text: 'Die Arbeitspakete selbst übernehmen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -10 }, bewertung: 'mittel',
          rueckmeldung: 'Kurzfristig hilft das, aber Ihnen fehlen Kontakte und Erfahrung im Handel – und Ihre eigentliche Aufgabe, das Projekt zu steuern, bleibt liegen.',
        },
      ],
    },
  ],
  test: () => auswahl(uebungen, 15),
};
