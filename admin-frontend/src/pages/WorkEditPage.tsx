import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { CoverImageField, GalleryField, type FormImage } from '../components/ImageFields';
import type { Work, WorkInput, WorksMeta } from '../types';

const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 80);

// While typing: keep only allowed characters but let the user type dashes freely.
const cleanSlugInput = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-').slice(0, 80);

interface FormState {
  title: string;
  slug: string;
  category: string;
  summary: string;
  body: string;
  coverImage: FormImage | null;
  gallery: FormImage[];
  client: string;
  year: string;
  services: string;
  featured: boolean;
  largeTile: boolean;
  order: string;
  placeholderArt: string;
  published: boolean;
}

const empty: FormState = {
  title: '', slug: '', category: '', summary: '', body: '', coverImage: null, gallery: [],
  client: '', year: '', services: '', featured: false, largeTile: false, order: '100', placeholderArt: 'rings', published: true,
};

const fromWork = (w: Work): FormState => ({
  title: w.title, slug: w.slug, category: w.category, summary: w.summary, body: w.body,
  coverImage: w.coverImage, gallery: w.gallery, client: w.client, year: w.year ? String(w.year) : '',
  services: w.services.join(', '), featured: w.featured, largeTile: w.largeTile, order: String(w.order),
  placeholderArt: w.placeholderArt, published: w.published,
});

const toInput = (f: FormState): WorkInput => ({
  title: f.title.trim(),
  slug: f.slug.replace(/(^-+|-+$)/g, ''),
  category: f.category,
  summary: f.summary.trim(),
  body: f.body.trim(),
  coverImage: f.coverImage ? { fileId: f.coverImage.fileId, alt: f.coverImage.alt } : null,
  gallery: f.gallery.map((g) => ({ fileId: g.fileId, alt: g.alt })),
  client: f.client.trim(),
  year: f.year ? Number(f.year) : null,
  services: f.services.split(',').map((s) => s.trim()).filter(Boolean),
  featured: f.featured,
  largeTile: f.largeTile,
  order: Number(f.order) || 0,
  placeholderArt: f.placeholderArt,
  published: f.published,
});

export default function WorkEditPage() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();

  const [meta, setMeta] = useState<WorksMeta | null>(null);
  const [form, setForm] = useState<FormState>(empty);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');

  useEffect(() => {
    api.meta().then(setMeta).catch((e) => setError(e.message));
    if (id) {
      api
        .getWork(id)
        .then((w) => setForm(fromWork(w)))
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setSaved('');
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === 'title' && !slugTouched) next.slug = slugify(String(v));
      return next;
    });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaved('');
    if (!form.category) return setError('Please choose a category.');
    setSaving(true);
    try {
      if (isNew) {
        const created = await api.createWork(toInput(form));
        setSlugTouched(true);
        navigate(`/works/${created.id}`, { replace: true });
        setSaved('Project created.');
      } else {
        const updated = await api.updateWork(id!, toInput(form));
        setForm(fromWork(updated));
        setSaved('Changes saved. The website updates within a minute.');
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="muted">Loading project…</p>;

  return (
    <form onSubmit={submit}>
      <div className="page-head">
        <div>
          <Link to="/works" className="back">← All projects</Link>
          <h1>{isNew ? 'New project' : form.title || 'Edit project'}</h1>
        </div>
        <div className="head-actions">
          <Link to="/works" className="btn btn-ghost">Cancel</Link>
          <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : isNew ? 'Create project' : 'Save changes'}</button>
        </div>
      </div>

      {error && <p className="alert error">{error}</p>}
      {saved && <p className="alert success">{saved}</p>}

      <div className="form-grid">
        <div className="col">
          <section className="card">
            <h2>Project</h2>
            <label className="field">
              <span>Title *</span>
              <input value={form.title} onChange={(e) => set('title', e.target.value)} maxLength={90} required />
            </label>
            <label className="field">
              <span>Page address *</span>
              <div className="prefix-input">
                <em>/works/</em>
                <input
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set('slug', cleanSlugInput(e.target.value));
                  }}
                  maxLength={80}
                  placeholder="generated-from-title"
                />
              </div>
            </label>
            <div className="row">
              <label className="field">
                <span>Category *</span>
                <select value={form.category} onChange={(e) => set('category', e.target.value)} required>
                  <option value="">Choose…</option>
                  {meta?.categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Client</span>
                <input value={form.client} onChange={(e) => set('client', e.target.value)} maxLength={120} />
              </label>
              <label className="field">
                <span>Year</span>
                <input type="number" min={1990} max={2100} value={form.year} onChange={(e) => set('year', e.target.value)} />
              </label>
            </div>
            <label className="field">
              <span>Short description * <small className="muted">({form.summary.length}/200, shown on the project card)</small></span>
              <textarea rows={2} value={form.summary} onChange={(e) => set('summary', e.target.value)} maxLength={200} required />
            </label>
            <label className="field">
              <span>Full case study <small className="muted">(optional; leave a blank line between paragraphs)</small></span>
              <textarea rows={8} value={form.body} onChange={(e) => set('body', e.target.value)} maxLength={20000} />
            </label>
            <label className="field">
              <span>Services delivered <small className="muted">(comma-separated, e.g. Logo Design, Website, SEO)</small></span>
              <input value={form.services} onChange={(e) => set('services', e.target.value)} />
            </label>
          </section>

          <section className="card">
            <h2>Gallery</h2>
            <GalleryField value={form.gallery} onChange={(v) => set('gallery', v)} />
          </section>
        </div>

        <div className="col side">
          <section className="card">
            <h2>Cover image</h2>
            <CoverImageField value={form.coverImage} onChange={(v) => set('coverImage', v)} />
          </section>

          <section className="card">
            <h2>Display</h2>
            <label className="check">
              <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} />
              <span><b>Published</b><small>Visible on the website. Untick to keep as a draft.</small></span>
            </label>
            <label className="check">
              <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
              <span><b>Show on home page</b><small>Appears in "Selected projects" (up to 5).</small></span>
            </label>
            <label className="check">
              <input type="checkbox" checked={form.largeTile} onChange={(e) => set('largeTile', e.target.checked)} />
              <span><b>Large tile</b><small>Twice as tall in the Works grid.</small></span>
            </label>
            <div className="row">
              <label className="field">
                <span>Sort order</span>
                <input type="number" min={0} value={form.order} onChange={(e) => set('order', e.target.value)} />
              </label>
              <label className="field">
                <span>Placeholder art</span>
                <select value={form.placeholderArt} onChange={(e) => set('placeholderArt', e.target.value)}>
                  {meta?.placeholderArts.map((a) => <option key={a}>{a}</option>)}
                </select>
              </label>
            </div>
            <p className="muted small">Placeholder art is used only when there is no cover image.</p>
          </section>
        </div>
      </div>
    </form>
  );
}
