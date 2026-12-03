// Prüft die Kursinhalte auf typische Fehler. Aufruf: npm run check-content
import { INHALTE } from '../src/content/kurs';
import type { Aufgabe } from '../src/types';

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
      break;
    case 'text':
      if (!a.loesungen.length) melde(wo, 'keine Lösung');
      break;
    case 'zahl':
      if (!Number.isFinite(a.loesung)) melde(wo, 'Lösung ist keine Zahl');
      break;
    case 'zuordnen':
      if (new Set(a.paare.map((p) => p[1])).size !== a.paare.length) melde(wo, 'rechte Seite nicht eindeutig');
      break;
    case 'kategorien':
      if (a.elemente.some(([, k]) => k < 0 || k >= a.kategorien.length)) melde(wo, 'Kategorie außerhalb');
      break;
    case 'reihenfolge':
      if (a.elemente.length < 3) melde(wo, 'zu wenige Elemente');
      break;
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
    t.forEach((a) => pruefe(`${wo} / Test ${a.id}`, a));
  }
  console.log(`${wo}: ${m.abschnitte.length} Abschnitte, ${m.begriffe.length} Begriffe, ${m.uebungen.length} Übungen, ${m.entscheidungen.length} Entscheidungen`);
}
if (fehler) { console.error(`${fehler} Fehler gefunden`); process.exit(1); }
console.log('Alles in Ordnung.');
