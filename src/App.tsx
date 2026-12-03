import { useState } from 'react';
import { INHALTE } from './content/kurs';
import { useFortschritt } from './lib/fortschritt';
import { Start } from './components/Start';
import { Modul } from './components/Modul';
import { Glossar } from './components/Glossar';

type Ansicht = { seite: 'start' } | { seite: 'modul'; nummer: number } | { seite: 'glossar' };

export function App() {
  const { stand } = useFortschritt();
  const [ansicht, setAnsicht] = useState<Ansicht>({ seite: 'start' });
  const start = () => setAnsicht({ seite: 'start' });

  return (
    <div className="app">
      <header className="leiste">
        <button className="markenlogo" onClick={start}>
          <span className="logo" aria-hidden>PM</span>
          <span>PM Basics</span>
        </button>
        <nav className="navi">
          <button className={ansicht.seite !== 'glossar' ? 'aktiv' : ''} onClick={start}>Kurs</button>
          <button className={ansicht.seite === 'glossar' ? 'aktiv' : ''} onClick={() => setAnsicht({ seite: 'glossar' })}>Glossar</button>
        </nav>
        <div className="statistik"><span>{stand.p} Punkte</span></div>
      </header>
      <main className="hauptbereich">
        {ansicht.seite === 'start' && <Start oeffnen={(nummer) => setAnsicht({ seite: 'modul', nummer })} />}
        {ansicht.seite === 'modul' && <Modul key={ansicht.nummer} m={INHALTE[ansicht.nummer]} zurueck={start} />}
        {ansicht.seite === 'glossar' && <Glossar />}
      </main>
    </div>
  );
}
