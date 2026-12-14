import { NextResponse } from 'next/server';
import { sendMail } from '@/lib/mailer';
import { saveEnquiry } from '@/lib/db';

export const runtime = 'nodejs';

const clean = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// POST /api/contact  { name, email, phone?, company?, interests?: string[], message, website? }
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 50),
    company: clean(body.company, 150),
    interests: Array.isArray(body.interests) ? body.interests.map((i) => clean(i, 60)).filter(Boolean).slice(0, 10) : [],
    message: clean(body.message, 5000),
  };

  const errors = {};
  if (!data.name) errors.name = 'Please enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Please enter a valid email';
  if (data.message.length < 10) errors.message = 'Tell us a little more (10+ characters)';
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const rows = [
    ['Name', data.name],
    ['Email', data.email],
    ['Phone', data.phone || '-'],
    ['Company', data.company || '-'],
    ['Interested in', data.interests.join(', ') || '-'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${data.message}`;
  const html = `<h2 style="font-family:sans-serif">New project enquiry</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${escapeHtml(v)}</b></td></tr>`).join('\n')}
</table>
<p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  // Saving is best-effort: if the database is down, the enquiry still reaches the inbox by email.
  try {
    await saveEnquiry({ ...data, source: 'website-contact-form' });
  } catch (err) {
    console.error('[api/contact] could not save enquiry to the database:', err.message);
  }

  try {
    await sendMail({ subject: `New project enquiry from ${data.name}`, text, html, replyTo: data.email });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[api/contact] failed:', err);
    return NextResponse.json({ ok: false, error: 'Could not send your message. Please try again later.' }, { status: 500 });
  }
}
