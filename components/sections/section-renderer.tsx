import type { TenantHomepageSection } from "@prisma/client";

import HeroSection from "@/components/sections/hero";
import FeaturesSection from "@/components/sections/features";
import PricingSection from "@/components/sections/pricing";
import FaqSection from "@/components/sections/faq";
import FinalCtaSection from "@/components/sections/final-cta";

import ServicesSection from "@/components/sections/services";
import TestimonialsSection from "@/components/sections/testimonials";
import AboutSection from "@/components/sections/about";
import ProcessSection from "@/components/sections/process";
import ServiceAreasSection from "@/components/sections/service-areas";

function legacyTypeToKey(type?: string | null) {
  switch (type) {
    case "HERO":
      return "hero.v1";
    case "FEATURES":
      return "features.v1";
    case "PRICING":
      return "pricing.v1";
    case "FAQ":
      return "faq.v1";
    case "FINAL_CTA":
      return "finalCta.v1";
    default:
      return null;
  }
}

export default function SectionRenderer({
  section,
}: {
  section: TenantHomepageSection;
}) {
  const key = section.key || legacyTypeToKey(section.type ?? null);
  const data = section.content as unknown;

  switch (key) {
    case "hero.v1":
      return <HeroSection data={data} />;
    case "features.v1":
      return <FeaturesSection data={data} />;
    case "pricing.v1":
      return <PricingSection data={data} />;
    case "faq.v1":
      return <FaqSection data={data} />;
    case "finalCta.v1":
      return <FinalCtaSection data={data} />;

    // New Step 5/6 components
    case "services.v1":
      return <ServicesSection data={data} />;
    case "testimonials.v1":
      return <TestimonialsSection data={data} />;
    case "about.v1":
      return <AboutSection data={data} />;
    case "process.v1":
      return <ProcessSection data={data} />;
    case "serviceAreas.v1":
      return <ServiceAreasSection data={data} />;

    default:
      return null;
  }
}