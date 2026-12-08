import { getTranslations, getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { projects } from '#site/content';
import { SectionHeading } from './section-heading';
import { ProjectCardArt, projectAccentClass, projectThemeClass } from './project-art/registry';

const CATEGORY_ORDER = ['software', 'data'] as const;

export async function ProjectsSection() {
  const t = await getTranslations('projects');
  const locale = await getLocale();
  const soon = t.raw('soonCard') as { title: string; description: string; tech: string[]; status: string };

  const published = projects.filter((p) => p.locale === locale).sort((a, b) => a.order - b.order);
  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    items: published.filter((p) => p.category === category),
  })).filter((g) => g.items.length > 0);

  let counter = 0;

  return (
    <section id="projects" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="03" eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

        {groups.map((group) => (
          <div key={group.category} className="mt-16">
            <h3 className="reveal flex items-baseline justify-between gap-4 border-b border-rule pb-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">
              {t(`categories.${group.category}`)}
              <span className="tabular-nums">{String(group.items.length).padStart(2, '0')}</span>
            </h3>

            <div className="flex flex-col">
              {group.items.map((project) => {
                counter += 1;
                const href = `/projects/${project.slug}` as const;
                return (
                  <article
                    key={project.slugLocale}
                    className={`reveal group relative grid gap-8 border-b border-rule py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 ${projectAccentClass(project.slug)}`}
                  >
                    <div className="flex flex-col">
                      <span className="flex items-center gap-2.5 font-mono text-[0.72rem] tabular-nums text-sub">
                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-p" />
                        {t('numberPrefix')} {String(counter).padStart(2, '0')}
                      </span>
                      <h4 className="mt-3 text-[clamp(1.45rem,2.6vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-balance">
                        <Link href={href} className="transition-colors hover:text-p">
                          {project.title}
                        </Link>
                      </h4>
                      <p className="mt-4 text-[1rem] leading-relaxed text-sub">{project.chapo}</p>

                      <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-rule pt-5">
                        {project.heroStats.map((stat) => (
                          <div key={stat.label} className="flex flex-col-reverse justify-end">
                            <dt className="mt-1.5 text-[0.78rem] leading-snug text-sub">{stat.label}</dt>
                            <dd className="tabular-nums text-[clamp(1.25rem,2.4vw,1.6rem)] font-semibold leading-none tracking-[-0.02em] text-p">
                              {stat.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <p className="mt-6 font-mono text-[0.72rem] leading-relaxed text-sub">{project.stack.join('  ·  ')}</p>

                      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-7 text-[0.92rem] font-semibold">
                        <Link href={href} className="arrow-link inline-flex items-center gap-1.5 text-p">
                          {t('readMore')}
                          <span className="arrow-glyph" aria-hidden="true">
                            →
                          </span>
                        </Link>
                        {project.links.demo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline text-ink"
                          >
                            {t('visitDemo')} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline text-ink"
                          >
                            GitHub <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <Link
                      href={href}
                      tabIndex={-1}
                      aria-hidden="true"
                      className={`relative block aspect-[400/220] self-start overflow-hidden rounded-2xl border border-p-line bg-p-tint p-4 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 ${
                        project.slug === 'f1' ? projectThemeClass('f1') : ''
                      }`}
                    >
                      <ProjectCardArt slug={project.slug} locale={locale} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        ))}

        <div className="reveal mt-10 flex flex-col gap-3 rounded-2xl border border-dashed border-rule px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-3">
              <span className="font-semibold">{soon.title}</span>
              <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wide text-sub">
                {soon.status}
              </span>
            </p>
            <p className="mt-1.5 max-w-[62ch] text-[0.92rem] leading-relaxed text-sub">{soon.description}</p>
          </div>
          <p className="shrink-0 font-mono text-[0.72rem] text-sub">{soon.tech.join('  ·  ')}</p>
        </div>
      </div>
    </section>
  );
}
