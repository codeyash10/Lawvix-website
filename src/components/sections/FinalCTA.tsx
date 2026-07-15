"use client";

import { motion } from "framer-motion";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { finalCta } from "@/content";
import { fadeUpBlur, springSoft } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section
      id={finalCta.id}
      className="relative overflow-hidden bg-navy cta-pinstripe py-16 sm:py-20 md:py-28"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(0,102,255,0.22),transparent_55%)]"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />

      <Reveal
        variants={fadeUpBlur}
        className="relative mx-auto max-w-7xl px-4 text-left sm:px-5 md:px-8"
      >
        <motion.div
          initial={{ rotate: -18, scale: 0.6, opacity: 0 }}
          whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={springSoft}
          className="mb-6 flex h-14 w-14 items-center justify-center text-white"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Scale size={40} strokeWidth={1.25} />
          </motion.div>
        </motion.div>
        <h2 className="max-w-3xl text-[1.75rem] font-semibold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
          {finalCta.headline}
        </h2>
        <p className="mt-5 max-w-lg text-sm text-white/65 sm:text-base">
          {finalCta.subcopy}
        </p>
        <motion.div
          className="mt-8 flex justify-start sm:mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Button
            href={finalCta.cta.href}
            variant="light"
            size="lg"
            className="w-full sm:w-auto"
          >
            {finalCta.cta.label}
          </Button>
        </motion.div>
      </Reveal>
    </section>
  );
}
