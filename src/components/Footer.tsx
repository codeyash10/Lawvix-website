"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { footer, site } from "@/content";

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const socialIcons = {
  LinkedIn: LinkedInIcon,
  X: XIcon,
  Instagram: InstagramIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8 lg:py-20">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:pb-14">
          <div className="max-w-md">
            <Image
              src="/images/logo-white.png"
              alt={site.logo.alt}
              width={95}
              height={42}
              className="h-8 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              {footer.blurb}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-sm font-medium text-white underline-offset-4 hover:text-brand-bright hover:underline"
            >
              {site.email}
            </a>
          </div>

          <div className="w-full max-w-md lg:max-w-sm">
            <p className="text-sm font-semibold tracking-tight text-white">
              {footer.newsletter.heading}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {footer.newsletter.description}
            </p>
            <form
              className="mt-5 flex overflow-hidden rounded-full border border-white/15 bg-white/[0.06]"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder={footer.newsletter.placeholder}
                className="min-h-12 min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="inline-flex min-h-12 items-center gap-2 bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1a75ff]"
              >
                <span className="hidden sm:inline">{footer.newsletter.submitLabel}</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-10 sm:grid-cols-3 sm:gap-10 lg:pt-14">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              {footer.solutions.heading}
            </h3>
            <ul className="mt-5 space-y-3">
              {footer.solutions.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              {footer.company.heading}
            </h3>
            <ul className="mt-5 space-y-3">
              {footer.company.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              {footer.follow.heading}
            </h3>
            <div className="mt-5 flex items-center gap-2.5">
              {footer.follow.social.map(({ label, href }) => {
                const Icon = socialIcons[label as keyof typeof socialIcons];
                return (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] text-slate-300 transition-colors hover:bg-brand hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <p className="mt-5 max-w-[220px] text-sm leading-relaxed text-slate-400">
              {footer.follow.description}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 text-left text-sm text-slate-500 sm:flex-row sm:items-center sm:gap-8 sm:px-5 md:px-8">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footer.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-white"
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
