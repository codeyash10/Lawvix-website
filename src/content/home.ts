/** Homepage content — organized section by section */

import type { IconName } from "./icons";

export const hero = {
  id: "top",
  image: { src: "/images/hero.jpg", alt: "Law library shelves" },
  eyebrow: "Online legal services",
  headline: "Legal solutions, reimagined for a modern world.",
  subcopy:
    "Get legal help in 24–48 hours with verified lawyers for flat-fee contracts, compliance, disputes & IP.",
  primaryCta: { label: "Take the Next Step", href: "#contact" },
  secondaryCta: { label: "See how it works", href: "#process" },
} as const;

export const features = {
  id: "features",
  eyebrow: "Features",
  headline: "Built on trust. Driven by technology.",
  subcopy:
    "Lawvix brings together human judgment and modern tooling so every matter stays clear, secure, and on schedule.",
  cta: { label: "Explore all features", href: "#solutions" },
  items: [
    {
      icon: "ShieldCheck" as IconName,
      title: "Trusted Professionals",
      description:
        "Work with verified legal experts who understand your industry and deliver with precision.",
    },
    {
      icon: "FileText" as IconName,
      title: "Advanced Documentation",
      description:
        "Generate, review, and manage agreements with intelligent workflows built for speed.",
    },
    {
      icon: "Zap" as IconName,
      title: "Rapid Processing",
      description:
        "Move from request to resolution in days, not months — without sacrificing quality.",
    },
    {
      icon: "Sparkles" as IconName,
      title: "Intelligent Insights",
      description:
        "Surface risks early and make clearer decisions with transparent, data-backed guidance.",
    },
  ],
} as const;

export const compare = {
  id: "compare",
  eyebrow: "Compare",
  headline: "Standard vs. Lawvix",
  subcopy:
    "See how a modern legal operating system outperforms legacy ways of working.",
  labels: {
    traditional: "Traditional",
    traditionalFull: "Traditional Legal",
    lawvix: "Lawvix",
    lawvixFull: "Lawvix Solution",
    feature: "Key Features",
  },
  rows: [
    {
      feature: "Onboarding",
      traditional: "Manual paperwork, weeks of setup",
      lawvix: "Guided digital intake in hours",
    },
    {
      feature: "Processing Time",
      traditional: "Weeks to months",
      lawvix: "24–48 hours average",
    },
    {
      feature: "Support System",
      traditional: "Office-hours only",
      lawvix: "Dedicated specialists + 24/7 cover",
    },
    {
      feature: "Transparency",
      traditional: "Limited visibility",
      lawvix: "Live status & clear milestones",
    },
  ],
} as const;

export const stats = {
  items: [
    { value: 10, suffix: "K+", label: "Successful cases" },
    { value: 500, suffix: "+", label: "Global experts" },
    { value: 98, suffix: "%", label: "Client satisfaction" },
    { value: 24, suffix: "/7", label: "Customer support" },
  ],
} as const;

export const process = {
  id: "process",
  eyebrow: "How it works",
  headline: "Simple. Transparent. Streamlined.",
  cta: { label: "Get Started Now", href: "#contact" },
  steps: [
    {
      num: "01",
      title: "Submit Your Request",
      description: "Share your legal requirement with us online.",
    },
    {
      num: "02",
      title: "Consultation",
      description: "Our legal experts provide the right advice.",
    },
    {
      num: "03",
      title: "Processing",
      description: "We prepare and process documents securely.",
    },
    {
      num: "04",
      title: "Resolution",
      description: "Receive updates and ongoing support.",
    },
  ],
} as const;

export const expertise = {
  id: "solutions",
  image: { src: "/images/arches.jpg", alt: "Architectural arches" },
  eyebrow: "Expertise",
  headline: "Where expertise meets innovation",
  subcopy:
    "Technology accelerates the work — expertise steers it. Together, they deliver legal outcomes you can trust.",
  cta: { label: "Connect With Us", href: "#contact" },
  points: [
    {
      icon: "MessageSquare" as IconName,
      title: "Expert Consultation",
      description:
        "Seasoned counsel who translate complexity into clear next steps.",
    },
    {
      icon: "Target" as IconName,
      title: "Custom Strategy",
      description:
        "Plans tailored to your risk profile, timeline, and business goals.",
    },
    {
      icon: "Lock" as IconName,
      title: "Secure & Confidential",
      description:
        "Enterprise-grade security with confidentiality at every layer.",
    },
  ],
} as const;

