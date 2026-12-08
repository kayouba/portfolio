import { getTranslations } from 'next-intl/server';
import { SectionHeading } from './section-heading';

export async function AboutSection() {
  const t = await getTranslations('about');
  const stats = t.raw('stats') as { value: string; unit: string; label: string }[];

  return (
    <section id="about" className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <SectionHeading index="01" eyebrow={t('eyebrow')} title={t('title')} />

        <div className="reveal lg:pt-12">
          <p className="text-[1.12rem] leading-[1.75] text-ink">{t('bio')}</p>

          <dl className="mt-10 grid grid-cols-3 border-t border-rule">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end pt-5 pr-3 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4 sm:[&:not(:first-child)]:pl-6">
                <dt className="mt-2 text-[0.82rem] leading-snug text-sub">{stat.label}</dt>
                <dd className="tabular-nums text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-none tracking-[-0.03em] text-accent">
                  {stat.value}
                  <span className="ml-0.5 text-[0.5em] font-medium tracking-normal text-sub">{stat.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
