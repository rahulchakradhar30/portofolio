"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { POP_EASE } from "./motion/transitions";

interface PopIntroProps {
  brandName: string;
  subtitle?: string;
  reducedMotion?: boolean;
  alwaysShowOnMount?: boolean;
}

const SESSION_KEY = "popart_intro_seen_v1";

// Realistic jagged horizontal newspaper tear paths (top half bottom edge & bottom half top edge)
const TOP_HALF_CLIP =
  "polygon(0% 0%, 100% 0%, 100% 51%, 94% 48%, 88% 53%, 81% 49%, 75% 54%, 68% 48%, 62% 52%, 55% 47%, 49% 53%, 42% 49%, 36% 54%, 29% 48%, 22% 52%, 15% 48%, 8% 53%, 2% 49%, 0% 52%)";

const BOTTOM_HALF_CLIP =
  "polygon(0% 52%, 2% 49%, 8% 53%, 15% 48%, 22% 52%, 29% 48%, 36% 54%, 42% 49%, 49% 53%, 55% 47%, 62% 52%, 68% 48%, 75% 54%, 81% 49%, 88% 53%, 94% 48%, 100% 51%, 100% 100%, 0% 100%)";

export default function PopIntro({
  brandName,
  subtitle = "AI / ML • FULL STACK • CREATIVE TECH",
  reducedMotion = false,
  alwaysShowOnMount = false,
}: PopIntroProps) {
  const [visible, setVisible] = useState(false);
  const [torn, setTorn] = useState(false);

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
    setTorn(false);

    // Tear the newspaper halves open after the brief front-page beat
    const tearTimer = window.setTimeout(() => {
      setTorn(true);
    }, 620);

    // Dismiss overlay cleanly once name reveal holds briefly
    const endTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2350);

    return () => {
      window.clearTimeout(tearTimer);
      window.clearTimeout(endTimer);
    };
  }, [reducedMotion, alwaysShowOnMount]);

  const displayName = (brandName || "RAHUL CHAKRADHAR").trim().toUpperCase();
  const shortParts = displayName.split(/\s+/);
  const line1 = shortParts.length >= 2 ? shortParts.slice(0, -1).join(" ") : displayName;
  const line2 = shortParts.length >= 2 ? shortParts[shortParts.length - 1] : "STUDIO";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pop-newspaper-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.48, ease: POP_EASE.editorial },
          }}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#FFFFFF] text-[#101010] overflow-hidden"
          role="presentation"
        >
          {/* Underlying Revealed Front-Page Name (appears THROUGH the paper tear!) */}
          <div className="relative z-10 flex w-full max-w-[1400px] flex-col items-center justify-center px-6 text-center">
            <div className="popart-swiss-grid pointer-events-none fixed inset-0 opacity-70" />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={torn ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.55, delay: torn ? 0.14 : 0, ease: POP_EASE.editorial }}
              className="relative z-10 mb-5 inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFD83D] px-3.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-[0.24em] pop-shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF3535]" />
              EXTRA! • PORTFOLIO EDITION 2026
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 1.09, filter: "blur(8px)" }}
              animate={
                torn
                  ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                  : { opacity: 0, scale: 1.09, filter: "blur(8px)" }
              }
              transition={{ duration: 0.72, delay: torn ? 0.08 : 0, ease: POP_EASE.editorial }}
              className="relative z-10 font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[clamp(2.4rem,9.5vw,7.8rem)]"
            >
              <span className="block text-[#101010]">{line1}</span>
              <span className="mt-2 inline-block border-2 border-[#101010] bg-[#2457FF] px-4 py-1 text-[#FFFFFF] pop-shadow-sm">
                {line2}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={torn ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.55, delay: torn ? 0.3 : 0, ease: POP_EASE.editorial }}
              className="relative z-10 mt-6 max-w-xl text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#101010]/70"
            >
              {subtitle}
            </motion.p>
          </div>

          {/* Tear Seam Blade Flash (brief electric red slice right before ripping!) */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              torn
                ? { scaleX: 1, opacity: 0, transition: { duration: 0.25 } }
                : { scaleX: 1, opacity: 1, transition: { duration: 0.52, ease: POP_EASE.kinetic } }
            }
            style={{ transformOrigin: "left center" }}
            className="pointer-events-none fixed left-0 right-0 top-[50.5%] z-40 h-[3px] bg-[#FF3535]"
          />

          {/* TOP TORN NEWSPAPER HALF */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%", rotate: 0 }}
            animate={torn ? { y: "-108%", rotate: -2.5 } : { y: "0%", rotate: 0 }}
            transition={{ duration: 0.88, ease: POP_EASE.kinetic }}
            style={{
              clipPath: TOP_HALF_CLIP,
              filter: "drop-shadow(0px 10px 14px rgba(16,16,16,0.18))",
            }}
            className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between bg-[#F7F6F2] p-6 sm:p-10 md:p-14"
          >
            {/* Newspaper Masthead */}
            <div className="border-y-4 border-[#101010] py-3 sm:py-4 flex items-center justify-between text-[10px] sm:text-xs font-black uppercase tracking-[0.24em]">
              <span>THE PORTFOLIO TIMES</span>
              <span className="hidden sm:inline text-[#FF3535]">SPECIAL EDITION</span>
              <span>VOL. 03 — 2026</span>
            </div>

            {/* Decorative newspaper column lines inside top half */}
            <div className="mb-auto mt-10 grid grid-cols-3 gap-6 opacity-15 max-w-4xl">
              {[0, 1, 2].map((col) => (
                <div key={col} className="space-y-2.5">
                  <div className="h-3 w-full bg-[#101010]" />
                  <div className="h-2 w-11/12 bg-[#101010]" />
                  <div className="h-2 w-10/12 bg-[#101010]" />
                  <div className="h-2 w-full bg-[#101010]" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* BOTTOM TORN NEWSPAPER HALF */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%", rotate: 0 }}
            animate={torn ? { y: "108%", rotate: 2.5 } : { y: "0%", rotate: 0 }}
            transition={{ duration: 0.88, ease: POP_EASE.kinetic }}
            style={{
              clipPath: BOTTOM_HALF_CLIP,
              filter: "drop-shadow(0px -10px 14px rgba(16,16,16,0.18))",
            }}
            className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-end bg-[#F7F6F2] p-6 sm:p-10 md:p-14"
          >
            {/* Decorative newspaper columns & bottom border */}
            <div className="mb-10 grid grid-cols-4 gap-6 opacity-15 max-w-5xl">
              {[0, 1, 2, 3].map((col) => (
                <div key={col} className="space-y-2.5">
                  <div className="h-2 w-full bg-[#101010]" />
                  <div className="h-2 w-9/12 bg-[#101010]" />
                  <div className="h-2 w-11/12 bg-[#101010]" />
                </div>
              ))}
            </div>
            <div className="border-t-2 border-[#101010] pt-3 flex items-center justify-between text-[10px] sm:text-xs font-black uppercase tracking-[0.22em]">
              <span>PRINTED IN BENGALURU</span>
              <span className="text-[#2457FF]">TEARING OPEN...</span>
            </div>
          </motion.div>

          {/* Skip Button always accessible on top */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="fixed top-5 right-5 z-50 border-2 border-[#101010] bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
