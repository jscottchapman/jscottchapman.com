import { test, expect } from '@playwright/test';
import { POST } from '../src/pages/api/subscribe';

// Exercise the server route with an in-process stand-in. No live signups.
test('Beehiiv tags the returned subscription only for the class and reports tag failures', async () => {
  const original = globalThis.fetch;
  const previous = { ...process.env };
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  let rejectTag = false;
  const submit = (campaign: string) => POST({
    request: new Request('https://jscottchapman.com/api/subscribe', {
      method: 'POST', body: JSON.stringify({ email: 'class@example.com', campaign }),
    }),
  } as Parameters<typeof POST>[0]);
  try {
    process.env.BEEHIIV_API_KEY = 'fixture';
    process.env.BEEHIIV_PUBLICATION_ID = 'pub_test';
    globalThis.fetch = async (input, init) => {
      calls.push({ url: String(input), body: JSON.parse(String(init?.body)) });
      if (rejectTag && String(input).endsWith('/tags')) return new Response(null, { status: 503 });
      return Response.json({ data: { id: 'sub_test' } });
    };
    expect((await submit('homepage')).status).toBe(200);
    expect(calls).toHaveLength(1);
    expect(calls[0].body.utm_campaign).toBe('homepage');
    expect((await submit('cohort-waitlist')).status).toBe(200);
    expect(calls[1].body.send_welcome_email).toBe(false);
    expect(calls[2]).toEqual({
      url: 'https://api.beehiiv.com/v2/publications/pub_test/subscriptions/sub_test/tags',
      body: { tags: ['cohort-waitlist'] },
    });
    rejectTag = true;
    expect((await submit('cohort-waitlist')).status).toBe(502);
  } finally {
    globalThis.fetch = original;
    for (const key of ['BEEHIIV_PUBLICATION_ID', 'BEEHIIV_API_KEY']) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});
