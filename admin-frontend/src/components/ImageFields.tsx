import { useRef, useState } from 'react';
import { api } from '../api';

export interface FormImage {
  fileId: string;
  alt: string;
  url: string;
}

const ACCEPT = 'image/jpeg,image/png,image/webp,image/avif,image/gif';
const MAX_MB = 5;

async function uploadFiles(files: FileList | null, onError: (m: string) => void): Promise<FormImage[]> {
  const out: FormImage[] = [];
  for (const file of Array.from(files || [])) {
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

// Single image (cover).
export function CoverImageField({ value, onChange }: { value: FormImage | null; onChange: (v: FormImage | null) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pick = async (files: FileList | null) => {
    setError('');
    setBusy(true);
    const [img] = await uploadFiles(files, setError);
    setBusy(false);
    if (img) onChange({ ...img, alt: value?.alt || '' });
    if (input.current) input.current.value = '';
  };

  return (
    <div className="image-field">
      {value ? (
        <div className="image-tile">
          <img src={value.url} alt={value.alt} />
          <div className="image-tile-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => input.current?.click()} disabled={busy}>Replace</button>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onChange(null)}>Remove</button>
          </div>
          <input className="alt-input" placeholder="Describe the image (alt text)" value={value.alt} onChange={(e) => onChange({ ...value, alt: e.target.value })} />
        </div>
      ) : (
        <button type="button" className="dropzone" onClick={() => input.current?.click()} disabled={busy}>
          {busy ? 'Uploading…' : <>Click to upload a cover image<small>JPG, PNG, WebP, AVIF or GIF · up to {MAX_MB} MB</small></>}
        </button>
      )}
      <input ref={input} type="file" accept={ACCEPT} hidden onChange={(e) => pick(e.target.files)} />
      {error && <p className="alert error">{error}</p>}
    </div>
  );
}

// Multiple images (gallery), with reordering.
export function GalleryField({ value, onChange }: { value: FormImage[]; onChange: (v: FormImage[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const add = async (files: FileList | null) => {
    setError('');
    setBusy(true);
    const imgs = await uploadFiles(files, (m) => setError((prev) => (prev ? `${prev} ${m}` : m)));
    setBusy(false);
    if (imgs.length) onChange([...value, ...imgs]);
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
      <button type="button" className="dropzone small" onClick={() => input.current?.click()} disabled={busy}>
        {busy ? 'Uploading…' : '+ Add gallery images'}
      </button>
      <input ref={input} type="file" accept={ACCEPT} multiple hidden onChange={(e) => add(e.target.files)} />
      {error && <p className="alert error">{error}</p>}
    </div>
  );
}
