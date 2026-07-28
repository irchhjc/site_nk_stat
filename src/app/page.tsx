import { Hero } from "@/components/home/hero";
import { ServicesPreview } from "@/components/home/services-preview";
import { WhyUs } from "@/components/home/why-us";
import { StatsSection } from "@/components/home/stats-section";
import { TechStackSection } from "@/components/home/tech-stack-section";
import { RealisationsPreview } from "@/components/home/realisations-preview";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CtaFinal } from "@/components/home/cta-final";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyUs />
      <StatsSection />
      <TechStackSection />
      <RealisationsPreview />
      <TestimonialsSection />
      <CtaFinal />
    </>
  );
}
