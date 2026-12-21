import type { GrafikId } from '../../types';
import { BEISPIEL, berechnen, kritisch } from '../../lib/netzplan';
import { KnotenSchema, NetzplanSvg } from './NetzplanSvg';
import { WeitereGrafik } from './Weitere';

export function Grafik({ id }: { id: GrafikId }) {
  switch (id) {
    case 'planungslogik': return <Planungslogik />;
    case 'psp': return <Psp />;
    case 'anordnung': return <Anordnung />;
    case 'netzplan-knoten': return <KnotenSchema />;
    case 'netzplan-beispiel': {
      const z = berechnen(BEISPIEL);
      return <NetzplanSvg plan={BEISPIEL} zeiten={z} kritisch={kritisch(BEISPIEL, z)} />;
    }
    case 'gantt': return <Gantt />;
    case 'regelkreis': return <Regelkreis />;
    case 'ampel': return <Ampel />;
    case 'eva': return <Eva />;
    default: return <WeitereGrafik id={id} />;
  }
}

function Planungslogik() {
  const schritte = [
    ['Projektstruktur', 'PSP', 'WAS'], ['Ablauf', 'Vorgänge und Abhängigkeiten', 'WANN'], ['Termine', 'Netzplan und Gantt', 'WIE LANGE'],
    ['Ressourcen', 'Personal und Sachmittel', 'WER'], ['Kosten', 'Budget und Finanzplan', 'WIE VIEL'],
  ];
  return (
    <ol className="prozess">
      {schritte.map(([t, u, f], i) => (
        <li key={i}><span className="prozess-nr">{i + 1}</span><strong>{t}</strong><span>{u}</span><em>{f}</em></li>
      ))}
    </ol>
  );
}

const PSP: [string, string[]][] = [
  ['1 Projektmanagement', ['1.1 Projektplan', '1.2 Controlling', '1.3 Abschluss']],
  ['2 Produkt', ['2.1 Rezeptur', '2.2 Pilotserie', '2.3 Serienfertigung']],
  ['3 Vertrieb', ['3.1 Handelsgespräche', '3.2 Listung', '3.3 Logistik']],
  ['4 Kommunikation', ['4.1 Markenauftritt', '4.2 Kampagne', '4.3 Social Media']],
  ['5 Launch-Event', ['5.1 Location', '5.2 Programm', '5.3 PR']],
];

function Psp() {
  return (
    <div className="psp" role="img" aria-label="Projektstrukturplan PEAK 0,0">
      <div className="psp-wurzel">PEAK 0,0 – Produktlaunch</div>
      <div className="psp-ebene">
        {PSP.map(([tp, aps]) => (
          <div key={tp} className="psp-ast">
            <div className="psp-tp">{tp}</div>
            {aps.map((ap) => <div key={ap} className="psp-ap">{ap}</div>)}
          </div>
        ))}
      </div>
      <div className="psp-legende"><span className="psp-tp">Teilprojekt</span><span className="psp-ap">Arbeitspaket</span></div>
    </div>
  );
}

