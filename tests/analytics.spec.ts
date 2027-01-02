import { expect, test, type Page } from '@playwright/test';

// Page assets can still be loading when a test ends.
test.afterEach(({ page }) => page.unrouteAll({ behavior: 'ignoreErrors' }));

const GA = /googletagmanager\.com|google-analytics\.com/;

/** Block Google and record any request the page tries to send there. */
async function watchGoogle(page: Page) {
  const requests: string[] = [];
  await page.route(GA, route => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: 'text/javascript', body: '' });
  });
  return requests;
}

/** Serve the local site under another address without touching the real one. */
async function serveAs(page: Page, origin: string, baseURL: string) {
  await page.route(`${origin}/**`, async route => {
    const url = new URL(route.request().url());
    const response = await page.request.get(baseURL + url.pathname + url.search);
    await route.fulfill({ response });
  });
}

/** Playwright announces itself as automated. Look like an ordinary visitor instead. */
const browseAsPerson = (page: Page) => page.addInitScript(() => {
  Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false });
});

/** Events queued for Analytics, whether or not the tag is loaded. */
const events = (page: Page) => page.evaluate(() =>
  ((window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer)
    .map(entry => Array.from(entry))
    .filter(entry => entry[0] === 'event')
    .map(entry => entry.slice(1)));

test('the live site loads Google Analytics on every kind of page', async ({ page, baseURL }) => {
  await browseAsPerson(page);
  const requests = await watchGoogle(page);
  await serveAs(page, 'https://jscottchapman.com', baseURL!);
  for (const path of ['/', '/skills/research-prompt/', '/contact/']) {
    requests.length = 0;
    await page.goto(`https://jscottchapman.com${path}`);
    await expect.poll(() => requests).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-8XPSMSKQG8']);
  }
});

test('local runs and Vercel previews send nothing to Google', async ({ page, baseURL }) => {
  await browseAsPerson(page);
  const requests = await watchGoogle(page);
  const preview = 'https://jscottchapmancom.vercel.app';
  await serveAs(page, preview, baseURL!);
  for (const url of ['/', `${preview}/`]) {
    await page.goto(url);
    await expect(page.locator('main h1')).toBeVisible();
  }
  expect(requests).toEqual([]);
});

test('the live site does not count automated browsers', async ({ page, baseURL }) => {
  const requests = await watchGoogle(page);
  await serveAs(page, 'https://jscottchapman.com', baseURL!);
  await page.goto('https://jscottchapman.com/');
  await expect(page.locator('main h1')).toBeVisible();
  expect(requests).toEqual([]);
});

test('a browser can be left out of the count and added back', async ({ page, baseURL }) => {
  await browseAsPerson(page);
  const requests = await watchGoogle(page);
  await serveAs(page, 'https://jscottchapman.com', baseURL!);
  const status = page.locator('.analytics-status');

  await page.goto('https://jscottchapman.com/?analytics=off');
  await expect(status).toHaveText('Visits from this browser are not counted.');
  await page.goto('https://jscottchapman.com/skills/');
  await expect(page.locator('main h1')).toBeVisible();
  await expect(status).toBeHidden();
  expect(requests).toEqual([]);

  await page.goto('https://jscottchapman.com/?analytics=on');
  await expect(status).toHaveText('Visits from this browser are counted.');
  await expect.poll(() => requests.length).toBe(1);
});

test('booking taps are recorded from the header and from service pages', async ({ page }) => {
  await page.route('https://timetuna.com/**', route => route.abort());
  await page.goto('/startup-coaching/');
  const links = page.locator('a[href^="https://timetuna.com/"]');
  const count = await links.count();
  expect(count).toBeGreaterThan(1);
  // Stay on the page so the recorded events can be read.
  await page.evaluate(() => document.addEventListener('click', event => event.preventDefault()));
  for (let i = 0; i < count; i++) await links.nth(i).click();
  expect(await events(page)).toEqual(Array(count).fill(['book_call_click', {}]));
});

test('downloading and copying a skill are recorded', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} } });
  });
  await page.goto('/skills/research-prompt/');
  const download = page.waitForEvent('download');
  await page.locator('a.download').click();
  await download;
  await page.locator('[data-copy-btn]').first().click();
  await expect.poll(() => events(page)).toEqual([
    ['skill_download', { skill: 'research-prompt' }],
    ['skill_copy', { skill: 'research-prompt', file: 'research-prompt / SKILL.md' }],
  ]);
});

test('signups are recorded once accepted, without the email address', async ({ page }) => {
  await page.route('**/api/subscribe', route => route.fulfill({ json: { ok: true } }));
  await page.route('**/api/subscribe', route => route.fulfill({ status: 502 }), { times: 1 });
  await page.goto('/');
  const signup = page.locator('[data-signup]');
  await signup.getByRole('textbox').fill('person@example.com');
  await signup.getByRole('button').click();
  await expect(signup.getByRole('alert')).toBeVisible();
  expect(await events(page)).toEqual([]);
  await signup.getByRole('button').click();
  await expect(signup.getByRole('status')).toBeVisible();
  const waitlist = page.locator('[data-waitlist]');
  await waitlist.getByRole('textbox').fill('person@example.com');
  await waitlist.getByRole('button').click();
  await expect.poll(() => events(page)).toEqual([
    ['newsletter_signup', { campaign: 'homepage' }],
    ['waitlist_signup', { campaign: 'cohort-waitlist' }],
  ]);
});

test('a sent contact message is recorded without its contents', async ({ page }) => {
  await page.route('**/api/contact', route => route.fulfill({
    json: route.request().method() === 'GET' ? { enabled: true } : { ok: true },
  }));
  await page.goto('/contact/');
  await page.getByRole('button', { name: 'Send message' }).waitFor();
  await page.getByLabel('Your email').fill('person@example.com');
  await page.getByLabel('Message', { exact: true }).fill('A private question');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('.sent')).toBeVisible();
  expect(await events(page)).toEqual([['contact_message', {}]]);
});
