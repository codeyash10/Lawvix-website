"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/lib/scroll";
import { header as headerContent, site } from "@/content";
import { cn } from "@/lib/utils";

const links = headerContent.nav;

type NavHref = (typeof links)[number]["href"];

function getActiveHref(): string {
  const header = document.querySelector("header");
  const headerHeight = header?.getBoundingClientRect().height ?? 80;
  // Generous offset so the active link matches the section you scrolled/clicked to
  const scrollPos = window.scrollY + headerHeight + 48;

  const sections = links
    .flatMap((link) => {
      const el = document.getElementById(link.href.replace("#", ""));
      return el ? [{ href: link.href, top: el.offsetTop }] : [];
    })
    .sort((a, b) => a.top - b.top);

  if (!sections.length) return "";

  // Still in hero — no nav underline
  if (scrollPos < sections[0].top) {
    return "";
  }

  let current: NavHref | "" = "";
  for (const section of sections) {
    if (section.top <= scrollPos) {
      current = section.href;
    }
  }

  return current;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const lockUntilRef = useRef(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      setScrolled(window.scrollY > 24);
      // While programmatic scroll runs, keep the clicked link underlined
      if (Date.now() < lockUntilRef.current) {
        ticking = false;
        return;
      }
      setActiveHref(getActiveHref());
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (href: string) => {
    const next = href === "#top" ? "" : href;
    setActiveHref(next);
    // Keep clicked active state until smooth scroll finishes
    lockUntilRef.current = Date.now() + 900;
    setOpen(false);
    window.setTimeout(() => {
      document.body.style.overflow = "";
      scrollToSection(href);
      window.setTimeout(() => {
        lockUntilRef.current = 0;
        setActiveHref(href === "#top" ? "" : getActiveHref() || next);
      }, 950);
    }, 80);
  };

  const invertLogo = !scrolled && !open;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300",
        scrolled || open
          ? "border-b border-navy/8 bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5 md:h-20 md:px-8">
        <a
          href="#top"
          className="relative z-10 flex items-center"
          onClick={(e) => {
            e.preventDefault();
            goTo("#top");
          }}
        >
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={95}
            height={42}
            className={cn(
              "h-7 w-auto transition-all duration-300 md:h-8",
              invertLogo && "brightness-0 invert",
            )}
            priority
          />
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Primary">
          {links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(link.href);
                }}
                className={cn(
                  "relative pb-1.5 text-sm font-medium tracking-tight transition-colors",
                  scrolled
                    ? isActive
                      ? "text-navy"
                      : "text-muted hover:text-navy"
                    : "text-white/85 hover:text-white",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand transition-transform duration-300 ease-out",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href={headerContent.cta.href}
            size="sm"
            variant={scrolled ? "primary" : "light"}
            onClick={(e) => {
              // Non-hash CTAs → Coming Soon modal via global handler
              if (!headerContent.cta.href.startsWith("#")) return;
              e.preventDefault();
              goTo(headerContent.cta.href);
            }}
          >
            {headerContent.cta.label}
          </Button>

          {/* Crediple-style: YAKA lands in header after scroll */}
          <AnimatePresence mode="popLayout">
            {scrolled ? (
              <motion.div
                key="header-yaka"
                initial={{ opacity: 0, width: 0, scale: 0.85 }}
                animate={{ opacity: 1, width: "auto", scale: 1 }}
                exit={{ opacity: 0, width: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 180, damping: 22 }}
                className="flex items-center gap-3 overflow-hidden pl-1 select-none"
              >
                <div className="h-5 w-px shrink-0 bg-navy/15" />
                <a
                  href={site.brandUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A YAKA Brand"
                  className="relative block h-5 w-[22px] shrink-0"
                >
                  <Image
                    src={site.yaka.src}
                    alt="YAKA"
                    fill
                    sizes="22px"
                    className="object-contain"
                  />
                </a>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <AnimatePresence>
            {scrolled ? (
              <motion.a
                key="header-yaka-mobile"
                href={site.brandUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="A YAKA Brand"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="relative h-7 w-7 shrink-0"
              >
                <Image
                  src={site.yaka.src}
                  alt="YAKA"
                  fill
                  sizes="28px"
                  className="object-contain"
                />
              </motion.a>
            ) : null}
          </AnimatePresence>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn(
              "relative z-10 inline-flex h-11 w-11 items-center justify-center",
              scrolled || open ? "text-navy" : "text-white",
            )}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-0 min-h-dvh bg-white px-4 pb-10 pt-24 sm:px-5 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {links.map((link, i) => {
                const isActive = activeHref === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="relative flex min-h-12 w-fit items-center pb-1 text-2xl font-semibold tracking-tight text-navy"
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(link.href);
                    }}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand transition-transform duration-300 ease-out",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </motion.a>
                );
              })}
              <Button
                href={headerContent.cta.href}
                className="mt-6 w-full"
                onClick={(e) => {
                  if (!headerContent.cta.href.startsWith("#")) {
                    setOpen(false);
                    return;
                  }
                  e.preventDefault();
                  goTo(headerContent.cta.href);
                }}
              >
                {headerContent.cta.label}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
