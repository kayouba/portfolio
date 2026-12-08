import { getTranslations } from 'next-intl/server';
import { SectionHeading } from './section-heading';

export async function ContactSection() {
  const t = await getTranslations('contact');
  const certT = await getTranslations('certifications');
  const items = certT.raw('items') as { title: string; detail: string }[];

  const links = [
    { label: 'LinkedIn', text: t('linkedin'), href: t('linkedinUrl') },
    { label: 'GitHub', text: t('github'), href: t('githubUrl') },
  ];

  return (
    <section id="contact" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="05" eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="reveal">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">{t('copyHint')}</p>
            <a
              href={`mailto:${t('email')}`}
              className="arrow-link mt-3 inline-flex flex-wrap items-baseline gap-x-3 break-all text-[clamp(1.5rem,4.2vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em] text-accent"
            >
              <span className="link-underline">{t('email')}</span>
              <span className="arrow-glyph text-[0.7em]" aria-hidden="true">
                →
              </span>
            </a>

            <ul className="mt-10 border-t border-rule">
              {links.map((link) => (
                <li key={link.label} className="border-b border-rule">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-accent"
                  >
                    <span className="w-24 shrink-0 text-[0.9rem] text-sub">{link.label}</span>
                    <span className="flex-1 font-mono text-[0.9rem]">{link.text}</span>
                    <span aria-hidden="true" className="text-sub transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal">
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">{certT('title')}</h3>
            <ul className="mt-3 border-t border-rule">
              {items.map((item) => (
                <li key={item.title} className="border-b border-rule py-4">
                  <p className="text-[0.98rem] font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-[0.88rem] text-sub">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
