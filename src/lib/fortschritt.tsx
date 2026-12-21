import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ModulStand, SchrittId, Stand, WerkzeugId } from '../types';
import { scormLesen, scormSchreiben, scormStarten } from './scorm';
import { MODULE, verfuegbar } from '../content/kurs';

const SCHLUESSEL = 'pmbasics-stand';
export const BESTEHEN = 80;

/** Testversuche je Modul ohne Wartezeit; danach liegt zwischen zwei Versuchen die Wartezeit. */
export const VERSUCHE_FREI = 3;
/** Wartezeit in Stunden zwischen zwei Versuchen, sobald die freien Versuche verbraucht sind (0 = keine). */
export const WARTEZEIT_H = 24;

const minuten = () => Math.floor(Date.now() / 60000);

/** Ob der Modultest jetzt begonnen werden darf; sonst ab wann (Minuten seit 1970). Hängt von der Uhr des Geräts ab. */
export function testFreigabe(ms: ModulStand | undefined): { frei: number; ab: number | null } {
  const v = ms?.v ?? 0;
  const frei = Math.max(0, VERSUCHE_FREI - v);
  if (frei > 0 || !ms?.z) return { frei, ab: null };
  const ab = ms.z + WARTEZEIT_H * 60;
  return { frei, ab: ab > minuten() ? ab : null };
}

const leer = (): Stand => ({ v: 1, p: 0, m: {}, e: {} });

function laden(imLms: boolean): Stand {
  try {
    const roh = imLms ? scormLesen('cmi.suspend_data') : localStorage.getItem(SCHLUESSEL);
    if (roh) {
      const s = JSON.parse(roh) as Stand;
      if (s.v === 1) return { ...leer(), ...s };
    }
  } catch { /* beschädigt oder kein Speicher: neu beginnen */ }
  return leer();
}

function speichern(s: Stand, imLms: boolean) {
  const json = JSON.stringify(s);
  if (imLms) {
    const module = verfuegbar();
    const bestanden = module.filter((m) => (s.m[m.nummer]?.t ?? 0) >= BESTEHEN).length;
    const score = Math.round(module.reduce((a, m) => a + (s.m[m.nummer]?.t ?? 0), 0) / module.length);
    scormSchreiben({
      'cmi.suspend_data': json,
      'cmi.core.score.raw': String(score),
      'cmi.core.score.min': '0',
      'cmi.core.score.max': '100',
      'cmi.core.lesson_status': bestanden === MODULE.length ? 'passed' : 'incomplete',
    });
  } else {
    try { localStorage.setItem(SCHLUESSEL, json); } catch { /* privater Modus */ }
  }
}

interface Kontext {
  stand: Stand;
  imLms: boolean;
  punkte: (n: number) => void;
  schrittFertig: (modul: number, s: SchrittId) => void;
  testBegonnen: (modul: number) => void;
  testErgebnis: (modul: number, prozent: number) => void;
  begriffeGewusst: (modul: number, ids: string[]) => void;
  werkzeugGeloest: (modul: number, w: WerkzeugId, alle: WerkzeugId[]) => void;
  entscheiden: (id: string, option: number) => void;
  entscheidungenLoeschen: (ids: string[]) => void;
  zuruecksetzen: () => void;
}

const Ctx = createContext<Kontext | null>(null);

export function FortschrittProvider({ children }: { children: ReactNode }) {
  const [imLms] = useState(() => scormStarten());
  const [stand, setStand] = useState<Stand>(() => laden(imLms));
  const erst = useRef(true);

  useEffect(() => {
    if (erst.current) { erst.current = false; return; }
    speichern(stand, imLms);
  }, [stand, imLms]);

  const aendern = useCallback((f: (s: Stand) => Stand) => setStand(f), []);
  const modul = (s: Stand, n: number) => s.m[n] ?? { s: [] };

  const k: Kontext = {
    stand,
    imLms,
    punkte: (n) => aendern((s) => ({ ...s, p: s.p + n })),
    schrittFertig: (n, schritt) => aendern((s) => {
      const m = modul(s, n);
      if (m.s.includes(schritt)) return s;
      return { ...s, p: s.p + 10, m: { ...s.m, [n]: { ...m, s: [...m.s, schritt] } } };
    }),
    testBegonnen: (n) => aendern((s) => {
      const m = modul(s, n);
      return { ...s, m: { ...s.m, [n]: { ...m, v: (m.v ?? 0) + 1, z: minuten() } } };
    }),
    testErgebnis: (n, prozent) => aendern((s) => {
      const m = modul(s, n);
      const neuBestanden = prozent >= BESTEHEN && (m.t ?? 0) < BESTEHEN;
      const schritte = prozent >= BESTEHEN && !m.s.includes('test') ? [...m.s, 'test' as const] : m.s;
      return { ...s, p: s.p + (neuBestanden ? 50 : 0), m: { ...s.m, [n]: { ...m, s: schritte, t: Math.max(m.t ?? 0, prozent) } } };
    }),
    begriffeGewusst: (n, ids) => aendern((s) => {
      const m = modul(s, n);
      return { ...s, m: { ...s.m, [n]: { ...m, b: [...new Set([...(m.b ?? []), ...ids])] } } };
    }),
    werkzeugGeloest: (n, w, alle) => aendern((s) => {
      const m = modul(s, n);
      if (m.w?.includes(w)) return s;
      const geloest = [...(m.w ?? []), w];
      const fertig = alle.every((x) => geloest.includes(x)) && !m.s.includes('rechnen');
      return { ...s, p: s.p + 5 + (fertig ? 10 : 0), m: { ...s.m, [n]: { ...m, w: geloest, s: fertig ? [...m.s, 'rechnen'] : m.s } } };
    }),
    entscheiden: (id, option) => aendern((s) => (id in s.e ? s : { ...s, e: { ...s.e, [id]: option } })),
    entscheidungenLoeschen: (ids) => aendern((s) => {
      const e = { ...s.e };
      for (const id of ids) delete e[id];
      return { ...s, e };
    }),
    zuruecksetzen: () => aendern(() => leer()),
  };

  return <Ctx.Provider value={k}>{children}</Ctx.Provider>;
}

export function useFortschritt() {
  const k = useContext(Ctx);
  if (!k) throw new Error('FortschrittProvider fehlt');
  return k;
}
