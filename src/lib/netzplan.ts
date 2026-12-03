// Netzplantechnik (Vorgangsknotennetz, Normalfolge): Berechnung und Zufallserzeugung.
import { ganzzahl, auswahl, eines } from './zufall';

export interface Vorgang { id: string; name: string; dauer: number; vor: string[] }
export interface Zeiten { faz: number; fez: number; saz: number; sez: number; gp: number; fp: number }
export type Netzplan = Vorgang[];

/** Vorgänge müssen so sortiert sein, dass Vorgänger vor ihren Nachfolgern stehen. */
export function berechnen(plan: Netzplan): Record<string, Zeiten> {
  const z: Record<string, Zeiten> = {};
  // Vorwärtsrechnung: FAZ = größter FEZ aller Vorgänger
  for (const v of plan) {
    const faz = Math.max(0, ...v.vor.map((p) => z[p].fez));
    z[v.id] = { faz, fez: faz + v.dauer, saz: 0, sez: 0, gp: 0, fp: 0 };
  }
  const ende = Math.max(...plan.map((v) => z[v.id].fez));
  // Rückwärtsrechnung: SEZ = kleinster SAZ aller Nachfolger
  for (const v of [...plan].reverse()) {
    const nach = nachfolger(plan, v.id);
    const sez = nach.length ? Math.min(...nach.map((n) => z[n].saz)) : ende;
    const zv = z[v.id];
    zv.sez = sez;
    zv.saz = sez - v.dauer;
    zv.gp = zv.saz - zv.faz;
    zv.fp = (nach.length ? Math.min(...nach.map((n) => z[n].faz)) : ende) - zv.fez;
  }
  return z;
}

export const nachfolger = (plan: Netzplan, id: string) => plan.filter((v) => v.vor.includes(id)).map((v) => v.id);
export const projektdauer = (z: Record<string, Zeiten>) => Math.max(...Object.values(z).map((t) => t.fez));
export const kritisch = (plan: Netzplan, z: Record<string, Zeiten>) => plan.filter((v) => z[v.id].gp === 0).map((v) => v.id);

/** Spalte jedes Vorgangs für die Darstellung: längste Kette von Vorgängern. */
export function ebenen(plan: Netzplan): Record<string, number> {
  const e: Record<string, number> = {};
  for (const v of plan) e[v.id] = v.vor.length ? Math.max(...v.vor.map((p) => e[p] + 1)) : 0;
  return e;
}

/** Beispiel aus der Vorlesung (Folie 32). */
export const BEISPIEL: Netzplan = [
  { id: 'A', name: 'Briefing', dauer: 3, vor: [] },
  { id: 'B', name: 'Rezeptur', dauer: 5, vor: ['A'] },
  { id: 'C', name: 'Verpackung', dauer: 4, vor: ['A'] },
  { id: 'D', name: 'Pilotserie', dauer: 6, vor: ['B'] },
  { id: 'E', name: 'Listung', dauer: 2, vor: ['C'] },
  { id: 'F', name: 'Launchvorb.', dauer: 3, vor: ['D', 'E'] },
];

const NAMEN = [
  'Marktanalyse', 'Briefing', 'Rezeptur', 'Verpackung', 'Pilotserie', 'Konsumententest', 'Preisstrategie',
  'Handelsgespräche', 'Listung', 'Kampagne', 'Website', 'Social Media', 'Fotoshooting', 'Serienfertigung',
  'Logistik', 'Schulung Vertrieb', 'Event-Location', 'PR-Konzept', 'Launch-Event',
];

/**
 * Erzeugt einen zufälligen Netzplan mit genau einem Start- und einem Endvorgang.
 * Mindestens ein Vorgang hat Puffer, damit die Aufgabe nicht trivial ist.
 */
export function zufallsNetzplan(anzahl = ganzzahl(6, 8)): Netzplan {
  for (let versuch = 0; versuch < 50; versuch++) {
    const namen = auswahl(NAMEN, anzahl);
    const plan: Netzplan = [];
    for (let i = 0; i < anzahl; i++) {
      const id = String.fromCharCode(65 + i);
      let vor: string[] = [];
      if (i > 0 && i < anzahl - 1) {
        // 1–2 Vorgänger aus den bisherigen Vorgängen, bevorzugt nahe davor (ergibt breitere Netze)
        const kandidaten = plan.slice(Math.max(0, i - 3)).map((v) => v.id);
        vor = auswahl(kandidaten, Math.random() < 0.3 && kandidaten.length > 1 ? 2 : 1).sort();
      }
      plan.push({ id, name: namen[i], dauer: ganzzahl(1, 8), vor });
    }
    // Endvorgang: alle Vorgänge ohne Nachfolger münden in den letzten
    const letzter = plan[anzahl - 1];
    letzter.vor = plan.slice(0, -1).filter((v) => nachfolger(plan, v.id).length === 0).map((v) => v.id);
    if (letzter.vor.length === 0) letzter.vor = [plan[anzahl - 2].id];
    const z = berechnen(plan);
    const mitPuffer = plan.filter((v) => z[v.id].gp > 0).length;
    if (mitPuffer >= 2 && letzter.vor.length <= 3) return plan;
  }
  return BEISPIEL;
}

/** Ein Vorgang mit Puffer (für Aufgaben „Wie viel Puffer hat …?“), sonst irgendeiner. */
export function vorgangMitPuffer(plan: Netzplan, z: Record<string, Zeiten>): Vorgang {
  const mit = plan.filter((v) => z[v.id].gp > 0);
  return eines(mit.length ? mit : plan);
}
