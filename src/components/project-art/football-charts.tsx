import Image from 'next/image';
import data from '@/data/football.json';

/**
 * Football charts. Every number comes from src/data/football.json, exported from
 * football-underperformance/outputs (results published in RESULTATS.md).
 */

type L = { locale: string };
type Effect = { rr: number; bas: number; haut: number };
type Tone = 'p' | 'p2' | 'sub' | 'off';
type Point = [minute: number, xg: number];
type Match = {
  issue: 'marque' | 'encaisse' | 'personne';
  affiche: string;
  date: string;
  favori: string;
  courbes: { favori: Point[]; adversaire: Point[] };
  buts: { favori: Point[]; adversaire: Point[] };
};
const MATCHES = data.exemples as unknown as Match[];
const total = (c: Point[]) => c.at(-1)?.[1] ?? 0;

const num = (v: number, digits: number, locale: string) => {
  const s = v.toFixed(digits);
  return locale === 'fr' ? s.replace('.', ',') : s;
};
const FILL: Record<Tone, string> = { p: 'fill-p', p2: 'fill-p2', sub: 'fill-sub/70', off: 'fill-p-line' };
const TEXT: Record<Tone, string> = { p: 'text-p', p2: 'text-p2', sub: 'text-sub', off: 'text-sub' };

/** One hundred dots, filled column by column. */
function Dots({ parts, columns = 20 }: { parts: { n: number; tone: Tone }[]; columns?: number }) {
  const rows = 100 / columns;
  const tones = parts.flatMap((p) => Array<Tone>(p.n).fill(p.tone));
  return (
    <svg viewBox={`0 0 ${columns * 10} ${rows * 10}`} className="h-auto w-full" aria-hidden="true">
      {tones.map((tone, i) => (
        <circle key={i} cx={Math.floor(i / rows) * 10 + 5} cy={(i % rows) * 10 + 5} r="3.8" className={FILL[tone]} />
      ))}
    </svg>
  );
}

function BigNumber({ value, text, tone }: { value: number; text: string; tone: Tone }) {
  return (
    <p className="flex items-center gap-3">
      <span className={`text-[2.6rem] font-semibold leading-none tracking-[-0.04em] tabular-nums ${TEXT[tone]}`}>{value}</span>
      <span className="max-w-[31ch] text-[0.92rem] leading-snug">{text}</span>
    </p>
  );
}

/** Out of 100 teams, how many concede within 10 minutes, with or without wasted chances? */
export function SameRisk({ locale }: L) {
  const fr = locale === 'fr';
  const r = data.risque10;
  const blocks = [
    { v: r.sans, tone: 'sub' as Tone, text: fr ? "sur 100 encaissent quand elles n'ont rien gâché" : 'in 100 concede when they have wasted nothing' },
    { v: r.avec, tone: 'p' as Tone, text: fr ? "sur 100 encaissent quand elles ont gâché l'équivalent d'un but (1 xG)" : 'in 100 concede when they have wasted one goal’s worth of chances (1 xG)' },
  ];
  return (
    <div>
      <div className="grid gap-10 md:grid-cols-2">
        {blocks.map((b) => (
          <div key={b.text} className="flex flex-col justify-between gap-5">
            <BigNumber value={Math.round(b.v)} text={b.text} tone={b.tone} />
            <Dots parts={[{ n: Math.round(b.v), tone: b.tone }, { n: 100 - Math.round(b.v), tone: 'off' }]} />
          </div>
        ))}
      </div>
      <p className="mt-6 text-[0.88rem] leading-relaxed text-sub">
        {fr
          ? `Valeurs exactes : ${num(r.sans, 1, locale)} et ${num(r.avec, 1, locale)} (entre ${num(r.bas, 1, locale)} et ${num(r.haut, 1, locale)}), à score, minute, force et domination comparables.`
          : `Exact values: ${num(r.sans, 1, locale)} and ${num(r.avec, 1, locale)} (between ${num(r.bas, 1, locale)} and ${num(r.haut, 1, locale)}), at comparable score, minute, team strength and dominance.`}
      </p>
    </div>
  );
}

function Outcomes({ parts }: { parts: { v: number; tone: Tone; text: string }[] }) {
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,17rem)_1fr] sm:gap-12">
      <Dots columns={10} parts={parts.map((p) => ({ n: Math.round(p.v), tone: p.tone }))} />
      <div className="flex flex-col gap-6">
        {parts.map((p) => (
          <BigNumber key={p.text} value={Math.round(p.v)} text={p.text} tone={p.tone} />
        ))}
      </div>
    </div>
  );
}

/** 0-0 after an hour: what happens to the team that created clearly more? */
export function HourMark({ locale }: L) {
  const fr = locale === 'fr';
  const h = data.heure;
  return (
    <Outcomes
      parts={[
        { v: h.marque, tone: 'p', text: fr ? 'marquent le but suivant' : 'score the next goal' },
        { v: h.encaisse, tone: 'p2', text: fr ? 'encaissent le but suivant' : 'concede the next goal' },
        { v: h.personne, tone: 'sub', text: fr ? 'ne voient plus aucun but' : 'see no more goals' },
      ]}
    />
  );
}

