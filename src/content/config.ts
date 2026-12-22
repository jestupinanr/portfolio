import { defineCollection, z } from 'astro:content';

// One JSON file per project. The Work rail on the home and the case study template both read it,
// so a project is written once. Text in [BRACKETS] is a placeholder for Juan: keep it visible, never invent it.
const tech = z.object({
  name: z.string(),
  icon: z.string().optional(), // simple-icons export name, e.g. "siReact"; omitted for text-only techs
});

const projects = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(), // position in the Work rail
      lede: z.string(),
      liveUrl: z.string().url().optional(), // public site, shown as a button in the intro
      meta: z.array(z.object({ label: z.string(), value: z.string() })), // Company/Client, Role, When, Team
      stack: z.array(tech), // intro chips
      cardStack: z.array(tech), // stack pill on the rail card
      stacks: z.array(z.enum(['front', 'back', 'data', 'tool'])), // which Stack cards light this project
      card: z.object({
        badge: z.string().optional(),
        blurb: z.string(),
        alt: z.string().optional(),
        metric: z.object({ value: z.string(), label: z.string() }).optional(),
        diagramStat: z.object({ value: z.string(), label: z.string() }).optional(),
      }),
      cover: z.object({
        image: image().optional(),
        alt: z.string().optional(),
        diagram: z.enum(['brazil', 'sdk']).optional(), // drawn components instead of a screenshot
        caption: z.string().optional(),
      }),
      result: z.discriminatedUnion('kind', [
        z.object({ kind: z.literal('text'), text: z.string() }),
        z.object({
          kind: z.literal('bars'),
          subtitle: z.string(),
          bars: z.array(
            z.object({
              label: z.string(),
              from: z.number(),
              to: z.number(),
              prefix: z.string().optional(),
              suffix: z.string().optional(),
            }),
          ),
          note: z.string().optional(),
          tags: z.array(z.string()).optional(),
        }),
      ]),
      problem: z.array(z.string()),
      builtTitle: z.string(), // "What I built" | "What I improved"
      built: z.array(z.object({ title: z.string(), text: z.string() })),
      decisions: z.array(z.object({ title: z.string(), text: z.string() })),
      next: z.string(), // slug of the next project
    }),
});

export const collections = { projects };
