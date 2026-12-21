// Grafiken der Module 1, 2 und 4–7. Die Inhalte folgen den Vorlesungsfolien.
import type { CSSProperties, ReactNode } from 'react';
import type { GrafikId, Risiko } from '../../types';

// ---------- Bausteine ----------

/** Schritte nebeneinander mit Pfeilen (auf dem Handy untereinander). */
function Prozess({ schritte, label }: { schritte: [string, string, string?][]; label: string }) {
  return (
    <ol className="prozess" style={{ '--spalten': schritte.length } as CSSProperties} aria-label={label}>
      {schritte.map(([t, u, e], i) => (
        <li key={i}><span className="prozess-nr">{i + 1}</span><strong>{t}</strong><span>{u}</span>{e && <em>{e}</em>}</li>
      ))}
    </ol>
  );
}

interface Karte { titel: string; text: ReactNode; zusatz?: ReactNode; marke?: string; ton?: 'akzent' | 'orange' | 'gut' | 'gelb' | 'schlecht' }

/** Karten im Raster. */
function Karten({ karten, spalten, label }: { karten: Karte[]; spalten: number; label: string }) {
  return (
    <div className="karten" style={{ '--spalten': spalten } as CSSProperties} role="list" aria-label={label}>
      {karten.map((k) => (
        <div key={k.titel} className={'karte-g' + (k.ton ? ' ton-' + k.ton : '')} role="listitem">
          {k.marke && <span className="karte-marke">{k.marke}</span>}
          <strong>{k.titel}</strong>
          <span>{k.text}</span>
          {k.zusatz && <em>{k.zusatz}</em>}
        </div>
      ))}
    </div>
  );
}

/** Vier Schritte im Kreis (wie der Controlling-Regelkreis). */
function Kreis({ s, mitte, label }: { s: [string, string][]; mitte: string; label: string }) {
  return (
    <div className="regelkreis" role="img" aria-label={label}>
      {s.map(([t, u], i) => <div key={t} className={`rk rk-${i}`}><strong>{t}</strong><span>{u}</span></div>)}
      <div className="rk-mitte">{mitte}</div>
    </div>
  );
}

