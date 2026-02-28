import { PrismaClient, SectionType, TenantStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1) Tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: "acme" },
    update: { name: "Acme Demo", status: TenantStatus.DEMO },
    create: { slug: "acme", name: "Acme Demo", status: TenantStatus.DEMO },
  });

  // 2) TenantDomain
  await prisma.tenantDomain.upsert({
    where: { domain: "acme.localhost" },
    update: { tenantId: tenant.id },
    create: { domain: "acme.localhost", tenantId: tenant.id },
  });

  // 3) Site config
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

  // 4) Replace sections
  await prisma.tenantHomepageSection.deleteMany({
    where: { siteConfigId: siteConfig.id },
  });

  await prisma.tenantHomepageSection.createMany({
    data: [
      {
        siteConfigId: siteConfig.id,
        order: 1,
        type: SectionType.HERO,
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
        order: 2,
        type: SectionType.FEATURES,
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
        order: 3,
        type: SectionType.PRICING,
        content: {
          headline: "Simple plans",
          plans: [
            {
              name: "Demo",
              price: "$0",
              description: "Try the tenant demo on a subdomain.",
              features: ["Subdomain demo", "Basic sections", "Contact page"],
              ctaLabel: "Launch Demo",
              ctaHref: "/contact",
              highlighted: false,
            },
            {
              name: "Launch",
              price: "$499",
              description: "Convert to production and go live on your domain.",
              features: ["Custom domain", "Brand theme", "SEO setup", "Lead form wiring"],
              ctaLabel: "Go Live",
              ctaHref: "/contact",
              highlighted: true,
            },
          ],
        },
      },
      {
        siteConfigId: siteConfig.id,
        order: 4,
        type: SectionType.FAQ,
        content: {
          headline: "FAQ",
          items: [
            {
              q: "Can I use my own domain?",
              a: "Yes — once you upgrade, we map your domain to your tenant.",
            },
            {
              q: "How fast can this be live?",
              a: "A demo can be instant. Production depends on domain + content.",
            },
            {
              q: "Can I reorder sections?",
              a: "Yes — section order is stored in the database.",
            },
          ],
        },
      },
      {
        siteConfigId: siteConfig.id,
        order: 5,
        type: SectionType.FINAL_CTA,
        content: {
          headline: "Ready to turn your demo into a real business site?",
          subheadline: "Book a quick call and we’ll convert your tenant to production.",
          ctaLabel: "Contact Us",
          ctaHref: "/contact",
        },
      },
    ],
  });

  console.log("✅ Seeded Acme Demo site config + sections");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });