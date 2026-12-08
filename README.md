# BREAKTHROUGH website

Next.js 15 (App Router) + Framer Motion. Dark "Ocean" theme based on template 01 of `Breakthrough-Homepages-Ocean-Cobalt.pdf`; copy from `Content.pdf`.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Where to edit
- `lib/content.js`: all text, services, works, and contact details (email, phone and address are placeholders)
- `app/globals.css`: brand colours in `:root` (`--accent`, `--blue`, `--bg`, …)
- `components/Logo.js` + `app/icon.svg`: logo (currently a placeholder "B" mark)
- `lib/content.js` → `works`: replace the placeholder showcase projects with real ones

## Pages
`/` Home · `/services` · `/works` · `/solutions` · `/about` · `/connect`
