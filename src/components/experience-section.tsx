import { getTranslations } from 'next-intl/server';
import { SectionHeading } from './section-heading';
import { LogoTile } from './org-logo';

type Phase = {
  title: string;
  period: string;
  bullets: string[];
  tags: string[];
};

type Entry = {
  org: string;
  role: string;
  place: string;
  dates: string;
  bullets: string[];
  tags: string[];
  phases?: Phase[];
  logo?: string;
};

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-4 flex max-w-[68ch] flex-col gap-2.5">
      {items.map((bullet) => (
        <li key={bullet} className="relative pl-5 text-[0.98rem] leading-relaxed text-ink">
          <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-sub" />
          {bullet}
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return <p className="mt-4 font-mono text-[0.75rem] leading-relaxed text-sub">{items.join('  ·  ')}</p>;
}

export async function ExperienceSection() {
  const t = await getTranslations('experience');
  const items = t.raw('items') as Entry[];

  return (
    <section id="experience" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="02" eyebrow={t('eyebrow')} title={t('title')} />

        <ol className="mt-14 border-t border-rule">
          {items.map((entry) => (
            <li
              key={`${entry.org}-${entry.dates}`}
              className="reveal grid gap-3 border-b border-rule py-9 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <div>
                <p className="font-mono text-[0.78rem] tabular-nums text-sub">{entry.dates}</p>
                <p className="mt-1 text-[0.85rem] text-sub">{entry.place}</p>
              </div>
              <div>
                <div className="flex items-center gap-4">
                  {entry.logo && <LogoTile logo={entry.logo} name={entry.org.split(' — ')[0] ?? entry.org} />}
                  <div>
                    <h3 className="text-[1.3rem] font-semibold leading-tight tracking-[-0.015em]">{entry.org}</h3>
                    <p className="mt-1 text-[0.98rem] text-accent">{entry.role}</p>
                  </div>
                </div>

                <Bullets items={entry.bullets} />
                <Tags items={entry.tags} />

                {entry.phases && entry.phases.length > 0 && (
                  <div className="mt-6 flex flex-col gap-7">
                    {entry.phases.map((phase) => (
                      <div key={phase.title} className="border-l border-rule pl-5">
                        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="text-[1.02rem] font-semibold">{phase.title}</span>
                          <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-sub">{phase.period}</span>
                        </p>
                        <Bullets items={phase.bullets} />
                        <Tags items={phase.tags} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
