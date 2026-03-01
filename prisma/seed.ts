import { PrismaClient, TenantStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: "acme" },
    update: { name: "Acme Demo", status: TenantStatus.DEMO },
    create: { slug: "acme", name: "Acme Demo", status: TenantStatus.DEMO },
  });

  // Domain
  await prisma.tenantDomain.upsert({
    where: { domain: "acme.localhost" },
    update: { tenantId: tenant.id },
    create: { domain: "acme.localhost", tenantId: tenant.id },
  });

  // Site config
  const siteConfig = await prisma.tenantSiteConfig.upsert({
    where: { tenantId: tenant.id },
    update: {
      brandName: "Acme Demo",
      logoUrl: "/logos/acme.svg",
      themeTokens: {
        background: "0 0% 100%",
        foreground: "222.2 84% 4.9%",
        primary: "221.2 83.2% 53.3%",
        primaryForeground: "210 40% 98%",
        muted: "210 40% 96.1%",
        mutedForeground: "215.4 16.3% 46.9%",
        border: "214.3 31.8% 91.4%",
        ring: "221.2 83.2% 53.3%",
        radius: "0.9rem",
      },
    },
    create: {
      tenantId: tenant.id,
      brandName: "Acme Demo",
      logoUrl: "/logos/acme.svg",
      themeTokens: {
        background: "0 0% 100%",
        foreground: "222.2 84% 4.9%",
        primary: "221.2 83.2% 53.3%",
        primaryForeground: "210 40% 98%",
        muted: "210 40% 96.1%",
        mutedForeground: "215.4 16.3% 46.9%",
        border: "214.3 31.8% 91.4%",
        ring: "221.2 83.2% 53.3%",
        radius: "0.9rem",
      },
    },
  });

  // Clean existing sections for repeatable seed
  await prisma.tenantHomepageSection.deleteMany({
    where: { siteConfigId: siteConfig.id },
  });

  // IMPORTANT: every row includes pageSlug + key
  await prisma.tenantHomepageSection.createMany({
    data: [
      // -------------------------
      // HOME
      // -------------------------
      {
        siteConfigId: siteConfig.id,
        pageSlug: "home",
        order: 1,
        key: "hero.v1",
        type: "HERO",
        content: {
          headline: "Websites that convert — shipped in days, not weeks.",
          subheadline:
            "Acme Demo shows how Siteovo tenants can launch instantly and upgrade to a real domain later.",
          primaryCta: { label: "Get Started", href: "/contact" },
          secondaryCta: { label: "See Pricing", href: "/#pricing" },
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "home",
        order: 2,
        key: "features.v1",
        type: "FEATURES",
        content: {
          headline: "Everything you need to look legitimate fast",
          items: [
            {
              title: "Modern design",
              description: "Clean sections that work for any industry.",
            },
            {
              title: "Fast hosting",
              description: "Optimized Next.js pages with great Lighthouse scores.",
            },
            {
              title: "Lead capture",
              description: "Contact flows that turn visits into booked calls.",
            },
          ],
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "home",
        order: 3,
        key: "pricing.v1",
        type: "PRICING",
        content: {
          headline: "Simple plans",
          plans: [
            {
              name: "Demo",
              price: "$0",
              description: "Demo tenant on subdomain",
              features: ["Subdomain", "Basic sections"],
              ctaLabel: "Start",
              ctaHref: "/contact",
              highlighted: false,
            },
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
      {
        siteConfigId: siteConfig.id,
        pageSlug: "home",
        order: 4,
        key: "faq.v1",
        type: "FAQ",
        content: {
          headline: "FAQ",
          items: [
            {
              q: "Can I use my own domain?",
              a: "Yes — once you upgrade, we connect your domain to your tenant.",
            },
            {
              q: "How fast can this be live?",
              a: "A demo can be instant. Production depends on domain + final content.",
            },
          ],
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "home",
        order: 5,
        key: "finalCta.v1",
        type: "FINAL_CTA",
        content: {
          headline: "Ready to turn your demo into a real business site?",
          subheadline:
            "Book a quick call and we’ll convert your tenant to production.",
          ctaLabel: "Contact Us",
          ctaHref: "/contact",
        },
      },

      // -------------------------
      // SERVICES
      // -------------------------
      {
        siteConfigId: siteConfig.id,
        pageSlug: "services",
        order: 1,
        key: "hero.v1",
        type: "HERO",
        content: {
          headline: "Services",
          subheadline: "Pick a package and we’ll launch your site fast.",
          primaryCta: { label: "Contact", href: "/contact" },
          secondaryCta: { label: "Home", href: "/" },
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "services",
        order: 2,
        key: "features.v1",
        type: "FEATURES",
        content: {
          headline: "What we deliver",
          items: [
            {
              title: "Demo site",
              description: "A polished tenant demo you can share instantly.",
            },
            {
              title: "Production launch",
              description: "Move to your real domain and go live.",
            },
            {
              title: "Ongoing updates",
              description: "Edits, new pages, and maintenance as you grow.",
            },
          ],
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "services",
        order: 3,
        key: "finalCta.v1",
        type: "FINAL_CTA",
        content: {
          headline: "Want a demo built for your business?",
          subheadline: "Send your info and we’ll generate a tenant demo.",
          ctaLabel: "Contact Us",
          ctaHref: "/contact",
        },
      },

      // -------------------------
      // ABOUT
      // -------------------------
      {
        siteConfigId: siteConfig.id,
        pageSlug: "about",
        order: 1,
        key: "hero.v1",
        type: "HERO",
        content: {
          headline: "About",
          subheadline: "We build fast, modern websites that convert.",
          primaryCta: { label: "Contact", href: "/contact" },
          secondaryCta: { label: "Services", href: "/services" },
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "about",
        order: 2,
        key: "features.v1",
        type: "FEATURES",
        content: {
          headline: "Why Siteovo",
          items: [
            {
              title: "Fast demos",
              description: "Launch a credible demo instantly.",
            },
            {
              title: "Clean design",
              description: "Layouts that fit almost any niche.",
            },
            {
              title: "Simple upgrades",
              description: "Convert to production when you’re ready.",
            },
          ],
        },
      },
      {
        siteConfigId: siteConfig.id,
        pageSlug: "about",
        order: 3,
        key: "finalCta.v1",
        type: "FINAL_CTA",
        content: {
          headline: "Let’s build your demo.",
          subheadline: "Send a message and we’ll respond quickly.",
          ctaLabel: "Contact Us",
          ctaHref: "/contact",
        },
      },
    ],
  });

  console.log("✅ Seed complete (home + services + about).");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });