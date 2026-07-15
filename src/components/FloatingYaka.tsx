"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/content";
import type { HomeIntroPhase } from "@/lib/homeIntro";

const LOGO_HERO = 64;
const ANCHOR_ID = "yaka-logo-anchor";

type Rect = { x: number; y: number; width: number; height: number };

type FloatingYakaProps = {
  phase: HomeIntroPhase;
  onIntroComplete: () => void;
};

function readAnchor(): Rect | null {
  const el = document.getElementById(ANCHOR_ID);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 8 || r.height < 8) return null;
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}

function fallbackHero(vw: number): Rect {
  const pad = vw < 900 ? 16 : 48;
  const size = vw < 640 ? 28 : LOGO_HERO;
  return {
    x: vw - pad - size,
    y: 72 + 16,
    width: size,
    height: size,
  };
}

function viewportCenter(vw: number, vh: number): Rect {
  return {
    x: vw / 2 - LOGO_HERO / 2,
    y: vh / 2 - LOGO_HERO / 2,
    width: LOGO_HERO,
    height: LOGO_HERO,
  };
}

/**
 * Crediple-style: after preloader, fly YAKA from screen center into the hero slot.
 */
export function FloatingYaka({ phase, onIntroComplete }: FloatingYakaProps) {
  const [vw, setVw] = useState(0);
  const [vh, setVh] = useState(0);
  const [heroRect, setHeroRect] = useState<Rect | null>(null);
  const [landed, setLanded] = useState(() => phase === "ready");
  const completeRef = useRef(phase === "ready");

  const measure = useCallback(() => {
    if (typeof window === "undefined") return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    setVw(w);
    setVh(h);
    setHeroRect(readAnchor() ?? fallbackHero(w));
  }, []);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    if (phase !== "flying" && phase !== "ready") return;
    measure();
    const t = setTimeout(measure, 120);
    return () => clearTimeout(t);
  }, [phase, measure]);

  const handleLand = useCallback(() => {
    if (completeRef.current) return;
    completeRef.current = true;
    setLanded(true);
    onIntroComplete();
  }, [onIntroComplete]);

  // Mobile: skip fly, land immediately
  useEffect(() => {
    if (vw > 0 && vw < 768 && phase === "flying") {
      handleLand();
    }
  }, [vw, phase, handleLand]);

  if (vw < 768 || !heroRect || vh === 0) {
    return null;
  }

  if (phase === "flying" && !landed) {
    const center = viewportCenter(vw, vh);
    const markSize = Math.min(heroRect.width, heroRect.height) || LOGO_HERO;
    return (
      <motion.div
        className="pointer-events-none fixed z-[55]"
        initial={{
          left: center.x,
          top: center.y,
          width: center.width,
          height: center.height,
        }}
        animate={{
          left: heroRect.x + (heroRect.width - markSize) / 2,
          top: heroRect.y,
          width: markSize,
          height: markSize,
        }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 18,
          mass: 1,
        }}
        onAnimationComplete={handleLand}
      >
        <Image
          src={site.yaka.src}
          alt={site.yaka.alt}
          fill
          priority
          className="object-contain"
          sizes="150px"
        />
      </motion.div>
    );
  }

  return null;
}
