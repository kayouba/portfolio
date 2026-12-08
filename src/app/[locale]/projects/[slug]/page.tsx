import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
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
  return {
    title: `${project.title} — Kayou Ba`,
    description: project.chapo,
    openGraph: {
      title: project.title,
      description: project.chapo,
      images: [{ url: `https://kayouba.pro${project.image.src}`, width: project.image.width, height: project.image.height }],
    },
  };
}

function StatRow({ stats, size = 'lg' }: { stats: { value: string; label: string }[]; size?: 'lg' | 'md' }) {
  return (
    <dl className="grid grid-cols-1 border-t border-rule sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col-reverse justify-end border-b border-rule py-5 sm:border-b-0 sm:pr-5 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-5"
        >
          <dt className="mt-2 text-[0.85rem] leading-snug text-sub">{stat.label}</dt>
          <dd
            className={`tabular-nums font-semibold leading-none tracking-[-0.03em] text-accent ${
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

function BlockTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em] text-balance">
      {children}
    </h2>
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="reading-progress" aria-hidden="true" />
      <Header />
      <main>
        <article className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/#projects"
              className="arrow-link-left inline-flex items-center gap-1.5 text-[0.9rem] text-sub transition-colors hover:text-ink"
            >
              <span className="arrow-glyph" aria-hidden="true">
                ←
              </span>
              {t('backToProjects')}
            </Link>

            <p className="mt-10 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">
              {t(`categories.${project.category}`)}
            </p>
            <h1 className="mt-4 text-[clamp(2.1rem,5.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance">
              {project.title}
            </h1>
            <p className="mt-6 text-[clamp(1.08rem,1.8vw,1.25rem)] leading-relaxed text-sub">{project.chapo}</p>

            <div className="mt-10">
              <StatRow stats={project.heroStats} />
            </div>

            {(project.links.demo || project.links.github) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-accent px-6 py-3 text-[0.92rem] font-semibold text-accent-ink transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
                  >
                    {t('visitDemo')} <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-ink/25 px-6 py-3 text-[0.92rem] font-semibold transition-colors hover:border-ink hover:bg-surface active:scale-[0.98]"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="figure-frame reveal mx-auto mt-14 max-w-5xl">
            <Image
              src={project.image}
              alt={project.imageAlt}
              placeholder="blur"
              className="h-auto w-full"
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
            />
          </div>

          <div className="mx-auto max-w-3xl">
            <div
              className="prose-body reveal mt-14 text-[1.08rem] leading-[1.8] text-ink"
              dangerouslySetInnerHTML={{ __html: project.body }}
            />

            {project.methodSteps && project.methodSteps.length > 0 && (
              <section className="reveal mt-20">
                {project.methodTitle && <BlockTitle>{project.methodTitle}</BlockTitle>}
                <ol className="mt-8 grid border-t border-rule sm:grid-cols-2 sm:gap-x-10">
                  {project.methodSteps.map((step, i) => (
                    <li key={step.title} className="grid grid-cols-[2.25rem_1fr] border-b border-rule py-6">
                      <span className="font-mono text-[0.78rem] tabular-nums text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-[1rem] font-semibold">{step.title}</h3>
                        <p className="mt-1.5 text-[0.94rem] leading-relaxed text-sub">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {project.extraStats && project.extraStats.length > 0 && (
              <section className="reveal mt-20">
                {project.extraStatsTitle && <BlockTitle>{project.extraStatsTitle}</BlockTitle>}
                <div className="mt-8">
                  <StatRow stats={project.extraStats} size="md" />
                </div>
              </section>
            )}

            {project.figures && project.figures.length > 0 && (
              <section className="mt-20">
                {project.figuresTitle && (
                  <div className="reveal">
                    <BlockTitle>{project.figuresTitle}</BlockTitle>
                  </div>
                )}
                <div className="mt-8 flex flex-col gap-14">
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
                          <span className="font-mono text-[0.75rem] tabular-nums text-accent">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{figure.caption}</span>
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-20 border-t border-rule pt-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">{t('stackLabel')}</p>
              <p className="mt-3 font-mono text-[0.85rem] leading-relaxed">{project.stack.join('  ·  ')}</p>
            </div>
          </div>
        </article>

        {next && next.slug !== project.slug && (
          <div className="border-t border-rule">
            <Link
              href={`/projects/${next.slug}`}
              className="arrow-link group mx-auto block max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
            >
              <div className="mx-auto max-w-3xl">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sub">{t('nextProject')}</p>
                <p className="mt-4 flex items-baseline justify-between gap-6 text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent">
                  <span className="text-balance">{next.title}</span>
                  <span className="arrow-glyph text-accent" aria-hidden="true">
                    →
                  </span>
                </p>
              </div>
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
