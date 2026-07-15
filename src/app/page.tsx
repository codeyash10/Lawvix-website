import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Compare } from "@/components/sections/Compare";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { Expertise } from "@/components/sections/Expertise";
import { PracticeAreas } from "@/components/sections/PracticeAreas";
import { FAQ } from "@/components/sections/FAQ";
import { Blog } from "@/components/sections/Blog";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { BackToTop } from "@/components/BackToTop";
import { seo, site } from "@/content";

export const metadata: Metadata = {
  title: {
    absolute: seo.title,
  },
  description: seo.description,
  keywords: [...seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: site.url,
    title: seo.title,
    description: seo.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}${site.logo.src}`,
      sameAs: [site.brandUrl],
      description: seo.description,
      areaServed: "Worldwide",
      knowsAbout: [...seo.keywords],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: seo.description,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: site.url,
      name: seo.title,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      description: seo.description,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${site.url}${seo.ogImage.url}`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: "Lawvix Online Legal Services",
      url: site.url,
      provider: { "@id": `${site.url}/#organization` },
      serviceType: [
        "Online legal services",
        "Flat fee legal services",
        "Legal consultation online",
        "Business law advisory",
        "Contract drafting services",
        "Legal compliance services",
        "Commercial dispute legal help",
        "IP law / trademark protection services",
      ],
      description:
        "Verified, licensed lawyers for flat-fee legal work with delivery in 24–48 hours.",
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main>
        <Hero />
        <Features />
        <Compare />
        <Stats />
        <Process />
        <Expertise />
        <PracticeAreas />
        <FAQ />
        <Blog />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