export const practiceAreas = {
  id: "practice-areas",
  eyebrow: "Our Expertise",
  headline: "Our Practice Areas",
  areas: [
    {
      id: "business",
      label: "Business Law",
      icon: "Briefcase" as IconName,
      description:
        "Strategic legal guidance for startups and established enterprises. We handle mergers, acquisitions, corporate governance, and scaling strategies.",
      image: {
        src: "/images/business_law.png",
        alt: "Business law documents and counsel",
      },
    },
    {
      id: "contracts",
      label: "Contracts",
      icon: "FilePen" as IconName,
      description:
        "Clear drafting, careful review, and confident negotiation so every agreement protects your interests before you sign.",
      image: {
        src: "/images/contracts.png",
        alt: "Contract drafting and agreement review",
      },
    },
    {
      id: "compliance",
      label: "Compliance",
      icon: "Gavel" as IconName,
      description:
        "Practical policies and regulatory readiness that keep your operations aligned as requirements evolve.",
      image: {
        src: "/images/compliance.png",
        alt: "Legal compliance and justice scales",
      },
    },
    {
      id: "disputes",
      label: "Disputes",
      icon: "Scale" as IconName,
      description:
        "Measured dispute strategy with clear milestones, strong documentation, and outcomes-focused negotiation.",
      image: {
        src: "/images/disputes.png",
        alt: "Dispute resolution and contract signing",
      },
    },
    {
      id: "ip",
      label: "IP Law",
      icon: "Copyright" as IconName,
      description:
        "Trademark, brand, and creative asset protection designed for modern businesses building lasting value.",
      image: {
        src: "/images/ip_law.png",
        alt: "Intellectual property and legal protection",
      },
    },
  ],
} as const;

export type PracticeAreaId = (typeof practiceAreas.areas)[number]["id"];

export const faq = {
  eyebrow: "FAQ",
  headline: "Everything you need to know.",
  subcopy:
    "Still have questions? Reach out and our team will walk you through the details.",
  items: [
    {
      q: "How do I get started?",
      a: "Share a short brief or book a consultation. We’ll match you with a specialist, confirm scope, and open your secure workspace within one business day.",
    },
    {
      q: "What regions do you support?",
      a: "Lawvix supports clients across North America, Europe, and key global markets through a network of licensed professionals and partner firms.",
    },
    {
      q: "Are your services secure?",
      a: "Yes. Matter data is encrypted in transit and at rest, access is role-based, and confidentiality controls are applied by default across every engagement.",
    },
    {
      q: "How does pricing work?",
      a: "Choose fixed-scope packages for common matters or retainers for ongoing work. You always see clear estimates before anything begins.",
    },
    {
      q: "Can Lawvix integrate with our tools?",
      a: "We connect with popular document, e-sign, and workplace tools so your legal workflows stay aligned with how your teams already operate.",
    },
  ],
} as const;

export const blog = {
  id: "resources",
  eyebrow: "Resources",
  headline: "Knowledge that empowers.",
  readMore: "Read More →",
  posts: [
    {
      image: "/images/blog-1.jpg",
      category: "Strategy",
      title: "How modern counsel shortens deal cycles",
      excerpt:
        "Practical ways legal and ops teams collaborate without slowing the business.",
      href: "#resources",
    },
    {
      image: "/images/blog-2.jpg",
      category: "Compliance",
      title: "Building transparency into every matter",
      excerpt:
        "Why visibility across milestones improves trust — and outcomes — for clients.",
      href: "#resources",
    },
    {
      image: "/images/blog-3.jpg",
      category: "Insight",
      title: "The quiet power of structured legal workflows",
      excerpt:
        "From intake to delivery, structure turns complexity into predictable progress.",
      href: "#resources",
    },
  ],
} as const;

export const finalCta = {
  id: "contact",
  headline: "Your legal partner in every step of the way",
  subcopy:
    "Book a consultation and experience legal work that feels clear, modern, and firmly in control.",
  cta: { label: "Book a Consultation", href: "#contact" },
} as const;

/** Convenience bundle for the homepage */
export const homeContent = {
  hero,
  features,
  compare,
  stats,
  process,
  expertise,
  practiceAreas,
  faq,
  blog,
  finalCta,
} as const;
