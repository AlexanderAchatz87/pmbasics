import { useState } from 'react';
import type { Entscheidung, Wirkung } from '../types';
import { INHALTE, FALL } from '../content/kurs';
import { useFortschritt } from '../lib/fortschritt';
import { inline } from '../lib/format';
import { euro } from '../lib/zahlen';
import { TabelleAnzeige } from './aufgaben/Aufgaben';

const RESERVE = 8000;

/** Summe aller bisher getroffenen Entscheidungen über alle Module. */
export function useSimulation() {
  const { stand } = useFortschritt();
  const summe: Wirkung = { wochen: 0, kosten: 0, qualitaet: 0 };
  let anzahl = 0;
  for (const m of Object.values(INHALTE)) {
    for (const e of m.entscheidungen) {
      const wahl = stand.e[e.id];
      if (wahl === undefined) continue;
      const w = e.optionen[wahl].wirkung;
      summe.wochen += w.wochen; summe.kosten += w.kosten; summe.qualitaet += w.qualitaet;
      anzahl++;
    }
  }
  return { summe, anzahl };
}

function launchDatum(wochen: number) {
  const d = new Date(2027, 8, 1 + wochen * 7);
  return d.toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/** Drei Anzeigen: Termin, Budget, Qualität. */
export function SimAnzeige({ kompakt }: { kompakt?: boolean }) {
  const { summe, anzahl } = useSimulation();
  const qualitaet = Math.max(0, 100 + summe.qualitaet);
  const ueberReserve = summe.kosten - RESERVE;
  const terminStufe = summe.wochen === 0 ? 'gruen' : summe.wochen <= 1 ? 'gelb' : 'rot';
  const kostenStufe = summe.kosten <= RESERVE * 0.75 ? 'gruen' : summe.kosten <= RESERVE ? 'gelb' : 'rot';
  const qualStufe = qualitaet >= 95 ? 'gruen' : qualitaet >= 85 ? 'gelb' : 'rot';
  return (
    <div className={'sim' + (kompakt ? ' kompakt' : '')}>
      <div className={'sim-wert ' + terminStufe}>
        <span className="sim-titel">Launch</span>
        <strong>{launchDatum(summe.wochen)}</strong>
        <span>{summe.wochen === 0 ? 'im Plan' : `+${summe.wochen} ${summe.wochen === 1 ? 'Woche' : 'Wochen'}`}</span>
      </div>
      <div className={'sim-wert ' + kostenStufe}>
        <span className="sim-titel">Mehrkosten</span>
        <strong>{euro(summe.kosten)}</strong>
        <span>{ueberReserve > 0 ? `${euro(ueberReserve)} über der Reserve` : `Reserve: ${euro(RESERVE - summe.kosten)} frei`}</span>
      </div>
      <div className={'sim-wert ' + qualStufe}>
        <span className="sim-titel">Qualität</span>
        <strong>{qualitaet} %</strong>
        <span>{anzahl} {anzahl === 1 ? 'Entscheidung' : 'Entscheidungen'}</span>
      </div>
    </div>
  );
}

interface Props { entscheidungen: Entscheidung[]; onFertig: () => void; weiter: () => void }

export function Entscheidungen({ entscheidungen, onFertig, weiter }: Props) {
  const { stand, entscheiden, entscheidungenLoeschen } = useFortschritt();
  const offen = entscheidungen.find((e) => stand.e[e.id] === undefined);
  const erledigt = entscheidungen.filter((e) => stand.e[e.id] !== undefined);
  const [zuletzt, setZuletzt] = useState<string | null>(null);

  const waehlen = (e: Entscheidung, i: number) => {
    entscheiden(e.id, i);
    setZuletzt(e.id);
    if (entscheidungen.every((x) => x.id === e.id || stand.e[x.id] !== undefined)) onFertig();
  };

  return (
    <>
      <p className="einleitung">
        Sie sind Projektleitung von <strong>{FALL.name}</strong>. Ihre Entscheidungen wirken sich auf Termin, Budget und Qualität aus –
        über alle Module hinweg. Die Reserve beträgt {euro(RESERVE)}.
      </p>
      <SimAnzeige />

      {erledigt.map((e) => {
        const wahl = stand.e[e.id];
        const o = e.optionen[wahl];
        const beste = e.optionen.findIndex((x) => x.bewertung === 'gut');
        return (
          <details key={e.id} className="entscheidung erledigt" open={e.id === zuletzt || undefined}>
            <summary>
              <span className="zeitpunkt">{e.zeitpunkt}</span> {e.titel}
              <span className={'bewertung-marke ' + o.bewertung}>{o.bewertung === 'gut' ? 'gute Entscheidung' : o.bewertung === 'mittel' ? 'vertretbar' : 'ungünstig'}</span>
            </summary>
            <p>Ihre Wahl: <strong>{o.text}</strong></p>
            <p>{inline(o.rueckmeldung)}</p>
            {wahl !== beste && <p className="hinweis">Besser: <strong>{e.optionen[beste].text}</strong> – {e.optionen[beste].rueckmeldung}</p>}
          </details>
        );
      })}

      {offen && (
        <div className="entscheidung">
          <span className="zeitpunkt">{offen.zeitpunkt}</span>
          <h3>{offen.titel}</h3>
          <p>{inline(offen.situation)}</p>
          {offen.tabelle && <TabelleAnzeige t={offen.tabelle} klein />}
          <p className="frage">Wie entscheiden Sie?</p>
          <div className="optionen eine-spalte">
            {offen.optionen.map((o, i) => (
              <button key={i} className="option" onClick={() => waehlen(offen, i)}>
                <span className="taste">{String.fromCharCode(65 + i)}</span><span>{o.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {!offen && (
        <div className="knopf-reihe">
          <button className="knopf" onClick={() => entscheidungenLoeschen(entscheidungen.map((e) => e.id))}>Entscheidungen neu treffen</button>
          <button className="knopf primaer" onClick={weiter}>Weiter zum Abschlusstest</button>
        </div>
      )}
    </>
  );
}
