import type { Netzplan, Zeiten } from '../../lib/netzplan';
import { ebenen } from '../../lib/netzplan';

const B = 136, H = 84, SX = 56, SY = 26, RAND = 8;

interface Props {
  plan: Netzplan;
  /** Berechnete Zeiten; fehlt ein Wert, bleibt das Feld leer. */
  zeiten?: Partial<Record<string, Partial<Zeiten>>>;
  kritisch?: string[];
}

/** Vorgangsknotennetz: oben FAZ | FEZ, Mitte Vorgang und Dauer, unten SAZ | GP | SEZ. */
export function NetzplanSvg({ plan, zeiten = {}, kritisch = [] }: Props) {
  const e = ebenen(plan);
  const spalten: string[][] = [];
  for (const v of plan) (spalten[e[v.id]] ??= []).push(v.id);
  const maxZeilen = Math.max(...spalten.map((s) => s.length));
  const pos: Record<string, { x: number; y: number }> = {};
  spalten.forEach((s, c) => s.forEach((id, r) => {
    const versatz = ((maxZeilen - s.length) * (H + SY)) / 2;
    pos[id] = { x: RAND + c * (B + SX), y: RAND + versatz + r * (H + SY) };
  }));
  const w = RAND * 2 + spalten.length * B + (spalten.length - 1) * SX;
  const h = RAND * 2 + maxZeilen * H + (maxZeilen - 1) * SY;
  const wert = (id: string, k: keyof Zeiten) => zeiten[id]?.[k] ?? '';

  return (
    <div className="netzplan-rahmen">
      <svg className="netzplan" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label="Netzplan">
        <defs>
          <marker id="pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="np-pfeilspitze" />
          </marker>
        </defs>
        {plan.flatMap((v) => v.vor.map((p) => {
          const a = pos[p], b = pos[v.id];
          const x1 = a.x + B, y1 = a.y + H / 2, x2 = b.x - 2, y2 = b.y + H / 2;
          const mx = (x1 + x2) / 2;
          const krit = kritisch.includes(p) && kritisch.includes(v.id) && zeiten[p]?.fez === zeiten[v.id]?.faz;
          return <path key={p + v.id} d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`} className={'np-kante' + (krit ? ' kritisch' : '')} markerEnd="url(#pfeil)" />;
        }))}
        {plan.map((v) => {
          const { x, y } = pos[v.id];
          const krit = kritisch.includes(v.id);
          const z = H / 3;
          return (
            <g key={v.id} transform={`translate(${x},${y})`} className={'np-knoten' + (krit ? ' kritisch' : '')}>
              <rect width={B} height={H} rx="6" className="np-rahmen" />
              <line x1="0" y1={z} x2={B} y2={z} className="np-linie" />
              <line x1="0" y1={2 * z} x2={B} y2={2 * z} className="np-linie" />
              <line x1={B / 2} y1="0" x2={B / 2} y2={z} className="np-linie" />
              <line x1={B / 3} y1={2 * z} x2={B / 3} y2={H} className="np-linie" />
              <line x1={(2 * B) / 3} y1={2 * z} x2={(2 * B) / 3} y2={H} className="np-linie" />
              <text x={B / 4} y={z / 2} className="np-zahl">{wert(v.id, 'faz')}</text>
              <text x={(3 * B) / 4} y={z / 2} className="np-zahl">{wert(v.id, 'fez')}</text>
              <text x={8} y={z * 1.5} className="np-name" textAnchor="start">{v.id} {v.name.length > 13 ? v.name.slice(0, 12) + '.' : v.name}</text>
              <text x={B - 8} y={z * 1.5} className="np-dauer" textAnchor="end">{v.dauer}</text>
              <text x={B / 6} y={z * 2.5} className="np-zahl">{wert(v.id, 'saz')}</text>
              <text x={B / 2} y={z * 2.5} className="np-zahl np-gp">{wert(v.id, 'gp')}</text>
              <text x={(5 * B) / 6} y={z * 2.5} className="np-zahl">{wert(v.id, 'sez')}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Legende für den Knotenaufbau. */
export function KnotenSchema() {
  const z = H / 3;
  const t = (x: number, y: number, s: string, k = 'np-schema') => <text x={x} y={y} className={k}>{s}</text>;
  return (
    <div className="netzplan-rahmen zentriert">
      <svg className="netzplan" viewBox={`0 0 ${B * 2 + 20} ${H * 2 + 20}`} width={B * 2 + 20} height={H * 2 + 20} role="img" aria-label="Aufbau eines Vorgangsknotens">
        <g transform="translate(10,10) scale(2)" className="np-knoten">
          <rect width={B} height={H} rx="6" className="np-rahmen" />
          <line x1="0" y1={z} x2={B} y2={z} className="np-linie" />
          <line x1="0" y1={2 * z} x2={B} y2={2 * z} className="np-linie" />
          <line x1={B / 2} y1="0" x2={B / 2} y2={z} className="np-linie" />
          <line x1={B / 3} y1={2 * z} x2={B / 3} y2={H} className="np-linie" />
          <line x1={(2 * B) / 3} y1={2 * z} x2={(2 * B) / 3} y2={H} className="np-linie" />
          {t(B / 4, z / 2, 'FAZ')}{t((3 * B) / 4, z / 2, 'FEZ')}
          <text x={8} y={z * 1.5} className="np-schema" textAnchor="start">Nr. Vorgang</text>
          <text x={B - 8} y={z * 1.5} className="np-schema" textAnchor="end">Dauer</text>
          {t(B / 6, z * 2.5, 'SAZ')}{t(B / 2, z * 2.5, 'GP')}{t((5 * B) / 6, z * 2.5, 'SEZ')}
        </g>
      </svg>
    </div>
  );
}
