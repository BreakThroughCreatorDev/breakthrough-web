import { PageHero, WhoWeAre, WhyChoose, Approach, MissionValues, CTA } from '@/components/Sections';

export const metadata = {
  title: 'About',
  description: 'BREAKTHROUGH is a leading 360° marketing agency with nearly two decades of experience.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Breakthrough"
        title={<>Every successful brand begins with a <span className="accent">breakthrough idea.</span></>}
        text="A leading 360° marketing agency with nearly two decades of experience helping businesses build powerful brands, reach the right audience and achieve measurable growth."
      />
      <WhoWeAre full />
      <WhyChoose />
      <Approach showIntro />
      <MissionValues />
      <CTA />
    </>
  );
}
