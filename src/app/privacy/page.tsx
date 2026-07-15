import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { privacyPolicy } from "@/content/privacy";
import { site } from "@/content";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Lawvix",
  },
  description:
    "Lawvix Privacy Policy — how we collect, use, and protect personal information.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    url: `${site.url}/privacy`,
    title: "Privacy Policy | Lawvix",
    description:
      "Lawvix Privacy Policy — how we collect, use, and protect personal information.",
  },
};

export default function PrivacyPolicyPage() {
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
              {privacyPolicy.title}
            </h1>
            <p className="mt-3 text-sm text-white/55">
              Last updated {privacyPolicy.lastUpdated}
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-5 sm:py-14 md:px-8 md:py-16">
          <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">
            {privacyPolicy.intro}
          </p>

          <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
            {privacyPolicy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                  {section.heading}
                </h2>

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

                {"body" in section && section.body ? (
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                    {section.body}
                    {"email" in section && section.email ? (
                      <>
                        {" "}
                        <a
                          href={`mailto:${section.email}`}
                          className="font-medium text-brand underline-offset-4 hover:underline"
                        >
                          {section.email}
                        </a>
                        .
                      </>
                    ) : null}
                  </p>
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
