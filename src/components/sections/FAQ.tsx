"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { faq, site } from "@/content";
import { fadeUpBlur } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-5 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal variants={fadeUpBlur} className="flex flex-col justify-between gap-10 lg:gap-0">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-black">
              {faq.eyebrow}
            </p>
            <h2 className="mt-4 text-[1.75rem] font-medium  tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
              {faq.headline}
            </h2>
            <p className="mt-5 max-w-sm text-sm text-ink-muted sm:text-base">
              {faq.subcopy}
            </p>
          </div>
          <Button
            href={`mailto:${site.email}`}
            variant="dark"
            size="md"
            className="w-fit"
          >
            Get In Touch
          </Button>
        </Reveal>

        <Reveal variants={fadeUpBlur} delay={0.12}>
          <div className="flex flex-col gap-4">
            {faq.items.map((item, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={item.q}
                  className={cn(
                    "rounded-2xl border border-hairline lg:p-5 p-3",
                    isOpen ? "bg-[#FFFFFF]" : "bg-white",
                  )}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 text-left sm:gap-4"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center"
                    >
                      <ChevronDown size={22} className="text-ink" />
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
                          className="pt-4 text-sm leading-relaxed text-ink-muted sm:pr-12 sm:text-base"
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
