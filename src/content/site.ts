/** Site-wide brand, SEO, navigation, and footer content */

export const site = {
  name: "Lawvix",
  url: "https://www.lawvix.com",
  email: "hello@lawvix.com",
  brandUrl: "https://crediple.com/brands/Lawvix/",
  logo: {
    src: "/images/logo.png",
    alt: "Lawvix",
  },
} as const;

export const seo = {
  title: "Lawvix — Online Legal Services with Verified Lawyers",
  titleTemplate: "%s | Lawvix",
  description:
    "Get legal help in 24–48 hours, not weeks. Lawvix connects you with verified, licensed lawyers for flat-fee legal work — contracts, compliance, disputes & IP.",
  keywords: [
    "online legal services",
    "flat fee legal services",
    "legal consultation online",
    "verified lawyers online",
    "business law advisory",
    "contract drafting services",
    "legal compliance services",
    "commercial dispute legal help",
    "IP law",
    "trademark protection services",
    "Lawvix",
  ],
  ogImage: {
    url: "/images/hero.jpg",
    width: 1920,
    height: 1280,
    alt: "Lawvix — modern online legal services with verified lawyers",
  },
} as const;

export const header = {
  nav: [
    { label: "Features", href: "#features" },
    { label: "Compare", href: "#compare" },
    { label: "Solutions", href: "#solutions" },
    { label: "Resources", href: "#resources" },
    { label: "Contact Us", href: "#contact" },
  ],
  cta: { label: "Get Started", href: "#contact" },
} as const;

export const footer = {
  blurb:
    "Verified, licensed lawyers for flat-fee legal work — contracts, compliance, disputes & IP. Get help in 24–48 hours, not weeks.",
  newsletter: {
    heading: "Stay informed",
    description: "Monthly insights on legal operations and modern counsel.",
    placeholder: "Enter your email",
    submitLabel: "Subscribe",
  },
  solutions: {
    heading: "Solutions",
    links: [
      { label: "Business Law", href: "#practice-areas" },
      { label: "Contracts", href: "#practice-areas" },
      { label: "Compliance", href: "#practice-areas" },
      { label: "Disputes", href: "#practice-areas" },
      { label: "IP Law", href: "#practice-areas" },
    ],
  },
  company: {
    heading: "Company",
    links: [
      { label: "About", href: "#solutions" },
      { label: "Features", href: "#features" },
      { label: "Resources", href: "#resources" },
      { label: "Compare", href: "#compare" },
      { label: "Contact", href: "#contact" },
    ],
  },
  follow: {
    heading: "Follow us",
    description: "Online legal services with verified professionals worldwide.",
    social: [
      { label: "LinkedIn", href: "#contact" },
      { label: "X", href: "#contact" },
      { label: "Instagram", href: "#contact" },
    ],
  },
  copyright: "© 2026 Lawvix. All rights reserved.",
  legal: [
    { label: "Privacy Policy", href: "#contact" },
    { label: "Terms of Service", href: "#contact" },
  ],
} as const;
