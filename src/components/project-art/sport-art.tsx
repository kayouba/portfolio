type L = { locale: string };
const fr = (locale: string) => locale === 'fr';

/* ───────────────────────── Football ───────────────────────── */

/** Half-pitch line drawing, decorative. */
export function PitchMotif({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 180" fill="none" className={className} aria-hidden="true">
      <g className="stroke-p" strokeWidth="1.4">
        <rect x="10" y="10" width="240" height="160" />
        <rect x="160" y="45" width="90" height="90" />
        <rect x="216" y="70" width="34" height="40" />
        <circle cx="10" cy="90" r="32" />
        <path d="M160 70a22 22 0 0 0 0 40" />
        <circle cx="190" cy="90" r="1.8" className="fill-p" />
      </g>
    </svg>
  );
}

/** The verdict stamp. */
export function VerdictStamp({ label }: { label: string }) {
  return (
    <span className="inline-block -rotate-6 rounded-md border-2 border-p2 px-3 py-1 font-mono text-[0.95rem] font-bold tracking-[0.18em] text-p2">
      {label}
    </span>
  );
}

/** 10 competitions: 7 protective effect, 3 neutral, 0 confirming the myth. */
export function CompetitionGrid({ locale }: L) {
  const dots = [...Array(7).fill('protect'), ...Array(3).fill('neutral')] as const;
  const legend = fr(locale)
    ? ['effet protecteur', 'effet neutre', 'confirme le mythe']
    : ['protective effect', 'neutral effect', 'confirms the myth'];
  return (
    <figure>
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-10" role="img" aria-label={fr(locale) ? '10 compétitions : 7 à effet protecteur, 3 neutres, 0 confirmant le mythe' : '10 competitions: 7 protective, 3 neutral, 0 confirming the myth'}>
        {dots.map((d, i) => (
          <span key={i} className={`aspect-square rounded-full ${d === 'protect' ? 'bg-p' : 'bg-p-line'}`} />
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] text-sub">
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-p" />7 {legend[0]}</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-p-line" />3 {legend[1]}</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full border border-p2" />0 {legend[2]}</span>
      </figcaption>
    </figure>
  );
}

export function FootballCardArt({ stamp }: { stamp: string }) {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <g fill="none" className="stroke-p" strokeWidth="1.3" opacity="0.45">
        <rect x="150" y="20" width="230" height="180" />
        <rect x="290" y="62" width="90" height="96" />
        <rect x="346" y="88" width="34" height="44" />
        <path d="M290 88a24 24 0 0 0 0 44" />
      </g>
      {Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={40 + (i % 5) * 26} cy={84 + Math.floor(i / 5) * 28} r="10" className={i < 7 ? 'fill-p' : 'fill-p-line'} />
      ))}
      <g transform="translate(250 176) rotate(-7)">
        <rect x="-46" y="-15" width="92" height="30" rx="5" fill="none" className="stroke-p2" strokeWidth="2" />
        <text textAnchor="middle" y="5" className="fill-p2 font-mono text-[14px] font-bold" letterSpacing="3">
          {stamp}
        </text>
      </g>
    </svg>
  );
}

/* ───────────────────────── Coupe du Monde 2026 ───────────────────────── */

