import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { LogoMono } from './org-logo';

export async function Hero() {
  const t = await getTranslations('hero');
  const roles = t.raw('roles') as string[];
  const signals = t.raw('signals') as { label: string; value: string }[];
  const tx = await getTranslations('experience');
  const orgs = (tx.raw('items') as { org: string; logo?: string }[]).filter((o) => o.logo);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <p className="flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-rule px-3 py-1.5 font-mono text-[0.75rem] text-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {t('available')}
            </span>
          </p>

          <h1 className="mt-7 text-[clamp(3rem,8.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            {t('name')}
          </h1>

          <p className="mt-5 text-[clamp(1.15rem,2.2vw,1.45rem)] font-medium leading-snug tracking-[-0.01em]">
            {roles.map((role, i) => (
              <span key={role}>
                <span className={i === 0 ? 'text-accent' : 'text-ink'}>{role}</span>
                {i < roles.length - 1 && (
                  <span aria-hidden="true" className="px-2.5 text-sub">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          <p className="mt-6 max-w-[48ch] text-[1.08rem] leading-relaxed text-sub">{t('pitch')}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-accent px-6 py-3 text-[0.92rem] font-semibold text-accent-ink transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              {t('ctaPrimary')}
            </a>
            <a
              href="/Kayou_BA_CV.pdf"
              className="rounded-full border border-ink/25 px-6 py-3 text-[0.92rem] font-semibold text-ink transition-colors duration-150 hover:border-ink hover:bg-surface active:scale-[0.98]"
            >
              {t('ctaSecondary')}
            </a>
            <a
              href="#projects"
              className="arrow-link-down inline-flex items-center gap-1.5 px-2 py-3 text-[0.92rem] text-sub transition-colors hover:text-ink"
            >
              {t('jumpToProjects')}
              <span className="arrow-glyph" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>

        <div className="order-first w-28 sm:w-36 lg:order-none lg:w-[320px]">
          <div className="overflow-hidden rounded-full border border-rule bg-surface lg:rounded-2xl">
            <Image
              src="/portrait.jpg"
              alt={t('portraitAlt')}
              width={591}
              height={591}
              priority
              className="h-auto w-full"
              sizes="(min-width: 1024px) 320px, 144px"
            />
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-5">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-sub">{t('logosLabel')}</span>
        {orgs.map((o) => (
          <span key={o.logo} className="text-sub/80 transition-colors hover:text-ink">
            <LogoMono logo={o.logo!} name={o.org.split(' — ')[0] ?? o.org} height={o.logo === 'sopra-steria' ? 18 : o.logo === 'cma-cgm' ? 40 : 30} />
          </span>
        ))}
      </div>

      <dl className="mt-10 grid grid-cols-1 border-t border-rule sm:grid-cols-3">
        {signals.map((signal) => (
          <div key={signal.label} className="border-b border-rule py-5 sm:border-b-0 sm:pr-6 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-6">
            <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-sub">{signal.label}</dt>
            <dd className="mt-1.5 text-[1rem] font-medium">{signal.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