export function WeitereGrafik({ id }: { id: GrafikId }) {
  switch (id) {
    // ---------- Modul 1 ----------
    case 'merkmale':
      return <Karten label="Sechs Projektmerkmale" spalten={3} karten={[
        { titel: 'Einmaligkeit', text: 'Kein Routinevorgang, das Vorhaben gab es in dieser Form noch nicht' },
        { titel: 'Zeitliche Befristung', text: 'Klarer Start und festes Ende, z. B. Launch am 01.09.' },
        { titel: 'Begrenzte Ressourcen', text: 'Budget, Personal und Know-how sind knapp' },
        { titel: 'Komplexität', text: 'Viele Beteiligte, Abhängigkeiten und Schnittstellen' },
        { titel: 'Risiko und Unsicherheit', text: 'Ausgang offen, Planung beruht auf Annahmen' },
        { titel: 'Eigene Organisation', text: 'Projektteam mit Rollen, abteilungsübergreifend' },
      ]} />;
    case 'dreieck': return <Dreieck />;
    case 'pm-felder':
      return <Karten label="Aufgabenfelder des Projektmanagements" spalten={5} karten={[
        { titel: 'Planen', text: 'Ziele, Struktur, Termine, Kosten' },
        { titel: 'Organisieren', text: 'Rollen, Teams, Kommunikation' },
        { titel: 'Führen', text: 'Team, Konflikte, Motivation' },
        { titel: 'Steuern', text: 'Controlling, Risiken, Änderungen' },
        { titel: 'Absichern', text: 'Qualität, Risiko, Stakeholder' },
      ]} />;
    case 'icb4':
      return <Karten label="IPMA ICB4: drei Kompetenzbereiche" spalten={3} karten={[
        { titel: 'Perspective', marke: '5 Elemente', text: 'Kontext des Projekts: Strategie, Governance, Kultur, Macht und Interessen' },
        { titel: 'People', marke: '10 Elemente', text: 'Persönliche und soziale Kompetenzen: Selbstreflexion, Führung, Teamarbeit, Konflikte, Verhandlung' },
        { titel: 'Practice', marke: '14 Elemente', text: 'Technische Methoden: Planung, Termine, Ressourcen, Risiko, Qualität, Stakeholder' },
      ]} />;

    // ---------- Modul 2 ----------
    case 'lebenszyklus':
      return <Prozess label="Projektlebenszyklus" schritte={[
        ['Projektstart', 'Auftrag, Ziele, Umfeld, Team', 'Projektauftrag'],
        ['Projektplanung', 'Struktur, Termine, Kosten, Risiken', 'Projektplan'],
        ['Durchführung und Controlling', 'Umsetzen, steuern, berichten', 'Statusberichte'],
        ['Projektabschluss', 'Abnahme, Lessons Learned, Auflösung', 'Abschlussbericht'],
      ]} />;
    case 'smart':
      return <div className="smart" role="list" aria-label="SMART-Kriterien">
        {[['S', 'Spezifisch', 'Eindeutig und konkret'], ['M', 'Messbar', 'Mit Kennzahl, Zielwert'], ['A', 'Attraktiv / akzeptiert', 'Vom Team getragen'], ['R', 'Realistisch', 'Erreichbar mit den Ressourcen'], ['T', 'Terminiert', 'Mit Frist']].map(([b, t, u]) => (
          <div key={b} role="listitem"><span className="smart-b">{b}</span><strong>{t}</strong><span>{u}</span></div>
        ))}
      </div>;
    case 'meilensteine':
      return <div className="meilensteine" role="list" aria-label="Meilensteine PEAK 0,0">
        {[['M1', 'Projektauftrag freigegeben'], ['M2', 'Rezeptur freigegeben'], ['M3', 'Listung in 2 Ketten'], ['M4', 'Serienproduktion bereit'], ['M5', 'Launch 01.09.']].map(([m, t]) => (
          <div key={m} role="listitem"><span className="raute" aria-hidden /><strong>{m}</strong><span>{t}</span></div>
        ))}
      </div>;
    case 'organigramm': return <Organigramm />;
    case 'orgformen':
      return <Karten label="Organisationsformen von Projekten" spalten={3} karten={[
        { titel: 'Einfluss-Projektorganisation', text: 'Projektleitung koordiniert, ohne Weisungsbefugnis', zusatz: <><span className="plus">+ flexibel, wenig Aufwand</span><span className="minus">– geringe Durchsetzungskraft</span></> },
        { titel: 'Matrix-Projektorganisation', text: 'Mitarbeitende bleiben in der Linie, arbeiten projektbezogen', zusatz: <><span className="plus">+ Fachwissen der Linie nutzbar</span><span className="minus">– Konflikte um Zeit und Prioritäten</span></> },
        { titel: 'Reine Projektorganisation', text: 'Team wird eigens für das Projekt zusammengezogen', zusatz: <><span className="plus">+ volle Konzentration</span><span className="minus">– hoher Aufwand, Rückkehr nötig</span></> },
      ]} />;

    // ---------- Modul 4 ----------
    case 'tuckman':
      return <Prozess label="Teamentwicklung nach Tuckman" schritte={[
        ['Forming', 'Orientierung, Höflichkeit, Unsicherheit', 'Ziele und Rollen klären'],
        ['Storming', 'Konflikte, Machtkämpfe, Widerstand', 'Konflikte offen ansprechen'],
        ['Norming', 'Regeln, Zusammenhalt, Vertrauen', 'Spielregeln festigen'],
        ['Performing', 'Hohe Leistung, Selbststeuerung', 'Freiraum geben, Ziele sichern'],
        ['Adjourning', 'Abschluss, Übergabe, Abschied', 'Würdigen, Lernen sichern'],
      ]} />;
    case 'fuehrungsstile':
      return <Karten label="Situatives Führen: vier Führungsstile" spalten={4} karten={[
        { titel: 'Anweisen', marke: 'Reifegrad', text: 'Niedrige Kompetenz, hohe Motivation', zusatz: 'Klare Vorgaben, enge Kontrolle' },
        { titel: 'Überzeugen', marke: 'Reifegrad', text: 'Geringe bis mäßige Kompetenz, sinkende Motivation', zusatz: 'Erklären, Rückfragen zulassen' },
        { titel: 'Beteiligen', marke: 'Reifegrad', text: 'Hohe Kompetenz, schwankende Motivation', zusatz: 'Gemeinsam entscheiden, unterstützen' },
        { titel: 'Delegieren', marke: 'Reifegrad', text: 'Hohe Kompetenz und Motivation', zusatz: 'Verantwortung übertragen' },
      ]} />;
    case 'eskalation':
      return <Prozess label="Eskalationsweg" schritte={[
        ['Im Team klären', 'Betroffene sprechen direkt miteinander'],
        ['Projektleitung', 'moderiert und entscheidet im Rahmen des Auftrags'],
        ['Lenkungsausschuss', 'zuletzt: strategische Entscheidung'],
      ]} />;
    case 'zugaenge':
      return <Karten label="Zugänge zur Projektdurchführung" spalten={3} karten={[
        { titel: 'Klassisch (plangetrieben)', text: 'Phasen und Meilensteine · Detailplanung im Voraus · Änderungen über Change-Prozess', zusatz: 'Passt bei stabilen Anforderungen' },
        { titel: 'Agil (iterativ)', text: 'Kurze Zyklen (Sprints) · Planung in Etappen · Laufende Anpassung', zusatz: 'Passt bei hoher Unsicherheit', ton: 'orange' },
        { titel: 'Hybrid', text: 'Klassischer Rahmen (Budget, Termin) · Agile Umsetzung im Team', zusatz: 'Häufig in der Praxis, erfordert klare Schnittstellen', ton: 'gut' },
      ]} />;

    // ---------- Modul 5 ----------
    case 'qualitaet':
      return <Karten label="Qualitätsdimensionen" spalten={3} karten={[
        { titel: 'Produktqualität', text: 'Erfüllt das Ergebnis die Anforderungen?', zusatz: 'Geschmack, Haltbarkeit, Verpackung von PEAK 0,0' },
        { titel: 'Prozessqualität', text: 'Läuft die Arbeit zuverlässig und effizient?', zusatz: 'Briefing, Freigaben, Abstimmung mit der Agentur' },
        { titel: 'Projektqualität', text: 'Wird das Projekt professionell gemanagt?', zusatz: 'Planung, Berichte, Risikomanagement' },
      ]} />;
    case 'qm-bausteine':
      return <Karten label="Bausteine des Qualitätsmanagements" spalten={4} karten={[
        { titel: 'Qualitätsplanung', text: 'Anforderungen und Qualitätsziele festlegen' },
        { titel: 'Qualitätslenkung', text: 'Arbeitsschritte steuern, Abweichungen korrigieren' },
        { titel: 'Qualitätssicherung', text: 'Vertrauen schaffen: Prüfungen, Reviews, Audits' },
        { titel: 'Qualitätsverbesserung', text: 'Lernen aus Fehlern, Prozesse optimieren' },
      ]} />;
    case 'pdca':
      return <Kreis label="PDCA-Zyklus: Plan, Do, Check, Act" mitte="↻" s={[['P – Plan', 'Ziele, Kriterien'], ['D – Do', 'Umsetzen'], ['C – Check', 'Prüfen, messen'], ['A – Act', 'Verbessern']]} />;
    case 'ishikawa': return <Ishikawa />;

    // ---------- Modul 6 ----------
    case 'risikoprozess':
      return <Prozess label="Risikomanagement-Prozess" schritte={[
        ['Identifizieren', 'Brainstorming, Checklisten'],
        ['Bewerten', 'Wahrscheinlichkeit × Auswirkung'],
        ['Planen', 'Strategien und Maßnahmen'],
        ['Umsetzen', 'Maßnahmen durchführen'],
        ['Überwachen', 'Laufend im Statusbericht'],
      ]} />;
    case 'risikomatrix': return <Risikomatrix risiken={RISIKEN} />;
    case 'risikostrategien':
      return <Karten label="Vier Risikostrategien" spalten={4} karten={[
        { titel: 'Vermeiden', text: 'Ursache beseitigen, Plan ändern', zusatz: 'Alternative Lieferanten vorab festlegen' },
        { titel: 'Vermindern', text: 'Wahrscheinlichkeit oder Wirkung senken', zusatz: 'Mehrere Handelsgespräche parallel führen' },
        { titel: 'Überwälzen', text: 'Risiko an Dritte übertragen', zusatz: 'Veranstaltungsversicherung, Vertragsstrafen' },
        { titel: 'Akzeptieren', text: 'Bewusst tragen, Reserve einplanen', zusatz: 'Reserve im Budget (8.000 €)' },
      ]} />;
    case 'macht-interesse': return <MachtInteresse />;

    // ---------- Modul 7 ----------
    case 'manifest':
      return <div className="manifest" role="list" aria-label="Agiles Manifest: vier Wertepaare">
        {[['Menschen und Zusammenarbeit', 'Prozesse und Werkzeuge'], ['Lauffähige Ergebnisse', 'umfangreiche Dokumentation'], ['Zusammenarbeit mit dem Kunden', 'Vertragsverhandlung'], ['Auf Veränderung reagieren', 'das Befolgen eines Plans']].map(([l, r]) => (
          <div key={l} role="listitem"><strong>{l}</strong><span className="vor">vor</span><span>{r}</span></div>
        ))}
      </div>;
    case 'scrum':
      return <Prozess label="Scrum im Überblick" schritte={[
        ['Product Backlog', 'geordnete Liste aller Anforderungen'],
        ['Sprint Planning', 'Sprint Goal und Auswahl der Arbeit'],
        ['Sprint (1–4 Wochen)', 'mit Daily Scrum alle 24 h'],
        ['Inkrement', 'nutzbarer Zwischenstand'],
        ['Review und Retrospektive', 'Feedback und Verbesserung', 'neue Backlog-Einträge'],
      ]} />;
    case 'scrum-team':
      return <Karten label="Das Scrum Team" spalten={3} karten={[
        { titel: 'Product Owner', text: 'Verantwortet den Wert des Produkts · Pflegt das Product Backlog · Priorisiert nach Nutzen', zusatz: 'PEAK: Brand Manager' },
        { titel: 'Scrum Master', text: 'Sorgt für Scrum-Verständnis · Räumt Hindernisse aus dem Weg · Coacht das Team', zusatz: 'PEAK: Projektleitung als Coach' },
        { titel: 'Developers', text: 'Setzen das Inkrement um · Organisieren sich selbst · Interdisziplinär besetzt', zusatz: 'PEAK: Marketing, Vertrieb, Agentur' },
      ]} />;
    case 'artefakte':
      return <Karten label="Die drei Scrum-Artefakte" spalten={3} karten={[
        { titel: 'Product Backlog', text: 'Geordnete Liste dessen, was für das Produkt nötig ist', zusatz: 'Commitment: Product Goal' },
        { titel: 'Sprint Backlog', text: 'Gewählte Einträge plus Plan zur Umsetzung im Sprint', zusatz: 'Commitment: Sprint Goal' },
        { titel: 'Inkrement', text: 'Nutzbarer Zwischenstand, der die Definition of Done erfüllt', zusatz: 'Commitment: Definition of Done' },
      ]} />;
    case 'storypoints':
      return <div className="storypoints" aria-label="Story-Point-Skala">
        {[1, 2, 3, 5, 8, 13, 21].map((z) => <span key={z} className="sp-karte">{z}</span>)}
      </div>;
    case 'burndown': return <Burndown />;
    case 'kanban': return <Kanban />;
    case 'sprints':
      return <Karten label="Die Launch-Kampagne in drei Sprints" spalten={3} karten={[
        { titel: 'Sprint 1', text: 'Markenauftritt und Content-Plan', zusatz: 'Sprint Goal: Look and Feel freigegeben' },
        { titel: 'Sprint 2', text: 'Social-Media-Start und Gewinnaktion', zusatz: 'Sprint Goal: 3.000 Follower' },
        { titel: 'Sprint 3', text: 'Probenaktion in Fitnessstudios', zusatz: 'Sprint Goal: 10.000 Proben verteilt' },
      ]} />;
    case 'aenderung':
      return <Prozess label="Änderungsmanagement" schritte={[
        ['Änderungsantrag', 'Wer, was, warum?'],
        ['Bewertung', 'Auswirkung auf Zeit, Kosten, Qualität'],
        ['Entscheidung', 'Auftraggeber oder Lenkungsausschuss'],
        ['Umsetzung', 'Plan, Budget, Risiken anpassen'],
      ]} />;
    default: return null;
  }
}

