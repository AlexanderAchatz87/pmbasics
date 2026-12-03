import { useMemo, useState } from 'react';
import { BEISPIEL, berechnen, kritisch, projektdauer, zufallsNetzplan, type Netzplan, type Zeiten } from '../../lib/netzplan';
import { evaWerte, zufallsEva, zufallsPert, type Eva, type Pert } from '../../lib/generatoren';
import { zahlLesen, zahl, euro } from '../../lib/zahlen';
import { NetzplanSvg } from '../grafiken/NetzplanSvg';
import { TabelleAnzeige } from '../aufgaben/Aufgaben';
import { evaTabelle } from '../../lib/generatoren';

type Status = 'leer' | 'richtig' | 'falsch';
const status = (eingabe: string | undefined, soll: number, tol = 0): Status => {
  const z = zahlLesen(eingabe ?? '');
  if (z === null) return 'leer';
  return Math.abs(z - soll) <= tol + 1e-9 ? 'richtig' : 'falsch';
};

// ---------------- Netzplan ----------------

const FELDER: (keyof Zeiten)[] = ['faz', 'fez', 'saz', 'sez', 'gp', 'fp'];

export function NetzplanTrainer({ onGeloest }: { onGeloest: () => void }) {
  const [plan, setPlan] = useState<Netzplan>(BEISPIEL);
  const [eingaben, setEingaben] = useState<Record<string, string>>({});
  const [geprueft, setGeprueft] = useState(false);
  const [loesung, setLoesung] = useState(false);
  const soll = useMemo(() => berechnen(plan), [plan]);
  const krit = kritisch(plan, soll);

  const neu = (p: Netzplan) => { setPlan(p); setEingaben({}); setGeprueft(false); setLoesung(false); };
  const st = (id: string, f: keyof Zeiten) => status(eingaben[id + f], soll[id][f]);
  const anzahl = plan.length * FELDER.length;
  const richtig = plan.reduce((a, v) => a + FELDER.filter((f) => st(v.id, f) === 'richtig').length, 0);
  const allesRichtig = richtig === anzahl;

  const pruefen = () => {
    setGeprueft(true);
    if (allesRichtig) onGeloest();
  };

  // Werte für die Grafik: Lösung oder die eigenen Eingaben
  const anzeige: Record<string, Partial<Zeiten>> = {};
  for (const v of plan) {
    anzeige[v.id] = {};
    for (const f of FELDER) {
      const z = loesung ? soll[v.id][f] : zahlLesen(eingaben[v.id + f] ?? '');
      if (z !== null && f !== 'fp') anzeige[v.id][f] = z;
    }
  }

  return (
    <div className="werkzeug">
      <div className="werkzeug-kopf">
        <p>
          {plan === BEISPIEL ? 'Beispiel aus der Vorlesung (Folie 32). ' : 'Zufällig erzeugter Netzplan. '}
          Berechnen Sie für jeden Vorgang die Zeitpunkte und Puffer. Zeiteinheit: Wochen, alle Vorgänge in Normalfolge.
        </p>
        <div className="knopf-gruppe">
          <button className="knopf" onClick={() => neu(zufallsNetzplan())}>Neuer Netzplan</button>
          {plan !== BEISPIEL && <button className="knopf" onClick={() => neu(BEISPIEL)}>Vorlesungsbeispiel</button>}
        </div>
      </div>

      <NetzplanSvg plan={plan} zeiten={anzeige} kritisch={loesung || (geprueft && allesRichtig) ? krit : []} />

      <details className="hilfe">
        <summary>Rechenregeln</summary>
        <ul>
          <li><strong>Vorwärts:</strong> FAZ = größter FEZ aller Vorgänger (Startvorgang: 0); FEZ = FAZ + Dauer</li>
          <li><strong>Rückwärts:</strong> SEZ = kleinster SAZ aller Nachfolger (Endvorgang: Projektende); SAZ = SEZ − Dauer</li>
          <li><strong>GP</strong> = SAZ − FAZ; <strong>FP</strong> = kleinster FAZ der Nachfolger − eigener FEZ</li>
        </ul>
      </details>

      <div className="tabelle-rahmen">
        <table className="tabelle netzplan-tabelle">
          <thead>
            <tr><th>Vorgang</th><th>D</th><th>Vorg.</th>{FELDER.map((f) => <th key={f}>{f.toUpperCase()}</th>)}</tr>
          </thead>
          <tbody>
            {plan.map((v) => (
              <tr key={v.id}>
                <td><strong>{v.id}</strong> <span className="np-name-zelle">{v.name}</span></td>
                <td>{v.dauer}</td>
                <td>{v.vor.join(', ') || '–'}</td>
                {FELDER.map((f) => {
                  const s = geprueft || loesung ? st(v.id, f) : 'leer';
                  return (
                    <td key={f}>
                      {loesung
                        ? <span className={'loesung-zahl ' + (s === 'richtig' ? 'richtig' : '')}>{soll[v.id][f]}</span>
                        : <input
                            className={'zelle ' + (geprueft ? s : '')} inputMode="numeric" aria-label={`${f.toUpperCase()} von ${v.id}`}
                            value={eingaben[v.id + f] ?? ''}
                            onChange={(e) => { setEingaben({ ...eingaben, [v.id + f]: e.target.value }); setGeprueft(false); }}
                          />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="knopf-reihe">
        {geprueft && !loesung && <span className={allesRichtig ? 'gut' : 'hinweis-text'}>{richtig} von {anzahl} Feldern richtig</span>}
        {!loesung && <button className="knopf" onClick={() => setLoesung(true)}>Lösung zeigen</button>}
        {loesung && <button className="knopf" onClick={() => setLoesung(false)}>Lösung ausblenden</button>}
        {!loesung && <button className="knopf primaer" onClick={pruefen}>Prüfen</button>}
      </div>
      {(loesung || (geprueft && allesRichtig)) && (
        <div className="rueckmeldung gut">
          <div>
            <strong>{allesRichtig ? 'Alles richtig!' : 'Lösung'}</strong>
            <div className="erklaerung">Projektdauer: <strong>{projektdauer(soll)} Wochen</strong>. Kritischer Pfad (GP = 0): <strong>{krit.join(' – ')}</strong>.</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------- Dreipunktschätzung ----------------

export function PertTrainer({ onGeloest }: { onGeloest: () => void }) {
  const [x, setX] = useState<Pert>(() => ({ paket: 'Beispiel aus der Vorlesung', einheit: 'Tage', o: 8, m: 12, p: 22, e: 13 }));
  const [wert, setWert] = useState('');
  const [geprueft, setGeprueft] = useState(false);
  const [serie, setSerie] = useState(0);
  const s = status(wert, x.e, 0.051);

  const pruefen = () => {
    setGeprueft(true);
    if (s === 'richtig') { setSerie((n) => n + 1); onGeloest(); } else setSerie(0);
  };
  const neu = () => { setX(zufallsPert()); setWert(''); setGeprueft(false); };

  return (
    <div className="werkzeug schmal">
      <p className="hinweis-text">Erwartungswert = (O + 4·M + P) / 6, auf eine Nachkommastelle gerundet.</p>
      <div className="aufgabe">
        <p className="frage">{x.paket}</p>
        <div className="pert-werte">
          <div><span>O</span><strong>{x.o}</strong><small>optimistisch</small></div>
          <div><span>M</span><strong>{x.m}</strong><small>wahrscheinlich</small></div>
          <div><span>P</span><strong>{x.p}</strong><small>pessimistisch</small></div>
        </div>
        <form className="eingabe-zeile" onSubmit={(e) => { e.preventDefault(); if (geprueft && s === 'richtig') neu(); else pruefen(); }}>
          <label className="feld-label">E =</label>
          <input className={'eingabe ' + (geprueft ? s : '')} inputMode="decimal" value={wert} onChange={(e) => { setWert(e.target.value); setGeprueft(false); }} placeholder="Erwartungswert" />
          <span className="einheit">{x.einheit}</span>
          <button className="knopf primaer">{geprueft && s === 'richtig' ? 'Nächste' : 'Prüfen'}</button>
        </form>
        {geprueft && (
          <div className={'rueckmeldung ' + (s === 'richtig' ? 'gut' : 'schlecht')}>
            <div>
              <strong>{s === 'richtig' ? 'Richtig!' : 'Noch nicht.'}</strong>
              <div className="erklaerung">({x.o} + 4·{x.m} + {x.p}) / 6 = {x.o + 4 * x.m + x.p} / 6 = <strong>{zahl(x.e, 1)} {x.einheit}</strong></div>
            </div>
          </div>
        )}
      </div>
      <div className="knopf-reihe">
        {serie > 1 && <span className="gut">{serie} richtig in Folge</span>}
        <button className="knopf" onClick={neu}>Neue Aufgabe</button>
      </div>
    </div>
  );
}

// ---------------- Earned Value ----------------

const EVA_FELDER: { k: 'cv' | 'sv' | 'cpi' | 'spi' | 'eac'; name: string; formel: string; tol: (x: Eva) => number; einheit: string }[] = [
  { k: 'cv', name: 'CV', formel: 'EV − AC', tol: () => 0, einheit: '€' },
  { k: 'sv', name: 'SV', formel: 'EV − PV', tol: () => 0, einheit: '€' },
  { k: 'cpi', name: 'CPI', formel: 'EV / AC', tol: () => 0.011, einheit: '' },
  { k: 'spi', name: 'SPI', formel: 'EV / PV', tol: () => 0.011, einheit: '' },
  { k: 'eac', name: 'EAC', formel: 'BAC / CPI', tol: (x) => x.eac * 0.01, einheit: '€' },
];

export function EvaTrainer({ onGeloest }: { onGeloest: () => void }) {
  const [x, setX] = useState<Eva>(() => evaWerte(180000, 60000, 48000, 54000));
  const [eingaben, setEingaben] = useState<Record<string, string>>({});
  const [kosten, setKosten] = useState('');
  const [termin, setTermin] = useState('');
  const [geprueft, setGeprueft] = useState(false);
  const [loesung, setLoesung] = useState(false);

  const st = (f: (typeof EVA_FELDER)[number]) => status(eingaben[f.k], x[f.k], f.tol(x));
  const kostenSoll = x.ev < x.ac ? 'teurer' : 'guenstiger';
  const terminSoll = x.ev < x.pv ? 'hinter' : 'vor';
  const allesRichtig = EVA_FELDER.every((f) => st(f) === 'richtig') && kosten === kostenSoll && termin === terminSoll;
  const neu = () => { setX(zufallsEva()); setEingaben({}); setKosten(''); setTermin(''); setGeprueft(false); setLoesung(false); };
  const pruefen = () => { setGeprueft(true); if (allesRichtig) onGeloest(); };
  const aendern = () => setGeprueft(false);

  return (
    <div className="werkzeug schmal">
      <div className="werkzeug-kopf">
        <p>{x.bac === 180000 && x.ev === 48000 ? 'Beispiel aus der Vorlesung (Folie 38).' : 'Neuer Projektstand.'} Berechnen Sie die Kennzahlen und deuten Sie das Ergebnis.</p>
        <button className="knopf" onClick={neu}>Neue Aufgabe</button>
      </div>
      <TabelleAnzeige t={evaTabelle(x)} klein />
      <div className="eva-felder">
        {EVA_FELDER.map((f) => {
          const s = st(f);
          return (
            <label key={f.k} className="eva-feld">
              <span className="feld-label"><strong>{f.name}</strong> = {f.formel}</span>
              <span className="eingabe-zeile">
                {loesung
                  ? <span className="loesung-zahl">{f.einheit === '€' ? euro(x[f.k]) : zahl(x[f.k], 2)}</span>
                  : <input className={'eingabe ' + (geprueft ? s : '')} inputMode="decimal" value={eingaben[f.k] ?? ''} onChange={(e) => { setEingaben({ ...eingaben, [f.k]: e.target.value }); aendern(); }} />}
                {f.einheit && !loesung && <span className="einheit">{f.einheit}</span>}
              </span>
            </label>
          );
        })}
      </div>
      <div className="deutung">
        <span>Das Projekt ist</span>
        <select value={kosten} className={geprueft ? (kosten === kostenSoll ? 'richtig' : 'falsch') : ''} onChange={(e) => { setKosten(e.target.value); aendern(); }}>
          <option value="">… bitte wählen</option><option value="teurer">teurer als geplant</option><option value="guenstiger">günstiger als geplant</option>
        </select>
        <span>und</span>
        <select value={termin} className={geprueft ? (termin === terminSoll ? 'richtig' : 'falsch') : ''} onChange={(e) => { setTermin(e.target.value); aendern(); }}>
          <option value="">… bitte wählen</option><option value="hinter">hinter dem Plan</option><option value="vor">vor dem Plan</option>
        </select>
      </div>
      <div className="knopf-reihe">
        {!loesung && <button className="knopf" onClick={() => setLoesung(true)}>Lösung zeigen</button>}
        {!loesung && <button className="knopf primaer" onClick={pruefen}>Prüfen</button>}
      </div>
      {(geprueft || loesung) && (
        <div className={'rueckmeldung ' + (allesRichtig || loesung ? 'gut' : 'schlecht')}>
          <div>
            <strong>{allesRichtig ? 'Alles richtig!' : loesung ? 'Lösung' : 'Noch nicht alles richtig – rot markierte Felder prüfen.'}</strong>
            {(allesRichtig || loesung) && (
              <div className="erklaerung">
                CPI = {zahl(x.ev)} / {zahl(x.ac)} = {zahl(x.cpi, 2)}, SPI = {zahl(x.ev)} / {zahl(x.pv)} = {zahl(x.spi, 2)}.
                Das Projekt ist {kostenSoll === 'teurer' ? 'teurer' : 'günstiger'} als geplant und {terminSoll} dem Plan.
                Prognose der Gesamtkosten: {euro(x.eac)} ({x.eac > x.bac ? `${euro(x.eac - x.bac)} über` : `${euro(x.bac - x.eac)} unter`} Budget).
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
