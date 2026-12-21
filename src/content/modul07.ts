import type { Aufgabe, Modul } from '../types';
import { auswahl, mischen } from '../lib/zufall';
import { velocityAufgabe } from '../lib/generatoren';

// Modul 7 – Agiles Projektmanagement und Scrum, Herausforderungen (Folien 59–76)

const uebungen: Aufgabe[] = [
  // --- Agiles Manifest, klassisch vs. agil ---
  {
    id: 'm7-manifest', typ: 'zuordnen',
    frage: 'Agiles Manifest: Was wird jeweils höher bewertet als …?',
    paare: [
      ['Menschen und Zusammenarbeit', 'vor Prozessen und Werkzeugen'],
      ['Lauffähige Ergebnisse', 'vor umfangreicher Dokumentation'],
      ['Zusammenarbeit mit dem Kunden', 'vor Vertragsverhandlung'],
      ['Auf Veränderung reagieren', 'vor dem Befolgen eines Plans'],
    ],
  },
  {
    id: 'm7-manifest-rechts', typ: 'mc',
    frage: 'Wie sind die Werte auf der rechten Seite des Agilen Manifests (z. B. „Befolgen eines Plans“) zu verstehen?',
    optionen: [
      'Sie haben ebenfalls Wert – das Linke wird nur höher bewertet.',
      'Sie sind in agilen Projekten verboten.',
      'Sie gelten nur für klassische Projekte im Bauwesen.',
      'Sie sind gleich wichtig wie die linke Seite.',
    ],
    loesung: 0,
  },
  {
    id: 'm7-klassisch-agil', typ: 'kategorien',
    frage: 'Klassisch oder agil (Scrum)? Ordnen Sie die Merkmale zu.',
    kategorien: ['Klassisch', 'Agil (Scrum)'],
    elemente: [
      ['Planung detailliert im Voraus', 0], ['Anforderungen früh festgelegt', 0], ['Lieferung am Ende (Gesamtergebnis)', 0],
      ['Änderungen über aufwendigen Change-Prozess', 0], ['Kunde bei Start und Abnahme', 0],
      ['Planung schrittweise, Sprint für Sprint', 1], ['Anforderungen wachsen im Projektverlauf', 1], ['Regelmäßige Lieferung (Inkrement)', 1],
      ['Änderungen willkommen, über Product Backlog', 1], ['Kunde laufend eingebunden', 1],
    ],
  },
  {
    id: 'm7-rolle-pl', typ: 'mc',
    frage: 'Wie unterscheidet sich die Rolle der Leitung im agilen Vorgehen?',
    optionen: [
      'Sie dient dem Team (Scrum Master), statt zu planen, zu steuern und zu kontrollieren.',
      'Sie gibt jedem Teammitglied täglich die Aufgaben vor.',
      'Sie entfällt ersatzlos.',
      'Sie wird vom Kunden übernommen.',
    ],
    loesung: 0,
  },

  // --- Scrum ---
  {
    id: 'm7-scrum-reihe', typ: 'reihenfolge',
    frage: 'Bringen Sie den Scrum-Ablauf in die richtige Reihenfolge.',
    elemente: ['Product Backlog', 'Sprint Planning', 'Sprint mit Daily Scrum', 'Inkrement', 'Sprint Review', 'Sprint Retrospektive'],
  },
  {
    id: 'm7-empirie', typ: 'zuordnen',
    frage: 'Ordnen Sie die drei Säulen des Empirismus zu.',
    paare: [
      ['Transparenz', 'Alle sehen den wahren Stand'],
      ['Überprüfung', 'Regelmäßig prüfen, ob das Ziel erreicht wird'],
      ['Anpassung', 'Bei Abweichung zeitnah korrigieren'],
    ],
  },
  {
    id: 'm7-werte', typ: 'mehrfach',
    frage: 'Welche sind die fünf Scrum-Werte? (Mehrere Antworten richtig)',
    optionen: ['Commitment', 'Fokus', 'Offenheit', 'Respekt', 'Mut', 'Kontrolle', 'Hierarchie'],
    loesungen: [0, 1, 2, 3, 4],
  },
  {
    id: 'm7-empirismus-def', typ: 'mc',
    frage: 'Was bedeutet Empirismus in Scrum?',
    optionen: [
      'Wissen entsteht aus Erfahrung und wird zur Entscheidung genutzt.',
      'Alle Entscheidungen werden vorab im Plan festgelegt.',
      'Das Team folgt streng den Vorgaben des Product Owners.',
      'Schätzungen beruhen ausschließlich auf Expertenmeinungen.',
    ],
    loesung: 0,
  },
  {
    id: 'm7-rollen', typ: 'zuordnen',
    frage: 'Ordnen Sie die Verantwortlichkeiten im Scrum Team zu.',
    paare: [
      ['Product Owner', 'Verantwortet den Wert des Produkts, pflegt und priorisiert das Product Backlog'],
      ['Scrum Master', 'Sorgt für Scrum-Verständnis, räumt Hindernisse aus dem Weg, coacht'],
      ['Developers', 'Setzen das Inkrement um und organisieren sich selbst'],
    ],
  },
  {
    id: 'm7-rollen-fall', typ: 'zuordnen',
    frage: 'Fall PEAK 0,0: Wer übernimmt welche Verantwortlichkeit?',
    paare: [
      ['Product Owner', 'Brand Manager'],
      ['Scrum Master', 'Projektleitung als Coach'],
      ['Developers', 'Marketing, Vertrieb, Agentur'],
    ],
  },
  {
    id: 'm7-rolle-hindernis', typ: 'mc',
    frage: 'Die Agentur wartet seit Tagen auf eine Freigabe aus der Rechtsabteilung. Wer kümmert sich darum, das Hindernis aus dem Weg zu räumen?',
    optionen: ['Scrum Master', 'Product Owner', 'Developers', 'Lenkungsausschuss'],
    loesung: 0, fest: true,
  },
  {
    id: 'm7-rolle-prio', typ: 'mc',
    frage: 'Wer entscheidet über die Reihenfolge der Einträge im Product Backlog?',
    optionen: ['Scrum Master', 'Product Owner', 'Developers', 'Die Agentur'],
    loesung: 1, fest: true,
  },
  {
    id: 'm7-events-timebox', typ: 'zuordnen',
    frage: 'Welche Timebox gilt bei einem einmonatigen Sprint?',
    paare: [
      ['Sprint', 'max. 1 Monat'],
      ['Sprint Planning', 'max. 8 Stunden'],
      ['Daily Scrum', '15 Minuten'],
      ['Sprint Review', 'max. 4 Stunden'],
      ['Sprint Retrospektive', 'max. 3 Stunden'],
    ],
  },
  {
    id: 'm7-events-zweck', typ: 'zuordnen',
    frage: 'Welcher Zweck gehört zu welchem Scrum Event?',
    paare: [
      ['Sprint Planning', 'Sprint Goal und Auswahl der Arbeit festlegen'],
      ['Daily Scrum', 'Fortschritt zum Sprint Goal prüfen, Plan anpassen'],
      ['Sprint Review', 'Ergebnis mit Stakeholdern inspizieren, Feedback'],
      ['Sprint Retrospektive', 'Zusammenarbeit und Prozess verbessern'],
    ],
  },
  {
    id: 'm7-daily', typ: 'zahl',
    frage: 'Wie viele Minuten dauert das Daily Scrum höchstens?',
    loesung: 15, einheit: 'Minuten',
  },
  {
    id: 'm7-review-retro', typ: 'mc',
    frage: 'Worin unterscheiden sich Sprint Review und Sprint Retrospektive?',
    optionen: [
      'Im Review geht es um das Ergebnis (mit Stakeholdern), in der Retrospektive um die Zusammenarbeit im Team.',
      'Das Review findet am Anfang, die Retrospektive am Ende des Sprints statt.',
      'Beide sind dasselbe Event mit zwei Namen.',
      'Im Review wird das Budget geprüft, in der Retrospektive der Terminplan.',
    ],
    loesung: 0,
  },
  {
    id: 'm7-artefakte', typ: 'zuordnen',
    frage: 'Welche Verpflichtung (Commitment) gehört zu welchem Artefakt?',
    paare: [
      ['Product Backlog', 'Product Goal'],
      ['Sprint Backlog', 'Sprint Goal'],
      ['Inkrement', 'Definition of Done'],
    ],
  },
  {
    id: 'm7-inkrement', typ: 'mc',
    frage: 'Was ist ein Inkrement?',
    optionen: [
      'Ein nutzbarer Zwischenstand, der die Definition of Done erfüllt',
      'Die Liste aller offenen Anforderungen',
      'Das Protokoll des Daily Scrum',
      'Die Erhöhung des Budgets nach einem Sprint',
    ],
    loesung: 0,
  },

  // --- User Stories, DoD, Schätzung ---
  {
    id: 'm7-story-schema', typ: 'reihenfolge',
    frage: 'Bringen Sie die Teile einer User Story in die richtige Reihenfolge.',
    elemente: ['Als <Rolle>', 'möchte ich <Funktion>,', 'damit <Nutzen>.'],
  },
  {
    id: 'm7-story-wahl', typ: 'mc',
    frage: 'Welche Formulierung ist eine korrekte User Story?',
    optionen: [
      'Als Händler möchte ich ein Verkaufsdisplay, damit ich das Produkt gut platzieren kann.',
      'Verkaufsdisplay für Händler bauen.',
      'Das Display muss bis Juni fertig sein.',
      'Die Agentur entwirft ein Display mit drei Fächern.',
    ],
    loesung: 0,
  },
  {
    id: 'm7-invest', typ: 'zuordnen',
    frage: 'INVEST-Kriterien: Was bedeuten die Buchstaben?',
    paare: [
      ['I', 'unabhängig (independent)'],
      ['N', 'verhandelbar (negotiable)'],
      ['V', 'wertvoll (valuable)'],
      ['E', 'schätzbar (estimable)'],
      ['S', 'klein (small)'],
      ['T', 'testbar (testable)'],
    ],
  },
  {
    id: 'm7-akzeptanz', typ: 'reihenfolge',
    frage: 'Akzeptanzkriterien zu Story 1 (Gratis-Proben): Bringen Sie sie in die richtige Form.',
    elemente: ['Gegeben: Ich bin Mitglied im Studio', 'Wenn: Ich scanne den QR-Code am Probenständer', 'Dann: Ich erhalte eine Probe und einen Gutschein'],
  },
  {
    id: 'm7-dod', typ: 'kategorien',
    frage: 'Akzeptanzkriterium einer Story oder Teil der Definition of Done des Teams?',
    kategorien: ['Akzeptanzkriterium (Story 1)', 'Definition of Done (Team)'],
    elemente: [
      ['Wenn ich den QR-Code scanne, erhalte ich eine Probe', 0], ['Ich erhalte zusätzlich einen Gutschein', 0],
      ['Inhalt von Product Owner abgenommen', 1], ['Rechtlich geprüft (Claims, Kennzeichnung)', 1],
      ['Auf allen Kanälen veröffentlicht', 1], ['Kennzahlen werden gemessen', 1],
    ],
    erklaerung: 'Akzeptanzkriterien gelten für eine bestimmte Story; die Definition of Done gilt für alle Einträge des Teams.',
  },
  {
    id: 'm7-sp-skala', typ: 'mc',
    frage: 'Welche Zahlenfolge wird beim Planning Poker typischerweise verwendet?',
    optionen: ['1, 2, 3, 5, 8, 13, 21', '1, 2, 3, 4, 5, 6, 7', '10, 20, 30, 40, 50', '1, 2, 4, 8, 16, 32'],
    loesung: 0, fest: true,
    erklaerung: 'Die wachsenden Abstände zeigen: Je größer eine Story, desto ungenauer die Schätzung.',
  },
  {
    id: 'm7-sp-relativ', typ: 'mc',
    frage: 'Was messen Story Points?',
    optionen: ['Die relative Größe einer Story im Vergleich zu anderen', 'Die genaue Zahl der Arbeitsstunden', 'Die Kosten in Euro', 'Die Zahl der beteiligten Personen'],
    loesung: 0,
  },
  {
    id: 'm7-poker', typ: 'mc',
    frage: 'Wie läuft Planning Poker ab?',
    optionen: [
      'Alle decken gleichzeitig ihre Schätzung auf, Abweichungen werden diskutiert.',
      'Der Product Owner legt die Schätzung allein fest.',
      'Die erfahrenste Person schätzt zuerst, die anderen schließen sich an.',
      'Es wird anonym abgestimmt und der Höchstwert genommen.',
    ],
    loesung: 0,
  },
  {
    id: 'm7-velo-folie', typ: 'zahl',
    frage: 'Beispiel aus der Vorlesung: Das Team schafft 21, 24 und 27 Story Points. Wie hoch ist die durchschnittliche Velocity?',
    loesung: 24, einheit: 'Story Points',
  },
  {
    id: 'm7-prognose-folie', typ: 'zahl',
    frage: 'Beispiel aus der Vorlesung: Im Backlog stehen 120 Story Points, die Velocity beträgt 24. Wie viele Sprints braucht das Team ungefähr?',
    loesung: 5, einheit: 'Sprints',
  },
  {
    id: 'm7-burndown', typ: 'mc',
    frage: 'Die Ist-Linie im Burndown-Chart liegt unter der Ideallinie. Was bedeutet das?',
    optionen: ['Das Team ist schneller als geplant.', 'Das Team ist langsamer als geplant.', 'Der Sprint ist gescheitert.', 'Das Backlog ist gewachsen.'],
    loesung: 0,
  },
  {
    id: 'm7-burndown-achsen', typ: 'zuordnen',
    frage: 'Was zeigt das Burndown-Chart?',
    paare: [
      ['X-Achse', 'Sprinttage'],
      ['Y-Achse', 'offene Story Points'],
      ['Ideallinie', 'gleichmäßiger Abbau'],
      ['Ist-Linie', 'tatsächlicher Fortschritt'],
    ],
  },

  // --- Kanban ---
  {
    id: 'm7-kanban', typ: 'mehrfach',
    frage: 'Welche sind die Prinzipien von Kanban? (Mehrere Antworten richtig)',
    optionen: ['Visualisieren', 'WIP limitieren', 'Fluss messen', 'Laufend verbessern', 'Feste Sprints von 4 Wochen', 'Rolle des Scrum Masters'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'm7-wip', typ: 'mc',
    frage: 'Auf dem Kanban-Board gilt „In Arbeit: WIP max. 2“. Dort liegen bereits Social-Post-Serie und Display-Design. Was passiert mit dem Newsletter?',
    optionen: [
      'Er bleibt im Backlog, bis eine Karte aus „In Arbeit“ weitergezogen wurde.',
      'Er kommt trotzdem sofort in „In Arbeit“.',
      'Er wird direkt nach „Fertig“ verschoben.',
      'Das WIP-Limit wird für ihn auf 3 erhöht.',
    ],
    loesung: 0, fest: true,
  },

  // --- Methodenwahl ---
  {
    id: 'm7-wahl', typ: 'kategorien',
    frage: 'Methodenwahl: Spricht das Kriterium eher für klassisch oder für agil?',
    kategorien: ['Spricht für klassisch', 'Spricht für agil'],
    elemente: [
      ['Anforderungen stabil, klar definiert', 0], ['Kunde nur bei der Abnahme beteiligt', 0], ['Festpreis, fixer Umfang', 0],
      ['Team hierarchisch, spezialisiert', 0], ['Hohe formale Anforderungen (Regulatorik)', 0],
      ['Anforderungen unklar, ändern sich', 1], ['Kunde laufend verfügbar', 1], ['Flexibler Umfang', 1],
      ['Team selbstorganisiert, interdisziplinär', 1], ['Geringe Auflagen', 1],
    ],
  },
  {
    id: 'm7-wahl-fall', typ: 'mc',
    frage: 'Welcher Zugang passt laut Vorlesung zum Fall PEAK 0,0?',
    optionen: [
      'Hybrid: Produktentwicklung eher klassisch, Kampagne und Social Media eher agil',
      'Rein agil für alle Teilprojekte',
      'Rein klassisch für alle Teilprojekte',
      'Kanban für die Rezepturentwicklung, sonst kein Vorgehensmodell',
    ],
    loesung: 0,
  },
  {
    id: 'm7-sprints-fall', typ: 'zuordnen',
    frage: 'Die Launch-Kampagne in drei Sprints: Welches Sprint Goal gehört zu welchem Sprint?',
    paare: [
      ['Sprint 1: Markenauftritt und Content-Plan', 'Look and Feel freigegeben'],
      ['Sprint 2: Social-Media-Start und Gewinnaktion', '3.000 Follower'],
      ['Sprint 3: Probenaktion in Fitnessstudios', '10.000 Proben verteilt'],
    ],
  },

  // --- Herausforderungen ---
  {
    id: 'm7-herausforderungen', typ: 'zuordnen',
    frage: 'Welche Gegenmaßnahme passt zu welcher Herausforderung?',
    paare: [
      ['Scope Creep', 'Änderungsmanagement, klare Abgrenzung'],
      ['Unrealistische Termine', 'Puffer, Dreipunktschätzung, Szenarien'],
      ['Ressourcenkonflikte', 'Ressourcenplan, Prioritätenliste'],
      ['Unklare Verantwortung', 'Rollenbeschreibung, RACI-Matrix'],
      ['Widerstand von Stakeholdern', 'Stakeholderanalyse, frühzeitige Kommunikation'],
      ['Kommunikation im Team', 'Kommunikationsplan, Daily, Tools'],
    ],
  },
  {
    id: 'm7-ursache', typ: 'zuordnen',
    frage: 'Welche typische Ursache steckt hinter der Herausforderung?',
    paare: [
      ['Scope Creep', 'Ungeprüfte Zusatzwünsche'],
      ['Unrealistische Termine', 'Optimistische Schätzung, Druck'],
      ['Ressourcenkonflikte', 'Mitarbeitende in mehreren Projekten'],
      ['Unklare Verantwortung', 'Rollen nicht definiert'],
      ['Widerstand von Stakeholdern', 'Nicht eingebunden'],
    ],
  },
  {
    id: 'm7-scope-creep', typ: 'mc',
    frage: 'Was versteht man unter Scope Creep?',
    optionen: [
      'Das schleichende, unkontrollierte Wachsen des Projektumfangs durch ungeprüfte Zusatzwünsche',
      'Die planmäßige Verkürzung des Projekts',
      'Einen Fehler im Netzplan',
      'Die Abwanderung von Teammitgliedern',
    ],
    loesung: 0,
  },
  {
    id: 'm7-aenderung-reihe', typ: 'reihenfolge',
    frage: 'Bringen Sie den Änderungsprozess in die richtige Reihenfolge.',
    elemente: ['Änderungsantrag: Wer, was, warum?', 'Bewertung: Auswirkung auf Zeit, Kosten, Qualität', 'Entscheidung: Auftraggeber oder Lenkungsausschuss', 'Umsetzung: Plan, Budget, Risiken anpassen'],
  },
  {
    id: 'm7-aenderung-wer', typ: 'mc',
    frage: 'Wer entscheidet über einen Änderungsantrag wie die zusätzliche Geschmacksrichtung (+6 Wochen, +25.000 €)?',
    optionen: ['Auftraggeber oder Lenkungsausschuss', 'Die Projektleitung allein', 'Das Team per Abstimmung', 'Die Kreativagentur'],
    loesung: 0,
  },
];

export const modul07: Modul = {
  nummer: 7,
  titel: 'Agiles Projektmanagement und Scrum',
  kurz: 'Agil',
  lernergebnis: 'Zugänge zur Projektdurchführung (klassisch, agil) beschreiben und am Fallbeispiel anwenden; PM-Inhalte an praktischen Fallbeispielen anwenden',
  fall: {
    titel: 'Plan oder Veränderung?',
    text:
      'Rezeptur, Pilotserie und Serienproduktion von **PEAK 0,0** laufen nach Plan. Bei der **Launch-Kampagne** ist das anders: ' +
      'Welche Inhalte auf Social Media ankommen, weiß vorher niemand. Die Handelsvertreter haben ständig neue Wünsche, und die Geschäftsführung denkt plötzlich über eine zweite Geschmacksrichtung nach.\n\n' +
      'Die Marketingleitung schlägt vor: *„Lasst uns die Kampagne agil machen – mit Scrum.“*',
    auftrag:
      '– Agiles Manifest und Unterschiede zum klassischen Vorgehen\n– Scrum: Theorie, Rollen, Events, Artefakte\n– User Stories, Story Points, Velocity und Burndown\n– Kanban im Überblick\n– Methodenwahl für PEAK 0,0 und Umgang mit Änderungen',
  },
  abschnitte: [
    {
      titel: 'Das Agile Manifest: vier Wertepaare',
      text: 'Das Linke wird höher bewertet – das Rechte hat ebenfalls Wert.',
      grafik: 'manifest',
      fall: 'Im Marketing heißt das: Kampagnen in kurzen Zyklen testen, messen, anpassen.',
      folien: '61',
    },
    {
      titel: 'Klassisch versus agil',
      text: 'Zwei Denkweisen mit unterschiedlichen Stärken.',
      tabelle: {
        kopf: ['Merkmal', 'Klassisch', 'Agil (Scrum)'],
        zeilen: [
          ['Planung', 'Detailliert im Voraus', 'Schrittweise, Sprint für Sprint'],
          ['Anforderungen', 'Früh festgelegt', 'Wachsen im Projektverlauf'],
          ['Lieferung', 'Am Ende (Gesamtergebnis)', 'Regelmäßig (Inkrement)'],
          ['Änderungen', 'Change-Prozess, aufwendig', 'Willkommen, über Product Backlog'],
          ['Rolle der Projektleitung', 'Plant, steuert, kontrolliert', 'Dient dem Team (Scrum Master)'],
          ['Kunde', 'Bei Start und Abnahme', 'Laufend eingebunden'],
        ],
      },
      folien: '62',
    },
    {
      titel: 'Scrum im Überblick',
      text: 'Scrum ist ein Rahmenwerk für komplexe Aufgaben: in kurzen Zyklen liefern und lernen.',
      grafik: 'scrum',
      merke: 'Kreislauf: Aus Review und Retrospektive entstehen neue Einträge im Product Backlog.',
      folien: '63',
    },
    {
      titel: 'Scrum-Theorie und Scrum-Werte',
      text:
        '**Empirismus:** Wissen entsteht aus Erfahrung und wird zur Entscheidung genutzt. Er ruht auf drei Säulen:\n' +
        '– **Transparenz:** Alle sehen den wahren Stand.\n– **Überprüfung:** Regelmäßig prüfen, ob das Ziel erreicht wird.\n– **Anpassung:** Bei Abweichung zeitnah korrigieren.\n\n' +
        '**Fünf Werte:** Commitment · Fokus · Offenheit · Respekt · Mut',
      merke: 'Scrum funktioniert nur, wenn diese Werte im Team gelebt werden.',
      folien: '64',
    },
    {
      titel: 'Das Scrum Team: drei Verantwortlichkeiten',
      text: 'Ein Team ohne Hierarchie, fokussiert auf ein Ziel. In Orange: die Besetzung im Fall PEAK 0,0.',
      grafik: 'scrum-team',
      folien: '65',
    },
    {
      titel: 'Die fünf Scrum Events',
      text: 'Zeitrahmen (Timeboxes) bei einem einmonatigen Sprint:',
      tabelle: {
        kopf: ['Event', 'Zweck', 'Timebox'],
        zeilen: [
          ['Sprint', 'Rahmen für alle weiteren Events; liefert ein Inkrement', 'max. 1 Monat'],
          ['Sprint Planning', 'Sprint Goal und Auswahl der Arbeit festlegen', 'max. 8 Stunden'],
          ['Daily Scrum', 'Fortschritt zum Sprint Goal prüfen, Plan anpassen', '15 Minuten'],
          ['Sprint Review', 'Ergebnis mit Stakeholdern inspizieren, Feedback', 'max. 4 Stunden'],
          ['Sprint Retrospektive', 'Zusammenarbeit und Prozess verbessern', 'max. 3 Stunden'],
        ],
      },
      folien: '66',
    },
    {
      titel: 'Die drei Scrum-Artefakte',
      text: 'Jedes Artefakt hat eine Verpflichtung (Commitment), die den Fokus sichert.',
      grafik: 'artefakte',
      folien: '67',
    },
    {
      titel: 'Product Backlog und User Stories',
      text: 'Anforderungen werden aus Sicht der Nutzer formuliert:\n\n**Als** <Rolle> **möchte ich** <Funktion>, **damit** <Nutzen>.',
      tabelle: {
        kopf: ['ID', 'User Story (Fall PEAK 0,0)', 'Prio', 'SP'],
        zeilen: [
          ['1', 'Als Fitnessstudio-Kunde möchte ich Gratis-Proben erhalten, damit ich das Produkt testen kann', '1', '5'],
          ['2', 'Als Händler möchte ich ein Verkaufsdisplay, damit ich das Produkt gut platzieren kann', '2', '8'],
          ['3', 'Als Follower möchte ich eine Gewinnaktion, damit ich Preise gewinnen kann', '3', '3'],
          ['4', 'Als Konsument möchte ich die Nährwerte online sehen, damit ich informiert kaufe', '4', '2'],
        ],
      },
      merke: '**INVEST-Kriterien** für gute Stories: unabhängig, verhandelbar, wertvoll, schätzbar, klein, testbar.',
      folien: '68',
    },
    {
      titel: 'Wann ist eine Story wirklich fertig?',
      text:
        '**Akzeptanzkriterien (Story 1)** – gelten für diese eine Story:\n– Gegeben: Ich bin Mitglied im Studio\n– Wenn: Ich scanne den QR-Code am Probenständer\n– Dann: Ich erhalte eine Probe und einen Gutschein\n\n' +
        '**Definition of Done (Team)** – gilt für jeden Eintrag:\n– Inhalt von Product Owner abgenommen\n– Rechtlich geprüft (Claims, Kennzeichnung)\n– Auf allen Kanälen veröffentlicht\n– Kennzahlen werden gemessen',
      folien: '69',
    },
    {
      titel: 'Schätzen mit Story Points',
      text:
        'Relative Größe statt Stunden: Beim **Planning Poker** decken alle gleichzeitig ihre Schätzung auf, Abweichungen werden diskutiert.',
      grafik: 'storypoints',
      tabelle: {
        kopf: ['Begriff', 'Bedeutung', 'Beispiel'],
        zeilen: [
          ['**Velocity**', 'Erledigte Story Points pro Sprint', '21, 24, 27 → Durchschnitt 24'],
          ['**Prognose**', 'Offenes Backlog ÷ Velocity', '120 Punkte ÷ 24 pro Sprint → ca. 5 Sprints bis zum Ziel'],
        ],
      },
      merke: 'Die Prognose ist ein Erfahrungswert, keine Zusage – sie wird nach jedem Sprint aktualisiert.',
      folien: '70',
    },
    {
      titel: 'Burndown-Chart: Fortschritt im Sprint',
      text: 'Verbleibende Story Points je Sprinttag – Soll gegen Ist. X-Achse: Sprinttage, Y-Achse: offene Story Points.',
      grafik: 'burndown',
      folien: '71',
    },
    {
      titel: 'Kanban im Überblick',
      text: 'Arbeit sichtbar machen und Arbeit in Bearbeitung (**WIP**, work in progress) begrenzen.',
      grafik: 'kanban',
      merke: 'Prinzipien: Visualisieren · WIP limitieren · Fluss messen · laufend verbessern',
      folien: '72',
    },
    {
      titel: 'Methodenwahl: klassisch, agil oder hybrid?',
      tabelle: {
        kopf: ['Kriterium', 'Spricht für klassisch', 'Spricht für agil'],
        zeilen: [
          ['Anforderungen', 'stabil, klar definiert', 'unklar, ändern sich'],
          ['Kundenbeteiligung', 'gering, nur Abnahme', 'laufend verfügbar'],
          ['Vertrag / Budget', 'Festpreis, fixer Umfang', 'flexibler Umfang'],
          ['Team', 'Hierarchisch, spezialisiert', 'Selbstorganisiert, interdisziplinär'],
          ['Regulatorik / Sicherheit', 'Hohe formale Anforderungen', 'geringe Auflagen'],
        ],
      },
      fall: 'PEAK 0,0: Produktentwicklung eher klassisch, Kampagne und Social Media eher agil = **hybrid**.',
      folien: '73',
    },
    {
      titel: 'Fall: Die Launch-Kampagne in drei Sprints',
      text: '**Product Goal:** 10.000 Follower und 25.000 Proben bis zum Launch.',
      grafik: 'sprints',
      merke: 'Nach jedem Sprint: Review mit Auftraggeber und Handelsvertretern, danach Retrospektive im Team und Anpassung des Backlogs.',
      folien: '74',
    },
    {
      titel: 'Herausforderungen im Projektmanagement',
      text: 'Ursachen erkennen und früh gegensteuern.',
      tabelle: {
        kopf: ['Herausforderung', 'Typische Ursache', 'Gegenmaßnahme'],
        zeilen: [
          ['Scope Creep', 'Ungeprüfte Zusatzwünsche', 'Änderungsmanagement, klare Abgrenzung'],
          ['Unrealistische Termine', 'Optimistische Schätzung, Druck', 'Puffer, Dreipunktschätzung, Szenarien'],
          ['Ressourcenkonflikte', 'Mitarbeitende in mehreren Projekten', 'Ressourcenplan, Prioritätenliste'],
          ['Unklare Verantwortung', 'Rollen nicht definiert', 'Rollenbeschreibung, RACI-Matrix'],
          ['Widerstand von Stakeholdern', 'Nicht eingebunden', 'Stakeholderanalyse, frühzeitige Kommunikation'],
          ['Kommunikation im Team', 'Remote, viele Schnittstellen', 'Kommunikationsplan, Daily, Tools'],
        ],
      },
      folien: '75',
    },
    {
      titel: 'Änderungsmanagement: Scope Creep begrenzen',
      text: 'Änderungen sind normal – unkontrolliert werden sie zur Gefahr.',
      grafik: 'aenderung',
      fall: 'Die Geschäftsführung wünscht eine zusätzliche Geschmacksrichtung. Auswirkung: **+6 Wochen, +25.000 €**. Entscheidung durch den Lenkungsausschuss.',
      folien: '76',
    },
  ],
  begriffe: [
    { id: 'manifest', begriff: 'Agiles Manifest', erklaerung: 'Vier Wertepaare: Menschen und Zusammenarbeit, lauffähige Ergebnisse, Zusammenarbeit mit dem Kunden, auf Veränderung reagieren – jeweils höher bewertet als das Gegenstück.' },
    { id: 'scrum', begriff: 'Scrum', erklaerung: 'Rahmenwerk für komplexe Aufgaben: in kurzen Zyklen (Sprints) liefern und lernen.' },
    { id: 'empirismus', begriff: 'Empirismus', erklaerung: 'Wissen entsteht aus Erfahrung und wird zur Entscheidung genutzt. Säulen: Transparenz, Überprüfung, Anpassung.' },
    { id: 'werte', begriff: 'Scrum-Werte', erklaerung: 'Commitment, Fokus, Offenheit, Respekt, Mut.' },
    { id: 'po', begriff: 'Product Owner', erklaerung: 'Verantwortet den Wert des Produkts, pflegt das Product Backlog und priorisiert nach Nutzen.', beispiel: 'Brand Manager' },
    { id: 'sm', begriff: 'Scrum Master', erklaerung: 'Sorgt für Scrum-Verständnis, räumt Hindernisse aus dem Weg und coacht das Team.' },
    { id: 'dev', begriff: 'Developers', erklaerung: 'Setzen das Inkrement um, organisieren sich selbst, interdisziplinär besetzt.' },
    { id: 'sprint', begriff: 'Sprint', erklaerung: 'Zyklus von 1 bis 4 Wochen (max. 1 Monat); Rahmen für alle Events, liefert ein Inkrement.' },
    { id: 'planning', begriff: 'Sprint Planning', erklaerung: 'Sprint Goal und Auswahl der Arbeit festlegen. Max. 8 Stunden.' },
    { id: 'daily', begriff: 'Daily Scrum', erklaerung: 'Täglich 15 Minuten: Fortschritt zum Sprint Goal prüfen, Plan anpassen.' },
    { id: 'review', begriff: 'Sprint Review', erklaerung: 'Ergebnis mit Stakeholdern inspizieren, Feedback einholen. Max. 4 Stunden.' },
    { id: 'retro', begriff: 'Sprint Retrospektive', erklaerung: 'Zusammenarbeit und Prozess verbessern. Max. 3 Stunden.' },
    { id: 'pb', begriff: 'Product Backlog', erklaerung: 'Geordnete Liste dessen, was für das Produkt nötig ist. Commitment: Product Goal.' },
    { id: 'sb', begriff: 'Sprint Backlog', erklaerung: 'Für den Sprint gewählte Einträge plus Plan zur Umsetzung. Commitment: Sprint Goal.' },
    { id: 'inkrement', begriff: 'Inkrement', erklaerung: 'Nutzbarer Zwischenstand, der die Definition of Done erfüllt.' },
    { id: 'story', begriff: 'User Story', erklaerung: 'Anforderung aus Nutzersicht: Als <Rolle> möchte ich <Funktion>, damit <Nutzen>.' },
    { id: 'invest', begriff: 'INVEST', erklaerung: 'Kriterien für gute User Stories: unabhängig, verhandelbar, wertvoll, schätzbar, klein, testbar.' },
    { id: 'akzeptanz', begriff: 'Akzeptanzkriterien', erklaerung: 'Bedingungen, unter denen eine bestimmte Story als erfüllt gilt (Gegeben – Wenn – Dann).' },
    { id: 'dod', begriff: 'Definition of Done', erklaerung: 'Gemeinsame Qualitätsvorgabe des Teams, die jeder Eintrag erfüllen muss, um als fertig zu gelten.' },
    { id: 'sp', begriff: 'Story Points', erklaerung: 'Relative Größe einer Story statt Stunden; Skala 1, 2, 3, 5, 8, 13, 21.' },
    { id: 'poker', begriff: 'Planning Poker', erklaerung: 'Alle decken gleichzeitig ihre Schätzung auf; Abweichungen werden diskutiert.' },
    { id: 'velocity', begriff: 'Velocity', erklaerung: 'Erledigte Story Points pro Sprint. Grundlage der Prognose.', beispiel: '21, 24, 27 → Durchschnitt 24' },
    { id: 'burndown', begriff: 'Burndown-Chart', erklaerung: 'Verbleibende Story Points je Sprinttag, Soll gegen Ist. Unter der Ideallinie = schneller als geplant.' },
    { id: 'kanban', begriff: 'Kanban', erklaerung: 'Arbeit sichtbar machen und Arbeit in Bearbeitung begrenzen. Prinzipien: visualisieren, WIP limitieren, Fluss messen, laufend verbessern.' },
    { id: 'wip', begriff: 'WIP-Limit', erklaerung: 'Höchstzahl an Aufgaben, die gleichzeitig in einer Spalte „in Arbeit“ sein dürfen.' },
    { id: 'scopecreep', begriff: 'Scope Creep', erklaerung: 'Schleichendes, unkontrolliertes Wachsen des Umfangs durch ungeprüfte Zusatzwünsche.' },
    { id: 'raci', begriff: 'RACI-Matrix', erklaerung: 'Gegenmaßnahme bei unklarer Verantwortung: legt je Aufgabe fest, wer verantwortlich, rechenschaftspflichtig, zu konsultieren und zu informieren ist.' },
    { id: 'aenderung', begriff: 'Änderungsmanagement', erklaerung: 'Änderungsantrag – Bewertung (Zeit, Kosten, Qualität) – Entscheidung durch Auftraggeber oder Lenkungsausschuss – Umsetzung.' },
  ],
  uebungen,
  werkzeuge: ['velocity'],
  entscheidungen: [
    {
      id: 'm7-e1',
      zeitpunkt: 'März 2027',
      titel: 'Agil, klassisch oder hybrid?',
      situation: 'Die Marketingleitung möchte „das ganze Projekt agil machen“. Der Produktionsleiter will „für alles einen festen Plan“. Wie entscheiden Sie das Vorgehen?',
      optionen: [
        {
          text: 'Alles agil – auch Rezeptur, Pilotserie und Serienproduktion.',
          wirkung: { wochen: 1, kosten: 0, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Produktentwicklung und Produktion haben stabile Anforderungen und hohe formale Auflagen (Lebensmittelrecht). Ständig wechselnde Prioritäten bringen dort Unruhe und Fehler.',
        },
        {
          text: 'Hybrid: klassischer Rahmen mit Termin und Budget, Produktentwicklung klassisch, Kampagne und Social Media in Sprints – mit klaren Schnittstellen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Genau wie in der Vorlesung: Produktentwicklung eher klassisch, Kampagne und Social Media eher agil. Wichtig sind die Schnittstellen, z. B. wann das Produktfoto für die Kampagne bereitsteht.',
        },
        {
          text: 'Alles klassisch – die Kampagne wird bis ins Detail im Voraus geplant.',
          wirkung: { wochen: 0, kosten: 3000, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Für die Produktion richtig, für die Kampagne nicht: Welche Inhalte wirken, weiß man erst nach dem Testen. Änderungen laufen über einen aufwendigen Change-Prozess.',
        },
      ],
    },
    {
      id: 'm7-e2',
      zeitpunkt: 'Sprint 2',
      titel: 'Neue Wünsche mitten im Sprint',
      situation:
        'Im Sprint Review von Sprint 1 wünschen sich die Handelsvertreter ein zusätzliches Regal-Display. Am dritten Tag von Sprint 2 ruft der Vertriebsleiter an: „Das Display muss sofort rein – stoppt die Gewinnaktion!“',
      optionen: [
        {
          text: 'Den Sprint sofort umplanen und die Gewinnaktion stoppen.',
          wirkung: { wochen: 0, kosten: 2000, qualitaet: -10 }, bewertung: 'schlecht',
          rueckmeldung: 'Das gefährdet das Sprint Goal (3.000 Follower), und die halb fertige Gewinnaktion ist verlorene Arbeit. Änderungen sind in Scrum willkommen – aber über das Product Backlog.',
        },
        {
          text: 'Der Product Owner nimmt den Wunsch ins Product Backlog auf, priorisiert ihn und plant ihn im nächsten Sprint Planning ein.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'So funktioniert Scrum: Der Product Owner priorisiert, das Team bleibt im laufenden Sprint fokussiert. Das Display kommt in Sprint 3 – rechtzeitig vor dem Launch.',
        },
        {
          text: 'Den Wunsch ablehnen – der Umfang ist festgelegt.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Das ist klassisches Denken. In der agil geführten Kampagne wachsen Anforderungen im Projektverlauf. Die Handelsvertreter fühlen sich nicht ernst genommen.',
        },
      ],
    },
    {
      id: 'm7-e3',
      zeitpunkt: 'Juni',
      titel: 'Die Prognose passt nicht',
      situation:
        'Im Kampagnen-Backlog stehen noch **120 Story Points**. Die Velocity liegt bei **24** pro Sprint. Bis zum Launch bleiben aber nur **4 Sprints**. Der Brand Manager fragt Sie als Scrum Master um Rat.',
      optionen: [
        {
          text: 'Das Team soll einfach schneller arbeiten, damit alle 120 Punkte fertig werden.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -15 }, bewertung: 'schlecht',
          rueckmeldung: 'Die Velocity ist ein Erfahrungswert. Druck erhöht sie nicht nachhaltig, sondern führt zu Abkürzungen – die Definition of Done wird nicht mehr eingehalten.',
        },
        {
          text: 'Der Product Owner priorisiert: Die wichtigsten rund 96 Punkte kommen bis zum Launch, der Rest danach.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Richtig: 4 Sprints × 24 = 96 Punkte. In Scrum ist der Termin fix und der Umfang flexibel. Weil das Backlog nach Nutzen geordnet ist, fehlt zum Launch nur, was am wenigsten Wert bringt.',
        },
        {
          text: 'Die Agentur für zusätzliche Kapazität ins Team holen.',
          wirkung: { wochen: 0, kosten: 6000, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Mehr Leute können helfen, aber neue Teammitglieder brauchen Einarbeitung, und die Velocity steigt erst verzögert. Teuer, und der Erfolg ist unsicher.',
        },
      ],
    },
    {
      id: 'm7-e4',
      zeitpunkt: 'Juli',
      titel: 'Eine zweite Geschmacksrichtung',
      situation:
        'Die Geschäftsführung wünscht sich eine zusätzliche Geschmacksrichtung zum Launch. Ihre Bewertung ergibt: **+6 Wochen, +25.000 €**.',
      optionen: [
        {
          text: 'Umsetzen – der Wunsch kommt von der Geschäftsführung.',
          wirkung: { wochen: 6, kosten: 25000, qualitaet: 0 }, bewertung: 'schlecht',
          rueckmeldung: 'Ein klassischer Scope Creep: Ohne geordnete Entscheidung verschiebt sich der Launch um sechs Wochen, und das Budget wird weit überschritten.',
        },
        {
          text: 'Einen Änderungsantrag mit der Bewertung (Zeit, Kosten, Qualität) in den Lenkungsausschuss bringen – mit der Empfehlung, die zweite Sorte nach dem Launch einzuführen.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: 0 }, bewertung: 'gut',
          rueckmeldung: 'Genau der Änderungsprozess: Antrag, Bewertung, Entscheidung, Umsetzung. Der Lenkungsausschuss folgt Ihrer Empfehlung – die zweite Sorte wird ein eigenes Folgeprojekt.',
        },
        {
          text: 'Den Wunsch selbst ablehnen – Sie sind schließlich die Projektleitung.',
          wirkung: { wochen: 0, kosten: 0, qualitaet: -5 }, bewertung: 'mittel',
          rueckmeldung: 'Inhaltlich vertretbar, aber nicht Ihre Entscheidung: Über Änderungen entscheiden Auftraggeber oder Lenkungsausschuss. Die Geschäftsführung fühlt sich übergangen.',
        },
      ],
    },
  ],
  test: () => mischen([...auswahl(uebungen.filter((u) => u.id !== 'm7-velo-folie' && u.id !== 'm7-prognose-folie'), 13), velocityAufgabe(), velocityAufgabe()]),
};
