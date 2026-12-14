import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import type { Work } from '../types';

export default function WorksListPage() {
  const [works, setWorks] = useState<Work[] | null>(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = () =>
    api
      .listWorks()
      .then(setWorks)
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const categories = useMemo(() => ['All', ...new Set((works || []).map((w) => w.category))], [works]);
  const shown = (works || []).filter(
    (w) =>
      (category === 'All' || w.category === category) &&
      (!search || `${w.title} ${w.client} ${w.summary}`.toLowerCase().includes(search.toLowerCase())),
  );

  // Quick toggles for "published" and "featured" without opening the form.
  const toggle = async (w: Work, key: 'published' | 'featured') => {
    setBusyId(w.id);
    setError('');
    try {
      const updated = await api.updateWork(w.id, { [key]: !w[key] });
      setWorks((list) => list!.map((x) => (x.id === w.id ? updated : x)));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (w: Work) => {
    if (!confirm(`Delete "${w.title}"? This also deletes its images and cannot be undone.`)) return;
    setBusyId(w.id);
    setError('');
    try {
      await api.deleteWork(w.id);
      setWorks((list) => list!.filter((x) => x.id !== w.id));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Works</h1>
          <p className="muted">Projects shown on the website's Works page. Lower "order" numbers appear first.</p>
        </div>
        <Link to="/works/new" className="btn btn-primary">+ New project</Link>
      </div>

      <div className="toolbar">
        <input className="search" placeholder="Search projects…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {error && <p className="alert error">{error}</p>}

      {works === null ? (
        <p className="muted">Loading projects…</p>
      ) : shown.length === 0 ? (
        <div className="card empty">
          <p>{works.length ? 'No projects match your search.' : 'No projects yet.'}</p>
          {!works.length && <Link to="/works/new" className="btn btn-primary">Add your first project</Link>}
        </div>
      ) : (
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 72 }}></th>
                <th>Project</th>
                <th>Category</th>
                <th className="num">Order</th>
                <th>Published</th>
                <th>Home page</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {shown.map((w) => (
                <tr key={w.id} className={busyId === w.id ? 'busy' : ''}>
                  <td>
                    {w.coverImage ? <img className="thumb" src={w.coverImage.url} alt="" /> : <div className="thumb placeholder">{w.title[0]}</div>}
                  </td>
                  <td>
                    <Link to={`/works/${w.id}`} className="title-link">{w.title}</Link>
                    <div className="muted small">/works/{w.slug}</div>
                  </td>
                  <td><span className="pill">{w.category}</span></td>
                  <td className="num">{w.order}</td>
                  <td>
                    <button className={`switch ${w.published ? 'on' : ''}`} onClick={() => toggle(w, 'published')} disabled={busyId === w.id} aria-label="Toggle published">
                      <i />
                    </button>
                  </td>
                  <td>
                    <button className={`switch ${w.featured ? 'on' : ''}`} onClick={() => toggle(w, 'featured')} disabled={busyId === w.id} aria-label="Toggle home page">
                      <i />
                    </button>
                  </td>
                  <td className="actions">
                    <Link to={`/works/${w.id}`} className="btn btn-ghost btn-sm">Edit</Link>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(w)} disabled={busyId === w.id}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
