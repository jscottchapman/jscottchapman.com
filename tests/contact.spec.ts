import { expect, test } from '@playwright/test';
import { GET, POST } from '../src/pages/api/contact';

test('a workshop invitation opens an editable inquiry and leaves the cohort waitlist separate', async ({ page }) => {
  await page.route('**/api/contact', r => r.fulfill({ json: { enabled: true } }));
  await page.goto('/#learn');
  await expect(page.locator('#cohort [data-waitlist]')).toHaveCount(1);
  await page.getByRole('link', { name: 'Invite me to lead a workshop' }).click();
  await expect(page).toHaveURL(/\/contact\/\?topic=workshop$/);
  await expect(page.getByLabel('Subject')).toHaveValue('AI training or workshop');
  await expect(page.getByLabel('Subject')).toBeEditable();
  await expect(page.getByLabel('Message', { exact: true })).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Send message' })).toBeVisible();
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByLabel('Subject')).toHaveValue('');
});

test('Contact opens a private message form with a usable email fallback', async ({ page }) => {
  await page.route('**/api/contact', r => r.fulfill({ json: { enabled: false } }));
  await page.goto('/skills/research-prompt/');
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.locator('[data-signup],[data-waitlist]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'scott@ravenviewservices.com' })).toHaveAttribute(
    'href', 'mailto:scott@ravenviewservices.com'
  );
  await expect(page.getByRole('form')).toHaveAttribute('action', 'mailto:scott@ravenviewservices.com');
  await expect(page.getByRole('button', { name: 'Open email draft' })).toBeVisible();
  await expect(page.getByLabel('Your email')).toBeHidden();
  await page.getByLabel('Message', { exact: true }).fill('A question about the skill');
  await page.getByRole('button', { name: 'Copy message' }).click();
  await expect(page.locator('.feedback')).toHaveText(/copied|selected/);
});

test('a failed send keeps the draft and a retry sends it once without subscribing', async ({ page }) => {
  const calls: Record<string, string>[] = [];
  let signups = 0;
  await page.route('**/api/subscribe', r => { signups++; return r.abort(); });
  await page.route('**/api/contact', r => {
    if (r.request().method() === 'GET') return r.fulfill({ json: { enabled: true } });
    calls.push(r.request().postDataJSON());
    const ok = calls.length === 2;
    return r.fulfill({ status: ok ? 200 : 502, json: { ok } });
  });
  await page.goto('/');
  await page.getByRole('link', { name: 'Write a message' }).click();
  const send = page.getByRole('button', { name: 'Send message' });
  await expect(send).toBeVisible();
  await expect(page.locator('input[name=email]')).toBeVisible();
  await send.click();
  expect(calls).toHaveLength(0);
  const message = 'Can we talk?\nA & B + C';
  await page.getByLabel('Your email').fill('visitor@example.com');
  await page.getByLabel('Subject').fill('Design & code');
  await page.getByLabel('Message', { exact: true }).fill(message);
  await send.click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('textarea')).toHaveValue(message);
  const fallback = new URL((await page.locator('.error a').getAttribute('href'))!);
  expect(fallback.pathname).toBe('scott@ravenviewservices.com');
  expect(fallback.searchParams.get('subject')).toBe('Design & code');
  expect(fallback.searchParams.get('body')).toBe(message.replace('\n', '\r\n'));
  await send.click();
  await expect(page.locator('.sent')).toBeFocused();
  await expect(page.locator('.sent')).toContainText('Message sent.');
  await expect(page.locator('form')).toBeHidden();
  expect(calls).toHaveLength(2);
  expect(calls[0]).toMatchObject({ email: 'visitor@example.com', message, subject: 'Design & code', id: expect.any(String) });
  expect(calls[1]).toEqual(calls[0]);
  expect(signups).toBe(0);
});

test('only the fixed recipient gets mail and only Resend acceptance counts as success', async () => {
  const original = globalThis.fetch;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const calls: Array<{url: string; init?: RequestInit}> = [];
  const valid = { email: 'person@example.com', message: 'My question', id: crypto.randomUUID() };
  const url = 'https://jscottchapman.com/api/contact';
  const post = (data: object, origin = new URL(url).origin) => POST({
    request: new Request(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json', origin },
      body: JSON.stringify(data),
    }),
  } as Parameters<typeof POST>[0]);
  try {
    globalThis.fetch = async (input, init) => {
      calls.push({ url: String(input), init });
      if (calls.length === 1) return Response.json({ id: 'fixture' });
      if (calls.length === 2) return Response.json({ error: 'rejected' }, { status: 403 });
      throw new Error('offline');
    };
    delete process.env.RESEND_API_KEY;
    expect((await post(valid)).status).toBe(503);
    process.env.RESEND_API_KEY = 'test-key';
    process.env.CONTACT_FROM_EMAIL = 'site@example.com';
    const config = await GET({} as Parameters<typeof GET>[0]);
    expect(await config.json()).toEqual({ enabled: true });
    for (const invalid of [{ email: 'invalid' }, { message: ' ' }, { website: 'spam' },
      { subject: 'bad\nheader' }, { message: 'x'.repeat(4001) }, { id: 'bad' }]) {
      expect((await post({ ...valid, ...invalid })).status).toBe(400);
    }
    expect((await post(valid, 'https://example.org')).status).toBe(403);
    expect(calls).toHaveLength(0);
    const sent = await post({ ...valid, to: 'elsewhere@example.com' });
    expect(await sent.json()).toEqual({ ok: true });
    expect(calls[0].url).toBe('https://api.resend.com/emails');
    const headers = new Headers(calls[0].init?.headers);
    expect(headers.get('Authorization')).toBe('Bearer test-key');
    expect(headers.get('Idempotency-Key')).toBe('contact/' + valid.id);
    expect(JSON.parse(String(calls[0].init?.body))).toEqual({
      from: 'jscottchapman.com <site@example.com>',
      to: ['scott@ravenviewservices.com'], reply_to: valid.email,
      subject: '[jscottchapman.com] New message', text: 'From: person@example.com\n\nMy question',
    });
    expect((await post(valid)).status).toBe(502);
    expect((await post(valid)).status).toBe(502);
  } finally {
    globalThis.fetch = original;
    if (key === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = key;
    if (from === undefined) delete process.env.CONTACT_FROM_EMAIL;
    else process.env.CONTACT_FROM_EMAIL = from;
  }
});
