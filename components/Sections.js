'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Icon from './Icons';
import WorkArt from './WorkArt';
import { Reveal, Stagger, StaggerItem, Counter } from './Reveal';
import { about, why, pillars, approach, mission, vision, values, cta } from '@/lib/content';

const EASE = [0.22, 1, 0.36, 1];

export function SectionHead({ eyebrow, title, text, center, children }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      <Reveal><span className={`eyebrow ${center ? 'center' : ''}`}>{eyebrow}</span></Reveal>
      <Reveal delay={0.08}><h2 className="h2">{title}</h2></Reveal>
      {text && <Reveal delay={0.16}><p>{text}</p></Reveal>}
      {children}
    </div>
  );
}

export function PageHero({ crumb, eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="grid-bg" />
      <div className="glow glow-purple" style={{ width: 600, height: 600, right: -150, top: -200 }} />
      <div className="glow glow-mint" style={{ width: 500, height: 500, left: -200, bottom: -300 }} />
      <div className="container" style={{ position: 'relative' }}>
        <motion.div className="crumbs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <Link href="/">Home</Link> / <span className="accent">{crumb}</span>
        </motion.div>
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          {eyebrow}
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}>
          {title}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}>
          {text}
        </motion.p>
      </div>
    </section>
  );
}

export function WhoWeAre({ full = false }) {
  const [hl, setHl] = useState(null);
  return (
    <section className="section" id="who">
      <div className="container who">
        <div>
          <Reveal><span className="eyebrow">Who we are</span></Reveal>
          <Reveal delay={0.08}>
            <h2 className="h2">A 360° marketing agency with <span className="accent">nearly two decades</span> of experience.</h2>
          </Reveal>
          <div className="who-stats">
            <Reveal delay={0.1} className="stat spot">
              <strong><Counter value={20} prefix="~" /></strong>
              <span>Years helping businesses grow</span>
            </Reveal>
            <Reveal delay={0.18} className="stat spot">
              <strong><Counter value={360} suffix="°" /></strong>
              <span>Digital + traditional channels</span>
            </Reveal>
            <Reveal delay={0.26} className="roof">
              <div className="ic"><Icon name="roof" /></div>
              <div>
                <h4>One roof</h4>
                <p>Complete marketing solutions, from strategy to delivery</p>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="who-text">
          {(full ? [...about.intro, ...about.belief] : [
            'BREAKTHROUGH helps businesses build powerful brands, reach the right audience and achieve measurable growth. Our expertise lies in integrated marketing strategies that connect digital and traditional channels for maximum impact.',
            about.belief[1],
          ]).map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.06}><p>{p}</p></Reveal>
          ))}
          <Stagger className="tags" gap={0.03}>
            {about.tags.map((t, i) => (
              <StaggerItem as="span" key={t} className={`tag ${hl === i || (hl === null && i === 0) ? 'hl' : ''}`} onMouseEnter={() => setHl(i)}>
                {t}
              </StaggerItem>
            ))}
          </Stagger>
          {!full && (
            <Reveal><Link href="/about" className="btn btn-primary">More About Us <Icon name="arrow" size={18} className="arrow" /></Link></Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...about.tags, ...about.tags];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => <span className="marquee-item" key={i}>{t}</span>)}
      </div>
    </div>
  );
}

