import type { APIRoute } from 'astro';
import { contactEmail } from '../../data/contact';

export const prerender = false;

const apiKey = () => process.env.RESEND_API_KEY || import.meta.env?.RESEND_API_KEY;
const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// The static contact page can offer a mail draft when direct delivery isn't configured.
export const GET: APIRoute = () => json({ enabled: Boolean(apiKey()) });

export const POST: APIRoute = async ({ request }) => {
  const key = apiKey();
  if (!key) return json({ ok: false }, 503);
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false }, 403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json')
    return json({ ok: false }, 415);
  if (Number(request.headers.get('content-length')) > 32_768) return json({ ok: false }, 413);

  const data = await request.json().catch(() => null);
  const { email, subject = '', message, website, id } = data ?? {};
  if (
    website ||
    typeof email !== 'string' || email.length > 254 ||
    !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email) ||
    typeof subject !== 'string' || subject.length > 120 || /[\r\n]/.test(subject) ||
    typeof message !== 'string' || !message.trim() || message.length > 4000 ||
    typeof id !== 'string' || !/^[a-f\d-]{36}$/i.test(id)
  ) return json({ ok: false }, 400);

  const from = process.env.CONTACT_FROM_EMAIL || import.meta.env?.CONTACT_FROM_EMAIL || contactEmail;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `contact/${id}`,
      },
      body: JSON.stringify({
        from: `jscottchapman.com <${from}>`,
        to: [contactEmail],
        reply_to: email,
        subject: `[jscottchapman.com] ${subject.trim() || 'New message'}`,
        text: `From: ${email}\n\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok && (await response.json()).id) return json({ ok: true });
  } catch {
    // Don't log the visitor's message or expose the provider response.
  }
  return json({ ok: false }, 502);
};
