import { expect, test } from '@playwright/test';
import { servicePages } from '../src/data/services';
import { servicesForEntry } from '../src/data/related';

test('service questions and answers are available without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  const unique = new Set<string>();
  for (const path of ['services', ...servicePages.map(p => p.slug)]) {
    await page.goto('/' + path + '/');
    const answers = page.locator('#questions article');
    expect(await answers.count()).toBeGreaterThanOrEqual(3);
    for (const answer of await answers.all()) {
      const question = await answer.locator('h3').innerText();
      expect(question).toMatch(/\?$/);
      expect(unique.has(question)).toBe(false);
      unique.add(question);
      await expect(answer.locator('p')).toBeVisible();
      await expect(answer.locator('p')).not.toBeEmpty();
    }
  }
  await page.goto('/chatgpt-integration/');
  await expect(page.locator('#invoice-example .result:visible')).toHaveCount(3);
  await page.close();
});

test('the sample account changes the invoice result and the reader can download the code', async ({ page }) => {
  await page.goto('/chatgpt-integration/');
  await page.getByRole('link', { name: 'Try the invoice demo' }).click();
  const result = page.locator('#invoice-example .result:visible');
  await expect(result).toHaveCount(1);
  await expect(result).toContainText('A-103 · $240.00');
  await page.getByLabel('Shop billing').check();
  await expect(result).toContainText('No overdue invoices');
  await page.getByLabel('Studio editor').check();
  await expect(result).toContainText('Billing access required');
  await expect(result).not.toContainText('A-103');
  await page.getByLabel('Studio billing').check();
  await expect(result).toContainText('A-103');
  const source = await page.request.get('/examples/invoice-tool.txt');
  expect(source.ok()).toBeTruthy();
  expect(await source.text()).toContain("registerTool('list_overdue_invoices'");
});

test('project evidence and log pages link back to services', async ({ page }) => {
  for (const offer of servicePages) {
    for (const example of offer.examples) {
      await page.goto('/' + offer.slug + '/');
      await page.locator('#examples h3 a[href$="/' + example.project + '/"]').click();
      await expect(page.locator('.projectlog a[href="/' + offer.slug + '/"]')).toBeVisible();
    }
  }
  await page.goto('/services/');
  await page.locator('#writing .logline').first().click();
  await expect(page.locator('article .prose')).toBeVisible();
  await expect(page.locator('article .related-offers a').first()).toBeVisible();
});

test('published entries derive links from projects unless the author gives a service list', () => {
  const projects = ['music-unincorporated-mcp'];
  const inferred = servicesForEntry({ projects }).map(s => s.slug);
  expect(inferred).toEqual(['ai-integrations', 'mcp-server-development']);
  expect(servicesForEntry({ projects, services: ['codex-consulting'] }).map(s => s.slug)).toEqual(['codex-consulting']);
  expect(servicesForEntry({ projects, services: [] })).toEqual([]);
  expect(servicesForEntry({ projects: [] })).toEqual([]);
});

test('the Codex proof points to the public Factory change', async ({ page }) => {
  await page.goto('/codex-consulting/');
  await expect(page.locator('#examples h3 a').first()).toHaveAttribute(
    'href', 'https://github.com/jscottchapman/factory/commit/f9a48b12a20b75a5aa5180bc4482897f99608e35'
  );
});
