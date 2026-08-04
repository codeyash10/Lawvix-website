"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { practiceAreas, type PracticeAreaId } from "@/content";
import { fadeUpBlur } from "@/lib/motion";
import { cn } from "@/lib/utils";

const areas = practiceAreas.areas;

export function PracticeAreas() {
  const [activeId, setActiveId] = useState<PracticeAreaId>(areas[0].id);
  const active = areas.find((area) => area.id === activeId) ?? areas[0];

  return (
    <section id={practiceAreas.id} className="bg-[#FFFFFF] py-16 sm:py-20 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <Reveal variants={fadeUpBlur} className="text-left">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-black sm:text-xs">
            {practiceAreas.eyebrow}
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-ink sm:text-3xl md:text-[2.5rem] md:leading-[1.15]">
            {practiceAreas.headline}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-2 items-center lg:gap-12">
          <div className="flex flex-col gap-4">
            {areas.map((area) => {
              const isOpen = activeId === area.id;

              return (
                <div
                  key={area.id}
                  className={cn(
                    "rounded-2xl border lg:p-5 p-3 transition-colors",
                    isOpen ? "border-hairline bg-[#FFFFFF]" : "border-black/10 bg-white",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveId(area.id)}
                    className="flex w-full items-center justify-between gap-3 text-left"
                  >
                    <span className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                      {area.label}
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
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-[1.65] text-ink-muted sm:text-base">
                          {area.description}
                        </p>
                        <div className="mt-4 overflow-hidden rounded-xl lg:hidden">
                          <Image
                            src={area.image.src}
                            alt={area.image.alt}
                            width={1040}
                            height={750}
                            className="h-auto w-full object-cover"
                            sizes="100vw"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="relative hidden aspect-[786/750] overflow-hidden rounded-[20px] lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image.src}
                  alt={active.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
