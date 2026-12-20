import type { APIRoute } from 'astro';

export const prerender = false;
const WAITLIST = 'cohort-waitlist';
const json = (body: unknown, status = 200) => Response.json(body, { status });

export const POST: APIRoute = async ({ request }) => {
  const apiKey = import.meta.env?.BEEHIIV_API_KEY || process.env.BEEHIIV_API_KEY;
  const publicationId = import.meta.env?.BEEHIIV_PUBLICATION_ID || process.env.BEEHIIV_PUBLICATION_ID;
  if (!apiKey || !publicationId) return json({ ok: false, error: 'not_configured' }, 500);

  let payload: { email?: unknown; campaign?: unknown; skill?: unknown };
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }
  const email = String(payload?.email ?? '').trim();
  const campaign = String(payload?.campaign ?? payload?.skill ?? '').trim();
  if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: 'invalid_email' }, 400);
  }

  const url = `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`;
  const send = (endpoint: string, data: unknown) =>
    fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  try {
    const res = await send(url, {
      email,
      reactivate_existing: true,
      send_welcome_email: campaign !== WAITLIST,
      utm_source: 'jscottchapman.com',
      utm_medium: 'website',
      utm_campaign: campaign || 'newsletter',
      referring_site: 'https://jscottchapman.com',
    });
    if (!res.ok) return json({ ok: false, error: 'beehiiv_error' }, 502);
    if (campaign === WAITLIST) {
      // A newsletter reader can join later. Their original acquisition campaign
      // can stay intact while the separate tag records interest in the class.
      const id = (await res.json()).data?.id;
      if (!id || !(await send(`${url}/${encodeURIComponent(id)}/tags`, { tags: [WAITLIST] })).ok) {
        return json({ ok: false, error: 'waitlist_error' }, 502);
      }
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'network' }, 502);
  }
};

export const GET: APIRoute = () => json({ ok: true, service: 'subscribe', method: 'POST' });
