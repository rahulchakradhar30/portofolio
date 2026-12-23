"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { POP_EASE } from "./motion/transitions";

interface PopIntroProps {
  brandName: string;
  subtitle?: string;
  /** Admin-configurable duration in milliseconds (defaults to 2600ms). */
  durationMs?: number;
  /** Called right as the text begins lifting out so the Hero blends smoothly underneath. */
  onRevealStart?: () => void;
  reducedMotion?: boolean;
  alwaysShowOnMount?: boolean;
}

const SESSION_KEY = "popart_ocean_intro_seen_v2";

/**
 * Minimal White Pop Art Intro — sits directly on the live Ocean UI background
 * (transparent backdrop so the pure #FFFFFF Swiss grid, swimming fish, bubbles,
 * kelp, rocks, and octopus are visible from frame 1).
 * Cleanly reveals "Welcome to [Name]'s Portfolio" then dissolves straight into Hero.
 */
export default function PopIntro({
  brandName,
  durationMs = 2600,
  onRevealStart,
  alwaysShowOnMount = false,
}: PopIntroProps) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"in" | "out">("in");

  const safeDuration = Math.max(1500, Math.min(8000, durationMs || 2600));

  useEffect(() => {
    if (!alwaysShowOnMount) {
      try {
        const seen = sessionStorage.getItem(SESSION_KEY);
        if (seen === "1") return;
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // sessionStorage unavailable
      }
    }

    setVisible(true);
    setPhase("in");

    const exitAt = Math.round(safeDuration * 0.68);
    const doneAt = safeDuration;

    const t1 = window.setTimeout(() => {
      onRevealStart?.();
      setPhase("out");
    }, exitAt);
    const t2 = window.setTimeout(() => setVisible(false), doneAt);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [alwaysShowOnMount, safeDuration, onRevealStart]);

  const cleanName = (brandName || "Rahul Chakradhar").trim();
  const possessive = cleanName.toLowerCase().endsWith("s")
    ? `${cleanName}'`
    : `${cleanName}'s`;

  const exitSec = Math.max(0.45, (safeDuration * 0.32) / 1000);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pop-minimal-ocean-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "out" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: exitSec, ease: POP_EASE.editorial }}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-transparent pointer-events-none select-none px-6"
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
            animate={
              phase === "in"
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: -28, filter: "blur(6px)" }
            }
            transition={{
              duration: phase === "in" ? 0.68 : exitSec,
              ease: POP_EASE.editorial,
            }}
            className="flex flex-col items-center text-center max-w-4xl"
          >
            <div className="overflow-hidden mb-3 sm:mb-4">
              <motion.p
                initial={{ y: "110%" }}
                animate={phase === "in" ? { y: "0%" } : { y: "-110%" }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                className="text-[11px] sm:text-xs font-black uppercase tracking-[0.34em] text-[#101010]/65"
              >
                Welcome to
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "105%" }}
                animate={phase === "in" ? { y: "0%" } : { y: "-40%" }}
                transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#101010] text-[clamp(2rem,8.5vw,5.4rem)]"
              >
                {possessive}{" "}
                <span className="text-[#2457FF]">Portfolio</span>
              </motion.h1>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
