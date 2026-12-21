// Zufällig erzeugte Rechenaufgaben – für Rechentrainer und Abschlusstests.
import type { Aufgabe, Risiko, Tabelle } from '../types';
import { ganzzahl, eines, mischen } from './zufall';
import { euro, runden, zahl } from './zahlen';
import { berechnen, kritisch, projektdauer, vorgangMitPuffer, zufallsNetzplan, type Netzplan } from './netzplan';

// Feste Kennungen je Aufgabenart: So fasst das LMS gleichartige Zufallsaufgaben im Bericht zusammen.
const id = (art: string) => `m3-gen-${art}`;

// ---------- Dreipunktschätzung (PERT) ----------

const PAKETE = [
  'AP 2.1 Rezeptur', 'AP 2.2 Pilotserie', 'AP 3.1 Handelsgespräche', 'AP 4.1 Markenauftritt',
  'AP 4.2 Kampagne', 'AP 4.3 Social Media', 'AP 5.1 Location', 'AP 5.3 PR',
];

export interface Pert { paket: string; einheit: 'Tage' | 'Wochen'; o: number; m: number; p: number; e: number }

export function zufallsPert(): Pert {
  const einheit = Math.random() < 0.6 ? 'Tage' : 'Wochen';
  const o = einheit === 'Tage' ? ganzzahl(4, 15) : ganzzahl(2, 5);
  const m = o + (einheit === 'Tage' ? ganzzahl(2, 8) : ganzzahl(1, 3));
  const p = m + (einheit === 'Tage' ? ganzzahl(4, 15) : ganzzahl(2, 6));
  return { paket: eines(PAKETE), einheit, o, m, p, e: runden((o + 4 * m + p) / 6, 1) };
}

export function pertAufgabe(x = zufallsPert()): Aufgabe {
  return {
    id: id('pert'),
    typ: 'zahl',
    frage: `Dreipunktschätzung für ${x.paket}: Wie hoch ist der Erwartungswert?`,
    angabe: `Optimistisch **${x.o}**, wahrscheinlich **${x.m}**, pessimistisch **${x.p}** ${x.einheit}. Auf eine Nachkommastelle runden.`,
    loesung: x.e,
    toleranz: 0.051,
    einheit: x.einheit,
    erklaerung: `(O + 4·M + P) / 6 = (${x.o} + ${4 * x.m} + ${x.p}) / 6 = ${zahl(x.e, 1)} ${x.einheit}`,
  };
}

// ---------- Earned-Value-Analyse ----------

export interface Eva { bac: number; pv: number; ev: number; ac: number; cv: number; sv: number; cpi: number; spi: number; eac: number }

export function evaWerte(bac: number, pv: number, ev: number, ac: number): Eva {
  return { bac, pv, ev, ac, cv: ev - ac, sv: ev - pv, cpi: runden(ev / ac, 2), spi: runden(ev / pv, 2), eac: Math.round(bac * ac / ev) };
}

export function zufallsEva(): Eva {
  const bac = eines([120, 150, 180, 200, 240]) * 1000;
  const pv = Math.round((bac * ganzzahl(25, 60)) / 100 / 1000) * 1000;
  // Abweichungen von mindestens 3 % – sonst rundet CPI/SPI auf 1,00 und die Deutung wird unklar
  const abw = () => (Math.random() < 0.5 ? -1 : 1) * ganzzahl(3, 25);
  const ev = Math.round((pv * (100 + abw())) / 100 / 1000) * 1000;
  const ac = Math.round((ev * (100 - abw())) / 100 / 1000) * 1000;
  if (Math.abs(ev - pv) < pv * 0.02 || Math.abs(ac - ev) < ev * 0.02) return zufallsEva();
  return evaWerte(bac, pv, ev, ac);
}

export const evaTabelle = (x: Eva): Tabelle => ({
  kopf: ['Größe', 'Wert am Stichtag'],
  zeilen: [['BAC (Gesamtbudget)', euro(x.bac)], ['PV (Planned Value)', euro(x.pv)], ['EV (Earned Value)', euro(x.ev)], ['AC (Actual Cost)', euro(x.ac)]],
});

