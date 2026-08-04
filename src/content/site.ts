/** Site-wide brand, SEO, navigation, and footer content */

export const site = {
  name: "Lawvix",
  url: "https://www.lawvix.com",
  email: "hello@lawvix.com",
  brandUrl: "https://crediple.com/brands/Lawvix/",
  yakaTagline: "A YAKA Brand",
  logo: {
    src: "/images/logo.png",
    alt: "Lawvix",
  },
  yaka: {
    src: "/images/yaka-light.png",
    alt: "A YAKA Brand",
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
    { label: "Home", href: "#top" },
    { label: "Features", href: "#features" },
    { label: "Compare", href: "#compare" },
    { label: "Solutions", href: "#solutions" },
    { label: "Resources", href: "#resources" },
    { label: "Get In Touch", href: "#contact" },
  ],
} as const;

export const footer = {
  blurb:
    "Verified, licensed lawyers for flat-fee legal work — contracts, compliance, disputes & IP. Get help in 24–48 hours, not weeks.",
  solutions: {
    heading: "Solutions",
    links: [
      { label: "Business Law", href: "/solutions/business-law" },
      { label: "Contracts", href: "/solutions/contracts" },
      { label: "Compliance", href: "/solutions/compliance" },
      { label: "Disputes", href: "/solutions/disputes" },
      { label: "IP Law", href: "/solutions/ip-law" },
    ],
  },
  company: {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Features", href: "/features" },
      { label: "Resources", href: "/resources" },
      { label: "Compare", href: "/compare" },
      { label: "Contact", href: "/contact" },
    ],
  },
  copyright: "© 2026 Lawvix. All rights reserved.",
  legal: [
    { label: "Privacy Policy", href: "#legal-privacy-policy" },
    { label: "T&C", href: "#legal-terms-and-conditions" },
  ],
} as const;
