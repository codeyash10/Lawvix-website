"use client";

import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { features } from "@/content";
import { getIcon } from "@/content/icons";
import { fadeUpBlur, fadeUp, staggerContainer, springSoft } from "@/lib/motion";

export function Features() {
  return (
    <section id={features.id} className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-12 sm:px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal variants={fadeUpBlur} className="max-w-xl lg:max-w-md">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
            {features.eyebrow}
          </p>
          <h2 className="mt-4 text-[1.75rem] font-semibold tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
            {features.headline}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base md:text-lg">
            {features.subcopy}
          </p>
          <a
            href={features.cta.href}
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-black underline-offset-4 transition hover:underline sm:mt-8"
          >
            {features.cta.label}
            <span aria-hidden>→</span>
          </a>
        </Reveal>

        <Stagger
          className="grid auto-rows-fr gap-3 sm:gap-4 md:grid-cols-2"
          variants={staggerContainer}
        >
          {features.items.map((feature) => {
            const Icon = getIcon(feature.icon);
            return (
              <StaggerItem key={feature.title} variants={fadeUp} className="h-full">
                <motion.article
                  initial="rest"
                  whileHover="hover"
                  className="group flex h-full flex-col border border-black/10 bg-[#F5F5F5] p-5 transition-colors duration-300 hover:border-black/25 hover:bg-white sm:p-6"
                >
                  <motion.div
                    className="flex h-full flex-col"
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -6, transition: springSoft },
                    }}
                  >
                    <motion.div
                      variants={{
                        rest: { scale: 1, rotate: 0 },
                        hover: {
                          scale: 1.12,
                          rotate: -4,
                          transition: springSoft,
                        },
                      }}
                      className="mb-4 inline-flex sm:mb-5"
                    >
                      <Icon className="text-black" size={26} strokeWidth={1.5} />
                    </motion.div>
                    <h3 className="text-base font-semibold tracking-tight text-black sm:text-lg">
                      {feature.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                      {feature.description}
                    </p>
                  </motion.div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
