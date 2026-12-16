import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA } from '@/components/Sections';
import WorkArt from '@/components/WorkArt';
import ProjectCarousel from '@/components/ProjectCarousel';
import Icon from '@/components/Icons';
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
  // Cover first, then the gallery; skip the cover if it was also added to the gallery.
  const images = [
    ...(p.image ? [{ key: 'cover', url: p.imageLarge, alt: p.imageAlt }] : []),
    ...p.gallery.filter((g) => g.url !== p.imageLarge),
  ];
  const facts = [
    ['Client', p.client],
    ['Category', p.cat],
    ['Duration', p.duration],
    ['Year', p.year],
    ['Website', p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">{new URL(p.link).hostname.replace(/^www\./, '')}</a>],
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
          {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit project <Icon name="arrowUpRight" size={18} /></a>}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {facts.length > 1 && <dl className="project-facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>}

          {images.length > 0
            ? <ProjectCarousel key={p.id} images={images} title={p.title} />
            : <div className="project-cover"><WorkArt art={p.art} cat={p.cat} id={`hero-${p.id}`} /></div>}

          <div className="project-section">
            <h2>Overview</h2>
            <div className="project-text">
              <p className="project-lead">{p.desc}</p>
              {paragraphs.map((t, i) => <p key={i}>{t}</p>)}
            </div>
          </div>

          {p.services.length > 0 && (
            <div className="project-section">
              <h2>Services delivered</h2>
              <ul className="project-services">
                {p.services.map((s) => <li key={s}><Icon name="check" size={18} />{s}</li>)}
              </ul>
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
