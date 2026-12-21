import { useEffect, useRef, useState } from 'react';
import type { Abschnitt, Modul as ModulTyp, SchrittId, WerkzeugId } from '../types';
import { useFortschritt, BESTEHEN, VERSUCHE_FREI, WARTEZEIT_H, testFreigabe } from '../lib/fortschritt';
import { Text, inline } from '../lib/format';
import { auswahl } from '../lib/zufall';
import { Grafik } from './grafiken/Grafiken';
import { TabelleAnzeige } from './aufgaben/Aufgaben';
import { Ablauf } from './aufgaben/Ablauf';
import { Begriffe } from './Begriffe';
import { Entscheidungen } from './Simulation';
import { EvaTrainer, NetzplanTrainer, PertTrainer, RisikoTrainer, VelocityTrainer } from './werkzeuge/Werkzeuge';

export const SCHRITTE: { id: SchrittId; titel: string; info: string }[] = [
  { id: 'fall', titel: 'Ausgangslage', info: 'Der Fall PEAK 0,0' },
  { id: 'lernen', titel: 'Lernen', info: 'Inhalte kompakt' },
  { id: 'begriffe', titel: 'Begriffe', info: 'Lernkarten' },
  { id: 'ueben', titel: 'Üben', info: 'Wissen festigen' },
  { id: 'rechnen', titel: 'Rechentrainer', info: 'Mit Zufallsaufgaben' },
  { id: 'entscheiden', titel: 'Entscheiden', info: 'Fallsimulation' },
  { id: 'test', titel: 'Modultest', info: `Bestanden ab ${BESTEHEN} %` },
];

/** Schritte eines Moduls: Module ohne Rechenstoff haben keinen Rechentrainer. */
export const schritteFuer = (m: ModulTyp) => SCHRITTE.filter((s) => s.id !== 'rechnen' || m.werkzeuge.length > 0);

const WERKZEUGE: Record<WerkzeugId, string> = { netzplan: 'Netzplan', pert: 'Dreipunktschätzung', eva: 'Earned Value', risiko: 'Risikobewertung', velocity: 'Velocity und Prognose' };
const RUNDE = 10;

