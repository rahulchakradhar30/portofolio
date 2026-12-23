"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { POP_EASE } from "./motion/transitions";

interface PopIntroProps {
  brandName: string;
  subtitle?: string;
  /** Admin-configurable duration in milliseconds (defaults to 3200ms). */
  durationMs?: number;
  /** Called right as the wave curtain begins sweeping upward so the Hero blends underneath. */
  onRevealStart?: () => void;
  reducedMotion?: boolean;
  alwaysShowOnMount?: boolean;
}

const SESSION_KEY = "popart_ocean_intro_seen_v1";

interface IntroBubble {
  left: string;
  size: number;
  delay: number;
  duration: number;
}

const INTRO_BUBBLES: IntroBubble[] = [
  { left: "6%", size: 10, delay: 0.05, duration: 2.2 },
  { left: "14%", size: 16, delay: 0.25, duration: 2.6 },
  { left: "22%", size: 7, delay: 0.12, duration: 1.9 },
  { left: "31%", size: 13, delay: 0.4, duration: 2.5 },
  { left: "40%", size: 9, delay: 0.18, duration: 2.1 },
  { left: "49%", size: 18, delay: 0.32, duration: 2.8 },
  { left: "58%", size: 8, delay: 0.08, duration: 2.0 },
  { left: "67%", size: 14, delay: 0.45, duration: 2.4 },
  { left: "75%", size: 11, delay: 0.22, duration: 2.3 },
  { left: "83%", size: 7, delay: 0.36, duration: 1.8 },
  { left: "91%", size: 15, delay: 0.15, duration: 2.7 },
  { left: "96%", size: 9, delay: 0.28, duration: 2.1 },
];

/**
 * White Pop Art Ocean Bootstrap Intro — "Deep Dive → Surface Break".
 * - Duration is fully controlled by Admin (`content.introDuration`, default 3.2s).
 * - No Skip button for an uninterrupted, studio-grade opening.
 * - Sweeps upward as a layered Electric Blue + Sunshine Yellow + White wave crest
 *   to blend seamlessly into the pure #FFFFFF Hero section underneath.
 */
