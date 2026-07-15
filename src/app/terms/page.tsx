import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { termsOfService } from "@/content/terms";
import { site } from "@/content";

export const metadata: Metadata = {
  title: {
    absolute: "Terms & Conditions | Lawvix",
  },
  description:
    "Lawvix Terms & Conditions — terms governing use of our websites, platforms, products, and services.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    url: `${site.url}/terms`,
    title: "Terms & Conditions | Lawvix",
    description:
      "Lawvix Terms & Conditions — terms governing use of our websites, platforms, products, and services.",
  },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <section className="border-b border-navy/10 bg-navy">
          <div className="mx-auto max-w-3xl px-4 pb-12 pt-28 sm:px-5 sm:pb-14 sm:pt-32 md:px-8 md:pt-36">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
              Legal
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              {termsOfService.title}
            </h1>
            <p className="mt-3 text-sm text-white/55">
              Last updated {termsOfService.lastUpdated}
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-5 sm:py-14 md:px-8 md:py-16">
          <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
            {termsOfService.intro}
          </p>

          <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
            {termsOfService.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                  {section.heading}
                </h2>

                {"body" in section && section.body ? (
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                    {section.body}
                  </p>
                ) : null}

                {"paragraphs" in section && section.paragraphs ? (
                  <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}

                {"bullets" in section && section.bullets ? (
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-12 border-t border-navy/10 pt-8">
            <Link
              href="/"
              className="text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              ← Back to home
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
