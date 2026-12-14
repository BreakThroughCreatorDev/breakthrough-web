/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Self-contained server (server.js + only the node_modules it needs) for Node hosting such as cPanel.
  output: 'standalone',
  // Lets a production build run alongside the dev server (e.g. NEXT_DIST_DIR=.next-build).
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
export default nextConfig;
