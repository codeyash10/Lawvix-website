"use client";

import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { features } from "@/content";
import { getIcon } from "@/content/icons";
import { fadeUpBlur, fadeUp, staggerContainer, springSoft } from "@/lib/motion";

export function Features() {
  return (
    <section id={features.id} className="bg-paper py-16 sm:py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:gap-12 sm:px-5 md:px-8">
        <Reveal
          variants={fadeUpBlur}
          className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-black">
              {features.eyebrow}
            </p>
            <h2 className="mt-4 text-[1.75rem] font-medium  tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
              {/* {features.headline} */}
              Built On Trust.<br className="hidden lg:block" /> Driven By Technology.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-black sm:text-base md:text-lg">
            {features.subcopy}
          </p>
        </Reveal>

        <Stagger
          className="grid auto-rows-fr grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-4"
          variants={staggerContainer}
        >
          {features.items.map((feature) => {
            const Icon = getIcon(feature.icon);
            return (
              <StaggerItem key={feature.title} variants={fadeUp} className="h-full">
                <motion.article
                  initial="rest"
                  whileHover="hover"
                  className=" flex h-full flex-col rounded-2xl border border-hairline bg-paper-soft p-5 transition-colors duration-300 hover:border-black/20 sm:p-6"
                >
                  <motion.div
                    className="flex h-full flex-col"
                  >
                    <motion.div
                      className="mb-4 inline-flex sm:mb-5"
                    >

                    </motion.div>
                    <h3 className="font-bold tracking-tight text-black text-xl lg:max-w-[5rem]">
                      {feature.title}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[#454545CC]">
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
