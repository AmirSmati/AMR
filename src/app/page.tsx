import { Hero } from "@/components/home/Hero";
import { ValueProps } from "@/components/home/ValueProps";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyGermany } from "@/components/home/WhyGermany";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <ServicesPreview />
      <WhyGermany />
      <ProcessSteps />
      <CTASection />
    </>
  );
}