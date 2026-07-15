"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { expertise } from "@/content";
import { getIcon } from "@/content/icons";
import { fadeUp, scaleIn, slideInRight, staggerContainer } from "@/lib/motion";

export function Expertise() {
  return (
    <section id={expertise.id} className="bg-[#F5F5F5] py-16 sm:py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal
          variants={scaleIn}
          className="relative order-2 aspect-[4/3] max-h-[420px] overflow-hidden sm:aspect-[16/10] lg:order-1 lg:aspect-[4/5] lg:max-h-none"
        >
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={expertise.image.src}
              alt={expertise.image.alt}
              fill
              className="object-cover grayscale"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal variants={slideInRight}>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
              {expertise.eyebrow}
            </p>
            <h2 className="mt-4 text-[1.75rem] font-semibold tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
              {expertise.headline}
            </h2>
            <p className="mt-5 max-w-md text-sm text-neutral-600 sm:text-base">
              {expertise.subcopy}
            </p>
          </Reveal>

          <Stagger
            className="mt-8 space-y-5 sm:mt-10 sm:space-y-6"
            variants={staggerContainer}
          >
            {expertise.points.map((point) => {
              const Icon = getIcon(point.icon);
              return (
                <StaggerItem key={point.title} variants={fadeUp}>
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-black/15 bg-white">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold tracking-tight text-black">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal className="mt-8 sm:mt-10">
            <Button href={expertise.cta.href} className="w-full sm:w-auto">
              {expertise.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
