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
  const items = [
    { icon: 'mail', label: 'Email us', value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: 'phone', label: 'Call us', value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, '')}` },
    { icon: 'pin', label: 'Visit us', value: site.contact.address },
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
                  {it.href ? <a href={it.href} className="info-card">{inner}</a> : <div className="info-card">{inner}</div>}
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
      </section>
    </>
  );
}
