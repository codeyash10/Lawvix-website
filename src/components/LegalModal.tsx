"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { LegalDocument } from "@/components/LegalDocument";
import type { LegalModalId } from "@/lib/legal";
import { cn } from "@/lib/utils";

const LEGAL_PAGES: Record<LegalModalId, string> = {
  "privacy-policy": "Privacy Policy",
  "terms-and-conditions": "Terms & Conditions",
};

type LegalModalProps = {
  activePage: LegalModalId | null;
  onClose: () => void;
};

export function LegalModal({ activePage, onClose }: LegalModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const title = activePage ? LEGAL_PAGES[activePage] : null;

  useEffect(() => {
    if (!activePage) return;
    closeBtnRef.current?.focus();
    contentRef.current?.scrollTo(0, 0);
  }, [activePage]);

  return (
    <AnimatePresence>
      {activePage && title ? (
        <motion.div
          key="legal-modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-navy/60 p-4 backdrop-blur-[4px] sm:p-6 md:p-8"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative flex max-h-[min(92vh,900px)] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl bg-white sm:rounded-[20px]",
              "shadow-[0_24px_70px_rgba(5,10,24,0.38),0_2px_8px_rgba(5,10,24,0.12)]",
            )}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Theme header — navy → brand, matching Lawvix CTA look */}
            <header className="relative flex shrink-0 items-center justify-between gap-4 overflow-hidden px-5 py-4 sm:px-8 sm:py-5">
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-[#003d99]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-brand/35 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-40 rounded-full bg-brand-bright/20 blur-2xl"
              />

              <div className="relative z-10 min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-white/65 uppercase">
                  Legal
                </p>
                <h2 className="mt-1 text-[1.35rem] font-semibold leading-tight tracking-tight text-white sm:text-[1.6rem]">
                  {title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:rotate-90 hover:bg-white/25"
              >
                <X size={18} strokeWidth={2.2} />
              </button>
            </header>

            <div
              ref={contentRef}
              className={cn(
                "legal-modal-scroll min-h-0 flex-1 overflow-y-auto",
                "bg-gradient-to-b from-surface via-white to-white",
              )}
            >
              <div className="px-5 py-6 sm:px-8 sm:py-8">
                <LegalDocument page={activePage} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
