import type { Modul } from '../types';
import { modul01 } from './modul01';
import { modul02 } from './modul02';
import { modul03 } from './modul03';
import { modul04 } from './modul04';
import { modul05 } from './modul05';
import { modul06 } from './modul06';
import { modul07 } from './modul07';

export interface ModulInfo { nummer: number; titel: string; kurz: string; etappe: 'Klassisch' | 'Absichern' | 'Agil'; themen: string }

/** Kursplan entlang der sieben Blöcke der Lehrveranstaltung. */
export const MODULE: ModulInfo[] = [
  { nummer: 1, titel: 'Projektarbeit und Projektkennzeichnung', kurz: 'Projektarbeit', etappe: 'Klassisch', themen: 'Projektmerkmale, Projekt vs. Routine, magisches Dreieck, Standards' },
  { nummer: 2, titel: 'Projektabwicklung und Projektorganisation', kurz: 'Abwicklung', etappe: 'Klassisch', themen: 'Lebenszyklus, Projektauftrag, SMART-Ziele, Meilensteine, Rollen' },
  { nummer: 3, titel: 'Projektplanung und Projektcontrolling', kurz: 'Planung', etappe: 'Klassisch', themen: 'PSP, Netzplan, Gantt, Schätzung, Kosten, Earned Value' },
  { nummer: 4, titel: 'Projektführung', kurz: 'Führung', etappe: 'Absichern', themen: 'Führen ohne Weisungsbefugnis, Teamphasen, Führungsstile, Konflikte' },
  { nummer: 5, titel: 'Qualitätsmanagement', kurz: 'Qualität', etappe: 'Absichern', themen: 'Qualitätsdimensionen, PDCA, Qualitätskriterien, Ishikawa' },
  { nummer: 6, titel: 'Risiko- und Stakeholdermanagement', kurz: 'Risiko', etappe: 'Absichern', themen: 'Risikomatrix, Risikostrategien, Risikoregister, Stakeholderanalyse' },
  { nummer: 7, titel: 'Agiles Projektmanagement und Scrum', kurz: 'Agil', etappe: 'Agil', themen: 'Agiles Manifest, Scrum, User Stories, Velocity, Kanban, Änderungen' },
];

export const INHALTE: Record<number, Modul> = { 1: modul01, 2: modul02, 3: modul03, 4: modul04, 5: modul05, 6: modul06, 7: modul07 };

export const verfuegbar = () => MODULE.filter((m) => INHALTE[m.nummer]);

/** Der durchgängige Praxisfall aus der Vorlesung (Folie 4). */
export const FALL = {
  name: 'PEAK 0,0',
  auftraggeber: 'Alpenquell Vital GmbH (fiktiv), regionaler Getränkehersteller mit 85 Mitarbeitenden',
  produkt: 'zuckerfreies Sportgetränk, 0,5 l, für Fitnessstudios, Handel und Online',
  start: '01.03.2027',
  launch: '01.09.2027',
  budget: 180000,
  ziele: 'Listung in 2 Handelsketten zum Launch, 120.000 verkaufte Einheiten bis 30.11.2027',
  team: 'Marketing, Vertrieb, Produktion, Einkauf plus externe Kreativagentur',
};