export function evaDeutung(x: Eva): string {
  const kosten = x.ev < x.ac ? 'teurer als geplant' : 'günstiger als geplant';
  const termin = x.ev < x.pv ? 'hinter dem Plan' : 'vor dem Plan';
  return `${kosten} und ${termin}`;
}

/** Eine einzelne Kennzahl abfragen (für Tests). */
export function evaAufgabe(x = zufallsEva()): Aufgabe {
  const art = eines(['cpi', 'spi', 'cv', 'sv', 'eac', 'deutung'] as const);
  const basis = { id: id(`eva-${art}`), frage: '', angabe: 'Projektstand laut Controlling:', tabelle: evaTabelle(x) };
  switch (art) {
    case 'cpi': return { ...basis, typ: 'zahl', frage: 'Berechnen Sie den Kostenindex CPI (zwei Nachkommastellen).', loesung: x.cpi, toleranz: 0.011, erklaerung: `CPI = EV / AC = ${zahl(x.ev)} / ${zahl(x.ac)} = ${zahl(x.cpi, 2)}` };
    case 'spi': return { ...basis, typ: 'zahl', frage: 'Berechnen Sie den Terminindex SPI (zwei Nachkommastellen).', loesung: x.spi, toleranz: 0.011, erklaerung: `SPI = EV / PV = ${zahl(x.ev)} / ${zahl(x.pv)} = ${zahl(x.spi, 2)}` };
    case 'cv': return { ...basis, typ: 'zahl', frage: 'Wie hoch ist die Kostenabweichung CV in Euro?', loesung: x.cv, einheit: '€', erklaerung: `CV = EV − AC = ${zahl(x.ev)} − ${zahl(x.ac)} = ${zahl(x.cv)} €` };
    case 'sv': return { ...basis, typ: 'zahl', frage: 'Wie hoch ist die Planabweichung SV in Euro?', loesung: x.sv, einheit: '€', erklaerung: `SV = EV − PV = ${zahl(x.ev)} − ${zahl(x.pv)} = ${zahl(x.sv)} €` };
    case 'eac': return { ...basis, typ: 'zahl', frage: 'Prognostizieren Sie die Gesamtkosten (EAC = BAC / CPI) in Euro.', angabe: 'Projektstand laut Controlling. Rechnen Sie mit dem ungerundeten CPI; Abweichungen bis 1 % werden akzeptiert.', loesung: x.eac, toleranz: x.eac * 0.01, einheit: '€', erklaerung: `EAC = BAC / CPI = ${zahl(x.bac)} / (${zahl(x.ev)} / ${zahl(x.ac)}) ≈ ${zahl(x.eac)} €` };
    default: {
      const richtig = evaDeutung(x);
      const alle = ['teurer als geplant und hinter dem Plan', 'teurer als geplant und vor dem Plan', 'günstiger als geplant und hinter dem Plan', 'günstiger als geplant und vor dem Plan'];
      return { ...basis, typ: 'mc', frage: 'Wie steht das Projekt da?', optionen: alle, loesung: alle.indexOf(richtig), fest: true, erklaerung: `CPI = ${zahl(x.cpi, 2)} (${x.cpi < 1 ? '< 1' : '> 1'}), SPI = ${zahl(x.spi, 2)} (${x.spi < 1 ? '< 1' : '> 1'}): Das Projekt ist ${richtig}.` };
    }
  }
}

// ---------- Netzplan ----------

export const netzplanTabelle = (plan: Netzplan): Tabelle => ({
  kopf: ['Vorgang', 'Dauer (Wochen)', 'Vorgänger'],
  zeilen: plan.map((v) => [`${v.id} ${v.name}`, String(v.dauer), v.vor.join(', ') || '–']),
});

