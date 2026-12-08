import Hero from '@/components/Hero';
import { WhoWeAre, Marquee, WhyChoose, ServicePillars, SelectedWorks, Approach, MissionValues, CTA } from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <WhoWeAre />
      <WhyChoose />
      <ServicePillars />
      <SelectedWorks />
      <Approach />
      <MissionValues />
      <CTA />
    </>
  );
}
