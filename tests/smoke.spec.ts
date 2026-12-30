import { test, expect } from '@playwright/test';
import { pageLoadsCleanly, NAV } from './helpers';

// Baseline smoke coverage for the site. Every page a visitor can reach should
// load cleanly (200, no console errors) and show its heading. New issues that
// add or change a page should extend this file rather than replace it.

const PAGES = [
  { path: '/', heading: /I help founders build\s+software businesses/ },
  { path: '/services/', heading: /^Work with me$/ },
  { path: '/startup-coaching/', heading: /^Strategy coaching for startups and software businesses$/ },
  { path: '/ai-assisted-software-development/', heading: /^AI-assisted software development consulting$/ },
  { path: '/ai-integrations/', heading: /^ChatGPT and Claude integrations$/ },
  { path: '/ai-workshops/', heading: /^AI skills and coding agent workshops$/ },
  { path: '/codex-consulting/', heading: /^OpenAI Codex consulting$/ },
  { path: '/chatgpt-integration/', heading: /^ChatGPT integration development$/ },
  { path: '/codex-workshop/', heading: /^OpenAI Codex workshop$/ },
  { path: '/claude-code-consulting/', heading: /^Claude Code consulting$/ },
  { path: '/mcp-server-development/', heading: /^MCP server development$/ },
  { path: '/ai-product-development/', heading: /^AI product development$/ },
  { path: '/claude-code-workshop/', heading: /^Claude Code workshop$/ },
  { path: '/work/', heading: /Selected work/i },
  { path: '/log/', heading: /^Log$/i },
  { path: '/log/why-this-site-has-notes-now/', heading: /This site has notes now/ },
  { path: '/projects/', heading: /Projects/ },
  { path: '/projects/terminal/', heading: /A terminal for\s+coding agents/ },
  { path: '/projects/music-unincorporated-mcp/', heading: /^MCP server$/ },
  { path: '/projects/name-my-offer/', heading: /^Name My Offer$/ },
  { path: '/work/techfix/', heading: /TechFix SMS/ },
  { path: '/work/morphose/', heading: /Morphose/ },
  { path: '/skills/ticket-driven-dev-harness/', heading: /Ticket-Driven Dev Harness/ },
  { path: '/skills/', heading: /^Skills\.?$/i },
  { path: '/about/', heading: /How I\s+work/i },
  { path: '/contact/', heading: /Let’s talk/ },
  { path: '/join/', heading: /One email/i },
  { path: '/skills/magical-service-design/', heading: /Magical Service Design/i },
  { path: '/skills/persona-exorcist/', heading: /Persona Exorcist/i },
  { path: '/skills/calculus-tutor/', heading: /Calculus Tutor/i },
  { path: '/skills/research-prompt/', heading: /Research Prompt/i },
];

