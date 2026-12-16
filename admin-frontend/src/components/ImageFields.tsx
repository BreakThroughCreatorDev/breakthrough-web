import { useRef, useState } from 'react';
import { api } from '../api';

export interface FormImage {
  fileId: string;
  alt: string;
  url: string;
}

const ACCEPT = 'image/jpeg,image/png,image/webp,image/avif,image/gif';
const MAX_MB = 5;
export const MAX_GALLERY = 30; // same limit as the admin API

// Uploads one file at a time. Files beyond `limit` are skipped with a message.
async function uploadFiles(
  files: FileList | null,
  limit: number,
  onError: (m: string) => void,
  onProgress: (text: string) => void,
): Promise<FormImage[]> {
  const out: FormImage[] = [];
  const all = Array.from(files || []);
  const picked = all.slice(0, limit);
  if (all.length > limit) {
    onError(`A project can have up to ${MAX_GALLERY} gallery images, so ${all.length - limit} of the selected files were not added.`);
  }
  for (const [i, file] of picked.entries()) {
    onProgress(picked.length > 1 ? `Uploading ${i + 1} of ${picked.length}…` : 'Uploading…');
    if (file.size > MAX_MB * 1024 * 1024) {
      onError(`"${file.name}" is larger than ${MAX_MB} MB. Please resize or compress it.`);
      continue;
    }
    try {
      const r = await api.uploadImage(file);
      out.push({ fileId: r.fileId, url: r.url, alt: '' });
    } catch (e) {
      onError(`"${file.name}": ${(e as Error).message}`);
    }
  }
  return out;
}

// Cover image. When there is no cover yet, several files can be picked at once:
// the first becomes the cover and the rest are passed to onExtra (the gallery).
export function CoverImageField({
  value,
  onChange,
  onExtra,
  galleryCount,
}: {
  value: FormImage | null;
  onChange: (v: FormImage | null) => void;
  onExtra: (imgs: FormImage[]) => void;
  galleryCount: number;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    setError('');
    const limit = value ? 1 : 1 + MAX_GALLERY - galleryCount;
    const [img, ...extra] = await uploadFiles(files, limit, (m) => setError((prev) => (prev ? `${prev} ${m}` : m)), setBusy);
    setBusy('');
    if (img) onChange({ ...img, alt: value?.alt || '' });
    if (extra.length) onExtra(extra);
    if (input.current) input.current.value = '';
  };

  return (
    <div className="image-field">
      {value ? (
        <div className="image-tile">
          <img src={value.url} alt={value.alt} />
          <div className="image-tile-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => input.current?.click()} disabled={!!busy}>{busy || 'Replace'}</button>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onChange(null)}>Remove</button>
          </div>
          <input className="alt-input" placeholder="Describe the image (alt text)" value={value.alt} onChange={(e) => onChange({ ...value, alt: e.target.value })} />
        </div>
      ) : (
        <button type="button" className="dropzone" onClick={() => input.current?.click()} disabled={!!busy}>
          {busy || (
            <>
              Click to upload images
              <small>You can select several: the first becomes the cover, the rest go to the gallery.</small>
              <small>JPG, PNG, WebP, AVIF or GIF · up to {MAX_MB} MB each</small>
            </>
          )}
        </button>
      )}
      <input ref={input} type="file" accept={ACCEPT} multiple={!value} hidden onChange={(e) => pick(e.target.files)} />
      {error && <p className="alert error">{error}</p>}
    </div>
  );
}

// Multiple images (gallery), with reordering.
export function GalleryField({
  value,
  onChange,
  onAdd,
}: {
  value: FormImage[];
  onChange: (v: FormImage[]) => void;
  onAdd: (imgs: FormImage[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState('');
  const full = value.length >= MAX_GALLERY;
  const [error, setError] = useState('');

  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setError('');
    const imgs = await uploadFiles(files, MAX_GALLERY - value.length, (m) => setError((prev) => (prev ? `${prev} ${m}` : m)), setBusy);
    setBusy('');
    if (imgs.length) onAdd(imgs);
    if (input.current) input.current.value = '';
  };

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="image-field">
      {value.length > 0 && (
        <div className="gallery-grid">
          {value.map((img, i) => (
            <div className="image-tile" key={img.fileId}>
              <img src={img.url} alt={img.alt} />
              <div className="image-tile-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move left">←</button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label="Move right">→</button>
                <button type="button" className="btn btn-danger btn-sm" onClick={() => onChange(value.filter((_, k) => k !== i))}>Remove</button>
              </div>
              <input
                className="alt-input"
                placeholder="Alt text"
                value={img.alt}
                onChange={(e) => onChange(value.map((x, k) => (k === i ? { ...x, alt: e.target.value } : x)))}
              />
            </div>
          ))}
        </div>
      )}
      <button type="button" className="dropzone small" onClick={() => input.current?.click()} disabled={!!busy || full}>
        {busy || (full ? `Gallery is full (${MAX_GALLERY} images)` : <>+ Add images<small>Hold Ctrl or Shift to select several at once · {value.length}/{MAX_GALLERY}</small></>)}
      </button>
      <input ref={input} type="file" accept={ACCEPT} multiple hidden onChange={(e) => add(e.target.files)} />
      {error && <p className="alert error">{error}</p>}
    </div>
  );
}
