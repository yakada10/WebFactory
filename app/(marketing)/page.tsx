import HeroSection from "@/components/sections/hero";
import FeaturesSection from "@/components/sections/features";
import { HowItWorksSection as HowItWorksSection } from "@/components/sections/how-it-works";
import PricingSection from "@/components/sections/pricing";
import FaqSection from "@/components/sections/faq";
import FinalCtaSection from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}