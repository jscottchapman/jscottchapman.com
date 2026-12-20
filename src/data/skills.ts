// Published skills in display order. Each has its own source page.
export interface Skill {
  slug: string;
  name: string;
  tagline: string;
  date: string;
  updated?: string;
  origin: string;
  draft?: boolean;
}

const monthYear = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** The stamp on a skill: "Updated Oct 2026" once it has changed, else "Added Jun 2026". */
export const stampFor = (s: Skill) =>
  s.updated ? `Updated ${monthYear(s.updated)}` : `Added ${monthYear(s.date)}`;

export const skills: Skill[] = [
  {
    slug: 'research-prompt',
    name: 'Research Prompt',
    tagline: "Tell it what you want researched. It asks what you're missing, writes the prompt for your research agent, and checks what comes back.",
    date: '2026-12-16',
    origin: 'Written after teaching a teammate how I write research prompts, so the thinking about the thinking never gets skipped.',
  },
  {
    slug: 'calculus-tutor',
    name: 'Calculus Tutor',
    tagline: 'Share a calculus problem and it walks you through it one step at a time. You answer with a letter, so you never type math.',
    date: '2026-10-28',
    origin: "Written for the calculus course I'm working through, to translate a textbook that seems written for people who already understand the material.",
  },
  {
    slug: 'ticket-driven-dev-harness',
    name: 'Ticket-Driven Dev Harness',
    tagline: 'A ticket goes in, a tested PR comes out. It writes the test before the code, gets your nod, then opens the PR that closes the ticket.',
    date: '2026-06-08',
    origin: "Written so the test comes first and specifies what to build, instead of agreeing with code already written.",
  },
  {
    slug: 'persona-exorcist',
    name: 'Persona Exorcist',
    tagline: 'Find every AI persona in a codebase, and the hidden channel that keeps resurrecting the one you already deleted.',
    date: '2026-06-05',
    origin: "Built to find whatever keeps summoning back an AI persona you already deleted.",
  },
  {
    slug: 'magical-service-design',
    name: 'Magical Service Design',
    tagline: 'A brainstorm partner that refuses to be boring. Describe a customer moment, get back ideas ranked by how audacious they are.',
    date: '2026-06-01',
    origin: "Written so people can borrow an LLM's creativity while they design a service.",
    updated: '2026-10-17',
  },
];
