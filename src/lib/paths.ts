export type PathDetail = {
  slug: string;
  title: string;
  summary: string;
  narrative: string;
  learn: string[];
  wins: string[];
  tools: string[];
  suggestedPosts: string[];
};

export const PATHS: PathDetail[] = [
  {
    slug: 'web-builder',
    title: 'Web Builder',
    summary: 'Craft premium web experiences that feel like playable stories.',
    narrative:
      'You learn to ship landing pages, narrative flows, and high-converting experiences without losing your creative spark.',
    learn: ['Layout systems and hero architecture', 'Conversion copy that still feels cinematic', 'Performance-first UI'],
    wins: ['Ship a single-page story site', 'Design a CTA flow that feels like a quest', 'Launch a personal homepage'],
    tools: ['Story-layout kit', 'Narrative CTA builder', 'Performance compass'],
    suggestedPosts: ['forest-of-clarity', 'cta-as-quest', 'landing-pages-with-soul'],
  },
  {
    slug: 'seo-explorer',
    title: 'SEO Explorer',
    summary: 'Turn search into a map instead of a maze.',
    narrative:
      'You study how Google sees the forest and build a compass of keywords, intent, and technical signals.',
    learn: ['Keyword intent mapping', 'Technical SEO rituals', 'Content hubs with internal paths'],
    wins: ['Build a 10-keyword plan', 'Fix the top 5 SEO leaks', 'Create a topic cluster'],
    tools: ['Intent map', 'SERP radar', 'On-page checklist'],
    suggestedPosts: ['search-as-map', 'internal-links-as-trails', 'forest-of-clarity'],
  },
  {
    slug: 'automation-tinkerer',
    title: 'Automation Tinkerer',
    summary: 'Build tiny machines that save hours and feel like magic.',
    narrative:
      'You experiment with no-code and lightweight scripts to automate the boring parts of building a business.',
    learn: ['Workflow mapping', 'Automation safety checks', 'Trigger-based systems'],
    wins: ['Automate a weekly report', 'Build a data capture ritual', 'Create a reusable checklist'],
    tools: ['Workflow map', 'Automation risk scan', 'Trigger library'],
    suggestedPosts: ['tiny-machines', 'systems-over-hacks', 'forest-of-clarity'],
  },
  {
    slug: 'content-systems',
    title: 'Content Systems',
    summary: 'Write once, publish many, stay consistent.',
    narrative:
      'You build a content engine that keeps your voice intact while scaling across channels.',
    learn: ['Editorial calendars', 'Content repurposing', 'Voice consistency'],
    wins: ['Publish a 4-week content plan', 'Create a reusable outline kit', 'Ship a lead magnet'],
    tools: ['Outline vault', 'Content remix planner', 'Voice guardrails'],
    suggestedPosts: ['content-engine', 'systems-over-hacks', 'landing-pages-with-soul'],
  },
  {
    slug: 'affiliate-architect',
    title: 'Affiliate Architect',
    summary: 'Design ethical revenue paths with clear disclosure and trust.',
    narrative:
      "You learn to weave affiliate offers into your story without losing the reader's trust.",
    learn: ['Disclosure clarity', 'Offer positioning', 'Trust-first recommendations'],
    wins: ['Draft a disclosure page', 'Map three affiliate funnels', 'Create a comparison table'],
    tools: ['Trust checklist', 'Offer framing deck', 'Disclosure builder'],
    suggestedPosts: ['trust-before-revenue', 'affiliate-ethics', 'systems-over-hacks'],
  },
];
