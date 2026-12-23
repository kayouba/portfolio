import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ProjectChart, projectThemeClass } from '@/components/project-art/registry';
import { CheckerStrip, PitchMotif, TimingTower, VerdictStamp } from '@/components/project-art/sport-art';
import { projects } from '#site/content';

export function generateStaticParams() {
  return projects.map((project) => ({ locale: project.locale, slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.locale === locale && p.slug === slug);
  if (!project) return {};
  // Each project page is its own canonical URL (the layout's canonical points to the homepage).
  const pageUrl = (l: string) => `https://kayouba.pro${l === 'en' ? '/en' : ''}/projects/${slug}`;
  const languages = Object.fromEntries(
    projects.filter((p) => p.slug === slug).map((p) => [p.locale, pageUrl(p.locale)])
  );
  return {
    title: `${project.title} | Kayou Ba`,
    description: project.chapo,
    alternates: {
      canonical: pageUrl(locale),
      languages: { ...languages, 'x-default': pageUrl('fr') },
    },
    openGraph: {
      url: pageUrl(locale),
      title: project.title,
      description: project.chapo,
      images: [{ url: `https://kayouba.pro${project.image.src}`, width: project.image.width, height: project.image.height }],
    },
  };
}

function StatRow({ stats, size = 'lg' }: { stats: { value: string; label: string }[]; size?: 'lg' | 'md' }) {
  return (
    <dl className="grid grid-cols-1 border-t border-p-line sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col-reverse justify-end border-b border-p-line py-5 sm:border-b-0 sm:pr-5 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-5"
        >
          <dt className="mt-2 text-[0.85rem] leading-snug text-sub">{stat.label}</dt>
          <dd
            className={`tabular-nums font-semibold leading-none tracking-[-0.03em] text-p ${
              size === 'lg' ? 'text-[clamp(2rem,4.5vw,2.8rem)]' : 'text-[clamp(1.5rem,3vw,2rem)]'
            }`}
          >
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-p-line pt-10">
      <h2 className="reveal text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em] text-balance">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function ChartFigure({ id, title, caption, locale }: { id: string; title: string; caption?: string; locale: string }) {
  return (
    <figure className="reveal">
      <h3 className="text-[1.02rem] font-semibold">{title}</h3>
      <div className="mt-5 rounded-2xl border border-p-line bg-bg p-5 sm:p-7">
        <ProjectChart id={id} locale={locale} caption={title} />
      </div>
      {caption && <figcaption className="mt-4 text-[0.92rem] leading-relaxed text-sub">{caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const siblings = projects.filter((p) => p.locale === locale).sort((a, b) => a.order - b.order);
  const index = siblings.findIndex((p) => p.slug === slug);
  const project = siblings[index];
  if (!project) notFound();
  const next = siblings[(index + 1) % siblings.length];

  const t = await getTranslations('projects');
  const tp = await getTranslations('projects.page');

  const charts = project.charts ?? [];
  const methodCharts = charts.filter((c) => c.section === 'method');
  const storyCharts = charts.filter((c) => c.section === 'story');
  const practiceCharts = charts.filter((c) => c.section === 'practice');
  const resultCharts = charts.filter((c) => !c.section || c.section === 'results');
  const hasMethod = (project.methodSteps?.length ?? 0) > 0 || methodCharts.length > 0;
  const hasResults = resultCharts.length > 0 || (project.extraStats?.length ?? 0) > 0;

  const toc = [
    project.brief && { id: 'en-bref', label: project.briefTitle ?? tp('brief') },
    { id: 'projet', label: project.storyTitle ?? tp('story') },
    project.practice && { id: 'pratique', label: project.practice.title },
    hasMethod && { id: 'methode', label: tp('method') },
    hasResults && { id: 'resultats', label: tp('results') },
    (project.figures?.length ?? 0) > 0 && { id: 'figures', label: tp('figures') },
    (project.limits?.length ?? 0) > 0 && { id: 'limites', label: tp('limits') },
    project.reproduce && { id: 'reproduire', label: tp('reproduce') },
    { id: 'stack', label: tp('stack') },
  ].filter(Boolean) as { id: string; label: string }[];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: project.title,
    description: project.chapo,
    image: `https://kayouba.pro${project.image.src}`,
    inLanguage: locale,
    author: { '@type': 'Person', name: 'Kayou Ba', url: 'https://kayouba.pro' },
    url: `https://kayouba.pro${locale === 'en' ? '/en' : ''}/projects/${project.slug}`,
  };

  return (
    <div className={`project-shell ${projectThemeClass(project.slug)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="reading-progress" aria-hidden="true" />
      <Header />
      <main>
        {/* Hero band in the project's identity */}
        <section className="relative overflow-hidden border-b border-p-line bg-p-tint">
          {project.slug === 'underperformance' && (
            <PitchMotif className="pointer-events-none absolute -right-10 bottom-[-40px] hidden w-[420px] opacity-25 md:block" />
          )}
          {project.slug === 'f1' && <CheckerStrip className="absolute right-0 top-0 h-6 w-40 opacity-80" />}
          <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
            <Link
              href="/#projects"
              className="arrow-link-left inline-flex items-center gap-1.5 text-[0.9rem] text-sub transition-colors hover:text-ink"
            >
              <span className="arrow-glyph" aria-hidden="true">
                ←
              </span>
              {t('backToProjects')}
            </Link>

            <div className="mt-10 max-w-3xl">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-p">
                {t(`categories.${project.category}`)}
              </p>
              <h1 className="mt-4 text-[clamp(2.1rem,5.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance">
                {project.title}
              </h1>
              <p className="mt-6 text-[clamp(1.08rem,1.8vw,1.25rem)] leading-relaxed text-sub">{project.chapo}</p>
              {project.slug === 'underperformance' && (
                <div className="mt-6">
                  <VerdictStamp label={tp('verdict')} />
                </div>
              )}

              <div className="mt-10">
                <StatRow stats={project.heroStats} />
              </div>

              {(project.links.demo || project.links.article || project.links.github) && (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-p px-6 py-3 text-[0.92rem] font-semibold text-p-ink transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
                    >
                      {t('visitDemo')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.links.article && (
                    <a
                      href={project.links.article}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-p px-6 py-3 text-[0.92rem] font-semibold text-p-ink transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
                    >
                      {t('readArticle')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-ink/25 px-6 py-3 text-[0.92rem] font-semibold transition-colors hover:border-ink hover:bg-bg active:scale-[0.98]"
                    >
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Lead figure: native chart when available, otherwise the image */}
        <div className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
          {project.heroChart ? (
            <figure className="reveal rounded-2xl border border-p-line bg-bg p-5 sm:p-8">
              {project.heroChartTitle && (
                <figcaption className="mb-6 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-sub">
                  {project.heroChartTitle}
                </figcaption>
              )}
              <ProjectChart id={project.heroChart} locale={locale} caption={project.imageAlt} />
            </figure>
          ) : (
            <div className="figure-frame reveal">
              <Image
                src={project.image}
                alt={project.imageAlt}
                placeholder="blur"
                className="h-auto w-full"
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
              />
            </div>
          )}
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
          {/* Sticky table of contents (desktop) */}
          <aside className="hidden lg:block">
            <nav aria-label={tp('onThisPage')} className="toc sticky top-24">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-sub">{tp('onThisPage')}</p>
              <ol className="mt-4 border-l border-p-line">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.88rem] text-sub hover:border-p hover:text-ink focus-visible:border-p"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="flex min-w-0 max-w-3xl flex-col gap-16">
            {project.brief && (
              <section id="en-bref" className="scroll-mt-24">
                <div className="reveal rounded-2xl border border-p-line bg-p-tint p-6 sm:p-8">
                  <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-p">{project.briefTitle ?? tp('brief')}</h2>
                  <dl className="mt-5 flex flex-col">
                    {project.brief.map((row) => (
                      <div
                        key={row.label}
                        className="grid gap-1 border-t border-p-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[150px_1fr] sm:gap-6"
                      >
                        <dt className="text-[0.88rem] font-semibold">{row.label}</dt>
                        <dd className="text-[0.98rem] leading-relaxed text-sub">{row.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            )}

            <Section id="projet" title={project.storyTitle ?? tp('story')}>
              <div
                className="prose-body reveal text-[1.08rem] leading-[1.8] text-ink"
                dangerouslySetInnerHTML={{ __html: project.body }}
              />
              {storyCharts.map((c) => (
                <div key={c.id} className="mt-12">
                  <ChartFigure id={c.id} title={c.title} caption={c.caption} locale={locale} />
                </div>
              ))}
            </Section>

            {project.practice && (
              <Section id="pratique" title={project.practice.title}>
                <ul className="reveal border-t border-p-line">
                  {project.practice.points.map((point) => (
                    <li key={point.title} className="border-b border-p-line py-5">
                      <h3 className="text-[1.02rem] font-semibold">{point.title}</h3>
                      <p className="mt-1.5 text-[0.98rem] leading-relaxed text-sub">{point.text}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-14 flex flex-col gap-14">
                  {practiceCharts.map((c) => (
                    <ChartFigure key={c.id} id={c.id} title={c.title} caption={c.caption} locale={locale} />
                  ))}
                </div>
              </Section>
            )}

            {hasMethod && (
              <Section id="methode" title={project.methodTitle ?? tp('method')}>
                {project.methodSteps && project.methodSteps.length > 0 && (
                  <div className="reveal">
                    {project.slug === 'f1' ? (
                      <TimingTower steps={project.methodSteps} locale={locale} />
                    ) : (
                      <ol className="grid border-t border-p-line sm:grid-cols-2 sm:gap-x-10">
                        {project.methodSteps.map((step, i) => (
                          <li key={step.title} className="grid grid-cols-[2.25rem_1fr] border-b border-p-line py-6">
                            <span className="font-mono text-[0.78rem] tabular-nums text-p">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <div>
                              <h3 className="text-[1rem] font-semibold">{step.title}</h3>
                              <p className="mt-1.5 text-[0.94rem] leading-relaxed text-sub">{step.text}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}
                {methodCharts.length > 0 && (
                  <div className="mt-14 flex flex-col gap-14">
                    {methodCharts.map((c) => (
                      <ChartFigure key={c.id} id={c.id} title={c.title} caption={c.caption} locale={locale} />
                    ))}
                  </div>
                )}
              </Section>
            )}

            {hasResults && (
              <Section id="resultats" title={project.resultsTitle ?? tp('results')}>
                <div className="flex flex-col gap-14">
                  {resultCharts.map((c) => (
                    <ChartFigure key={c.id} id={c.id} title={c.title} caption={c.caption} locale={locale} />
                  ))}
                  {project.extraStats && project.extraStats.length > 0 && (
                    <div className="reveal">
                      {project.extraStatsTitle && <h3 className="mb-5 text-[1.02rem] font-semibold">{project.extraStatsTitle}</h3>}
                      <StatRow stats={project.extraStats} size="md" />
                    </div>
                  )}
                </div>
              </Section>
            )}

            {project.figures && project.figures.length > 0 && (
              <Section id="figures" title={project.figuresTitle ?? tp('figures')}>
                <div className="flex flex-col gap-14">
                  {project.figures.map((figure, i) => (
                    <figure key={i} className="reveal">
                      <div className="figure-frame">
                        <Image
                          src={figure.image}
                          alt={figure.imageAlt}
                          placeholder="blur"
                          className="h-auto w-full"
                          sizes="(min-width: 768px) 768px, 100vw"
                        />
                      </div>
                      {figure.caption && (
                        <figcaption className="mt-4 flex gap-3 text-[0.9rem] leading-relaxed text-sub">
                          <span className="font-mono text-[0.75rem] tabular-nums text-p">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{figure.caption}</span>
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </Section>
            )}

            {project.limits && project.limits.length > 0 && (
              <Section id="limites" title={tp('limits')}>
                <ul className="reveal flex flex-col gap-3">
                  {project.limits.map((limit) => (
                    <li key={limit} className="relative pl-6 text-[1rem] leading-relaxed">
                      <span aria-hidden="true" className="absolute left-0 top-[0.35em] font-mono text-[0.8rem] text-p2">
                        !
                      </span>
                      {limit}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {project.reproduce && (
              <Section id="reproduire" title={tp('reproduce')}>
                <div className="reveal overflow-hidden rounded-xl border border-p-line">
                  <pre className="overflow-x-auto bg-p-tint p-5 font-mono text-[0.84rem] leading-[1.75]">
                    <code>{project.reproduce.commands}</code>
                  </pre>
                  {project.reproduce.note && (
                    <p className="border-t border-p-line px-5 py-3 text-[0.88rem] leading-relaxed text-sub">
                      {project.reproduce.note}
                    </p>
                  )}
                </div>
              </Section>
            )}

            <Section id="stack" title={tp('stack')}>
              <ul className="reveal flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-p-line px-3 py-1.5 font-mono text-[0.78rem]">
                    {tech}
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>

        {next && next.slug !== project.slug && (
          // Takes the next project's colours, except on the F1 page: lighter identities
          // only redefine the accent, which would clash with F1's forced dark base.
          <div className={`border-t border-p-line ${project.slug === 'f1' ? '' : projectThemeClass(next.slug)}`}>
            <Link href={`/projects/${next.slug}`} className="arrow-link group block bg-p-tint">
              <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">{t('nextProject')}</p>
                <p className="mt-4 flex max-w-4xl items-baseline justify-between gap-6 text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.025em] text-ink transition-colors group-hover:text-p">
                  <span className="text-balance">{next.title}</span>
                  <span className="arrow-glyph text-p" aria-hidden="true">
                    →
                  </span>
                </p>
              </div>
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
