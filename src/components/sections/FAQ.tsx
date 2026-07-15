"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { faq } from "@/content";
import { fadeUpBlur } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-[#F5F5F5] py-16 sm:py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-5 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal variants={fadeUpBlur}>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
            {faq.eyebrow}
          </p>
          <h2 className="mt-4 text-[1.75rem] font-semibold tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
            {faq.headline}
          </h2>
          <p className="mt-5 max-w-sm text-sm text-neutral-600 sm:text-base">
            {faq.subcopy}
          </p>
        </Reveal>

        <Reveal variants={fadeUpBlur} delay={0.12}>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {faq.items.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-3 py-4 text-left sm:gap-4 sm:py-5"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold tracking-tight text-black sm:text-lg">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center border border-black/15 transition-colors",
                        isOpen && "bg-black text-white",
                      )}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <motion.p
                          initial={{ y: 8, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.35, delay: 0.05 }}
                          className="pb-5 text-sm leading-relaxed text-neutral-600 sm:pr-12 sm:text-base"
                        >
                          {item.a}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
