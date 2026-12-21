// Datenmodell des Kurses. Inhalte stehen in src/content/modulNN.ts.

/** Eine Tabelle in einem Lernabschnitt; erste Zeile = Kopfzeile. */
export interface Tabelle { kopf: string[]; zeilen: string[][]; titel?: string }

/** Eigene Grafiken (React-Komponenten in src/components/grafiken). */
export type GrafikId =
  | 'planungslogik' | 'psp' | 'anordnung' | 'netzplan-beispiel' | 'netzplan-knoten'
  | 'gantt' | 'regelkreis' | 'ampel' | 'eva'
  // Modul 1
  | 'merkmale' | 'dreieck' | 'pm-felder' | 'icb4'
  // Modul 2
  | 'lebenszyklus' | 'smart' | 'meilensteine' | 'organigramm' | 'orgformen'
  // Modul 4
  | 'tuckman' | 'fuehrungsstile' | 'eskalation' | 'zugaenge'
  // Modul 5
  | 'qualitaet' | 'qm-bausteine' | 'pdca' | 'ishikawa'
  // Modul 6
  | 'risikoprozess' | 'risikomatrix' | 'risikostrategien' | 'macht-interesse'
  // Modul 7
  | 'manifest' | 'scrum' | 'scrum-team' | 'artefakte' | 'storypoints' | 'burndown' | 'kanban' | 'sprints' | 'aenderung';

export interface Abschnitt {
  titel: string;
  /** Fließtext; **fett**, *kursiv*, Absätze mit Leerzeile, Listen mit „– “. */
  text?: string;
  tabelle?: Tabelle;
  grafik?: GrafikId;
  /** Merksatz im farbigen Kasten. */
  merke?: string;
  /** Bezug zum Fall PEAK 0,0. */
  fall?: string;
  /** Folie(n) in den Vorlesungsunterlagen. */
  folien?: string;
}

export interface Begriff { id: string; begriff: string; erklaerung: string; beispiel?: string }

interface AufgabeBasis {
  id: string;
  frage: string;
  /** Zusatz unter der Frage, z. B. Angaben einer Rechenaufgabe (Fließtext-Format). */
  angabe?: string;
  tabelle?: Tabelle;
  erklaerung?: string;
}
export interface AufgabeMC extends AufgabeBasis { typ: 'mc'; optionen: string[]; loesung: number; fest?: boolean }
/** Mehrfachauswahl: alle richtigen Optionen müssen gewählt werden. */
export interface AufgabeMehrfach extends AufgabeBasis { typ: 'mehrfach'; optionen: string[]; loesungen: number[] }
export interface AufgabeText extends AufgabeBasis { typ: 'text'; loesungen: string[]; platzhalter?: string }
/** Zahl; Toleranz absolut. Eingaben wie „0,89“, „−6.000 €“ werden verstanden. */
export interface AufgabeZahl extends AufgabeBasis { typ: 'zahl'; loesung: number; toleranz?: number; einheit?: string; platzhalter?: string }
export interface AufgabeZuordnen extends AufgabeBasis { typ: 'zuordnen'; paare: [string, string][] }
/** Elemente in Kategorien einsortieren. */
export interface AufgabeKategorien extends AufgabeBasis { typ: 'kategorien'; kategorien: string[]; elemente: [string, number][] }
/** Elemente in die richtige Reihenfolge bringen (angegeben in richtiger Reihenfolge). */
export interface AufgabeReihenfolge extends AufgabeBasis { typ: 'reihenfolge'; elemente: string[] }

export type Aufgabe =
  | AufgabeMC | AufgabeMehrfach | AufgabeText | AufgabeZahl
  | AufgabeZuordnen | AufgabeKategorien | AufgabeReihenfolge;

/** Wirkung einer Entscheidung in der Fallsimulation. */
export interface Wirkung { wochen: number; kosten: number; qualitaet: number }
export interface Option { text: string; wirkung: Wirkung; bewertung: 'gut' | 'mittel' | 'schlecht'; rueckmeldung: string }
export interface Entscheidung { id: string; zeitpunkt: string; titel: string; situation: string; tabelle?: Tabelle; optionen: Option[] }

/** Eintrag im Risikoregister: W = Eintrittswahrscheinlichkeit, A = Auswirkung (je 1–3). */
export interface Risiko { id: string; name: string; w: number; a: number }

export type WerkzeugId = 'netzplan' | 'pert' | 'eva' | 'risiko' | 'velocity';

export interface Modul {
  nummer: number;
  titel: string;
  kurz: string;
  lernergebnis: string;
  fall: { titel: string; text: string; auftrag: string };
  abschnitte: Abschnitt[];
  begriffe: Begriff[];
  uebungen: Aufgabe[];
  werkzeuge: WerkzeugId[];
  entscheidungen: Entscheidung[];
  /** Erzeugt einen neuen Abschlusstest (feste + zufällig erzeugte Aufgaben). */
  test: () => Aufgabe[];
}

export type SchrittId = 'fall' | 'lernen' | 'begriffe' | 'ueben' | 'rechnen' | 'entscheiden' | 'test';

/** s = erledigte Schritte, t = bestes Testergebnis in %, b = gewusste Begriffe, w = gelöste Rechentrainer */
/**
 * Stand eines Moduls: s = erledigte Schritte, t = bestes Testergebnis in %, b = gewusste Begriffe,
 * w = gelöste Rechentrainer, v = begonnene Testversuche, z = Beginn des letzten Versuchs (Minuten seit 1970).
 */
export interface ModulStand { s: SchrittId[]; t?: number; b?: string[]; w?: WerkzeugId[]; v?: number; z?: number }

/** Gespeicherter Lernstand. Bewusst kompakt: im SCORM-Paket stehen nur 4096 Zeichen zur Verfügung. */
export interface Stand {
  v: 1;
  p: number;
  m: Record<number, ModulStand>;
  /** Entscheidungen der Fallsimulation: Entscheidungs-ID → gewählte Option. */
  e: Record<string, number>;
}
