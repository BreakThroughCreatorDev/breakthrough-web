'use client';
import Link from 'next/link';
import { useState } from 'react';
import Logo from './Logo';
import { nav, site } from '@/lib/content';

const serviceLinks = [
  ['Branding', '/services#branding'],
  ['Digital Marketing', '/services#marketing'],
  ['Brand Activation', '/services#marketing'],
  ['Website Development', '/solutions'],
  ['Mobile & Web Apps', '/solutions'],
  ['Cloud Services', '/solutions'],
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p style={{ marginTop: 18, maxWidth: 320 }}>{site.tagline}</p>
            <div className="socials">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}>
                  {s.short}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5>Services</h5>
            <ul>
              {serviceLinks.map(([l, h]) => (
                <li key={l}><Link href={h}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Get in touch</h5>
            <ul>
              <li><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
              {site.contact.phones.map((p) => (
                <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></li>
              ))}
              <li>
                <a href={site.contact.mapUrl} target="_blank" rel="noopener noreferrer" className="muted" style={{ fontSize: 14 }}>
                  {site.contact.address.join(', ')}
                </a>
              </li>
            </ul>
            <h5 style={{ marginTop: 28 }}>Newsletter</h5>
            {done ? (
              <p className="accent">Thanks for subscribing.</p>
            ) : (
              <form
                className="newsletter"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (/\S+@\S+\.\S+/.test(email)) setDone(true);
                }}
              >
                <input type="email" required placeholder="Your email" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button type="submit">Subscribe</button>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BREAKTHROUGH. All rights reserved.</span>
          <span><a href="#">Privacy Policy</a> · <a href="#">Terms of Use</a></span>
        </div>
      </div>
    </footer>
  );
}
