import { useState } from 'react';
import { INHALTE } from '../content/kurs';
import { normalisieren } from '../lib/pruefen';

export function Glossar() {
  const [suche, setSuche] = useState('');
  const alle = Object.values(INHALTE)
    .flatMap((m) => m.begriffe.map((b) => ({ ...b, modul: m.nummer })))
    .sort((a, b) => a.begriff.localeCompare(b.begriff, 'de'));
  const s = normalisieren(suche);
  const treffer = s ? alle.filter((b) => normalisieren(`${b.begriff} ${b.erklaerung}`).includes(s)) : alle;

  return (
    <div className="seite schmal">
      <p className="ueberzeile">Glossar</p>
      <h1>Fachbegriffe von A bis Z</h1>
      <input className="eingabe suche" placeholder="Begriff suchen, z. B. Puffer oder CPI" value={suche} onChange={(e) => setSuche(e.target.value)} />
      <dl className="begriff-liste">
        {treffer.map((b) => (
          <div key={b.modul + b.id}>
            <dt>{b.begriff} <span className="modul-marke">Modul {b.modul}</span></dt>
            <dd>{b.erklaerung}{b.beispiel && <span className="beispiel"> Beispiel: {b.beispiel}</span>}</dd>
          </div>
        ))}
      </dl>
      {!treffer.length && <p className="hinweis-text">Kein Begriff gefunden.</p>}
    </div>
  );
}