export function Modul({ m, zurueck }: { m: ModulTyp; zurueck: () => void }) {
  const f = useFortschritt();
  const ms = f.stand.m[m.nummer] ?? { s: [] };
  const schritte = schritteFuer(m);
  const [schritt, setSchritt] = useState<SchrittId>(() => schritte.find((s) => !ms.s.includes(s.id))?.id ?? 'fall');
  const inhalt = useRef<HTMLDivElement>(null);
  const navi = useRef<HTMLOListElement>(null);

  useEffect(() => {
    inhalt.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    navi.current?.querySelector('.aktiv')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [schritt]);

  const fertig = (s: SchrittId) => f.schrittFertig(m.nummer, s);
  const gehe = (s: SchrittId) => setSchritt(s);
  const nach = (s: SchrittId) => schritte[schritte.findIndex((x) => x.id === s) + 1]?.id;
  const fertigUndWeiter = (s: SchrittId) => { fertig(s); const n = nach(s); if (n) gehe(n); };

  return (
    <div className="modul">
      <aside className="schritte">
        <button className="zurueck" onClick={zurueck}>← Kursübersicht</button>
        <div className="modul-nr">Modul {m.nummer}</div>
        <h2 className="modul-titel">{m.titel}</h2>
        <ol ref={navi}>
          {schritte.map((s, i) => {
            const erledigt = ms.s.includes(s.id);
            return (
              <li key={s.id}>
                <button className={'schritt' + (schritt === s.id ? ' aktiv' : '') + (erledigt ? ' erledigt' : '')} onClick={() => gehe(s.id)}>
                  <span className="schritt-nr">{erledigt ? '✓' : i + 1}</span>
                  <span><span className="schritt-titel">{s.titel}</span><span className="schritt-info">{s.info}</span></span>
                </button>
              </li>
            );
          })}
        </ol>
        {ms.t !== undefined && <p className="bestwert">Bester Test: <strong className={ms.t >= BESTEHEN ? 'gut' : ''}>{ms.t} %</strong></p>}
      </aside>

      <div className="inhalt" ref={inhalt}>
        <div className="inhalt-innen">
          {schritt === 'fall' && (
            <>
              <p className="ueberzeile">Ausgangslage</p>
              <h1>{m.fall.titel}</h1>
              <div className="fall-karte">
                <Text text={m.fall.text} />
              </div>
              <h3>Ihre Aufgaben in diesem Modul</h3>
              <Text text={m.fall.auftrag} />
              <div className="lernziel"><strong>Lernergebnis:</strong> {m.lernergebnis}</div>
              <div className="knopf-reihe"><button className="knopf primaer" onClick={() => fertigUndWeiter('fall')}>Los geht’s</button></div>
            </>
          )}

          {schritt === 'lernen' && (
            <>
              <p className="ueberzeile">Lernen</p>
              <h1>{m.titel}</h1>
              <nav className="inhaltsverzeichnis">
                {m.abschnitte.map((a, i) => <a key={i} href={`#a${i}`} onClick={(e) => { e.preventDefault(); document.getElementById(`a${i}`)?.scrollIntoView({ behavior: 'smooth' }); }}>{a.titel}</a>)}
              </nav>
              {m.abschnitte.map((a, i) => <AbschnittAnzeige key={i} a={a} id={`a${i}`} />)}
              <div className="knopf-reihe"><button className="knopf primaer" onClick={() => fertigUndWeiter('lernen')}>Weiter zu den Begriffen</button></div>
            </>
          )}

          {schritt === 'begriffe' && (
            <>
              <p className="ueberzeile">Begriffe</p>
              <h1>{m.begriffe.length} Fachbegriffe</h1>
              <Begriffe
                begriffe={m.begriffe} gewusst={ms.b ?? []}
                onGewusst={(ids) => f.begriffeGewusst(m.nummer, ids)}
                onFertig={() => fertig('begriffe')} weiter={() => gehe('ueben')}
              />
            </>
          )}

          {schritt === 'ueben' && <Ueben m={m} onFertig={() => fertig('ueben')} weiter={() => gehe(nach('ueben')!)} />}

          {schritt === 'rechnen' && <Rechnen m={m} weiter={() => gehe('entscheiden')} />}

          {schritt === 'entscheiden' && (
            <>
              <p className="ueberzeile">Entscheiden</p>
              <h1>Fallsimulation: Sie leiten PEAK 0,0</h1>
              <Entscheidungen entscheidungen={m.entscheidungen} onFertig={() => fertig('entscheiden')} weiter={() => gehe('test')} />
            </>
          )}

          {schritt === 'test' && <Test m={m} zurueck={zurueck} gehe={gehe} />}
        </div>
      </div>
    </div>
  );
}

export function AbschnittAnzeige({ a, id }: { a: Abschnitt; id?: string }) {
  return (
    <section className="abschnitt" id={id}>
      <h2>{a.titel}{a.folien && <span className="folien">Folie {a.folien}</span>}</h2>
      {a.text && <Text text={a.text} />}
      {a.grafik && <Grafik id={a.grafik} />}
      {a.tabelle && <TabelleAnzeige t={a.tabelle} />}
      {a.fall && <div className="kasten fall"><strong>Im Fall PEAK 0,0:</strong> {inline(a.fall)}</div>}
      {a.merke && <div className="kasten merke"><strong>Merke:</strong> {inline(a.merke)}</div>}
    </section>
  );
}

function Ueben({ m, onFertig, weiter }: { m: ModulTyp; onFertig: () => void; weiter: () => void }) {
  const [runde, setRunde] = useState(0);
  const [aufgaben, setAufgaben] = useState(() => auswahl(m.uebungen, RUNDE));
  return (
    <>
      <p className="ueberzeile">Üben</p>
      <h1>Wissen festigen</h1>
      <p className="einleitung">
        Jede Runde stellt {RUNDE} Aufgaben aus einem Pool von {m.uebungen.length} zusammen. Falsch beantwortete Aufgaben kommen am Ende noch einmal.
      </p>
      <Ablauf
        key={runde} aufgaben={aufgaben} modus="training"
        onFertig={onFertig}
        onNeustart={() => { setAufgaben(auswahl(m.uebungen, RUNDE)); setRunde(runde + 1); }}
        weiter={{ text: m.werkzeuge.length ? 'Weiter zum Rechentrainer' : 'Weiter zur Fallsimulation', onClick: weiter }}
      />
    </>
  );
}

function Rechnen({ m, weiter }: { m: ModulTyp; weiter: () => void }) {
  const f = useFortschritt();
  const geloest = f.stand.m[m.nummer]?.w ?? [];
  const [w, setW] = useState<WerkzeugId>(m.werkzeuge.find((x) => !geloest.includes(x)) ?? m.werkzeuge[0]);
  const geloestMelden = () => f.werkzeugGeloest(m.nummer, w, m.werkzeuge);
  const alle = m.werkzeuge.every((x) => geloest.includes(x));
  return (
    <>
      <p className="ueberzeile">Rechentrainer</p>
      <h1>Rechnen wie in der Klausur</h1>
      <p className="einleitung">Jeder Trainer erzeugt beliebig viele neue Aufgaben. Lösen Sie jeden mindestens einmal vollständig.</p>
      <div className="reiter">
        {m.werkzeuge.map((x) => (
          <button key={x} className={w === x ? 'aktiv' : ''} onClick={() => setW(x)}>
            {geloest.includes(x) && <span className="haken">✓</span>}{WERKZEUGE[x]}
          </button>
        ))}
      </div>
      {w === 'netzplan' && <NetzplanTrainer onGeloest={geloestMelden} />}
      {w === 'pert' && <PertTrainer onGeloest={geloestMelden} />}
      {w === 'eva' && <EvaTrainer onGeloest={geloestMelden} />}
      {w === 'risiko' && <RisikoTrainer onGeloest={geloestMelden} />}
      {w === 'velocity' && <VelocityTrainer onGeloest={geloestMelden} />}
      {alle && <div className="knopf-reihe"><button className="knopf primaer" onClick={weiter}>Weiter zur Fallsimulation</button></div>}
    </>
  );
}

function Test({ m, zurueck, gehe }: { m: ModulTyp; zurueck: () => void; gehe: (s: SchrittId) => void }) {
  const f = useFortschritt();
  const [lauf, setLauf] = useState(0);
  const [aufgaben, setAufgaben] = useState<ReturnType<ModulTyp['test']> | null>(null);
  const ms = f.stand.m[m.nummer];
  const bester = ms?.t;
  const offen = schritteFuer(m).filter((s) => s.id !== 'test' && !ms?.s.includes(s.id));
  const { frei, ab } = testFreigabe(ms);
  const starten = () => { f.testBegonnen(m.nummer); setAufgaben(m.test()); setLauf(lauf + 1); };

  if (!aufgaben) {
    const datum = ab && new Date(ab * 60000).toLocaleString('de-AT', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
    return (
      <>
        <p className="ueberzeile">Modultest</p>
        <h1>Modul {m.nummer} abschließen</h1>
        <div className="fall-karte">
          <p>Der Test stellt <strong>15 Aufgaben</strong> zusammen – Wissensfragen und neu erzeugte Rechenaufgaben, wie in der Klausur.</p>
          <ul>
            <li>Bestanden ab <strong>{BESTEHEN} %</strong>. Gewertet wird Ihr bestes Ergebnis.</li>
            <li>Während des Tests gibt es keine Rückmeldung; am Ende sehen Sie nur Ihr Ergebnis, nicht die Lösungen.</li>
            <li>
              Ein Versuch zählt, sobald Sie den Test starten – auch wenn Sie ihn abbrechen.
              {' '}{VERSUCHE_FREI} Versuche sind frei{WARTEZEIT_H > 0 ? <>, danach ist ein neuer Versuch jeweils erst {WARTEZEIT_H} Stunden nach dem letzten möglich</> : null}.
            </li>
            <li>Taschenrechner und Notizzettel sind erlaubt. Bearbeiten Sie den Test selbstständig.</li>
          </ul>
          <p>
            Begonnene Versuche: <strong>{ms?.v ?? 0}</strong>
            {frei > 0 && <> · noch frei: <strong>{frei}</strong></>}
            {bester !== undefined && <> · bestes Ergebnis: <strong className={bester >= BESTEHEN ? 'gut' : ''}>{bester} %</strong></>}
          </p>
        </div>
        {offen.length > 0 ? (
          <div className="kasten merke">
            <strong>Der Test wird freigeschaltet, sobald Sie alle Schritte des Moduls bearbeitet haben.</strong> Noch offen:
            <div className="knopf-reihe links">
              {offen.map((s) => <button key={s.id} className="knopf" onClick={() => gehe(s.id)}>{s.titel}</button>)}
            </div>
          </div>
        ) : ab ? (
          <div className="kasten merke"><strong>Nächster Versuch ab {datum} Uhr.</strong> Nutzen Sie die Zeit, um die Inhalte und Übungen zu wiederholen.</div>
        ) : (
          <div className="knopf-reihe"><button className="knopf primaer" onClick={starten}>Test starten{frei === 1 ? ' (letzter freier Versuch)' : ''}</button></div>
        )}
      </>
    );
  }
  return (
    <>
      <p className="ueberzeile">Modultest</p>
      <h1>Modul {m.nummer}: {m.kurz}</h1>
      <Ablauf
        key={lauf} aufgaben={aufgaben} modus="test"
        onFertig={(r, g) => f.testErgebnis(m.nummer, Math.round((r / g) * 100))}
        onNeustart={() => setAufgaben(null)}
        weiter={{ text: 'Zur Kursübersicht', onClick: zurueck }}
      />
    </>
  );
}