// ---------- Einzelne Grafiken ----------

function Dreieck() {
  return (
    <div className="netzplan-rahmen zentriert">
      <svg viewBox="0 -8 360 258" width="360" height="258" role="img" aria-label="Magisches Dreieck: Zeit, Kosten, Umfang/Leistung, Qualität in der Mitte">
        <polygon points="180,20 330,220 30,220" className="dreieck-flaeche" />
        <text x="180" y="150" className="dreieck-mitte" textAnchor="middle">Qualität</text>
        <text x="180" y="2" className="dreieck-ecke" textAnchor="middle">Umfang / Leistung</text>
        <text x="20" y="242" className="dreieck-ecke" textAnchor="start">Zeit</text>
        <text x="340" y="242" className="dreieck-ecke" textAnchor="end">Kosten</text>
        <circle cx="180" cy="20" r="6" className="dreieck-punkt" />
        <circle cx="30" cy="220" r="6" className="dreieck-punkt" />
        <circle cx="330" cy="220" r="6" className="dreieck-punkt" />
      </svg>
    </div>
  );
}

function Organigramm() {
  return (
    <div className="organigramm" role="img" aria-label="Projektorganisation PEAK 0,0">
      <div className="org-kasten stark">Auftraggeber (Geschäftsführung)</div>
      <div className="org-linie" />
      <div className="org-kasten">Lenkungsausschuss</div>
      <div className="org-linie" />
      <div className="org-reihe">
        <div className="org-kasten akzent">Projektleitung</div>
        <div className="org-kasten leise">Projektbüro / PMO</div>
      </div>
      <div className="org-linie" />
      <div className="org-team">
        <span className="org-team-titel">Kernteam (Projektteam)</span>
        {['Marketing', 'Vertrieb', 'Produktion', 'Einkauf', 'Agentur'].map((t) => <div key={t} className="org-kasten">{t}</div>)}
      </div>
    </div>
  );
}

