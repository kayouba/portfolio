import { getTranslations, getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ThemeToggle } from './theme-toggle';

export async function Header() {
  const t = await getTranslations('nav');
  const theme = await getTranslations('theme');
  const locale = await getLocale();
  const otherLocale = locale === 'fr' ? 'en' : 'fr';

  const links = [
    { href: '/#about', label: t('about') },
    { href: '/#experience', label: t('experience') },
    { href: '/#projects', label: t('projects') },
    { href: '/#skills', label: t('skills') },
    { href: '/#contact', label: t('contact') },
  ];

  return (
    <header className="site-header sticky top-0 z-50 border-b border-transparent bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-[0.98rem] font-semibold tracking-[-0.01em]">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-accent font-mono text-[0.62rem] font-bold text-accent-ink"
          >
            KB
          </span>
          {t('brand')}
        </Link>

        <nav aria-label={t('menuLabel')} className="hidden items-center gap-7 text-[0.88rem] text-sub md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="link-underline transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href="/"
            locale={otherLocale}
            hrefLang={otherLocale}
            className="flex h-10 min-w-10 items-center justify-center rounded-full px-3 font-mono text-[0.72rem] font-semibold tracking-wider text-sub transition-colors hover:bg-surface hover:text-ink"
          >
            {t('langSwitch')}
          </Link>
          <ThemeToggle lightLabel={theme('light')} darkLabel={theme('dark')} />
          <details className="group relative md:hidden">
            <summary
              aria-label={t('menuLabel')}
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full transition-colors hover:bg-surface [&::-webkit-details-marker]:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="h-px w-[18px] bg-ink transition-transform group-open:translate-y-[3px] group-open:rotate-45" />
                <span className="h-px w-[18px] bg-ink transition-transform group-open:-translate-y-[3px] group-open:-rotate-45" />
              </span>
            </summary>
            <nav
              aria-label={t('menuLabel')}
              className="absolute right-0 top-[calc(100%+0.5rem)] flex w-56 flex-col rounded-xl border border-rule bg-bg p-2 text-[0.95rem]"
            >
              {links.map((link) => (
                <a key={link.href} href={link.href} className="rounded-lg px-3 py-3 text-sub transition-colors hover:bg-surface hover:text-ink">
                  {link.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
