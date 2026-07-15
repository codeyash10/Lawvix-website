"use client";

import { privacyPolicy } from "@/content/privacy";
import { termsOfService } from "@/content/terms";
import type { LegalModalId } from "@/lib/legal";

type LegalDocumentProps = {
  page: LegalModalId;
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base font-semibold tracking-tight text-navy sm:text-lg">
      {children}
    </h3>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PrivacyContent() {
  return (
    <>
      <div className="rounded-xl border border-brand/15 bg-surface-blue/60 px-4 py-4 sm:px-5 sm:py-5">
        <p className="text-[14px] leading-relaxed text-navy/80 sm:text-[15px]">
          {privacyPolicy.intro}
        </p>
        <p className="mt-3 text-[12px] font-medium tracking-wide text-brand uppercase">
          Last updated {privacyPolicy.lastUpdated}
        </p>
      </div>

      <div className="mt-7 space-y-7 sm:mt-8 sm:space-y-8">
        {privacyPolicy.sections.map((section) => (
          <section
            key={section.heading}
            className="border-b border-navy/10 pb-7 last:border-b-0 last:pb-0 sm:pb-8"
          >
            <SectionHeading>{section.heading}</SectionHeading>

            {"bullets" in section && section.bullets ? (
              <BulletList items={section.bullets} />
            ) : null}

            {"body" in section && section.body ? (
              <p className="mt-3 text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
                {section.body}
                {"email" in section && section.email ? (
                  <>
                    {" "}
                    <a
                      href={`mailto:${section.email}`}
                      className="font-semibold text-brand underline-offset-4 hover:underline"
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
    </>
  );
}

function TermsContent() {
  return (
    <>
      <div className="rounded-xl border border-brand/15 bg-surface-blue/60 px-4 py-4 sm:px-5 sm:py-5">
        <p className="text-[14px] leading-relaxed text-navy/80 sm:text-[15px]">
          {termsOfService.intro}
        </p>
        <p className="mt-3 text-[12px] font-medium tracking-wide text-brand uppercase">
          Last updated {termsOfService.lastUpdated}
        </p>
      </div>

      <div className="mt-7 space-y-7 sm:mt-8 sm:space-y-8">
        {termsOfService.sections.map((section) => (
          <section
            key={section.heading}
            className="border-b border-navy/10 pb-7 last:border-b-0 last:pb-0 sm:pb-8"
          >
            <SectionHeading>{section.heading}</SectionHeading>

            {"body" in section && section.body ? (
              <p className="mt-3 text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
                {section.body}
              </p>
            ) : null}

            {"paragraphs" in section && section.paragraphs ? (
              <div className="mt-3 space-y-3 text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            {"bullets" in section && section.bullets ? (
              <BulletList items={section.bullets} />
            ) : null}
          </section>
        ))}
      </div>
    </>
  );
}

export function LegalDocument({ page }: LegalDocumentProps) {
  if (page === "privacy-policy") return <PrivacyContent />;
  return <TermsContent />;
}
