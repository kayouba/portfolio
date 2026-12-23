import { defineConfig, defineCollection, s } from 'velite';

const projects = defineCollection({
  name: 'Project',
  pattern: 'projects/*.md',
  schema: s
    .object({
      slug: s.string(),
      locale: s.enum(['fr', 'en']),
      order: s.number(),
      category: s.enum(['software', 'data']),
      title: s.string(),
      chapo: s.string(),
      heroStats: s.array(
        s.object({
          value: s.string(),
          label: s.string(),
        })
      ),
      image: s.image(),
      imageAlt: s.string(),
      stack: s.array(s.string()),
      links: s.object({
        github: s.string().optional(),
        demo: s.string().optional(),
        article: s.string().optional(),
      }),
      body: s.markdown(),
      /** Native chart (see src/components/project-art/charts) shown instead of `image` on the project page. */
      heroChart: s.string().optional(),
      heroChartTitle: s.string().optional(),
      brief: s.array(s.object({ label: s.string(), text: s.string() })).optional(),
      briefTitle: s.string().optional(),
      storyTitle: s.string().optional(),
      /** Optional section for practitioners: short points, then its charts. */
      practice: s
        .object({
          title: s.string(),
          points: s.array(s.object({ title: s.string(), text: s.string() })),
        })
        .optional(),
      resultsTitle: s.string().optional(),
      charts: s
        .array(
          s.object({
            id: s.string(),
            title: s.string(),
            caption: s.string().optional(),
            /** where the chart sits: in the story, the practical section, the method or the results (default) */
            section: s.enum(['story', 'practice', 'method', 'results']).optional(),
          })
        )
        .optional(),
      limits: s.array(s.string()).optional(),
      reproduce: s
        .object({
          commands: s.string(),
          note: s.string().optional(),
        })
        .optional(),
      methodTitle: s.string().optional(),
      methodSteps: s
        .array(
          s.object({
            title: s.string(),
            text: s.string(),
          })
        )
        .optional(),
      extraStatsTitle: s.string().optional(),
      extraStats: s
        .array(
          s.object({
            value: s.string(),
            label: s.string(),
          })
        )
        .optional(),
      figuresTitle: s.string().optional(),
      figures: s
        .array(
          s.object({
            image: s.image(),
            imageAlt: s.string(),
            caption: s.string().optional(),
          })
        )
        .optional(),
    })
    .transform((data) => ({
      ...data,
      slugLocale: `${data.slug}.${data.locale}`,
    })),
});

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { projects },
});
