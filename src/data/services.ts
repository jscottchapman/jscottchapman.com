import type { questions } from './questions';

const factoryCommit = 'f9a48b12a20b75a5aa5180bc4482897f99608e35';
const factory = 'https://github.com/jscottchapman/factory';

interface Offer {
  slug: Exclude<keyof typeof questions, 'services'>;
  name: string;
  description: string;
  updated: string;
  question: string;
  approach: string[];
  examples: { project: string; text: string }[];
  sources?: { name: string; href: string; text: string }[];
  start: string;
  action: string;
  // Replaces the line about a fixed-scope first engagement beside the main button.
  terms?: string;
  // Town served and set prices, shown on the page and in its structured data.
  area?: string;
  prices?: { name: string; price: number; text: string }[];
}

interface Service extends Offer {
  workshop?: boolean;
  specialties: Offer[];
}

export const services: Service[] = [
  {
    slug: 'startup-coaching',
    name: 'Strategy coaching for startups and software businesses',
    description: 'I coach founders one on one. We work out who will pay for your software, what to build next and what to leave out.',
    updated: '2026-12-29',
    question: 'Which decision are you stuck on?',
    approach: [
      'Bring the decision you keep putting off. It might be what to charge, which customer to build for first or whether to keep a feature few people use. I’ll ask what you know and what you’re guessing.',
      'We pick the guess that would cost you the most if it’s wrong and look for a cheap way to check it. You might call five customers, put a price on a page or ship a version of the software that does one thing.',
      'Each call ends with one thing for you to do before the next one. We start the next call with what you found out and decide what to change.',
    ],
    examples: [
      { project: 'techfix', text: 'The brief was one sentence about texting students reminders to study. I compared students who got personalized texts with a control group to find out whether the idea worked.' },
      { project: 'morphose', text: 'I was the only developer of this physical therapy platform. I learned to sit with clinicians while they used it, because they didn’t always say what was wrong.' },
      { project: 'name-my-offer', text: 'This tool starts with the job an owner does and where they work. The owner picks a name for the offer and sees how it reads in an ad.' },
    ],
    start: 'Tell me what you’re building, who pays for it today and the decision you’re stuck on. It’s fine if nobody pays for it yet.',
    action: 'Talk through a decision',
    terms: 'We’ll agree on the number of calls and the price before you start.',
    specialties: [],
  },
  {
    slug: 'ai-assisted-software-development',
    name: 'AI-assisted software development consulting',
    description: 'I help teams use Codex and Claude Code to turn a ticket into a pull request they can test, review and ship.',
    updated: '2026-12-22',
    question: 'When is a change ready to merge?',
    approach: [
      'Show me a change that took longer to review than it took to write. I’ll walk through it with the people who wrote and reviewed it. Where did the reviewer have to guess what the code was supposed to do?',
      'We take one ticket through your repository. We agree on the behavior, write a test that fails without the change and give the coding agent a clear stopping point. I set up the checks that run on every pull request.',
      'At Do It True, I’ve set up Codex to write the code and Claude to review it. I decide what gets merged. We’ll choose who does each job on your team and try the process on a second ticket.',
    ],
    examples: [
      { project: 'ticket-driven-dev-harness', text: 'I wrote this Claude skill to get a decision on scope before the agent starts coding. You can read the instructions and see how it checks the result against the ticket.' },
    ],
    sources: [{
      name: 'How I switched the writer and reviewer in Factory',
      href: factory + '/commit/' + factoryCommit,
      text: 'I added a choice to my fork of Brian Keane’s Factory. Codex can write a change while Claude reviews it. The change includes the tests for both assignments.',
    }],
    start: 'Bring a ticket and a pull request your team found hard to review.',
    action: 'Talk through a ticket',
    specialties: [
      {
        slug: 'codex-consulting',
        name: 'OpenAI Codex consulting',
        description: 'I set up Codex in your repository so it knows how to run the project, check a change and hand it to a reviewer.',
        updated: '2026-12-22',
        question: 'What does Codex need to know about your codebase?',
        approach: [
          'I start with a task a new engineer could do with a little help. I watch where Codex gets stuck. It might use the wrong package manager or run the fast tests and miss the one that matters.',
          'I put the setup commands, test instructions and boundaries for the change in AGENTS.md. We start a fresh session with a second ticket to see which instructions still need work.',
          'Then we inspect the diff, the tests Codex ran and anything it couldn’t verify. At Do It True I use Claude for a second review. On your team I’ll fit that step into the way you already approve code.',
        ],
        examples: [
          { project: 'terminal', text: 'I’m designing a Mac terminal for Codex and Claude Code. One problem I’m working on is how to show an agent a screenshot of a bug while I’m still in the terminal.' },
        ],
        sources: [{
          name: 'Codex writes, Claude reviews',
          href: factory + '/commit/' + factoryCommit,
          text: 'In my public fork of Factory, I added the option to start a build with Codex as the writer. A resumed build remembers which agent started the work. The code and tests are in the same change.',
        }],
        start: 'Bring a task where Codex needed repeated instructions. We’ll decide what belongs in the repository and what needs a test.',
        action: 'Discuss your Codex setup',
      },
      {
        slug: 'claude-code-consulting',
        name: 'Claude Code consulting',
        description: 'I turn repeated instructions into project guidance, Claude Code skills and checks your team can run on every change.',
        updated: '2026-12-22',
        question: 'Which instructions belong in a skill?',
        approach: [
          'Show me the correction you keep making in code review. If Claude keeps missing a project convention, I put that convention in CLAUDE.md. If the team needs a repeatable sequence of steps, I build a skill for the task.',
          'Take a bug report. Before Claude edits the code, the skill can ask for the missing reproduction steps and turn them into a failing test. Your team can inspect the test before the fix.',
          'I run the skill against a different bug with a developer on your team. We move any rule that must hold on every change into an automated check and leave the judgment calls with the reviewer.',
        ],
        examples: [
          { project: 'ticket-driven-dev-harness', text: 'The source includes separate instructions for reading tickets and finding the right test framework. You can see how the skill handles a small fix and a larger feature.' },
        ],
        start: 'Bring a recurring review comment or a task where you keep correcting Claude.',
        action: 'Discuss your Claude Code setup',
      },
    ],
  },
  {
    slug: 'ai-integrations',
    name: 'ChatGPT and Claude integrations',
    description: 'I connect your product to ChatGPT or Claude so customers can look up their own data, prepare a draft or take an action.',
    updated: '2026-12-22',
    question: 'Where should the customer take over?',
    approach: [
      'Start with a request your customers already make. An artist might ask which track sold the most copies last month. I follow the steps they take in your product and identify the data needed to answer.',
      'We decide what the AI app can read, what it can prepare and which decisions stay with the customer. Looking up sales and publishing a release call for different permissions.',
      'I build the connection and test it in the app your customers use. If you want to support both ChatGPT and Claude, I check account access, results and approvals in each one.',
    ],
    examples: [
      { project: 'music-unincorporated-mcp', text: 'At Music Unincorporated, an artist can give Claude links to a recording and cover art. Claude prepares a private draft. The artist decides when to publish.' },
    ],
    start: 'Bring one customer request and show me how many steps it takes in your product today.',
    action: 'Discuss an integration',
    specialties: [
      {
        slug: 'chatgpt-integration',
        name: 'ChatGPT integration development',
        description: 'I connect ChatGPT to your product. Try a sample invoice lookup to see how account permissions change what a customer can ask for.',
        updated: '2026-12-22',
        question: 'What should ChatGPT show a customer?',
        approach: [
          'Suppose a customer asks, “Which invoices are overdue?” I start by working out what makes an invoice overdue in your system and how the customer can check the answer.',
          'I connect the customer’s account and build a tool that returns the matching invoices. We try accounts with no overdue invoices, several with the same amount and a user who can’t see billing.',
          'If the customer wants to follow up, we can add a draft reminder with a link back to the invoice. We test the path in ChatGPT, including what happens when the customer changes their mind.',
        ],
        examples: [],
        start: 'Bring three ways customers ask the same question and an example of a correct answer with identifying details removed.',
        action: 'Plan a ChatGPT integration',
      },
      {
        slug: 'mcp-server-development',
        name: 'MCP server development',
        description: 'I build Model Context Protocol (MCP) servers that give AI apps a defined set of tools for working with your product’s API.',
        updated: '2026-12-22',
        question: 'Which parts of your API should an AI app use?',
        approach: [
          'I start with one task and the smallest set of tools that can do it. For a sales question, that might be a single tool that takes a date range and returns totals by track.',
          'I connect each request to the signed-in customer’s permissions. We test two different accounts, a revoked connection and a request for a record the customer can’t access.',
          'For tools that write data, I test what happens if a request arrives twice or stops partway through. I document the setup and give your team example requests and expected results for each client we support.',
        ],
        examples: [
          { project: 'music-unincorporated-mcp', text: 'I built Music Unincorporated’s MCP server. Its Claude connection lets musicians check sales by track and put together a private release draft. The project page links to the artist setup guide.' },
        ],
        sources: [{
          name: 'Try a read-only invoice tool',
          href: '/chatgpt-integration/#invoice-example',
          text: 'Compare results for two accounts and a person without billing access. The demo includes the tool code and sample records.',
        }],
        start: 'Bring an example API response and one action you want a customer to take from an AI app. Remove any private data first.',
        action: 'Discuss your API',
      },
    ],
  },
  {
    slug: 'ai-product-development',
    name: 'AI product development',
    description: 'I build web and mobile products, from the first customer conversation through launch. We decide where AI helps and measure what people use.',
    updated: '2026-12-22',
    question: 'What would change for your customer?',
    approach: [
      'Show me how someone gets the job done today. I look for the decision that slows them down and ask what a useful first result would look like.',
      'We pick one task and a way to measure it. I build the screens, data storage and integrations. Where AI suggests an answer, we decide how a person can check it before acting on it.',
      'I put the first version in front of the people doing the work, watch them use it and fix what gets in their way. After launch we check the measure we picked.',
    ],
    examples: [
      { project: 'name-my-offer', text: 'I’m building a tool for Do It True that helps people in the trades describe a job, choose a name for the offer and see how it reads in an ad.' },
      { project: 'morphose', text: 'I was the only developer of this physical therapy platform. Therapists could assign exercises from a library of 850+ interactive 3D exercise animations and track patient progress.' },
      { project: 'techfix', text: 'For TechFix, I built a system that sent each student a daily study link based on their weakest subject.' },
    ],
    start: 'Tell me who would use the product and what you’d watch for to know it helped.',
    action: 'Discuss your product',
    specialties: [],
  },
  {
    slug: 'ai-workshops',
    name: 'AI training for Missoula businesses',
    description: 'I teach Missoula business owners and their staff to use ChatGPT and Claude for everyday work. One-on-one training costs $300. Team training costs $1,500.',
    updated: '2026-12-30',
    workshop: true,
    area: 'Missoula, Montana',
    prices: [
      { name: 'One-on-one AI training', price: 300, text: '90 minutes for a business owner or manager. We work through one of your own tasks together.' },
      { name: 'Team AI training', price: 1500, text: 'A half-day class at your Missoula office for 3 to 8 people. Everyone practices on work they already do.' },
    ],
    question: 'Which task would you like to spend less time on?',
    approach: [
      'Bring one task you do every week. A contractor might bring a quote to write or a customer who needs a follow-up. We use ChatGPT or Claude, whichever you already have.',
      'I show you how to give the assistant the details it needs and how to check what it writes. Then you try it yourself on a second example while I’m there to help.',
      'You keep the written instructions we make, so you can use them again the next week. In a team class, someone else tries your instructions and we fix whatever confused them.',
      'I also teach software teams and meetups to use Codex and Claude Code. Those workshops have their own pages.',
    ],
    examples: [
      { project: 'research-prompt', text: 'I made this Claude skill to turn a rough question into a research prompt. Read the source to see how it asks for missing details and spells out which sources to rule out.' },
    ],
    sources: [{
      name: 'Teaching with a live build',
      href: '/about/#speaking',
      text: 'At a free Missoula Public Library talk, I built and deployed a website from a spoken prompt in about six minutes. In a class, you do the work yourself.',
    }],
    start: 'Tell me what your business does, who wants to learn and one task you’d like to start with.',
    action: 'Ask about AI training',
    specialties: [
      {
        slug: 'codex-workshop',
        name: 'OpenAI Codex workshop',
        description: 'I teach developers to reproduce a bug, test a fix from Codex and review the pull request together.',
        updated: '2026-12-22',
        question: 'Would you merge this fix?',
        approach: [
          'Bring a small bug your group can share. Before opening Codex, we write down how to reproduce it and what the user should see instead.',
          'We ask Codex for a test and run it against the original code. If it already passes, we inspect what it actually checked. Then we have Codex make the smallest change that fixes the bug.',
          'A second person reviews the diff and tries a case the first person missed. The group leaves with the test, the review questions and a worked example to use on the next bug.',
        ],
        examples: [
          { project: 'ticket-driven-dev-harness', text: 'My published Claude skill lays out the test-first sequence we’ll practice in Codex. You can read the steps before the workshop.' },
        ],
        sources: [{
          name: 'A test for resuming a build',
          href: factory + '/blob/' + factoryCommit + '/test/build.test.ts#L74-L81',
          text: 'Here’s a small test from my fork of Factory. It starts a build with Codex, resumes the same build and checks that the writer stayed the same. Try predicting what would happen if a restart used the default writer instead.',
        }],
        start: 'Tell me about your group’s coding experience and a bug you can reproduce in a project you can share.',
        action: 'Invite me to teach Codex',
      },
      {
        slug: 'claude-code-workshop',
        name: 'Claude Code workshop',
        description: 'I show your team or meetup how to build a first Claude Code skill for a task the group does often.',
        updated: '2026-12-22',
        question: 'What do you keep explaining to Claude?',
        approach: [
          'Bring a task that comes up every week. For example, your team might turn rough customer notes into a research brief. Pick an example you can share with the room.',
          'We look at a good result and write down the instructions that produced it. I show you how to put those instructions into a SKILL.md file and run it in Claude Code.',
          'Someone else tries the skill on a fresh example. We find what the instructions left out and revise the file together. Your group keeps the skill and can edit it.',
        ],
        examples: [
          { project: 'research-prompt', text: 'This is the Claude skill I use to prepare a research prompt. You can inspect the file and try changing the questions it asks.' },
        ],
        start: 'Tell me who’s coming and one task your group would like to turn into a Claude skill.',
        action: 'Invite me to teach Claude Code',
      },
    ],
  },
];

// Keep top-level URLs stable while grouping the focused pages by the task they support.
export const servicePages = services.flatMap(({ specialties, ...service }) => [
  { ...service, specialties, parent: undefined },
  ...specialties.map(offer => ({
    ...offer,
    workshop: service.workshop,
    parent: { name: service.name, slug: service.slug },
    specialties: [],
  })),
]);
