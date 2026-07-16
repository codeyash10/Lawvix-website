"use client";

import Image from "next/image";
import { footer, site } from "@/content";

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5 md:px-8 md:py-7">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Brand */}
          <div className="max-w-[320px] shrink-0">
            <Image
              src="/images/logo-white.png"
              alt={site.logo.alt}
              width={95}
              height={42}
              className="h-8 w-auto"
            />
            <a
              href={site.brandUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[12px] tracking-wide text-white transition-colors hover:text-brand-bright"
            >
              A <span className="font-bold">YAKA</span> Brand
            </a>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-400 sm:text-sm">
              {footer.blurb}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-sm font-medium text-white underline-offset-4 hover:text-brand-bright hover:underline"
            >
              {site.email}
            </a>
          </div>

          {/* Solutions · Company — balanced Crediple-style column spacing */}
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-10 gap-y-6 sm:gap-x-14 lg:max-w-[420px] lg:gap-x-16">
            <div>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                {footer.solutions.heading}
              </h3>
              <ul className="space-y-2.5">
                {footer.solutions.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      data-coming-soon="true"
                      className="text-[13px] text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                {footer.company.heading}
              </h3>
              <ul className="space-y-2.5">
                {footer.company.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      data-coming-soon="true"
                      className="text-[13px] text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-[12px] text-slate-500 sm:text-sm">{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://www.linkedin.com/company/lawvix/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-slate-300 transition-colors hover:bg-brand hover:text-white"
            >
              <LinkedInIcon />
            </a>
            {footer.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[12px] text-slate-500 transition-colors hover:text-white sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