/** Drei Fragen zu einem gemeinsamen Netzplan: Projektdauer, Gesamtpuffer, kritischer Pfad. */
export function netzplanAufgaben(plan = zufallsNetzplan(ganzzahl(5, 6))): Aufgabe[] {
  const z = berechnen(plan);
  const dauer = projektdauer(z);
  const krit = kritisch(plan, z);
  const v = vorgangMitPuffer(plan, z);
  const tabelle = netzplanTabelle(plan);
  const angabe = 'Alle Vorgänge stehen in Normalfolge (Ende–Anfang).';

  // Ablenker für den kritischen Pfad: andere Teilmengen gleicher Art
  const ids = plan.map((x) => x.id);
  const richtig = krit.join(' – ');
  const ablenker = new Set<string>();
  for (let i = 0; ablenker.size < 3 && i < 40; i++) {
    const andere = ids.filter((x) => x === ids[0] || x === ids[ids.length - 1] || Math.random() < 0.5);
    const s = andere.join(' – ');
    if (s !== richtig) ablenker.add(s);
  }
  const optionen = mischen([richtig, ...ablenker]);

  return [
    { id: id('np-dauer'), typ: 'zahl', frage: 'Wie viele Wochen dauert das Projekt mindestens?', angabe, tabelle, loesung: dauer, einheit: 'Wochen', erklaerung: `Vorwärtsrechnung: Das Projekt endet mit dem größten FEZ, also nach ${dauer} Wochen. Das ist die Länge des kritischen Pfads.` },
    { id: id('np-gp'), typ: 'zahl', frage: `Wie groß ist der Gesamtpuffer von Vorgang ${v.id} (${v.name})?`, angabe, tabelle, loesung: z[v.id].gp, einheit: 'Wochen', erklaerung: `GP = SAZ − FAZ = ${z[v.id].saz} − ${z[v.id].faz} = ${z[v.id].gp}` },
    { id: id('np-krit'), typ: 'mc', frage: 'Welche Vorgänge liegen auf dem kritischen Pfad?', angabe, tabelle, optionen, loesung: optionen.indexOf(richtig), fest: true, erklaerung: `Kritisch sind alle Vorgänge mit Gesamtpuffer 0: ${richtig} (${dauer} Wochen).` },
  ];
}

// ---------- Risikobewertung (Modul 6) ----------

const RISIKO_POOL = [
  'Rohstofflieferung verzögert sich', 'Handelskette lehnt Listung ab', 'Kreativagentur fällt aus', 'Schlechtwetter beim Launch-Event',
  'Rohstoffpreise steigen', 'Abfüllanlage fällt aus', 'Konkurrent startet ähnliches Produkt', 'Etikett nicht rechtskonform',
  'Influencer sagt kurzfristig ab', 'Geschmackstest fällt negativ aus', 'Projektleitung erkrankt', 'Druckerei liefert Verpackung zu spät',
];

/** Vier Risiken mit W und A (je 1–3); das Risiko mit dem höchsten Score ist eindeutig. */
export function zufallsRisiken(n = 4): Risiko[] {
  const namen = mischen(RISIKO_POOL).slice(0, n);
  const r = namen.map((name, i) => ({ id: `R${i + 1}`, name, w: ganzzahl(1, 3), a: ganzzahl(1, 3) }));
  const scores = r.map((x) => x.w * x.a).sort((a, b) => b - a);
  return scores[0] === scores[1] ? zufallsRisiken(n) : r;
}

export const risikoTabelle = (r: Risiko[]): Tabelle => ({
  kopf: ['ID', 'Risiko', 'W (1–3)', 'A (1–3)'],
  zeilen: r.map((x) => [x.id, x.name, String(x.w), String(x.a)]),
});

