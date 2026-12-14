import Hero from '@/components/Hero';
import { WhoWeAre, Marquee, WhyChoose, ServicePillars, SelectedWorks, Approach, MissionValues, CTA } from '@/components/Sections';
import { getFeaturedProjects } from '@/lib/projects';

export default async function Home() {
  const projects = await getFeaturedProjects();
  return (
    <>
      <Hero />
      <Marquee />
      <WhoWeAre />
      <WhyChoose />
      <ServicePillars />
      <SelectedWorks projects={projects} />
      <Approach />
      <MissionValues />
      <CTA />
    </>
  );
}
