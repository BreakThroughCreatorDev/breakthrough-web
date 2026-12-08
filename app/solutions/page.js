import { PageHero, CTA } from '@/components/Sections';
import SolutionsGrid from '@/components/SolutionsGrid';

export const metadata = {
  title: 'Solutions',
  description: 'Website development, mobile & web apps, e-commerce, maintenance, business email hosting and cloud services.',
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumb="Solutions"
        eyebrow="Technology solutions"
        title={<>Fast, secure and <span className="accent">scalable</span> digital solutions.</>}
        text="From websites and apps to e-commerce, email and cloud, our technology experts build solutions for today's competitive digital landscape."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SolutionsGrid />
        </div>
      </section>
      <CTA />
    </>
  );
}
