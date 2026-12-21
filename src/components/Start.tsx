import { MODULE, INHALTE, FALL } from '../content/kurs';
import { useFortschritt, BESTEHEN } from '../lib/fortschritt';
import { euro } from '../lib/zahlen';
import { schritteFuer } from './Modul';
import { SimAnzeige } from './Simulation';

export function Start({ oeffnen }: { oeffnen: (n: number) => void }) {
  const { stand, zuruecksetzen, imLms } = useFortschritt();
  const bestanden = MODULE.filter((m) => (stand.m[m.nummer]?.t ?? 0) >= BESTEHEN).length;
  const etappen = ['Klassisch', 'Absichern', 'Agil'] as const;
  const etappenText = { Klassisch: 'Projekte verstehen, aufsetzen und planen', Absichern: 'Führung, Qualität, Risiken und Stakeholder', Agil: 'Agile Zugänge, Scrum und typische Herausforderungen' };

  return (
    <div className="seite">
      <section className="held">
        <div>
          <p className="ueberzeile">Grundlagen des Projektmanagements</p>
          <h1>Projektmanagement lernen – am Fall eines echten Produktlaunchs</h1>
          <p className="einleitung">
            Sieben Module begleiten die Lehrveranstaltung: kompakte Inhalte, Fachbegriffe, Übungen, Rechentrainer mit
            immer neuen Aufgaben und eine Fallsimulation, in der Sie selbst Projektleitung sind.
          </p>
        </div>
        <div className="held-karten">
          <div className="kennzahl"><span>{bestanden} / {MODULE.length}</span> Module bestanden</div>
          <div className="kennzahl"><span>{stand.p}</span> Punkte</div>
        </div>
      </section>

      <section className="fall-ueberblick">
        <div>
          <p className="ueberzeile">Der rote Faden</p>
          <h2>{FALL.name} – zuckerfreies Sportgetränk</h2>
          <dl className="fakten">
            <div><dt>Auftraggeber</dt><dd>{FALL.auftraggeber}</dd></div>
            <div><dt>Rahmen</dt><dd>Start {FALL.start}, Launch {FALL.launch}, Budget {euro(FALL.budget)}</dd></div>
            <div><dt>Ziele</dt><dd>{FALL.ziele}</dd></div>
            <div><dt>Team</dt><dd>{FALL.team}</dd></div>
          </dl>
        </div>
        <div>
          <p className="ueberzeile">Ihr Projekt in der Simulation</p>
          <SimAnzeige kompakt />
        </div>
      </section>

      {etappen.map((e) => (
        <section key={e} className="etappe">
          <h2>{e}</h2>
          <p className="etappe-text">{etappenText[e]}</p>
          <div className="modul-gitter">
            {MODULE.filter((m) => m.etappe === e).map((m) => {
              const da = !!INHALTE[m.nummer];
              const ms = stand.m[m.nummer];
              const anteil = da && ms ? ms.s.length / schritteFuer(INHALTE[m.nummer]).length : 0;
              const ok = (ms?.t ?? 0) >= BESTEHEN;
              return (
                <button key={m.nummer} className={'modul-kachel' + (da ? '' : ' bald') + (ok ? ' bestanden' : '')} disabled={!da} onClick={() => oeffnen(m.nummer)}>
                  <span className="nummer">{m.nummer}</span>
                  <span className="kachel-titel">{m.titel}</span>
                  <span className="kachel-themen">{m.themen}</span>
                  <span className="kachel-status">
                    {!da ? 'in Vorbereitung' : ok ? `✓ bestanden (${ms!.t} %)` : anteil ? `${Math.round(anteil * 100)} % bearbeitet` : 'Starten →'}
                  </span>
                  {da && <span className="kachel-balken"><span style={{ width: `${anteil * 100}%` }} /></span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <footer className="fusszeile">
        <p>
          {imLms
            ? 'Ihr Lernstand wird in der Lernplattform gespeichert.'
            : 'Ihr Lernstand wird nur in diesem Browser auf diesem Gerät gespeichert.'}
          {' '}Abschlusszertifikat: nach Bestehen aller sieben Modultests.
        </p>
        {!imLms && (
          <button className="link-knopf" onClick={() => { if (confirm('Gesamten Lernstand löschen?')) zuruecksetzen(); }}>Lernstand zurücksetzen</button>
        )}
      </footer>
    </div>
  );
}