export function risikoAufgabe(r = zufallsRisiken()): Aufgabe {
  const angabe = 'Auszug aus dem Risikoregister. W = Eintrittswahrscheinlichkeit, A = Auswirkung, Score = W × A.';
  const tabelle = risikoTabelle(r);
  if (Math.random() < 0.5) {
    const x = eines(r);
    return { id: 'm6-gen-score', typ: 'zahl', frage: `Wie hoch ist der Risiko-Score von ${x.id} (${x.name})?`, angabe, tabelle, loesung: x.w * x.a, erklaerung: `Score = W × A = ${x.w} × ${x.a} = ${x.w * x.a}` };
  }
  const top = [...r].sort((a, b) => b.w * b.a - a.w * a.a)[0];
  const optionen = r.map((x) => `${x.id} ${x.name}`);
  return { id: 'm6-gen-prio', typ: 'mc', frage: 'Welches Risiko behandeln Sie zuerst?', angabe, tabelle, optionen, loesung: r.indexOf(top), fest: true, erklaerung: `Den höchsten Score hat ${top.id}: ${top.w} × ${top.a} = ${top.w * top.a}. ` + r.map((x) => `${x.id} = ${x.w * x.a}`).join(', ') + '.' };
}

// ---------- Velocity und Prognose (Modul 7) ----------

export interface Velo { sprints: number[]; schnitt: number; backlog: number; anzahl: number; laenge: number; wochen: number }

export function veloWerte(sprints: number[], backlog: number, laenge: number): Velo {
  const schnitt = sprints.reduce((a, b) => a + b, 0) / sprints.length;
  const anzahl = Math.ceil(backlog / schnitt - 1e-9);
  return { sprints, schnitt, backlog, anzahl, laenge, wochen: anzahl * laenge };
}

/** Drei Sprints mit ganzzahligem Durchschnitt; das Backlog ist meist kein Vielfaches davon. */
export function zufallsVelo(): Velo {
  const schnitt = ganzzahl(15, 35);
  const d1 = ganzzahl(-5, 5), d2 = ganzzahl(-5, 5);
  const sprints = [schnitt + d1, schnitt + d2, schnitt - d1 - d2];
  if (sprints.some((s) => s < 8)) return zufallsVelo();
  const backlog = ganzzahl(3, 8) * schnitt - ganzzahl(0, schnitt - 1);
  return veloWerte(sprints, backlog, eines([1, 2, 2, 3]));
}

export function velocityAufgabe(x = zufallsVelo()): Aufgabe {
  const art = eines(['schnitt', 'sprints', 'wochen'] as const);
  const angabe = `Erledigte Story Points der letzten drei Sprints: **${x.sprints.join(', ')}**. Im Product Backlog stehen noch **${x.backlog}** Story Points.` + (art === 'wochen' ? ` Ein Sprint dauert **${x.laenge} ${x.laenge === 1 ? 'Woche' : 'Wochen'}**.` : '');
  const rechnung = `Velocity = (${x.sprints.join(' + ')}) / 3 = ${x.schnitt}`;
  switch (art) {
    case 'schnitt': return { id: 'm7-gen-velocity', typ: 'zahl', frage: 'Wie hoch ist die durchschnittliche Velocity des Teams?', angabe, loesung: x.schnitt, einheit: 'Story Points', erklaerung: rechnung };
    case 'sprints': return { id: 'm7-gen-sprints', typ: 'zahl', frage: 'Wie viele Sprints braucht das Team voraussichtlich noch? (auf ganze Sprints aufrunden)', angabe, loesung: x.anzahl, einheit: 'Sprints', erklaerung: `${rechnung}. ${x.backlog} / ${x.schnitt} = ${zahl(x.backlog / x.schnitt, 2)} → aufgerundet ${x.anzahl} Sprints.` };
    default: return { id: 'm7-gen-wochen', typ: 'zahl', frage: 'Wie viele Wochen dauert es voraussichtlich, bis das Backlog abgearbeitet ist? (ganze Sprints)', angabe, loesung: x.wochen, einheit: 'Wochen', erklaerung: `${rechnung}. ${x.backlog} / ${x.schnitt} → ${x.anzahl} Sprints × ${x.laenge} = ${x.wochen} Wochen.` };
  }
}
