"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useIntroPhase } from "@/components/AppShell";
import { Button } from "@/components/ui/Button";
import { YakaBrandMark } from "@/components/YakaBrandMark";
import { hero } from "@/content";
import { scrollToSection } from "@/lib/scroll";
import { easeOutExpo, heroContainer, heroItem } from "@/lib/motion";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { phase } = useIntroPhase();
  const [showYaka, setShowYaka] = useState(true);

  useEffect(() => {
    const update = () => {
      // Hide when header becomes solid — YAKA moves into the header
      setShowYaka(window.scrollY <= 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const showStaticYaka = phase === "ready" && showYaka;

  return (
    <section
      id={hero.id}
      className="relative flex min-h-[100svh] w-full overflow-hidden"
    >
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.18, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: easeOutExpo }}
      >
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          className="object-cover object-[center_35%] grayscale sm:object-center"
          sizes="100vw"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-navy/50 md:bg-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.15 }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/50 to-navy/85 md:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-navy/90 via-navy/55 to-navy/20 md:block" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-navy/50 via-transparent to-navy/30 md:block" />
      <div className="pointer-events-none absolute inset-0 hero-glow opacity-80" />

      {/* Crediple-style YAKA slot — fly target, then static until scroll */}
      <div
        id="yaka-logo-anchor"
        className="pointer-events-none absolute top-[4.25rem] right-2 z-20 sm:right-3 md:top-20 md:right-4 lg:top-24 lg:right-8 xl:right-12"
      >
        {showStaticYaka ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <YakaBrandMark tone="dark" />
          </motion.div>
        ) : phase === "flying" || (phase === "ready" && !showYaka) ? (
          // Invisible stub so FloatingYaka can measure the slot
          <div
            className="h-6 w-6 opacity-0 sm:h-10 sm:w-10 md:h-14 md:w-14 xl:h-16 xl:w-16"
            aria-hidden
          />
        ) : null}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-10 pt-[16rem] sm:justify-center sm:px-6 sm:pb-12 sm:pt-28 md:px-8 md:pb-24 md:pt-28">
        <motion.div
          className="w-full max-w-xl md:max-w-2xl"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={heroItem}
            className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65 sm:mb-4 sm:text-xs"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={heroItem}
            className="text-[2rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-[2.5rem] md:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-white/75 sm:mt-5 sm:text-base md:mt-6 md:text-lg"
          >
            {hero.subcopy}
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Button
              href={hero.primaryCta.href}
              variant="light"
              size="lg"
              className="w-full justify-center sm:w-auto"
            >
              {hero.primaryCta.label}
            </Button>

            <a
              href={hero.secondaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(hero.secondaryCta.href);
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-white/90 underline-offset-4 transition hover:text-white hover:underline sm:hidden"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/40">
                <Play size={12} fill="currentColor" />
              </span>
              {hero.secondaryCta.label}
            </a>

            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="hidden justify-center border-white/50 sm:inline-flex sm:w-auto"
              icon={<Play size={14} fill="currentColor" />}
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
