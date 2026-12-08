import { ColumnChart, CompareBars, SplitBar, type Bar } from './charts';
import { Architecture, HashChain, RequestFlow, ShareVaultCardArt, SqlSnippet, TestPyramid } from './sharevault-art';
import {
  CompetitionForest,
  F1CardArt,
  FootballCardArt,
  FormatStrip,
  StartGrid,
  ThirdsRanking,
  WorldCupCardArt,
} from './sport-art';

/** Theme class applied to a project's page (F1 forces a dark base). */
export function projectThemeClass(slug: string) {
  return `pt-${slug}`;
}

/** Accent-only variant for places that must keep the site's base colours (homepage cards). */
export function projectAccentClass(slug: string) {
  return slug === 'f1' ? 'pt-f1-accent' : `pt-${slug}`;
}

const pct = (v: number, locale: string, digits = 1) =>
  locale === 'fr' ? `${v.toFixed(digits).replace('.', ',')} %` : `${v.toFixed(digits)}%`;
const dec = (v: number, locale: string) => (locale === 'fr' ? v.toFixed(3).replace('.', ',') : v.toFixed(3));

/**
 * Native charts and diagrams, referenced by id from the project Markdown
 * (`heroChart`, `charts[].id`). Values come from each project's repository:
 * cdm2026-troisiemes/outputs/*.csv, f1-analysis/data/raw/f1_results_2023_2025.csv,
 * football-underperformance/README.md, sharevault/README.md.
 */
export function ProjectChart({ id, locale, caption }: { id: string; locale: string; caption: string }) {
  const fr = locale === 'fr';
  switch (id) {
    case 'wc-qualif': {
      const raw = [0.01, 1.87, 57.29, 99.45, 100, 100];
      const bars: Bar[] = raw.map((v, i) => ({
        label: fr ? `${i + 1} pt${i ? 's' : ''}` : `${i + 1} pt${i ? 's' : ''}`,
        value: v,
        display: v < 0.1 ? (fr ? '< 0,1 %' : '< 0.1%') : v === 100 ? (fr ? '100 %' : '100%') : pct(v, locale),
        muted: i < 2,
      }));
      return (
        <ColumnChart
          bars={bars}
          max={100}
          caption={caption}
          head={[
            fr ? 'Points du troisième' : 'Third-placed points',
            fr ? 'Probabilité de qualification' : 'Qualification probability',
          ]}
          threshold={{ value: 50, label: fr ? 'pile ou face · 50 %' : 'coin flip · 50%' }}
        />
      );
    }
    case 'wc-distribution': {
      const raw = [3.0, 11.8, 43.4, 39.1, 0.3, 2.4];
      const bars: Bar[] = raw.map((v, i) => ({
        label: `${i + 1} pt${i ? 's' : ''}`,
        value: v,
        display: pct(v, locale),
        muted: i !== 2,
      }));
      return (
        <ColumnChart
          bars={bars}
          max={50}
          caption={caption}
          head={[
            fr ? 'Points du troisième' : 'Third-placed points',
            fr ? 'Part des troisièmes' : 'Share of third-placed teams',
          ]}
        />
      );
    }
    case 'wc-match-model':
      return (
        <SplitBar
          parts={[
            { label: fr ? 'Victoire équipe A' : 'Team A wins', value: 38, display: fr ? '38 %' : '38%' },
            { label: fr ? 'Match nul' : 'Draw', value: 24, display: fr ? '24 %' : '24%' },
            { label: fr ? 'Victoire équipe B' : 'Team B wins', value: 38, display: fr ? '38 %' : '38%' },
          ]}
          caption={caption}
          head={[fr ? 'Issue' : 'Outcome', fr ? 'Probabilité' : 'Probability']}
        />
      );
    case 'wc-thirds':
      return <ThirdsRanking locale={locale} />;
    case 'wc-format':
      return <FormatStrip locale={locale} />;

    case 'f1-correlation': {
      const raw: [string, number][] = [
        ['2023', 0.596],
        ['2024', 0.748],
        ['2025', 0.652],
      ];
      return (
        <ColumnChart
          bars={raw.map(([label, value]) => ({ label, value, display: dec(value, locale) }))}
          max={1}
          caption={caption}
          head={[
            fr ? 'Saison' : 'Season',
            fr ? 'Corrélation qualification → résultat' : 'Qualifying → result correlation',
          ]}
          threshold={{ value: 0.8, label: fr ? 'seuil de « crise » · 0,80' : '“crisis” threshold · 0.80' }}
        />
      );
    }
    case 'f1-pole': {
      const raw: [string, number, string][] = [
        ['2023', 68.2, '15/22'],
        ['2024', 50.0, '12/24'],
        ['2025', 66.7, '16/24'],
      ];
      return (
        <ColumnChart
          bars={raw.map(([label, value, frac]) => ({
            label: `${label} · ${frac}`,
            value,
            display: pct(value, locale),
            muted: label !== '2024',
          }))}
          max={100}
          caption={caption}
          head={[
            fr ? 'Saison · poles converties' : 'Season · poles converted',
            fr ? 'Taux pole → victoire' : 'Pole-to-win rate',
          ]}
        />
      );
    }
    case 'f1-grid':
      return <StartGrid locale={locale} />;

    case 'fb-penalty':
      return (
        <CompareBars
          bars={[
            { label: fr ? 'Après un penalty raté' : 'After a missed penalty', value: 5.2, display: pct(5.2, locale) },
            {
              label: fr ? 'Après un penalty marqué' : 'After a scored penalty',
              value: 8.7,
              display: pct(8.7, locale),
              muted: true,
            },
          ]}
          max={10}
          caption={caption}
          head={[
            fr ? 'Situation' : 'Situation',
            fr ? 'Risque d’encaisser dans les 10 minutes' : 'Risk of conceding within 10 minutes',
          ]}
        />
      );
    case 'fb-missed':
      return (
        <CompareBars
          bars={[
            {
              label: fr ? 'Après une grosse occasion ratée (xG ≥ 0,4)' : 'After a big chance missed (xG ≥ 0.4)',
              value: 9.9,
              display: pct(9.9, locale),
            },
            {
              label: fr ? 'Après une grosse occasion marquée' : 'After a big chance scored',
              value: 9.3,
              display: pct(9.3, locale),
              muted: true,
            },
          ]}
          max={12}
          caption={caption}
          head={[
            fr ? 'Situation' : 'Situation',
            fr ? 'Risque d’encaisser dans les 10 minutes' : 'Risk of conceding within 10 minutes',
          ]}
        />
      );
    case 'fb-competitions':
      return <CompetitionForest locale={locale} />;

    case 'sv-architecture':
      return <Architecture locale={locale} />;
    case 'sv-tests':
      return <TestPyramid locale={locale} />;
    case 'sv-flow':
      return <RequestFlow locale={locale} />;
    case 'sv-chain':
      return <HashChain locale={locale} />;
    case 'sv-sql':
      return <SqlSnippet locale={locale} />;
    default:
      return null;
  }
}

export function ProjectCardArt({ slug, locale }: { slug: string; locale: string }) {
  switch (slug) {
    case 'sharevault':
      return <ShareVaultCardArt />;
    case 'underperformance':
      return <FootballCardArt stamp={locale === 'fr' ? 'MYTHE' : 'MYTH'} />;
    case 'cdm2026':
      return <WorldCupCardArt />;
    case 'f1':
      return <F1CardArt />;
    default:
      return null;
  }
}
