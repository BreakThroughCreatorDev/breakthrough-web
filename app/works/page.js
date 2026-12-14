import { PageHero, WorksGrid, CTA } from '@/components/Sections';
import { getProjects } from '@/lib/projects';

export const metadata = {
  title: 'Works',
  description: 'Selected branding, website, social campaign, packaging and exhibition projects by BREAKTHROUGH.',
};

export default async function WorksPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero
        crumb="Works"
        eyebrow="Our works"
        title={<>Selected <span className="accent">projects.</span></>}
        text="Branding, websites, social campaigns, packaging and exhibitions: work that connects digital and physical touchpoints for measurable growth."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <WorksGrid projects={projects} filters />
        </div>
      </section>
      <CTA />
    </>
  );
}
