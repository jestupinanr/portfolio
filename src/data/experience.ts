// Experience facts come from src/data/profile.ts (the source of truth for dates and bullets);
// layout and the section copy come from the approved v3 reference.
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
        title: 'Software Engineer · promoted',
        dates: 'Jun 2025 – Oct 2026',
        bullets: [
          'Delivered full stack features from database to UI (per-country settings for Mexico and Brazil, process creation with email notifications, configurable privacy and help URLs).',
          'Built a webhooks configuration panel so clients could manage their own webhooks, plus the backend endpoint that returns its configuration.',
          'Created GitHub Actions pipelines for code quality, security vulnerabilities and file size checks, and deployments to DEV, UAT and production.',
          'Led a frontend architecture refactor of the most-used client portal (7 focused state modules, legacy code removed).',
          'Cut camera startup in the identity verification flow from ~10s to 4.5–6s on most tested devices.',
          'Helped new teammates get started, from setting up the project to their first production release.',
        ],
      },
      {
        title: 'Frontend Engineer',
        dates: 'Jul 2024 – May 2025',
        bullets: [
          'Migrated Dashboard 3.0 (client dashboard for Mexico) from React to Next.js, doing about 80–90% of the implementation.',
          'Improved Lighthouse Performance from 32 to 84 (desktop) and 33 to 88 (mobile).',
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
          'Built e-commerce platforms, ERP systems and internal tools with React, TypeScript, Next.js, Node.js and NestJS.',
          'Integrated AWS (S3, Cognito), HubSpot, Google Authentication and payment gateways.',
          'Led an internal AI project that automatically answered social media messages (launch postponed before it went live).',
        ],
      },
    ],
  },
  {
    id: 'uan',
    years: '2019 – 22',
    company: 'UAN',
    headline: 'Intern → Junior Developer',
    headlineDates: 'Jul 2019 – Apr 2022',
    roles: [
      {
        title: 'Junior Developer',
        dates: 'Feb 2020 – Apr 2022',
        bullets: [
          'Maintained and improved university web applications (JavaScript, jQuery, Bootstrap, JSP).',
        ],
      },
      {
        title: 'Software Development Intern',
        dates: 'Jul 2019 – Dec 2019',
        bullets: ['Technical documentation, UML diagrams, JSP/jQuery support.'],
      },
    ],
  },
];
