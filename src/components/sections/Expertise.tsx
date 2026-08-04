"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { expertise } from "@/content";
import { getIcon } from "@/content/icons";
import { fadeUp, fadeUpBlur, staggerContainer } from "@/lib/motion";

export function Expertise() {
  return (
    <section id={expertise.id} className="bg-black py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <Reveal
          variants={fadeUpBlur}
          className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/50">
              {expertise.eyebrow}
            </p>
            <h2 className="mt-4 text-[1.75rem] font-medium  tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
              {expertise.headline}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-white/70 sm:text-base md:text-lg">
            {expertise.subcopy}
          </p>
        </Reveal>

        <Stagger
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3 md:gap-6"
          variants={staggerContainer}
        >
          {expertise.points.map((point) => {
            const Icon = getIcon(point.icon);
            return (
              <StaggerItem key={point.title} variants={fadeUp}>
                <div className="flex h-full flex-col gap-6 rounded-2xl border border-panel-dark-border bg-panel-dark p-6 sm:p-7">
                  <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white/10">
                    <Icon size={22} strokeWidth={1.5} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
                      {point.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
