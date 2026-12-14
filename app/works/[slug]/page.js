import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA } from '@/components/Sections';
import WorkArt from '@/components/WorkArt';
import { getProject, getProjects } from '@/lib/projects';

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return { title: 'Project not found' };
  const { project } = found;
  return {
    title: project.title,
    description: project.desc,
    openGraph: project.image ? { images: [project.image] } : undefined,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const { project: p, next } = found;
  const paragraphs = p.body.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
  const facts = [
    ['Category', p.cat],
    ['Client', p.client],
    ['Year', p.year],
  ].filter(([, v]) => v);

  return (
    <>
      <section className="page-hero project-hero">
        <div className="grid-bg" />
        <div className="glow glow-purple" style={{ width: 600, height: 600, right: -150, top: -200 }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="crumbs">
            <Link href="/">Home</Link> / <Link href="/works">Works</Link> / <span className="accent">{p.title}</span>
          </div>
          <span className="eyebrow">{p.cat}</span>
          <h1>{p.title}</h1>
          <p>{p.desc}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="project-cover">
            {p.image ? <img src={p.imageLarge} alt={p.imageAlt} /> : <WorkArt art={p.art} cat={p.cat} id={`hero-${p.id}`} />}
          </div>

          <div className="project-layout">
            <aside className="project-facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                </div>
              ))}
              {p.services.length > 0 && (
                <div>
                  <small>Services</small>
                  <div className="tags" style={{ margin: '8px 0 0' }}>
                    {p.services.map((s) => <span className="tag" key={s}>{s}</span>)}
                  </div>
                </div>
              )}
            </aside>
            <div className="project-body">
              {paragraphs.length ? paragraphs.map((t, i) => <p key={i}>{t}</p>) : <p className="muted">Full case study coming soon.</p>}
            </div>
          </div>

          {p.gallery.length > 0 && (
            <div className="project-gallery">
              {p.gallery.map((g) => <img key={g.key} src={g.url} alt={g.alt} loading="lazy" />)}
            </div>
          )}

          <div className="project-nav">
            <Link href="/works" className="btn btn-ghost">← All Works</Link>
            {next && <Link href={`/works/${next.slug}`} className="btn btn-primary">Next: {next.title} →</Link>}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