function Anordnung() {
  // Balken A (oben) und B (unten); Pfeil zeigt die Bezugspunkte.
  const arten: { name: string; text: string; a: [number, number]; b: [number, number]; von: number; nach: number }[] = [
    { name: 'Normalfolge (EA)', text: 'B beginnt, wenn A beendet ist', a: [10, 90], b: [90, 170], von: 90, nach: 90 },
    { name: 'Anfangsfolge (AA)', text: 'B beginnt, wenn A begonnen hat', a: [10, 110], b: [10, 130], von: 10, nach: 10 },
    { name: 'Endfolge (EE)', text: 'B endet, wenn A endet', a: [30, 170], b: [90, 170], von: 170, nach: 170 },
    { name: 'Sprungfolge (AE)', text: 'B endet, wenn A beginnt', a: [100, 170], b: [20, 100], von: 100, nach: 100 },
  ];
  return (
    <div className="anordnung">
      {arten.map((x) => (
        <figure key={x.name}>
          <svg viewBox="0 0 180 72" role="img" aria-label={x.name}>
            <rect x={x.a[0]} y="8" width={x.a[1] - x.a[0]} height="18" rx="3" className="balken-a" />
            <text x={x.a[0] + 6} y="21" className="balken-text">A</text>
            <rect x={x.b[0]} y="46" width={x.b[1] - x.b[0]} height="18" rx="3" className="balken-b" />
            <text x={x.b[0] + 6} y="59" className="balken-text">B</text>
            <line x1={x.von} y1="26" x2={x.nach} y2="44" className="bezug" markerEnd="url(#pfeil-a)" />
            <defs><marker id="pfeil-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" className="bezug-spitze" /></marker></defs>
          </svg>
          <figcaption><strong>{x.name}</strong><span>{x.text}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Gantt() {
  const monate = ['Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep'];
  // Vereinfachte Darstellung; Werte in Monaten ab 1. März
  const zeilen: [string, number, number][] = [
    ['Konzept und Briefing', 0, 0.75], ['Rezeptur, Pilotserie', 0.75, 3.5], ['Verpackung und Design', 0.75, 2.75],
    ['Handelsgespräche, Listung', 2, 4.5], ['Kampagnenentwicklung', 2.5, 5.5], ['Serienproduktion', 4, 6], ['Launch-Event', 5, 6],
  ];
  const L = 170, W = 420, ZH = 30, monat = W / 7;
  return (
    <div className="netzplan-rahmen">
      <svg className="gantt" viewBox={`0 0 ${L + W + 10} ${zeilen.length * ZH + 40}`} width={L + W + 10} height={zeilen.length * ZH + 40} role="img" aria-label="Gantt-Diagramm PEAK 0,0">
        {monate.map((m, i) => (
          <g key={m}>
            <line x1={L + i * monat} y1="20" x2={L + i * monat} y2={zeilen.length * ZH + 24} className="gantt-raster" />
            <text x={L + i * monat + monat / 2} y="14" className="gantt-monat">{m}</text>
          </g>
        ))}
        {zeilen.map(([t, a, e], i) => (
          <g key={t}>
            <text x="0" y={34 + i * ZH} className="gantt-text">{t}</text>
            <rect x={L + a * monat} y={22 + i * ZH} width={(e - a) * monat} height={ZH - 12} rx="4" className="gantt-balken" />
          </g>
        ))}
        <path d={`M${L + 6 * monat},${zeilen.length * ZH + 26} l7,7 l-7,7 l-7,-7 z`} className="gantt-meilenstein" transform="translate(0,-14)" />
        <text x={L + 6 * monat + 10} y={zeilen.length * ZH + 22} className="gantt-text klein">Launch 01.09.</text>
      </svg>
      <p className="bildnotiz">Vereinfachte Darstellung nach Folie 34.</p>
    </div>
  );
}

function Regelkreis() {
  const s = [['Planen', 'Soll-Werte festlegen'], ['Messen', 'Ist-Werte erfassen'], ['Vergleichen', 'Soll-Ist-Abweichung'], ['Steuern', 'Maßnahmen setzen']];
  return (
    <div className="regelkreis" role="img" aria-label="Regelkreis Planen, Messen, Vergleichen, Steuern">
      {s.map(([t, u], i) => (
        <div key={t} className={`rk rk-${i}`}><strong>{t}</strong><span>{u}</span></div>
      ))}
      <div className="rk-mitte">↻</div>
    </div>
  );
}

function Ampel() {
  return (
    <div className="ampel-liste">
      <div><span className="ampel gruen" /> <strong>Grün</strong> – im Plan</div>
      <div><span className="ampel gelb" /> <strong>Gelb</strong> – Abweichung, Maßnahme geplant</div>
      <div><span className="ampel rot" /> <strong>Rot</strong> – Eskalation an den Auftraggeber</div>
    </div>
  );
}

function Eva() {
  // PEAK 0,0: Laufzeit 6 Monate, BAC 180.000 €, Stichtag nach 3 Monaten
  const X = (m: number) => 50 + m * 70, Y = (v: number) => 230 - v / 1000;
  const pv = [0, 12, 30, 60, 105, 150, 180];
  const kurve = pv.map((v, m) => `${m ? 'L' : 'M'}${X(m)},${Y(v * 1000)}`).join(' ');
  return (
    <div className="netzplan-rahmen">
      <svg className="eva" viewBox="0 0 520 260" width="520" height="260" role="img" aria-label="Earned-Value-Diagramm">
        {[0, 60, 120, 180].map((v) => (
          <g key={v}>
            <line x1="50" x2="480" y1={Y(v * 1000)} y2={Y(v * 1000)} className="gantt-raster" />
            <text x="44" y={Y(v * 1000) + 4} className="eva-achse" textAnchor="end">{v}k</text>
          </g>
        ))}
        {['Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep'].map((m, i) => <text key={m} x={X(i)} y="250" className="eva-achse" textAnchor="middle">{m}</text>)}
        <line x1={X(3)} x2={X(3)} y1="40" y2="232" className="eva-stichtag" />
        <text x={X(3) + 4} y="48" className="eva-achse">Stichtag</text>
        <path d={kurve} className="eva-pv" />
        <path d={`M${X(0)},${Y(0)} L${X(1)},${Y(9000)} L${X(2)},${Y(24000)} L${X(3)},${Y(48000)}`} className="eva-ev" />
        <path d={`M${X(0)},${Y(0)} L${X(1)},${Y(11000)} L${X(2)},${Y(28000)} L${X(3)},${Y(54000)}`} className="eva-ac" />
        <text x={X(6) - 4} y={Y(180000) - 8} className="eva-label pv" textAnchor="end">BAC 180k</text>
      </svg>
      <div className="eva-legende">
        <span className="pv"><i />PV (Plan) 60.000 €</span>
        <span className="ac"><i />AC (Ist-Kosten) 54.000 €</span>
        <span className="ev"><i />EV (Fertigstellungswert) 48.000 €</span>
      </div>
      <p className="bildnotiz">PV = geplante Kostensummenlinie (S-Kurve). Am Stichtag liegt EV unter PV (hinter dem Plan) und unter AC (teurer als geplant).</p>
    </div>
  );
}
