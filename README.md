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
| `DATABASE_URL` | PostgreSQL connection string; enquiries go to the `enquiries` table (created automatically) |
| `DB_MOCK` | `true` = log enquiries instead of saving; set `false` with a real `DATABASE_URL` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | SMTP server used to send mail |
| `MAIL_FROM` | Sender shown on the email |
| `MAIL_TO` | Inbox that receives contact-form enquiries |
| `MAIL_MOCK` | `true` = print emails to the server log instead of sending; set `false` with real SMTP values |

## Contact API
`POST /api/contact` (`app/api/contact/route.js`) validates the form, saves it to PostgreSQL via `saveEnquiry` (`lib/db.js`) and sends the email via `lib/mailer.js` (nodemailer). The `/connect` form posts to it.

## Works admin panel

The Works (projects) page is managed from a separate admin panel:

| Folder | What | Default address |
|---|---|---|
| `admin-backend/` | NestJS API + PostgreSQL (projects in the `works` table, images in the `images` table; both created on startup) | http://localhost:4000/api |
| `admin-frontend/` | React + TypeScript (Vite) admin panel | http://localhost:5173 |

### Run locally
    # 1. API
    cd admin-backend
    cp .env.example .env      # fill in DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET, ...
    npm install
    npm run seed              # optional: adds 9 sample projects if the database is empty
    npm run dev

    # 2. Admin panel (new terminal)
    cd admin-frontend
    cp .env.example .env      # VITE_API_URL=http://localhost:4000/api
    npm install
    npm run dev               # log in with ADMIN_EMAIL / ADMIN_PASSWORD

    # 3. Website: set WORKS_API_URL and REVALIDATE_SECRET in .env.local, then npm run dev

### How the website uses it
- `lib/projects.js` reads published projects from `GET /api/works` (cached, refreshed every 60 s).
- After any change, the API calls the website's `POST /api/revalidate` (shared `REVALIDATE_SECRET`) so updates show immediately.
- If `WORKS_API_URL` is empty or the API is down, the website shows the placeholder projects from `lib/content.js`.
- Each project has its own page at `/works/<slug>`.

### API
Public: `GET /api/works`, `GET /api/works/:slug`, `GET /api/works/meta`, `GET /api/images/:id`
Admin (Bearer token from `POST /api/auth/login`): `GET/POST /api/admin/works`, `GET/PATCH/DELETE /api/admin/works/:id`, `POST /api/admin/uploads`
