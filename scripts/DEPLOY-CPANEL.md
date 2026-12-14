# Deploying BREAKTHROUGH on cPanel

This package has two Node.js apps. Replace `yourdomain.com` with your real domain throughout.

| Folder | What | Address | Startup file |
|---|---|---|---|
| `breakthrough-cpanel/website/app` | Public website (Next.js) | `https://yourdomain.com` | `server.js` |
| `breakthrough-cpanel/admin/app` | Admin panel + its API (NestJS) | `https://admin.yourdomain.com` | `dist/main.js` |

Requirements: cPanel with **Setup Node.js App**, Node.js **20 or newer**, and a PostgreSQL database.

All dependencies are already included (in `website/node_modules` and `admin/node_modules`).
**Do not click "Run NPM Install".** No `.env` files with passwords are included: you enter the settings in cPanel (step 4).

---

## 1. Create the PostgreSQL database
cPanel → **PostgreSQL Databases** (or use an external host such as Neon or Supabase):
1. Create a database, e.g. `breakthrough`. cPanel prefixes it: `cpuser_breakthrough`.
2. Create a user with a strong password, and add it to the database with **all privileges**.
3. Your connection string is:
   `postgres://cpuser_dbuser:PASSWORD@localhost:5432/cpuser_breakthrough`
   (For an external host, use the string it gives you, ending in `?sslmode=require`.)
   If the password has symbols such as `@ : / #`, URL-encode them (`@` → `%40`).

The tables are created automatically the first time each app starts.

## 2. Create the admin subdomain
cPanel → **Domains** (or **Subdomains**) → create `admin.yourdomain.com`.

## 3. Upload and extract
cPanel → **File Manager** → your home folder (**not** `public_html`) → **Upload** `breakthrough-cpanel.zip` → right-click → **Extract**.
You now have `/home/cpuser/breakthrough-cpanel/`.

## 4. Create the two Node.js apps
cPanel → **Setup Node.js App** → **Create Application**, once for each app:

| Field | Website | Admin |
|---|---|---|
| Node.js version | 20 or newer | 20 or newer |
| Application mode | Production | Production |
| Application root | `breakthrough-cpanel/website/app` | `breakthrough-cpanel/admin/app` |
| Application URL | `yourdomain.com` | `admin.yourdomain.com` |
| Application startup file | `server.js` | `dist/main.js` |

Then, under **Environment variables**, add the following for each app and click **Save**, then **Restart**.

### Website environment variables
| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | connection string from step 1 |
| `DB_MOCK` | `false` |
| `SMTP_HOST` | your mail server, e.g. `mail.yourdomain.com` |
| `SMTP_PORT` | `465` (SSL) or `587` |
| `SMTP_SECURE` | `true` for 465, `false` for 587 |
| `SMTP_USER` | mailbox address, e.g. `no-reply@yourdomain.com` |
| `SMTP_PASS` | mailbox password |
| `MAIL_FROM` | `BREAKTHROUGH Website <no-reply@yourdomain.com>` |
| `MAIL_TO` | inbox that receives enquiries |
| `MAIL_MOCK` | `false` |
| `WORKS_API_URL` | `https://admin.yourdomain.com/api` |
| `REVALIDATE_SECRET` | a random string (same value as the admin app) |

### Admin environment variables
| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | same connection string as the website |
| `PUBLIC_URL` | `https://admin.yourdomain.com` |
| `CORS_ORIGINS` | `https://admin.yourdomain.com` |
| `ADMIN_EMAIL` | the email you log in with |
| `ADMIN_PASSWORD` | a strong password |
| `JWT_SECRET` | a random string of at least 32 characters |
| `SITE_REVALIDATE_URL` | `https://yourdomain.com/api/revalidate` |
| `REVALIDATE_SECRET` | the same random string as the website |

You can make the random strings with any password generator.

## 5. Optional: add the 9 sample projects
Open the admin app in **Setup Node.js App** and copy the command at the top ("Enter to the virtual environment", it starts with `source /home/...`). Then open cPanel → **Terminal**, paste that command, press Enter, and run:

    node dist/seed.js

The seed command only adds the projects if the database has none.

## 6. Check
- `https://admin.yourdomain.com/api/health` shows `{"ok":true}`
- `https://admin.yourdomain.com` shows the admin login
- `https://yourdomain.com` shows the website, and `/works` shows the projects
- Turn on SSL for both domains: cPanel → **SSL/TLS Status** → **Run AutoSSL**

## Updating later
On your computer run `node scripts/package-cpanel.mjs`, upload the new `deploy/breakthrough-cpanel.zip`, extract it over the old folder, and click **Restart** on both apps. Your settings stay in cPanel.

## If something goes wrong
- **503 / app won't start**: open `stderr.log` in the application root, or the app's log in **Setup Node.js App**. The usual cause is a missing environment variable, e.g. `DATABASE_URL` or `JWT_SECRET`.
- **"Cannot connect to database"**: check the user was added to the database with all privileges, and the password is URL-encoded.
- **Contact form emails don't arrive**: check the SMTP values. Enquiries are still saved in the `enquiries` table.