/** Goals scored while one side is clearly on top. */
export function AgainstThePlay({ locale }: L) {
  const fr = locale === 'fr';
  const c = data.cours.contre;
  return (
    <Outcomes
      parts={[
        { v: 100 - c, tone: 'sub', text: fr ? "pour l'équipe qui domine" : 'for the team on top' },
        { v: c, tone: 'p2', text: fr ? "pour l'équipe qui subit" : 'for the team under pressure' },
      ]}
    />
  );
}

const ENDINGS: Record<Match['issue'], { fr: string; en: string }> = {
  marque: { fr: 'Elle finit par marquer', en: 'They finally score' },
  encaisse: { fr: 'Elle se fait punir', en: 'They get punished' },
  personne: { fr: 'Rien ne rentre', en: 'Nothing goes in' },
};
const TEAMS_FR: [string, string][] = [['Cadiz', 'Cadix'], ['Verona', 'Vérone']];

/** Three real matches, picked by a rule, as cumulative xG step lines. */
export function ThreeMatches({ locale }: L) {
  const fr = locale === 'fr';
  const name = (s: string) => (fr ? TEAMS_FR.reduce((a, [en, f]) => a.replace(en, f), s) : s);
  const W = 240;
  const H = 150;
  const top = 1.12 * Math.max(...MATCHES.map((e) => Math.max(total(e.courbes.favori), total(e.courbes.adversaire))));
  const x = (m: number) => (m / 90) * (W - 34);
  const y = (v: number) => H - (v / top) * (H - 8);
  const path = (c: Point[]) =>
    c.map(([m, v], i) => (i === 0 ? `M${x(m).toFixed(1)} ${y(v).toFixed(1)}` : `H${x(m).toFixed(1)}V${y(v).toFixed(1)}`)).join('');
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-6">
      {MATCHES.map((e) => {
        const goals = [
          ...e.buts.favori.map((g) => ({ g, tone: 'fill-p' })),
          ...e.buts.adversaire.map((g) => ({ g, tone: 'fill-p2' })),
        ];
        const date = fr ? e.date : new Date(`${e.date.split('/').reverse().join('-')}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
        const last = (c: Point[]) => num(total(c), 1, locale);
        const first = goals[0]?.g;
        const goalText = goals.map(({ g }) => (fr ? `${g[0]}e` : `${g[0]}'`)).join(fr ? ' et ' : ' and ');
        return (
          <div key={e.affiche}>
            <p className="font-semibold">{fr ? ENDINGS[e.issue].fr : ENDINGS[e.issue].en}</p>
            <p className="mt-1 text-[0.84rem] leading-snug text-sub">
              {name(e.affiche)}
              <br />
              {date}
            </p>
            <svg
              viewBox={`0 -4 ${W} ${H + 24}`}
              className="mt-4 h-auto w-full max-w-sm overflow-visible"
              role="img"
              aria-label={
                fr
                  ? `${name(e.affiche)} : ${last(e.courbes.favori)} xG pour ${name(e.favori)}, ${last(e.courbes.adversaire)} pour l'adversaire. ${goals.length ? `But : ${goalText}.` : 'Aucun but.'}`
                  : `${e.affiche}: ${last(e.courbes.favori)} xG for ${e.favori}, ${last(e.courbes.adversaire)} for the opponent. ${goals.length ? `Goals: ${goalText}.` : 'No goal.'}`
              }
            >
              <line x1="0" x2={x(90)} y1={H} y2={H} className="stroke-p-line" />
              <line x1={x(60)} x2={x(60)} y1="0" y2={H} className="stroke-sub" strokeWidth="0.8" strokeDasharray="3 3" />
              <path d={path(e.courbes.adversaire)} fill="none" className="stroke-sub" strokeOpacity="0.6" strokeWidth="2" />
              <path d={path(e.courbes.favori)} fill="none" className="stroke-p" strokeWidth="2.4" />
              {goals.map(({ g, tone }) => (
                <circle key={g[0]} cx={x(g[0])} cy={y(g[1])} r="4.5" className={`${tone} stroke-bg`} strokeWidth="1.5" />
              ))}
              {first && (
                <text
                  x={x(first[0]) - 8}
                  y={y(first[1]) - 10}
                  textAnchor="end"
                  className="fill-ink stroke-bg text-[12px]"
                  strokeWidth="4"
                  paintOrder="stroke"
                >
                  {fr ? `But${goals.length > 1 ? 's' : ''} ${goalText}` : `Goal${goals.length > 1 ? 's' : ''} ${goalText}`}
                </text>
              )}
              {[e.courbes.favori, e.courbes.adversaire].map((c, i) => (
                <text key={i} x={x(90) + 7} y={y(total(c)) + 4} className={`font-mono text-[12.5px] ${i === 0 ? 'fill-p font-semibold' : 'fill-sub'}`}>
                  {last(c)}
                </text>
              ))}
              {[0, 60, 90].map((t) => (
                <text key={t} x={x(t)} y={H + 17} textAnchor={t === 0 ? 'start' : 'middle'} className="fill-sub font-mono text-[11.5px]">
                  {t}&apos;
                </text>
              ))}
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/** Relative risk by league, then with StatsBomb data, on a log scale. */
export function LeagueEffects({ locale }: L) {
  const fr = locale === 'fr';
  const groups: { label: string; n: number; e: Effect; tone: Tone }[][] = [
    [
      { label: fr ? 'Ensemble' : 'All five', n: data.matchs, e: data.h1, tone: 'p' },
      ...data.ligues.map((l) => ({ label: fr ? l.fr : l.en, n: l.n, e: l, tone: 'sub' as Tone })),
    ],
    [
      { label: 'Understat 2015/16', n: data.controle.matchs, e: data.controle.understat, tone: 'sub' },
      { label: 'StatsBomb 2015/16', n: data.controle.matchs, e: data.controle.statsbomb, tone: 'sub' },
      { label: fr ? 'StatsBomb, tournois' : 'StatsBomb, tournaments', n: data.tournois.matchs, e: data.tournois, tone: 'sub' },
    ],
  ];
  const LO = Math.log(0.65);
  const HI = Math.log(1.8);
  const pos = (v: number) => ((Math.log(v) - LO) / (HI - LO)) * 100;
  const bg: Record<Tone, string> = { p: 'bg-p', p2: 'bg-p2', sub: 'bg-sub', off: 'bg-p-line' };
  const text = (e: Effect) => `${num(e.rr, 2, locale)} (${num(e.bas, 2, locale)} ${fr ? 'à' : 'to'} ${num(e.haut, 2, locale)})`;
  const track = 'relative order-last col-span-2 h-4 sm:order-none sm:col-span-1';
  const row = 'grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(0,13rem)_1fr_8.5rem]';
  return (
    <div>
      <div aria-hidden="true">
        <div className={`${row} mb-2 font-mono text-[0.7rem] text-sub`}>
          <span className="hidden sm:block" />
          <span className="col-span-2 flex justify-between sm:col-span-1">
            <span>← {fr ? 'encaisse moins' : 'concedes less'}</span>
            <span>{fr ? 'encaisse plus' : 'concedes more'} →</span>
          </span>
          <span className="hidden sm:block" />
        </div>
        {groups.map((g, i) => (
          <ul key={i} className={i > 0 ? 'mt-5' : ''}>
            {g.map((l) => (
              <li key={l.label} className={`${row} border-t border-p-line py-2`}>
                <span className="text-[0.88rem]">
                  {l.label} <span className="font-mono text-[0.72rem] text-sub">· {l.n.toLocaleString(fr ? 'fr-FR' : 'en-US')}</span>
                </span>
                <span className={track}>
                  <span className="absolute inset-y-[-8px] bg-p-line/60" style={{ left: `${pos(1 / 1.1)}%`, width: `${pos(1.1) - pos(1 / 1.1)}%` }} />
                  <span className="absolute inset-y-[-8px] w-px bg-sub/60" style={{ left: `${pos(1)}%` }} />
                  <span className={`absolute top-[6.5px] h-[3px] rounded-full ${bg[l.tone]}`} style={{ left: `${pos(l.e.bas)}%`, width: `${pos(l.e.haut) - pos(l.e.bas)}%` }} />
                  <span className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${bg[l.tone]}`} style={{ left: `${pos(l.e.rr)}%` }} />
                </span>
                <span className="text-right font-mono text-[0.74rem] tabular-nums">{text(l.e)}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="mt-5 text-[0.82rem] leading-relaxed text-sub">
        {fr
          ? "Risque d'encaisser multiplié par… pour 1 xG gâché de plus. 1 = aucun effet. Bande : moins de 10 % d'écart, trop petit pour compter. Entre parenthèses : intervalle à 95 %. À côté du nom : nombre de matchs."
          : 'Risk of conceding multiplied by… for 1 more wasted xG. 1 = no effect. Band: less than 10% either way, too small to matter. In brackets: 95% interval. Next to each name: number of matches.'}
      </p>
      <a href="https://github.com/statsbomb/open-data" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-md bg-[#f4f1ea] px-4 py-3">
        <Image src="/logos/statsbomb.png" alt="Hudl StatsBomb" width={2258} height={344} className="h-auto w-36" loading="eager" />
      </a>
      <div className="sr-only">
      <table>
        <caption>{fr ? "Risque relatif d'encaisser pour 1 xG gâché de plus" : 'Relative risk of conceding per extra wasted xG'}</caption>
        <tbody>
          {groups.flat().map((l) => (
            <tr key={l.label}>
              <th scope="row">{l.label}</th>
              <td>{l.n}</td>
              <td>{text(l.e)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
