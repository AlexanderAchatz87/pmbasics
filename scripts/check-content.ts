// Prüft die Kursinhalte auf typische Fehler. Aufruf: npm run check-content
import { INHALTE } from '../src/content/kurs';
import type { Aufgabe } from '../src/types';
import { veloWerte, zufallsRisiken, zufallsVelo } from '../src/lib/generatoren';

let fehler = 0;
const melde = (wo: string, text: string) => { fehler++; console.error(`✗ ${wo}: ${text}`); };

function pruefe(wo: string, a: Aufgabe) {
  switch (a.typ) {
    case 'mc':
      if (!(a.loesung >= 0 && a.loesung < a.optionen.length)) melde(wo, 'Lösungsindex außerhalb');
      if (new Set(a.optionen).size !== a.optionen.length) melde(wo, 'doppelte Optionen');
      break;
    case 'mehrfach':
      if (!a.loesungen.length || a.loesungen.some((l) => l < 0 || l >= a.optionen.length)) melde(wo, 'ungültige Lösungen');
      if (new Set(a.optionen).size !== a.optionen.length) melde(wo, 'doppelte Optionen');
      if (new Set(a.loesungen).size !== a.loesungen.length) melde(wo, 'doppelte Lösungen');
      break;
    case 'text':
      if (!a.loesungen.length) melde(wo, 'keine Lösung');
      break;
    case 'zahl':
      if (!Number.isFinite(a.loesung)) melde(wo, 'Lösung ist keine Zahl');
      break;
    case 'zuordnen':
      if (new Set(a.paare.map((p) => p[1])).size !== a.paare.length) melde(wo, 'rechte Seite nicht eindeutig');
      if (new Set(a.paare.map((p) => p[0])).size !== a.paare.length) melde(wo, 'linke Seite nicht eindeutig');
      break;
    case 'kategorien':
      if (a.elemente.some(([, k]) => k < 0 || k >= a.kategorien.length)) melde(wo, 'Kategorie außerhalb');
      if (new Set(a.elemente.map(([e]) => e)).size !== a.elemente.length) melde(wo, 'doppelte Elemente');
      a.kategorien.forEach((k, i) => { if (!a.elemente.some(([, x]) => x === i)) melde(wo, `Kategorie „${k}“ leer`); });
      break;
    case 'reihenfolge':
      if (a.elemente.length < 3) melde(wo, 'zu wenige Elemente');
      if (new Set(a.elemente).size !== a.elemente.length) melde(wo, 'doppelte Elemente');
      break;
  }
}

const alleIds = new Set<string>();
for (const m of Object.values(INHALTE)) {
  for (const a of m.uebungen) {
    if (alleIds.has(a.id)) melde(`Modul ${m.nummer}`, `Aufgaben-ID ${a.id} kommt in mehreren Modulen vor`);
    alleIds.add(a.id);
  }
}

for (const m of Object.values(INHALTE)) {
  const wo = `Modul ${m.nummer}`;
  const ids = new Set<string>();
  for (const a of m.uebungen) {
    if (ids.has(a.id)) melde(wo, `Aufgaben-ID ${a.id} doppelt`);
    ids.add(a.id);
    pruefe(`${wo} / ${a.id}`, a);
  }
  const begriffe = new Set(m.begriffe.map((b) => b.id));
  if (begriffe.size !== m.begriffe.length) melde(wo, 'Begriff-IDs doppelt');
  for (const e of m.entscheidungen) {
    if (e.optionen.filter((o) => o.bewertung === 'gut').length !== 1) melde(`${wo} / ${e.id}`, 'genau eine Option muss „gut“ sein');
  }
  // Tests mehrmals erzeugen: alle Aufgaben müssen gültig sein
  for (let i = 0; i < 200; i++) {
    const t = m.test();
    if (t.length !== 15) melde(wo, `Test hat ${t.length} statt 15 Aufgaben`);
    if (new Set(t.filter((a) => !a.id.includes('-gen-')).map((a) => a.id)).size !== t.filter((a) => !a.id.includes('-gen-')).length) melde(wo, 'Test enthält eine Aufgabe doppelt');
    if (m.werkzeuge.length === 0 && t.some((a) => a.id.includes('-gen-'))) melde(wo, 'Zufallsaufgabe ohne Rechentrainer');
    t.forEach((a) => pruefe(`${wo} / Test ${a.id}`, a));
  }
  console.log(`${wo}: ${m.abschnitte.length} Abschnitte, ${m.begriffe.length} Begriffe, ${m.uebungen.length} Übungen, ${m.entscheidungen.length} Entscheidungen`);
}
// Zufallsaufgaben der Module 6 und 7 auf Plausibilität prüfen
for (let i = 0; i < 2000; i++) {
  const r = zufallsRisiken();
  const sc = r.map((x) => x.w * x.a).sort((a, b) => b - a);
  if (sc[0] === sc[1] || r.some((x) => x.w < 1 || x.w > 3 || x.a < 1 || x.a > 3)) melde('Risiko-Generator', JSON.stringify(r));
  const v = zufallsVelo();
  if (!Number.isInteger(v.schnitt) || v.sprints.some((s) => s <= 0) || v.anzahl * v.schnitt < v.backlog || (v.anzahl - 1) * v.schnitt >= v.backlog) melde('Velocity-Generator', JSON.stringify(v));
}
const folie = veloWerte([21, 24, 27], 120, 2);
if (folie.schnitt !== 24 || folie.anzahl !== 5) melde('Velocity-Beispiel', 'Folie 70 stimmt nicht');

if (fehler) { console.error(`${fehler} Fehler gefunden`); process.exit(1); }
console.log('Alles in Ordnung.');
