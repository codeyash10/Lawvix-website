"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { practiceAreas, type PracticeAreaId } from "@/content";
import { getIcon } from "@/content/icons";
import { fadeUpBlur } from "@/lib/motion";
import { cn } from "@/lib/utils";

const areas = practiceAreas.areas;

function AreaPanel({
  area,
  className,
  showTitle = true,
}: {
  area: (typeof areas)[number];
  className?: string;
  showTitle?: boolean;
}) {
  return (
    <div className={cn("w-full max-w-[520px] text-left", className)}>
      {showTitle && (
        <h3 className="text-[1.65rem] font-semibold leading-none tracking-tight text-black sm:text-[1.85rem] md:text-[2rem]">
          {area.label}
        </h3>
      )}

      <p
        className={cn(
          "text-[15px] leading-[1.65] text-[#737373] sm:text-[15px]",
          showTitle ? "mt-3 sm:mt-3.5" : "mt-1",
        )}
      >
        {area.description}
      </p>

      <div className="mt-5 overflow-hidden rounded-lg border border-black/10 bg-white sm:mt-6">
        <Image
          src={area.image.src}
          alt={area.image.alt}
          width={1040}
          height={750}
          className="h-auto w-full object-contain"
          sizes="(max-width: 1024px) 100vw, 520px"
          priority={area.id === areas[0].id}
        />
      </div>
    </div>
  );
}

export function PracticeAreas() {
  const baseId = useId();
  const [activeId, setActiveId] = useState<PracticeAreaId>(areas[0].id);
  const active = areas.find((area) => area.id === activeId) ?? areas[0];

  return (
    <section
      id={practiceAreas.id}
      className="bg-[#F7F7F7] py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <Reveal variants={fadeUpBlur} className="text-left">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3] sm:text-xs">
            {practiceAreas.eyebrow}
          </p>
          <h2 className="mt-3 text-[1.75rem] font-semibold tracking-tight text-black sm:text-3xl md:text-[2.5rem] md:leading-[1.15]">
            {practiceAreas.headline}
          </h2>
        </Reveal>

        {/* Mobile accordion only */}
        <div className="mt-10 block lg:hidden">
          {areas.map((area) => {
            const isOpen = activeId === area.id;
            const panelId = `${baseId}-panel-${area.id}`;
            const buttonId = `${baseId}-button-${area.id}`;
            const Icon = getIcon(area.icon);

            return (
              <div key={area.id} className="border-b border-black/10 first:border-t">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveId(area.id)}
                  className={cn(
                    "relative flex w-full items-center gap-3 py-3.5 text-left",
                    isOpen
                      ? "pl-3 font-semibold text-black"
                      : "pl-0 font-medium text-[#737373]",
                  )}
                >
                  {isOpen && (
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-[3px] bg-black"
                    />
                  )}
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className={cn(
                      "shrink-0",
                      isOpen ? "text-black" : "text-[#A3A3A3]",
                    )}
                  />
                  <span className="inline-flex items-center gap-1.5 text-[15px]">
                    {area.label}
                    {isOpen ? (
                      <ChevronRight size={14} strokeWidth={2.5} />
                    ) : (
                      <ChevronDown size={15} className="text-[#A3A3A3]" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <AreaPanel area={area} showTitle={false} className="pb-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/*
          Desktop: tops of sidebar + right content align.
          Compact vertical gaps so the image sits beside the nav, not far below it.
        */}
        <div className="mt-12 hidden lg:mt-14 lg:block">
          <div className="grid grid-cols-[240px_minmax(0,1fr)] items-start gap-12 xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-16">
            <nav
              role="tablist"
              aria-label={practiceAreas.eyebrow}
              className="border-t border-black/10"
            >
              {areas.map((area) => {
                const selected = active.id === area.id;
                const Icon = getIcon(area.icon);

                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`${baseId}-tab-${area.id}`}
                    aria-controls={`${baseId}-desktop-panel`}
                    onClick={() => setActiveId(area.id)}
                    className={cn(
                      "relative flex w-full items-center gap-3 border-b border-black/10 py-3.5 text-left text-[15px] transition-colors",
                      selected
                        ? "pl-3 font-semibold text-black"
                        : "pl-0 font-medium text-[#737373] hover:text-black",
                    )}
                  >
                    {selected && (
                      <span
                        aria-hidden
                        className="absolute inset-y-0 left-0 w-[3px] bg-black"
                      />
                    )}
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      className={cn(
                        "shrink-0",
                        selected ? "text-black" : "text-[#A3A3A3]",
                      )}
                    />
                    <span className="inline-flex items-center gap-1.5 leading-none">
                      {area.label}
                      {selected && (
                        <ChevronRight size={14} strokeWidth={2.5} />
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div
              role="tabpanel"
              id={`${baseId}-desktop-panel`}
              aria-labelledby={`${baseId}-tab-${active.id}`}
              className="min-w-0 pt-[1px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <AreaPanel area={active} showTitle />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
