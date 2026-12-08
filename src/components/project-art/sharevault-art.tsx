import { Fragment } from 'react';

type L = { locale: string };
const fr = (locale: string) => locale === 'fr';

/** Hash-chained access log, schematic: each entry stores the hash of the previous one. */
export function HashChain({ locale }: L) {
  const entries = fr(locale)
    ? [
        { n: '#1', state: 'accordé', prev: 'prev = ∅' },
        { n: '#2', state: 'refusé', prev: 'prev = h(#1)' },
        { n: '#3', state: 'accordé', prev: 'prev = h(#2)' },
        { n: '#4', state: 'accordé', prev: 'prev = h(#3)' },
      ]
    : [
        { n: '#1', state: 'granted', prev: 'prev = ∅' },
        { n: '#2', state: 'denied', prev: 'prev = h(#1)' },
        { n: '#3', state: 'granted', prev: 'prev = h(#2)' },
        { n: '#4', state: 'granted', prev: 'prev = h(#3)' },
      ];
  return (
    <figure>
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {entries.map((e, i) => (
          <div key={e.n} className="flex flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-lg border border-p-line bg-bg px-3.5 py-3 font-mono text-[0.78rem] leading-relaxed">
              <span className="font-bold text-p">{e.n}</span>{' '}
              <span className={e.state === 'refusé' || e.state === 'denied' ? 'font-bold text-ink' : 'text-sub'}>
                {e.state}
              </span>
              <br />
              <span className="text-sub">{e.prev}</span>
            </div>
            {i < entries.length - 1 && (
              <span aria-hidden="true" className="self-center font-mono text-sub sm:rotate-0">
                <span className="hidden sm:inline">→</span>
                <span className="sm:hidden">↓</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-4 flex items-center gap-2 font-mono text-[0.78rem] text-p2">
        <span aria-hidden="true">✓</span>
        {fr(locale)
          ? 'Vérifier l’intégrité : on recalcule chaque hash ; la première entrée qui ne correspond plus est signalée.'
          : 'Integrity check: every hash is recomputed; the first entry that no longer matches is reported.'}
      </figcaption>
    </figure>
  );
}

/** The order in which AccessEvaluator applies the rules (first failure wins). */
export function RequestFlow({ locale }: L) {
  const rules = fr(locale)
    ? ['Token inconnu', 'Révoqué', 'Expiré', 'Quota atteint', 'Mauvais mot de passe']
    : ['Unknown token', 'Revoked', 'Expired', 'Quota reached', 'Wrong password'];
  const after = fr(locale)
    ? [
        { t: 'UPDATE conditionnel', d: '1 ligne modifiée = consultation accordée' },
        { t: 'Journal chaîné', d: 'entrée ajoutée sous verrou consultatif' },
        { t: 'Envoi du fichier', d: 'en pièce jointe, sans cache' },
      ]
    : [
        { t: 'Conditional UPDATE', d: '1 row changed = view granted' },
        { t: 'Chained log', d: 'entry appended under an advisory lock' },
        { t: 'File sent', d: 'as an attachment, no caching' },
      ];
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
      <div className="rounded-xl border border-p-line bg-bg p-5">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-p">AccessEvaluator</p>
        <ol className="mt-3 flex flex-col gap-1.5">
          {rules.map((r, i) => (
            <li key={r} className="flex items-center gap-3 text-[0.92rem]">
              <span className="font-mono text-[0.72rem] tabular-nums text-sub">{i + 1}</span>
              <span>{r}</span>
              <span aria-hidden="true" className="ml-auto font-mono text-[0.72rem] text-sub">
                {fr(locale) ? 'refus' : 'deny'}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <span aria-hidden="true" className="text-center font-mono text-p">
        <span className="hidden md:inline">→</span>
        <span className="md:hidden">↓</span>
      </span>
      <ol className="flex flex-col gap-3">
        {after.map((a, i) => (
          <li key={a.t} className="rounded-xl bg-p px-5 py-3.5 text-p-ink">
            <p className="font-mono text-[0.72rem] opacity-80">0{i + 1}</p>
            <p className="font-semibold">{a.t}</p>
            <p className="text-[0.85rem] opacity-85">{a.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Excerpt from backend/.../ShareLinkRepository.java (verbatim query). */
export function SqlSnippet({ locale }: L) {
  return (
    <figure className="overflow-hidden rounded-xl border border-p-line">
      <div className="flex items-center justify-between border-b border-p-line bg-p-tint px-4 py-2.5 font-mono text-[0.72rem] text-sub">
        <span>ShareLinkRepository.java</span>
        <span>PostgreSQL</span>
      </div>
      <pre className="overflow-x-auto bg-bg p-5 font-mono text-[0.82rem] leading-[1.7]">
        <code>
          <span className="text-p">UPDATE</span> share_link{'\n'}
          {'   '}
          <span className="text-p">SET</span> view_count = view_count + 1{'\n'} <span className="text-p">WHERE</span> id
          = :id{'\n'}
          {'   '}
          <span className="text-p">AND</span> revoked_at IS NULL{'\n'}
          {'   '}
          <span className="text-p">AND</span> (expires_at IS NULL OR expires_at &gt; :now){'\n'}
          {'   '}
          <span className="text-p">AND</span> (max_views IS NULL OR view_count &lt; max_views)
        </code>
      </pre>
      <figcaption className="border-t border-p-line px-4 py-3 text-[0.85rem] leading-relaxed text-sub">
        {fr(locale)
          ? 'Une seule requête vérifie et consomme. Si elle ne modifie aucune ligne, une requête concurrente a gagné : le lien est relu pour journaliser le vrai motif du refus.'
          : 'A single statement checks and consumes. If it changes no row, a concurrent request won: the link is re-read to log the actual reason for the refusal.'}
      </figcaption>
    </figure>
  );
}

/** Docker Compose architecture, as described in the README. */
export function Architecture({ locale }: L) {
  const nodes = fr(locale)
    ? [
        { t: 'Navigateur', d: 'Angular 22' },
        { t: 'Nginx', d: 'fichiers Angular, en-têtes de sécurité' },
        { t: 'Spring Boot', d: 'JWT, règles d’accès, audit, limitation de débit' },
      ]
    : [
        { t: 'Browser', d: 'Angular 22' },
        { t: 'Nginx', d: 'Angular files, security headers' },
        { t: 'Spring Boot', d: 'JWT, access rules, audit, rate limiting' },
      ];
  const stores = fr(locale)
    ? [
        { t: 'PostgreSQL 16', d: 'Flyway, trigger d’audit' },
        { t: 'Volume fichiers', d: 'documents déposés' },
      ]
    : [
        { t: 'PostgreSQL 16', d: 'Flyway, audit trigger' },
        { t: 'File volume', d: 'uploaded documents' },
      ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1.15fr] sm:items-stretch">
        {nodes.map((n, i) => (
          <Fragment key={n.t}>
            <div
              className={`rounded-xl border px-4 py-4 ${i === 2 ? 'border-p bg-p text-p-ink' : 'border-p-line bg-bg'}`}
            >
              <p className="font-semibold">{n.t}</p>
              <p className={`mt-1 text-[0.82rem] leading-snug ${i === 2 ? 'opacity-85' : 'text-sub'}`}>{n.d}</p>
            </div>
            {i < 2 && (
              <span aria-hidden="true" className="self-center text-center font-mono text-[0.72rem] text-sub">
                <span className="hidden sm:inline">{i === 0 ? 'HTTPS →' : '/api →'}</span>
                <span className="sm:hidden">↓</span>
              </span>
            )}
          </Fragment>
        ))}
      </div>
      <p aria-hidden="true" className="pr-[18%] text-right font-mono text-[0.9rem] text-sub">
        ↓
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {stores.map((st) => (
          <div key={st.t} className="rounded-xl border border-dashed border-p-line bg-bg px-4 py-3">
            <p className="font-semibold">{st.t}</p>
            <p className="mt-0.5 text-[0.82rem] text-sub">{st.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 165 backend / 62 Angular / 3 Playwright, drawn as a pyramid. */
export function TestPyramid({ locale }: L) {
  const layers = fr(locale)
    ? [
        { n: 3, t: 'parcours Playwright', d: 'de bout en bout, stack Docker Compose complète', w: 34 },
        { n: 62, t: 'tests Angular', d: 'Vitest', w: 64 },
        { n: 165, t: 'tests backend', d: 'unitaires, @WebMvcTest, Testcontainers sur un vrai PostgreSQL', w: 100 },
      ]
    : [
        { n: 3, t: 'Playwright journeys', d: 'end to end, full Docker Compose stack', w: 34 },
        { n: 62, t: 'Angular tests', d: 'Vitest', w: 64 },
        { n: 165, t: 'backend tests', d: 'unit, @WebMvcTest, Testcontainers on a real PostgreSQL', w: 100 },
      ];
  return (
    <div className="flex flex-col items-center gap-2">
      {layers.map((l, i) => (
        <div
          key={l.t}
          className={`flex flex-col items-center justify-center rounded-lg px-4 py-3.5 text-center ${
            i === 2 ? 'bg-p text-p-ink' : i === 1 ? 'bg-p/70 text-p-ink' : 'border border-p bg-bg'
          }`}
          style={{ width: `${l.w}%`, minWidth: '11rem' }}
        >
          <p className="flex items-baseline gap-2">
            <span className="text-[1.6rem] font-semibold tabular-nums tracking-[-0.03em]">{l.n}</span>
            <span className="text-[0.92rem] font-medium">{l.t}</span>
          </p>
          <p className={`text-[0.8rem] ${i === 0 ? 'text-sub' : 'opacity-85'}`}>{l.d}</p>
        </div>
      ))}
    </div>
  );
}

/** Small motif for the homepage card. */
export function ShareVaultCardArt() {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${24 + i * 92} ${70 + (i % 2) * 18})`}>
          <rect
            width="72"
            height="62"
            rx="8"
            className={i === 3 ? 'fill-p' : 'fill-bg stroke-p-line'}
            strokeWidth="1.5"
          />
          <rect x="12" y="14" width="28" height="6" rx="3" className={i === 3 ? 'fill-p-ink' : 'fill-p'} />
          <rect
            x="12"
            y="28"
            width="46"
            height="5"
            rx="2.5"
            className={i === 3 ? 'fill-p-ink opacity-70' : 'fill-p-line'}
          />
          <rect
            x="12"
            y="40"
            width="36"
            height="5"
            rx="2.5"
            className={i === 3 ? 'fill-p-ink opacity-70' : 'fill-p-line'}
          />
          {i < 3 && <path d={`M76 31 h14`} className="stroke-p" strokeWidth="1.5" />}
        </g>
      ))}
      <g transform="translate(300 40)">
        <circle r="13" className="fill-p2" />
        <path d="M-5 0 l3.5 3.5 l7-7" className="stroke-bg" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