for (const { path, heading } of PAGES) {
  test(`${path} loads cleanly and shows its heading`, async ({ page }) => {
    await pageLoadsCleanly(page, path);
    await expect(page.locator('main h1')).toContainText(heading);
    await expect(page.locator('.name')).toContainText('J Scott Chapman');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://jscottchapman.com' + path
    );
    await expect(page.getByRole('link', { name: 'Book a call' })).toHaveAttribute(
      'href',
      'https://timetuna.com/j-scott-chapman-2026'
    );
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    const card = await page.request.get(new URL(image!).pathname);
    expect(card.status()).toBe(200);
    const png = await card.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    const schema = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(schema!)['@type']).toBeTruthy();
    expect(await page.locator('body').innerText()).not.toContain('\u2014');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('current work links to project pages and stays separate from completed cases', async ({ page }) => {
  for (const path of ['/', '/work/']) {
    await page.goto(path);
    const work = page.locator('#work');
    await expect(work.getByRole('heading', { name: 'Current work' })).toBeVisible();
    await expect(work.locator('h3')).toHaveText(['MCP server', 'Name My Offer', 'A terminal for coding agents']);
    await expect(work.locator('.meta')).toHaveText(['Music Unincorporated', 'In progress', 'In design']);
    await expect(page.locator('#case-studies h3')).toHaveText(['TechFix SMS', 'Morphose']);
    await expect(work.getByRole('link', { name: 'MCP server' })).toHaveAttribute('href', '/projects/music-unincorporated-mcp/');
    await expect(work.getByRole('link', { name: 'Name My Offer' })).toHaveAttribute('href', '/projects/name-my-offer/');
  }
  for (const project of [
    { name: 'MCP server', status: 'Published', url: 'https://www.musicunincorporated.com/help#connect-an-ai-app-guide' },
    { name: 'Name My Offer', status: 'In progress', url: 'https://doittrue.live/name-my-offer' },
  ]) {
    await page.goto('/projects/');
    await page.getByRole('link', { name: project.name }).click();
    await expect(page.locator('.metadata .status')).toHaveText(project.status);
    await expect(page.locator('.prose a')).toHaveAttribute('href', project.url);
    await expect(page.locator('.projectlog')).toContainText('No entries yet.');
  }
});

test('TechFix reports the same three-month session comparison on each surface', async ({ page }) => {
  const result = 'Over three months, 74% of students who received personalized texts had at least one session on the learning platform, compared with 34% of students in the control group.';
  for (const path of ['/', '/work/', '/work/techfix/', '/ai-product-development/']) {
    await page.goto(path);
    await expect(page.getByText(result, { exact: true })).toBeVisible();
  }
  const summary = await page.request.get('/llms.txt');
  expect(await summary.text()).toContain(result);
});

const offers = [
  { path: '/startup-coaching/', example: '/work/techfix/' },
  { path: '/ai-assisted-software-development/', example: '/skills/ticket-driven-dev-harness/' },
  { path: '/codex-consulting/', parent: '/ai-assisted-software-development/', example: '/projects/terminal/' },
  { path: '/claude-code-consulting/', parent: '/ai-assisted-software-development/', example: '/skills/ticket-driven-dev-harness/' },
  { path: '/ai-integrations/', example: '/projects/music-unincorporated-mcp/' },
  { path: '/chatgpt-integration/', parent: '/ai-integrations/', example: '/examples/invoice-tool.txt' },
  { path: '/mcp-server-development/', parent: '/ai-integrations/', example: '/projects/music-unincorporated-mcp/' },
  { path: '/ai-product-development/', example: '/work/techfix/' },
  { path: '/ai-workshops/', example: '/skills/research-prompt/', workshop: true },
  { path: '/codex-workshop/', parent: '/ai-workshops/', example: '/skills/ticket-driven-dev-harness/', workshop: true },
  { path: '/claude-code-workshop/', parent: '/ai-workshops/', example: '/skills/research-prompt/', workshop: true },
];

test('homepage and service directory group offers by task', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#services h3')).toHaveCount(5);
  await expect(page.locator('#services')).toContainText('Codex to write code and Claude to review it');
  for (const { path, parent } of offers) {
    if (!parent) await expect(page.locator('#services a[href="' + path + '"]')).toBeVisible();
  }
  await page.getByRole('link', { name: 'All services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
  const list = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!).mainEntity;
  expect(list.itemListElement.map((item: { url: string }) => new URL(item.url).pathname))
    .toEqual(offers.filter(offer => !offer.parent).map(offer => offer.path));
  const summary = await (await page.request.get('/llms.txt')).text();
  for (const { path } of offers) {
    await expect(page.locator('main a[href="' + path + '"]')).toBeVisible();
    expect(summary).toContain('https://jscottchapman.com' + path);
  }
});

for (const { path, example, workshop, parent } of offers) {
  test(path + ' links to relevant work and the right next step', async ({ page }) => {
    await page.goto('/services/');
    await page.locator('main a[href="' + path + '"]').click();
    await expect(page).toHaveURL(new RegExp(path + '$'));
    await expect(page.locator('nav [aria-current]')).toHaveText('Services');
    const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(schema.mainEntity).toMatchObject({
      '@type': 'Service', name: await page.locator('h1').innerText(),
      url: 'https://jscottchapman.com' + path, provider: { '@type': 'Person', name: 'J Scott Chapman' },
    });
    const next = workshop ? '/contact/?topic=workshop' : 'https://timetuna.com/j-scott-chapman-2026';
    await expect(page.locator('main .major')).toHaveAttribute('href', next);
    await expect(page.locator('#examples a[href="' + example + '"]')).toBeVisible();
    const back = parent ?? '/services/';
    expect(schema.isPartOf.url).toBe('https://jscottchapman.com' + back);
    await page.locator('main .home').click();
    await expect(page).toHaveURL(new RegExp(back + '$'));
    await expect(page.locator('main a[href="' + path + '"]')).toBeVisible();
  });
}

test('primary nav reaches every section from the homepage', async ({ page }) => {
  for (const { href, label } of NAV) {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(href.replace(/\//g, '\\/') + '?$'));
    await expect(page.locator('main h1')).toBeVisible();
  }
});

test('Google Analytics tag is present sitewide', async ({ page }) => {
  await page.goto('/');
  const gaScript = page.locator('script[src*="googletagmanager.com/gtag/js"]');
  await expect(gaScript).toHaveAttribute('src', /G-8XPSMSKQG8/);
});

test('the Alpine favicon has a fresh URL and a working fallback', async ({ page }) => {
  await page.goto('/');
  const svg = page.locator('link[rel="icon"][type="image/svg+xml"]');
  await expect(svg).toHaveAttribute('href', '/favicon.svg?v=alpine');
  const icon = await page.request.get(await svg.getAttribute('href') as string);
  expect(icon.ok()).toBeTruthy();
  expect(await icon.text()).toContain('#1749dd');
  const fallback = await page.request.get('/favicon.ico');
  expect(fallback.ok()).toBeTruthy();
  expect((await fallback.body()).readUInt16LE(2)).toBe(1);
});

test('every page carries canonical and OG metadata', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
});

test('the homepage leads with coaching and the terminal artwork responds', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.focus')).not.toContainText('terminal');
  await page.getByRole('link', { name: 'Get strategy coaching' }).click();
  await expect(page).toHaveURL(/\/startup-coaching\/$/);
  await expect(page.locator('.actions')).toContainText('the price before you start');
  await page.goto('/');
  await page.locator('#work').getByRole('link', { name: 'A terminal for coding agents' }).click();
  await expect(page).toHaveURL(/\/projects\/terminal\/$/);
  await expect(page.locator('.status')).toHaveText('In design');
  await expect(page.locator('.projectlog .logline')).toHaveCount(0);
  await expect(page.locator('.projectlog')).toContainText('No entries yet.');
  const slider = page.getByRole('slider');
  await expect(slider).toBeVisible();
  const canvas = page.locator('canvas');
  const first = await canvas.screenshot();
  await slider.press('End');
  await expect(slider).toHaveValue('100');
  expect((await canvas.screenshot()).equals(first)).toBe(false);
  await page.getByRole('link', { name: 'Back home' }).click();
  await expect(page.locator('.focus')).toBeVisible();
});

test('legacy links reach the log and the original note', async ({ page }) => {
  await page.goto('/notes/');
  await expect(page).toHaveURL(/\/log\/?$/);
  await page.goto('/notes/why-this-site-has-notes-now/');
  await expect(page).toHaveURL(/\/log\/why-this-site-has-notes-now\/?$/);
  await expect(page.locator('article h1')).toHaveText('This site has notes now');
});

test('both portraits start with the AI image and switch independently', async ({ page }) => {
  await page.goto('/about/');
  const portraits = page.locator('.portrait');
  await expect(portraits).toHaveCount(2);
  for (const portrait of await portraits.all()) {
    await expect(portrait).toHaveAccessibleName('AI portrait. Show original photo');
    await expect(portrait.locator('.ai')).toBeVisible();
    await expect(portrait.locator('.photo')).toBeHidden();
    await portrait.click();
    await expect(portrait).toHaveAccessibleName('Original photo. Show AI portrait');
    await expect(portrait.locator('.photo')).toBeVisible();
    await expect(portrait.locator('.ai')).toBeHidden();
    await expect(page.locator('.portrait.real')).toHaveCount(1);
    await portrait.click();
    await expect(portrait.locator('.ai')).toBeVisible();
  }
});

test('the theme control remembers the selected mode', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('the homepage mirrors the log and the May note retains its original wording', async ({ page }) => {
  await page.goto('/log/');
  const entries = await page.locator('.logline').evaluateAll(links => links.map(link => link.getAttribute('href')));
  const may = '/log/why-this-site-has-notes-now/';
  expect(entries).toContain(may);
  await page.goto('/');
  const latest = await page.locator('#log .logline').evaluateAll(links => links.map(link => link.getAttribute('href')));
  expect(latest).toEqual(entries.slice(0, 3));
  await page.goto(may);
  await expect(page.locator('.reading time')).toHaveText('May 20, 2026');
  await expect(page.locator('.reading .prose')).toContainText("For years it was one static file: who I am, a few case studies, a way to reach me.");
  await expect(page.locator('.reading .prose')).toContainText("Otherwise, read what's useful and ignore the rest. That's the deal.");
});
