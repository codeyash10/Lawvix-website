"use client";

import Image from "next/image";
import { footer, site } from "@/content";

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
            {footer.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href === "/privacy" || link.href === "/terms"
                  ? { "data-coming-soon": "false" }
                  : { "data-coming-soon": "true" })}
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
