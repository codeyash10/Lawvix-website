"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Star } from "lucide-react";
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
          className="object-cover object-[center_35%] sm:object-center"
          sizes="100vw"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-black/50 md:bg-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.15 }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/85 md:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-black/80 to-transparent md:block" />

      <div className="absolute inset-x-0 bottom-0 z-10 h-3 w-full bg-black/30" />
      <div className="absolute bottom-0 left-0 z-10 h-3 w-1/2 bg-black" />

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

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-10 pt-[10rem] sm:justify-center sm:px-6 sm:pb-12 sm:pt-28 md:px-8 md:pb-14 md:pt-24">
        <motion.div
          className="w-full  lg:max-w-4xl"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={heroItem}
            className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white sm:mb-4 sm:text-xs"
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
            className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-white/75 sm:mt-5 sm:text-base md:mt-6 md:text-lg"
          >
            {hero.subcopy}
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
          >
            <Button
              href={hero.primaryCta.href}
              variant="light"
              size="md"
              className="w-full justify-center sm:w-auto"
            >
              {hero.primaryCta.label}
            </Button>

            {/* <a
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
            </a> */}

            <div className="inline-flex sm:w-auto">
              <Button
                href={hero.secondaryCta.href}
                variant="secondary"
                size="md"
                className="w-full justify-center border-white/50"
              >
                {hero.secondaryCta.label}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease: easeOutExpo }}
        className="absolute bottom-6 right-4 z-10 hidden flex-col gap-5 !rounded-[14px] bg-black/[0.08] px-6 py-5 border border-white/10 backdrop-blur-2xl sm:right-6 md:bottom-10 md:right-10 lg:flex lg:right-16"
        // style={{
        //   borderRadius: "14px !important",
        //   border: "1px solid transparent",
        //   borderImageSource:
        //     "linear-gradient(115.43deg, rgba(255, 255, 255, 0.5) 3.24%, rgba(255, 255, 255, 0) 100%)",
        //   borderImageSlice: 1,
        // }}
      >
        <p className="text-xl font-medium text-white">Trusted Legal Advisors</p>
        <div className="flex items-center">
          {[
            "/images/legal_advisors_1.png",
            "/images/legal_advisors_2.png",
            "/images/legal_advisors_3.png",
            "/images/legal_advisors_4.png",
          ].map((src) => (
            <div
              key={src}
              className="-ml-[14px] relative h-10 w-10 overflow-hidden rounded-full first:ml-0"
            >
              <Image src={src} alt="" fill className="object-cover" sizes="40px" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Star size={20} className="fill-[#FF9B00] text-[#FF9B00]" />
          <span className="text-2xl font-bold text-white">4.5</span>
          <span className="text-lg text-white">Trust Score</span>
        </div>
      </motion.div>
    </section>
  );
}
