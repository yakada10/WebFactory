export const SECTION_KEYS = [
  "hero.v1",
  "features.v1",
  "pricing.v1",
  "faq.v1",
  "finalCta.v1",

  "services.v1",
  "testimonials.v1",
  "about.v1",
  "process.v1",
  "serviceAreas.v1",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export type SectionDefinition = {
  key: SectionKey;
  label: string;
  // Lightweight “shape” hints for AI. We can upgrade to zod later.
  schema: Record<string, unknown>;
  example: Record<string, unknown>;
};

export const SECTION_REGISTRY: Record<SectionKey, SectionDefinition> = {
  "hero.v1": {
    key: "hero.v1",
    label: "Hero",
    schema: {
      headline: "string",
      subheadline: "string",
      primaryCta: { label: "string", href: "string" },
      secondaryCta: { label: "string", href: "string" },
    },
    example: {
      headline: "Launch fast. Look legit. Convert more.",
      subheadline: "A demo tenant today — your real domain tomorrow.",
      primaryCta: { label: "Contact", href: "/contact" },
      secondaryCta: { label: "See Pricing", href: "/#pricing" },
    },
  },

  "features.v1": {
    key: "features.v1",
    label: "Features",
    schema: { headline: "string", items: [{ title: "string", description: "string" }] },
    example: {
      headline: "Everything you need to look legitimate fast",
      items: [
        { title: "Fast setup", description: "Spin up a tenant in minutes." },
        { title: "Clean design", description: "Layouts that fit any niche." },
        { title: "Lead capture", description: "Turn visits into booked calls." },
      ],
    },
  },

  "pricing.v1": {
    key: "pricing.v1",
    label: "Pricing",
    schema: {
      headline: "string",
      plans: [
        {
          name: "string",
          price: "string",
          description: "string",
          features: ["string"],
          ctaLabel: "string",
          ctaHref: "string",
          highlighted: "boolean",
        },
      ],
    },
    example: {
      headline: "Simple plans",
      plans: [
        {
          name: "Launch",
          price: "$499",
          description: "Convert to production",
          features: ["Custom domain", "Brand theme", "SEO basics"],
          ctaLabel: "Contact",
          ctaHref: "/contact",
          highlighted: true,
        },
      ],
    },
  },

  "faq.v1": {
    key: "faq.v1",
    label: "FAQ",
    schema: { headline: "string", items: [{ q: "string", a: "string" }] },
    example: {
      headline: "FAQ",
      items: [
        { q: "Can I use my own domain?", a: "Yes — upgrade and connect your domain." },
        { q: "How fast can this be live?", a: "A demo can be instant." },
      ],
    },
  },

  "finalCta.v1": {
    key: "finalCta.v1",
    label: "Final CTA",
    schema: { headline: "string", subheadline: "string", ctaLabel: "string", ctaHref: "string" },
    example: {
      headline: "Ready to launch?",
      subheadline: "Send your info and we’ll build your demo.",
      ctaLabel: "Contact",
      ctaHref: "/contact",
    },
  },

  "services.v1": {
    key: "services.v1",
    label: "Services",
    schema: {
      headline: "string",
      subheadline: "string",
      items: [{ title: "string", description: "string", bullets: ["string"] }],
    },
    example: {
      headline: "Services",
      subheadline: "Pick a package and we’ll launch your site fast.",
      items: [
        { title: "Demo Website", description: "A polished demo on a subdomain.", bullets: ["Fast", "Modern", "Lead capture"] },
        { title: "Production Launch", description: "Move to your real domain.", bullets: ["Custom domain", "Brand theme", "SEO basics"] },
      ],
    },
  },

  "testimonials.v1": {
    key: "testimonials.v1",
    label: "Testimonials",
    schema: { headline: "string", subheadline: "string", items: [{ name: "string", role: "string", quote: "string" }] },
    example: {
      headline: "Testimonials",
      subheadline: "What clients say after launch.",
      items: [
        { name: "Jordan R.", role: "Local Services", quote: "We had a demo the same day." },
        { name: "Mina K.", role: "Owner", quote: "Looks premium and converts." },
      ],
    },
  },

  "about.v1": {
    key: "about.v1",
    label: "About",
    schema: {
      headline: "string",
      body: ["string"],
      highlights: [{ title: "string", description: "string" }],
    },
    example: {
      headline: "About",
      body: ["We build fast, modern websites that convert.", "Demo now, upgrade to production later."],
      highlights: [
        { title: "Fast demos", description: "Share a credible preview today." },
        { title: "Simple upgrades", description: "Move to your domain later." },
      ],
    },
  },

  "process.v1": {
    key: "process.v1",
    label: "Process",
    schema: { headline: "string", steps: [{ title: "string", description: "string" }] },
    example: {
      headline: "How it works",
      steps: [
        { title: "Pick a template", description: "Choose your layout and sections." },
        { title: "Apply a skin", description: "Swap branding and content." },
        { title: "Launch", description: "Go live on demo or production." },
      ],
    },
  },

  "serviceAreas.v1": {
    key: "serviceAreas.v1",
    label: "Service Areas",
    schema: { headline: "string", subheadline: "string", areas: ["string"] },
    example: {
      headline: "Service areas",
      subheadline: "Local or remote — we can work anywhere.",
      areas: ["Tampa, FL", "St. Petersburg, FL", "Remote (US-wide)"],
    },
  },
};

export function isSectionKey(value: unknown): value is SectionKey {
  return typeof value === "string" && (SECTION_KEYS as readonly string[]).includes(value);
}