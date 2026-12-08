'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { pillars } from '@/lib/content';

const EASE = [0.22, 1, 0.36, 1];

function resolveHash(hash) {
  const id = hash.replace('#', '');
  if (!id) return null;
  for (let p = 0; p < pillars.length; p++) {
    if (pillars[p].id === id) return [p, 0];
    const s = pillars[p].services.findIndex((x) => x.id === id);
    if (s >= 0) return [p, s];
  }
  return null;
}

export default function ServicesExplorer() {
  const [pi, setPi] = useState(0);
  const [si, setSi] = useState(0);
  const rootRef = useRef(null);
  const pillar = pillars[pi];
  const svc = pillar.services[si];

  useEffect(() => {
    const apply = () => {
      const r = resolveHash(window.location.hash);
      if (r) {
        setPi(r[0]);
        setSi(r[1]);
        requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const choosePillar = (i) => {
    setPi(i);
    setSi(0);
    history.replaceState(null, '', `#${pillars[i].id}`);
  };
  const chooseSvc = (i) => {
    setSi(i);
    history.replaceState(null, '', `#${pillar.services[i].id}`);
  };

  return (
    <div ref={rootRef} style={{ scrollMarginTop: 80 }}>
      <div className="pillar-tabs" role="tablist" aria-label="Service pillars">
        {pillars.map((p, i) => (
          <button key={p.id} role="tab" aria-selected={pi === i} className={`ptab ${pi === i ? 'on' : ''}`} onClick={() => choosePillar(i)}>
            {pi === i && <motion.span layoutId="ptab-pill" className="bgpill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <small>{p.n}</small>
            <span>{p.title}</span>
          </button>
        ))}
      </div>

      <div className="svc-layout">
        <div className="svc-nav" role="tablist" aria-label={`${pillar.title} services`}>
          {pillar.services.map((s, i) => (
            <button key={s.id} role="tab" aria-selected={si === i} className={si === i ? 'on' : ''} onClick={() => chooseSvc(i)}>
              {s.title}
              <span>→</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={svc.id}
            className="svc-panel spot"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className="eyebrow">{pillar.title}</span>
            <h2 style={{ marginTop: 14 }}>{svc.title}</h2>
            <p>{svc.text}</p>

            {svc.process && (
              <>
                <h4>{svc.processTitle}</h4>
                <div className="process">
                  {svc.process.map(([t, d], i) => (
                    <motion.div key={t} className="proc" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}>
                      <span className="pn">{String(i + 1).padStart(2, '0')}</span>
                      <div><b>{t}</b><span>{d}</span></div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {svc.list && (
              <>
                <h4>{svc.listTitle}</h4>
                <div className="chips">
                  {svc.list.map((l, i) => (
                    <motion.div key={l} className="chip" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.03, duration: 0.35 }}>
                      <span className="ck"><Icon name="check" size={14} /></span>
                      {l}
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 36 }}>
              <a href="/connect" className="btn btn-primary btn-sm">Discuss {svc.title} <Icon name="arrow" size={16} className="arrow" /></a>
              {si < pillar.services.length - 1 && (
                <button className="btn btn-ghost btn-sm" onClick={() => chooseSvc(si + 1)}>
                  Next: {pillar.services[si + 1].title}
                </button>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
