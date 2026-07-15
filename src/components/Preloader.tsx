"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { YakaBrandMark } from "@/components/YakaBrandMark";

const VISIBLE_MS = 3200;
const EXIT_MS = 600;

type PreloaderProps = {
  onComplete: () => void;
};

/** Crediple-style intro loader — YAKA mark + tagline, then hand off to FloatingLogo. */
export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.classList.remove("preloader-active");
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    document.body.classList.add("preloader-active");
    const hideTimer = setTimeout(() => setVisible(false), VISIBLE_MS);
    const fallbackTimer = setTimeout(finish, VISIBLE_MS + EXIT_MS + 200);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(fallbackTimer);
      document.body.classList.remove("preloader-active");
    };
  }, [finish]);

  return (
    <AnimatePresence mode="wait" onExitComplete={finish}>
      {visible ? (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050A18]"
          aria-hidden
        >
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="pointer-events-none absolute rounded-full"
            style={{
              width: 400,
              height: 400,
              background:
                "radial-gradient(circle, rgba(34,211,238,0.14) 0%, rgba(59,130,246,0.08) 45%, transparent 70%)",
              filter: "blur(28px)",
            }}
          />

          <motion.div
            initial={{ scale: 3.5, opacity: 0, filter: "blur(18px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-5"
          >
            <YakaBrandMark
              tone="dark"
              logoClassName="h-[150px] w-[150px] sm:h-[180px] sm:w-[180px]"
              taglineClassName="max-w-none text-xs sm:text-sm"
              className="max-w-none gap-4"
            />

            <div className="h-0.5 w-20 overflow-hidden rounded-full bg-white/10">
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#93c5fd] to-[#818cf8]"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
