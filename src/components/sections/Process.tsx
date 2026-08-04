"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { process } from "@/content";
import { fadeUp, fadeUpBlur, staggerContainer } from "@/lib/motion";

export function Process() {
  return (
    <section id={process.id} className="bg-[#FFFFFF] py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <Reveal
          variants={fadeUpBlur}
          className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-black">
              {process.eyebrow}
            </p>
            <h2 className="mt-4 text-[1.75rem] font-medium  tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
              {process.headline}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-black sm:text-base md:text-lg">
            {process.subcopy}
          </p>
        </Reveal>

        <Stagger
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          variants={staggerContainer}
        >
          {process.steps.map((step) => (
            <StaggerItem key={step.num} variants={fadeUp} className="h-full">
              <div className="flex h-full flex-col gap-6 rounded-2xl border border-hairline bg-[#FFFFFF] p-5 sm:p-6">
                <div>
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">
                    {step.num}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink sm:text-xl lg:max-w-[10rem]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#454545CC]">
                    {step.description}
                  </p>
                </div>
                <div className="relative mt-auto aspect-[3/2] w-full overflow-hidden rounded-xl">
                  <Image
                    src={step.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
