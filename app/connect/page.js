import { PageHero } from '@/components/Sections';
import { Reveal } from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icons';
import { site, cta } from '@/lib/content';

export const metadata = {
  title: 'Connect',
  description: 'Contact BREAKTHROUGH to start your branding, marketing or technology project.',
};

export default function ConnectPage() {
  const { email, phones, address, mapUrl, mapEmbed } = site.contact;
  const items = [
    { icon: 'mail', label: 'Email us', value: email, href: `mailto:${email}` },
    {
      icon: 'phone',
      label: 'Call us',
      // Two numbers, each its own link, so the card itself isn't a link.
      value: phones.map((p, i) => (
        <span key={p}>
          {i > 0 && <br />}
          <a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
        </span>
      )),
    },
    {
      icon: 'pin',
      label: 'Visit us',
      value: address.map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>),
      href: mapUrl,
      external: true,
    },
  ];
  return (
    <>
      <PageHero
        crumb="Connect"
        eyebrow="Contact Breakthrough today"
        title={<>Let's create something <span className="accent">remarkable</span> together.</>}
        text={cta.text}
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-grid">
          <div>
            {items.map((it, i) => {
              const inner = (
                <>
                  <div className="ic"><Icon name={it.icon} /></div>
                  <div><small>{it.label}</small><b>{it.value}</b></div>
                </>
              );
              return (
                <Reveal key={it.label} delay={i * 0.08}>
                  {it.href ? (
                    <a href={it.href} className="info-card" {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
                  ) : (
                    <div className="info-card">{inner}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={0.3} className="roof" style={{ marginTop: 24 }}>
              <div className="ic"><Icon name="roof" /></div>
              <div>
                <h4>Everything under one roof</h4>
                <p>Branding, marketing and technology, planned together from strategy to delivery.</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
        <div className="container">
          <Reveal className="map-card">
            <iframe
              src={mapEmbed}
              title="BREAKTHROUGH office location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm map-open">Open in Google Maps</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
