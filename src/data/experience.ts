// Experience copy from the approved v3 reference (design-reference/MainV3.html).
// Text in [BRACKETS] is a placeholder for Juan to fill: keep it visible, never invent a replacement.
export interface ExperienceRole {
  title: string;
  dates: string;
  bullets: string[];
}
export interface ExperienceEntry {
  id: string;
  years: string;
  company: string;
  headline: string;
  headlineDates: string;
  roles: ExperienceRole[];
}

export const experienceIntro = {
  title: "Where I've built things",
  lede: 'Six years, three teams. Open a row to see what I shipped there.',
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'unico',
    years: '2024 – 26',
    company: 'Unico',
    headline: 'Software Engineer',
    headlineDates: 'Jul 2024 – Oct 2026 · promoted',
    roles: [
      {
        title: 'Software Engineer',
        dates: 'May 2025 – Oct 2026',
        bullets: [
          'Led an architecture refactor: split one global context into 7+ focused contexts, from planning to delivery',
          'Built the webhooks configuration panel and validation-creation changes in the Brazil dashboard',
          'Created GitHub Actions pipelines for quality, security and size checks, and deploys to DEV, UAT and production',
          'Cut camera startup from ~10s to 4.5–6s with SDK preloading',
          'Onboarded every new teammate up to their first production release',
        ],
      },
      {
        title: 'Frontend Engineer · promoted',
        dates: 'Jul 2024 – May 2025',
        bullets: [
          'Migrated Dashboard 3.0 from React to Next.js (12 screens, ~80–90% of the work): Lighthouse 32 → 84 desktop, 33 → 88 mobile',
          'Used Mixpanel and Sentry to find and fix errors, improving photo quality and device support',
        ],
      },
    ],
  },
  {
    id: 'antpack',
    years: '2022 – 24',
    company: 'Antpack',
    headline: 'Software Developer',
    headlineDates: 'Mar 2022 – May 2024',
    roles: [
      {
        title: 'Software Developer',
        dates: 'Mar 2022 – May 2024',
        bullets: [
          'Built e-commerce with payment gateway, product management and content editing',
          'Built an internal client dashboard with products, areas, statistics and real-time sales',
          'Built the full frontend of a web game for a candy company',
          'Led an internal project: AI auto-replies to social media messages with the OpenAI API',
          'Integrated HubSpot, S3, Cognito and Google Auth',
        ],
      },
    ],
  },
  {
    id: 'uan',
    years: '2019 – 22',
    company: 'UAN',
    headline: 'Intern → Junior Developer',
    headlineDates: 'Jul 2019 – Mar 2022',
    roles: [
      {
        title: 'Intern → Junior Developer',
        dates: 'Jul 2019 – Mar 2022',
        bullets: ['[ADD 1–2 HIGHLIGHTS]', 'Worked with Sybase databases'],
      },
    ],
  },
];
