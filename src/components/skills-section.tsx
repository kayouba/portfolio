import { getTranslations } from 'next-intl/server';
import { SectionHeading } from './section-heading';

export async function SkillsSection() {
  const t = await getTranslations('skills');
  const categories = t.raw('categories') as { title: string; tags: string[] }[];

  return (
    <section id="skills" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="04" eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div key={category.title} className="reveal border-t border-ink pt-5">
              <h3 className="text-[1rem] font-semibold tracking-[-0.01em]">{category.title}</h3>
              <ul className="mt-4 flex flex-col">
                {category.tags.map((tag) => (
                  <li key={tag} className="border-b border-rule py-2 text-[0.95rem] text-sub last:border-b-0">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
