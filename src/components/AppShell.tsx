"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ComingSoonModal } from "@/components/ComingSoonModal";
import { FloatingYaka } from "@/components/FloatingYaka";
import { Preloader } from "@/components/Preloader";
import { useComingSoonLinks } from "@/hooks/useComingSoonLinks";
import {
  getInitialIntroPhase,
  isHomeIntroCompleted,
  markHomeIntroCompleted,
  type HomeIntroPhase,
} from "@/lib/homeIntro";

const IntroContext = createContext<{ phase: HomeIntroPhase }>({
  phase: "ready",
});

export function useIntroPhase() {
  return useContext(IntroContext);
}

/** Site chrome: Crediple-style YAKA preloader → fly to hero → ready (+ coming soon). */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { isOpen, pageName, closeModal } = useComingSoonLinks();
  const [phase, setPhase] = useState<HomeIntroPhase>(() =>
    isHome ? getInitialIntroPhase() : "ready",
  );
  const loaderDoneRef = useRef(false);

  useEffect(() => {
    if (!isHome) {
      setPhase("ready");
      return;
    }

    // Always land at the top on load / refresh (preloader + hero handoff).
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) window.scrollTo(0, 0);
    };
    window.addEventListener("pageshow", onPageShow);

    if (isHomeIntroCompleted()) {
      setPhase("ready");
    }

    return () => window.removeEventListener("pageshow", onPageShow);
  }, [isHome]);

  const handleLoaderComplete = useCallback(() => {
    if (loaderDoneRef.current) return;
    loaderDoneRef.current = true;
    setPhase("flying");
  }, []);

  const handleIntroComplete = useCallback(() => {
    markHomeIntroCompleted();
    setPhase("ready");
  }, []);

  const contentReady = !isHome || phase === "ready" || phase === "flying";
  const showIntro = isHome && phase === "loading";
  const showFly = isHome && (phase === "flying" || phase === "ready");

  return (
    <IntroContext.Provider value={{ phase: isHome ? phase : "ready" }}>
      {showIntro ? <Preloader onComplete={handleLoaderComplete} /> : null}

      {showFly ? (
        <FloatingYaka phase={phase} onIntroComplete={handleIntroComplete} />
      ) : null}

      <motion.div
        initial={false}
        animate={{ opacity: contentReady ? 1 : 0 }}
        transition={{
          duration: contentReady ? 0.4 : 0,
          delay: contentReady ? 0.05 : 0,
        }}
        style={{ pointerEvents: contentReady ? "auto" : "none" }}
        className="relative"
        aria-hidden={!contentReady}
      >
        {children}
      </motion.div>

      <ComingSoonModal isOpen={isOpen} pageName={pageName} onClose={closeModal} />
    </IntroContext.Provider>
  );
}
