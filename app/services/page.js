import { PageHero, Approach, CTA } from '@/components/Sections';
import ServicesExplorer from '@/components/ServicesExplorer';

export const metadata = {
  title: 'Services',
  description: 'Branding, marketing and technology services from BREAKTHROUGH, planned together under one roof.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Our services"
        title={<>Everything your brand needs, <span className="accent">under one roof.</span></>}
        text="Three connected service pillars (Branding, Marketing and Technology), planned together so your brand looks, sounds and performs the same everywhere."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ServicesExplorer />
        </div>
      </section>
      <Approach />
      <CTA />
    </>
  );
}
