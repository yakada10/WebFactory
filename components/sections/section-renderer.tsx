import type { TenantHomepageSection } from "@prisma/client";

import HeroSection from "@/components/sections/hero";
import FeaturesSection from "@/components/sections/features";
import PricingSection from "@/components/sections/pricing";
import FaqSection from "@/components/sections/faq";
import FinalCtaSection from "@/components/sections/final-cta";

export default function SectionRenderer({
  section,
}: {
  section: TenantHomepageSection;
}) {
  const data = section.content as unknown;

  switch (section.type) {
    case "HERO":
      return <HeroSection data={data} />;
    case "FEATURES":
      return <FeaturesSection data={data} />;
    case "PRICING":
      return <PricingSection data={data} />;
    case "FAQ":
      return <FaqSection data={data} />;
    case "FINAL_CTA":
      return <FinalCtaSection data={data} />;
    default:
      return null;
  }
}