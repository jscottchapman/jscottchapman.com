import { skills } from './skills';

export interface Project {
  slug: string;
  name: string;
  description: string;
  status: 'In design' | 'In progress' | 'Published' | 'Complete';
  href: string;
  artifact?: { label: string; url: string };
  youtubeId?: string;
}

export const terminalTitle = ['A terminal for', 'coding agents'] as const;

export const current: Project = {
  slug: 'terminal',
  name: terminalTitle.join(' '),
  description: 'I’m designing a native Mac terminal for Claude Code and Codex that I can also use from my other devices.',
  status: 'In design',
  href: '/projects/terminal/',
};

export const currentWork = [
  {
    slug: 'music-unincorporated-mcp',
    name: 'MCP server',
    organization: 'Music Unincorporated',
    status: 'Published' as const,
    description: 'I connected Music Unincorporated to Claude so musicians can check sales by track and draft their next release.',
    detail: 'An artist can give Claude links to a recording and cover art. Claude puts the release together as a private draft. The artist decides when to publish it.',
    artifact: { label: 'How to connect Claude', url: 'https://www.musicunincorporated.com/help#connect-an-ai-app-guide' },
  },
  {
    slug: 'name-my-offer',
    name: 'Name My Offer',
    organization: 'Do It True',
    status: 'In progress' as const,
    description: 'I’m building a tool that helps people in the trades name a service and write an ad for it.',
    detail: 'An owner describes the job and where they work. The tool suggests names for the offer. They pick one and see how it reads in an ad.',
    artifact: { label: 'Try Name My Offer', url: 'https://doittrue.live/name-my-offer' },
  },
].map(item => ({ ...item, href: `/projects/${item.slug}/` }));

export const cases = [
  {
    slug: 'techfix',
    name: 'TechFix SMS',
    years: '2025',
    description: 'I built a way to send students a study link each morning based on where they needed help.',
    story: [
      "The brief from the customer was a single sentence: \"What if we texted students reminders to study?\" That was all of it.",
      "So I asked. Turned out nobody could say which subjects the students were actually struggling with. The outreach was generic. The admin team was hand-curating lists in spreadsheets. Nothing scaled, and nothing said whether any of it was working.",
      "I built a platform that identified each student's weakest area from their performance data, sent them a personalized link every morning, and gave admins a dashboard to see what was actually moving. The dashboard mattered as much as the texts. Without it, nobody would have known.",
    ],
  },
  {
    slug: 'morphose',
    name: 'Morphose',
    years: '2019 to 2022',
    description:
      'I was the sole developer of a HIPAA-compliant physical therapy platform with 850+ interactive 3D exercise animations.',
    story: [
      "Physical therapists were sending patients home with photocopied sheets of stick figures and hoping the patients did the exercises correctly. They were not. Nobody had any way of finding out.",
      "I built Morphose: a HIPAA-compliant platform with 850+ interactive 3D exercise animations, progress tracking, secure messaging, and a therapist dashboard. The clinicians needed something they trusted in a regulated environment. The patients needed something that didn't feel like homework.",
      "What I learned that applies to almost everything I've done since: when the user is a domain expert and the data is sensitive, you cannot ship and hope. You ship, then you sit in their office and watch them try to use it. The thing they don't say out loud is the thing you have to fix.",
    ],
  },
].map((item) => ({ ...item, status: 'Complete' as const, href: `/work/${item.slug}/` }));

// Keep the existing public URLs. The same identifiers connect each kind of work to the log.
export const projects: Project[] = [
  current,
  ...currentWork,
  ...skills
    .filter((s) => !s.draft)
    .map((s) => ({
      slug: s.slug,
      name: s.name,
      description: s.tagline,
      href: `/skills/${s.slug}/`,
      status: 'Published' as const,
    })),
  ...cases,
];