/** The 12 third-placed teams ranked: the best 8 go through. Schematic, not a real draw. */
export function ThirdsRanking({ locale }: L) {
  return (
    <figure>
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-12" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`flex aspect-[3/4] flex-col items-center justify-center rounded-md font-mono text-[0.72rem] ${
              i < 8 ? 'bg-p text-p-ink' : 'border border-dashed border-p-line text-sub'
            }`}
          >
            <span className="font-semibold">{i + 1}</span>
            <span className="opacity-80">3e</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-[0.88rem] leading-relaxed text-sub">
        {fr(locale)
          ? 'Les 12 troisièmes de groupe sont classés entre eux : les 8 meilleurs rejoignent les 24 premiers et deuxièmes en seizièmes de finale. Égalités départagées au hasard, comme la différence de buts puis le tirage au sort du règlement FIFA.'
          : 'The 12 third-placed teams are ranked against each other: the best 8 join the 24 group winners and runners-up in the round of 32. Ties are broken at random, mirroring goal difference then drawing of lots in the FIFA rules.'}
      </figcaption>
    </figure>
  );
}

/** Format strip: 48 teams → 12 groups of 4 → 32 qualified. */
export function FormatStrip({ locale }: L) {
  const steps = fr(locale)
    ? [
        { n: '48', t: 'équipes' },
        { n: '12', t: 'groupes de 4' },
        { n: '24', t: '1ers et 2es' },
        { n: '+ 8', t: 'meilleurs 3es' },
        { n: '32', t: 'en seizièmes' },
      ]
    : [
        { n: '48', t: 'teams' },
        { n: '12', t: 'groups of 4' },
        { n: '24', t: 'winners & runners-up' },
        { n: '+ 8', t: 'best thirds' },
        { n: '32', t: 'in the round of 32' },
      ];
  return (
    <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-p-line bg-p-line sm:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.t} className={`px-4 py-4 ${i === 3 ? 'bg-p text-p-ink' : 'bg-bg'}`}>
          <p className="text-[1.6rem] font-semibold tabular-nums tracking-[-0.03em]">{s.n}</p>
          <p className={`text-[0.82rem] ${i === 3 ? 'opacity-85' : 'text-sub'}`}>{s.t}</p>
        </li>
      ))}
    </ol>
  );
}

export function WorldCupCardArt() {
  const probs = [0.0001, 0.0187, 0.5729, 0.9945, 1, 1];
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={24 + i * 30} y="22" width="24" height="30" rx="4" className={i < 8 ? 'fill-p' : 'fill-p-line'} />
      ))}
      <line x1="24" x2="378" y1="196" y2="196" className="stroke-p-line" strokeWidth="1" />
      {probs.map((p, i) => (
        <rect key={i} x={30 + i * 58} y={196 - Math.max(p * 118, 2)} width="44" height={Math.max(p * 118, 2)} rx="3" className={i < 2 ? 'fill-p-line' : 'fill-p'} />
      ))}
    </svg>
  );
}

/* ───────────────────────── F1 ───────────────────────── */

export function CheckerStrip({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`motif-checker ${className}`} />;
}

/** Pipeline rendered as a timing tower. */
export function TimingTower({ steps, locale }: { steps: { title: string; text: string }[]; locale: string }) {
  return (
    <ol className="overflow-hidden rounded-xl border border-rule font-mono">
      <li className="grid grid-cols-[3rem_1fr] border-b border-rule bg-surface px-4 py-2.5 text-[0.7rem] uppercase tracking-[0.14em] text-sub">
        <span>P</span>
        <span>{fr(locale) ? 'Étape du pipeline' : 'Pipeline step'}</span>
      </li>
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[3rem_1fr] border-b border-rule px-4 py-4 last:border-b-0">
          <span className="text-[0.95rem] font-bold tabular-nums text-p">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <p className="font-sans text-[1rem] font-semibold">{s.title}</p>
            <p className="mt-1 font-sans text-[0.92rem] leading-relaxed text-sub">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Starting grid P1–P5 with the share of races won from each slot (2023–2025, 70 races). */
export function StartGrid({ locale }: L) {
  const slots = [
    { p: 1, v: '61,4 %', en: '61.4%' },
    { p: 2, v: '17,1 %', en: '17.1%' },
    { p: 3, v: '10,0 %', en: '10.0%' },
    { p: 4, v: '5,7 %', en: '5.7%' },
    { p: 5, v: '1,4 %', en: '1.4%' },
  ];
  return (
    <figure>
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:max-w-md" role="img" aria-label={fr(locale) ? 'Part des courses gagnées selon la position de qualification, de P1 à P5' : 'Share of races won by qualifying position, P1 to P5'}>
        {slots.map((s) => (
          <div
            key={s.p}
            className={`rounded-md border-t-2 border-p bg-surface px-3 py-2.5 ${s.p % 2 === 0 ? 'translate-y-5' : ''}`}
          >
            <p className="font-mono text-[0.72rem] text-sub">P{s.p}</p>
            <p className="font-mono text-[1.15rem] font-bold tabular-nums text-p">{fr(locale) ? s.v : s.en}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-10 text-[0.88rem] leading-relaxed text-sub">
        {fr(locale)
          ? 'Part des courses gagnées depuis chaque place de qualification, sur les 70 courses 2023-2025. La pole l’emporte six fois sur dix ; dès la 5e place, la victoire devient exceptionnelle.'
          : 'Share of races won from each qualifying slot across the 70 races of 2023–2025. Pole wins six times out of ten; from 5th place, a win becomes exceptional.'}
      </figcaption>
    </figure>
  );
}

export function F1CardArt() {
  const vals = [0.596, 0.748, 0.652];
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <line x1="40" x2="370" y1={196 - 0.8 * 150} y2={196 - 0.8 * 150} className="stroke-p2" strokeDasharray="5 5" strokeWidth="1.2" opacity="0.7" />
      <line x1="40" x2="370" y1="196" y2="196" className="stroke-rule" />
      {vals.map((v, i) => (
        <rect key={i} x={70 + i * 100} y={196 - v * 150} width="64" height={v * 150} rx="3" className="fill-p" />
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={280 + (i % 8) * 12} y={16 + Math.floor(i / 8) * 12} width="12" height="12" className={(i + Math.floor(i / 8)) % 2 === 0 ? 'fill-ink' : 'fill-transparent'} />
      ))}
    </svg>
  );
}