export function WhyChoose() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head center">
          <Reveal><span className="eyebrow center">Why choose Breakthrough</span></Reveal>
          <Reveal delay={0.08}>
            <h2 className="h2">Innovation. Creativity. <span className="accent">Results.</span></h2>
          </Reveal>
          <Reveal delay={0.16}><p><b style={{ color: 'var(--text)' }}>{why.lead}</b> {why.text}</p></Reveal>
        </div>
        <Stagger className="cards-3">
          {why.pillars.map((p) => (
            <StaggerItem key={p.title} className="feature spot">
              <div className="ic"><Icon name={p.icon} size={24} /></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function ServicePillars() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head split-head">
          <div>
            <Reveal><span className="eyebrow">Our services</span></Reveal>
            <Reveal delay={0.08}><h2 className="h2">Everything your brand needs,<br /><span className="accent">under one roof.</span></h2></Reveal>
          </div>
          <Reveal delay={0.16}><p className="muted">Three connected service pillars, planned together so your brand looks, sounds and performs the same everywhere.</p></Reveal>
        </div>
        <Stagger className="pillars" gap={0.12}>
          {pillars.map((p) => {
            const base = p.id === 'technology' ? '/solutions' : '/services';
            return (
              <StaggerItem key={p.id} className="pillar">
                <div className={`pillar-top ${p.theme}`}>
                  <span className="num">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.short}</p>
                </div>
                <ul>
                  {p.links.map((l, i) => (
                    <li key={l}>
                      <Link href={`${base}#${p.linkIds[i]}`}>
                        {l} <span>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`${base}#${p.id}`} className="explore">{p.explore} →</Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

// Project cover: the uploaded image if there is one, otherwise the generated placeholder artwork.
function WorkCover({ w, large = false }) {
  if (w.image) {
    return <img src={large ? w.imageLarge : w.image} alt={w.imageAlt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />;
  }
  return <WorkArt art={w.art} cat={w.cat} id={large ? `m-${w.id}` : w.id} />;
}

export function WorksGrid({ projects = [], limit, filters = false }) {
  const works = projects;
  const cats = ['All', ...Array.from(new Set(works.map((w) => w.cat)))];
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const list = works.filter((w) => cat === 'All' || w.cat === cat).slice(0, limit || works.length);

  if (!works.length) return <p className="muted" style={{ textAlign: 'center', padding: '40px 0' }}>New projects are coming soon.</p>;

  return (
    <>
      {filters && (
        <div className="filters" role="tablist">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={`filter ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
              {cat === c && <motion.span layoutId="filter-pill" className="bgpill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span>{c}</span>
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="works-grid">
        <AnimatePresence mode="popLayout">
          {list.map((w, i) => (
            <motion.button
              layout
              key={w.id}
              className={`work ${w.size === 'tall' && cat === 'All' ? 'tall' : ''}`}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.06 }}
              onClick={() => setOpen(w)}
              style={{ textAlign: 'left', padding: 0, background: 'none' }}
              aria-label={`${w.title}: view details`}
            >
              <div className="work-art"><WorkCover w={w} /></div>
              <span className="work-view"><Icon name="arrowUpRight" size={18} /></span>
              <span className="work-pill">{w.cat}</span>
              <div className="work-body">
                <small>{w.cat}</small>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              initial={{ y: 40, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 30, scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-art">
                <WorkCover w={open} large />
                <button className="modal-close" aria-label="Close" onClick={() => setOpen(null)}><Icon name="close" size={18} /></button>
              </div>
              <div className="modal-body">
                <span className="eyebrow">{open.cat}</span>
                <h3>{open.title}</h3>
                <p>{open.desc}</p>
                <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link href={`/works/${open.slug}`} className="btn btn-primary btn-sm">View Project <Icon name="arrow" size={16} className="arrow" /></Link>
                  <Link href="/connect" className="btn btn-ghost btn-sm">Start Your Project</Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SelectedWorks({ projects = [] }) {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head split-head">
          <div>
            <Reveal><span className="eyebrow">Our works</span></Reveal>
            <Reveal delay={0.08}><h2 className="h2">Selected projects</h2></Reveal>
          </div>
          <Reveal delay={0.1}><Link href="/works" className="btn btn-ghost">View All Works <Icon name="arrow" size={18} className="arrow" /></Link></Reveal>
        </div>
        <WorksGrid projects={projects} limit={5} />
      </div>
    </section>
  );
}

export function Approach({ showIntro = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="section">
      <div className="container">
        <div className="section-head center">
          <Reveal><span className="eyebrow center">Our approach</span></Reveal>
          <Reveal delay={0.08}><h2 className="h2">From first idea to <span className="accent">long-term success</span></h2></Reveal>
          {showIntro && <Reveal delay={0.16}><p>{approach.intro}</p></Reveal>}
        </div>
        <div className="steps" ref={ref}>
          <div className="steps-line"><motion.div style={{ scaleX }} /></div>
          {approach.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12} className="step">
              <div className="dot">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MissionValues() {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHead eyebrow="Mission, vision & values" title="What drives us" center />
        <div className="mv">
          <Reveal className="mv-card mission">
            <div className="ic"><Icon name="target" size={24} /></div>
            <h3>Our Mission</h3>
            <p>{mission}</p>
          </Reveal>
          <Reveal delay={0.1} className="mv-card vision spot">
            <div className="ic"><Icon name="spark" size={24} /></div>
            <h3>Our Vision</h3>
            <p>{vision}</p>
          </Reveal>
        </div>
        <Stagger className="values">
          {values.map((v) => (
            <StaggerItem key={v.n} className="value spot">
              <small>{v.n}</small>
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <Reveal className="cta">
          <svg className="cta-rings spin-slow" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="98" fill="none" stroke="#fff" strokeWidth="0.6" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="#fff" strokeWidth="0.6" strokeDasharray="2 4" />
            <circle cx="100" cy="100" r="42" fill="none" stroke="#fff" strokeWidth="0.6" />
            <circle cx="198" cy="100" r="4" fill="#fff" />
          </svg>
          <div>
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <Link href="/connect" className="btn btn-light">{cta.button} <Icon name="arrow" size={18} className="arrow" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
