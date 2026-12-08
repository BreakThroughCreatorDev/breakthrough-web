'use client';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Icon from './Icons';
import { heroCards } from '@/lib/content';

const EASE = [0.22, 1, 0.36, 1];

function Orbit() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 15 });
  const sy = useSpring(my, { stiffness: 60, damping: 15 });
  const rotX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const chipX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const chipY = useTransform(sy, [-0.5, 0.5], [-18, 18]);

  return (
    <motion.div
      className="orbit-wrap"
      style={{ perspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
    >
      <motion.div style={{ rotateX: rotX, rotateY: rotY, width: '100%', height: '100%', transformStyle: 'preserve-3d' }}>
        <svg viewBox="0 0 500 500" aria-hidden="true">
          <defs>
            <radialGradient id="core" cx="50%" cy="40%" r="60%">
              <stop offset="0" stopColor="#5b3fa8" stopOpacity="0.55" />
              <stop offset="0.7" stopColor="#3d2a6b" stopOpacity="0.35" />
              <stop offset="1" stopColor="#0a0910" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ringStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e8293a" />
              <stop offset="1" stopColor="#6ec9b0" />
            </linearGradient>
          </defs>

          {/* outer ring with orbiting white dot */}
          <g className="spin-slow">
            <circle cx="250" cy="250" r="235" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <circle cx="84" cy="84" r="7" fill="#fff" />
          </g>
          {/* dashed middle ring with mint dot */}
          <g className="spin-rev">
            <circle cx="250" cy="250" r="180" fill="none" stroke="#6ec9b0" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 7" />
            <circle cx="430" cy="250" r="9" fill="#6ec9b0" />
            <circle cx="430" cy="250" r="18" fill="#6ec9b0" opacity="0.18" />
          </g>
          {/* arc accent */}
          <g className="spin-med">
            <circle cx="250" cy="250" r="150" fill="none" stroke="url(#ringStroke)" strokeWidth="2" strokeDasharray="120 822" strokeLinecap="round" />
          </g>
          {/* core */}
          <g className="pulse">
            <circle cx="250" cy="250" r="122" fill="url(#core)" />
            <circle cx="250" cy="250" r="122" fill="none" stroke="#e8293a" strokeOpacity="0.6" strokeWidth="1.2" />
          </g>
        </svg>
        <div className="orbit-center"><span>360°</span></div>
      </motion.div>

      <motion.div className="orbit-chip" style={{ top: '12%', right: '-2%', x: chipX, y: chipY }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }}>
        <i /> Digital
      </motion.div>
      <motion.div className="orbit-chip mint" style={{ bottom: '14%', left: '-4%', x: chipX, y: chipY }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.8 }}>
        <i /> Traditional
      </motion.div>
    </motion.div>
  );
}

const lines = [
  [{ t: 'Grow your brand with' }],
  [{ t: 'creativity, strategy', c: 'grad-text' }],
  [{ t: 'and technology.' }],
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="grid-bg" />
      <div className="glow glow-purple" style={{ width: 700, height: 700, right: -150, top: -150 }} />
      <div className="glow glow-mint" style={{ width: 600, height: 600, left: '30%', bottom: -300 }} />

      <div className="container">
        <div className="hero-grid">
          <div>
            <motion.div className="badge" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
              <b>360°</b> Digital + traditional marketing
            </motion.div>
            <h1>
              {lines.map((line, i) => (
                <span className="line" key={i}>
                  <motion.span
                    className={line[0].c}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.12 }}
                  >
                    {line[0].t}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p className="hero-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: EASE }}>
              A leading 360° marketing agency helping businesses build powerful brands, reach the right audience and achieve measurable growth.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75, ease: EASE }}>
              <Link href="/connect" className="btn btn-primary">Start Your Project <Icon name="arrow" size={18} className="arrow" /></Link>
              <Link href="/works" className="btn btn-ghost">View Our Work</Link>
            </motion.div>
          </div>
          <Orbit />
        </div>

        <div className="hero-cards">
          {heroCards.map((c, i) => (
            <motion.div key={c.n} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.9 + i * 0.1 }}>
              <Link href={c.href} className="hero-card spot">
                <Icon name="arrowUpRight" size={18} className="go" />
                <small>{c.n}</small>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <a href="#who" className="scroll-cue" aria-label="Scroll to content">
          <span className="mouse" />
          SCROLL
        </a>
      </div>
    </section>
  );
}
