"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { stats } from "@/content";
import { fadeUp, staggerContainer, springSoft } from "@/lib/motion";

function AnimatedNumber({
  value,
  suffix,
  start,
}: {
  value: number;
  suffix: string;
  start: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1800;
    const startTime = performance.now();

    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section ref={ref} className="bg-black py-14 sm:py-16 md:py-20">
      <Stagger
        className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:gap-8 sm:px-5 md:grid-cols-4 md:gap-10 md:px-8"
        variants={staggerContainer}
      >
        {stats.items.map((stat) => (
          <StaggerItem
            key={stat.label}
            variants={fadeUp}
            className="text-left"
          >
            <motion.p
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={springSoft}
              className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              <AnimatedNumber
                value={stat.value}
                suffix={stat.suffix}
                start={inView}
              />
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 text-xs text-white/60 sm:text-sm"
            >
              {stat.label}
            </motion.p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
