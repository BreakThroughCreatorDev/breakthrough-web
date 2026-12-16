import 'server-only';
import { works as fallbackWorks } from '@/lib/content';

// Projects for the Works page, loaded from the admin API (admin-backend).
// Responses are cached and refreshed every 60 seconds, or straight away when the
// admin API calls /api/revalidate after a change. If WORKS_API_URL isn't set or the
// API can't be reached, the placeholder projects in lib/content.js are shown instead.

export const WORKS_TAG = 'works';
const REVALIDATE = 60;
const API = (process.env.WORKS_API_URL || '').replace(/\/$/, '');

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Shape every project the same way for the components.
function normalize(w) {
  return {
    id: w.id,
    slug: w.slug,
    title: w.title,
    cat: w.category || 'Branding',
    desc: w.summary || '',
    body: w.body || '',
    art: w.placeholderArt || 'rings',
    size: w.largeTile ? 'tall' : undefined,
    image: w.coverImage?.url || null,
    imageLarge: w.coverImage?.url || null,
    imageAlt: w.coverImage?.alt || w.title,
    gallery: (w.gallery || []).filter(Boolean).map((g, i) => ({ key: g.fileId || String(i), url: g.url, alt: g.alt || `${w.title}: image ${i + 1}` })),
    client: w.client || null,
    link: /^https?:\/\//i.test(w.link || '') ? w.link : null,
    duration: w.duration || null,
    year: w.year || null,
    services: w.services || [],
    featured: Boolean(w.featured),
  };
}

const fallback = () =>
  fallbackWorks.map((w) =>
    normalize({
      id: `placeholder-${w.id}`,
      slug: slugify(w.title),
      title: w.title,
      category: w.cat,
      summary: w.desc,
      placeholderArt: w.art,
      largeTile: w.size === 'tall',
      featured: w.id <= 5,
    })
  );

export async function getProjects() {
  if (!API) return fallback();
  try {
    const res = await fetch(`${API}/works`, { next: { revalidate: REVALIDATE, tags: [WORKS_TAG] }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).map(normalize);
  } catch (err) {
    console.error('[works] could not load projects from the admin API, showing placeholders:', err.message);
    return fallback();
  }
}

// Up to 5 projects marked "Show on home page"; if none are marked, the first 5.
export async function getFeaturedProjects() {
  const all = await getProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, 5);
}

export async function getProject(slug) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  return { project: all[i], next: all.length > 1 ? all[(i + 1) % all.length] : null };
}
