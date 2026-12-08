import { getTranslations } from 'next-intl/server';
import { SectionHeading } from './section-heading';

type Entry = {
  org: string;
  role: string;
  place: string;
  dates: string;
  bullets: string[];
  tags: string[];
};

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
                <h3 className="text-[1.3rem] font-semibold leading-tight tracking-[-0.015em]">{entry.org}</h3>
                <p className="mt-1 text-[0.98rem] text-accent">{entry.role}</p>
                {entry.bullets.length > 0 && (
                  <ul className="mt-5 flex max-w-[68ch] flex-col gap-2.5">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-5 text-[0.98rem] leading-relaxed text-ink">
                        <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-sub" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {entry.tags.length > 0 && (
                  <p className="mt-5 font-mono text-[0.75rem] text-sub">{entry.tags.join('  ·  ')}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
