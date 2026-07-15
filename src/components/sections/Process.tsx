"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/content";
import { fadeUpBlur } from "@/lib/motion";

const steps = process.steps;

function StepBadge({
  index,
  progress,
  label,
}: {
  index: number;
  progress: MotionValue<number>;
  label: string;
}) {
  // Active (outline) when the scroll progress tip is near this step — matching the reference.
  const peak = (index + 0.5) / steps.length;
  const backgroundColor = useTransform(progress, (value) => {
    const near = Math.abs(value - peak) < 0.14;
    return near ? "#ffffff" : "#000000";
  });
  const color = useTransform(progress, (value) => {
    const near = Math.abs(value - peak) < 0.14;
    return near ? "#000000" : "#ffffff";
  });
  const scale = useTransform(progress, (value) => {
    const near = Math.abs(value - peak) < 0.14;
    return near ? 1.08 : 1;
  });

  return (
    <motion.div
      className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-black text-sm font-semibold sm:h-14 sm:w-14 sm:text-base"
      style={{ backgroundColor, color, scale }}
    >
      {label}
    </motion.div>
  );
}

function StepCopy({
  index,
  progress,
  title,
  description,
  className,
}: {
  index: number;
  progress: MotionValue<number>;
  title: string;
  description: string;
  className?: string;
}) {
  const start = index / steps.length;
  const mid = (index + 0.4) / steps.length;
  const opacity = useTransform(progress, [start, mid], [0.28, 1]);
  const y = useTransform(progress, [start, mid], [36, 0]);
  const scale = useTransform(progress, [start, mid], [0.96, 1]);

  return (
    <motion.div style={{ opacity, y, scale }} className={className}>
      <h3 className="text-base font-semibold tracking-tight text-black sm:text-lg">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-500">{description}</p>
    </motion.div>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "center 0.35"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.35,
  });

  const lineWidth = useTransform(progress, [0, 1], ["0%", "100%"]);
  const lineHeight = useTransform(progress, [0, 1], ["0%", "100%"]);
  const dotLeft = useTransform(progress, [0, 1], ["0%", "100%"]);
  const dotTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id={process.id}
      ref={sectionRef}
      className="bg-[#F7F7F7] py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <Reveal variants={fadeUpBlur}>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
            {process.eyebrow}
          </p>
          <h2 className="mt-3 whitespace-nowrap text-[clamp(1.2rem,4.8vw,2.75rem)] font-semibold tracking-tight text-black">
            {process.headline}
          </h2>
        </Reveal>

        {/* Desktop / tablet horizontal timeline */}
        <div className="relative mt-16 hidden md:mt-20 md:block">
          <div className="pointer-events-none absolute left-0 right-0 top-6 sm:top-7">
            <div className="relative mx-[6.5%] h-px bg-neutral-300 lg:mx-[7%]">
              <motion.div
                className="absolute inset-y-0 left-0 origin-left bg-black"
                style={{ width: lineWidth }}
              />
              <motion.div
                className="absolute top-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black shadow-[0_0_0_5px_rgba(0,0,0,0.08)]"
                style={{ left: dotLeft }}
              />
            </div>
          </div>

          <div className="relative grid grid-cols-4 gap-6 lg:gap-10">
            {steps.map((step, index) => (
              <div key={step.num} className="flex flex-col text-left">
                <div className="flex justify-center">
                  <StepBadge
                    index={index}
                    progress={progress}
                    label={step.num}
                  />
                </div>
                <StepCopy
                  index={index}
                  progress={progress}
                  title={step.title}
                  description={step.description}
                  className="mt-6"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="relative mt-12 md:hidden">
          <div className="absolute bottom-3 left-6 top-3 w-px bg-neutral-300">
            <motion.div
              className="absolute inset-x-0 top-0 origin-top bg-black"
              style={{ height: lineHeight }}
            />
            <motion.div
              className="absolute left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black shadow-[0_0_0_4px_rgba(0,0,0,0.08)]"
              style={{ top: dotTop }}
            />
          </div>

          <div className="space-y-10">
            {steps.map((step, index) => (
              <div key={step.num} className="relative flex gap-5">
                <div className="relative z-10 shrink-0">
                  <StepBadge
                    index={index}
                    progress={progress}
                    label={step.num}
                  />
                </div>
                <StepCopy
                  index={index}
                  progress={progress}
                  title={step.title}
                  description={step.description}
                  className="min-w-0 pt-2"
                />
              </div>
            ))}
          </div>
        </div>

        <Reveal className="mt-14 flex justify-start sm:mt-16">
          <Button
            href={process.cta.href}
            size="lg"
            className="w-full rounded-sm px-10 text-xs tracking-[0.16em] uppercase sm:w-auto sm:text-sm"
          >
            {process.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