function Ishikawa() {
  const oben: [string, string[]][] = [['Mensch', ['Zu wenig Vertriebskapazität', 'Kein Ansprechpartner im Handel']], ['Methode', ['Keine Terminplanung für Gespräche', 'Unklare Preisstrategie']]];
  const unten: [string, string[]][] = [['Material', ['Produktmuster zu spät', 'Datenblätter unvollständig']], ['Umfeld', ['Listungsrunden der Ketten', 'Konkurrenzprodukte']]];
  const x = [60, 290];
  return (
    <div className="netzplan-rahmen">
      <svg className="ishikawa" viewBox="0 0 640 300" width="640" height="300" role="img" aria-label="Ishikawa-Diagramm: Ursachen für die verzögerte Listung">
        <line x1="20" y1="150" x2="500" y2="150" className="fisch-graete" />
        <rect x="500" y="122" width="130" height="56" rx="10" className="fisch-kopf" />
        <text x="565" y="146" textAnchor="middle" className="fisch-kopf-text">Listung</text>
        <text x="565" y="164" textAnchor="middle" className="fisch-kopf-text">verzögert sich</text>
        {[...oben.map((o, i) => ({ o, i, y: 30, d: -1 })), ...unten.map((o, i) => ({ o, i, y: 270, d: 1 }))].map(({ o: [kat, urs], i, y, d }) => {
          const x0 = x[i], x1 = x0 + 90;
          return (
            <g key={kat}>
              <line x1={x0} y1={y} x2={x1} y2="150" className="fisch-ast" />
              <text x={x0} y={y + (d < 0 ? -10 : 22)} className="fisch-kat" textAnchor="middle">{kat}</text>
              {urs.map((u, j) => {
                const t = (j + 1) / 3, ux = x0 + (x1 - x0) * t, uy = y + (150 - y) * t;
                return (
                  <g key={u}>
                    <line x1={ux} y1={uy} x2={ux + 12} y2={uy} className="fisch-ast duenn" />
                    <text x={ux + 16} y={uy + 4} className="fisch-ursache">{u}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <p className="bildnotiz">Hauptursachen nach Kategorien (Mensch, Methode, Material, Umfeld) – nach Folie 50.</p>
    </div>
  );
}

export const RISIKEN: Risiko[] = [
  { id: 'R1', name: 'Rohstofflieferung verzögert sich', w: 2, a: 3 },
  { id: 'R2', name: 'Handelskette lehnt Listung ab', w: 1, a: 3 },
  { id: 'R3', name: 'Kreativagentur fällt aus', w: 1, a: 2 },
  { id: 'R4', name: 'Schlechtwetter beim Launch-Event', w: 3, a: 1 },
  { id: 'R5', name: 'Rohstoffpreise steigen', w: 2, a: 2 },
];

/** Risikomatrix 3 × 3: Zeilen = Auswirkung (oben hoch), Spalten = Eintrittswahrscheinlichkeit. */
export function Risikomatrix({ risiken, legende = true }: { risiken: Risiko[]; legende?: boolean }) {
  const stufen = ['gering', 'mittel', 'hoch'];
  const ton = (s: number) => (s >= 6 ? 'rot' : s >= 3 ? 'gelb' : 'gruen');
  return (
    <div className="risikomatrix-rahmen">
      <div className="risikomatrix" role="table" aria-label="Risikomatrix">
        <div className="rm-achse-y">Auswirkung</div>
        {[3, 2, 1].map((a) => (
          <div key={a} className="rm-zeile" role="row">
            <span className="rm-stufe" role="rowheader">{stufen[a - 1]}</span>
            {[1, 2, 3].map((w) => (
              <div key={w} className={'rm-zelle ' + ton(w * a)} role="cell">
                {risiken.filter((r) => r.w === w && r.a === a).map((r) => <span key={r.id} className="rm-risiko" title={r.name}>{r.id}</span>)}
              </div>
            ))}
          </div>
        ))}
        <div className="rm-zeile rm-fuss"><span className="rm-stufe" />{stufen.map((s) => <span key={s} className="rm-stufe">{s}</span>)}</div>
        <div className="rm-achse-x">Eintrittswahrscheinlichkeit</div>
      </div>
      {legende && (
        <ul className="rm-legende">
          {risiken.map((r) => <li key={r.id}><strong>{r.id}</strong> {r.name}</li>)}
        </ul>
      )}
    </div>
  );
}

function MachtInteresse() {
  const feld = (titel: string, wer: string, k: string) => <div className={'mi-feld ' + k}><strong>{titel}</strong><span>{wer}</span></div>;
  return (
    <div className="mi" role="img" aria-label="Macht-Interessen-Matrix">
      <div className="mi-achse-y">Macht</div>
      <div className="mi-gitter">
        <span className="mi-stufe">hoch</span>
        {feld('Zufriedenstellen', 'Behörden, Controlling', 'gelb')}
        {feld('Eng einbinden', 'Geschäftsführung, Handelsketten', 'rot')}
        <span className="mi-stufe">gering</span>
        {feld('Beobachten', 'Wettbewerber', 'leise')}
        {feld('Informieren', 'Fitnessstudios, Konsumenten, Produktion', 'akzent')}
        <span />
        <span className="mi-stufe unten">Interesse: gering</span>
        <span className="mi-stufe unten">Interesse: hoch</span>
      </div>
    </div>
  );
}

/** Burndown eines zehntägigen Sprints mit 40 Story Points. */
export function Burndown({ ist = [40, 38, 35, 35, 30, 26, 21, 17, 10, 5, 0] }: { ist?: number[] }) {
  const tage = ist.length - 1, max = ist[0];
  const X = (t: number) => 50 + (t * 400) / tage, Y = (v: number) => 220 - (v * 190) / max;
  const ideal = `M${X(0)},${Y(max)} L${X(tage)},${Y(0)}`;
  const linie = ist.map((v, t) => `${t ? 'L' : 'M'}${X(t)},${Y(v)}`).join(' ');
  return (
    <div className="netzplan-rahmen">
      <svg className="eva" viewBox="0 0 470 266" width="470" height="266" role="img" aria-label="Burndown-Chart">
        {[0, max / 2, max].map((v) => (
          <g key={v}>
            <line x1="50" x2="450" y1={Y(v)} y2={Y(v)} className="gantt-raster" />
            <text x="44" y={Y(v) + 4} className="eva-achse" textAnchor="end">{v}</text>
          </g>
        ))}
        {ist.map((_, t) => <text key={t} x={X(t)} y="240" className="eva-achse" textAnchor="middle">{t}</text>)}
        <text x="250" y="260" className="eva-achse" textAnchor="middle">Sprinttag</text>
        <path d={ideal} className="bd-ideal" />
        <path d={linie} className="eva-ev" />
        {ist.map((v, t) => <circle key={t} cx={X(t)} cy={Y(v)} r="3" className="bd-punkt" />)}
      </svg>
      <div className="eva-legende">
        <span className="ideal"><i />Ideal: gleichmäßiger Abbau</span>
        <span className="ev"><i />Ist: offene Story Points</span>
      </div>
      <p className="bildnotiz">Liegt die Ist-Linie unter der Ideallinie, ist das Team schneller als geplant; darüber langsamer.</p>
    </div>
  );
}

function Kanban() {
  const spalten: [string, string[]][] = [
    ['Backlog', ['Newsletter', 'Influencer-Briefing', 'FAQ-Seite']],
    ['In Arbeit (WIP max. 2)', ['Social-Post-Serie', 'Display-Design']],
    ['Review', ['Landingpage']],
    ['Fertig', ['Logo-Final', 'Preisliste']],
  ];
  return (
    <div className="kanban" role="list" aria-label="Kanban-Board">
      {spalten.map(([t, karten]) => (
        <div key={t} className="kanban-spalte" role="listitem">
          <strong>{t}</strong>
          {karten.map((k) => <span key={k} className="kanban-karte">{k}</span>)}
        </div>
      ))}
    </div>
  );
}
