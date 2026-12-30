// Answers are visible in the HTML. The page slug ties each set to its offer.
export const questions = {
  services: [
    {
      q: 'Do I need a consultant, a coach, a developer or a workshop?',
      a: 'If your developers need help reviewing AI changes, I work with them in their repository. If a customer needs a new feature, I build it. If a group wants to practice a task together, I teach a workshop. If you’re a founder deciding what to build or charge, I coach you one on one.',
    },
    {
      q: 'Can we start with the tools we already use?',
      a: 'Yes. Show me where the work gets stuck in ChatGPT, Claude, Codex or Claude Code. We can run the same task in a second tool if there’s a reason to switch.',
    },
    {
      q: 'How much does a first project cost?',
      a: 'I quote a fixed price once we agree on the first piece of work and how you’ll check it. One ticket, a customer question or a short screen recording is enough to start that conversation.',
    },
  ],
  'startup-coaching': [
    {
      q: 'Do I need finished software before we start?',
      a: 'No. If you have an idea, we can work out who to talk to and what to ask before you pay for any code. If you have customers, we start with what they use and what they pay for.',
    },
    {
      q: 'How is coaching different from hiring you to build the software?',
      a: 'In coaching, you make the decisions and do the work between calls. If you want me to design or build something, we agree on that as a separate project with its own scope and price.',
    },
    {
      q: 'What if I’m not technical?',
      a: 'Bring the quote or plan your developer gave you. I’ll explain it in plain English and help you work out what to ask before you agree to it.',
    },
    {
      q: 'What can we work on in a call?',
      a: 'Pricing, finding your first customers, choosing what to build next, deciding when to hire and deciding whether a feature needs AI. We take one decision at a time.',
    },
  ],
  'ai-assisted-software-development': [
    {
      q: 'How do we introduce a coding agent to an existing team?',
      a: 'Start with one developer, one reviewer and a bug the team can reproduce. I have the developer run the test on the original code first. The reviewer then checks the fix against the same failure.',
    },
    {
      q: 'How do we tell whether AI is saving us time?',
      a: 'Compare similar tickets from start to merge. Include time spent explaining the task, reviewing changes and fixing mistakes after release. A faster first draft can still cost the team more time overall.',
    },
    {
      q: 'Who can approve a release?',
      a: 'Your team chooses the approver. I put required tests and approval rules in the repository and deployment process so the decision holds even if the agent misses an instruction.',
    },
  ],
  'codex-consulting': [
    {
      q: 'How do I introduce Codex to an existing engineering team?',
      a: 'Give Codex a small, reproducible issue in a separate branch. Ask it to run the project and show the failing test. I use the first run to find missing setup instructions before asking anyone else to adopt it.',
    },
    {
      q: 'Can Codex and Claude Code work together?',
      a: 'Yes. In my fork of Factory, Codex can write a change and Claude can review the diff with read-only access. The reviewer reports issues and the writer handles corrections. At Do It True, I make the merge decision.',
    },
    {
      q: 'How do I keep an incorrect change out of production?',
      a: 'Keep deployment access separate from the coding task. Require automated checks and a human review before merging. I also ask the reviewer to try a case the agent left out. These checks reduce risk but can still miss a bug.',
    },
    {
      q: 'What does the first Codex engagement include?',
      a: 'We agree on a ticket, the checks it must pass and the handoff to a reviewer. A first engagement can cover AGENTS.md, the commands to verify a change and a second ticket your team runs with me. I quote that scope before work begins.',
    },
  ],
  'claude-code-consulting': [
    {
      q: 'Should we use CLAUDE.md, a skill or a test?',
      a: 'I put project conventions in CLAUDE.md, a repeatable task in a skill and rules the code must always satisfy in tests. For example, a skill can ask for a reproduction case. A test can verify it stays fixed.',
    },
    {
      q: 'What if developers already have their own Claude setups?',
      a: 'I compare a run using a developer’s usual setup with a run using only the project’s shared instructions. That reveals which steps depend on one person’s local files.',
    },
    {
      q: 'How do we know a new skill helped?',
      a: 'Try it on a ticket the skill’s author hasn’t seen. Count the corrections a reviewer still has to make and check whether the tests catch the original bug.',
    },
  ],
  'ai-integrations': [
    {
      q: 'Do we need to rebuild our product for ChatGPT or Claude?',
      a: 'Usually the first step is to reuse a feature you already have. I check whether your API can answer one customer question and apply the same account rules as your app.',
    },
    {
      q: 'Can one integration work in both apps?',
      a: 'The two apps can share an MCP server. I still check sign-in, tool selection and the result in each app before calling it supported. A successful test in one only covers that app.',
    },
    {
      q: 'Which action should we connect first?',
      a: 'Start with a question customers ask often and can verify in your product. Looking up sales by track is a good first step. Publishing a release needs a separate decision about who approves it.',
    },
  ],
  'chatgpt-integration': [
    {
      q: 'How does ChatGPT know which customer is asking?',
      a: 'I use the account connected through your sign-in process. Your server checks that account’s permissions on every request. Typing another company’s name in the prompt should never grant access to its records.',
    },
    {
      q: 'Can ChatGPT prepare a reminder without sending it?',
      a: 'Yes. I can give the tool permission to create a draft and leave sending in your product. The customer can review the recipient, invoice and wording there.',
    },
    {
      q: 'What would you test before customers use it?',
      a: 'I check the same question with an overdue invoice, no matching invoices and a user without billing access. Then I verify the connected experience inside ChatGPT, including an expired session. The example above tests the lookup only.',
    },
  ],
  'mcp-server-development': [
    {
      q: 'What does an MCP server add to our existing API?',
      a: 'It gives the AI app a set of named tools with defined inputs and results. A sales tool could take a date range and return totals by track while your API continues to decide which sales the artist can see.',
    },
    {
      q: 'How do you handle a request that runs twice?',
      a: 'For an action such as creating a draft, I test what happens when the connection drops after the first save. A retry should find the earlier result or ask the user to resolve the conflict before creating another draft.',
    },
    {
      q: 'What can our developers use to maintain the server?',
      a: 'I document the tools, the permissions each one needs and example calls with expected results. We include failure cases so your team can check what happens when an account loses access.',
    },
  ],
  'ai-product-development': [
    {
      q: 'How do you decide whether a feature needs AI?',
      a: 'I compare it with the simplest rule or form that could do the job. A due date is a calculation. Suggesting names for a service involves language and judgment. I give the customer a way to choose among the suggestions.',
    },
    {
      q: 'Can you build both the web and phone apps?',
      a: 'Yes. I build both for Do It True. I start with one customer task and decide which steps belong on a phone and which are easier at a desk.',
    },
    {
      q: 'What did you actually measure at TechFix?',
      a: 'I compared the share of students in each group who had at least one learning platform session over three months. That measures whether students visited. It leaves open how much they learned and whether they completed the course.',
    },
  ],
  'ai-workshops': [
    {
      q: 'How much does AI training cost in Missoula?',
      a: 'I charge $300 for a 90-minute one-on-one session. A half-day class for a team of 3 to 8 people costs $1,500.',
    },
    {
      q: 'Can you train my employees to use ChatGPT?',
      a: 'Yes. I come to your Missoula office and teach 3 to 8 people at once. Each person practices on a task from their own job. We can use Claude instead if your business already has it.',
    },
    {
      q: 'Is this for beginners?',
      a: 'Yes. You don’t need to know how to code, and you don’t need to have used AI before.',
    },
    {
      q: 'Can we use real work from our business?',
      a: 'Yes. Replace customer names, records and other private details before the session. We can also use a made-up example that works the same way.',
    },
    {
      q: 'What if I’d rather have you automate the task?',
      a: 'I do that too. My local automation work and its prices are at missoula.business.',
    },
  ],
  'codex-workshop': [
    {
      q: 'What should we bring to a Codex workshop?',
      a: 'Bring a small project the group can run, one reproducible bug and the command that runs the tests. We’ll agree on the setup before the session so everyone can follow the same example.',
    },
    {
      q: 'What happens if the first test passes before the fix?',
      a: 'We stop and look at the input and the assertion. The test may never reach the failing path. The group revises it until it reproduces the original problem, then asks Codex for a fix.',
    },
    {
      q: 'Do we need to give Codex production access?',
      a: 'No. The exercise uses a working copy and sample inputs. We review the change and decide whether we would merge it. There is no deployment step.',
    },
  ],
  'claude-code-workshop': [
    {
      q: 'What makes a good first Claude Code skill?',
      a: 'Pick a task you repeat, with a clear input and an example of a good result. Turning notes into a research brief works well because the group can spot a missing question or a weak source.',
    },
    {
      q: 'How do we test a skill during the session?',
      a: 'Someone who didn’t write the instructions runs the skill on a new example. We compare the result with the group’s criteria and revise any step that depended on an unwritten assumption.',
    },
    {
      q: 'Can we keep and edit the skill?',
      a: 'Yes. Your group keeps the SKILL.md file. We walk through its instructions together so someone on your team can change them when the task changes.',
    },
  ],
};