export default function PopIntro({
  brandName,
  subtitle = "AI / ML • FULL STACK • CREATIVE TECH",
  durationMs = 3200,
  onRevealStart,
  alwaysShowOnMount = false,
}: PopIntroProps) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"dive" | "reveal" | "surface">("dive");
  const [depth, setDepth] = useState(0);

  const safeDuration = Math.max(1500, Math.min(8000, durationMs || 3200));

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
    setPhase("dive");
    setDepth(0);

    const revealAt = Math.round(safeDuration * 0.16);
    const surfaceAt = Math.round(safeDuration * 0.74);
    const doneAt = safeDuration;

    const t1 = window.setTimeout(() => setPhase("reveal"), revealAt);
    const t2 = window.setTimeout(() => {
      onRevealStart?.();
      setPhase("surface");
    }, surfaceAt);
    const t3 = window.setTimeout(() => setVisible(false), doneAt);

    // Smooth rapid submarine depth counter (000M → 360M)
    const start = performance.now();
    const targetDepth = 360;
    const countDuration = surfaceAt;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / Math.max(1, countDuration));
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDepth(Math.round(eased * targetDepth));
      if (progress < 1) rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.cancelAnimationFrame(rafId);
    };
  }, [alwaysShowOnMount, safeDuration, onRevealStart]);

  const { nameLead, nameAccent, subText } = useMemo(() => {
    const clean = (brandName || "RAHUL CHAKRADHAR").trim().toUpperCase();
    const words = clean.split(/\s+/);
    const lead = words.length >= 2 ? words.slice(0, -1).join(" ") : clean;
    const accent = words.length >= 2 ? words[words.length - 1] : "";
    const parts = subtitle
      .split(/[•|·]/)
      .map((s) => s.trim())
      .filter(Boolean);
    return {
      nameLead: lead,
      nameAccent: accent,
      subText: parts.slice(0, 3).join("  •  ") || "PORTFOLIO",
    };
  }, [brandName, subtitle]);

  const exitDuration = Math.max(0.55, (safeDuration * 0.28) / 1000);
  const formattedDepth = String(depth).padStart(3, "0");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pop-ocean-bootstrap-intro"
          initial={{ y: "0%" }}
          animate={phase === "surface" ? { y: "-108%" } : { y: "0%" }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: exitDuration, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#2457FF] text-[#FFFFFF] overflow-visible"
          role="presentation"
        >
          {/* Inner clipped ocean world */}
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
            {/* Crisp white architectural registration grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
                backgroundSize: "72px 72px",
              }}
            />

            {/* Rising Pop Art glossy bubbles */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {INTRO_BUBBLES.map((b, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "105vh", opacity: 0, scale: 0.7 }}
                  animate={{ y: "-15vh", opacity: [0, 0.55, 0.45, 0], scale: 1.08 }}
                  transition={{
                    duration: b.duration,
                    delay: b.delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    left: b.left,
                    width: b.size,
                    height: b.size,
                  }}
                  className="absolute rounded-full border-2 border-[#FFFFFF]/70 bg-[#FFFFFF]/15"
                />
              ))}
            </div>

            {/* Swimming silhouette fish 1 (Left → Right) */}
            <motion.div
              aria-hidden="true"
              initial={{ x: "-18vw", y: "-18vh" }}
              animate={{ x: "118vw", y: "-14vh" }}
              transition={{ duration: Math.max(2.2, safeDuration / 1000), ease: "easeInOut" }}
              className="pointer-events-none absolute left-0 top-1/2 opacity-90"
            >
              <svg width="86" height="42" viewBox="0 0 92 44" fill="none" className="w-14 sm:w-[86px] h-auto">
                <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px" }}>
                  <path d="M22 22 L4 8 L10 22 L4 36 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.5" strokeLinejoin="round" />
                </g>
                <path d="M20 22 C32 6, 66 6, 84 22 C66 38, 32 38, 20 22 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="2.5" />
                <path d="M46 9 L58 2 L62 11" fill="#FF3535" stroke="#101010" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="71" cy="19" r="3.4" fill="#101010" />
              </svg>
            </motion.div>

            {/* Swimming silhouette fish 2 (Right → Left) */}
            <motion.div
              aria-hidden="true"
              initial={{ x: "115vw", y: "19vh" }}
              animate={{ x: "-20vw", y: "16vh" }}
              transition={{ duration: Math.max(2.4, (safeDuration * 1.05) / 1000), ease: "easeInOut" }}
              className="pointer-events-none absolute left-0 top-1/2 opacity-85"
            >
              <svg width="68" height="34" viewBox="0 0 92 44" fill="none" className="w-11 sm:w-[68px] h-auto -scale-x-100">
                <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px" }}>
                  <path d="M22 22 L4 9 L11 22 L4 35 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="2.5" strokeLinejoin="round" />
                </g>
                <path d="M20 22 C33 7, 66 7, 84 22 C66 37, 33 37, 20 22 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.5" />
                <circle cx="70" cy="19" r="3.2" fill="#101010" />
              </svg>
            </motion.div>

            {/* Top-left subtle ocean coordinate badge */}
            <div className="pointer-events-none absolute top-5 left-5 sm:top-8 sm:left-10 flex items-center gap-2 text-[9px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#FFFFFF]/85">
              <span className="h-2 w-2 rounded-full bg-[#FFD83D] pop-pulse-scale" />
              <span>DIVING IN</span>
            </div>

            {/* Centerpiece Breach Typography */}
            <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6 text-center select-none">
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={
                  phase === "dive"
                    ? { opacity: 0, y: 18, scale: 0.94 }
                    : phase === "reveal"
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: -32, scale: 1.03 }
                }
                transition={{ duration: 0.55, ease: POP_EASE.editorial }}
                className="flex flex-col items-center"
              >
                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: "105%" }}
                    animate={phase === "dive" ? { y: "105%" } : { y: "0%" }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#FFFFFF] text-[clamp(2.2rem,9.5vw,6rem)]"
                  >
                    {nameLead}
                  </motion.h2>
                </div>

                {nameAccent && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.86, rotate: -2 }}
                    animate={
                      phase === "dive"
                        ? { opacity: 0, scale: 0.86, rotate: -2 }
                        : { opacity: 1, scale: 1, rotate: -1 }
                    }
                    transition={{ duration: 0.5, delay: 0.14, ease: POP_EASE.editorial }}
                    className="mt-2 sm:mt-3 inline-block border-2 sm:border-[3px] border-[#101010] bg-[#FFD83D] px-4 py-1 sm:px-6 sm:py-1.5 font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#101010] text-[clamp(2rem,8.5vw,5.2rem)] pop-shadow-md"
                  >
                    {nameAccent}
                  </motion.span>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={phase === "dive" ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.28 }}
                  className="mt-5 sm:mt-6 flex items-center gap-2 text-[9px] sm:text-xs font-black uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[#FFFFFF]/90"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FF3535] border border-[#101010]" />
                  <span>{subText}</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom Depth Gauge & Progress Bar */}
            <div className="pointer-events-none absolute bottom-6 sm:bottom-10 left-5 right-5 sm:left-10 sm:right-10 flex flex-col gap-2.5">
              <div className="flex items-end justify-between font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FFFFFF]/90">
                <span>DEPTH GAUGE</span>
                <span className="text-lg sm:text-2xl font-black tracking-[0.06em] text-[#FFD83D]">
                  -{formattedDepth}M
                </span>
              </div>
              <div className="h-[4px] w-full bg-[#FFFFFF]/25 overflow-hidden border border-[#101010]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: (safeDuration * 0.78) / 1000,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "left center" }}
                  className="h-full w-full bg-[#FFD83D]"
                />
              </div>
            </div>
          </div>

          {/* ─── LAYERED POP ART WAVE CREST (sweeps seamlessly off bottom edge to reveal pure white Hero!) ─── */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 -bottom-[54px] sm:-bottom-[86px] h-[56px] sm:h-[88px] w-full overflow-hidden"
          >
            <svg
              viewBox="0 0 1440 90"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              {/* Crisp black ink rim + blue body + sunshine yellow wave crest */}
              <path
                d="M0,0 L1440,0 L1440,42 C1310,78 1190,18 1040,48 C890,78 760,20 620,50 C480,80 340,18 190,48 C100,66 40,56 0,44 Z"
                fill="#2457FF"
              />
              <path
                d="M0,44 C40,56 100,66 190,48 C340,18 480,80 620,50 C760,20 890,78 1040,48 C1190,18 1310,78 1440,42 L1440,60 C1310,92 1190,34 1040,64 C890,94 760,36 620,66 C480,96 340,34 190,64 C100,82 40,72 0,60 Z"
                fill="#FFD83D"
                stroke="#101010"
                strokeWidth="3"
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
