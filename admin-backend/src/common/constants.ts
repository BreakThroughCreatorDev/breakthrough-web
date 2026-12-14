// Shared lists used for validation and sent to the admin panel via GET /api/works/meta.

export const WORK_CATEGORIES = [
  'Branding',
  'Website',
  'Social Campaign',
  'Packaging',
  'Exhibition',
  'Mobile App',
  'Printing',
] as const;

// Generated artwork the website shows when a project has no cover image.
export const PLACEHOLDER_ARTS = ['rings', 'browser', 'bars', 'boxes', 'stage', 'cart', 'cards', 'wave', 'road'] as const;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
