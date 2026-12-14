// Builds the website and the admin app and packs them into deploy/breakthrough-cpanel.zip
// for cPanel "Setup Node.js App" hosting.   Usage:  node scripts/package-cpanel.mjs
//
//   website/app   Next.js standalone server   -> startup file: server.js
//   admin/app     NestJS API + admin panel     -> startup file: dist/main.js
//
// Dependencies are bundled one level up (website/node_modules, admin/node_modules): Node finds
// them there, and cPanel's CloudLinux Node.js selector refuses a node_modules folder inside the
// application root (it puts its own symlink there). So no "Run NPM Install" is needed on the server.
//
// No secrets are packed: set the environment variables in cPanel (see DEPLOY-CPANEL.md).
import { execSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'deploy');
const STAGE = join(OUT, 'breakthrough-cpanel');
const ZIP = join(OUT, 'breakthrough-cpanel.zip');

const run = (cmd, cwd, env = {}) => {
  console.log(`\n> ${cmd}   (${cwd.replace(ROOT, '.') || '.'})`);
  execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
};
const copy = (from, to, filter) => cpSync(from, to, { recursive: true, dereference: true, filter });

rmSync(OUT, { recursive: true, force: true });
mkdirSync(STAGE, { recursive: true });

// ---------- 1. Website (Next.js standalone) ----------
const webRoot = join(STAGE, 'website');
const web = join(webRoot, 'app');
run('npm run build', ROOT, { NEXT_DIST_DIR: '' });
const standalone = join(ROOT, '.next', 'standalone');
copy(standalone, web, (src) => src !== join(standalone, 'node_modules'));
// sharp is only needed for optimized next/image (the site uses none) and its binary is OS-specific.
copy(join(standalone, 'node_modules'), join(webRoot, 'node_modules'), (src) => !/[\\/]node_modules[\\/](sharp|@img)([\\/]|$)/.test(src));
copy(join(ROOT, '.next', 'static'), join(web, '.next', 'static'));
copy(join(ROOT, 'public'), join(web, 'public'));
// Never ship local secrets; ship the template instead.
for (const f of readdirSync(web)) if (f.startsWith('.env')) rmSync(join(web, f));
copyFileSync(join(ROOT, '.env.example'), join(web, '.env.example'));

// ---------- 2. Admin (API + panel in one app) ----------
const adminRoot = join(STAGE, 'admin');
const admin = join(adminRoot, 'app');
const be = join(ROOT, 'admin-backend');
const fe = join(ROOT, 'admin-frontend');
run('npm run build', be);
// Panel calls the API on its own address; "View website" link is worked out at runtime.
run('npm run build', fe, { VITE_API_URL: '/api', VITE_SITE_URL: '' });
mkdirSync(admin, { recursive: true });
copy(join(be, 'dist'), join(admin, 'dist'));
copy(join(fe, 'dist'), join(admin, 'admin-panel'));
for (const f of ['package.json', 'package-lock.json', '.env.example']) copyFileSync(join(be, f), join(admin, f));
rmSync(join(admin, 'dist', 'tsconfig.build.tsbuildinfo'), { force: true });
// Install production dependencies in admin/ (one level above the app root).
for (const f of ['package.json', 'package-lock.json']) copyFileSync(join(be, f), join(adminRoot, f));
run('npm ci --omit=dev --ignore-scripts --no-audit --no-fund', adminRoot);
for (const f of ['package.json', 'package-lock.json']) rmSync(join(adminRoot, f));

// ---------- 3. Guide + zip ----------
copyFileSync(join(ROOT, 'scripts', 'DEPLOY-CPANEL.md'), join(STAGE, 'DEPLOY-CPANEL.md'));
// bsdtar (Windows 10+, macOS) writes zip files with -a; on Linux use the zip command instead.
const tar = process.platform === 'win32' ? `${process.env.SystemRoot}\\System32\\tar.exe` : 'tar';
run(`"${tar}" -a -c -f "${ZIP}" -C "${OUT}" breakthrough-cpanel`, OUT);
console.log(`\nDone: ${ZIP}`);
