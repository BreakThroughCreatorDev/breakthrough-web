import nodemailer from 'nodemailer';

// Server-only. Sends mail over SMTP using the settings in .env.local (or Vercel env vars).
// With MAIL_MOCK="true" nothing is sent: the email is printed to the server log instead.

const env = (k, fallback = '') => process.env[k] ?? fallback;

export const mailConfig = () => ({
  mock: env('MAIL_MOCK', 'true') === 'true',
  host: env('SMTP_HOST'),
  port: Number(env('SMTP_PORT', '587')),
  secure: env('SMTP_SECURE', 'false') === 'true',
  user: env('SMTP_USER'),
  pass: env('SMTP_PASS'),
  from: env('MAIL_FROM', 'BREAKTHROUGH Website <no-reply@example.com>'),
  to: env('MAIL_TO'),
});

let transporter;
function getTransporter(c) {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: c.host,
      port: c.port,
      secure: c.secure,
      auth: c.user ? { user: c.user, pass: c.pass } : undefined,
    });
  }
  return transporter;
}

export async function sendMail({ subject, text, html, replyTo, to }) {
  const c = mailConfig();
  const message = { from: c.from, to: to || c.to, replyTo, subject, text, html };

  if (c.mock) {
    console.log('\n[mail:mock] Email not sent (MAIL_MOCK=true)\n' +
      `  To: ${message.to}\n  Reply-To: ${replyTo || '-'}\n  Subject: ${subject}\n\n${text}\n`);
    return { mocked: true };
  }

  if (!c.host || !message.to) throw new Error('SMTP_HOST and MAIL_TO must be set');
  const info = await getTransporter(c).sendMail(message);
  return { mocked: false, id: info.messageId };
}
