import { useEffect, useState } from 'react';
import type { Begriff } from '../types';
import { mischen } from '../lib/zufall';

interface Props {
  begriffe: Begriff[];
  gewusst: string[];
  onGewusst: (ids: string[]) => void;
  onFertig: () => void;
  weiter: () => void;
}

/** Lernkarten: Begriff → Erklärung. Nicht gewusste Karten kommen später in derselben Runde wieder. */
export function Begriffe({ begriffe, gewusst, onGewusst, onFertig, weiter }: Props) {
  const [modus, setModus] = useState<'karten' | 'liste'>('karten');
  const [stapel, setStapel] = useState(() => mischen(begriffe));
  const [offen, setOffen] = useState(false);
  const [runde, setRunde] = useState<string[]>([]);
  const karte = stapel[0];

  const bewerten = (ok: boolean) => {
    setOffen(false);
    if (ok) {
      setRunde((r) => [...r, karte.id]);
      onGewusst([karte.id]);
      if (stapel.length === 1) onFertig();
      setStapel(stapel.slice(1));
    } else {
      // 3 Karten später noch einmal
      const rest = stapel.slice(1);
      setStapel([...rest.slice(0, 3), karte, ...rest.slice(3)]);
    }
  };

  useEffect(() => {
    if (modus !== 'karten' || !karte) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === ' ' && !offen) { e.preventDefault(); setOffen(true); }
      else if (offen && (e.key === 'ArrowRight' || e.key === 'j')) bewerten(true);
      else if (offen && (e.key === 'ArrowLeft' || e.key === 'n')) bewerten(false);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  return (
    <>
      <div className="umschalter">
        <button className={modus === 'karten' ? 'aktiv' : ''} onClick={() => setModus('karten')}>Lernkarten</button>
        <button className={modus === 'liste' ? 'aktiv' : ''} onClick={() => setModus('liste')}>Liste</button>
      </div>

      {modus === 'liste' && (
        <dl className="begriff-liste">
          {begriffe.map((b) => (
            <div key={b.id} className={gewusst.includes(b.id) ? 'gewusst' : ''}>
              <dt>{b.begriff}</dt>
              <dd>{b.erklaerung}{b.beispiel && <span className="beispiel"> Beispiel: {b.beispiel}</span>}</dd>
            </div>
          ))}
        </dl>
      )}

      {modus === 'karten' && karte && (
        <>
          <div className="lernkarte" onClick={() => !offen && setOffen(true)}>
            <span className="karten-zaehler">{runde.length} / {begriffe.length} gewusst</span>
            <div className="karte-begriff">{karte.begriff}</div>
            {offen ? (
              <div className="karte-rueckseite">
                <p>{karte.erklaerung}</p>
                {karte.beispiel && <p className="beispiel">Beispiel: {karte.beispiel}</p>}
              </div>
            ) : (
              <button className="knopf aufdecken" onClick={() => setOffen(true)}>Erklärung zeigen <span className="kbd">Leertaste</span></button>
            )}
          </div>
          {offen && (
            <div className="bewertung">
              <button className="knopf note-0" onClick={() => bewerten(false)}>Noch nicht <span className="kbd">←</span></button>
              <button className="knopf note-2" onClick={() => bewerten(true)}>Gewusst <span className="kbd">→</span></button>
            </div>
          )}
          <p className="hinweis-text zentriert">Überlegen Sie zuerst selbst, was der Begriff bedeutet, und decken Sie dann auf.</p>
        </>
      )}

      {modus === 'karten' && !karte && (
        <div className="ergebnis">
          <div className="ergebnis-zahl">✓</div>
          <p>Alle {begriffe.length} Begriffe durchgearbeitet.</p>
          <div className="knopf-reihe">
            <button className="knopf" onClick={() => { setStapel(mischen(begriffe)); setRunde([]); }}>Noch eine Runde</button>
            <button className="knopf primaer" onClick={weiter}>Weiter zu den Übungen</button>
          </div>
        </div>
      )}
    </>
  );
}
