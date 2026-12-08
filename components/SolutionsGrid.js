'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { pillars } from '@/lib/content';

const icons = {
  'website-development': 'code',
  'mobile-web-apps': 'mobile',
  maintenance: 'tools',
  'e-commerce': 'cart',
  'email-hosting': 'mail',
  cloud: 'cloud',
};

function SolutionCard({ s, highlight, i }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (highlight) setOpen(true); }, [highlight]);
  const shown = open ? s.list : s.list.slice(0, 5);
  return (
    <motion.article
      id={s.id}
      className="sol spot"
      style={{ scrollMarginTop: 110, borderColor: highlight ? 'var(--accent)' : undefined }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
    >
      <div className="ic"><Icon name={icons[s.id]} size={24} /></div>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
      <ul>
        <AnimatePresence initial={false}>
          {shown.map((l) => (
            <motion.li key={l} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              {l}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {s.list.length > 5 && (
        <button className="more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Show less ↑' : `+${s.list.length - 5} more solutions ↓`}
        </button>
      )}
    </motion.article>
  );
}

export default function SolutionsGrid() {
  const tech = pillars.find((p) => p.id === 'technology');
  const [hash, setHash] = useState('');
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace('#', '');
      setHash(h);
      if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView({ behavior: 'smooth' }), 150);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  return (
    <div className="sol-grid" id="technology">
      {tech.services.map((s, i) => (
        <SolutionCard key={s.id} s={s} i={i} highlight={hash === s.id} />
      ))}
    </div>
  );
}
