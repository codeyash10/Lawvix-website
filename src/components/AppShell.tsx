"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";
import { ComingSoonModal } from "@/components/ComingSoonModal";
import { FloatingYaka } from "@/components/FloatingYaka";
import { LegalModal } from "@/components/LegalModal";
import { Preloader } from "@/components/Preloader";
import { useComingSoonLinks } from "@/hooks/useComingSoonLinks";
import { useLegalModal } from "@/hooks/useLegalModal";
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

/** Site chrome: Crediple-style YAKA preloader → fly to hero → ready (+ coming soon / legal). */
export function AppShell({ children }: { children: React.ReactNode }) {
  const { isOpen, pageName, closeModal } = useComingSoonLinks();
  const { activePage, closeLegal } = useLegalModal();
  const [phase, setPhase] = useState<HomeIntroPhase>(() => getInitialIntroPhase());
  const loaderDoneRef = useRef(false);

  useEffect(() => {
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
  }, []);

  const handleLoaderComplete = useCallback(() => {
    if (loaderDoneRef.current) return;
    loaderDoneRef.current = true;
    setPhase("flying");
  }, []);

  const handleIntroComplete = useCallback(() => {
    markHomeIntroCompleted();
    setPhase("ready");
  }, []);

  const contentReady = phase === "ready" || phase === "flying";

  return (
    <IntroContext.Provider value={{ phase }}>
      {phase === "loading" ? (
        <Preloader onComplete={handleLoaderComplete} />
      ) : null}

      {(phase === "flying" || phase === "ready") && (
        <FloatingYaka phase={phase} onIntroComplete={handleIntroComplete} />
      )}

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
      <LegalModal activePage={activePage} onClose={closeLegal} />
    </IntroContext.Provider>
  );
}
