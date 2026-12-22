// Stack cards (copy from the approved v3 reference) and which stack each project uses.
// Icons come from simple-icons; techs without an icon stay as text (see BRIEF.md).
export type StackKey = 'front' | 'back' | 'data' | 'tool';

export interface Tech {
  name: string;
  icon?: string; // simple-icons export name, e.g. "siReact"
}
export interface StackCard {
  key: StackKey;
  title: string;
  blurb: string;
  techs: Tech[];
}

export const stackIntro = {
  title: 'Frontend first.',
  accent: 'Across the stack.',
  lede: 'Pick a stack to see the projects where I used it.',
};

export const stackCards: StackCard[] = [
  {
    key: 'front',
    title: 'Frontend',
    blurb: 'Responsive, maintainable interfaces.',
    techs: [
      { name: 'React', icon: 'siReact' },
      { name: 'Next.js', icon: 'siNextdotjs' },
      { name: 'TypeScript', icon: 'siTypescript' },
      { name: 'Angular', icon: 'siAngular' },
      { name: 'Redux', icon: 'siRedux' },
      { name: 'Tailwind', icon: 'siTailwindcss' },
      { name: 'Sass', icon: 'siSass' },
      { name: 'Material UI', icon: 'siMui' },
      { name: 'Jest', icon: 'siJest' },
    ],
  },
  {
    key: 'back',
    title: 'Backend',
    blurb: 'APIs, auth and business logic.',
    techs: [
      { name: 'Node.js', icon: 'siNodedotjs' },
      { name: 'NestJS', icon: 'siNestjs' },
      { name: 'Express', icon: 'siExpress' },
      { name: 'Go', icon: 'siGo' },
      { name: 'REST' },
      { name: 'JWT', icon: 'siJsonwebtokens' },
      { name: 'Webhooks' },
      { name: 'OpenAI API' },
    ],
  },
  {
    key: 'data',
    title: 'Data & Cloud',
    blurb: 'Relational and NoSQL data on AWS.',
    techs: [
      { name: 'PostgreSQL', icon: 'siPostgresql' },
      { name: 'MongoDB', icon: 'siMongodb' },
      { name: 'TypeORM', icon: 'siTypeorm' },
      { name: 'AWS S3' },
      { name: 'Cognito' },
      { name: 'Sybase' },
    ],
  },
  {
    key: 'tool',
    title: 'Tooling & AI',
    blurb: 'CI/CD, monitoring, safe releases.',
    techs: [
      { name: 'GitHub Actions', icon: 'siGithubactions' },
      { name: 'Sentry', icon: 'siSentry' },
      { name: 'Mixpanel', icon: 'siMixpanel' },
      { name: 'LaunchDarkly' },
      { name: 'New Relic', icon: 'siNewrelic' },
      { name: 'Claude Code', icon: 'siClaude' },
      { name: 'Jira', icon: 'siJira' },
      { name: 'Figma', icon: 'siFigma' },
    ],
  },
];

// Project id -> stacks it uses. Becomes part of each project entry when the content collection lands.
export const projectStacks: Record<string, StackKey[]> = {
  dash: ['front', 'tool'],
  bio: ['front'],
  truf: ['front', 'back', 'data'],
  winis: ['front'],
  ebloqs: ['front'],
  gws: ['front', 'back'],
  admin: ['front', 'back'],
  ai: ['front', 'back'],
  brazil: ['front', 'back', 'data', 'tool'],
  sdk: ['front', 'tool'],
};
