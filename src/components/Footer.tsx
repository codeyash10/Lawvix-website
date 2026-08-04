"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { footer, site } from "@/content";
import { scrollToSection } from "@/lib/scroll";

function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      data-coming-soon={href === "#contact" ? "false" : undefined}
      onClick={(e) => {
        if (href === "#contact") {
          e.preventDefault();
          window.location.href = `mailto:${site.email}`;
          return;
        }
        if (href.startsWith("#")) {
          e.preventDefault();
          scrollToSection(href);
        }
      }}
    >
      {children}
    </a>
  );
}

function Subscribe() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="relative w-full lg:max-w-[338px] shrink-0 overflow-hidden rounded-[20px] bg-white/10 p-5">
      <p className="text-lg font-medium text-white">Subscribe</p>
      <form
        className="mt-5 flex h-[49px] items-center justify-between rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-5 pr-1.5 backdrop-blur-2xl"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/80 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-white/90"
        >
          <ArrowRight size={18} />
        </button>
      </form>
      <p className="mt-4 text-xs leading-relaxed text-white/60">
        {submitted ? "Thanks — you're on the list." : footer.blurb}
      </p>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8 py-20">
        <div className="flex flex-col gap-8 lg:flex-row justify-between lg:items-start lg:gap-0">
          {/* Brand */}
          <div className="flex max-w-[520px] shrink-0 flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Image
                src="/images/logo-white.png"
                alt={site.logo.alt}
                width={135}
                height={31}
                className=""
              />
              <a
                href={site.brandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-base text-white/60 transition-colors hover:text-white/80"
              >
                A <span className="font-bold">YAKA</span> Brand
              </a>
            </div>

            <a
              href={`mailto:${site.email}`}
              className="text-xl font-semibold text-white underline-offset-4 hover:underline"
            >
              {site.email}
            </a>

            <p className="text-base">
              <span className="text-white/30">{footer.copyright}</span>
              {footer.legal.map((link) => (
                <span key={link.label}>
                  {"   |   "}
                  <a href={link.href} className="hover:underline">
                    {link.label}
                  </a>
                </span>
              ))}
            </p>
          </div>

          {/* Solutions · Company */}
          <div className="flex shrink-0 gap-16 sm:gap-24 xl:gap-[146px]">
            <div>
              <h3 className="mb-5 md:text-xl text-base font-medium text-white">
                {footer.solutions.heading}
              </h3>
              <ul className="flex flex-col gap-3">
                {footer.solutions.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink
                      href={link.href}
                      className="md:text-base text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 md:text-xl text-base font-medium text-white">
                {footer.company.heading}
              </h3>
              <ul className="flex flex-col gap-3">
                {footer.company.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink
                      href={link.href}
                      className="md:text-base text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Subscribe />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-3 w-full bg-white/30" />
      <div className="absolute bottom-0 left-0 h-3 w-1/2 bg-white" />
    </footer>
  );
}
