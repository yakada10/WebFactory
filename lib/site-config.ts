export type NavItem = { label: string; href: string };

export const siteConfig = {
  name: "WebTemplates",
  tagline: "Clean, reusable layouts you can rebrand in minutes.",
  description:
    "A starter template for marketing sites + portals. Built for speed, consistency, and customization.",
  ctaPrimary: { label: "Get a demo", href: "/contact" },
  ctaSecondary: { label: "View features", href: "#features" },
  nav: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
};