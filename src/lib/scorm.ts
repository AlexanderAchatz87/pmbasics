// Anbindung an ein Lernmanagementsystem über SCORM 1.2 (z. B. Moodle).
// Läuft die Seite außerhalb eines LMS, ist kein API-Objekt vorhanden und alle Funktionen tun nichts.

interface Scorm12 {
  LMSInitialize(a: ''): string;
  LMSFinish(a: ''): string;
  LMSGetValue(k: string): string;
  LMSSetValue(k: string, v: string): string;
  LMSCommit(a: ''): string;
  LMSGetLastError(): string;
}

function apiSuchen(): Scorm12 | null {
  const suche = (w: Window | null): Scorm12 | null => {
    for (let i = 0; w && i < 10; i++) {
      try {
        const api = (w as unknown as { API?: Scorm12 }).API;
        if (api) return api;
        if (w.parent === w) break;
        w = w.parent;
      } catch {
        break; // fremde Herkunft
      }
    }
    return null;
  };
  return suche(window) ?? suche(window.opener as Window | null);
}

let api: Scorm12 | null = null;
let aktiv = false;
let interaktion = 0;
let beginn = 0;

/** Dauer seit Beginn der Sitzung im SCORM-1.2-Format HHHH:MM:SS.SS. */
function sitzungsdauer() {
  const sek = Math.max(0, Math.round((Date.now() - beginn) / 1000));
  const zwei = (n: number) => String(n).padStart(2, '0');
  return `${zwei(Math.min(9999, Math.floor(sek / 3600)))}:${zwei(Math.floor(sek / 60) % 60)}:${zwei(sek % 60)}.00`;
}

export function scormStarten(): boolean {
  if (aktiv) return true; // React StrictMode ruft Initialisierungen doppelt auf
  api = apiSuchen();
  if (!api) return false;
  aktiv = api.LMSInitialize('') === 'true';
  if (aktiv) {
    beginn = Date.now();
    interaktion = Number(api.LMSGetValue('cmi.interactions._count')) || 0;
    if (api.LMSGetValue('cmi.core.lesson_status') === 'not attempted') api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
    api.LMSCommit('');
    window.addEventListener('pagehide', scormBeenden);
  }
  return aktiv;
}

export const imLms = () => aktiv;
export const scormLesen = (k: string) => (aktiv ? api!.LMSGetValue(k) : '');

export function scormSchreiben(werte: Record<string, string>) {
  if (!aktiv) return;
  for (const [k, v] of Object.entries(werte)) api!.LMSSetValue(k, v);
  api!.LMSSetValue('cmi.core.session_time', sitzungsdauer());
  api!.LMSCommit('');
}

/** Ergebnis einer Testaufgabe melden – erscheint in Moodle im SCORM-Bericht je Aufgabe. */
export function interaktionMelden(id: string, antwort: string, richtig: boolean) {
  if (!aktiv) return;
  const n = interaktion++;
  const p = `cmi.interactions.${n}.`;
  api!.LMSSetValue(p + 'id', id.replace(/[^\w.-]/g, '_').slice(0, 255));
  api!.LMSSetValue(p + 'type', 'fill-in');
  api!.LMSSetValue(p + 'student_response', antwort.slice(0, 255));
  api!.LMSSetValue(p + 'result', richtig ? 'correct' : 'wrong');
}

export function scormBeenden() {
  if (!aktiv) return;
  api!.LMSSetValue('cmi.core.session_time', sitzungsdauer());
  api!.LMSCommit('');
  api!.LMSFinish('');
  aktiv = false;
}
