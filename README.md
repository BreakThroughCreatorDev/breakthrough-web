# BREAKTHROUGH website

Next.js 15 (App Router) + Framer Motion. Dark "Ocean" theme based on template 01 of `Breakthrough-Homepages-Ocean-Cobalt.pdf`; copy from `Content.pdf`.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Where to edit
- `lib/content.js`: all text, services, works, and contact details (email, phone and address are placeholders)
- `app/globals.css`: brand colours in `:root` (`--accent`, `--blue`, `--bg`, …)
- `components/Logo.js`: header/footer logo (`public/logo-dark.svg`, white lettering for the dark site). Originals: `public/logo.svg` (full logo) and `public/logo-icon.svg` (round icon). Favicon: `app/icon.svg`
- `lib/content.js` → `works`: replace the placeholder showcase projects with real ones

## Pages
`/` Home · `/services` · `/works` · `/solutions` · `/about` · `/connect`

## Environment variables
Copy `.env.example` to `.env.local` (already done locally with dummy values) and fill in real values.
On Vercel, add the same keys under Project → Settings → Environment Variables.

| Key | Purpose |
|---|---|
| `MONGODB_URI`, `MONGODB_DB` | MongoDB connection string and database name; enquiries go to the `enquiries` collection |
| `DB_MOCK` | `true` = log enquiries instead of saving; set `false` with a real `MONGODB_URI` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | SMTP server used to send mail |
| `MAIL_FROM` | Sender shown on the email |
| `MAIL_TO` | Inbox that receives contact-form enquiries |
| `MAIL_MOCK` | `true` = print emails to the server log instead of sending; set `false` with real SMTP values |

## Contact API
`POST /api/contact` (`app/api/contact/route.js`) validates the form, saves it to MongoDB via `saveEnquiry` (`lib/db.js`) and sends the email via `lib/mailer.js` (nodemailer). The `/connect` form posts to it.
