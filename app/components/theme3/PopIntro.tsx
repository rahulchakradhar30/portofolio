"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { POP_EASE } from "./motion/transitions";
import { SplitCharReveal } from "./motion/motionPrimitives";

interface PopIntroProps {
  brandName: string;
  subtitle?: string;
  reducedMotion?: boolean;
  alwaysShowOnMount?: boolean;
}

const SESSION_KEY = "popart_intro_seen_v1";

export default function PopIntro({
  brandName,
  subtitle = "AI / ML • FULL STACK • CREATIVE TECH",
  reducedMotion = false,
  alwaysShowOnMount = false,
}: PopIntroProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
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
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2050);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, alwaysShowOnMount]);

  const displayName = (brandName || "RAHUL CHAKRADHAR").trim().toUpperCase();
  const shortParts = displayName.split(/\s+/);
  const line1 = shortParts.length >= 2 ? shortParts.slice(0, -1).join(" ") : displayName;
  const line2 = shortParts.length >= 2 ? shortParts[shortParts.length - 1] : "STUDIO";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pop-intro"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: POP_EASE.kinetic },
          }}
          className="fixed inset-0 z-[9990] flex flex-col justify-between bg-[#FFFFFF] text-[#101010] p-6 sm:p-10 md:p-14 border-b-4 border-[#101010] overflow-hidden"
          role="presentation"
        >
          {/* Subtle architectural grid */}
          <div className="popart-swiss-grid pointer-events-none absolute inset-0 opacity-80" />

          {/* Animated geometric Pop Art shapes */}
          <motion.div
            initial={{ scale: 0, rotate: -35 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: POP_EASE.editorial }}
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#2457FF] border-4 border-[#101010]"
          />
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: POP_EASE.kinetic }}
            className="pointer-events-none absolute bottom-20 left-0 h-5 w-44 sm:w-72 bg-[#FFD83D] border-y-2 border-r-2 border-[#101010]"
          />
          <motion.div
            initial={{ y: 60, opacity: 0, rotate: 12 }}
            animate={{ y: 0, opacity: 1, rotate: -6 }}
            transition={{ duration: 0.65, delay: 0.28, ease: POP_EASE.editorial }}
            className="pointer-events-none hidden sm:block absolute bottom-28 right-16 h-20 w-20 bg-[#FF3535] border-3 border-[#101010]"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-black uppercase tracking-[0.22em]">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: POP_EASE.editorial }}
            >
              ISSUE NO. 03 / WHITE POP ART
            </motion.span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="border-2 border-[#101010] bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Skip →
            </button>
          </div>

          {/* Centerpiece Title */}
          <div className="relative z-10 my-auto">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: POP_EASE.editorial }}
              className="mb-4 inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFD83D] px-3 py-1 text-[10px] sm:text-xs font-black uppercase tracking-[0.22em]"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF3535]" />
              PORTFOLIO EXPERIENCE
            </motion.div>

            <h2 className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[clamp(2.8rem,10vw,8.2rem)]">
              <div className="block">
                <SplitCharReveal text={line1} delay={0.18} stagger={0.025} immediate />
              </div>
              <div className="block text-[#2457FF]">
                <SplitCharReveal text={line2} delay={0.42} stagger={0.028} immediate />
              </div>
            </h2>

            <motion.p
              initial={{ opacity: 0, filter: "blur(6px)", y: 12 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.55, delay: 0.72, ease: POP_EASE.editorial }}
              className="mt-5 max-w-xl text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#101010]/75"
            >
              {subtitle}
            </motion.p>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-10 flex items-end justify-between gap-6">
            <div className="flex-1 max-w-md">
              <div className="h-2 w-full border-2 border-[#101010] bg-[#F3F3F3] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.7, ease: POP_EASE.kinetic }}
                  className="h-full w-full bg-[#101010]"
                />
              </div>
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-xs font-black uppercase tracking-[0.2em]"
            >
              LOADING 2026
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
